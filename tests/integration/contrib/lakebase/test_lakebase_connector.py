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
async def lakebase_app():
    import databricks.sdk

    workspace_client = databricks.sdk.WorkspaceClient(
        profile=os.environ.get("LAKEBASE_TEST_PROFILE")
    )
    app = procrastinate.App(
        connector=lakebase.LakebaseConnector(
            endpoint=ENDPOINT or "",
            database=os.environ.get("LAKEBASE_TEST_DATABASE", "databricks_postgres"),
            workspace_client=workspace_client,
        )
    )
    async with app.open_async():
        tables = await app.connector.execute_query_all_async(
            "SELECT 1 FROM pg_tables WHERE tablename = 'procrastinate_jobs'"
        )
        if not tables:
            await app.schema_manager.apply_schema_async()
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
    lakebase_app: procrastinate.App, monkeypatch: pytest.MonkeyPatch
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

    connector = lakebase_app.connector
    assert isinstance(connector, lakebase.LakebaseConnector)
    password = connector.credential_provider()["password"]
    assert password
    # The credential used by the worker is cached and reused.
    assert connector.credential_provider()["password"] == password


def test_sync_defer(lakebase_app: procrastinate.App):
    queue = f"lakebase_{uuid.uuid4().hex[:12]}"

    @lakebase_app.task(queue=queue, name=f"task_{queue}")
    def noop() -> None:
        pass

    job_id = noop.defer()

    try:
        jobs = lakebase_app.job_manager.list_jobs(id=job_id)
        assert [(job.queue, job.task_name, job.status) for job in jobs] == [
            (queue, f"task_{queue}", "todo")
        ]
    finally:
        lakebase_app.job_manager.cancel_job_by_id(job_id, delete_job=True)
