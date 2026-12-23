from __future__ import annotations

import datetime
import threading

import certifi
import pytest

from procrastinate import exceptions
from procrastinate.contrib.lakebase import credentials

from .conftest import ENDPOINT, HOST, USER, FakeWorkspace


def make_provider(
    workspace: FakeWorkspace, **kwargs: object
) -> credentials.LakebaseCredentialProvider:
    return credentials.LakebaseCredentialProvider(
        endpoint=ENDPOINT,
        workspace_client=workspace,
        clock=lambda: workspace.postgres.now,
        **kwargs,  # type: ignore[arg-type]
    )


def test_call__returns_connection_kwargs(fake_workspace: FakeWorkspace):
    provider = make_provider(fake_workspace)

    assert provider() == {
        "host": HOST,
        "dbname": "databricks_postgres",
        "user": USER,
        "password": "token-1",
        "sslmode": "verify-full",
        "sslrootcert": certifi.where(),
    }


def test_init__does_not_touch_the_network(fake_workspace: FakeWorkspace):
    make_provider(fake_workspace)

    assert fake_workspace.postgres.endpoint_calls == []
    assert fake_workspace.postgres.credential_calls == []
    assert fake_workspace.current_user.calls == 0


def test_call__looks_up_host_and_user_once(fake_workspace: FakeWorkspace):
    provider = make_provider(fake_workspace)

    provider()
    provider()

    assert fake_workspace.postgres.endpoint_calls == [ENDPOINT]
    assert fake_workspace.current_user.calls == 1


def test_call__explicit_host_and_user_skip_lookups(fake_workspace: FakeWorkspace):
    provider = make_provider(
        fake_workspace, host="explicit.example.com", user="sp-id", database="jobs"
    )

    result = provider()

    assert result["host"] == "explicit.example.com"
    assert result["user"] == "sp-id"
    assert result["dbname"] == "jobs"
    assert fake_workspace.postgres.endpoint_calls == []
    assert fake_workspace.current_user.calls == 0


def test_call__reuses_token_before_refresh_margin(fake_workspace: FakeWorkspace):
    provider = make_provider(fake_workspace)

    first = provider()
    fake_workspace.postgres.now = 3600 - 301  # just before the 5 minute margin
    second = provider()

    assert first["password"] == second["password"] == "token-1"
    assert len(fake_workspace.postgres.credential_calls) == 1


def test_call__mints_new_token_inside_refresh_margin(fake_workspace: FakeWorkspace):
    provider = make_provider(fake_workspace)

    provider()
    fake_workspace.postgres.now = 3600 - 300  # exactly at the margin
    second = provider()

    assert second["password"] == "token-2"


def test_call__custom_refresh_margin(fake_workspace: FakeWorkspace):
    provider = make_provider(
        fake_workspace, refresh_margin=datetime.timedelta(minutes=30)
    )

    provider()
    fake_workspace.postgres.now = 1800
    second = provider()

    assert second["password"] == "token-2"


def test_call__credential_without_expiry_is_not_cached(fake_workspace: FakeWorkspace):
    fake_workspace.postgres.token_lifetime = None
    provider = make_provider(fake_workspace)

    first = provider()
    second = provider()

    assert (first["password"], second["password"]) == ("token-1", "token-2")


def test_call__mint_failure_propagates_and_next_call_retries(
    fake_workspace: FakeWorkspace,
):
    provider = make_provider(fake_workspace)
    provider()
    fake_workspace.postgres.now = 4000  # cached token has expired
    fake_workspace.postgres.error = RuntimeError("workspace unreachable")

    with pytest.raises(RuntimeError, match="workspace unreachable"):
        provider()

    fake_workspace.postgres.error = None
    assert provider()["password"] == "token-3"


def test_call__endpoint_without_host_raises_and_retries(
    fake_workspace: FakeWorkspace,
):
    fake_workspace.postgres.host = None
    provider = make_provider(fake_workspace)

    with pytest.raises(exceptions.ConnectorException, match="has no host"):
        provider()

    fake_workspace.postgres.host = HOST
    assert provider()["host"] == HOST


def test_call__empty_token_raises(fake_workspace: FakeWorkspace, mocker):
    mocker.patch.object(
        fake_workspace.postgres,
        "generate_database_credential",
        return_value=mocker.Mock(token="", expire_time=None),
    )
    provider = make_provider(fake_workspace)

    with pytest.raises(
        exceptions.ConnectorException, match="empty database credential"
    ):
        provider()


def test_call__concurrent_calls_mint_once(fake_workspace: FakeWorkspace):
    # A slow mint keeps the first caller inside the provider while the others
    # arrive, so this fails if the lock is removed.
    fake_workspace.postgres.mint_delay = 0.05
    provider = make_provider(fake_workspace)
    results: list[str] = []

    def call() -> None:
        results.append(provider()["password"])

    threads = [threading.Thread(target=call) for _ in range(20)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()

    assert results == ["token-1"] * 20
    assert len(fake_workspace.postgres.credential_calls) == 1


@pytest.mark.parametrize(
    "endpoint",
    [
        "",
        "my-project",
        "projects/my-project",
        "projects/my-project/branches/production",
        "projects/my-project/branches/production/endpoints/",
        "projects//branches/production/endpoints/primary",
        "projects/My-Project/branches/production/endpoints/primary",
        "projects/my project/branches/production/endpoints/primary",
        "projects/my-project/branches/production/endpoints/primary\n",
        "projects/1project/branches/production/endpoints/primary",
        "projects/my-project/branches/production/endpoints/" + "a" * 64,
    ],
)
def test_init__rejects_malformed_endpoint(fake_workspace: FakeWorkspace, endpoint: str):
    with pytest.raises(ValueError, match="projects/<project>/branches/<branch>"):
        credentials.LakebaseCredentialProvider(
            endpoint=endpoint, workspace_client=fake_workspace
        )


def test_call__mint_failure_log_has_no_token(fake_workspace: FakeWorkspace, caplog):
    provider = make_provider(fake_workspace)
    provider()
    fake_workspace.postgres.now = 4000
    fake_workspace.postgres.error = RuntimeError("boom")

    with pytest.raises(RuntimeError), caplog.at_level("WARNING"):
        provider()

    assert ENDPOINT in caplog.text
    assert "token-1" not in caplog.text


def test_init__missing_sdk_raises_at_construction(monkeypatch):
    class MissingSdk:
        def __getattr__(self, item: str):
            raise ImportError("No module named 'databricks'")

    monkeypatch.setattr(credentials, "databricks_sdk", MissingSdk())

    with pytest.raises(ImportError, match="databricks"):
        credentials.LakebaseCredentialProvider(endpoint=ENDPOINT)


def test_call__host_lookup_failure_is_logged(fake_workspace: FakeWorkspace, caplog):
    fake_workspace.postgres.endpoint_error = RuntimeError("endpoint not found")
    provider = make_provider(fake_workspace)

    with (
        pytest.raises(RuntimeError, match="endpoint not found"),
        caplog.at_level("WARNING"),
    ):
        provider()

    # psycopg_pool and the listener log the traceback; this adds which call
    # failed, on one line.
    [record] = caplog.records
    assert record.levelname == "WARNING"
    assert record.exc_info is None
    assert "look up the host" in record.getMessage()
    assert ENDPOINT in record.getMessage()
    assert "endpoint not found" in record.getMessage()


@pytest.mark.parametrize(
    "endpoint",
    [
        "projects/my-app-2/branches/br-feature-1/endpoints/ep-primary",
        "projects/p/branches/b/endpoints/" + "a" * 63,
    ],
)
def test_init__accepts_valid_endpoint(fake_workspace: FakeWorkspace, endpoint: str):
    credentials.LakebaseCredentialProvider(
        endpoint=endpoint, workspace_client=fake_workspace
    )


def test_init__rejects_negative_refresh_margin(fake_workspace: FakeWorkspace):
    with pytest.raises(ValueError, match="refresh_margin"):
        make_provider(fake_workspace, refresh_margin=datetime.timedelta(seconds=-1))


def test_provider_state_repr_does_not_contain_the_token(
    fake_workspace: FakeWorkspace,
):
    provider = make_provider(fake_workspace)

    provider()

    assert "token-1" not in repr(vars(provider))


def test_call__custom_sslrootcert(fake_workspace: FakeWorkspace):
    provider = make_provider(fake_workspace, sslrootcert="/etc/company/ca.pem")

    result = provider()

    assert (result["sslmode"], result["sslrootcert"]) == (
        "verify-full",
        "/etc/company/ca.pem",
    )


def test_init__missing_certifi_raises_without_sslrootcert(
    fake_workspace: FakeWorkspace, monkeypatch
):
    class MissingCertifi:
        def __getattr__(self, item: str):
            raise ImportError("No module named 'certifi'")

    monkeypatch.setattr(credentials, "certifi", MissingCertifi())

    with pytest.raises(ImportError, match="certifi"):
        make_provider(fake_workspace)
    # An explicit CA file does not need certifi.
    make_provider(fake_workspace, sslrootcert="/etc/company/ca.pem")


@pytest.mark.parametrize(
    "margin", [datetime.timedelta(hours=1), datetime.timedelta(hours=2)]
)
def test_init__rejects_refresh_margin_of_a_token_lifetime(
    fake_workspace: FakeWorkspace, margin: datetime.timedelta
):
    # Credentials last at most an hour: such a margin would disable caching.
    with pytest.raises(ValueError, match="refresh_margin"):
        make_provider(fake_workspace, refresh_margin=margin)


def test_call__read_only_endpoint_raises_and_retries(fake_workspace: FakeWorkspace):
    fake_workspace.postgres.endpoint_type = "ENDPOINT_TYPE_READ_ONLY"
    provider = make_provider(fake_workspace)

    with pytest.raises(exceptions.ConnectorException, match="read-only"):
        provider()

    fake_workspace.postgres.endpoint_type = "ENDPOINT_TYPE_READ_WRITE"
    assert provider()["host"] == HOST
