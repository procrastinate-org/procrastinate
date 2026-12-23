"""
Runs against a real Lakebase endpoint. Skipped unless
LAKEBASE_TEST_ENDPOINT is set. Optional:
LAKEBASE_TEST_PROFILE (Databricks config profile) and
LAKEBASE_TEST_DATABASE.
"""

from __future__ import annotations

import asyncio
import os
import uuid
from typing import Any

import pytest

import procrastinate
from procrastinate.contrib import lakebase

ENDPOINT = os.environ.get("LAKEBASE_TEST_ENDPOINT")
NOTIFY_DEADLINE = 15.0
LISTEN_DEADLINE = 30.0
POLLING_INTERVAL = 120.0

pytestmark = pytest.mark.skipif(
    not ENDPOINT, reason="LAKEBASE_TEST_ENDPOINT is not set"
)


@pytest.fixture
def workspace_client() -> Any:
    import databricks.sdk

    return databricks.sdk.WorkspaceClient(
        profile=os.environ.get("LAKEBASE_TEST_PROFILE")
    )


@pytest.fixture
def credential_mints(
    workspace_client: Any, monkeypatch: pytest.MonkeyPatch
) -> list[str]:
    """Records each database credential generated through the workspace client."""
    mints: list[str] = []
    generate = workspace_client.postgres.generate_database_credential

    def counted_generate(*args: Any, **kwargs: Any) -> Any:
        mints.append(kwargs.get("endpoint", ""))
        return generate(*args, **kwargs)

    monkeypatch.setattr(
        workspace_client.postgres, "generate_database_credential", counted_generate
    )
    return mints


def make_app(workspace_client: Any) -> procrastinate.App:
    return procrastinate.App(
        connector=lakebase.LakebaseConnector(
            endpoint=ENDPOINT or "",
            database=os.environ.get("LAKEBASE_TEST_DATABASE", "databricks_postgres"),
            workspace_client=workspace_client,
        )
    )


SCHEMA_EXISTS_QUERY = "SELECT 1 FROM pg_tables WHERE tablename = 'procrastinate_jobs'"


@pytest.fixture
async def lakebase_app(workspace_client: Any, credential_mints: list[str]):
    app = make_app(workspace_client)
    async with app.open_async():
        if not await app.connector.execute_query_all_async(SCHEMA_EXISTS_QUERY):
            await app.schema_manager.apply_schema_async()
        yield app


@pytest.fixture
def sync_lakebase_app(workspace_client: Any):
    # Opened synchronously, so it runs on SyncPsycopgConnector, whose pool
    # threads call the credential provider directly.
    app = make_app(workspace_client)
    with app.open():
        if not app.connector.get_sync_connector().execute_query_all(
            SCHEMA_EXISTS_QUERY
        ):
            app.schema_manager.apply_schema()
        yield app


async def delete_jobs(app: procrastinate.App, job_ids: list[int]) -> None:
    # Finished jobs are kept by default; remove what this test created.
    if job_ids:
        await app.connector.execute_query_async(
            "DELETE FROM procrastinate_jobs WHERE id = ANY(%(ids)s)", ids=job_ids
        )


async def wait_until_listening(app: procrastinate.App, queue: str) -> None:
    # The listener's connection shows its LISTEN statement as its last query.
    pattern = f"LISTEN %procrastinate_queue_v1#{queue}%"
    async with asyncio.timeout(LISTEN_DEADLINE):
        while not await app.connector.execute_query_all_async(
            "SELECT 1 FROM pg_stat_activity "
            "WHERE query LIKE %(pattern)s AND pid <> pg_backend_pid()",
            pattern=pattern,
        ):
            await asyncio.sleep(0.5)


async def test_worker_runs_job_through_notify(
    lakebase_app: procrastinate.App,
    credential_mints: list[str],
    monkeypatch: pytest.MonkeyPatch,
):
    # A queue name unique to this run keeps leftovers of earlier runs out.
    queue = f"lakebase_{uuid.uuid4().hex[:12]}"
    ran: dict[str, asyncio.Event] = {"warmup": asyncio.Event(), "job": asyncio.Event()}
    idle_after_warmup = asyncio.Event()
    job_ids: list[int] = []
    fetch_job = lakebase_app.job_manager.fetch_job

    async def observed_fetch_job(*args: Any, **kwargs: Any) -> Any:
        started_after_warmup = ran["warmup"].is_set()
        job = await fetch_job(*args, **kwargs)
        if job is None and started_after_warmup:
            idle_after_warmup.set()
        return job

    monkeypatch.setattr(lakebase_app.job_manager, "fetch_job", observed_fetch_job)

    @lakebase_app.task(queue=queue, name=f"task_{queue}")
    async def mark_done(label: str) -> None:
        ran[label].set()

    worker = asyncio.create_task(
        lakebase_app.run_worker_async(
            queues=[queue],
            fetch_job_polling_interval=POLLING_INTERVAL,
            install_signal_handlers=False,
        )
    )
    try:
        await wait_until_listening(lakebase_app, queue)
        # After the warm-up job, wait for the worker's next fetch to come back
        # empty: the worker is then idle, and the next job can only reach it
        # through NOTIFY (or the 120 s poll).
        job_ids.append(await mark_done.defer_async(label="warmup"))
        await asyncio.wait_for(ran["warmup"].wait(), timeout=NOTIFY_DEADLINE)
        await asyncio.wait_for(idle_after_warmup.wait(), timeout=NOTIFY_DEADLINE)
        job_ids.append(await mark_done.defer_async(label="job"))
        # Polling is 120 s, so finishing in time proves NOTIFY delivery.
        await asyncio.wait_for(ran["job"].wait(), timeout=NOTIFY_DEADLINE)
    finally:
        worker.cancel()
        await asyncio.gather(worker, return_exceptions=True)
        await delete_jobs(lakebase_app, job_ids)

    # The pool, the listener and the worker opened several connections, all
    # with one cached credential.
    assert credential_mints == [ENDPOINT]


def test_sync_defer(sync_lakebase_app: procrastinate.App):
    queue = f"lakebase_{uuid.uuid4().hex[:12]}"

    @sync_lakebase_app.task(queue=queue, name=f"task_{queue}")
    def noop() -> None:
        pass

    job_id = noop.defer()

    try:
        jobs = sync_lakebase_app.job_manager.list_jobs(id=job_id)
        assert [(job.queue, job.task_name, job.status) for job in jobs] == [
            (queue, f"task_{queue}", "todo")
        ]
    finally:
        sync_lakebase_app.job_manager.cancel_job_by_id(job_id, delete_job=True)
