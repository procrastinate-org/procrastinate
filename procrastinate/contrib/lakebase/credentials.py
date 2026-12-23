from __future__ import annotations

import dataclasses
import datetime
import logging
import re
import threading
import time
from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from procrastinate import exceptions, utils

if TYPE_CHECKING:
    import certifi
    import databricks.sdk as databricks_sdk
else:
    (databricks_sdk,) = utils.import_or_wrapper("databricks.sdk")
    (certifi,) = utils.import_or_wrapper("certifi")

logger = logging.getLogger(__name__)

DEFAULT_DATABASE = "databricks_postgres"
DEFAULT_REFRESH_MARGIN = datetime.timedelta(minutes=5)
# Lakebase database credentials are valid for at most an hour.
MAX_CREDENTIAL_LIFETIME = datetime.timedelta(hours=1)
READ_ONLY_ENDPOINT_TYPE = "ENDPOINT_TYPE_READ_ONLY"
# Verify the certificate and the hostname: the password is an OAuth token.
SSL_MODE = "verify-full"
ENDPOINT_FORMAT = "projects/<project>/branches/<branch>/endpoints/<endpoint>"
# Lakebase resource IDs: 1-63 lowercase letters, digits or hyphens, starting
# with a letter.
_RESOURCE_ID = r"[a-z][a-z0-9-]{0,62}"
ENDPOINT_PATTERN = re.compile(
    rf"projects/{_RESOURCE_ID}/branches/{_RESOURCE_ID}/endpoints/{_RESOURCE_ID}"
)


@dataclasses.dataclass(frozen=True)
class _Credential:
    token: str = dataclasses.field(repr=False)
    # Epoch seconds. None means the server gave no expiry: never reuse it.
    expires_at: float | None


class LakebaseCredentialProvider:
    """
    Callable returning psycopg connection keyword arguments for a Databricks
    Lakebase endpoint, with a short-lived OAuth token as the password.

    The token is cached and renewed ``refresh_margin`` before it expires. The
    provider is thread-safe and synchronous. It can be given directly to
    ``psycopg_pool.ConnectionPool`` as its ``kwargs`` argument. Calling it can
    make blocking HTTP requests, so for ``AsyncConnectionPool`` pass an async
    wrapper that runs it in a thread, such as
    ``async def kwargs(): return await asyncio.to_thread(provider)``.
    `LakebaseConnector` does this for you.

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
        A ``databricks.sdk.WorkspaceClient``. Defaults to ``WorkspaceClient()``,
        which uses the SDK's default authentication chain.
    refresh_margin :
        How long before expiry a cached token stops being reused.
    sslrootcert :
        CA certificate file used to verify the server. Defaults to the
        ``certifi`` bundle. The server's certificate and hostname are always
        verified (``sslmode=verify-full``), so the OAuth token is only sent to a
        server with a valid certificate for the host from a CA in this file.
        Every CA in the file is trusted with the token.
    clock :
        Function returning the current time as epoch seconds.
    """

    def __init__(
        self,
        *,
        endpoint: str,
        database: str = DEFAULT_DATABASE,
        user: str | None = None,
        host: str | None = None,
        workspace_client: Any | None = None,
        refresh_margin: datetime.timedelta = DEFAULT_REFRESH_MARGIN,
        sslrootcert: str | None = None,
        clock: Callable[[], float] = time.time,
    ) -> None:
        if not ENDPOINT_PATTERN.fullmatch(endpoint):
            raise ValueError(
                f"Invalid Lakebase endpoint {endpoint!r}: expected {ENDPOINT_FORMAT}"
            )
        if not datetime.timedelta(0) <= refresh_margin < MAX_CREDENTIAL_LIFETIME:
            raise ValueError(
                "refresh_margin must be at least 0 and less than "
                f"{MAX_CREDENTIAL_LIFETIME} (the credential lifetime), "
                f"got {refresh_margin}"
            )
        if workspace_client is None:
            # Fail here rather than at the first connection if the SDK is missing.
            _ = databricks_sdk.WorkspaceClient
        # certifi.where() only locates a file; it fails here if certifi is missing.
        self._sslrootcert = sslrootcert if sslrootcert is not None else certifi.where()
        self._endpoint = endpoint
        self._database = database
        self._user = user
        self._host = host
        self._workspace_client = workspace_client
        self._refresh_margin = refresh_margin.total_seconds()
        self._clock = clock
        self._credential: _Credential | None = None
        self._lock = threading.Lock()

    def __call__(self) -> dict[str, Any]:
        with self._lock:
            host = self._resolve_host()
            user = self._resolve_user()
            token = self._current_token()
        return {
            "host": host,
            "dbname": self._database,
            "user": user,
            "password": token,
            "sslmode": SSL_MODE,
            "sslrootcert": self._sslrootcert,
        }

    def _workspace(self) -> Any:
        if self._workspace_client is None:
            self._workspace_client = databricks_sdk.WorkspaceClient()
        return self._workspace_client

    def _resolve_host(self) -> str:
        if self._host is None:
            endpoint = self._call_sdk(
                "look up the host",
                lambda: self._workspace().postgres.get_endpoint(name=self._endpoint),
            )
            status = getattr(endpoint, "status", None)
            endpoint_type = getattr(status, "endpoint_type", None)
            # The SDK returns an enum; compare its value.
            if (
                getattr(endpoint_type, "value", endpoint_type)
                == READ_ONLY_ENDPOINT_TYPE
            ):
                raise exceptions.ConnectorException(
                    f"Lakebase endpoint {self._endpoint} is read-only: "
                    "procrastinate needs a read-write endpoint"
                )
            hosts = getattr(status, "hosts", None)
            host = getattr(hosts, "host", None)
            if not host:
                raise exceptions.ConnectorException(
                    f"Lakebase endpoint {self._endpoint} has no host yet"
                )
            self._host = host
        return self._host

    def _resolve_user(self) -> str:
        if self._user is None:
            self._user = self._call_sdk(
                "look up the current user",
                lambda: self._workspace().current_user.me().user_name,
            )
        return self._user

    def _current_token(self) -> str:
        cached = self._credential
        if cached is not None and self._is_reusable(cached):
            return cached.token

        self._credential = None
        credential = self._mint()
        self._credential = credential
        return credential.token

    def _is_reusable(self, credential: _Credential) -> bool:
        if credential.expires_at is None:
            return False
        return self._clock() < credential.expires_at - self._refresh_margin

    def _call_sdk(self, action: str, call: Callable[[], Any]) -> Any:
        # psycopg_pool and the listener log the error itself; add which call
        # failed, on one line. The token is never part of the message.
        try:
            return call()
        except Exception as exc:
            logger.warning(
                "Could not %s for Lakebase endpoint %s: %s",
                action,
                self._endpoint,
                exc,
                extra={"action": "lakebase_sdk_error"},
            )
            raise

    def _mint(self) -> _Credential:
        response = self._call_sdk(
            "generate a database credential",
            lambda: self._workspace().postgres.generate_database_credential(
                endpoint=self._endpoint
            ),
        )
        if not response.token:
            raise exceptions.ConnectorException(
                f"Lakebase returned an empty database credential for {self._endpoint}"
            )
        expire_time = response.expire_time
        return _Credential(
            token=response.token,
            expires_at=None if expire_time is None else float(expire_time.ToSeconds()),
        )
