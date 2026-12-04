from __future__ import annotations

import psycopg

from procrastinate import App, PsycopgConnector


def test_apply_schema(db_factory, monkeypatch):
    monkeypatch.setenv("PGDATABASE", "procrastinate_test")
    db_factory(dbname="procrastinate_test")
    app = App(connector=PsycopgConnector())

    with app.open():
        app.schema_manager.apply_schema()


async def test_apply_schema_async(db_factory, monkeypatch):
    monkeypatch.setenv("PGDATABASE", "procrastinate_test")
    db_factory(dbname="procrastinate_test")
    app = App(connector=PsycopgConnector())

    async with app.open_async():
        await app.schema_manager.apply_schema_async()


def test_deleting_a_worker_looks_up_its_jobs_with_an_index(psycopg_connection_params):
    # procrastinate_jobs.worker_id references procrastinate_workers with ON DELETE SET
    # NULL, so deleting a worker makes PostgreSQL run the equivalent of the prepared
    # statement below, with a generic plan. Jobs keep their worker_id once they are
    # done, so an index limited to "doing" jobs can't serve it and the whole table is
    # read for each worker that is pruned.
    with psycopg.connect(**psycopg_connection_params, autocommit=True) as connection:
        connection.execute("SET enable_seqscan = off")
        connection.execute("SET plan_cache_mode = force_generic_plan")
        connection.execute(
            "PREPARE unlink_worker(bigint) AS "
            "UPDATE procrastinate_jobs SET worker_id = NULL WHERE worker_id = $1"
        )
        plan = "\n".join(
            row[0] for row in connection.execute("EXPLAIN EXECUTE unlink_worker(1)")
        )

    assert "Seq Scan" not in plan, plan
