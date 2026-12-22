from __future__ import annotations

import asyncio
import datetime
import logging
import time
from collections.abc import Iterable
from typing import TYPE_CHECKING, Any

import packaging.version

from procrastinate import connector, psycopg_connector

from . import credentials

if TYPE_CHECKING:
    import psycopg_pool

logger = logging.getLogger(__name__)

LISTEN_RETRY_DELAY = 5.0  # seconds
# Consecutive listener failures tolerated before giving up (about a minute).
LISTEN_MAX_ATTEMPTS = 12
# A listener that ran at least this long before failing was healthy: the
# failure count starts again from zero.
LISTEN_HEALTHY_DURATION = 60.0  # seconds
monotonic = time.monotonic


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
            Endpoint hostname. Defaults to a lookup through the workspace client.
        workspace_client :
            A ``databricks.sdk.WorkspaceClient``. Defaults to
            ``WorkspaceClient()``.
        refresh_margin :
            How long before expiry a cached credential stops being reused.
        sslrootcert :
            CA certificate file used to verify the server. Defaults to the
            ``certifi`` bundle. The server's certificate and hostname are
            always verified (``sslmode=verify-full``).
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

    async def _resolve_connection_kwargs(self) -> dict[str, Any]:
        # The provider makes blocking HTTP calls: keep them off the event loop.
        return await asyncio.to_thread(self.credential_provider)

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
            started = monotonic()
            try:
                await super().listen_notify(
                    on_notification=tagged_on_notification, channels=channel_names
                )
            except _NotificationCallbackError as exc:
                raise exc.original from None
            except Exception:
                if monotonic() - started >= LISTEN_HEALTHY_DURATION:
                    failures = 0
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
                await asyncio.sleep(LISTEN_RETRY_DELAY)


def _check_psycopg_pool_version(version: packaging.version.Version | None) -> None:
    # Like PsycopgConnector, assume a recent psycopg_pool when undetectable.
    if version is not None and version < MIN_PSYCOPG_POOL_VERSION:
        raise RuntimeError(
            f"LakebaseConnector requires psycopg_pool>={MIN_PSYCOPG_POOL_VERSION} "
            f"(found {version})"
        )
