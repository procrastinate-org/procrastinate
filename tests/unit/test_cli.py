from __future__ import annotations

import argparse
import datetime
import io
import json
import logging
import warnings

import pytest

from procrastinate import app, cli, connector, exceptions, jobs
from procrastinate.connector import BaseConnector


@pytest.mark.parametrize(
    "verbosity, log_level, expected",
    [
        # Test verbosity alone
        (0, None, logging.INFO),
        (1, None, logging.DEBUG),
        (2, None, logging.DEBUG),
        # Test log_level alone
        (None, "debug", logging.DEBUG),
        (None, "info", logging.INFO),
        (None, "warning", logging.WARNING),
        (None, "error", logging.ERROR),
        (None, "critical", logging.CRITICAL),
        # Test precedence: log_level wins
        (1, "warning", logging.WARNING),
        (0, "debug", logging.DEBUG),
        # Test default
        (None, None, logging.INFO),
    ],
)
def test_get_log_level(verbosity, log_level, expected):
    """Test get_log_level with various combinations."""
    assert cli.get_log_level(verbosity=verbosity, log_level=log_level) == expected


def test_configure_logging(mocker, caplog):
    config = mocker.patch("logging.basicConfig")

    caplog.set_level("DEBUG")

    # Expect deprecation warning when using verbosity
    with pytest.warns(PendingDeprecationWarning):
        cli.configure_logging(verbosity=1, format="{message}, yay!", style="{")

    config.assert_called_once_with(
        level=logging.DEBUG, format="{message}, yay!", style="{"
    )
    records = [record for record in caplog.records if record.action == "set_log_level"]
    assert len(records) == 1
    assert records[0].value == "DEBUG"


def test_configure_logging_deprecation_warning(mocker):
    """Test that using -v/--verbose triggers a deprecation warning."""
    mocker.patch("logging.basicConfig")

    # verbosity > 0 should trigger warning
    with pytest.warns(PendingDeprecationWarning, match="verbose.*deprecated"):
        cli.configure_logging(verbosity=1)

    # verbosity=0 should NOT trigger warning (default level)
    with warnings.catch_warnings():
        warnings.simplefilter("error")  # Turn warnings into errors
        cli.configure_logging(verbosity=0)  # Should not raise

    # log_level should NOT trigger warning (new way)
    with warnings.catch_warnings():
        warnings.simplefilter("error")
        cli.configure_logging(log_level="debug")  # Should not raise


@pytest.mark.parametrize(
    "verbose_env, cli_flags, expected",
    [
        (None, [], 0),  # Default is 0
        ("1", [], 1),  # PROCRASTINATE_VERBOSE works
        ("0", ["-v"], 1),  # CLI flag adds to env=0: 0+1=1
        ("1", ["-v"], 2),  # CLI flag adds to env=1: 1+1=2
        (None, ["-v"], 1),  # -v gives verbosity 1
        (None, ["-vv"], 2),  # -vv gives verbosity 2
    ],
)
async def test_verbose_env_vars(monkeypatch, mocker, verbose_env, cli_flags, expected):
    """Test that PROCRASTINATE_VERBOSE works and CLI flags add to env var value."""
    # Clear any existing values
    monkeypatch.delenv("PROCRASTINATE_VERBOSE", raising=False)
    monkeypatch.delenv("PROCRASTINATE_LOG_LEVEL", raising=False)

    # Set the env var if provided
    if verbose_env is not None:
        monkeypatch.setenv("PROCRASTINATE_VERBOSE", verbose_env)

    # Mock execute_command to capture the verbosity value
    captured_verbosity = None

    async def mock_execute_command(parsed):
        # Don't actually execute, just return
        pass

    original_configure_logging = cli.configure_logging

    def mock_configure_logging(**kwargs):
        nonlocal captured_verbosity
        captured_verbosity = kwargs.get("verbosity")
        # Call original to ensure it works, suppressing deprecation warnings
        with warnings.catch_warnings():
            warnings.simplefilter("ignore", PendingDeprecationWarning)
            original_configure_logging(**kwargs)

    mocker.patch("procrastinate.cli.execute_command", side_effect=mock_execute_command)
    mocker.patch(
        "procrastinate.cli.configure_logging", side_effect=mock_configure_logging
    )

    # Run cli with the provided flags
    args = [*cli_flags, "--app=", "defer", "test"]
    await cli.cli(args)

    assert captured_verbosity == expected


@pytest.mark.parametrize(
    "log_level_env, cli_flags, expected_level",
    [
        (None, ["--log-level", "warning"], "warning"),  # CLI --log-level works
        (None, ["--log-level", "error"], "error"),  # CLI --log-level=error works
        (
            None,
            ["--log-level", "critical"],
            "critical",
        ),  # CLI --log-level=critical works
        ("warning", [], "warning"),  # PROCRASTINATE_LOG_LEVEL works
        ("error", [], "error"),  # PROCRASTINATE_LOG_LEVEL=error works
        ("warning", ["--log-level", "error"], "error"),  # CLI overrides env
    ],
)
async def test_log_level_option(
    monkeypatch, mocker, log_level_env, cli_flags, expected_level
):
    """Test that --log-level and PROCRASTINATE_LOG_LEVEL work correctly."""
    # Clear any existing values
    monkeypatch.delenv("PROCRASTINATE_LOG_LEVEL", raising=False)
    monkeypatch.delenv("PROCRASTINATE_VERBOSE", raising=False)

    # Set the env var if provided
    if log_level_env is not None:
        monkeypatch.setenv("PROCRASTINATE_LOG_LEVEL", log_level_env)

    # Mock execute_command to capture the log level
    captured_log_level = None

    async def mock_execute_command(parsed):
        pass

    original_configure_logging = cli.configure_logging

    def mock_configure_logging(**kwargs):
        nonlocal captured_log_level
        captured_log_level = kwargs.get("log_level")
        original_configure_logging(**kwargs)

    mocker.patch("procrastinate.cli.execute_command", side_effect=mock_execute_command)
    mocker.patch(
        "procrastinate.cli.configure_logging", side_effect=mock_configure_logging
    )

    # Run cli with the provided flags
    args = [*cli_flags, "--app=", "defer", "test"]
    await cli.cli(args)

    assert captured_log_level == expected_level


@pytest.mark.parametrize(
    "envvar, value, dest, expected",
    [
        ("PROCRASTINATE_WORKER_WAIT", "0", "wait", False),
        ("PROCRASTINATE_WORKER_LISTEN_NOTIFY", "false", "listen_notify", False),
        (
            "PROCRASTINATE_WORKER_SHUTDOWN_GRACEFUL_TIMEOUT",
            "0",
            "shutdown_graceful_timeout",
            0.0,
        ),
    ],
)
def test_falsy_env_vars(monkeypatch, envvar, value, dest, expected):
    monkeypatch.setenv(envvar, value)
    parser = cli.create_parser()
    cli.add_arguments(parser, include_app=False)

    assert vars(parser.parse_args(["worker"]))[dest] == expected


async def test_log_level_and_verbose_mutually_exclusive(monkeypatch):
    """Test that --log-level and --verbose are mutually exclusive."""
    monkeypatch.delenv("PROCRASTINATE_LOG_LEVEL", raising=False)
    monkeypatch.delenv("PROCRASTINATE_VERBOSE", raising=False)

    # This should raise an error because they're mutually exclusive
    with pytest.raises(SystemExit):
        await cli.cli(["--app=", "-v", "--log-level", "warning", "defer", "test"])


def test_main(mocker):
    mock = mocker.patch("procrastinate.cli.cli", new=mocker.AsyncMock())
    cli.main()
    mock.assert_called_once()


@pytest.mark.parametrize(
    "input, output",
    [
        (["worker", "-q", "a,b"], {"command": "worker", "queues": ["a", "b"]}),
        (["worker", "-q", ""], {"command": "worker", "queues": None}),
        (["worker", "--wait"], {"command": "worker", "wait": True}),
        (["worker", "--one-shot"], {"command": "worker", "wait": False}),
        (
            ["worker", "--no-listen-notify"],
            {"command": "worker", "listen_notify": False},
        ),
        (
            ["worker", "--delete-jobs", "never"],
            {"command": "worker", "delete_jobs": jobs.DeleteJobCondition.NEVER},
        ),
        (["defer", "x"], {"command": "defer", "task": "x"}),
        (["defer", "x", "{}"], {"command": "defer", "task": "x", "json_args": "{}"}),
        (
            ["defer", "x", "--at", "2023-01-01T00:00:00"],
            {
                "command": "defer",
                "schedule_at": datetime.datetime(2023, 1, 1, tzinfo=datetime.UTC),
            },
        ),
        (
            ["defer", "x", "--in", "3600"],
            {
                "command": "defer",
                "schedule_in": {"seconds": 3600},
            },
        ),
        (
            ["defer", "x", "--priority", "5"],
            {
                "command": "defer",
                "priority": 5,
            },
        ),
        (
            ["schema"],
            {
                "command": "schema",
                "action": None,
            },
        ),
        (
            ["schema", "--apply"],
            {
                "command": "schema",
                "action": "apply",
            },
        ),
        (
            ["schema", "--read"],
            {
                "command": "schema",
                "action": "read",
            },
        ),
        (
            ["schema", "--migrations-path"],
            {
                "command": "schema",
                "action": "migrations_path",
            },
        ),
        (
            ["shell"],
            {
                "command": "shell",
                "shell_command": [],
            },
        ),
        (
            ["shell", "list_jobs"],
            {
                "command": "shell",
                "shell_command": ["list_jobs"],
            },
        ),
    ],
)
def test_parser(input, output):
    parser = cli.create_parser()
    cli.add_arguments(parser)
    cli.add_cli_features(parser)

    result = vars(parser.parse_args(input))

    print(result)
    for key, value in output.items():
        assert result[key] == value


def test_add_arguments__exclude_app():
    parser = cli.create_parser()
    cli.add_arguments(parser, include_app=False)
    cli.add_cli_features(parser)

    result = vars(parser.parse_args(["defer", "x"]))

    assert "app" not in result


def test_add_arguments__exclude_schema():
    parser = cli.create_parser()
    cli.add_arguments(parser, include_schema=False)
    cli.add_cli_features(parser)

    with pytest.raises(SystemExit):
        parser.parse_args(["schema"])


def test_add_arguments__custom_healthchecks():
    async def healthchecks(app):
        pass

    parser = cli.create_parser()
    cli.add_arguments(parser, custom_healthchecks=healthchecks)
    cli.add_cli_features(parser)

    assert parser.parse_args(["healthchecks"]).func == healthchecks


@pytest.mark.parametrize(
    "input, error",
    [
        ([], "the following arguments are required: command"),
        (
            ["-a", "foobar"],
            "Could not load app from foobar: foobar is not a valid path",
        ),
        (["defer", "--at", "foo"], "invalid parse_datetime value: 'foo'"),
        (
            ["defer", "--at", "2023-01-01", "--in", "12"],
            "argument --in: not allowed with argument --at",
        ),
        (
            ["defer", "--priority", "foo"],
            "argument --priority: invalid int value: 'foo'",
        ),
    ],
)
def test_parser__error(input, error, capsys):
    parser = cli.create_parser()
    cli.add_arguments(parser)
    cli.add_cli_features(parser)

    with pytest.raises(SystemExit):
        parser.parse_args(input)

    assert error in capsys.readouterr().err


@pytest.mark.parametrize(
    "input, output", [(None, {}), ("{}", {}), ("""{"a": "b"}""", {"a": "b"})]
)
def test_load_json_args(input, output):
    assert cli.load_json_args(input, json.loads) == output


@pytest.mark.parametrize("input", ["", "{", "[1, 2, 3]", '"yay"'])
def test_load_json_args_error(input):
    with pytest.raises(ValueError):
        assert cli.load_json_args(input, json.loads)


def test_configure_task_known(app):
    @app.task(name="foobar", queue="marsupilami")
    def mytask():
        pass

    job = cli.configure_task(app, "foobar", {}, allow_unknown=False).job
    assert job.task_name == "foobar"
    assert job.queue == "marsupilami"


def test_configure_task_unknown(app):
    job = cli.configure_task(app, "foobar", {}, allow_unknown=True).job
    assert job.task_name == "foobar"
    assert job.queue == "default"


def test_test_configure_task_error(app):
    with pytest.raises(exceptions.TaskNotFound):
        assert cli.configure_task(app, "foobar", {}, allow_unknown=False)


@pytest.mark.parametrize(
    "method_name",
    [
        "execute_query",
        "execute_query_one",
        "execute_query_all",
        "execute_query_async",
        "execute_query_one_async",
        "execute_query_all_async",
        "listen_notify",
    ],
)
async def test_missing_app_async(method_name):
    with pytest.raises(exceptions.MissingApp):
        # Some of this methods are not async but they'll raise
        # before the await is reached.
        await getattr(cli.MissingAppConnector(), method_name)()


@pytest.mark.parametrize(
    "method_name",
    [
        "open",
        "close",
    ],
)
def test_missing_app_async__pass(method_name):
    getattr(cli.MissingAppConnector(), method_name)()


@pytest.mark.parametrize(
    "method_name",
    [
        "open_async",
        "close_async",
    ],
)
async def test_missing_app_async__pass_async(method_name):
    await getattr(cli.MissingAppConnector(), method_name)()


def test_load_app(mocker):
    class MyConnector(connector.BaseConnector):
        def get_sync_connector(self) -> BaseConnector:
            return self

    mocker.patch(
        "procrastinate.app.App.from_path",
        return_value=app.App(connector=MyConnector()),
    )
    with pytest.raises(argparse.ArgumentError, match="is not async"):
        cli.load_app("foobar")


def test_load_app_error_in_module(mocker):
    error = ValueError("boom")
    mocker.patch("procrastinate.app.App.from_path", side_effect=error)

    with pytest.raises(RuntimeError, match="Error while importing foobar") as exc_info:
        cli.load_app("foobar")

    assert exc_info.value.__cause__ is error


async def test_shell_single_command(app: app.App, capsys):
    @app.task(name="foobar")
    def mytask(a):
        pass

    await mytask.defer_async(a=1)

    await cli.shell_(app=app, shell_command=["list_jobs"])

    out, _ = capsys.readouterr()

    assert out == "#1 foobar on default - [todo]\n"


async def test_shell_interactive_command(app: app.App, capsys, mocker):
    @app.task(name="foobar")
    def mytask(a):
        pass

    await mytask.defer_async(a=1)

    mocker.patch("sys.stdin", io.StringIO("list_jobs\nexit\n"))

    await cli.shell_(app=app, shell_command=[])

    out, _ = capsys.readouterr()

    expected = """Welcome to the procrastinate shell.   Type help or ? to list commands.

procrastinate> #1 foobar on default - [todo]
procrastinate> """
    assert out == expected
