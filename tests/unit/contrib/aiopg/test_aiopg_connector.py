from __future__ import annotations

import asyncio
import collections

import psycopg2
import pytest

from procrastinate import exceptions
from procrastinate.contrib.aiopg import aiopg_connector

from ....helpers import wait_or_fail


@pytest.fixture
def connector():
    return aiopg_connector.AiopgConnector()


async def test_adapt_pool_args_on_connect(mocker):
    called = []

    async def on_connect(connection):
        called.append(connection)

    args = aiopg_connector.AiopgConnector._adapt_pool_args(
        pool_args={"on_connect": on_connect}, json_loads=None
    )

    assert args["on_connect"] is not on_connect

    connection = mocker.Mock(_pool=None)
    await args["on_connect"](connection)

    assert called == [connection]


@pytest.mark.parametrize(
    "exc_type, expected_type",
    [
        (psycopg2.errors.UniqueViolation, exceptions.UniqueViolation),
        (psycopg2.errors.DatabaseError, exceptions.ConnectorException),
        (psycopg2.errors.OperationalError, exceptions.OperationalError),
        (psycopg2.errors.AdminShutdown, exceptions.OperationalError),
    ],
)
async def test_wrap_exceptions_wraps(exc_type, expected_type):
    @aiopg_connector.wrap_exceptions()
    async def corofunc():
        raise exc_type

    coro = corofunc()

    with pytest.raises(expected_type):
        await coro


async def test_wrap_exceptions_success():
    @aiopg_connector.wrap_exceptions()
    async def corofunc(a, b):
        return a, b

    assert await corofunc(1, 2) == (1, 2)


@pytest.mark.parametrize(
    "maxsize, expected_calls_count",
    [
        pytest.param(5, 6, id="Valid maxsize"),
        pytest.param("5", 1, id="Invalid maxsize"),
    ],
)
async def test_wrap_query_exceptions_reached_max_tries(
    mocker, maxsize, expected_calls_count
):
    called = []

    @aiopg_connector.wrap_query_exceptions
    async def corofunc(connector):
        called.append(True)
        raise psycopg2.errors.OperationalError(
            "server closed the connection unexpectedly"
        )

    connector = mocker.Mock(_pool=mocker.Mock(maxsize=maxsize))
    coro = corofunc(connector)

    with pytest.raises(exceptions.OperationalError) as excinfo:
        await coro

    assert len(called) == expected_calls_count
    assert (
        str(excinfo.value)
        == f"Could not get a valid connection after {expected_calls_count} tries"
    )


@pytest.mark.parametrize(
    "exception_class", [Exception, psycopg2.errors.OperationalError]
)
async def test_wrap_query_exceptions_unhandled_exception(mocker, exception_class):
    called = []

    @aiopg_connector.wrap_query_exceptions
    async def corofunc(connector):
        called.append(True)
        raise exception_class("foo")

    connector = mocker.Mock(_pool=mocker.Mock(maxsize=5))
    coro = corofunc(connector)

    with pytest.raises(exception_class):
        await coro

    assert len(called) == 1


async def test_wrap_query_exceptions_success(mocker):
    called = []

    @aiopg_connector.wrap_query_exceptions
    async def corofunc(connector, a, b):
        if len(called) < 2:
            called.append(True)
            raise psycopg2.errors.OperationalError(
                "server closed the connection unexpectedly"
            )
        return a, b

    connector = mocker.Mock(_pool=mocker.Mock(maxsize=5))

    assert await corofunc(connector, 1, 2) == (1, 2)
    assert len(called) == 2


@pytest.mark.parametrize(
    "method_name",
    [
        "_create_pool",
        "close_async",
        "execute_query_async",
        "_execute_query_connection",
        "execute_query_one_async",
        "execute_query_all_async",
        "listen_notify",
        "_loop_notify",
    ],
)
def test_wrap_exceptions_applied(method_name, connector):
    assert hasattr(getattr(connector, method_name), "__wrapped__")


async def test_listen_notify_pool_one_connection(mocker, caplog, connector):
    pool = mocker.Mock(maxsize=1)
    await connector.open_async(pool)
    caplog.clear()

    await connector.listen_notify(None, None)

    assert {e.action for e in caplog.records} == {"listen_notify_disabled"}


# mocker and async don't play very well together (yet), so it's easier to create
# stubs
@pytest.fixture
def fake_connector(mocker):
    class FakePool:
        _free = collections.deque()

        def terminate(self):
            pass

    class FakeConnector(aiopg_connector.AiopgConnector):
        create_pool_called = False
        create_pool_args = None

        async def _create_pool(self, pool_args):
            self.create_pool_called = True
            self.create_pool_args = pool_args
            return FakePool()

    return FakeConnector()


async def test_open_async_no_pool_specified(fake_connector):
    await fake_connector.open_async()

    assert fake_connector._pool_externally_set is False
    assert fake_connector.create_pool_called is True
    assert fake_connector.create_pool_args == fake_connector._pool_args


async def test_open_async_pool_argument_specified(fake_connector):
    pool = object()
    await fake_connector.open_async(pool)

    assert fake_connector._pool_externally_set is True
    assert fake_connector.create_pool_called is False
    assert fake_connector._pool == pool


def test_get_pool(connector):
    with pytest.raises(exceptions.AppNotOpen):
        _ = connector.pool


async def test_loop_notify_cancelled_despite_swallowed_cancellation(connector):
    listening = asyncio.Event()
    swallowed = False

    class Notifies:
        async def get(self):
            nonlocal swallowed
            listening.set()
            try:
                await asyncio.Event().wait()
            except asyncio.CancelledError:
                if swallowed:
                    raise
                swallowed = True
                raise psycopg2.OperationalError from None

    class Connection:
        closed = False
        notifies = Notifies()

    async def handle_notification(channel: str, payload: str):
        pass

    task = asyncio.create_task(
        connector._loop_notify(
            on_notification=handle_notification, connection=Connection()
        )
    )
    await wait_or_fail(listening.wait())

    task.cancel()

    with pytest.raises(asyncio.CancelledError):
        await wait_or_fail(task)


class FailingAcquire:
    def __init__(self, exc: BaseException):
        self.exc = exc

    async def __aenter__(self):
        raise self.exc

    async def __aexit__(self, *args):
        pass


class FailingPool:
    """A pool where getting a connection fails (aiopg raises a plain
    TimeoutError when its acquire timeout expires)."""

    maxsize = 5

    def __init__(self, exc: BaseException):
        self.exc = exc

    async def cursor(self):
        raise self.exc

    def acquire(self):
        return FailingAcquire(self.exc)


@pytest.mark.parametrize(
    "method_name",
    ["execute_query_async", "execute_query_one_async", "execute_query_all_async"],
)
async def test_acquire_timeout_is_an_operational_error(connector, method_name):
    await connector.open_async(FailingPool(TimeoutError()))

    with pytest.raises(exceptions.OperationalError) as excinfo:
        await getattr(connector, method_name)("SELECT 1")

    assert isinstance(excinfo.value.__cause__, TimeoutError)


async def test_listen_notify_acquire_timeout_is_an_operational_error(connector):
    await connector.open_async(FailingPool(TimeoutError()))

    with pytest.raises(exceptions.OperationalError):
        await connector.listen_notify(on_notification=None, channels=["foo"])


@pytest.mark.parametrize("method_name", ["execute_query_async", "listen_notify"])
async def test_acquire_cancellation_is_not_wrapped(connector, method_name):
    await connector.open_async(FailingPool(asyncio.CancelledError()))
    kwargs = {"on_notification": None, "channels": ["foo"]}

    with pytest.raises(asyncio.CancelledError):
        if method_name == "listen_notify":
            await connector.listen_notify(**kwargs)
        else:
            await connector.execute_query_async("SELECT 1")


async def test_query_timeout_is_not_an_operational_error(connector):
    class Cursor:
        async def execute(self, query, arguments):
            raise TimeoutError

    class CursorContext:
        def __enter__(self):
            return Cursor()

        def __exit__(self, *args):
            pass

    class Pool:
        maxsize = 5

        async def cursor(self):
            return CursorContext()

    await connector.open_async(Pool())

    with pytest.raises(TimeoutError):
        await connector.execute_query_async("SELECT 1")
