from __future__ import annotations

from django.db import migrations

from .. import migrations_utils


class Migration(migrations.Migration):
    operations = [
        migrations_utils.RunProcrastinateSQL(
            name="03.13.00_51_post_notify_retried_job.sql"
        ),
    ]
    name = "0050_post_notify_retried_job"
    dependencies = [
        ("procrastinate", "0049_post_drop_retry_job_v2"),
    ]
