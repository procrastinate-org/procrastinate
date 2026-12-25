from __future__ import annotations

import datetime
import functools
import json

import psycopg2
import pytest
from django.core import exceptions as django_exceptions
from django.db.backends import utils as django_db_utils
from psycopg2 import extras as psycopg2_extras

import procrastinate.contrib.django
from procrastinate import exceptions, psycopg_connector
from procrastinate.contrib.aiopg import aiopg_connector
from procrastinate.contrib.django import django_connector as django_connector_module
from procrastinate.contrib.django import models


def encode(obj):
    if isinstance(obj, datetime.date):
        return {"__date__": obj.isoformat()}
    raise TypeError()


def decode(dct):
    if "__date__" in dct:
        return datetime.date.fromisoformat(dct["__date__"])
    return dct


json_dumps = functools.partial(json.dumps, default=encode)
json_loads = functools.partial(json.loads, object_hook=decode)


@pytest.fixture
def django_connector(db):
    return django_connector_module.DjangoConnector(alias="default")


@pytest.fixture
def json_django_connector(db):
    return django_connector_module.DjangoConnector(
        alias="default", json_dumps=json_dumps, json_loads=json_loads
    )


def test_wrap_exceptions__integrity_error(db):
    @procrastinate.contrib.django.app.task(queueing_lock="foo")
    def foo():
        pass

    with pytest.raises(exceptions.AlreadyEnqueued):
        foo.defer()
        foo.defer()


def test_wrap_exceptions_batch__integrity_error(db):
    @procrastinate.contrib.django.app.task(queueing_lock="bar")
    def bar():
        pass

    with pytest.raises(exceptions.AlreadyEnqueued):
        bar.batch_defer({}, {})


def test_get_sync_connector(django_connector):
    assert django_connector.get_sync_connector() is django_connector


def test_open(django_connector):
    assert django_connector.open() is None


def test_open_pool(django_connector):
    with pytest.raises(django_exceptions.ImproperlyConfigured):
        django_connector.open(pool=object())


def test_close(django_connector):
    assert django_connector.close() is None


async def test_open_async(django_connector):
    assert await django_connector.open_async() is None


async def test_open_pool_async(django_connector):
    with pytest.raises(django_exceptions.ImproperlyConfigured):
        await django_connector.open_async(pool=object())


async def test_close_async(django_connector):
    assert await django_connector.close_async() is None


async def test_execute_query_async(django_connector):
    assert (
        await django_connector.execute_query_async(
            "COMMENT ON TABLE \"procrastinate_jobs\" IS 'foo' "
        )
        is None
    )
    result = await django_connector.execute_query_one_async(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == {"obj_description": "foo"}

    result = await django_connector.execute_query_all_async(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == [{"obj_description": "foo"}]


def test_execute_query_sync(django_connector):
    assert (
        django_connector.execute_query(
            "COMMENT ON TABLE \"procrastinate_jobs\" IS 'foo' "
        )
        is None
    )
    result = django_connector.execute_query_one(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == {"obj_description": "foo"}

    result = django_connector.execute_query_all(
        "SELECT obj_description('public.procrastinate_jobs'::regclass)"
    )
    assert result == [{"obj_description": "foo"}]


def test_execute_query__json_dumps(db):
    connector = django_connector_module.DjangoConnector(json_dumps=json_dumps)

    # Without json_loads, jsonb values are still returned undecoded
    assert connector.execute_query_one(
        "SELECT %(arg)s::jsonb as json", arg={"a": datetime.date(2000, 1, 2)}
    ) == {"json": '{"a": {"__date__": "2000-01-02"}}'}


def test_execute_query__json_loads(db):
    connector = django_connector_module.DjangoConnector(json_loads=json_loads)

    assert connector.execute_query_one(
        "SELECT %(arg)s::jsonb as json", arg={"a": {"__date__": "2000-01-02"}}
    ) == {"json": {"a": datetime.date(2000, 1, 2)}}


def test_execute_query__json_sync(json_django_connector):
    query = "SELECT %(arg)s::jsonb as json"
    arg = {"a": datetime.date(2000, 1, 2)}

    assert json_django_connector.execute_query_one(query, arg=arg) == {"json": arg}
    assert json_django_connector.execute_query_all(query, arg=arg) == [{"json": arg}]


async def test_execute_query__json_async(json_django_connector):
    query = "SELECT %(arg)s::jsonb as json"
    arg = {"a": datetime.date(2000, 1, 2)}

    assert await json_django_connector.execute_query_one_async(query, arg=arg) == {
        "json": arg
    }
    assert await json_django_connector.execute_query_all_async(query, arg=arg) == [
        {"json": arg}
    ]


def test_execute_query__json_loads__psycopg2(mocker, connection_params):
    # Django provides psycopg2 cursors when it doesn't use psycopg 3.
    connection = psycopg2.connect(**connection_params)
    # Same as what Django does on its connections
    psycopg2_extras.register_default_jsonb(connection, loads=lambda x: x)

    wrapper = mocker.MagicMock()
    wrapper.cursor.side_effect = lambda: django_db_utils.CursorWrapper(
        connection.cursor(), wrapper
    )
    wrapper.wrap_database_errors.side_effect = lambda func: func
    mocker.patch.object(django_connector_module, "is_psycopg3", False)
    mocker.patch.object(django_connector_module, "connections", {"default": wrapper})

    query = """SELECT '{"a": {"__date__": "2000-01-02"}}'::jsonb as json"""
    try:
        assert django_connector_module.DjangoConnector(
            json_loads=json_loads
        ).execute_query_one(query) == {"json": {"a": datetime.date(2000, 1, 2)}}
        # The connection itself isn't affected
        assert django_connector_module.DjangoConnector().execute_query_one(query) == {
            "json": '{"a": {"__date__": "2000-01-02"}}'
        }
    finally:
        connection.close()


def test_json_functions__defer_and_list_jobs(json_django_connector):
    kwargs = [{"a": datetime.date(2000, 1, 2)}, {"a": datetime.date(2000, 1, 3)}]
    app = procrastinate.App(connector=json_django_connector)

    @app.task(name="json_defer_and_list_task")
    def json_task(a):
        pass

    json_task.defer(**kwargs[0])
    json_task.batch_defer(kwargs[1])

    jobs = app.job_manager.list_jobs(task="json_defer_and_list_task")
    assert [job.task_kwargs for job in jobs] == kwargs

    # json_loads must not leak to the Django connection, used by the ORM
    assert list(
        models.ProcrastinateJob.objects.filter(task_name="json_defer_and_list_task")
        .order_by("id")
        .values_list("args", flat=True)
    ) == [{"a": {"__date__": "2000-01-02"}}, {"a": {"__date__": "2000-01-03"}}]


@pytest.mark.parametrize(
    "installed, type",
    [
        ({"psycopg"}, psycopg_connector.PsycopgConnector),
        ({"aiopg"}, aiopg_connector.AiopgConnector),
    ],
)
async def test_get_worker_connector(installed, type, django_connector, mocker):
    def package_is_installed(name):
        return name in installed

    mocker.patch(
        "procrastinate.contrib.django.utils.package_is_installed",
        side_effect=package_is_installed,
    )

    connector = django_connector.get_worker_connector()

    assert isinstance(connector, type)

    await connector.open_async()
    try:
        assert await connector.execute_query_one_async("SELECT 1 as x") == {"x": 1}
    finally:
        await connector.close_async()


@pytest.mark.parametrize("installed", ["psycopg", "aiopg"])
async def test_get_worker_connector__json(installed, json_django_connector, mocker):
    mocker.patch(
        "procrastinate.contrib.django.utils.package_is_installed",
        side_effect=lambda name: name == installed,
    )
    arg = {"a": datetime.date(2000, 1, 2)}

    connector = json_django_connector.get_worker_connector()

    # Used by the CLI to parse the arguments of ``procrastinate defer``
    assert connector.json_loads is json_loads

    await connector.open_async()
    try:
        assert await connector.execute_query_one_async(
            "SELECT %(arg)s::jsonb as json", arg=arg
        ) == {"json": arg}
    finally:
        await connector.close_async()


async def test_get_worker_connector__error(django_connector, mocker):
    mocker.patch(
        "procrastinate.contrib.django.utils.package_is_installed",
        return_value=False,
    )

    with pytest.raises(django_exceptions.ImproperlyConfigured):
        django_connector.get_worker_connector()
