from __future__ import annotations

import asyncio
import signal

import pytest

from procrastinate import app, jobs, utils
from procrastinate import worker as worker_module

from ..helpers import wait_or_fail


async def wait_for_signal_handler(sig: signal.Signals, previous, timeout: float = 5):
    """
    Wait until the worker has installed its handler for `sig`, i.e. until the signal
    has stopped being fatal to this process.

    asyncio's add_signal_handler() also registers a placeholder through
    signal.signal(), so the disposition changing is what tells us the signal is now
    handled. Should that ever stop being true, this times out and fails the test
    rather than letting the signal kill the test process.
    """

    async def poll():
        while signal.getsignal(sig) is previous:
            await asyncio.sleep(0.01)

    await asyncio.wait_for(poll(), timeout)


async def test_wait_for_activity_cancelled(psycopg_connector):
    """
    Testing that the work can be cancelled
    """
    pg_app = app.App(connector=psycopg_connector)
    worker = worker_module.Worker(app=pg_app, fetch_job_polling_interval=2)
    task = asyncio.ensure_future(worker.run())
    await asyncio.sleep(0.2)  # should be enough so that we're waiting

    task.cancel()

    with pytest.raises(asyncio.CancelledError):
        await wait_or_fail(task, timeout=0.2)


async def test_wait_for_activity_timeout(psycopg_connector):
    """
    Testing that we timeout if nothing happens
    """
    pg_app = app.App(connector=psycopg_connector)
    worker = worker_module.Worker(app=pg_app, fetch_job_polling_interval=2)
    task = asyncio.ensure_future(worker.run())
    await asyncio.sleep(0.2)  # should be enough so that we're waiting
    done, _ = await asyncio.wait({task}, timeout=0.2)
    assert not done

    worker.stop()
    await wait_or_fail(task)


async def test_wait_for_activity_stop_from_signal(psycopg_connector, kill_own_pid):
    """
    Testing than ctrl+c interrupts the wait
    """
    pg_app = app.App(connector=psycopg_connector)
    worker = worker_module.Worker(app=pg_app, fetch_job_polling_interval=2)
    # The worker installs its signal handler only after registering itself in the
    # database. Until then SIGTERM is fatal, so betting a fixed delay on those
    # queries means a slow database kills the test process (exit code 143) instead
    # of failing the test.
    previous_handler = signal.getsignal(signal.SIGTERM)
    task = asyncio.ensure_future(worker.run())
    await wait_for_signal_handler(signal.SIGTERM, previous_handler)

    await asyncio.sleep(0.2)  # should be enough so that we're waiting

    # The worker uninstalls its handler on the way out, so a worker that died
    # during the sleep above would leave SIGTERM fatal again. Check right before
    # signalling, without awaiting in between, so that we report what the worker
    # did instead of being killed by the signal.
    if task.done():
        task.result()  # re-raises whatever killed the worker, if anything did
        pytest.fail("Worker stopped before it could be signalled")
    if signal.getsignal(signal.SIGTERM) is previous_handler:
        pytest.fail("Worker uninstalled its signal handler before being signalled")

    kill_own_pid()

    await wait_or_fail(task, timeout=0.2)


async def test_wait_for_activity_stop(psycopg_connector):
    """
    Testing than calling worker.stop() interrupts the wait
    """
    pg_app = app.App(connector=psycopg_connector)
    worker = worker_module.Worker(app=pg_app, fetch_job_polling_interval=2)
    task = asyncio.ensure_future(worker.run())
    await asyncio.sleep(0.2)  # should be enough so that we're waiting

    worker.stop()

    await wait_or_fail(task, timeout=0.2)


async def test_wait_for_activity_retried_job(psycopg_connector, mocker):
    """
    Testing that an idle worker runs a job retried by another worker without waiting
    for the next poll
    """
    pg_app = app.App(connector=psycopg_connector)
    job_manager = pg_app.job_manager

    @pg_app.task
    async def example_task():
        pass

    job_id = await example_task.defer_async()
    other_worker_id = await job_manager.register_worker()
    job = await job_manager.fetch_job(queues=None, worker_id=other_worker_id)
    assert job and job.id == job_id

    fetch_job = mocker.spy(job_manager, "fetch_job")

    async def worker_is_idle():
        # The worker found no job to run, and hears about the next ones.
        while not (
            fetch_job.spy_return_list == [None]
            and await psycopg_connector.execute_query_all_async(
                """
                SELECT pid FROM pg_stat_activity
                WHERE datname = current_database()
                AND state = 'idle' AND starts_with(query, 'LISTEN ')
                """
            )
        ):
            await asyncio.sleep(0.01)

    async def job_succeeded():
        while await job_manager.get_job_status_async(job_id) != jobs.Status.SUCCEEDED:
            await asyncio.sleep(0.01)

    # The polling interval is far beyond the wait_or_fail timeout below, so the
    # worker can only find the retried job through the notification.
    worker = worker_module.Worker(app=pg_app, fetch_job_polling_interval=30)
    task = asyncio.ensure_future(worker.run())
    try:
        await wait_or_fail(worker_is_idle(), timeout=5)

        await job_manager.retry_job(job=job, retry_at=utils.utcnow())

        await wait_or_fail(job_succeeded(), timeout=2)
    finally:
        worker.stop()
        await wait_or_fail(task)
