from __future__ import annotations

import asyncio
import concurrent.futures
import contextvars
import dataclasses
import datetime
import logging
import threading
import time
from collections.abc import Iterable
from typing import TYPE_CHECKING, Any

import packaging.version

from procrastinate import connector, psycopg_connector, sync_psycopg_connector

from . import credentials

if TYPE_CHECKING:
    import psycopg_pool

logger = logging.getLogger(__name__)

LISTEN_RETRY_DELAY = 5.0  # seconds
# Consecutive listener attempts that fail to connect or subscribe, tolerated
# before giving up (about a minute when they fail straight away). Once LISTEN
# has succeeded, PsycopgConnector reconnects dropped connections itself; those
# reconnects are not counted.
LISTEN_MAX_ATTEMPTS = 12
# A listener connection that stayed subscribed (LISTEN succeeded, and its
# keep-alive queries kept succeeding) for at least this long before failing
# was healthy: the failure count starts again from zero. No notification needs
# to arrive, since a quiet queue sends none.
LISTEN_HEALTHY_DURATION = 60.0  # seconds
monotonic = time.monotonic


@dataclasses.dataclass
class _ListenAttempt:
    # Set once a listener connection has stayed subscribed for
    # LISTEN_HEALTHY_DURATION. Attempts that are slow to fail do not count.
    was_healthy: bool = False


_listen_attempt: contextvars.ContextVar[_ListenAttempt | None] = contextvars.ContextVar(
    "lakebase_listen_attempt", default=None
)


class _NotificationCallbackError(Exception):
    """Carries an exception raised by the notification callback."""

    def __init__(self, original: Exception) -> None:
        super().__init__(original)
        self.original = original


MIN_PSYCOPG_POOL_VERSION = packaging.version.Version("3.3.0")
RESERVED_ARGUMENTS = ("conninfo", "kwargs")


class LakebaseConnector(psycopg_connector.PsycopgConnector):
    def __init__(
        self,
        *,
        endpoint: str,
        database: str = credentials.DEFAULT_DATABASE,
        user: str | None = None,
        host: str | None = None,
        workspace_client: Any | None = None,
        refresh_margin: datetime.timedelta = credentials.DEFAULT_REFRESH_MARGIN,
        sslrootcert: str | None = None,
        **kwargs: Any,
    ) -> None:
        """
        Create a connector for a Databricks Lakebase endpoint. It behaves like
        `PsycopgConnector`, but every new connection authenticates with an
        OAuth database credential that is generated through the Databricks SDK
        and renewed before it expires.

        Requires the ``lakebase`` extra and ``psycopg_pool>=3.3.0``.

        Parameters
        ----------
        endpoint :
            Endpoint resource path:
            ``projects/<project>/branches/<branch>/endpoints/<endpoint>``.
        database :
            Postgres database name.
        user :
            Postgres role. Defaults to the identity of the workspace client.
        host :
            Endpoint hostname. Defaults to a lookup through the workspace client,
            which also checks that the endpoint is read-write. An explicit host
            skips that check.
        workspace_client :
            A ``databricks.sdk.WorkspaceClient``. Defaults to
            ``WorkspaceClient()``.
        refresh_margin :
            How long before expiry a cached credential stops being reused.
        sslrootcert :
            CA certificate file used to verify the server. Defaults to the
            ``certifi`` bundle. The server's certificate and hostname are
            always verified (``sslmode=verify-full``). Every CA in the file is
            trusted with the OAuth token.
        kwargs :
            Passed to `PsycopgConnector` (``json_dumps``, ``json_loads``,
            ``pool_factory`` and pool arguments such as ``max_size``).
            ``conninfo`` and ``kwargs`` are not accepted: connection parameters
            come from the credential provider.
        """
        reserved = sorted(set(kwargs).intersection(RESERVED_ARGUMENTS))
        if reserved:
            raise TypeError(
                f"LakebaseConnector does not accept {', '.join(reserved)}: "
                "connection parameters are derived from endpoint, database, "
                "user and host"
            )
        _check_psycopg_pool_version(psycopg_connector.psycopg_pool_version)

        self.credential_provider = credentials.LakebaseCredentialProvider(
            endpoint=endpoint,
            database=database,
            user=user,
            host=host,
            workspace_client=workspace_client,
            refresh_margin=refresh_margin,
            sslrootcert=sslrootcert,
        )
        super().__init__(kwargs=self.credential_provider, **kwargs)
        self._credentials_executor: concurrent.futures.ThreadPoolExecutor | None = None
        # The parent stores its pool before waiting for it to open, so an
        # overlapping open or close would see a pool that is not ready (and
        # that a failed open then closes). Opens and closes run one at a time,
        # under a lock created for the event loop that uses it: an app can be
        # opened and closed from several asyncio.run() calls.
        self._lifecycle_lock: asyncio.Lock | None = None
        self._lifecycle_lock_loop: asyncio.AbstractEventLoop | None = None

    async def _resolve_connection_kwargs(self) -> dict[str, Any]:
        # The provider makes blocking HTTP calls, so it runs off the event
        # loop, on its own thread: while the SDK retries during an outage, it
        # must not tie up the loop's default executor, which psycopg also uses
        # for DNS lookups. The provider is serialized by a lock anyway.
        if self._credentials_executor is None:
            self._credentials_executor = concurrent.futures.ThreadPoolExecutor(
                max_workers=1, thread_name_prefix="lakebase-credentials"
            )
        loop = asyncio.get_running_loop()
        return await loop.run_in_executor(
            self._credentials_executor, self.credential_provider
        )

    async def open_async(
        self, pool: psycopg_pool.AsyncConnectionPool | None = None
    ) -> None:
        async with self._get_lifecycle_lock():
            try:
                await super().open_async(pool)
            except BaseException:
                # A failed open is not followed by a close: clean up here, so
                # the credential thread does not linger and opening can be
                # retried. The open's own error is what the caller sees.
                try:
                    await self._close_unlocked()
                except Exception:
                    logger.warning(
                        "Could not clean up after a failed Lakebase connector open",
                        exc_info=True,
                        extra={"action": "lakebase_open_cleanup_error"},
                    )
                raise

    async def close_async(self) -> None:
        async with self._get_lifecycle_lock():
            await self._close_unlocked()

    def _get_lifecycle_lock(self) -> asyncio.Lock:
        loop = asyncio.get_running_loop()
        if self._lifecycle_lock is None or self._lifecycle_lock_loop is not loop:
            self._lifecycle_lock = asyncio.Lock()
            self._lifecycle_lock_loop = loop
        return self._lifecycle_lock

    async def _close_unlocked(self) -> None:
        try:
            await super().close_async()
        finally:
            # Even if closing the pool raised, drop the pool this connector
            # created (a pool passed to open_async belongs to the caller) and
            # stop the credential thread, so the connector can be opened again.
            if not self._pool_externally_set:
                self._async_pool = None
            # A Databricks SDK call already running on the credential thread is
            # not interrupted: it finishes in the background, and reopening
            # this connector may wait for it, as the provider serializes calls.
            if self._credentials_executor is not None:
                self._credentials_executor.shutdown(wait=False)
                self._credentials_executor = None

    def get_sync_connector(self) -> connector.BaseConnector:
        # As PsycopgConnector does, but with the same failed-open cleanup for
        # apps opened synchronously.
        if self._async_pool:
            return self
        if self._sync_connector is None:
            self._sync_connector = _LakebaseSyncConnector(
                json_dumps=self._json_dumps,
                json_loads=self._json_loads,
                **self._pool_args,
            )
        return self._sync_connector

    async def _create_pool(
        self, pool_args: dict[str, Any]
    ) -> psycopg_pool.AsyncConnectionPool:
        return await super()._create_pool(
            {**pool_args, "kwargs": self._resolve_connection_kwargs}
        )

    async def listen_notify(
        self, on_notification: connector.Notify, channels: Iterable[str]
    ) -> None:
        # A failure to reconnect (endpoint resuming from scale to zero, or a
        # transient error while generating a credential) is retried, so it
        # does not stop the worker, which keeps polling for jobs meanwhile.
        # After LISTEN_MAX_ATTEMPTS consecutive failures the error propagates
        # and stops the worker, as it does with PsycopgConnector.
        # Errors raised by the callback are not connection failures: they
        # always propagate.
        channel_names = list(channels)

        async def tagged_on_notification(*, channel: str, payload: str) -> None:
            try:
                await on_notification(channel=channel, payload=payload)
            except Exception as exc:
                raise _NotificationCallbackError(exc) from exc

        failures = 0
        while True:
            attempt = _ListenAttempt()
            token = _listen_attempt.set(attempt)
            callback_error: Exception | None = None
            try:
                await super().listen_notify(
                    on_notification=tagged_on_notification, channels=channel_names
                )
                return
            except _NotificationCallbackError as exc:
                callback_error = exc.original
            except Exception:
                failures = 0 if attempt.was_healthy else failures
                failures += 1
                if failures >= LISTEN_MAX_ATTEMPTS:
                    logger.error(
                        "Lakebase listener failed %s times in a row, giving up",
                        failures,
                        extra={"action": "lakebase_listener_failed"},
                    )
                    raise
                logger.warning(
                    "Lakebase listener failed (attempt %s of %s), retrying in %s seconds",
                    failures,
                    LISTEN_MAX_ATTEMPTS,
                    LISTEN_RETRY_DELAY,
                    exc_info=True,
                    extra={"action": "lakebase_listener_retry"},
                )
            finally:
                _listen_attempt.reset(token)
            if callback_error is not None:
                # Raised outside the handler, so its chain stays its own.
                raise callback_error
            await asyncio.sleep(LISTEN_RETRY_DELAY)

    async def _loop_notify(self, *args: Any, **kwargs: Any) -> None:
        # Runs once LISTEN has succeeded on a connection.
        attempt = _listen_attempt.get()
        started = monotonic()
        try:
            await super()._loop_notify(*args, **kwargs)
        finally:
            if attempt is not None and monotonic() - started >= LISTEN_HEALTHY_DURATION:
                attempt.was_healthy = True


class _LakebaseSyncConnector(sync_psycopg_connector.SyncPsycopgConnector):
    """SyncPsycopgConnector that cleans up after a failed open."""

    def __init__(self, **kwargs: Any) -> None:
        super().__init__(**kwargs)
        self._lifecycle_lock = threading.Lock()

    def open(self, pool: Any | None = None) -> None:
        with self._lifecycle_lock:
            try:
                super().open(pool)
            except BaseException:
                # The parent stores its pool before waiting for it to open, and
                # a later open would return that pool unopened: drop it.
                try:
                    self._close_unlocked()
                except Exception:
                    logger.warning(
                        "Could not clean up after a failed Lakebase connector open",
                        exc_info=True,
                        extra={"action": "lakebase_open_cleanup_error"},
                    )
                raise

    def close(self) -> None:
        with self._lifecycle_lock:
            self._close_unlocked()

    def _close_unlocked(self) -> None:
        try:
            super().close()
        finally:
            if not self._pool_externally_set:
                self._pool = None


def _check_psycopg_pool_version(version: packaging.version.Version | None) -> None:
    # Like PsycopgConnector, assume a recent psycopg_pool when undetectable.
    if version is not None and version < MIN_PSYCOPG_POOL_VERSION:
        raise RuntimeError(
            f"LakebaseConnector requires psycopg_pool>={MIN_PSYCOPG_POOL_VERSION} "
            f"(found {version})"
        )
