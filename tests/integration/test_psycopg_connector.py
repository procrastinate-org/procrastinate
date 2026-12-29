from __future__ import annotations

import asyncio
import functools
import json

import asgiref.sync
import attr
import pytest

from procrastinate import exceptions, manager, psycopg_connector, sync_psycopg_connector


@pytest.fixture
async def psycopg_connector_factory(psycopg_connection_params):
    connectors = []

    async def _(**kwargs):
        json_dumps = kwargs.pop("json_dumps", None)
        json_loads = kwargs.pop("json_loads", None)
        psycopg_connection_params.update(kwargs)
        connector = psycopg_connector.PsycopgConnector(
            json_dumps=json_dumps, json_loads=json_loads, **psycopg_connection_params
        )
        connectors.append(connector)
        await connector.open_async()
        return connector

    yield _
    for connector in connectors:
        await connector.close_async()


@pytest.mark.parametrize(
    "method_name, expected",
    [
        ("execute_query_one_async", {"json": {"a": "a", "b": "foo"}}),
        ("execute_query_all_async", [{"json": {"a": "a", "b": "foo"}}]),
    ],
)
async def test_execute_query_json_dumps(
    psycopg_connector_factory, mocker, method_name, expected
):
    class NotJSONSerializableByDefault:
        pass

    def encode(obj):
        if isinstance(obj, NotJSONSerializableByDefault):
            return "foo"
        raise TypeError()

    query = "SELECT %(arg)s::jsonb as json"
    arg = {"a": "a", "b": NotJSONSerializableByDefault()}
    json_dumps = functools.partial(json.dumps, default=encode)
    connector = await psycopg_connector_factory(json_dumps=json_dumps)
    method = getattr(connector, method_name)

    result = await method(query, arg=arg)
    assert result == expected


async def test_json_loads(psycopg_connector_factory, mocker):
    @attr.dataclass
    class Param:
        p: int

    def decode(dct):
        if "b" in dct:
            dct["b"] = Param(p=dct["b"])
        return dct

    json_loads = functools.partial(json.loads, object_hook=decode)

    query = "SELECT %(arg)s::jsonb as json"
    arg = {"a": 1, "b": 2}
    connector = await psycopg_connector_factory(json_loads=json_loads)

    result = await connector.execute_query_one_async(query, arg=arg)
    assert result["json"] == {"a": 1, "b": Param(p=2)}


async def test_wrap_exceptions(psycopg_connector):
    await psycopg_connector.execute_query_async(
        """SELECT procrastinate_defer_jobs_v2(
            ARRAY[
                ROW(
                    'queue'::character varying,
                    'foo'::character varying,
                    0::integer,
                    NULL::text,
                    'same_queueing_lock'::text,
                    '{}'::jsonb,
                    NULL::timestamptz,
                    'ordered'::procrastinate_lock_mode
                )
            ]::procrastinate_job_to_defer_v2[]
        ) AS id;"""
    )
    with pytest.raises(exceptions.UniqueViolation) as excinfo:
        await psycopg_connector.execute_query_async(
            """SELECT procrastinate_defer_jobs_v2(
                ARRAY[
                    ROW(
                        'queue'::character varying,
                        'foo'::character varying,
                        0::integer,
                        NULL::text,
                        'same_queueing_lock'::text,
                        '{}'::jsonb,
                        NULL::timestamptz,
                        'ordered'::procrastinate_lock_mode
                    )
                ]::procrastinate_job_to_defer_v2[]
            ) AS id;"""
        )
    assert excinfo.value.constraint_name == manager.QUEUEING_LOCK_CONSTRAINT
    assert excinfo.value.queueing_lock == "same_queueing_lock"
    assert "(queueing_lock)=(same_queueing_lock)" in str(excinfo.value)


async def test_execute_query(psycopg_connector):
    assert (
        await psycopg_connector.execute_query_async(
            "COMMENT ON TABLE \"procrastinate_jobs\" IS 'foo' "
        )
        is None
    )
    result = await psycopg_connector.execute_query_one_async(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == {"obj_description": "foo"}

    result = await psycopg_connector.execute_query_all_async(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == [{"obj_description": "foo"}]


async def test_execute_query_sync(psycopg_connector):
    @asgiref.sync.sync_to_async()
    def sync():
        assert (
            psycopg_connector.execute_query(
                "COMMENT ON TABLE \"procrastinate_jobs\" IS 'foo' "
            )
            is None
        )
        result = psycopg_connector.execute_query_one(
            "SELECT obj_description('public.procrastinate_jobs'::regclass)"
        )
        assert result == {"obj_description": "foo"}

        result = psycopg_connector.execute_query_all(
            "SELECT obj_description('public.procrastinate_jobs'::regclass)"
        )
        assert result == [{"obj_description": "foo"}]

    await sync()


async def test_execute_query_interpolate(psycopg_connector):
    result = await psycopg_connector.execute_query_one_async(
        "SELECT %(foo)s as foo;", foo="bar"
    )
    assert result == {"foo": "bar"}


@pytest.mark.filterwarnings("error::ResourceWarning")
async def test_execute_query_simultaneous(psycopg_connector):
    # two coroutines doing execute_query_async simultaneously
    #
    # the test may fail if the connector fails to properly parallelize connections

    async def query():
        await psycopg_connector.execute_query_async("SELECT 1")

    try:
        await asyncio.gather(query(), query())
    except ResourceWarning:
        pytest.fail("ResourceWarning")


async def test_close_async(psycopg_connector):
    await psycopg_connector.execute_query_async("SELECT 1")
    pool = psycopg_connector._async_pool
    await psycopg_connector.close_async()
    assert pool.closed is True
    assert psycopg_connector._async_pool is None


async def test_listen_notify(psycopg_connector):
    channel = "somechannel"
    event = asyncio.Event()
    received_args: list[dict] = []

    async def handle_notification(*, channel: str, payload: str):
        event.set()
        received_args.append({"channel": channel, "payload": payload})

    task = asyncio.ensure_future(
        psycopg_connector.listen_notify(
            channels=[channel], on_notification=handle_notification
        )
    )
    try:
        await asyncio.sleep(0.1)
        await psycopg_connector.execute_query_async(
            f"""NOTIFY "{channel}", 'somepayload' """
        )
        await asyncio.wait_for(event.wait(), timeout=1)
        args = received_args.pop()
        assert args["channel"] == "somechannel"
        assert args["payload"] == "somepayload"
    except TimeoutError:
        pytest.fail("Notify not received within 1 sec")
    finally:
        task.cancel()


@pytest.mark.parametrize("autocommit", [False, True])
async def test_listener_always_uses_autocommit(psycopg_connector_factory, autocommit):
    options = {"autocommit": autocommit, "application_name": "test-listener"}
    connector = await psycopg_connector_factory(kwargs=options)

    async with connector._get_standalone_connection() as connection:
        assert connection.autocommit is True
        assert connection.info.parameter_status("application_name") == "test-listener"

    assert options["autocommit"] is autocommit
    async with connector.pool.connection() as pooled:
        assert pooled.autocommit is autocommit


async def test_get_standalone_connection_applies_configure(psycopg_connector_factory):
    async def configure(connection):
        connection.attr = "value"

    connector = await psycopg_connector_factory(configure=configure)

    async with connector._get_standalone_connection() as connection:
        assert connection.attr == "value"


async def test_loop_notify_stop_when_connection_closed(psycopg_connector):
    # We want to make sure that the when the connection is closed, the loop end.
    async def handle_notification(channel: str, payload: str):
        pass

    await psycopg_connector.open_async()
    async with psycopg_connector._async_pool.connection() as connection:
        coro = psycopg_connector._loop_notify(
            on_notification=handle_notification, connection=connection
        )

    await psycopg_connector._async_pool.close()
    assert connection.closed

    try:
        await asyncio.wait_for(coro, 1)
    except TimeoutError:
        pytest.fail("Failed to detect that connection was closed and stop")


async def test_loop_notify_timeout(psycopg_connector):
    # We want to make sure that when the listen starts, we don't listen forever. If the
    # connection closes, we eventually finish the coroutine.

    event = asyncio.Event()

    async def handle_notification(channel: str, payload: str):
        event.set()

    await psycopg_connector.open_async()
    async with psycopg_connector._async_pool.connection() as connection:
        task = asyncio.ensure_future(
            psycopg_connector._loop_notify(
                on_notification=handle_notification, connection=connection
            )
        )
        assert not task.done()

    await psycopg_connector._async_pool.close()
    assert connection.closed

    try:
        await asyncio.wait_for(task, 0.2)
    except TimeoutError:
        pytest.fail("Failed to detect that connection was closed and stop")

    assert not event.is_set()


async def test_get_sync_connector__open(psycopg_connector):
    assert psycopg_connector.get_sync_connector() is psycopg_connector
    await psycopg_connector.close_async()


async def test_get_sync_connector__not_open(not_opened_psycopg_connector):
    sync = not_opened_psycopg_connector.get_sync_connector()
    assert isinstance(sync, sync_psycopg_connector.SyncPsycopgConnector)
    assert not_opened_psycopg_connector.get_sync_connector() is sync
    assert sync._pool_args == not_opened_psycopg_connector._pool_args


async def test_execute_query_all_async_with_connection(psycopg_connector):
    async with psycopg_connector.pool.connection() as conn:
        result = await psycopg_connector.execute_query_all_async_with_connection(
            conn, "SELECT %(arg)s as col", arg=1
        )
    assert result == [{"col": 1}]


async def test_defer_with_external_connection_commit(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, sql

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_task(x):
        pass

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        await my_async_task.configure(connection=conn).defer_async(x=1)
        await conn.commit()

    # Job should be in DB after commit
    jobs = await psycopg_connector.execute_query_all_async(
        query=sql.queries["list_jobs"],
        ids=None,
        queue_name=None,
        task_name=None,
        status=None,
        lock=None,
        queueing_lock=None,
        worker_id=None,
    )
    assert len(jobs) >= 1
    assert any(
        j["task_name"] == "tests.integration.test_psycopg_connector.my_async_task"
        for j in jobs
    )


async def test_defer_with_external_connection_rollback(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, sql

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_rollback_task(x):
        pass

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        await my_async_rollback_task.configure(connection=conn).defer_async(x=1)
        await conn.rollback()

    # Job should NOT be in DB after rollback
    jobs = await psycopg_connector.execute_query_all_async(
        query=sql.queries["list_jobs"],
        ids=None,
        queue_name=None,
        task_name="tests.integration.test_psycopg_connector.my_async_rollback_task",
        status=None,
        lock=None,
        queueing_lock=None,
        worker_id=None,
    )
    assert len(jobs) == 0


async def test_batch_defer_with_external_connection_commit(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, sql

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_batch_task(x):
        pass

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        await my_async_batch_task.configure(connection=conn).batch_defer_async(
            {"x": 1}, {"x": 2}
        )
        await conn.commit()

    jobs = await psycopg_connector.execute_query_all_async(
        query=sql.queries["list_jobs"],
        ids=None,
        queue_name=None,
        task_name=None,
        status=None,
        lock=None,
        queueing_lock=None,
        worker_id=None,
    )
    assert len(jobs) >= 2
    assert (
        sum(
            j["task_name"]
            == "tests.integration.test_psycopg_connector.my_async_batch_task"
            for j in jobs
        )
        == 2
    )


async def test_batch_defer_with_external_connection_rollback(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, sql

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_batch_rollback_task(x):
        pass

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        await my_async_batch_rollback_task.configure(connection=conn).batch_defer_async(
            {"x": 1}, {"x": 2}
        )
        await conn.rollback()

    jobs = await psycopg_connector.execute_query_all_async(
        query=sql.queries["list_jobs"],
        ids=None,
        queue_name=None,
        task_name="tests.integration.test_psycopg_connector.my_async_batch_rollback_task",
        status=None,
        lock=None,
        queueing_lock=None,
        worker_id=None,
    )
    assert len(jobs) == 0


async def test_execute_query_one_async_with_connection(psycopg_connector):
    async with psycopg_connector.pool.connection() as conn:
        result = await psycopg_connector.execute_query_one_async_with_connection(
            conn, "SELECT %(arg)s as col", arg=1
        )
    assert result == {"col": 1}


async def test_cancel_job_with_external_connection_commit(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, jobs

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_cancel_task(x):
        pass

    job_id = await my_async_cancel_task.defer_async(x=1)

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        cancelled = await app.job_manager.cancel_job_by_id_async(
            job_id, connection=conn
        )
        assert cancelled is True
        await conn.commit()

    status = await app.job_manager.get_job_status_async(job_id)
    assert status == jobs.Status.CANCELLED


async def test_cancel_job_with_external_connection_rollback(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, jobs

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_cancel_rollback_task(x):
        pass

    job_id = await my_async_cancel_rollback_task.defer_async(x=1)

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        cancelled = await app.job_manager.cancel_job_by_id_async(
            job_id, connection=conn
        )
        assert cancelled is True
        await conn.rollback()

    # The cancellation was rolled back, the job is still up for grabs
    status = await app.job_manager.get_job_status_async(job_id)
    assert status == jobs.Status.TODO


async def test_get_job_status_with_external_connection(
    psycopg_connector, connection_params
):
    import psycopg

    from procrastinate import App, jobs

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_async_status_task(x):
        pass

    job_id = await my_async_status_task.defer_async(x=1)

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    async with await psycopg.AsyncConnection.connect(
        conninfo, autocommit=False
    ) as conn:
        status = await app.job_manager.get_job_status_async(job_id, connection=conn)
    assert status == jobs.Status.TODO


async def test_execute_query_with_sync_connection(psycopg_connector, connection_params):
    import psycopg

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)

    @asgiref.sync.sync_to_async()
    def sync():
        with psycopg.connect(conninfo) as conn:
            one = psycopg_connector.execute_query_one_with_connection(
                conn, "SELECT %(arg)s as col", arg=1
            )
            rows = psycopg_connector.execute_query_all_with_connection(
                conn, "SELECT %(arg)s as col", arg=1
            )
        return one, rows

    assert await sync() == ({"col": 1}, [{"col": 1}])


async def test_execute_query_with_async_connection_from_sync(psycopg_connector):
    async with psycopg_connector.pool.connection() as conn:

        @asgiref.sync.sync_to_async()
        def sync():
            one = psycopg_connector.execute_query_one_with_connection(
                conn, "SELECT %(arg)s as col", arg=1
            )
            rows = psycopg_connector.execute_query_all_with_connection(
                conn, "SELECT %(arg)s as col", arg=1
            )
            return one, rows

        assert await sync() == ({"col": 1}, [{"col": 1}])


@pytest.mark.parametrize("commit, expected_count", [(True, 1), (False, 0)])
async def test_sync_defer_with_external_sync_connection(
    psycopg_connector, connection_params, commit, expected_count
):
    # The async pool is open (e.g. inside a worker), but the caller defers
    # synchronously on its own psycopg.Connection.
    import psycopg

    from procrastinate import App, sql

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_sync_conn_task(x):
        pass

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)

    @asgiref.sync.sync_to_async()
    def sync():
        with psycopg.connect(conninfo, autocommit=False) as conn:
            my_sync_conn_task.configure(connection=conn).defer(x=1)
            if commit:
                conn.commit()
            else:
                conn.rollback()

    await sync()

    jobs = await psycopg_connector.execute_query_all_async(
        query=sql.queries["list_jobs"],
        ids=None,
        queue_name=None,
        task_name="tests.integration.test_psycopg_connector.my_sync_conn_task",
        status=None,
        lock=None,
        queueing_lock=None,
        worker_id=None,
    )
    assert len(jobs) == expected_count


@pytest.mark.parametrize(
    "commit, expected_status", [(True, "cancelled"), (False, "todo")]
)
async def test_sync_cancel_and_status_with_external_sync_connection(
    psycopg_connector, connection_params, commit, expected_status
):
    import psycopg

    from procrastinate import App, jobs

    app = App(connector=psycopg_connector)
    await app.open_async()

    @app.task
    def my_sync_conn_cancel_task(x):
        pass

    job_id = await my_sync_conn_cancel_task.defer_async(x=1)

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)

    @asgiref.sync.sync_to_async()
    def sync():
        with psycopg.connect(conninfo, autocommit=False) as conn:
            assert app.job_manager.cancel_job_by_id(job_id, connection=conn) is True
            status = app.job_manager.get_job_status(job_id, connection=conn)
            assert status == jobs.Status.CANCELLED
            if commit:
                conn.commit()
            else:
                conn.rollback()

    await sync()

    status = await app.job_manager.get_job_status_async(job_id)
    assert status == jobs.Status(expected_status)
