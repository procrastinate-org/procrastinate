"""03.13.00 51 post drop worker foreign key."""

from __future__ import annotations

from procrastinate.contrib.alembic import migrations_utils

revision = "procrastinate_0046"
down_revision: str | None = "procrastinate_0045"
branch_labels = None
depends_on = None

MIGRATION_FILE = "03.13.00_51_post_drop_worker_foreign_key.sql"


def upgrade() -> None:
    migrations_utils.run_procrastinate_sql(MIGRATION_FILE)


def downgrade() -> None:
    migrations_utils.irreversible()
