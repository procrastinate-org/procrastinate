from __future__ import annotations

import asyncio
import threading
from typing import Any

import packaging.version
import pytest

from procrastinate import exceptions, psycopg_connector, sync_psycopg_connector
from procrastinate.contrib import lakebase
from procrastinate.contrib.lakebase import credentials, lakebase_connector

from .conftest import ENDPOINT, HOST, FakeWorkspace


async def yield_to_other_tasks() -> None:
    # Let every ready task run until it blocks; no wall-clock delay.
    for _ in range(10):
        await asyncio.sleep(0)


class FakeAsyncPool:
    def __init__(self, **kwargs: Any) -> None:
        self.init_kwargs = kwargs

    async def open(self, wait: bool = False) -> None:
        pass

    async def close(self) -> None:
        pass


async def open_with_fake_pool(
    workspace: FakeWorkspace, **kwargs: Any
) -> lakebase.LakebaseConnector:
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT,
        workspace_client=workspace,
        pool_factory=FakeAsyncPool,
        **kwargs,
    )
    await connector.open_async()
    return connector


async def test_open_async__pool_gets_credentials_and_pool_options(
    fake_workspace: FakeWorkspace,
):
    connector = await open_with_fake_pool(fake_workspace, max_size=3)

    pool_kwargs = connector.pool.init_kwargs  # type: ignore[attr-defined]
    connection_kwargs = await pool_kwargs["kwargs"]()

    assert isinstance(
        connector.credential_provider, credentials.LakebaseCredentialProvider
    )
    assert pool_kwargs["max_size"] == 3
    assert connection_kwargs["host"] == HOST
    assert connection_kwargs["password"] == "token-1"


def test_init__does_not_touch_the_network(fake_workspace: FakeWorkspace):
    lakebase.LakebaseConnector(endpoint=ENDPOINT, workspace_client=fake_workspace)

    assert fake_workspace.postgres.credential_calls == []
    assert fake_workspace.postgres.endpoint_calls == []


def test_init__forwards_provider_options(fake_workspace: FakeWorkspace):
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT,
        database="jobs",
        user="sp-id",
        host="explicit.example.com",
        sslrootcert="/etc/company/ca.pem",
        workspace_client=fake_workspace,
    )

    result = connector.credential_provider()

    assert (
        result["dbname"],
        result["user"],
        result["host"],
        result["sslrootcert"],
    ) == ("jobs", "sp-id", "explicit.example.com", "/etc/company/ca.pem")


@pytest.mark.parametrize("argument", ["conninfo", "kwargs"])
def test_init__rejects_arguments_owned_by_the_provider(
    fake_workspace: FakeWorkspace, argument: str
):
    with pytest.raises(TypeError, match=argument):
        lakebase.LakebaseConnector(
            endpoint=ENDPOINT, workspace_client=fake_workspace, **{argument: "x"}
        )


def test_init__rejects_old_psycopg_pool(fake_workspace: FakeWorkspace, monkeypatch):
    monkeypatch.setattr(
        psycopg_connector, "psycopg_pool_version", packaging.version.Version("3.2.6")
    )

    with pytest.raises(RuntimeError, match=r"psycopg_pool>=3\.3\.0"):
        lakebase.LakebaseConnector(endpoint=ENDPOINT, workspace_client=fake_workspace)


def test_init__unknown_psycopg_pool_version_is_accepted(
    fake_workspace: FakeWorkspace, monkeypatch
):
    monkeypatch.setattr(psycopg_connector, "psycopg_pool_version", None)

    lakebase.LakebaseConnector(endpoint=ENDPOINT, workspace_client=fake_workspace)


def test_init__malformed_endpoint(fake_workspace: FakeWorkspace):
    with pytest.raises(ValueError, match="projects/<project>/branches/<branch>"):
        lakebase.LakebaseConnector(
            endpoint="my-project", workspace_client=fake_workspace
        )


def test_get_sync_connector__pool_uses_the_same_provider(
    fake_workspace: FakeWorkspace, mocker
):
    connection_pool = mocker.patch("psycopg_pool.ConnectionPool")
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    sync_connector = connector.get_sync_connector()
    sync_connector.open()

    assert isinstance(sync_connector, sync_psycopg_connector.SyncPsycopgConnector)
    pool_kwargs = connection_pool.call_args.kwargs["kwargs"]
    assert pool_kwargs is connector.credential_provider


async def test_open_async__resolves_credentials_off_the_event_loop(
    fake_workspace: FakeWorkspace,
):
    connector = await open_with_fake_pool(fake_workspace)

    pool_kwargs = connector.pool.init_kwargs  # type: ignore[attr-defined]
    await pool_kwargs["kwargs"]()

    assert fake_workspace.postgres.mint_thread_ids != [threading.get_ident()]
    # A dedicated thread: a stalled SDK call cannot exhaust the event loop's
    # default executor, which psycopg also uses for DNS lookups.
    [thread_name] = fake_workspace.postgres.mint_thread_names
    assert thread_name.startswith("lakebase-credentials")


async def test_open_async__works_again_after_close(fake_workspace: FakeWorkspace):
    connector = await open_with_fake_pool(fake_workspace)
    # Resolve once, so the credential thread exists and close shuts it down.
    await connector.pool.init_kwargs["kwargs"]()  # type: ignore[attr-defined]
    await connector.close_async()

    await connector.open_async()
    pool_kwargs = connector.pool.init_kwargs  # type: ignore[attr-defined]

    assert (await pool_kwargs["kwargs"]())["password"] == "token-2"


async def test_listen_notify__retries_after_failure(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    monkeypatch.setattr(lakebase_connector, "LISTEN_RETRY_DELAY", 0)
    parent = mocker.patch.object(
        psycopg_connector.PsycopgConnector,
        "listen_notify",
        side_effect=[
            RuntimeError("503 from the workspace"),
            exceptions.ConnectorException(),
            asyncio.CancelledError(),
        ],
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    with pytest.raises(asyncio.CancelledError):
        await connector.listen_notify(
            on_notification=mocker.AsyncMock(), channels=iter(["some_channel"])
        )

    assert [call.kwargs["channels"] for call in parent.call_args_list] == [
        ["some_channel"]
    ] * 3


async def test_listen_notify__callback_errors_propagate(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    monkeypatch.setattr(lakebase_connector, "LISTEN_RETRY_DELAY", 0)
    parent_calls: list[list[str]] = []

    async def parent_listen_notify(
        self: Any, on_notification: Any, channels: list[str]
    ) -> None:
        parent_calls.append(channels)
        if len(parent_calls) > 1:  # a retry: end the loop instead of hanging
            raise asyncio.CancelledError
        await on_notification(channel="some_channel", payload="{}")

    monkeypatch.setattr(
        psycopg_connector.PsycopgConnector, "listen_notify", parent_listen_notify
    )
    on_notification = mocker.AsyncMock(side_effect=ValueError("bad payload"))
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    with pytest.raises(ValueError, match="bad payload"):
        await connector.listen_notify(
            on_notification=on_notification, channels=["some_channel"]
        )

    assert parent_calls == [["some_channel"]]
    on_notification.assert_awaited_once_with(channel="some_channel", payload="{}")


async def test_listen_notify__gives_up_after_consecutive_failures(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    monkeypatch.setattr(lakebase_connector, "LISTEN_RETRY_DELAY", 0)
    monkeypatch.setattr(lakebase_connector, "LISTEN_MAX_ATTEMPTS", 3)
    parent = mocker.patch.object(
        psycopg_connector.PsycopgConnector,
        "listen_notify",
        side_effect=[
            RuntimeError("LISTEN refused"),
            RuntimeError("LISTEN refused"),
            RuntimeError("LISTEN refused"),
            asyncio.CancelledError(),  # only reached if it does not give up
        ],
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    with pytest.raises(RuntimeError, match="LISTEN refused"):
        await connector.listen_notify(
            on_notification=mocker.AsyncMock(), channels=["some_channel"]
        )

    assert parent.call_count == 3


async def test_listen_notify__failure_count_resets_after_healthy_run(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    now = [0.0]
    monkeypatch.setattr(lakebase_connector, "LISTEN_RETRY_DELAY", 0)
    monkeypatch.setattr(lakebase_connector, "LISTEN_MAX_ATTEMPTS", 3)
    monkeypatch.setattr(lakebase_connector, "monotonic", lambda: now[0])

    def fail_quickly() -> None:
        raise RuntimeError("transient")

    healthy = object()

    def stop() -> None:
        raise asyncio.CancelledError

    outcomes = iter([fail_quickly, fail_quickly, healthy, fail_quickly, stop])

    async def parent_loop_notify(self: Any, **kwargs: Any) -> None:
        now[0] += lakebase_connector.LISTEN_HEALTHY_DURATION  # listened a minute
        raise RuntimeError("connection lost")

    async def parent_listen_notify(self: Any, **kwargs: Any) -> None:
        outcome = next(outcomes)
        if outcome is healthy:
            await self._loop_notify(
                on_notification=kwargs["on_notification"], connection=None
            )
        else:
            outcome()

    monkeypatch.setattr(
        psycopg_connector.PsycopgConnector, "listen_notify", parent_listen_notify
    )
    monkeypatch.setattr(
        psycopg_connector.PsycopgConnector, "_loop_notify", parent_loop_notify
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    # Four failures in total, but never three in a row without a healthy run.
    with pytest.raises(asyncio.CancelledError):
        await connector.listen_notify(
            on_notification=mocker.AsyncMock(), channels=["some_channel"]
        )


async def test_listen_notify__slow_failures_still_give_up(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    # Attempts that take long to fail (SDK retries, an unreachable host) never
    # reached LISTEN, so they must not count as a healthy run.
    now = [0.0]
    monkeypatch.setattr(lakebase_connector, "LISTEN_RETRY_DELAY", 0)
    monkeypatch.setattr(lakebase_connector, "LISTEN_MAX_ATTEMPTS", 3)
    monkeypatch.setattr(lakebase_connector, "monotonic", lambda: now[0])
    calls = []

    async def parent_listen_notify(self: Any, **kwargs: Any) -> None:
        calls.append(kwargs)
        if len(calls) > 3:  # only reached if it does not give up
            raise asyncio.CancelledError
        now[0] += 130  # e.g. a connection attempt timing out
        raise RuntimeError("connection timed out")

    monkeypatch.setattr(
        psycopg_connector.PsycopgConnector, "listen_notify", parent_listen_notify
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    with pytest.raises(RuntimeError, match="connection timed out"):
        await connector.listen_notify(
            on_notification=mocker.AsyncMock(), channels=["some_channel"]
        )

    assert len(calls) == 3


async def test_listen_notify__callback_error_keeps_its_cause(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    async def parent_listen_notify(
        self: Any, on_notification: Any, **kwargs: Any
    ) -> None:
        await on_notification(channel="some_channel", payload="{}")

    async def on_notification(*, channel: str, payload: str) -> None:
        try:
            raise KeyError("job_id")
        except KeyError as exc:
            raise ValueError("bad payload") from exc

    monkeypatch.setattr(
        psycopg_connector.PsycopgConnector, "listen_notify", parent_listen_notify
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )

    with pytest.raises(ValueError, match="bad payload") as exc_info:
        await connector.listen_notify(
            on_notification=on_notification, channels=["some_channel"]
        )

    # The chain is the callback's own, without the connector's wrapper.
    assert isinstance(exc_info.value.__cause__, KeyError)
    assert isinstance(exc_info.value.__context__, KeyError)


async def test_listen_notify__listener_connection_uses_the_provider(
    fake_workspace: FakeWorkspace, mocker, monkeypatch
):
    # The listener opens its own connection outside the pool; it must get the
    # same credentials, resolved off the event loop.
    import psycopg
    import psycopg_pool

    monkeypatch.setattr(lakebase_connector, "LISTEN_MAX_ATTEMPTS", 1)
    connect = mocker.patch.object(
        psycopg.AsyncConnection, "connect", side_effect=RuntimeError("stop here")
    )
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT,
        workspace_client=fake_workspace,
        min_size=0,
        max_size=1,
        pool_factory=psycopg_pool.AsyncConnectionPool,
    )
    await connector.open_async()
    try:
        with pytest.raises(RuntimeError, match="stop here"):
            await connector.listen_notify(
                on_notification=mocker.AsyncMock(), channels=["some_channel"]
            )
    finally:
        await connector.close_async()

    listener_kwargs = connect.call_args.kwargs
    assert listener_kwargs["password"] == "token-1"
    assert listener_kwargs["sslmode"] == "verify-full"
    [thread_name] = fake_workspace.postgres.mint_thread_names
    assert thread_name.startswith("lakebase-credentials")


async def test_open_async__failure_cleans_up_so_it_can_be_retried(
    fake_workspace: FakeWorkspace,
):
    pools: list[Any] = []

    class FailingFirstOpenPool(FakeAsyncPool):
        closed = False

        async def open(self, wait: bool = False) -> None:
            # Like psycopg_pool, connection attempts resolve credentials first.
            await self.init_kwargs["kwargs"]()
            if len(pools) == 1:
                raise TimeoutError("pool did not become ready")

        async def close(self) -> None:
            self.closed = True

    def pool_factory(**kwargs: Any) -> FailingFirstOpenPool:
        pool = FailingFirstOpenPool(**kwargs)
        pools.append(pool)
        return pool

    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace, pool_factory=pool_factory
    )

    with pytest.raises(TimeoutError, match="did not become ready"):
        await connector.open_async()

    # The half-opened pool is closed and dropped, and the credential thread
    # it started has stopped.
    assert pools[0].closed
    with pytest.raises(exceptions.AppNotOpen):
        _ = connector.pool
    [credential_thread_id] = fake_workspace.postgres.mint_thread_ids
    for _ in range(100):
        if not any(t.ident == credential_thread_id for t in threading.enumerate()):
            break
        await asyncio.sleep(0.01)
    else:
        pytest.fail("credential thread still running after the failed open")

    # Opening again starts from scratch.
    await connector.open_async()
    assert connector.pool is pools[1]
    assert (await pools[1].init_kwargs["kwargs"]())["password"]


async def test_open_async__overlapping_open_waits_for_the_first(
    fake_workspace: FakeWorkspace,
):
    # The parent stores its pool before waiting for it to open. A second open
    # must not return that pool early, or the first open's cleanup would
    # close the pool the second caller is using.
    pools: list[Any] = []
    entered_first_open = asyncio.Event()
    release_first_open = asyncio.Event()

    class SlowFailingFirstOpenPool(FakeAsyncPool):
        closed = False

        async def open(self, wait: bool = False) -> None:
            if len(pools) == 1:
                entered_first_open.set()
                await release_first_open.wait()
                raise TimeoutError("pool did not become ready")

        async def close(self) -> None:
            self.closed = True

    def pool_factory(**kwargs: Any) -> SlowFailingFirstOpenPool:
        pool = SlowFailingFirstOpenPool(**kwargs)
        pools.append(pool)
        return pool

    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace, pool_factory=pool_factory
    )

    first = asyncio.create_task(connector.open_async())
    await asyncio.wait_for(entered_first_open.wait(), timeout=1)
    second = asyncio.create_task(connector.open_async())
    await yield_to_other_tasks()

    # The second open is waiting for the first, and has not taken its pool.
    assert not second.done()
    assert len(pools) == 1
    release_first_open.set()

    with pytest.raises(TimeoutError):
        await first
    await second

    assert connector.pool is pools[1]
    assert not pools[1].closed


async def test_open_async__cleanup_completes_when_closing_the_pool_fails(
    fake_workspace: FakeWorkspace,
):
    pools: list[Any] = []

    class FailingPool(FakeAsyncPool):
        async def open(self, wait: bool = False) -> None:
            await self.init_kwargs["kwargs"]()
            if len(pools) == 1:
                raise TimeoutError("pool did not become ready")

        async def close(self) -> None:
            if len(pools) == 1:
                raise RuntimeError("close failed")

    def pool_factory(**kwargs: Any) -> FailingPool:
        pool = FailingPool(**kwargs)
        pools.append(pool)
        return pool

    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace, pool_factory=pool_factory
    )

    # The open's own error is what the caller sees.
    with pytest.raises(TimeoutError, match="did not become ready"):
        await connector.open_async()

    with pytest.raises(exceptions.AppNotOpen):
        _ = connector.pool
    [credential_thread_id] = fake_workspace.postgres.mint_thread_ids
    for _ in range(100):
        if not any(t.ident == credential_thread_id for t in threading.enumerate()):
            break
        await asyncio.sleep(0.01)
    else:
        pytest.fail("credential thread still running after the failed cleanup")

    await connector.open_async()
    assert connector.pool is pools[1]


async def test_close_async__waits_for_an_open_in_progress(
    fake_workspace: FakeWorkspace,
):
    # A close during an open must not close the pool before the open returns
    # it, or the open would report success with no pool.
    pools: list[Any] = []
    entered_open = asyncio.Event()
    release_open = asyncio.Event()

    class SlowOpenPool(FakeAsyncPool):
        closed = False

        async def open(self, wait: bool = False) -> None:
            entered_open.set()
            await release_open.wait()

        async def close(self) -> None:
            self.closed = True

    def pool_factory(**kwargs: Any) -> SlowOpenPool:
        pool = SlowOpenPool(**kwargs)
        pools.append(pool)
        return pool

    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace, pool_factory=pool_factory
    )
    opening = asyncio.create_task(connector.open_async())
    await asyncio.wait_for(entered_open.wait(), timeout=1)
    closing = asyncio.create_task(connector.close_async())
    await yield_to_other_tasks()

    assert not closing.done()
    assert not pools[0].closed
    release_open.set()
    await opening
    await closing

    assert pools[0].closed
    with pytest.raises(exceptions.AppNotOpen):
        _ = connector.pool


@pytest.mark.parametrize("close_fails", [False, True])
def test_sync_open__failure_cleans_up_so_it_can_be_retried(
    fake_workspace: FakeWorkspace, mocker, close_fails: bool
):
    pools: list[Any] = []

    class FakeSyncPool:
        check_connection = staticmethod(lambda connection: None)

        def __init__(self, **kwargs: Any) -> None:
            self.init_kwargs = kwargs
            self.closed = False
            pools.append(self)

        def open(self, wait: bool = False) -> None:
            self.init_kwargs["kwargs"]()  # psycopg_pool resolves credentials
            if len(pools) == 1:
                raise TimeoutError("pool did not become ready")

        def close(self) -> None:
            self.closed = True
            if close_fails and len(pools) == 1:
                raise RuntimeError("close failed")

    mocker.patch("psycopg_pool.ConnectionPool", FakeSyncPool)
    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace
    )
    sync_connector = connector.get_sync_connector()

    with pytest.raises(TimeoutError, match="did not become ready"):
        sync_connector.open()

    assert pools[0].closed
    with pytest.raises(exceptions.AppNotOpen):
        _ = sync_connector.pool  # type: ignore[attr-defined]
    sync_connector.open()
    assert sync_connector.pool is pools[1]  # type: ignore[attr-defined]


def test_lifecycle_lock_works_across_event_loops(fake_workspace: FakeWorkspace):
    # An app can be opened and closed from several asyncio.run() calls; the
    # lock serializing open and close must not stay bound to the first loop.
    class SlowOpenPool(FakeAsyncPool):
        async def open(self, wait: bool = False) -> None:
            await asyncio.sleep(0.01)  # holds the lock across a suspension

    connector = lakebase.LakebaseConnector(
        endpoint=ENDPOINT, workspace_client=fake_workspace, pool_factory=SlowOpenPool
    )

    async def contended_open_and_close() -> None:
        opening = asyncio.create_task(connector.open_async())
        await yield_to_other_tasks()  # the open now holds the lock
        # The close has to wait for the lock, which ties the lock to this loop.
        await connector.close_async()
        await opening

    asyncio.run(contended_open_and_close())
    asyncio.run(contended_open_and_close())
