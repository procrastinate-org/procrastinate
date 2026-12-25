from __future__ import annotations

import json

from procrastinate import blueprints
from procrastinate.contrib.django import apps


def test_get_import_paths__no_autodiscover(settings):
    settings.PROCRASTINATE_AUTODISCOVER_MODULE_NAME = None
    settings.PROCRASTINATE_IMPORT_PATHS = ["foo", "bar"]
    assert list(apps.get_import_paths()) == ["foo", "bar"]


def test_get_import_paths(settings, mocker):
    settings.PROCRASTINATE_AUTODISCOVER_MODULE_NAME = "yay"
    am = mocker.patch("django.utils.module_loading.autodiscover_modules")

    assert list(apps.get_import_paths()) == []
    am.assert_called_once_with("yay")


def test_create_app():
    bp = blueprints.Blueprint()

    @bp.task(name="foo")
    def foo():
        pass

    app = apps.create_app(blueprint=bp)
    assert "foo" in app.tasks


def test_create_app__no_task():
    apps.create_app(blueprint=blueprints.Blueprint())


def on_app_ready(app):
    app.foo = "bar"


def test_create_app__on_app_ready(settings):
    settings.PROCRASTINATE_ON_APP_READY = (
        "tests.unit.contrib.django.test_apps.on_app_ready"
    )
    app = apps.create_app(blueprint=blueprints.Blueprint())

    assert app.foo == "bar"


def json_dumps(obj):
    return json.dumps(obj)


def json_loads(value):
    return json.loads(value)


def test_create_app__json_functions(settings):
    settings.PROCRASTINATE_JSON_DUMPS = "tests.unit.contrib.django.test_apps.json_dumps"
    settings.PROCRASTINATE_JSON_LOADS = "tests.unit.contrib.django.test_apps.json_loads"
    app = apps.create_app(blueprint=blueprints.Blueprint())

    assert app.connector.json_dumps is json_dumps
    assert app.connector.json_loads is json_loads


def test_create_app__json_functions__default():
    app = apps.create_app(blueprint=blueprints.Blueprint())

    assert app.connector.json_dumps is None
    assert app.connector.json_loads is None
