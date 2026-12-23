-- Migration: Notify workers when a job goes back to "todo", as when it is deferred
CREATE TRIGGER procrastinate_jobs_notify_queue_job_retried_v1
    AFTER UPDATE OF status ON procrastinate_jobs
    FOR EACH ROW WHEN ((old.status <> 'todo'::procrastinate_job_status AND new.status = 'todo'::procrastinate_job_status))
    EXECUTE PROCEDURE procrastinate_notify_queue_job_inserted_v1();
