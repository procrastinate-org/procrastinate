# Customize the app integration through settings

Procrastinate exposes a few Django settings:

```python
# Dotted path to a function to run when the app is ready (see below).
PROCRASTINATE_ON_APP_READY: str

# By default, the `tasks` module in each app is auto-discovered for tasks.
# You can change the name `tasks`` to something else, and add additional paths.

# Change the name of the module where tasks are auto-discovered.
# If set to None, auto-discovery is disabled except for paths in IMPORT_PATHS.
PROCRASTINATE_AUTODISCOVER_MODULE_NAME: str | None  # (defaults to "tasks")
# Dotted paths to additional modules containing tasks.
PROCRASTINATE_IMPORT_PATHS: list[str]  # (defaults  to [])

# If you just want to change the database alias used by the connector,
# you can use this setting.
PROCRASTINATE_DATABASE_ALIAS: str,  # (defaults to "default")

# These settings are passed as-is to the App constructor.
PROCRASTINATE_WORKER_DEFAULTS: dict | None,  # (defaults to None)
PROCRASTINATE_PERIODIC_DEFAULTS: dict | None,  # (defaults to None)

# Dotted paths to custom functions used to serialize and deserialize the task
# arguments (see below).
PROCRASTINATE_JSON_DUMPS: str | None  # (defaults to None)
PROCRASTINATE_JSON_LOADS: str | None  # (defaults to None)

# To be used only in settings. Enables/disables the read-only protection of
# the models (see the doc pages on tests).
PROCRASTINATE_READONLY_MODELS: bool  # (defaults to True)
```

## `PROCRASTINATE_ON_APP_READY`
You can modify the app after its creation, for example to load additional tasks from
blueprints, with:

```python
# settings.py
PROCRASTINATE_ON_APP_READY = "myapp.procrastinate.on_app_ready"
```
```python
# myapp/procrastinate.py
import procrastinate


def on_app_ready(app: procrastinate.App):
    app.add_tasks_from(some_blueprint)
```

## `PROCRASTINATE_JSON_DUMPS` and `PROCRASTINATE_JSON_LOADS`
By default, task arguments can only contain values supported by Python's `json`
module. To use other types, such as `datetime` objects, provide your own functions:

```python
# settings.py
PROCRASTINATE_JSON_DUMPS = "myapp.procrastinate_json.json_dumps"
PROCRASTINATE_JSON_LOADS = "myapp.procrastinate_json.json_loads"
```
```python
# myapp/procrastinate_json.py
import datetime
import functools
import json


def encode(obj):
    if isinstance(obj, datetime.datetime):
        return {"__datetime__": obj.isoformat()}
    raise TypeError(f"Cannot serialize {obj!r}")


def decode(dict_):
    if "__datetime__" in dict_:
        return datetime.datetime.fromisoformat(dict_["__datetime__"])
    return dict_


json_dumps = functools.partial(json.dumps, default=encode)
json_loads = functools.partial(json.loads, object_hook=decode)
```

These functions are used when deferring jobs from Django, by the worker and by the
other `manage.py procrastinate` commands. They're not used by the
models (see {doc}`models`) nor the Django admin, where the job arguments are exposed
as they're stored: with the example above, `ProcrastinateJob.args` would contain
`{"__datetime__": "..."}`.

The loads function must accept both `bytes` and `str`, as `json.loads` does: it
receives `bytes` when reading jobs with psycopg 3, and `str` when parsing the
arguments of `manage.py procrastinate defer`.

See {doc}`../advanced/custom_json_encoder_decoder` for more details.
