from __future__ import annotations

import asyncio
import contextlib
import inspect
import logging
import time
from collections.abc import Awaitable, Callable, Iterable
from typing import Any

from procrastinate import (
    app,
    exceptions,
    job_context,
    jobs,
    middleware,
    periodic,
    retry,
    signals,
    tasks,
    types,
    utils,
)

logger = logging.getLogger(__name__)

WORKER_NAME = "worker"
WORKER_CONCURRENCY = 1  # maximum number of parallel jobs
FETCH_JOB_POLLING_INTERVAL = 5.0  # seconds
ABORT_JOB_POLLING_INTERVAL = 5.0  # seconds
STOP_FETCH_JOB_TIMEOUT = 10.0  # seconds
# Delays between retries while the database is unreachable: doubling from the
# minimum, up to the maximum.
DATABASE_RETRY_MIN_DELAY = 1.0  # seconds
DATABASE_RETRY_MAX_DELAY = 30.0  # seconds


def database_retry_delay(attempt: int) -> float:
    """
    Return how long to wait before retrying after the ``attempt``-th
    consecutive failure to reach the database.
    """
    # Capping the exponent keeps the float multiplication from overflowing
    # during a long outage.
    delay = DATABASE_RETRY_MIN_DELAY * 2 ** min(attempt - 1, 32)
    return min(delay, DATABASE_RETRY_MAX_DELAY)


class Worker:
    def __init__(
        self,
        app: app.App,
        queues: Iterable[str] | None = None,
        name: str | None = WORKER_NAME,
        concurrency: int = WORKER_CONCURRENCY,
        wait: bool = True,
        fetch_job_polling_interval: float = FETCH_JOB_POLLING_INTERVAL,
        abort_job_polling_interval: float = ABORT_JOB_POLLING_INTERVAL,
        shutdown_graceful_timeout: float | None = None,
        listen_notify: bool = True,
        delete_jobs: str | jobs.DeleteJobCondition | None = None,
        additional_context: dict[str, Any] | None = None,
        install_signal_handlers: bool = True,
        update_heartbeat_interval: float = 10.0,
        stalled_worker_timeout: float = 30.0,
        task_middleware: list[middleware.TaskMiddleware] | None = None,
        worker_middleware: list[middleware.WorkerMiddleware] | None = None,
    ):
        self.app = app
        self.queues = queues
        self.worker_name = name
        self.concurrency = concurrency
        self.wait = wait
        self.fetch_job_polling_interval = fetch_job_polling_interval
        self.abort_job_polling_interval = abort_job_polling_interval
        self.listen_notify = listen_notify
        self.delete_jobs = (
            jobs.DeleteJobCondition(delete_jobs)
            if isinstance(delete_jobs, str)
            else delete_jobs
        ) or jobs.DeleteJobCondition.NEVER
        self.additional_context = additional_context
        self.install_signal_handlers = install_signal_handlers
        self.update_heartbeat_interval = update_heartbeat_interval
        self.stalled_worker_timeout = stalled_worker_timeout
        self.task_middleware: list[middleware.TaskMiddleware] = task_middleware or []
        for mw in self.task_middleware:
            if not callable(mw):
                raise TypeError(f"Task middleware {mw!r} is not callable.")
        self.worker_middleware: list[middleware.WorkerMiddleware] = (
            worker_middleware or []
        )
        for mw in self.worker_middleware:
            if not callable(mw):
                raise TypeError(f"Worker middleware {mw!r} is not callable.")
            if not middleware.is_async_middleware(mw):
                mw_name = getattr(mw, "__name__", repr(mw))
                raise exceptions.MiddlewareKindMismatch(
                    f"Worker middleware {mw_name!r} must be async (async def); "
                    f"worker middleware always runs on the event loop."
                )

        if self.worker_name:
            self.logger = logger.getChild(self.worker_name)
        else:
            self.logger = logger

        self.worker_id: int | None = None

        self._loop_task: asyncio.Future[Any] | None = None
        self._new_job_event = asyncio.Event()
        self._running_jobs: dict[asyncio.Task[Any], job_context.JobContext] = {}
        self._job_semaphore = asyncio.Semaphore(self.concurrency)
        self._stop_event = asyncio.Event()
        self.shutdown_graceful_timeout = shutdown_graceful_timeout
        self._database_unresponsive = False
        # Consecutive failed job fetches because the database was unreachable.
        self._fetch_failures = 0
        self._job_ids_to_abort: dict[int, job_context.AbortReason] = {}
        self.run_task: asyncio.Task[Any] | None = None
        self._loop: asyncio.AbstractEventLoop | None = None

    def stop(self):
        if self._stop_event.is_set():
            return
        self.logger.info(
            "Stop requested",
            extra=self._log_extra(
                context=None, action="stopping_worker", job_result=None
            ),
        )

        try:
            running_loop = asyncio.get_running_loop()
        except RuntimeError:
            running_loop = None

        if self._loop is not None and running_loop is not self._loop:
            # Called from another thread (e.g. a sync task middleware): schedule
            # the event-set on the worker loop so the loop is actually woken.
            self._loop.call_soon_threadsafe(self._stop_event.set)
        else:
            self._stop_event.set()

    async def _periodic_deferrer(self):
        deferrer = periodic.PeriodicDeferrer(
            registry=self.app.periodic_registry,
            **self.app.periodic_defaults,
        )
        # Restarting the same deferrer keeps track of what it already deferred.
        return await self._restart_on_database_error("deferrer", deferrer.worker)

    def find_task(self, task_name: str) -> tasks.Task[Any, Any, Any]:
        try:
            return self.app.tasks[task_name]
        except KeyError as exc:
            raise exceptions.TaskNotFound from exc

    def _log_extra(
        self,
        action: str,
        context: job_context.JobContext | None,
        job_result: job_context.JobResult | None,
        **kwargs: Any,
    ) -> types.JSONDict:
        worker: types.JSONDict = {
            "name": self.worker_name,
            "worker_id": self.worker_id,
            "job_id": context.job.id if context else None,
            "queues": list(self.queues or []),
        }
        extra: types.JSONDict = {
            "action": action,
            "worker": worker,
        }
        if context:
            extra["job"] = context.job.log_context()

        return {
            **extra,
            **(job_result.as_dict() if job_result else {}),
            **kwargs,
        }

    async def _persist_job_status(
        self,
        job: jobs.Job,
        status: jobs.Status,
        retry_decision: retry.RetryDecision | None,
        context: job_context.JobContext,
        job_result: job_context.JobResult | None,
    ) -> jobs.Status:
        """
        Returns the job's new status: the database can fail a job instead of
        retrying it.
        """
        new_status = status
        if retry_decision:
            new_status = await self.app.job_manager.retry_job(
                job=job,
                retry_at=retry_decision.retry_at,
                lock=retry_decision.lock,
                priority=retry_decision.priority,
                queue=retry_decision.queue,
            )
        else:
            delete_job = {
                jobs.DeleteJobCondition.ALWAYS: True,
                jobs.DeleteJobCondition.NEVER: False,
                jobs.DeleteJobCondition.SUCCESSFUL: status == jobs.Status.SUCCEEDED,
            }[self.delete_jobs]
            await self.app.job_manager.finish_job(
                job=job, status=status, delete_job=delete_job
            )

        assert job.id
        self._job_ids_to_abort.pop(job.id, None)

        self.logger.debug(
            f"Acknowledged job completion {job.call_string}",
            extra=self._log_extra(
                action="finish_task",
                context=context,
                status=status,
                job_result=job_result,
            ),
        )
        return new_status

    def _log_job_outcome(
        self,
        status: jobs.Status,
        context: job_context.JobContext,
        job_result: job_context.JobResult | None,
        job_retry: exceptions.JobRetry | None,
        exc_info: bool | BaseException = False,
    ):
        if status == jobs.Status.SUCCEEDED:
            log_action, log_title = "job_success", "Success"
        elif status == jobs.Status.ABORTED and not job_retry:
            log_action, log_title = "job_aborted", "Aborted"
        elif status == jobs.Status.ABORTED and job_retry:
            log_action, log_title = "job_aborted_retry", "Aborted, to retry"
        elif job_retry:
            log_action, log_title = "job_error_retry", "Error, to retry"
        else:
            log_action, log_title = "job_error", "Error"

        text = f"Job {context.job.call_string} ended with status: {log_title}, "
        # in practice we should always have a start and end timestamp here
        # but in theory the JobResult class allows it to be None
        if job_result and job_result.start_timestamp and job_result.end_timestamp:
            duration = job_result.end_timestamp - job_result.start_timestamp
            text += f"lasted {duration:.3f} s"
        if job_result and job_result.result:
            text += f" - Result: {job_result.result}"[:250]

        extra = self._log_extra(
            context=context, action=log_action, job_result=job_result
        )
        log_level = (
            logging.ERROR
            if status == jobs.Status.FAILED and not job_retry
            else logging.INFO
        )
        logger.log(log_level, text, extra=extra, exc_info=exc_info)

    def _resolve_task_middlewares(
        self, task: tasks.Task, task_is_async: bool
    ) -> list[middleware.TaskMiddleware]:
        # Worker-wide task middlewares matching the task's nature (outermost), then
        # the task's own middlewares (innermost, already validated to match).
        worker_wide = []
        for mw in self.task_middleware:
            if middleware.is_async_middleware(mw) == task_is_async:
                worker_wide.append(mw)
            else:
                task_kind = "async" if task_is_async else "sync"
                mw_kind = "sync" if task_is_async else "async"
                self.logger.debug(
                    f"Skipping worker-wide {mw_kind} middleware "
                    f"{getattr(mw, '__name__', repr(mw))!r} for {task_kind} task "
                    f"{task.name!r}"
                )
        return worker_wide + task.task_middleware

    async def _process_job(self, context: job_context.JobContext):
        """
        Processes a given job and persists its status
        """
        task = self.app.tasks.get(context.job.task_name)
        job_retry = None
        exc_info = False
        retry_decision = None
        job = context.job

        job_result = job_context.JobResult(start_timestamp=context.start_timestamp)

        try:
            if not task:
                raise exceptions.TaskNotFound

            self.logger.debug(
                f"Loaded job info, about to start job {job.call_string}",
                extra=self._log_extra(
                    context=context, action="loaded_job_info", job_result=job_result
                ),
            )

            self.logger.info(
                f"Starting job {job.call_string}",
                extra=self._log_extra(
                    context=context, action="start_job", job_result=job_result
                ),
            )

            exc_info: bool | BaseException = False

            async def ensure_async() -> Any:
                job_args = [context] if task.pass_context else []
                task_is_async = inspect.iscoroutinefunction(task.func)
                middlewares = self._resolve_task_middlewares(task, task_is_async)

                if task_is_async:

                    async def run_async_task():
                        return await task(*job_args, **job.task_kwargs)

                    task_result = await middleware.compose(
                        middlewares, run_async_task, context, self
                    )()
                else:

                    def run_sync_task():
                        return task(*job_args, **job.task_kwargs)

                    task_result = await utils.sync_to_async(
                        middleware.compose(middlewares, run_sync_task, context, self)
                    )

                # A *sync* task function might return an awaitable without being a
                # coroutinefunction. In that case, the await above merely created
                # the awaitable; await it here to actually run the task. Note that
                # middlewares then only wrapped the *creation* of the awaitable —
                # their "after" code has already run at this point.
                if inspect.isawaitable(task_result):
                    task_result = await task_result

                return task_result

            async def run_job():
                return await ensure_async()

            job_result.result = await middleware.compose(
                self.worker_middleware, run_job, context, self
            )()

        except BaseException as e:
            exc_info = e

            abort_reason = context.abort_reason()
            if abort_reason == job_context.AbortReason.SHUTDOWN or (
                abort_reason is None and not isinstance(e, exceptions.JobAborted)
            ):
                job_retry = (
                    task.get_retry_exception(exception=e, job=job) if task else None
                )
                retry_decision = job_retry.retry_decision if job_retry else None
                if isinstance(e, exceptions.TaskNotFound):
                    self.logger.exception(
                        "Task was not found",
                        extra=self._log_extra(
                            context=context,
                            action="task_not_found",
                            exception=str(e),
                            job_result=job_result,
                        ),
                    )
        finally:
            job_result.end_timestamp = time.time()

            if isinstance(exc_info, (exceptions.JobAborted, asyncio.CancelledError)):
                status = jobs.Status.ABORTED
            elif exc_info:
                status = jobs.Status.FAILED
            else:
                status = jobs.Status.SUCCEEDED

            persist_job_status_task = asyncio.create_task(
                self._persist_job_status(
                    job=job,
                    status=status,
                    retry_decision=retry_decision,
                    context=context,
                    job_result=job_result,
                )
            )
            new_status = None
            try:
                new_status = await asyncio.shield(persist_job_status_task)
            except asyncio.CancelledError:
                new_status = await persist_job_status_task
                raise
            finally:
                retried = new_status == jobs.Status.TODO
                self._log_job_outcome(
                    status=status if retried or new_status is None else new_status,
                    context=context,
                    job_result=job_result,
                    job_retry=job_retry if retried else None,
                    exc_info=exc_info,
                )

    async def _fetch_and_process_jobs(self):
        """Fetch and process jobs until there is no job left or asked to stop"""
        while not self._stop_event.is_set():
            acquire_sem_task = asyncio.create_task(self._job_semaphore.acquire())
            job = None
            try:
                await utils.wait_any(acquire_sem_task, self._stop_event.wait())
                if self._stop_event.is_set():
                    break

                self._new_job_event.clear()
                job = await self._fetch_job()
            finally:
                if (not job or self._stop_event.is_set()) and acquire_sem_task.done():
                    self._job_semaphore.release()

            if not job:
                break

            job_id = job.id

            context = job_context.JobContext(
                app=self.app,
                worker_name=self.worker_name,
                worker_queues=self.queues,
                additional_context=self.additional_context.copy()
                if self.additional_context
                else {},
                job=job,
                abort_reason=lambda job_id=job_id: (
                    self._job_ids_to_abort.get(job_id) if job_id else None
                ),
                start_timestamp=time.time(),
            )
            job_task = asyncio.create_task(
                self._process_job(context),
                name=f"process job {job.task_name}[{job.id}]",
            )
            self._running_jobs[job_task] = context

            def on_job_complete(task: asyncio.Task):
                completed = self._running_jobs.pop(task)
                self._job_semaphore.release()
                # A job waiting on this lock was skipped by the last fetch and
                # would otherwise sit until the next notification or poll.
                if completed.job.lock is not None:
                    self._new_job_event.set()

            job_task.add_done_callback(on_job_complete)

    async def _fetch_and_process_jobs_or_wait_for_database(self):
        """
        Like `_fetch_and_process_jobs`, but if the database can't be reached,
        wait for it to come back instead of stopping the worker. A worker
        that doesn't wait for jobs reports the error instead.
        """
        while not self._stop_event.is_set():
            try:
                await self._fetch_and_process_jobs()
            except exceptions.OperationalError as exc:
                if not self.wait:
                    raise
                self._fetch_failures += 1
                delay = database_retry_delay(self._fetch_failures)
                self.logger.warning(
                    f"Could not fetch jobs, the database seems unreachable. "
                    f"Retrying in {delay:.1f}s",
                    extra=self._log_extra(
                        action="fetch_job_database_error",
                        context=None,
                        job_result=None,
                        attempt=self._fetch_failures,
                        exception=str(exc.__cause__ or exc),
                    ),
                    exc_info=exc,
                )
                await utils.wait_any(asyncio.sleep(delay), self._stop_event.wait())
                continue
            return

    async def _fetch_job(self) -> jobs.Job | None:
        assert self.worker_id is not None
        fetch_task = asyncio.create_task(
            self.app.job_manager.fetch_job(
                queues=self.queues, worker_id=self.worker_id
            ),
            name="fetch_job",
        )
        shielded_fetch = asyncio.shield(fetch_task)
        # The error, if any, is raised from fetch_task below: mark it retrieved
        # here too, or asyncio logs it as never retrieved.
        shielded_fetch.add_done_callback(lambda fut: fut.cancelled() or fut.exception())
        await utils.wait_any(shielded_fetch, self._stop_event.wait())
        if not fetch_task.done():
            # A fetch blocked on a half-open connection never returns, and would
            # keep the worker from ever seeing the stop request.
            await asyncio.wait({fetch_task}, timeout=STOP_FETCH_JOB_TIMEOUT)
        if not fetch_task.done():
            self.logger.warning(
                "Fetching a job did not complete after the worker was asked to "
                "stop: the database seems unresponsive. Giving up on it",
                extra=self._log_extra(
                    action="stop_fetch_job_timeout",
                    queues=self.queues,
                    context=None,
                    job_result=None,
                ),
            )
            self._database_unresponsive = True
            fetch_task.cancel()
            fetch_task.add_done_callback(
                lambda task: task.cancelled() or task.exception()
            )
            return None
        job = fetch_task.result()
        if self._fetch_failures:
            self.logger.info(
                "Database is reachable again, resuming fetching jobs",
                extra=self._log_extra(
                    action="fetch_job_database_recovered",
                    context=None,
                    job_result=None,
                    attempt=self._fetch_failures,
                ),
            )
            self._fetch_failures = 0
        return job

    async def run(self):
        """
        Run the worker
        This will run forever until asked to stop/cancelled, or until no more job is available is configured not to wait
        """
        # Reset a stale stop request from a previous run. This must happen before
        # the first await: anything later (e.g. the top of the run loop task) can
        # run after a fresh stop() and erase it, leaving the worker unstoppable.
        self._stop_event.clear()
        self._database_unresponsive = False

        logger.debug("Pruning stalled workers with old heartbeats")
        pruned_workers = await self.app.job_manager.prune_stalled_workers(
            self.stalled_worker_timeout
        )
        if pruned_workers:
            logger.debug(f"Pruned stalled workers: {', '.join(str(pruned_workers))}")

        self.worker_id = await self.app.job_manager.register_worker()
        logger.debug(f"Registered worker {self.worker_id} in the database")

        self.run_task = asyncio.current_task()
        self._loop = asyncio.get_running_loop()
        loop_task = asyncio.create_task(self._run_loop(), name="worker loop")

        try:
            # shield the loop task from cancellation
            # instead, a stop event is set to enable graceful shutdown
            await asyncio.shield(loop_task)
        except asyncio.CancelledError:
            # worker.run is cancelled, usually by cancelling app.run_worker_async
            self.stop()
            await loop_task
            raise
        finally:
            # The loop is about to go away; a late stop() (e.g. from another
            # thread) must not try to wake it.
            self._loop = None

    async def _handle_notification(
        self, *, channel: str, notification: jobs.Notification
    ):
        if notification["type"] == "job_inserted":
            self._new_job_event.set()
        elif notification["type"] == "abort_job_requested":
            self._handle_abort_jobs_requested([notification["job_id"]])

    async def _update_heartbeat(self):
        while True:
            logger.debug(
                f"Waiting for {self.update_heartbeat_interval}s before updating worker heartbeat"
            )
            await asyncio.sleep(self.update_heartbeat_interval)

            logger.debug(f"Updating heartbeat of worker {self.worker_id}")
            assert self.worker_id is not None
            try:
                await self.app.job_manager.update_heartbeat(self.worker_id)
            except exceptions.OperationalError as exc:
                if not self.wait:
                    raise
                # The next heartbeat is the retry. Meanwhile, running jobs keep
                # running, and if the database stays unreachable long enough,
                # this worker is considered stalled, as it should be.
                self.logger.warning(
                    "Could not update the worker heartbeat, the database seems "
                    f"unreachable. Retrying in {self.update_heartbeat_interval}s",
                    extra=self._log_extra(
                        action="update_heartbeat_database_error",
                        context=None,
                        job_result=None,
                        exception=str(exc.__cause__ or exc),
                    ),
                    exc_info=exc,
                )

    async def _poll_jobs_to_abort(self):
        while True:
            logger.debug(
                f"waiting for {self.abort_job_polling_interval}s before querying jobs to abort"
            )
            await asyncio.sleep(self.abort_job_polling_interval)
            if not self._running_jobs:
                logger.debug("Not querying jobs to abort because no job is running")
                continue
            try:
                job_ids = await self.app.job_manager.list_jobs_to_abort_async()
                self._handle_abort_jobs_requested(job_ids)
            except Exception as error:
                logger.exception(
                    "poll_jobs_to_abort error",
                    exc_info=error,
                    extra={
                        "action": "poll_jobs_to_abort_error",
                        "exception": repr(error),
                    },
                )
                # recover from errors and continue polling

    def _handle_abort_jobs_requested(self, job_ids: Iterable[int]):
        running_job_ids = {c.job.id for c in self._running_jobs.values() if c.job.id}
        new_job_ids_to_abort = (running_job_ids & set(job_ids)) - set(
            self._job_ids_to_abort
        )

        for process_job_task, context in self._running_jobs.items():
            if context.job.id in new_job_ids_to_abort:
                self._abort_job(
                    process_job_task, context, job_context.AbortReason.USER_REQUEST
                )

    def _abort_job(
        self,
        process_job_task: asyncio.Task[Any],
        context: job_context.JobContext,
        reason: job_context.AbortReason,
    ):
        assert context.job.id
        # Keep the first reason: a user abort must not become a retryable
        # shutdown abort when the graceful timeout expires.
        self._job_ids_to_abort.setdefault(context.job.id, reason)

        log_message: str
        task = self.app.tasks.get(context.job.task_name)
        if not task:
            log_message = "Received a request to abort a job but the job has no associated task. No action to perform"
        elif not inspect.iscoroutinefunction(task.func):
            log_message = "Received a request to abort a synchronous job. Job is responsible for aborting by checking context.should_abort"
        else:
            log_message = "Received a request to abort an asynchronous job. Cancelling asyncio task"
            process_job_task.cancel()

        self.logger.debug(
            log_message,
            extra=self._log_extra(action="abort_job", context=context, job_result=None),
        )

    async def _shutdown(self, side_tasks: list[asyncio.Task[Any]]):
        """
        Gracefully shutdown the worker by cancelling side tasks
        and waiting for all pending jobs.
        """
        # These must outlive the drain: running jobs can still be aborted, and the
        # worker must not look dead to stalled-worker recovery while it waits.
        side_tasks_to_stop_late = [
            "listener",
            "poll_jobs_to_abort",
            "update_heartbeats",
        ]
        late_side_tasks = [
            t for t in side_tasks if t.get_name() in side_tasks_to_stop_late
        ]
        await utils.cancel_and_capture_errors(
            [t for t in side_tasks if t not in late_side_tasks]
        )

        try:
            now = time.time()
            for context in self._running_jobs.values():
                duration = now - context.start_timestamp
                self.logger.info(
                    f"Waiting for job to finish: worker: {context.job.call_string} (started {duration:.3f} s ago)",
                    extra=self._log_extra(
                        context=None, action="ending_job", job_result=None
                    ),
                )

            if self._running_jobs:
                await asyncio.wait(
                    self._running_jobs, timeout=self.shutdown_graceful_timeout
                )

            # As a reminder, tasks have a done callback that
            # removes them from the self._running_jobs dict,
            # so as the tasks stop, this dict will shrink.
            if self._running_jobs:
                self.logger.info(
                    f"{len(self._running_jobs)} jobs still running after graceful timeout. Aborting them",
                    extra=self._log_extra(
                        action="stop_worker",
                        queues=self.queues,
                        context=None,
                        job_result=None,
                    ),
                )
                await self._abort_running_jobs()
        finally:
            await utils.cancel_and_capture_errors(late_side_tasks)

        assert self.worker_id is not None
        if self._database_unresponsive:
            self.logger.warning(
                "Not unregistering the worker from the unresponsive database. "
                "It will be pruned once its heartbeat is stale",
                extra=self._log_extra(
                    action="skip_unregister_worker",
                    queues=self.queues,
                    context=None,
                    job_result=None,
                ),
            )
        else:
            try:
                await self.app.job_manager.unregister_worker(self.worker_id)
            except exceptions.OperationalError as exc:
                self.logger.warning(
                    "Could not unregister the worker, the database seems "
                    "unreachable. It will be pruned once its heartbeat is stale",
                    extra=self._log_extra(
                        action="skip_unregister_worker",
                        queues=self.queues,
                        context=None,
                        job_result=None,
                        exception=str(exc.__cause__ or exc),
                    ),
                    exc_info=exc,
                )
            else:
                logger.debug(
                    f"Unregistered finished worker {self.worker_id} from the database"
                )
        self.worker_id = None

        self.logger.info(
            f"Stopped worker on {utils.queues_display(self.queues)}",
            extra=self._log_extra(
                action="stop_worker", queues=self.queues, context=None, job_result=None
            ),
        )

    async def _abort_running_jobs(self):
        for task, context in self._running_jobs.items():
            self._abort_job(task, context, job_context.AbortReason.SHUTDOWN)

        await asyncio.gather(*self._running_jobs, return_exceptions=True)

    async def _restart_on_database_error(
        self, name: str, side_task: Callable[[], Awaitable[None]]
    ) -> None:
        """
        Run a side task. If it fails because the database can't be reached,
        restart it once the retry delay elapsed instead of letting the
        failure stop the worker. Other errors are raised as usual.
        """
        attempt = 0
        while True:
            started_at = time.monotonic()
            try:
                return await side_task()
            except exceptions.OperationalError as exc:
                if not self.wait:
                    raise
                if time.monotonic() - started_at >= DATABASE_RETRY_MAX_DELAY:
                    # It ran fine for a while: this is a new outage, so
                    # start over with a short delay.
                    attempt = 0
                attempt += 1
                delay = database_retry_delay(attempt)
                self.logger.warning(
                    f"Side task {name} could not reach the database. "
                    f"Restarting it in {delay:.1f}s",
                    extra=self._log_extra(
                        action="side_task_database_error",
                        context=None,
                        job_result=None,
                        task_name=name,
                        attempt=attempt,
                        exception=str(exc.__cause__ or exc),
                    ),
                    exc_info=exc,
                )
                await asyncio.sleep(delay)

    def _start_side_tasks(self) -> list[asyncio.Task[Any]]:
        """Start side tasks such as periodic deferrer and notification listener"""
        side_tasks = [
            asyncio.create_task(self._update_heartbeat(), name="update_heartbeats"),
            asyncio.create_task(self._periodic_deferrer(), name="deferrer"),
            asyncio.create_task(self._poll_jobs_to_abort(), name="poll_jobs_to_abort"),
        ]
        if self.listen_notify:
            # While the listener is down, jobs are still found by polling.
            listener_coro = self._restart_on_database_error(
                "listener",
                lambda: self.app.job_manager.listen_for_jobs(
                    on_notification=self._handle_notification,
                    queues=self.queues,
                ),
            )
            side_tasks.append(asyncio.create_task(listener_coro, name="listener"))
        return side_tasks

    async def _monitor_side_tasks(self, side_tasks: list[asyncio.Task[Any]]):
        """Monitor side tasks and stop the worker if any task fails"""
        try:
            pending = set(side_tasks)
            while pending:
                done, pending = await asyncio.wait(
                    pending, return_when=asyncio.FIRST_COMPLETED
                )
                for task in done:
                    if task.cancelled():
                        continue
                    if exc := task.exception():
                        self.logger.error(
                            f"Side task {task.get_name()} failed with exception: {exc}, stopping worker",
                            extra=self._log_extra(
                                action="side_task_failed",
                                context=None,
                                job_result=None,
                                task_name=task.get_name(),
                                exception=str(exc),
                            ),
                            exc_info=exc,
                        )
                        self.stop()
                        return
        except Exception as exc:
            self.logger.exception(
                "Side task monitor failed",
                extra=self._log_extra(
                    action="side_task_monitor_failed",
                    context=None,
                    job_result=None,
                    exception=str(exc),
                ),
            )
            raise

    async def _run_loop(self):
        """
        Run all side coroutines, then start fetching/processing jobs in a loop
        """
        self.logger.info(
            f"Starting worker on {utils.queues_display(self.queues)}",
            extra=self._log_extra(
                action="start_worker", context=None, queues=self.queues, job_result=None
            ),
        )
        self._new_job_event.clear()
        self._running_jobs = {}
        self._job_semaphore = asyncio.Semaphore(self.concurrency)
        side_tasks = self._start_side_tasks()
        side_tasks_monitor = asyncio.create_task(
            self._monitor_side_tasks(side_tasks), name="side_tasks_monitor"
        )

        context = (
            signals.on_stop(self.stop)
            if self.install_signal_handlers
            else contextlib.nullcontext()
        )

        try:
            with context:
                await self._fetch_and_process_jobs_or_wait_for_database()
                if not self.wait:
                    self.logger.info(
                        "No job found. Stopping worker because wait=False",
                        extra=self._log_extra(
                            context=None,
                            action="stop_worker",
                            queues=self.queues,
                            job_result=None,
                        ),
                    )
                    self._stop_event.set()

                while not self._stop_event.is_set():
                    # wait for a new job notification, a stop event or the next polling interval
                    await utils.wait_any(
                        self._new_job_event.wait(),
                        asyncio.sleep(self.fetch_job_polling_interval),
                        self._stop_event.wait(),
                    )
                    await self._fetch_and_process_jobs_or_wait_for_database()
        finally:
            if not side_tasks_monitor.done():
                side_tasks_monitor.cancel()
            await self._shutdown(side_tasks=side_tasks)
