from __future__ import annotations

import datetime
import functools
import json

import pytest
from django.core import exceptions as django_exceptions
from django.core.management import call_command
from django.db import utils as db_utils

from procrastinate import blueprints
from procrastinate.contrib.django import apps, procrastinate_app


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


def test_procrastinate_command(capsys):
    with pytest.raises(SystemExit):
        call_command("procrastinate", "--help")

    out, _err = capsys.readouterr()
    assert "usage:  procrastinate" in out
    assert "{worker,defer,healthchecks,shell}" in out


def test_procrastinate_command__healthchecks(db, capsys):
    call_command("procrastinate", "healthchecks")

    out, _ = capsys.readouterr()
    expected = """Database connection: OK
Migrations: OK
Default Django Procrastinate App: OK
Worker App: OK"""
    assert out.strip() == expected


def test_procrastinate_command__healthchecks__connection_failure(db, mocker, capsys):
    connection = mocker.Mock()
    connection.ensure_connection.side_effect = db_utils.DatabaseError("boom")
    mocker.patch(
        "procrastinate.contrib.django.healthchecks.connections",
        {"default": connection},
    )

    with pytest.raises(SystemExit):
        call_command("procrastinate", "healthchecks")

    _, err = capsys.readouterr()
    assert "boom" in err


def test_procrastinate_command__healthchecks__migrations_executor_failure(
    db, mocker, capsys
):
    connection = mocker.Mock()
    connection.ensure_connection.side_effect = Exception("boom")
    mocker.patch(
        "django.db.migrations.executor.MigrationExecutor",
        side_effect=django_exceptions.ImproperlyConfigured("boom"),
    )

    with pytest.raises(SystemExit):
        call_command("procrastinate", "healthchecks")

    _, err = capsys.readouterr()
    assert "boom" in err


def test_procrastinate_command__healthchecks__missing_migrations(db, mocker, capsys):
    connection = mocker.Mock()
    connection.ensure_connection.side_effect = Exception("boom")
    executor = mocker.patch(
        "django.db.migrations.executor.MigrationExecutor",
    )
    executor.return_value.migration_plan.return_value = [
        (mocker.Mock(app_label="procrastinate"), None)
    ]

    with pytest.raises(SystemExit):
        call_command("procrastinate", "healthchecks")

    _, err = capsys.readouterr()
    assert "Missing procrastinate migrations" in err


@pytest.mark.django_db(transaction=True)
def test_procrastinate_command__json_functions(settings, mocker, capsys):
    module = "tests.integration.contrib.django.test_management_command"
    settings.PROCRASTINATE_JSON_DUMPS = f"{module}.json_dumps"
    settings.PROCRASTINATE_JSON_LOADS = f"{module}.json_loads"

    app = apps.create_app(blueprint=blueprints.Blueprint())
    mocker.patch.object(procrastinate_app, "current_app", app)
    received = []

    @app.task(name="json_task")
    def json_task(value):
        received.append(value)

    # Defer from Django, then from the CLI, and run both jobs with the CLI worker
    json_task.defer(value=datetime.date(2000, 1, 2))
    call_command(
        "procrastinate", "defer", "json_task", '{"value": {"__date__": "2000-01-03"}}'
    )
    call_command("procrastinate", "worker", "--one-shot", "--no-listen-notify")

    assert received == [datetime.date(2000, 1, 2), datetime.date(2000, 1, 3)]
    # The CLI parsed its arguments with the custom function
    assert "json_task(value=datetime.date(2000, 1, 3))" in capsys.readouterr().err
