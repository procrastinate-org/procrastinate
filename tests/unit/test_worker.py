from __future__ import annotations

import asyncio
import contextlib
import datetime
import gc
import logging
import signal
import threading
import time
from collections.abc import Callable
from typing import cast
from unittest import mock

import pytest
from pytest_mock import MockerFixture

from procrastinate import exceptions, periodic, utils
from procrastinate import worker as worker_module
from procrastinate.app import App
from procrastinate.exceptions import JobAborted
from procrastinate.job_context import AbortReason, JobContext
from procrastinate.jobs import DEFAULT_QUEUE, Job, Status
from procrastinate.testing import InMemoryConnector
from procrastinate.worker import Worker

from ..helpers import wait_or_fail


async def start_worker(worker: Worker):
    task = asyncio.create_task(worker.run())
    # Yield once so the task gets scheduled, but grant it no wall-clock budget:
    # callers must synchronise on an observable state, never on elapsed time.
    await asyncio.sleep(0)
    return task


async def wait_for(condition: Callable[[], bool], timeout: float = 2):
    async def poll():
        while not condition():
            await asyncio.sleep(0.001)

    await asyncio.wait_for(poll(), timeout)


async def wait_for_job_status(
    app: App, job_id: int, status: Status, timeout: float = 2
):
    """
    Wait until the job reaches `status`, then assert it did. On timeout, the
    assertion reports the status the job is actually stuck in.
    """
    actual = None

    async def poll():
        nonlocal actual
        while (actual := await app.job_manager.get_job_status_async(job_id)) != status:
            await asyncio.sleep(0.001)

    with contextlib.suppress(TimeoutError):
        await asyncio.wait_for(poll(), timeout)

    assert actual == status


async def wait_for_job_outcome(caplog, job_id: int) -> logging.LogRecord:
    """
    The worker logs a job's outcome after persisting its status: wait for it.
    """
    outcome_actions = {
        "job_success",
        "job_aborted",
        "job_aborted_retry",
        "job_error_retry",
        "job_error",
    }

    def records():
        return [
            r
            for r in caplog.records
            if getattr(r, "action", None) in outcome_actions and r.job["id"] == job_id
        ]

    await wait_for(lambda: bool(records()))
    (record,) = records()
    return record


def count_queries(app: App, query_name: str) -> int:
    connector = cast(InMemoryConnector, app.connector)
    return len([query for query in connector.queries if query[0] == query_name])


@pytest.fixture
async def worker(app: App, request: pytest.FixtureRequest):
    kwargs = request.param if hasattr(request, "param") else {}
    worker = Worker(app, **kwargs)
    yield worker
    if worker.run_task and not worker.run_task.done():
        worker.stop()
        try:
            await wait_or_fail(worker.run_task, timeout=5)
        except asyncio.CancelledError:
            pass


@pytest.mark.parametrize(
    "available_jobs, concurrency",
    [
        (0, 1),
        (1, 1),
        (2, 1),
        (1, 2),
        (2, 2),
        (4, 2),
    ],
)
async def test_worker_run_no_wait(app: App, available_jobs, concurrency):
    worker = Worker(app, wait=False, concurrency=concurrency)

    @app.task
    async def perform_job():
        pass

    for i in range(available_jobs):
        await perform_job.defer_async()

    await wait_or_fail(worker.run())


async def test_worker_run_wait_until_cancelled(app: App):
    worker = Worker(app, wait=True)
    run_task = asyncio.create_task(worker.run())
    done, _ = await asyncio.wait({run_task}, timeout=0.05)
    assert not done

    run_task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await wait_or_fail(run_task)


async def test_worker_run_wait_stop(app: App, caplog):
    caplog.set_level("INFO")
    worker = Worker(app, wait=True)
    run_task = asyncio.create_task(worker.run())
    await wait_for(lambda: "Starting worker on all queues" in caplog.messages)
    worker.stop()
    await wait_or_fail(run_task)

    assert set(caplog.messages) == {
        "Starting worker on all queues",
        "Stop requested",
        "Stopped worker on all queues",
        "No periodic task found, periodic deferrer will not run.",
    }


async def test_stop_requested_before_run_loop_starts_is_not_lost(app: App):
    worker = Worker(app, wait=True, install_signal_handlers=False)

    original_run_loop = worker._run_loop

    async def run_loop_with_late_start():
        # Simulate a stop() landing after run() scheduled the run loop task but
        # before the task's first statement; if it gets erased, with wait=True
        # the worker runs forever.
        worker.stop()
        await original_run_loop()

    worker._run_loop = run_loop_with_late_start

    await wait_or_fail(worker.run())


async def test_worker_stop_gives_up_on_stuck_fetch(
    app: App, mocker: MockerFixture, caplog
):
    mocker.patch("procrastinate.worker.STOP_FETCH_JOB_TIMEOUT", 0.01)
    fetch_started = asyncio.Event()

    async def fetch_job(**kwargs):
        fetch_started.set()
        await asyncio.Event().wait()

    mocker.patch.object(app.job_manager, "fetch_job", fetch_job)
    worker = Worker(app, wait=True)
    run_task = asyncio.create_task(worker.run())
    await wait_or_fail(fetch_started.wait())

    worker.stop()
    await wait_or_fail(run_task)

    connector = cast(InMemoryConnector, app.connector)
    assert list(connector.workers) != []
    assert any(r.action == "stop_fetch_job_timeout" for r in caplog.records)
    assert any(r.action == "skip_unregister_worker" for r in caplog.records)


async def test_worker_stop_waits_for_slow_fetch(app: App, mocker: MockerFixture):
    fetch_started = asyncio.Event()
    finish_fetch = asyncio.Event()
    fetch_job = app.job_manager.fetch_job

    async def slow_fetch_job(**kwargs):
        fetch_started.set()
        await finish_fetch.wait()
        return await fetch_job(**kwargs)

    mocker.patch.object(app.job_manager, "fetch_job", slow_fetch_job)
    worker = Worker(app, wait=True)
    run_task = asyncio.create_task(worker.run())
    await wait_or_fail(fetch_started.wait())

    worker.stop()
    await asyncio.sleep(0)
    finish_fetch.set()
    await wait_or_fail(run_task)

    connector = cast(InMemoryConnector, app.connector)
    assert connector.workers == {}


@pytest.mark.parametrize(
    "attempt, expected",
    [(1, 1.0), (2, 2.0), (3, 4.0), (5, 16.0), (6, 30.0), (10_000, 30.0)],
)
def test_database_retry_delay(attempt, expected):
    assert worker_module.database_retry_delay(attempt) == expected


async def test_worker_keeps_fetching_after_database_error(
    app: App, mocker: MockerFixture, caplog
):
    caplog.set_level("INFO")
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MIN_DELAY", 0.001)
    fetch_job = app.job_manager.fetch_job
    failures = 2

    async def flaky_fetch_job(**kwargs):
        nonlocal failures
        if failures:
            failures -= 1
            raise exceptions.OperationalError
        return await fetch_job(**kwargs)

    mocker.patch.object(app.job_manager, "fetch_job", flaky_fetch_job)

    @app.task
    async def perform_job():
        pass

    job_id = await perform_job.defer_async()
    worker = Worker(app, wait=True, install_signal_handlers=False)
    run_task = await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)
    assert not run_task.done()

    worker.stop()
    await wait_or_fail(run_task)

    actions = [getattr(record, "action", None) for record in caplog.records]
    assert actions.count("fetch_job_database_error") == 2
    assert actions.count("fetch_job_database_recovered") == 1


async def test_fetch_retry_delay_resets_after_a_successful_fetch(
    app: App, mocker: MockerFixture
):
    retry_delay = mocker.patch(
        "procrastinate.worker.database_retry_delay", return_value=0.001
    )
    fetch_job = app.job_manager.fetch_job
    calls = 0

    async def flaky_fetch_job(**kwargs):
        nonlocal calls
        calls += 1
        # Two failures, two jobs fetched in the same drain loop, then a new
        # outage: the delay must start over instead of growing from 3.
        if calls in (1, 2, 5):
            raise exceptions.OperationalError
        return await fetch_job(**kwargs)

    mocker.patch.object(app.job_manager, "fetch_job", flaky_fetch_job)

    @app.task
    async def perform_job():
        pass

    job_ids = [await perform_job.defer_async(), await perform_job.defer_async()]
    worker = Worker(app, wait=True, install_signal_handlers=False)
    run_task = await start_worker(worker)

    for job_id in job_ids:
        await wait_for_job_status(app, job_id, Status.SUCCEEDED)
    await wait_for(lambda: calls >= 6)

    worker.stop()
    await wait_or_fail(run_task)

    assert [call.args[0] for call in retry_delay.call_args_list] == [1, 2, 1]


async def test_failed_fetch_does_not_leave_unretrieved_exception(
    app: App, mocker: MockerFixture
):
    unhandled = []
    loop = asyncio.get_running_loop()
    previous_handler = loop.get_exception_handler()
    loop.set_exception_handler(lambda loop, context: unhandled.append(context))
    try:

        async def failing_fetch_job(**kwargs):
            raise exceptions.OperationalError

        mocker.patch.object(app.job_manager, "fetch_job", failing_fetch_job)
        worker = Worker(app, install_signal_handlers=False)
        worker.worker_id = 1

        with pytest.raises(exceptions.OperationalError):
            await worker._fetch_job()
        # asyncio reports unretrieved exceptions when the future is collected.
        gc.collect()
        await asyncio.sleep(0)
    finally:
        loop.set_exception_handler(previous_handler)

    assert unhandled == []


async def test_worker_stops_while_waiting_for_database(
    app: App, mocker: MockerFixture, caplog
):
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MIN_DELAY", 3600)

    async def failing_fetch_job(**kwargs):
        raise exceptions.OperationalError

    mocker.patch.object(app.job_manager, "fetch_job", failing_fetch_job)
    worker = Worker(app, wait=True, install_signal_handlers=False)
    run_task = await start_worker(worker)
    await wait_for(
        lambda: any(
            getattr(record, "action", None) == "fetch_job_database_error"
            for record in caplog.records
        )
    )

    worker.stop()
    await wait_or_fail(run_task)


async def test_worker_stopped_during_database_outage_skips_unregister(
    app: App, mocker: MockerFixture, caplog
):
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MIN_DELAY", 3600)

    async def failing_fetch_job(**kwargs):
        raise exceptions.OperationalError

    async def failing_unregister_worker(worker_id):
        raise exceptions.OperationalError

    mocker.patch.object(app.job_manager, "fetch_job", failing_fetch_job)
    mocker.patch.object(app.job_manager, "unregister_worker", failing_unregister_worker)
    worker = Worker(app, wait=True, install_signal_handlers=False)
    run_task = await start_worker(worker)
    await wait_for(
        lambda: any(
            getattr(record, "action", None) == "fetch_job_database_error"
            for record in caplog.records
        )
    )

    worker.stop()
    # The worker stops cleanly; its stale heartbeat gets it pruned later.
    await wait_or_fail(run_task)

    connector = cast(InMemoryConnector, app.connector)
    assert list(connector.workers) != []
    assert any(
        getattr(record, "action", None) == "skip_unregister_worker"
        for record in caplog.records
    )


async def test_worker_without_wait_does_not_retry_database_error(
    app: App, mocker: MockerFixture
):
    async def failing_fetch_job(**kwargs):
        raise exceptions.OperationalError

    mocker.patch.object(app.job_manager, "fetch_job", failing_fetch_job)
    worker = Worker(app, wait=False, install_signal_handlers=False)

    with pytest.raises(exceptions.OperationalError):
        await wait_or_fail(worker.run())


async def test_worker_does_not_retry_non_operational_database_error(
    app: App, mocker: MockerFixture
):
    # e.g. a foreign key violation because this worker's row was pruned while
    # the database was unreachable: retrying would fail forever.
    async def failing_fetch_job(**kwargs):
        raise exceptions.ConnectorException

    mocker.patch.object(app.job_manager, "fetch_job", failing_fetch_job)
    worker = Worker(app, wait=True, install_signal_handlers=False)

    with pytest.raises(exceptions.ConnectorException):
        await wait_or_fail(worker.run())


def test_stop_after_run_exited_with_error_does_not_raise(not_opened_app: App):
    # If run() dies on an exception (e.g. a database error), the stop event is
    # never set and the worker's event loop ends up closed. A late stop() (e.g.
    # from a signal handler or another thread) must not try to wake that loop.
    worker = Worker(not_opened_app, wait=True, install_signal_handlers=False)

    async def run_until_error():
        async with not_opened_app.open_async():
            failing_fetch = mock.Mock(side_effect=ConnectionError("db down"))
            worker._fetch_and_process_jobs = failing_fetch
            await worker.run()

    with pytest.raises(ConnectionError):
        asyncio.run(run_until_error())

    worker.stop()


async def test_worker_run_once_log_messages(app: App, caplog):
    caplog.set_level("INFO")
    worker = Worker(app, wait=False)
    await wait_or_fail(worker.run())

    assert set(caplog.messages) == {
        "Starting worker on all queues",
        "No job found. Stopping worker because wait=False",
        "Stopped worker on all queues",
        "No periodic task found, periodic deferrer will not run.",
    }


async def test_worker_run_wait_listen(worker):
    connector = cast(InMemoryConnector, worker.app.connector)

    await start_worker(worker)
    await wait_for(lambda: bool(connector.notify_channels))

    assert connector.notify_channels == ["procrastinate_any_queue_v1"]


@pytest.mark.parametrize(
    "available_jobs, worker",
    [
        (2, {"concurrency": 1}),
        (3, {"concurrency": 2}),
    ],
    indirect=["worker"],
)
async def test_worker_run_respects_concurrency(
    worker: Worker, app: App, available_jobs
):
    complete_tasks = asyncio.Event()
    started_jobs = 0

    @app.task
    async def perform_job():
        nonlocal started_jobs
        started_jobs += 1
        await complete_tasks.wait()

    for _ in range(available_jobs):
        await perform_job.defer_async()

    await start_worker(worker)
    await wait_for(lambda: started_jobs >= worker.concurrency)

    connector = cast(InMemoryConnector, app.connector)

    doings_jobs = list(await connector.list_jobs_all(status=Status.DOING.value))
    todo_jobs = list(await connector.list_jobs_all(status=Status.TODO.value))

    assert len(doings_jobs) == worker.concurrency
    assert len(todo_jobs) == available_jobs - worker.concurrency

    complete_tasks.set()


async def test_worker_run_respects_concurrency_variant(worker: Worker, app: App):
    worker.concurrency = 2

    max_parallelism = 0
    parallel_jobs = 0
    started_jobs = 0
    # Each job holds its slot until the test opens its gate. Sleeping instead
    # would make the assertions depend on jobs finishing in the window between
    # two sleeps, which doesn't hold on a loaded CI runner.
    gates = [asyncio.Event() for _ in range(5)]

    @app.task
    async def perform_job(index: int):
        nonlocal max_parallelism
        nonlocal parallel_jobs
        nonlocal started_jobs
        parallel_jobs += 1
        started_jobs += 1

        max_parallelism = max(max_parallelism, parallel_jobs)
        await gates[index].wait()
        parallel_jobs -= 1

    await perform_job.defer_async(index=0)
    await perform_job.defer_async(index=1)

    await start_worker(worker)

    # Both jobs fit within the concurrency budget, so both are running.
    await wait_for(lambda: started_jobs >= 2)
    assert max_parallelism == 2
    assert parallel_jobs == 2

    # Let the first job finish; the second one keeps holding its slot.
    gates[0].set()
    await wait_for(lambda: parallel_jobs <= 1)
    assert parallel_jobs == 1

    # defer more jobs than the worker can process in parallel: only one of them
    # can start, in the slot job 0 just freed.
    for index in (2, 3, 4):
        await perform_job.defer_async(index=index)

    await wait_for(lambda: started_jobs >= 3)
    assert parallel_jobs == 2
    assert max_parallelism == 2

    for gate in gates:
        gate.set()

    await wait_for(lambda: started_jobs >= 5 and parallel_jobs == 0)
    assert max_parallelism == 2


async def test_worker_run_fetches_job_on_notification(worker, app: App):
    complete_tasks = asyncio.Event()

    @app.task
    async def perform_job():
        await complete_tasks.wait()

    await start_worker(worker)

    await wait_for(lambda: count_queries(app, "fetch_job") >= 1)
    assert count_queries(app, "fetch_job") == 1

    # Nothing was deferred, so the worker stays idle instead of fetching again.
    await asyncio.sleep(0.01)
    assert count_queries(app, "fetch_job") == 1

    await perform_job.defer_async()

    await wait_for(lambda: count_queries(app, "fetch_job") >= 2)
    assert count_queries(app, "fetch_job") == 2

    complete_tasks.set()


@pytest.mark.parametrize(
    "worker",
    [({"fetch_job_polling_interval": 0.2})],
    indirect=["worker"],
)
async def test_worker_run_respects_polling(worker, app):
    await start_worker(worker)

    await wait_for(lambda: count_queries(app, "fetch_job") >= 1)
    assert count_queries(app, "fetch_job") == 1

    await wait_for(lambda: count_queries(app, "fetch_job") >= 2)
    assert count_queries(app, "fetch_job") == 2


@pytest.mark.parametrize(
    "worker",
    [({"concurrency": 2, "fetch_job_polling_interval": 10})],
    indirect=["worker"],
)
async def test_worker_fetches_job_released_by_lock_without_polling(worker, app):
    release_first = asyncio.Event()

    @app.task(lock="sooo")
    async def task_func(release: bool):
        if release:
            await release_first.wait()

    first_id = await task_func.defer_async(release=True)
    second_id = await task_func.defer_async(release=False)

    await start_worker(worker)
    await wait_for_job_status(app, first_id, Status.DOING)
    await wait_for(lambda: count_queries(app, "fetch_job") >= 2)

    release_first.set()

    await wait_for_job_status(app, second_id, Status.SUCCEEDED)


@pytest.mark.parametrize(
    "worker",
    [({"concurrency": 2, "fetch_job_polling_interval": 10})],
    indirect=["worker"],
)
async def test_worker_fetches_job_released_by_lock_during_fetch(worker, app, mocker):
    release_first = asyncio.Event()

    @app.task(lock="sooo")
    async def task_func(release: bool):
        if release:
            await release_first.wait()

    await task_func.defer_async(release=True)
    second_id = await task_func.defer_async(release=False)

    fetch_job = worker._fetch_job

    async def fetch_job_completing_first_job():
        job = await fetch_job()
        if job is None and not release_first.is_set():
            # The first job completes after the fetch found nothing, but before
            # the worker gets the result.
            release_first.set()
            await wait_for(lambda: not worker._running_jobs)
        return job

    mocker.patch.object(worker, "_fetch_job", fetch_job_completing_first_job)

    await start_worker(worker)

    await wait_for_job_status(app, second_id, Status.SUCCEEDED)


@pytest.mark.parametrize(
    "worker, fail_task",
    [
        ({"delete_jobs": "never"}, False),
        ({"delete_jobs": "never"}, True),
        ({"delete_jobs": "successful"}, True),
    ],
    indirect=["worker"],
)
async def test_process_job_without_deletion(app: App, worker, fail_task):
    @app.task()
    async def task_func():
        if fail_task:
            raise ValueError("Nope")

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(lambda: count_queries(app, "finish_job") >= 1)

    connector = cast(InMemoryConnector, app.connector)
    assert job_id in connector.jobs


@pytest.mark.parametrize(
    "worker, fail_task",
    [
        ({"delete_jobs": "successful"}, False),
        ({"delete_jobs": "always"}, False),
        ({"delete_jobs": "always"}, True),
    ],
    indirect=["worker"],
)
async def test_process_job_with_deletion(app: App, worker, fail_task):
    @app.task()
    async def task_func():
        if fail_task:
            raise ValueError("Nope")

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(lambda: count_queries(app, "finish_job") >= 1)

    connector = cast(InMemoryConnector, app.connector)
    assert job_id not in connector.jobs


async def test_stopping_worker_waits_for_task(app: App, worker):
    job_started_event = asyncio.Event()
    complete_task_event = asyncio.Event()

    @app.task()
    async def task_func():
        job_started_event.set()
        await complete_task_event.wait()

    run_task = await start_worker(worker)

    job_id = await task_func.defer_async()

    await wait_for(job_started_event.is_set)

    # this should still be running waiting for the task to complete
    assert run_task.done() is False

    # tell the task to complete
    complete_task_event.set()

    # this should successfully complete the job and re-raise the CancelledError
    run_task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await wait_or_fail(run_task)

    status = await app.job_manager.get_job_status_async(job_id)
    assert status == Status.SUCCEEDED


@pytest.mark.parametrize("mode", [("stop"), ("cancel")])
async def test_stopping_worker_aborts_job_after_timeout(app: App, worker, mode):
    job_started_event = asyncio.Event()
    complete_task_event = asyncio.Event()
    worker.shutdown_graceful_timeout = 0.02

    task_cancelled = False

    @app.task()
    async def task_func():
        nonlocal task_cancelled
        job_started_event.set()
        try:
            await complete_task_event.wait()
        except asyncio.CancelledError:
            task_cancelled = True
            raise

    run_task = await start_worker(worker)

    job_id = await task_func.defer_async()

    await wait_for(job_started_event.is_set)

    # this should still be running waiting for the task to complete
    assert run_task.done() is False

    # we don't tell task to complete, it will be cancelled after timeout

    if mode == "stop":
        worker.stop()

        await wait_or_fail(run_task)
    else:
        run_task.cancel()

        with pytest.raises(asyncio.CancelledError):
            await wait_or_fail(run_task)

    status = await app.job_manager.get_job_status_async(job_id)
    assert status == Status.ABORTED
    assert task_cancelled


async def test_stopping_worker_job_suppresses_cancellation(app: App, worker):
    job_started_event = asyncio.Event()
    complete_task_event = asyncio.Event()
    worker.shutdown_graceful_timeout = 0.02

    @app.task()
    async def task_func():
        job_started_event.set()
        try:
            await complete_task_event.wait()
        except asyncio.CancelledError:
            # supress the cancellation
            pass

    run_task = await start_worker(worker)

    job_id = await task_func.defer_async()

    await wait_for(job_started_event.is_set)

    # this should still be running waiting for the task to complete
    assert run_task.done() is False

    worker.stop()

    await wait_or_fail(run_task)

    status = await app.job_manager.get_job_status_async(job_id)
    assert status == Status.SUCCEEDED


@pytest.mark.parametrize(
    "worker",
    [({"additional_context": {"foo": "bar"}})],
    indirect=["worker"],
)
async def test_worker_passes_additional_context(app: App, worker):
    @app.task(pass_context=True)
    async def task_func(jobContext: JobContext):
        assert jobContext.additional_context["foo"] == "bar"

    job_id = await task_func.defer_async()

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)


async def test_run_job_async(app: App, worker):
    result = []

    @app.task(queue="yay", name="task_func")
    async def task_func(a, b):
        result.append(a + b)

    job_id = await task_func.defer_async(a=9, b=3)

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)
    assert result == [12]


async def test_run_job_sync(app: App, worker):
    result = []

    @app.task(queue="yay", name="task_func")
    def task_func(a, b):
        result.append(a + b)

    job_id = await task_func.defer_async(a=9, b=3)

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)
    assert result == [12]


async def test_run_job_semi_async(app: App, worker):
    result = []

    @app.task(queue="yay", name="task_func")
    def task_func(a, b):
        async def inner():
            result.append(a + b)

        return inner()

    job_id = await task_func.defer_async(a=9, b=3)

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)
    assert result == [12]


async def test_run_job_log_result(caplog, app: App, worker):
    caplog.set_level("INFO")

    @app.task(queue="yay", name="task_func")
    async def task_func(a, b):
        return a + b

    job_id = await task_func.defer_async(a=9, b=3)

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)

    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_success"
    assert record.result == 12
    assert "Result: 12" in record.message


async def test_run_task_not_found_status(app: App, worker, caplog):
    job = await app.job_manager.defer_job_async(
        Job(
            task_name="random_task_name",
            queue=DEFAULT_QUEUE,
            lock=None,
            queueing_lock=None,
        )
    )
    assert job.id

    await start_worker(worker)

    await wait_for_job_status(app, job.id, Status.FAILED)

    records = [record for record in caplog.records if record.action == "task_not_found"]
    assert len(records) == 1
    record = records[0]
    assert record.levelname == "ERROR"


class CustomCriticalError(BaseException):
    pass


@pytest.mark.parametrize(
    "critical_error",
    [
        (False),
        (True),
    ],
)
async def test_run_job_error(app: App, worker, critical_error, caplog):
    @app.task(queue="yay", name="task_func")
    def task_func(a, b):
        raise CustomCriticalError("Nope") if critical_error else ValueError("Nope")

    job_id = await task_func.defer_async(a=9, b=3)

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.FAILED)

    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_error"
    assert record.levelname == "ERROR"
    assert "to retry" not in record.message


async def test_run_job_raising_job_aborted(app: App, worker, caplog):
    caplog.set_level("INFO")

    @app.task(queue="yay", name="task_func")
    async def task_func():
        raise JobAborted()

    job_id = await task_func.defer_async()

    await start_worker(worker)

    await wait_for_job_status(app, job_id, Status.ABORTED)

    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_aborted"
    assert record.levelname == "INFO"
    assert "Aborted" in record.message


async def test_abort_async_job(app: App, worker):
    job_started_event = asyncio.Event()
    # Never set: the job only ever ends by being cancelled.
    never = asyncio.Event()

    @app.task(queue="yay", name="task_func")
    async def task_func():
        job_started_event.set()
        await never.wait()

    job_id = await task_func.defer_async()

    await start_worker(worker)
    # Aborting a job that is not running yet cancels it instead.
    await wait_for(job_started_event.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)

    await wait_for_job_status(app, job_id, Status.ABORTED)


async def test_abort_async_job_with_retry(app: App, worker, caplog):
    caplog.set_level("INFO")
    job_started_event = asyncio.Event()
    never = asyncio.Event()

    @app.task(queue="yay", name="task_func", retry=1)
    async def task_func():
        job_started_event.set()
        await never.wait()

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(job_started_event.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)

    await wait_for_job_status(app, job_id, Status.ABORTED)
    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_aborted"


async def test_job_failing_after_abort_request_not_retried(app: App, worker, caplog):
    caplog.set_level("INFO")

    @app.task(queue="yay", name="task_func", retry=1, pass_context=True)
    def task_func(job_context: JobContext):
        while not job_context.should_abort():
            time.sleep(0.001)
        raise ValueError("Nope")

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for_job_status(app, job_id, Status.DOING)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)

    await wait_for_job_status(app, job_id, Status.FAILED)
    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_error"


async def test_retry_refused_by_database_logged_as_error(app: App, worker, caplog):
    caplog.set_level("INFO")
    job_started = asyncio.Event()
    sibling_deferred = asyncio.Event()

    @app.task(queue="yay", name="task_func", retry=1, queueing_lock="houba")
    async def task_func():
        job_started.set()
        await sibling_deferred.wait()
        raise ValueError("Nope")

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(job_started.is_set)
    # The waiting sibling takes the queueing lock, so the retry is refused.
    await task_func.defer_async()
    sibling_deferred.set()

    await wait_for_job_status(app, job_id, Status.FAILED)
    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_error"
    assert record.levelname == "ERROR"
    assert "to retry" not in record.message


async def test_retry_after_shutdown_abort_refused_by_database_logged_as_error(
    app: App, caplog
):
    caplog.set_level("INFO")

    @app.task(queue="yay", name="task_func", retry=1, queueing_lock="houba")
    async def task_func():
        await asyncio.Event().wait()

    job_id = await task_func.defer_async()
    worker = Worker(app, shutdown_graceful_timeout=0.01)
    run_task = await start_worker(worker)
    await wait_for_job_status(app, job_id, Status.DOING)
    # The waiting sibling takes the queueing lock, so the retry is refused.
    await task_func.defer_async()

    worker.stop()
    await wait_or_fail(run_task)

    await wait_for_job_status(app, job_id, Status.FAILED)
    record = await wait_for_job_outcome(caplog, job_id)
    assert record.action == "job_error"
    assert record.levelname == "ERROR"


async def test_abort_async_job_during_graceful_shutdown(app: App, caplog):
    """
    Tests that a running job can be successfully aborted after the worker that is running
    it has received a graceful shutdown request.
    """
    caplog.set_level("INFO")

    @app.task()
    async def task_func():
        await asyncio.Event().wait()

    # Defer the task, start a worker to process it, and wait for the job have
    # DOING status.
    job_id = await task_func.defer_async()
    worker = Worker(
        app,
        abort_job_polling_interval=0.01,
        fetch_job_polling_interval=0.01,
        # Disable listen_notify to test abort polling.
        listen_notify=False,
        shutdown_graceful_timeout=None,
    )
    run_task = await start_worker(worker)
    await wait_for_job_status(app, job_id, Status.DOING)

    # Ask the worker to shutdown, verify it has begun to shut down, and verify
    # the job still has DOING status.
    worker.stop()
    await wait_for(
        lambda: any(
            "Waiting for job to finish" in record.message for record in caplog.records
        )
    )
    assert await app.job_manager.get_job_status_async(job_id) == Status.DOING

    # Abort the job and verify the abortion was successful.
    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)
    await wait_for_job_status(app, job_id, Status.ABORTED)

    await wait_or_fail(run_task)


async def test_user_abort_kept_when_graceful_timeout_expires(app: App, caplog):
    caplog.set_level("INFO")
    job_started = threading.Event()
    graceful_timeout_expired = threading.Event()

    @app.task(retry=1, pass_context=True)
    def task_func(job_context: JobContext):
        job_started.set()
        graceful_timeout_expired.wait(timeout=5)
        if job_context.should_abort():
            raise JobAborted()

    job_id = await task_func.defer_async()
    worker = Worker(
        app,
        abort_job_polling_interval=0.01,
        listen_notify=False,
        shutdown_graceful_timeout=0.01,
    )
    run_task = await start_worker(worker)
    await wait_for(job_started.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)
    await wait_for(
        lambda: worker._job_ids_to_abort.get(job_id) == AbortReason.USER_REQUEST
    )

    worker.stop()
    await wait_for(
        lambda: any(
            "still running after graceful timeout" in record.message
            for record in caplog.records
        )
    )
    graceful_timeout_expired.set()

    await wait_or_fail(run_task)
    await wait_for_job_status(app, job_id, Status.ABORTED)


async def test_abort_polling_stopped_when_drain_is_cancelled(app: App, caplog):
    caplog.set_level("INFO")
    release_job = asyncio.Event()

    @app.task()
    async def task_func():
        await release_job.wait()

    job_id = await task_func.defer_async()
    worker = Worker(app, listen_notify=False)
    run_task = await start_worker(worker)
    await wait_for_job_status(app, job_id, Status.DOING)

    # The first cancellation starts a graceful shutdown, the second one
    # interrupts it while it waits for the running job.
    run_task.cancel()
    await wait_for(
        lambda: any(
            "Waiting for job to finish" in record.message for record in caplog.records
        )
    )
    run_task.cancel()
    with pytest.raises(asyncio.CancelledError):
        await wait_or_fail(run_task)

    assert not [
        task
        for task in asyncio.all_tasks()
        if task.get_name() == "poll_jobs_to_abort" and not task.done()
    ]

    release_job.set()


async def test_abort_async_job_while_finishing(app: App, worker, mocker: MockerFixture):
    """
    Tests that aborting a job after that job completes but before the job status is updated
    does not prevent the job status from being updated
    """
    connector = cast(InMemoryConnector, app.connector)
    original_finish_job_run = connector.finish_job_run

    finish_job_started_event = asyncio.Event()
    complete_finish_job_event = asyncio.Event()

    async def delayed_finish_job_run(**arguments):
        finish_job_started_event.set()
        await complete_finish_job_event.wait()
        return await original_finish_job_run(**arguments)

    connector.finish_job_run = mocker.AsyncMock(name="finish_job_run")
    connector.finish_job_run.side_effect = delayed_finish_job_run

    @app.task(queue="yay", name="task_func")
    async def task_func():
        pass

    job_id = await task_func.defer_async()

    await start_worker(worker)
    # The job is done but its status update is held back.
    await wait_for(finish_job_started_event.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)
    await wait_for(lambda: job_id in worker._job_ids_to_abort)

    complete_finish_job_event.set()

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)


async def test_abort_async_job_preventing_cancellation(app: App, worker):
    """
    Tests that an async job can prevent itself from being aborted
    """

    job_started_event = asyncio.Event()
    never = asyncio.Event()

    @app.task(queue="yay", name="task_func")
    async def task_func():
        job_started_event.set()
        try:
            await never.wait()
        except asyncio.CancelledError:
            pass

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(job_started_event.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)

    await wait_for_job_status(app, job_id, Status.SUCCEEDED)


@pytest.mark.parametrize(
    "worker",
    [
        ({"listen_notify": False, "abort_job_polling_interval": 0.05}),
        ({"listen_notify": True, "abort_job_polling_interval": 1}),
    ],
    indirect=["worker"],
)
async def test_run_job_abort(app: App, worker: Worker):
    job_started_event = asyncio.Event()

    @app.task(queue="yay", name="task_func", pass_context=True)
    async def task_func(job_context: JobContext):
        job_started_event.set()
        while True:
            await asyncio.sleep(0.01)
            if job_context.should_abort():
                raise JobAborted()

    job_id = await task_func.defer_async()

    await start_worker(worker)
    await wait_for(job_started_event.is_set)

    await app.job_manager.cancel_job_by_id_async(job_id, abort=True)

    await wait_for_job_status(app, job_id, Status.ABORTED)

    await wait_for(lambda: worker._job_ids_to_abort == {})
    assert worker._job_ids_to_abort == {}, (
        "Expected cancelled job id to be removed from set"
    )


@pytest.mark.parametrize(
    "critical_error, recover_on_attempt_number, expected_status, "
    "expected_attempts, expected_info_logs, expected_error_logs",
    [
        (False, 2, "succeeded", 2, 1, 0),
        (True, 2, "succeeded", 2, 1, 0),
        (False, 3, "failed", 2, 1, 1),
        (True, 3, "failed", 2, 1, 1),
    ],
)
async def test_run_job_retry_failed_job(
    app: App,
    worker,
    critical_error,
    recover_on_attempt_number,
    expected_status,
    expected_attempts,
    expected_info_logs,
    expected_error_logs,
    caplog,
):
    caplog.set_level("INFO")

    worker.wait = False

    attempt = 0

    @app.task(retry=1)
    def task_func():
        nonlocal attempt
        attempt += 1
        if attempt < recover_on_attempt_number:
            raise CustomCriticalError("Nope") if critical_error else ValueError("Nope")

    job_id = await task_func.defer_async()

    run_task = await start_worker(worker)

    # wait=False: the worker exits once it runs out of jobs to process.
    await wait_or_fail(run_task)

    connector = cast(InMemoryConnector, app.connector)
    job_row = connector.jobs[job_id]
    assert job_row["status"] == expected_status
    assert job_row["attempts"] == expected_attempts

    info_records = [
        record
        for record in caplog.records
        if record.levelname == "INFO" and "to retry" in record.message
    ]
    error_records = [record for record in caplog.records if record.levelname == "ERROR"]
    assert len(info_records) == expected_info_logs
    assert len(error_records) == expected_error_logs


async def test_run_log_actions(app: App, caplog, worker):
    caplog.set_level("DEBUG")

    done = asyncio.Event()

    @app.task(queue="some_queue")
    def t():
        done.set()

    await t.defer_async()

    await start_worker(worker)

    await asyncio.wait_for(done.wait(), timeout=2)

    connector = cast(InMemoryConnector, app.connector)
    expected_actions = [
        "defer_jobs",
        "prune_stalled_workers",
        "register_worker",
        "fetch_job",
        "finish_job",
        "fetch_job",
    ]

    await wait_for(lambda: len(connector.queries) >= len(expected_actions))

    assert [q[0] for q in connector.queries] == expected_actions

    logs = {(r.action, r.levelname) for r in caplog.records if hasattr(r, "action")}
    # remove the periodic_deferrer_no_task log record because that makes the test flaky
    assert {
        ("about_to_defer_jobs", "DEBUG"),
        ("jobs_deferred", "INFO"),
        ("start_worker", "INFO"),
        ("loaded_job_info", "DEBUG"),
        ("start_job", "INFO"),
        ("job_success", "INFO"),
        ("finish_task", "DEBUG"),
    } <= logs


async def test_run_log_current_job_when_stopping(app: App, worker, caplog):
    caplog.set_level("DEBUG")
    job_started_event = asyncio.Event()
    complete_job_event = asyncio.Event()

    @app.task(queue="some_queue")
    async def t():
        job_started_event.set()
        await complete_job_event.wait()

    job_id = await t.defer_async()
    run_task = await start_worker(worker)
    await wait_for(job_started_event.is_set)

    worker.stop()

    # We want to make sure that the log that names the current running task fired.
    expected_log = (
        f"Waiting for job to finish: worker: tests.unit.test_worker.t[{job_id}]()"
    )
    await wait_for(lambda: any(expected_log in r.message for r in caplog.records))

    complete_job_event.set()
    await wait_or_fail(run_task)

    logs = " ".join(r.message for r in caplog.records)
    assert "Stop requested" in logs
    assert expected_log in logs


async def test_run_no_signal_handlers(worker, kill_own_pid):
    worker.install_signal_handlers = False
    await start_worker(worker)
    await wait_for(lambda: worker.worker_id is not None)

    with pytest.raises(KeyboardInterrupt):
        # Test that handlers are NOT installed
        kill_own_pid(signal=signal.SIGINT)


async def test_worker_id_and_heartbeat_lifecycle(app: App):
    connector = cast(InMemoryConnector, app.connector)

    assert connector.workers == {}

    worker = Worker(app, update_heartbeat_interval=0.05)
    assert worker.worker_id is None

    run_task = await start_worker(worker)

    await wait_for(lambda: worker.worker_id is not None)
    worker_id = worker.worker_id
    assert worker_id is not None and worker_id > 0

    await wait_for(lambda: worker_id in connector.workers)
    heartbeat1 = connector.workers[worker_id]
    assert heartbeat1 is not None

    await wait_for(lambda: connector.workers[worker_id] > heartbeat1)

    worker.stop()
    await wait_or_fail(run_task)

    assert worker.worker_id is None
    assert connector.workers == {}


async def test_heartbeat_continues_during_graceful_shutdown(app: App, caplog):
    caplog.set_level("INFO")
    connector = cast(InMemoryConnector, app.connector)
    job_started = asyncio.Event()
    release_job = asyncio.Event()

    @app.task()
    async def long_job():
        job_started.set()
        await release_job.wait()

    await long_job.defer_async()
    worker = Worker(app, update_heartbeat_interval=0.01)
    run_task = await start_worker(worker)
    await wait_for(job_started.is_set)
    worker_id = worker.worker_id
    assert worker_id is not None

    worker.stop()
    await wait_for(
        lambda: any(
            "Waiting for job to finish" in record.message for record in caplog.records
        )
    )
    heartbeat_while_draining = connector.workers[worker_id]

    await wait_for(lambda: connector.workers[worker_id] > heartbeat_while_draining)

    release_job.set()
    await wait_or_fail(run_task)
    assert connector.workers == {}


async def test_heartbeat_continues_after_database_error(
    app: App, mocker: MockerFixture, caplog
):
    connector = cast(InMemoryConnector, app.connector)
    update_heartbeat = app.job_manager.update_heartbeat
    failures = 2

    async def flaky_update_heartbeat(worker_id):
        nonlocal failures
        if failures:
            failures -= 1
            raise exceptions.OperationalError
        await update_heartbeat(worker_id)

    mocker.patch.object(app.job_manager, "update_heartbeat", flaky_update_heartbeat)
    worker = Worker(app, update_heartbeat_interval=0.01, install_signal_handlers=False)
    run_task = await start_worker(worker)
    await wait_for(lambda: worker.worker_id is not None)
    worker_id = worker.worker_id
    assert worker_id is not None
    registered_heartbeat = connector.workers[worker_id]

    await wait_for(lambda: connector.workers[worker_id] > registered_heartbeat)
    assert not run_task.done()

    worker.stop()
    await wait_or_fail(run_task)

    actions = [getattr(record, "action", None) for record in caplog.records]
    assert actions.count("update_heartbeat_database_error") == 2
    assert "side_task_failed" not in actions


async def test_heartbeat_database_error_is_raised_when_not_waiting(
    app: App, mocker: MockerFixture
):
    async def failing_update_heartbeat(worker_id):
        raise exceptions.OperationalError

    mocker.patch.object(app.job_manager, "update_heartbeat", failing_update_heartbeat)
    worker = Worker(
        app, wait=False, update_heartbeat_interval=0.001, install_signal_handlers=False
    )
    worker.worker_id = 1

    with pytest.raises(exceptions.OperationalError):
        await wait_or_fail(worker._update_heartbeat())


async def test_job_receives_worker_id(app: App):
    job_started_event = asyncio.Event()
    complete_job_event = asyncio.Event()

    @app.task(queue="some_queue")
    async def t():
        job_started_event.set()
        await complete_job_event.wait()

    job_id = await t.defer_async()

    connector = cast(InMemoryConnector, app.connector)
    job_row = connector.jobs[job_id]

    assert job_row["worker_id"] is None

    worker = Worker(app, wait=False)
    run_task = await start_worker(worker)

    await wait_for(job_started_event.is_set)

    assert job_row["status"] == "doing"
    assert job_row["worker_id"] == worker.worker_id

    complete_job_event.set()
    await wait_or_fail(run_task)

    assert job_row["status"] == "succeeded"
    assert job_row["worker_id"] is None


async def test_worker_prunes_stalled_workers(app: App):
    worker = Worker(app, wait=False)

    worker1_id = 1
    worker2_id = 2

    connector = cast(InMemoryConnector, app.connector)
    connector.workers = {
        worker1_id: utils.utcnow()
        - datetime.timedelta(seconds=worker.stalled_worker_timeout - 1),
        worker2_id: utils.utcnow()
        - datetime.timedelta(seconds=worker.stalled_worker_timeout + 1),
    }

    run_task = await start_worker(worker)
    await wait_or_fail(run_task)

    assert worker1_id in connector.workers
    assert worker2_id not in connector.workers


async def test_worker_stops_when_side_task_fails(
    app: App, caplog, mocker: MockerFixture
):
    caplog.set_level("INFO")

    async def failing_update_heartbeat(self):
        raise ValueError("Simulated heartbeat failure")

    mocker.patch.object(Worker, "_update_heartbeat", failing_update_heartbeat)

    worker = Worker(app)
    await worker.run()

    side_task_failed_records = [
        record
        for record in caplog.records
        if hasattr(record, "action") and record.action == "side_task_failed"
    ]

    assert len(side_task_failed_records) == 1
    error_record = side_task_failed_records[0]
    assert "update_heartbeats failed with exception" in error_record.message
    assert "Simulated heartbeat failure" in error_record.message
    assert "stopping worker" in error_record.message
    assert error_record.task_name == "update_heartbeats"


async def test_listener_restarted_after_database_error(
    app: App, mocker: MockerFixture, caplog
):
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MIN_DELAY", 0.001)
    listening_again = asyncio.Event()
    calls = 0

    async def flaky_listen_for_jobs(**kwargs):
        nonlocal calls
        calls += 1
        if calls == 1:
            raise exceptions.OperationalError
        listening_again.set()
        await asyncio.Event().wait()

    mocker.patch.object(app.job_manager, "listen_for_jobs", flaky_listen_for_jobs)
    worker = Worker(app, install_signal_handlers=False)
    run_task = await start_worker(worker)

    await wait_or_fail(listening_again.wait())
    assert not run_task.done()

    worker.stop()
    await wait_or_fail(run_task)

    (record,) = [
        r
        for r in caplog.records
        if getattr(r, "action", None) == "side_task_database_error"
    ]
    assert record.task_name == "listener"
    assert "side_task_failed" not in [
        getattr(r, "action", None) for r in caplog.records
    ]


async def test_periodic_deferrer_restarted_after_database_error(
    app: App, mocker: MockerFixture
):
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MIN_DELAY", 0.001)
    deferring_again = asyncio.Event()
    deferrers = []

    async def flaky_worker(self):
        deferrers.append(self)
        if len(deferrers) == 1:
            raise exceptions.OperationalError
        deferring_again.set()
        await asyncio.Event().wait()

    mocker.patch.object(periodic.PeriodicDeferrer, "worker", flaky_worker)
    worker = Worker(app, install_signal_handlers=False)
    run_task = await start_worker(worker)

    await wait_or_fail(deferring_again.wait())
    assert not run_task.done()
    # The same deferrer is restarted, so it remembers what it already deferred.
    assert deferrers[0] is deferrers[1]

    worker.stop()
    await wait_or_fail(run_task)


async def test_side_task_database_error_is_raised_when_not_waiting(app: App):
    calls = 0

    async def side_task():
        nonlocal calls
        calls += 1
        raise exceptions.OperationalError

    worker = Worker(app, wait=False, install_signal_handlers=False)

    with pytest.raises(exceptions.OperationalError):
        await wait_or_fail(worker._restart_on_database_error("side_task", side_task))
    assert calls == 1


async def test_side_task_retry_delay_resets_after_side_task_ran_for_a_while(
    app: App, mocker: MockerFixture
):
    mocker.patch("procrastinate.worker.DATABASE_RETRY_MAX_DELAY", 0.05)
    retry_delay = mocker.patch(
        "procrastinate.worker.database_retry_delay", return_value=0
    )
    calls = 0

    async def side_task():
        nonlocal calls
        calls += 1
        if calls == 3:
            # Healthy for longer than the maximum delay before failing again.
            await asyncio.sleep(0.06)
        if calls <= 3:
            raise exceptions.OperationalError

    worker = Worker(app, install_signal_handlers=False)
    await wait_or_fail(worker._restart_on_database_error("side_task", side_task))

    assert [call.args[0] for call in retry_delay.call_args_list] == [1, 2, 1]


async def test_worker_stops_when_listener_fails_with_non_operational_error(
    app: App, mocker: MockerFixture
):
    async def failing_listen_for_jobs(**kwargs):
        raise exceptions.ConnectorException

    mocker.patch.object(app.job_manager, "listen_for_jobs", failing_listen_for_jobs)
    worker = Worker(app, install_signal_handlers=False)

    await wait_or_fail(worker.run())


async def test_worker_stops_when_side_task_fails_after_another_returned(app: App):
    async def fail_later():
        await asyncio.sleep(0.01)
        raise ValueError("Simulated side task failure")

    worker = Worker(app, install_signal_handlers=False)

    # The periodic deferrer returns immediately when no periodic task is
    # registered, which must not end supervision of the other side tasks.
    returns_immediately = asyncio.create_task(asyncio.sleep(0), name="deferrer_like")
    fails_later = asyncio.create_task(fail_later(), name="fails_later")

    monitor = asyncio.create_task(
        worker._monitor_side_tasks([returns_immediately, fails_later])
    )
    await asyncio.wait_for(monitor, timeout=2)

    assert fails_later.done()
    assert worker._stop_event.is_set()
