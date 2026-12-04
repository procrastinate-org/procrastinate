from __future__ import annotations

import asyncio
import datetime
import functools
import time

import psycopg
import psycopg.conninfo
import pytest

from procrastinate import exceptions, jobs, manager

from .. import conftest


@pytest.fixture
def pg_job_manager(psycopg_connector):
    return manager.JobManager(connector=psycopg_connector)


@pytest.fixture
def get_all(psycopg_connector):
    async def f(table, *fields):
        return await psycopg_connector.execute_query_all_async(
            f"SELECT {', '.join(fields)} FROM {table}"
        )

    return f


@pytest.fixture
def deferred_job_factory(deferred_job_factory, pg_job_manager):
    return functools.partial(deferred_job_factory, job_manager=pg_job_manager)


@pytest.fixture
async def worker_id(pg_job_manager):
    return await pg_job_manager.register_worker()


@pytest.fixture
def fetched_job_factory(deferred_job_factory, pg_job_manager, worker_id):
    async def factory(**kwargs):
        job = await deferred_job_factory(**kwargs)
        fetched_job = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
        # to make sure we do fetch the job we just deferred
        assert fetched_job.id == job.id
        return fetched_job

    return factory


@pytest.mark.parametrize(
    "job_kwargs, fetch_queues",
    [
        ({"queue": "queue_a"}, None),
        ({"queue": "queue_a"}, ["queue_a"]),
        ({"scheduled_at": conftest.aware_datetime(2000, 1, 1)}, None),
    ],
)
async def test_fetch_job(
    pg_job_manager, deferred_job_factory, job_kwargs, fetch_queues, worker_id
):
    # Now add the job we're testing
    job = await deferred_job_factory(**job_kwargs)

    expected_job = job.evolve(status="doing", worker_id=worker_id)
    assert (
        await pg_job_manager.fetch_job(queues=fetch_queues, worker_id=worker_id)
        == expected_job
    )


async def test_fetch_job_not_fetching_started_job(
    pg_job_manager, fetched_job_factory, worker_id
):
    # Add a first started job
    await fetched_job_factory()

    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None


async def test_fetch_job_not_fetching_locked_job(
    pg_job_manager, deferred_job_factory, fetched_job_factory, worker_id
):
    await fetched_job_factory(lock="lock_1")
    await deferred_job_factory(lock="lock_1")

    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None


async def test_fetch_job_respect_lock_aborting_job(
    pg_job_manager, deferred_job_factory, fetched_job_factory, worker_id
):
    job = await fetched_job_factory(lock="lock_1")
    await deferred_job_factory(lock="lock_1")

    await pg_job_manager.cancel_job_by_id_async(job.id, abort=True)
    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None


async def test_fetch_job_spacial_case_none_lock(
    pg_job_manager, deferred_job_factory, fetched_job_factory, worker_id
):
    await fetched_job_factory(lock=None)
    job = await deferred_job_factory(lock=None)

    assert (
        await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    ).id == job.id


async def test_fetch_job_ordered_lock_blocks_on_future_scheduled_job(
    pg_job_manager, deferred_job_factory, worker_id
):
    # Backward compatibility: an 'ordered' lock (the default) keeps guaranteeing that
    # jobs sharing it start in order, so a job that is not runnable yet holds the lock
    # for the ones behind it.
    await deferred_job_factory(
        lock="lock_1",
        priority=5,
        scheduled_at=conftest.aware_datetime(2050, 1, 1),
    )
    await deferred_job_factory(lock="lock_1", priority=0)

    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None


async def test_fetch_job_ordered_lock_keeps_creation_order(
    pg_job_manager, deferred_job_factory, worker_id
):
    # Backward compatibility: with equal priorities, 'ordered' locks hand out jobs in
    # creation order, one at a time.
    first = await deferred_job_factory(lock="lock_1")
    second = await deferred_job_factory(lock="lock_1")

    fetched = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    assert fetched.id == first.id
    # The second job is not handed out while the first one is running.
    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None

    await pg_job_manager.finish_job(
        job=fetched, status=jobs.Status.SUCCEEDED, delete_job=False
    )
    fetched = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    assert fetched.id == second.id


async def test_fetch_job_mutex_lock_ignores_future_scheduled_job(
    pg_job_manager, deferred_job_factory, worker_id
):
    # A 'mutex' lock only reserves the lock while a job runs, so a job scheduled far in
    # the future no longer starves the ready jobs sharing its lock.
    # See https://github.com/procrastinate-org/procrastinate/issues/1599
    await deferred_job_factory(
        lock="lock_1",
        lock_mode="mutex",
        priority=5,
        scheduled_at=conftest.aware_datetime(2050, 1, 1),
    )
    job = await deferred_job_factory(lock="lock_1", lock_mode="mutex", priority=0)

    fetched_job = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    assert fetched_job is not None
    assert fetched_job.id == job.id


async def test_fetch_job_mutex_lock_leaves_a_single_candidate_per_lock(
    pg_job_manager, deferred_job_factory, connection_params
):
    # Two ready jobs sharing a 'mutex' lock. While one worker holds the first in an
    # open transaction, a second worker must find no candidate at all. If it picked
    # the other job, both would end up 'doing' on the same lock and collide on the
    # procrastinate_jobs_lock_idx_v1 unique index.
    #
    # This uses its own connections rather than the psycopg_connector fixture because
    # reproducing the race needs two *overlapping* transactions, which the connector
    # pool gives no way to hold open.
    await deferred_job_factory(lock="lock_1", lock_mode="mutex")
    await deferred_job_factory(lock="lock_1", lock_mode="mutex")
    first_worker = await pg_job_manager.register_worker()
    second_worker = await pg_job_manager.register_worker()

    query = "SELECT id FROM procrastinate_fetch_job_v2(NULL, %s)"
    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    with psycopg.connect(conninfo) as first:
        first.autocommit = False
        assert first.execute(query, (first_worker,)).fetchone()[0] is not None

        # Still inside the first worker's open transaction.
        with psycopg.connect(conninfo) as second:
            # Fail fast rather than block on the unique index if the invariant breaks.
            second.execute("SET lock_timeout = '5s'")
            assert second.execute(query, (second_worker,)).fetchone()[0] is None


async def test_fetch_job_mutex_lock_job_becoming_due_between_fetches(
    pg_job_manager, deferred_job_factory, connection_params
):
    # Two workers fetching as a 'mutex' job becomes due disagree on whether it holds
    # its lock: the first, whose now() is just before, takes the ready job, the second
    # takes the newly due one, and the lock index refuses it once the first commits.
    # The second worker must then find no job rather than crash.
    ready = await deferred_job_factory(lock="lock_1", lock_mode="mutex")
    first_worker = await pg_job_manager.register_worker()
    second_worker = await pg_job_manager.register_worker()

    conninfo = psycopg.conninfo.make_conninfo(**connection_params)
    with (
        psycopg.connect(conninfo) as first,
        psycopg.connect(conninfo, autocommit=True) as other,
    ):
        # now() is frozen when the first worker's transaction starts.
        first.execute("SELECT now()")
        other.execute(
            "INSERT INTO procrastinate_jobs"
            " (queue_name, task_name, priority, lock, lock_mode, scheduled_at)"
            " VALUES ('default', 'foo', 1, 'lock_1', 'mutex', clock_timestamp())"
        )
        fetched = first.execute(
            "SELECT id FROM procrastinate_fetch_job_v2(NULL, %s)", (first_worker,)
        ).fetchone()
        assert fetched == (ready.id,)

        second_fetch = asyncio.create_task(
            pg_job_manager.fetch_job(queues=None, worker_id=second_worker)
        )

        async def second_fetch_blocked_on_lock_index():
            query = (
                "SELECT count(*) FROM pg_stat_activity"
                " WHERE datname = current_database() AND wait_event_type = 'Lock'"
            )
            while not other.execute(query).fetchone()[0]:
                await asyncio.sleep(0.01)

        await asyncio.wait_for(second_fetch_blocked_on_lock_index(), timeout=5)
        first.commit()

    assert await asyncio.wait_for(second_fetch, timeout=5) is None


async def test_fetch_job_mutex_lock_still_excludes_running_job(
    pg_job_manager, deferred_job_factory, fetched_job_factory, worker_id
):
    # A 'mutex' lock drops the ordering guarantee, but not mutual exclusion.
    await fetched_job_factory(lock="lock_1", lock_mode="mutex")
    await deferred_job_factory(lock="lock_1", lock_mode="mutex")

    assert await pg_job_manager.fetch_job(queues=None, worker_id=worker_id) is None


@pytest.mark.parametrize(
    "job_kwargs, fetch_queues",
    [
        # We won't see this one because of the queue
        ({"queue": "queue_b"}, ["queue_a"]),
        # We won't see this one because of the scheduled date
        ({"scheduled_at": conftest.aware_datetime(2100, 1, 1)}, None),
    ],
)
async def test_fetch_job_no_result(
    pg_job_manager, deferred_job_factory, job_kwargs, fetch_queues, worker_id
):
    await deferred_job_factory(**job_kwargs)

    assert (
        await pg_job_manager.fetch_job(queues=fetch_queues, worker_id=worker_id) is None
    )


@pytest.mark.parametrize(
    "filter_args",
    [
        {"nb_seconds": 1800},
        {"nb_seconds": 1800, "queue": "queue_a"},
        {"nb_seconds": 1800, "task_name": "task_1"},
    ],
)
async def test_get_stalled_jobs_by_started__yes(
    pg_job_manager, fetched_job_factory, psycopg_connector, filter_args
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake its started event timestamp
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '35 minutes'"
        f"WHERE job_id={job.id}"
    )

    with pytest.warns(DeprecationWarning, match=".*nb_seconds.*"):
        result = await pg_job_manager.get_stalled_jobs(**filter_args)
    assert result == [job]


@pytest.mark.parametrize(
    "filter_args",
    [
        {"nb_seconds": 3600},
        {"nb_seconds": 1800, "queue": "queue_b"},
        {"nb_seconds": 1800, "task_name": "task_2"},
    ],
)
async def test_get_stalled_jobs_by_started__no(
    pg_job_manager, fetched_job_factory, psycopg_connector, filter_args
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake its started event timestamp
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '35 minutes'"
        f"WHERE job_id={job.id}"
    )

    with pytest.warns(DeprecationWarning, match=".*nb_seconds.*"):
        result = await pg_job_manager.get_stalled_jobs(**filter_args)
    assert result == []


async def test_get_stalled_jobs_by_started__retries__no(
    pg_job_manager, fetched_job_factory, psycopg_connector
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake previous tries
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=now() - INTERVAL '1 hour'"
        f"WHERE job_id={job.id} AND type='deferred'"
    )
    await psycopg_connector.execute_query_async(
        f"INSERT INTO procrastinate_events (job_id, type, at) VALUES"
        f"({job.id}, 'started', now() - INTERVAL '1 hour')"
    )
    await psycopg_connector.execute_query_async(
        f"INSERT INTO procrastinate_events (job_id, type, at) VALUES"
        f"({job.id}, 'deferred_for_retry', now() - INTERVAL '59 minutes')"
    )
    events = await psycopg_connector.execute_query_all_async(
        f"SELECT at, type FROM procrastinate_events "
        f"WHERE job_id={job.id} ORDER BY at ASC"
    )

    # Sanity checks: We're in the situation where 1h ago, the job has been deferred,
    # started, it failed so it was retried, and it just started again now.
    assert [e["type"] for e in events] == [
        "deferred",
        "started",
        "deferred_for_retry",
        "started",
    ]

    # It should not be considered stalled
    with pytest.warns(DeprecationWarning, match=".*nb_seconds.*"):
        result = await pg_job_manager.get_stalled_jobs(nb_seconds=1800)
    assert result == []


async def test_get_stalled_jobs_by_started__retries__yes(
    pg_job_manager, fetched_job_factory, psycopg_connector
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake previous tries
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=now() - INTERVAL '1 hour'"
        f"WHERE job_id={job.id} AND type='deferred'"
    )
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=now() - INTERVAL '40 minutes'"
        f"WHERE job_id={job.id} AND type='started'"
    )
    await psycopg_connector.execute_query_async(
        f"INSERT INTO procrastinate_events (job_id, type, at) VALUES"
        f"({job.id}, 'started', now() - INTERVAL '1 hour')"
    )
    await psycopg_connector.execute_query_async(
        f"INSERT INTO procrastinate_events (job_id, type, at) VALUES"
        f"({job.id}, 'deferred_for_retry', now() - INTERVAL '59 minutes')"
    )
    events = await psycopg_connector.execute_query_all_async(
        f"SELECT at, type FROM procrastinate_events "
        f"WHERE job_id={job.id} ORDER BY at ASC"
    )

    # Sanity checks: We're in the situation where 1h ago, the job has been deferred,
    # started, it failed so it was retried, and it started again 40 minutes ago.
    assert [e["type"] for e in events] == [
        "deferred",
        "started",
        "deferred_for_retry",
        "started",
    ]

    # It should not be considered stalled
    with pytest.warns(DeprecationWarning, match=".*nb_seconds.*"):
        result = await pg_job_manager.get_stalled_jobs(nb_seconds=1800)
    assert result == [job]


@pytest.mark.parametrize(
    "filter_args",
    [
        {"queue": "queue_a"},
        {"task_name": "task_1"},
    ],
)
async def test_get_stalled_jobs_by_heartbeat__yes(
    pg_job_manager, fetched_job_factory, psycopg_connector, filter_args
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake the worker heartbeat
    await psycopg_connector.execute_query_async(
        "UPDATE procrastinate_workers SET last_heartbeat=last_heartbeat - INTERVAL '35 minutes' "
        f"WHERE id='{job.worker_id}'"
    )

    result = await pg_job_manager.get_stalled_jobs(**filter_args)
    assert result == [job]


@pytest.mark.parametrize(
    "filter_args",
    [
        {"queue": "queue_b"},
        {"task_name": "task_2"},
    ],
)
async def test_get_stalled_jobs_by_heartbeat__no(
    pg_job_manager, fetched_job_factory, psycopg_connector, filter_args
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake the worker heartbeat
    await psycopg_connector.execute_query_async(
        "UPDATE procrastinate_workers SET last_heartbeat=last_heartbeat - INTERVAL '35 minutes' "
        f"WHERE id='{job.worker_id}'"
    )

    result = await pg_job_manager.get_stalled_jobs(**filter_args)
    assert result == []


async def test_get_stalled_jobs_by_heartbeat__pruned_worker(
    pg_job_manager, fetched_job_factory, psycopg_connector
):
    job = await fetched_job_factory(queue="queue_a", task_name="task_1")

    # We fake a stalled and pruned worker
    await psycopg_connector.execute_query_async(
        f"DELETE FROM procrastinate_workers WHERE id='{job.worker_id}'"
    )

    result = await pg_job_manager.get_stalled_jobs()
    assert result == [job]


async def test_register_and_unregister_worker(pg_job_manager, psycopg_connector):
    before = await psycopg_connector.execute_query_one_async(
        "SELECT clock_timestamp() AS now"
    )
    worker_id = await pg_job_manager.register_worker()
    assert worker_id is not None
    after = await psycopg_connector.execute_query_one_async(
        "SELECT clock_timestamp() AS now"
    )

    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )

    assert len(rows) == 1
    assert rows[0]["id"] == worker_id
    assert before["now"] <= rows[0]["last_heartbeat"] <= after["now"]

    await pg_job_manager.unregister_worker(worker_id=worker_id)

    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )
    assert len(rows) == 0


async def test_update_heartbeat(pg_job_manager, psycopg_connector, worker_id):
    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )
    first_heartbeat = rows[0]["last_heartbeat"]

    await pg_job_manager.update_heartbeat(worker_id=worker_id)

    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )
    # The heartbeat is stamped by the database, so the upper bound has to come from
    # the database too: when Postgres runs in a container, its clock can sit a few
    # milliseconds ahead of the host's, which is enough to make a comparison against
    # the local clock fail.
    now = await psycopg_connector.execute_query_one_async(
        "SELECT clock_timestamp() AS now"
    )

    assert len(rows) == 1
    assert rows[0]["id"] == worker_id
    assert first_heartbeat < rows[0]["last_heartbeat"] < now["now"]


async def test_prune_stalled_workers(pg_job_manager, psycopg_connector, worker_id):
    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )
    assert len(rows) == 1

    pruned_workers = await pg_job_manager.prune_stalled_workers(
        seconds_since_heartbeat=1800
    )
    assert pruned_workers == []

    # We fake the heartbeat to be 35 minutes old
    await psycopg_connector.execute_query_async(
        "UPDATE procrastinate_workers "
        "SET last_heartbeat=last_heartbeat - INTERVAL '35 minutes' "
        f"WHERE id='{worker_id}'"
    )

    pruned_workers = await pg_job_manager.prune_stalled_workers(
        seconds_since_heartbeat=1800
    )
    assert pruned_workers == [worker_id]

    rows = await psycopg_connector.execute_query_all_async(
        f"SELECT * FROM procrastinate_workers WHERE id={worker_id}"
    )
    assert len(rows) == 0


async def test_delete_old_jobs_job_todo(
    get_all,
    pg_job_manager,
    psycopg_connector,
    deferred_job_factory,
):
    job = await deferred_job_factory(queue="queue_a")

    # We fake its started event timestamp
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '2 hours'"
        f"WHERE job_id={job.id}"
    )

    await pg_job_manager.delete_old_jobs(nb_hours=0)
    assert len(await get_all("procrastinate_jobs", "id")) == 1


async def test_delete_old_jobs_job_doing(
    get_all,
    pg_job_manager,
    psycopg_connector,
    fetched_job_factory,
):
    job = await fetched_job_factory(queue="queue_a")

    # We fake its started event timestamp
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '2 hours'"
        f"WHERE job_id={job.id}"
    )

    await pg_job_manager.delete_old_jobs(nb_hours=0)
    assert len(await get_all("procrastinate_jobs", "id")) == 1


@pytest.mark.parametrize(
    "status, nb_hours, queue, include_failed, expected_job_count",
    [
        # nb_hours
        (jobs.Status.SUCCEEDED, 1, None, False, 0),
        (jobs.Status.SUCCEEDED, 3, None, False, 1),
        # queue
        (jobs.Status.SUCCEEDED, 1, "queue_a", False, 0),
        (jobs.Status.SUCCEEDED, 3, "queue_a", False, 1),
        (jobs.Status.SUCCEEDED, 1, "queue_b", False, 1),
        # include_failed
        (jobs.Status.FAILED, 1, None, False, 1),
        (jobs.Status.FAILED, 1, None, True, 0),
    ],
)
async def test_delete_old_jobs_parameters(
    get_all,
    pg_job_manager,
    psycopg_connector,
    status,
    nb_hours,
    queue,
    include_failed,
    expected_job_count,
    fetched_job_factory,
):
    job = await fetched_job_factory(queue="queue_a")

    # We finish the job
    await pg_job_manager.finish_job(job, status=status, delete_job=False)

    # We fake its started event timestamp
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '2 hours'"
        f"WHERE job_id={job.id}"
    )

    await pg_job_manager.delete_old_jobs(
        nb_hours=nb_hours, queue=queue, include_failed=include_failed
    )
    jobs_count = len(await get_all("procrastinate_jobs", "id"))
    assert jobs_count == expected_job_count


async def set_event_ages(psycopg_connector, job_id, **minutes_ago_by_type):
    # Rewrites the ``at`` of each event of the given type, so that it is
    # ``minutes_ago`` minutes in the past (``None`` means a NULL ``at``).
    for event_type, minutes_ago in minutes_ago_by_type.items():
        at = (
            "NULL"
            if minutes_ago is None
            else f"NOW() - INTERVAL '{minutes_ago} minutes'"
        )
        await psycopg_connector.execute_query_async(
            f"UPDATE procrastinate_events SET at={at} "
            f"WHERE job_id={job_id} AND type='{event_type}'"
        )


@pytest.mark.parametrize(
    "deferred, started, succeeded, expected_job_count",
    [
        # All events are older than nb_hours
        (120, 120, 120, 0),
        # The latest event is just older / just newer than nb_hours
        (120, 120, 61, 0),
        (120, 120, 59, 1),
        # The latest event is not the final one: it is still the one
        # that counts
        (120, 30, 120, 1),
        (30, 120, 120, 1),
    ],
)
async def test_delete_old_jobs_latest_event(
    get_all,
    pg_job_manager,
    psycopg_connector,
    fetched_job_factory,
    deferred,
    started,
    succeeded,
    expected_job_count,
):
    job = await fetched_job_factory(queue="queue_a")
    await pg_job_manager.finish_job(job, status=jobs.Status.SUCCEEDED, delete_job=False)
    await set_event_ages(
        psycopg_connector,
        job.id,
        deferred=deferred,
        started=started,
        succeeded=succeeded,
    )

    await pg_job_manager.delete_old_jobs(nb_hours=1)
    assert len(await get_all("procrastinate_jobs", "id")) == expected_job_count


async def test_delete_old_jobs_event_without_timestamp(
    get_all, pg_job_manager, psycopg_connector, fetched_job_factory
):
    job = await fetched_job_factory(queue="queue_a")
    await pg_job_manager.finish_job(job, status=jobs.Status.SUCCEEDED, delete_job=False)
    await set_event_ages(
        psycopg_connector, job.id, deferred=120, started=None, succeeded=120
    )

    await pg_job_manager.delete_old_jobs(nb_hours=1)
    assert len(await get_all("procrastinate_jobs", "id")) == 0


async def test_delete_old_jobs_job_without_events(
    get_all, pg_job_manager, psycopg_connector, fetched_job_factory
):
    job = await fetched_job_factory(queue="queue_a")
    await pg_job_manager.finish_job(job, status=jobs.Status.SUCCEEDED, delete_job=False)
    await psycopg_connector.execute_query_async(
        f"DELETE FROM procrastinate_events WHERE job_id={job.id}"
    )

    await pg_job_manager.delete_old_jobs(nb_hours=0)
    assert len(await get_all("procrastinate_jobs", "id")) == 1


@pytest.mark.parametrize(
    "status, include, expected_job_count",
    [
        (jobs.Status.CANCELLED, {}, 1),
        (jobs.Status.CANCELLED, {"include_cancelled": True}, 0),
        (jobs.Status.ABORTED, {}, 1),
        (jobs.Status.ABORTED, {"include_aborted": True}, 0),
        (jobs.Status.ABORTED, {"include_failed": True, "include_cancelled": True}, 1),
    ],
)
async def test_delete_old_jobs_cancelled_aborted(
    get_all,
    pg_job_manager,
    psycopg_connector,
    deferred_job_factory,
    fetched_job_factory,
    status,
    include,
    expected_job_count,
):
    if status == jobs.Status.CANCELLED:
        job = await deferred_job_factory(queue="queue_a")
        await pg_job_manager.cancel_job_by_id_async(job.id)
    else:
        job = await fetched_job_factory(queue="queue_a")
        await pg_job_manager.finish_job(
            job, status=jobs.Status.ABORTED, delete_job=False
        )
    await psycopg_connector.execute_query_async(
        f"UPDATE procrastinate_events SET at=at - INTERVAL '2 hours' "
        f"WHERE job_id={job.id}"
    )

    await pg_job_manager.delete_old_jobs(nb_hours=1, **include)
    assert len(await get_all("procrastinate_jobs", "id")) == expected_job_count


async def test_delete_old_jobs_mixed_jobs(
    get_all, pg_job_manager, psycopg_connector, fetched_job_factory
):
    # Several jobs in one call: only the old, succeeded jobs of the requested
    # queue are deleted.
    old_a = await fetched_job_factory(queue="queue_a")
    old_b = await fetched_job_factory(queue="queue_b")
    recent_a = await fetched_job_factory(queue="queue_a")
    failed_a = await fetched_job_factory(queue="queue_a")
    doing_a = await fetched_job_factory(queue="queue_a")
    for job in (old_a, old_b, recent_a):
        await pg_job_manager.finish_job(
            job, status=jobs.Status.SUCCEEDED, delete_job=False
        )
    await pg_job_manager.finish_job(
        failed_a, status=jobs.Status.FAILED, delete_job=False
    )
    for job in (old_a, old_b, failed_a, doing_a):
        await psycopg_connector.execute_query_async(
            f"UPDATE procrastinate_events SET at=at - INTERVAL '2 hours' "
            f"WHERE job_id={job.id}"
        )

    await pg_job_manager.delete_old_jobs(nb_hours=1, queue="queue_a")
    remaining = {row["id"] for row in await get_all("procrastinate_jobs", "id")}
    assert remaining == {old_b.id, recent_a.id, failed_a.id, doing_a.id}


async def test_finish_job(get_all, pg_job_manager, fetched_job_factory):
    job = await fetched_job_factory(queue="queue_a")

    expected = [{"status": "doing", "attempts": 0}]
    assert await get_all("procrastinate_jobs", "status", "attempts") == expected

    await pg_job_manager.finish_job(
        job=job, status=jobs.Status.SUCCEEDED, delete_job=False
    )

    expected = [{"status": "succeeded", "attempts": 1}]
    assert await get_all("procrastinate_jobs", "status", "attempts") == expected


@pytest.mark.parametrize("delete_job", [False, True])
async def test_finish_job_wrong_initial_status(
    pg_job_manager, fetched_job_factory, delete_job
):
    job = await fetched_job_factory(queue="queue_a")

    # first finish_job to set the job as "failed"
    await pg_job_manager.finish_job(
        job=job, status=jobs.Status.FAILED, delete_job=False
    )

    with pytest.raises(exceptions.ConnectorException) as excinfo:
        await pg_job_manager.finish_job(
            job=job, status=jobs.Status.FAILED, delete_job=delete_job
        )
    assert 'Job was not found or not in "doing" or "todo" status' in str(
        excinfo.value.__cause__
    )


@pytest.mark.parametrize("delete_job", [False, True])
async def test_finish_job_wrong_end_status(
    pg_job_manager, fetched_job_factory, delete_job
):
    job = await fetched_job_factory(queue="queue_a")

    with pytest.raises(exceptions.ConnectorException) as excinfo:
        await pg_job_manager.finish_job(
            job=job, status=jobs.Status.TODO, delete_job=delete_job
        )
    assert 'End status should be either "succeeded", "failed" or "aborted"' in str(
        excinfo.value.__cause__
    )


async def test_defer_periodic_job_after_its_job_is_deleted(
    get_all, pg_job_manager, job_factory, worker_id
):
    task_name = "periodic_task"

    async def defer(timestamp):
        job = job_factory(
            id=None, task_name=task_name, task_kwargs={"timestamp": timestamp}
        )
        return await pg_job_manager.defer_periodic_job(
            job=job, periodic_id="", defer_timestamp=timestamp
        )

    job_id = await defer(1000)
    assert job_id is not None

    job = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    assert job.id == job_id
    await pg_job_manager.finish_job(
        job=job, status=jobs.Status.SUCCEEDED, delete_job=True
    )

    expected = [{"defer_timestamp": 1000, "job_id": None}]
    assert (
        await get_all("procrastinate_periodic_defers", "defer_timestamp", "job_id")
        == expected
    )

    assert await defer(1000) is None

    assert await defer(1001) is not None
    expected = [{"defer_timestamp": 1001}]
    assert await get_all("procrastinate_periodic_defers", "defer_timestamp") == expected


async def test_retry_job(pg_job_manager, fetched_job_factory, worker_id):
    job1 = await fetched_job_factory(queue="queue_a")

    status = await pg_job_manager.retry_job(
        job=job1, retry_at=datetime.datetime.now(datetime.UTC)
    )

    assert status == jobs.Status.TODO
    job2 = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)

    assert job2.id == job1.id
    assert job2.attempts == job1.attempts + 1
    assert job2.priority == job1.priority == 0


async def test_retry_job_abort_requested(pg_job_manager, fetched_job_factory):
    job = await fetched_job_factory()
    assert job.id
    await pg_job_manager.cancel_job_by_id_async(job.id, abort=True)

    status = await pg_job_manager.retry_job(
        job=job, retry_at=datetime.datetime.now(datetime.UTC)
    )

    assert status == jobs.Status.FAILED
    assert await pg_job_manager.get_job_status_async(job.id) == jobs.Status.FAILED


async def test_retry_job_with_additional_params(
    pg_job_manager, fetched_job_factory, worker_id
):
    job1 = await fetched_job_factory(queue="queue_a")

    await pg_job_manager.retry_job(
        job=job1,
        retry_at=datetime.datetime.now(datetime.UTC),
        priority=5,
        queue="queue_b",
        lock="some_lock",
    )

    job2 = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)

    assert job2.id == job1.id
    assert job2.attempts == 1
    assert job2.priority == 5
    assert job2.queue == "queue_b"
    assert job2.lock == "some_lock"


async def test_retry_job_with_queueing_lock_and_no_todo_sibling(
    pg_job_manager, fetched_job_factory, worker_id
):
    job1 = await fetched_job_factory(queueing_lock="queueing_lock")

    await pg_job_manager.retry_job(
        job=job1, retry_at=datetime.datetime.now(datetime.UTC)
    )

    job2 = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)

    assert job2.id == job1.id
    assert job2.attempts == 1


async def test_retry_job_with_queueing_lock_and_todo_sibling(
    pg_job_manager, fetched_job_factory, deferred_job_factory, worker_id, get_all
):
    # job1 cannot go back to "todo": another job with the same queueing lock is
    # already there, and will do the same work. job1 is closed as failed so that
    # it releases its lock instead of staying in "doing" forever.
    job1 = await fetched_job_factory(lock="lock", queueing_lock="queueing_lock")
    job2 = await deferred_job_factory(lock="lock", queueing_lock="queueing_lock")

    status = await pg_job_manager.retry_job(
        job=job1, retry_at=datetime.datetime.now(datetime.UTC)
    )

    assert status == jobs.Status.FAILED
    rows = await get_all("procrastinate_jobs", "id", "status", "attempts")
    assert sorted(rows, key=lambda row: row["id"]) == [
        {"id": job1.id, "status": "failed", "attempts": 1},
        {"id": job2.id, "status": "todo", "attempts": 0},
    ]
    events = await get_all("procrastinate_events", "job_id", "type")
    assert {"job_id": job1.id, "type": "failed"} in events
    assert {"job_id": job1.id, "type": "deferred_for_retry"} not in events

    fetched_job = await pg_job_manager.fetch_job(queues=None, worker_id=worker_id)
    assert fetched_job.id == job2.id


async def test_retry_failed_job_with_queueing_lock_and_todo_sibling(
    pg_job_manager, fetched_job_factory, deferred_job_factory
):
    # A failed job holds no lock, so there is nothing to release: retrying it
    # while a sibling is waiting still raises.
    job1 = await fetched_job_factory(queueing_lock="queueing_lock")
    await pg_job_manager.finish_job(
        job=job1, status=jobs.Status.FAILED, delete_job=False
    )
    await deferred_job_factory(queueing_lock="queueing_lock")

    with pytest.raises(exceptions.UniqueViolation):
        await pg_job_manager.retry_job(
            job=job1, retry_at=datetime.datetime.now(datetime.UTC)
        )


async def test_enum_synced(psycopg_connector):
    # If this test breaks, it means you've changed either the task_status PG enum
    # or the python procrastinate.jobs.Status Enum without updating the other.
    pg_enum_rows = await psycopg_connector.execute_query_all_async(
        """SELECT e.enumlabel FROM pg_enum e
               JOIN pg_type t ON e.enumtypid = t.oid WHERE t.typname = %(type_name)s""",
        type_name="procrastinate_job_status",
    )

    pg_values = {row["enumlabel"] for row in pg_enum_rows}
    python_values = {status.value for status in jobs.Status.__members__.values()}
    assert pg_values == python_values


async def test_defer_job(pg_job_manager, get_all, job_factory):
    queue = "marsupilami"
    job = job_factory(
        id=0,
        queue=queue,
        task_name="bob",
        lock="sher",
        queueing_lock="houba",
        task_kwargs={"a": 1, "b": 2},
    )
    new_job = await pg_job_manager.defer_job_async(job=job)

    result = await get_all(
        "procrastinate_jobs",
        "id",
        "args",
        "status",
        "lock",
        "queueing_lock",
        "task_name",
    )
    assert result == [
        {
            "id": new_job.id,
            "args": {"a": 1, "b": 2},
            "status": "todo",
            "lock": "sher",
            "queueing_lock": "houba",
            "task_name": "bob",
        }
    ]


async def test_batch_defer_jobs(pg_job_manager, get_all, job_factory):
    queue = "marsupilami"
    new_jobs = await pg_job_manager.batch_defer_jobs_async(
        jobs=[
            job_factory(
                id=0,
                queue=queue,
                task_name="bob",
                lock="sher",
                queueing_lock="houba1",
                task_kwargs={"a": 1, "b": 2},
            ),
            job_factory(
                id=0,
                queue=queue,
                task_name="bob",
                lock="sher",
                queueing_lock="houba2",
                task_kwargs={"a": 3, "b": 4},
            ),
        ]
    )

    result = await get_all(
        "procrastinate_jobs",
        "id",
        "args",
        "status",
        "lock",
        "queueing_lock",
        "task_name",
    )
    assert result == [
        {
            "id": new_jobs[0].id,
            "args": {"a": 1, "b": 2},
            "status": "todo",
            "lock": "sher",
            "queueing_lock": "houba1",
            "task_name": "bob",
        },
        {
            "id": new_jobs[1].id,
            "args": {"a": 3, "b": 4},
            "status": "todo",
            "lock": "sher",
            "queueing_lock": "houba2",
            "task_name": "bob",
        },
    ]


async def test_defer_job_violate_queueing_lock(pg_job_manager, job_factory):
    await pg_job_manager.defer_job_async(
        job_factory(
            id=1,
            queue="queue_a",
            task_name="task_1",
            lock="lock_1",
            queueing_lock="same_queueing_lock",
            task_kwargs={"a": "b"},
        )
    )
    with pytest.raises(exceptions.AlreadyEnqueued) as excinfo:
        await pg_job_manager.defer_job_async(
            job_factory(
                id=2,
                queue="queue_a",
                task_name="task_2",
                lock="lock_2",
                queueing_lock="same_queueing_lock",
                task_kwargs={"c": "d"},
            )
        )
    cause = excinfo.value.__cause__
    assert isinstance(cause, exceptions.UniqueViolation)

    assert cause.constraint_name == "procrastinate_jobs_queueing_lock_idx_v1"

    assert cause.queueing_lock == "same_queueing_lock"
    assert "queueing lock same_queueing_lock" in str(excinfo.value)


async def test_batch_defer_jobs_violate_queueing_lock(
    pg_job_manager, get_all, job_factory
):
    with pytest.raises(exceptions.AlreadyEnqueued) as excinfo:
        await pg_job_manager.batch_defer_jobs_async(
            [
                job_factory(
                    id=1,
                    queue="queue_a",
                    task_name="task_1",
                    lock="lock_1",
                    queueing_lock="same_queueing_lock",
                    task_kwargs={"a": "b"},
                ),
                job_factory(
                    id=2,
                    queue="queue_a",
                    task_name="task_2",
                    lock="lock_2",
                    queueing_lock="same_queueing_lock",
                    task_kwargs={"c": "d"},
                ),
            ]
        )
    cause = excinfo.value.__cause__
    assert isinstance(cause, exceptions.UniqueViolation)
    assert cause.queueing_lock == "same_queueing_lock"
    assert "(queueing_lock)=(same_queueing_lock)" in str(excinfo.value)

    assert cause.constraint_name == "procrastinate_jobs_queueing_lock_idx_v1"

    assert await get_all("procrastinate_jobs", "id") == []


async def test_check_connection(pg_job_manager):
    assert await pg_job_manager.check_connection_async() is True


def test_check_connection_sync(pg_job_manager):
    assert pg_job_manager.check_connection() is True


@pytest.fixture
async def fixture_jobs(pg_job_manager, job_factory, worker_id):
    j1 = job_factory(
        queue="q1",
        lock="lock1",
        queueing_lock="queueing_lock1",
        task_name="task_foo",
        task_kwargs={"key": "a"},
    )
    j1 = await pg_job_manager.defer_job_async(job=j1)

    j2 = job_factory(
        queue="q1",
        lock="lock2",
        queueing_lock="queueing_lock2",
        task_name="task_bar",
        task_kwargs={"key": "b"},
    )
    j2 = await pg_job_manager.defer_job_async(job=j2)
    await pg_job_manager.finish_job(job=j2, status=jobs.Status.FAILED, delete_job=False)

    j3 = job_factory(
        queue="q2",
        lock="lock3",
        queueing_lock="queueing_lock3",
        task_name="task_foo",
        task_kwargs={"key": "c"},
    )
    j3 = await pg_job_manager.defer_job_async(job=j3)
    await pg_job_manager.finish_job(
        job=j3, status=jobs.Status.SUCCEEDED, delete_job=False
    )

    j4 = job_factory(
        queue="q3",
        lock="lock4",
        queueing_lock="queueing_lock4",
        task_name="task_bar",
        task_kwargs={"key": "d"},
    )
    j4 = await pg_job_manager.defer_job_async(job=j4)
    await pg_job_manager.fetch_job(queues=["q3"], worker_id=worker_id)

    return [j1, j2, j3, j4]


async def test_list_jobs_dict(fixture_jobs, pg_job_manager):
    j1, *_ = fixture_jobs
    assert (await pg_job_manager.list_jobs_async())[0] == j1


@pytest.mark.parametrize(
    "kwargs, expected",
    [
        ({}, [1, 2, 3, 4]),
        ({"id": 1}, [1]),
        ({"id": [1, 3]}, [1, 3]),
        ({"id": [3, 2, 999], "status": "failed"}, [2]),
        ({"id": []}, []),
        ({"lock": "lock3"}, [3]),
        ({"queue": "q1", "task": "task_foo"}, [1]),
        ({"status": "failed"}, [2]),
        ({"queueing_lock": "queueing_lock2"}, [2]),
    ],
)
async def test_list_jobs(fixture_jobs, kwargs, expected, pg_job_manager):
    assert [
        job.id for job in await pg_job_manager.list_jobs_async(**kwargs)
    ] == expected


async def test_list_queues_dict(fixture_jobs, pg_job_manager):
    assert (await pg_job_manager.list_queues_async())[0] == {
        "name": "q1",
        "jobs_count": 2,
        "todo": 1,
        "doing": 0,
        "succeeded": 0,
        "failed": 1,
        "cancelled": 0,
        "aborted": 0,
    }


@pytest.mark.parametrize(
    "kwargs, expected",
    [
        ({}, ["q1", "q2", "q3"]),
        ({"queue": "q2"}, ["q2"]),
        ({"task": "task_foo"}, ["q1", "q2"]),
        ({"status": "todo"}, ["q1"]),
        ({"lock": "lock2"}, ["q1"]),
    ],
)
async def test_list_queues(fixture_jobs, kwargs, expected, pg_job_manager):
    assert [
        e["name"] for e in await pg_job_manager.list_queues_async(**kwargs)
    ] == expected


async def test_list_tasks_dict(fixture_jobs, pg_job_manager):
    assert (await pg_job_manager.list_tasks_async())[0] == {
        "name": "task_bar",
        "jobs_count": 2,
        "todo": 0,
        "doing": 1,
        "succeeded": 0,
        "failed": 1,
        "cancelled": 0,
        "aborted": 0,
    }


async def test_list_locks_dict(fixture_jobs, pg_job_manager):
    assert {e["name"] for e in await pg_job_manager.list_locks_async()} == {
        "lock1",
        "lock2",
        "lock3",
        "lock4",
    }


@pytest.mark.parametrize(
    "kwargs, expected",
    [
        ({}, ["task_bar", "task_foo"]),
        ({"queue": "q2"}, ["task_foo"]),
        ({"task": "task_foo"}, ["task_foo"]),
        ({"status": "todo"}, ["task_foo"]),
        ({"lock": "lock2"}, ["task_bar"]),
    ],
)
async def test_list_tasks(fixture_jobs, pg_job_manager, kwargs, expected):
    assert [
        e["name"] for e in await pg_job_manager.list_tasks_async(**kwargs)
    ] == expected


async def test_fetch_job_many_null_lock_jobs_after_idle_polling(connection_params):
    # A worker that polls an empty queue makes Postgres cache a plan for
    # procrastinate_fetch_job_v2 that was built for a tiny table. If the lock
    # check is not skipped for NULL locks, that plan compares every job with every
    # other job once a large backlog of jobs without a lock shows up: fetching one
    # job took ~1.3s for 5000 jobs, against a few milliseconds with the fix.
    backlog = 5000
    with psycopg.connect(**connection_params, autocommit=True) as worker_conn:
        worker_conn.execute("ANALYZE procrastinate_jobs")
        for _ in range(10):
            worker_conn.execute(
                "SELECT procrastinate_fetch_job_v2(%s::varchar[], NULL)",
                (["default"],),
            )

        worker_conn.execute(
            """
            INSERT INTO procrastinate_jobs (queue_name, task_name, args, status)
            SELECT 'default', 'noop', '{}', 'todo' FROM generate_series(1, %s)
            """,
            (backlog,),
        )

        start = time.perf_counter()
        job = worker_conn.execute(
            "SELECT id FROM procrastinate_fetch_job_v2(%s::varchar[], NULL)",
            (["default"],),
        ).fetchone()
        elapsed = time.perf_counter() - start

    assert job is not None
    # Generous bound: ~100 times slower than the fixed query, ~4 times faster than the
    # quadratic one.
    assert elapsed < 0.3


def test_fetch_job_lock_check_uses_index_on_lock(connection_params):
    # The lock check of procrastinate_fetch_job_v2 looks up the other todo/doing jobs
    # with the same lock. Without an index that can be searched by "lock", each
    # candidate reads a whole index and fetching slows down with the backlog. Rather
    # than timing the fetch, check that the fetch scans the index on "lock".
    index = "procrastinate_jobs_todo_doing_lock_idx_v1"
    with psycopg.connect(**connection_params, autocommit=True) as conn:
        conn.execute(
            """
            INSERT INTO procrastinate_jobs (queue_name, task_name, args, lock)
            SELECT 'default', 'noop', '{}', 'lock-' || g FROM generate_series(1, 20000) g
            """
        )
        conn.execute("ANALYZE procrastinate_jobs")

        job = conn.execute(
            "SELECT id FROM procrastinate_fetch_job_v2(%s::varchar[], NULL)",
            (["default"],),
        ).fetchone()
        # Index usage is reported to the statistics system lazily.
        conn.execute("SELECT pg_stat_force_next_flush()")
        conn.execute("SELECT 1")
        scans = conn.execute(
            "SELECT idx_scan FROM pg_stat_user_indexes WHERE indexrelname = %s",
            (index,),
        ).fetchone()

    assert job is not None
    assert scans is not None, f"index {index} does not exist"
    assert scans[0] > 0


def test_deleting_worker_does_not_scan_or_update_jobs(connection_params):
    # Deleting a worker (via unregister or pruning) must not trigger an FK
    # cascade scan or update across historical rows in procrastinate_jobs.
    with psycopg.connect(**connection_params, autocommit=True) as conn:
        w1 = conn.execute(
            "SELECT worker_id FROM procrastinate_register_worker_v1()"
        ).fetchone()[0]
        w2 = conn.execute(
            "SELECT worker_id FROM procrastinate_register_worker_v1()"
        ).fetchone()[0]
        conn.execute(
            """
            INSERT INTO procrastinate_jobs (queue_name, task_name, args, status, worker_id)
            SELECT 'default', 'noop', '{}', 'succeeded', w
            FROM unnest(%s::bigint[]) AS w
            CROSS JOIN generate_series(1, 100)
            """,
            ([w1, w2],),
        )
        conn.execute(
            "UPDATE procrastinate_workers SET last_heartbeat = NOW() - INTERVAL '1 hour' WHERE id = %s",
            (w2,),
        )
        conn.execute("ANALYZE procrastinate_jobs")
        conn.execute("SELECT pg_stat_force_next_flush()")
        conn.execute("SELECT 1")
        before = conn.execute(
            "SELECT seq_scan, idx_scan, n_tup_upd FROM pg_stat_user_tables WHERE relid = 'procrastinate_jobs'::regclass"
        ).fetchone()
        assert before is not None

        conn.execute("SELECT procrastinate_unregister_worker_v1(%s)", (w1,))
        pruned = conn.execute(
            "SELECT worker_id FROM procrastinate_prune_stalled_workers_v1(30)"
        ).fetchall()
        assert pruned == [(w2,)]

        conn.execute("SELECT pg_stat_force_next_flush()")
        conn.execute("SELECT 1")
        after = conn.execute(
            "SELECT seq_scan, idx_scan, n_tup_upd FROM pg_stat_user_tables WHERE relid = 'procrastinate_jobs'::regclass"
        ).fetchone()
        assert after is not None

        remaining_workers = conn.execute(
            "SELECT COUNT(*) FROM procrastinate_workers WHERE id = ANY(%s)",
            ([w1, w2],),
        ).fetchone()
        remaining_with_worker = conn.execute(
            "SELECT COUNT(*) FROM procrastinate_jobs WHERE worker_id = ANY(%s)",
            ([w1, w2],),
        ).fetchone()

    assert after[0] - before[0] == 0
    assert after[1] - before[1] == 0
    assert after[2] - before[2] == 0
    assert remaining_workers == (0,)
    assert remaining_with_worker == (200,)


async def test_get_stalled_jobs_before_and_after_dropping_worker_fk(
    pg_job_manager, psycopg_connector, job_factory
):
    # Simulates a rolling upgrade: new select_stalled_jobs_by_heartbeat code running
    # first with the 3.12.0 FK still present, then after the 03.13.00_51 post-migration
    # drops procrastinate_jobs_worker_id_fkey.
    await psycopg_connector.execute_query_async(
        """
        ALTER TABLE procrastinate_jobs
            ADD CONSTRAINT procrastinate_jobs_worker_id_fkey
            FOREIGN KEY (worker_id) REFERENCES procrastinate_workers(id) ON DELETE SET NULL
        """
    )

    w1 = await pg_job_manager.register_worker()
    deferred1 = await pg_job_manager.defer_job_async(
        job=job_factory(queue="queue_a", task_name="task_1")
    )
    job1 = await pg_job_manager.fetch_job(queues=["queue_a"], worker_id=w1)
    assert job1 is not None and job1.id == deferred1.id

    await pg_job_manager.unregister_worker(worker_id=w1)
    stalled_pre_post = await pg_job_manager.get_stalled_jobs()
    assert stalled_pre_post == [job1.evolve(worker_id=None)]

    await psycopg_connector.execute_query_async(
        "ALTER TABLE procrastinate_jobs DROP CONSTRAINT IF EXISTS procrastinate_jobs_worker_id_fkey"
    )

    w2 = await pg_job_manager.register_worker()
    deferred2 = await pg_job_manager.defer_job_async(
        job=job_factory(queue="queue_a", task_name="task_1")
    )
    job2 = await pg_job_manager.fetch_job(queues=["queue_a"], worker_id=w2)
    assert job2 is not None and job2.id == deferred2.id and job2.worker_id == w2

    await pg_job_manager.unregister_worker(worker_id=w2)
    stalled_post = await pg_job_manager.get_stalled_jobs()
    assert sorted(stalled_post, key=lambda j: j.id) == [
        job1.evolve(worker_id=None),
        job2,
    ]
