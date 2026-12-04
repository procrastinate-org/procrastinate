from __future__ import annotations

import django.db.models.deletion
from django.db import migrations, models

from .. import migrations_utils


class Migration(migrations.Migration):
    operations = [
        migrations_utils.RunProcrastinateSQL(
            name="03.13.00_51_post_drop_worker_foreign_key.sql"
        ),
        migrations.AlterField(
            model_name="procrastinatejob",
            name="worker",
            field=models.ForeignKey(
                blank=True,
                db_constraint=False,
                null=True,
                on_delete=django.db.models.deletion.DO_NOTHING,
                to="procrastinate.procrastinateworker",
            ),
        ),
    ]
    name = "0050_post_drop_worker_foreign_key"
    dependencies = [
        ("procrastinate", "0049_post_drop_retry_job_v2"),
    ]
