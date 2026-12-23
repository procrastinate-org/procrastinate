# Use Databricks Lakebase

[Lakebase](https://docs.databricks.com/aws/en/oltp/) is the managed Postgres
service of Databricks. Procrastinate's schema works on it unchanged, including
`LISTEN/NOTIFY`. What differs is authentication: instead of a static password,
Lakebase expects an OAuth token that expires after one hour.

{py:class}`procrastinate.contrib.lakebase.LakebaseConnector` takes care of
that. It generates a database credential through the Databricks SDK and reuses
it until shortly before it expires, so every new connection is opened with a
valid one. This includes the connection the worker uses to listen for
notifications.

## Install

```console
$ pip install 'procrastinate[lakebase]'
```

The connector needs `psycopg_pool` 3.3 or later.

## Create the app

```python
import procrastinate
from procrastinate.contrib.lakebase import LakebaseConnector

app = procrastinate.App(
    connector=LakebaseConnector(
        endpoint="projects/my-project/branches/production/endpoints/primary",
    )
)
```

`endpoint` is the resource path of the Lakebase endpoint (called a *compute* in
the Databricks UI). It must be a read-write endpoint: Procrastinate writes to
the database, so a read replica is rejected when the connector looks up its
host. If you pass `host` yourself, there is no lookup and so no check: make sure
it is the host of a read-write endpoint. The other parameters are optional:

- `database`: the Postgres database, `databricks_postgres` by default.
- `user`: the Postgres role. By default this is the identity the Databricks SDK
  is authenticated as: your user name, or the application ID of a service
  principal.
- `host`: the endpoint hostname. By default it is looked up from `endpoint`.
- `workspace_client`: a `databricks.sdk.WorkspaceClient`. By default the
  connector creates one, which uses the SDK's
  [default authentication](https://docs.databricks.com/aws/en/dev-tools/auth/unified-auth)
  (environment variables, a configuration profile, or the ambient identity of a
  Databricks App or job).
- `refresh_margin`: how long before expiry a credential stops being reused,
  five minutes by default.
- `sslrootcert`: the CA certificate file used to verify the server, the
  [certifi](https://pypi.org/project/certifi/) bundle by default.

The connector always verifies the server's certificate and hostname
(`sslmode=verify-full`), so the OAuth token is only sent to a server holding a
valid certificate for the endpoint's hostname, issued by a certificate
authority in `sslrootcert`.

:::{warning}
Every certificate authority in `sslrootcert` is trusted with the token. If your
network intercepts TLS and you add the interception proxy's certificate
authority, the proxy decrypts the connection and can read the OAuth token, which
grants access to the database until it expires. Only do this if you trust the
proxy as much as the database itself.
:::

Any other keyword argument is passed to
{py:class}`procrastinate.PsycopgConnector`, for example `max_size`. `conninfo`
and `kwargs` are not accepted, because the connector builds the connection
parameters itself.

Nothing is requested from Databricks until the app is opened, so the app can be
created at import time.

## Apply the schema

```console
$ procrastinate --app=myapp.app schema --apply
```

The role that applies the schema owns the Procrastinate tables. A worker that
connects as a different role (a service principal, for instance) needs to be
granted access to them by the owning role.

## Scale to zero

When a Lakebase endpoint suspends, its connections are closed. The connector
needs no configuration for this: the pool replaces dead connections and each
new connection gets a valid credential. The first query after a suspension is
slower while the endpoint resumes.

If the listener cannot reconnect, it logs a warning and tries again every 5
seconds while the worker keeps polling for jobs. After 12 consecutive failed
attempts it gives up and the worker stops, as it would with
{py:class}`procrastinate.PsycopgConnector`. That takes about a minute when
attempts fail straight away, and longer when each attempt waits for a timeout.
A listener connection that stays subscribed for a minute starts the count again
from zero, whether or not any notification arrives in that time. The limit applies to attempts that fail to connect or
subscribe: once `LISTEN` has succeeded, a dropped connection is reconnected
straight away, as with {py:class}`procrastinate.PsycopgConnector`, and does not
count.

Lakebase suspends an endpoint after it has been idle for the configured
timeout. A running worker holds connections and polls for jobs every
`fetch_job_polling_interval` (5 seconds by default), so expect the endpoint to
stay active for as long as a worker is running.

## Troubleshooting

If the app cannot connect when it opens, opening fails with a
`psycopg_pool.PoolTimeout` after the pool's timeout (30 seconds by default), as
it does for wrong credentials with any Postgres server. `psycopg_pool` logs
each failed attempt as a warning. When the failure comes from the Databricks
SDK, `procrastinate.contrib.lakebase.credentials` also logs which call failed.

A failed open cleans up after itself, so the app can be opened again. A
Databricks SDK call already running when opening failed still finishes in the
background, which can delay the process exiting by up to the SDK's retry
timeout.

Errors the Databricks SDK does not retry, such as a wrong endpoint or missing
permissions, are logged straight away. Transient errors, such as the workspace
being unavailable, are retried by the SDK for up to its retry timeout (5
minutes by default) before they are logged, so the pool may time out first. To
fail sooner, pass a `workspace_client` configured with a lower
`retry_timeout_seconds`:

```python
from databricks.sdk import WorkspaceClient
from databricks.sdk.config import Config

connector = LakebaseConnector(
    endpoint="projects/my-project/branches/production/endpoints/primary",
    workspace_client=WorkspaceClient(config=Config(retry_timeout_seconds=30)),
)
```
