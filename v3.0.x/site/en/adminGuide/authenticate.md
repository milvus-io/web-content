---
id: authenticate.md
summary: Learn how to manage user authentication in Milvus.
title: Authenticate User Access
---

# Authenticate User Access

This guide explains how to manage user authentication in Milvus, including enabling authentication, connecting as a user, and modifying user credentials.

<div class="alert note">

- TLS and user authentication are two distinct security approaches. If you have enabled both user authentication and TLS in your Milvus system, you must provide a username, password, and certificate file paths. For information on how to enable TLS, refer to [Encryption in Transit](tls.md).

- The code snippets on this page use new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a> (Python) to interact with Milvus.

</div>

## Enable user authentication

<div class="filter">
  <a href="#docker">Docker Compose</a>
  <a href="#helm">Helm</a>
  <a href="#operator">Milvus Operator</a>
</div>

<div class="filter-docker">

To enable user authentication for your Milvus server, set common.security.authorizationEnabled to true in the Milvus config file `milvus.yaml`. For more information on configs, refer to [Configure Milvus with Docker Compose](https://milvus.io/docs/configure-docker.md?tab=component).

```yaml
...
common:
...
  security:
    authorizationEnabled: true
...
```

</div>

<div class="filter-helm">

To enable user authentication for your Milvus server, set authorizationEnabled to true in the Milvus config file `values.yaml`. For more information on configs, refer to [Configure Milvus with Helm Charts](https://milvus.io/docs/configure-helm.md?tab=component).

```yaml
...
extraConfigFiles:
  user.yaml: |+
    common:
      security:
        authorizationEnabled: true
...
```

</div>

<div class="filter-operator">

To enable authentication, set `spec.config.common.security.authorizationEnabled` to `true` in the `Milvus` CRD. For more information on Milvus CRD, refer to [Configure Milvus with Milvus Operator](https://milvus.io/docs/configure_operator.md?tab=component).

```yaml
apiVersion: milvus.io/v1beta1
kind: Milvus
metadata:
  name: my-release
  labels:
    app: milvus
spec:
  # Omit other fields ...
  config:
    common:
      security:
        authorizationEnabled: true
```

</div>

## Connect to Milvus with authentication

After enabling authentication, you need to connect to Milvus using a username and password. By default, the `root` user is created with the password `Milvus` when Milvus is initiated. Here is an example of how to connect to Milvus with authentication enabled using the default `root` user:

```python
# use default `root` user to connect to Milvus

from pymilvus import MilvusClient

client = MilvusClient(
    uri='http://localhost:19530', # replace with your own Milvus server address
    token="root:Milvus"
) 
```

<div class="alert note">
If you fail to provide a valid token when connecting to Milvus with authentication enabled, you will receive a gRPC error.
</div>

Milvus uses the `common.security.defaultRootPassword` setting only to create the `root` user when no `root` user exists. Changing this setting later does not change the password of an existing `root` user. To change the `root` password, call `update_password()` while connected as `root`:

```python
client.update_password(
    user_name="root",
    old_password="Milvus",
    new_password="<your_new_password>",
    reset_connection=True
)
```

With `reset_connection=True`, the client uses the new password for subsequent requests.

## Create a new user

While connected as `root`, create a user with `create_user()`. Choose a password of 6–72 UTF-8 bytes, unless your deployment uses custom [password length limits](authenticate.md#Password-requirements).

```python
# create a user
client.create_user(
    user_name="user_1",
    password="P@ssw0rd",
)

# verify the user has been created

client.describe_user("user_1")

# output
# {'user_name': 'user_1', 'roles': ()}
```

For more information on creating users, refer to [create_user()](https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md).

    
## Connect to Milvus with a new user

Connect using the credentials of the newly created user:

```python
# connect to milvus with the newly created user

client = MilvusClient(
    uri="http://localhost:19530",
    token="user_1:P@ssw0rd"
)
```

## Update user password

To change a user's password, provide the current password and a new password that meets the same [password requirements](authenticate.md#Password-requirements).

```python
# update password

client.update_password(
    user_name="user_1",
    old_password="P@ssw0rd",
    new_password="P@ssw0rd123"
)
```

For more information on updating user passwords, refer to [update_password()](https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md).

If you forget your old password, Milvus provides a configuration item that allows you to designate certain users as super users. This eliminates the need for the old password when you reset the password.

By default, the `common.security.superUsers` field in the Milvus configuration file is empty, meaning that all users must provide the old password when resetting their password. However, you can designate specific users as super users who do not need to provide the old password. In the snippet below, `root` and `foo` are designated as super users.

You should add the below configuration item in the Milvus configuration file that governs the running of your Milvus instance.

```yaml
common:
    security:
        superUsers: root, foo
```

## Drop a user

To drop a user, use the `drop_user()` method.

```python
client.drop_user(user_name="user_1")
```

<div class="alert note">
To drop a user, you cannot be the user being dropped. Otherwise, an error will be raised.
</div>

## List all users

List all the users.

```python
# list all users

client.list_users()
```

## Protect the metrics port

The metrics port (default `9091`) serves `/management/*`, `/log/level`, `/eventlog`, `/telemetry`, `/debug/pprof/*`, and the web console. The `common.security.adminAuthEnabled` setting controls whether these endpoints require `root` HTTP Basic authentication. It defaults to `false`. To turn it on, add the following to the Milvus configuration file:

```yaml
common:
  security:
    adminAuthEnabled: true
```

With this setting, health probes and metrics scrapes remain open. Requests that carry neither an `Origin` header nor Fetch Metadata headers must include the `X-Milvus-Admin-Request: true` header. Update the clients that call these endpoints, such as graceful shutdown and profiling scripts, before you turn the setting on. The metrics port still uses plain HTTP, so expose it only on a trusted network or behind a TLS proxy. This setting cannot be changed through `/management/config/alter`.

## Cluster diagnostics authorization

Some endpoints on the metrics port, the `GetMetrics` gRPC operation, and a RESTful quota endpoint report data about the whole cluster: node addresses and hardware, segments, tasks, and the size and row count of every collection in every database.

| Endpoint or operation | What it returns |
| --- | --- |
| `GetMetrics` (gRPC), including the `system_info` metric | Cluster and node information reported through the metrics framework |
| `POST /v2/vectordb/quotacenter/describe` (RESTful; the server backs it with an internal `GetQuotaMetrics` RPC) | Cluster quota and rate-limiting metrics |
| Web console diagnostics routes on the metrics port, under `/api/v1`: `/api/v1/_cluster/info`, `/api/v1/_qc/*`, `/api/v1/_qn/*`, `/api/v1/_dc/*`, `/api/v1/_dn/*`, `/api/v1/_index/list` | QueryCoord, QueryNode, DataCoord, and DataNode distributions, targets, replicas, resource groups, segments, tasks, and indexes |

Starting in Milvus v3.0.8, when `common.security.authorizationEnabled` is `true`, all of the above require cluster-admin privileges. A caller passes in any of the following cases:

- The caller is `root` (with the default `common.security.rootShouldBindRole: false`).
- The caller has the built-in `admin` role.
- The caller has a role that was granted the `ClusterAdmin` privilege group or the `ManageOwnership` privilege, with both `db_name` and `collection_name` set to `*`.

This check covers only the endpoints listed above.

This check runs even when `adminAuthEnabled` is `false`. With the management gate off, the web console API (`/api/v1/_*`) on the metrics port authenticates any configured user: a request that carries no valid user credentials is refused with HTTP 401 at the port's authentication layer, and a request that authenticates but does not hold the cluster-admin grant is refused with HTTP 403 by this check. With `adminAuthEnabled` on, only `root` passes the management gate in the first place, and such requests then pass this check. When authorization is disabled, nothing changes.

The web console diagnostics are separate from Prometheus scraping: health probes and metrics scrapes of the metrics port remain open regardless of this setting.

## Limitations

### Username requirements

Usernames must not be empty or exceed 32 characters. They must start with a letter or underscore and contain only letters, numbers, underscores (`_`), and any extra characters configured in `proxy.nameValidation.allowedChars` (`$` by default).

### Password requirements

Passwords must be 6–72 UTF-8 bytes long by default. ASCII characters each occupy one byte; multibyte characters occupy more than one. Milvus does not require a specific mix of uppercase letters, lowercase letters, numbers, or special characters.

To change the length limits, configure `proxy.minPasswordLength` and `proxy.maxPasswordLength`. The maximum cannot exceed 72 bytes. A `proxy.maxPasswordLength` value of zero or less, or above 72, is treated as 72. For configuration instructions, see [Configure Milvus on the Fly](dynamic_config.md).

## What's next
- You might also want to learn how to:
  - [Scale a Milvus cluster](scaleout.md)
- If you are ready to deploy your cluster on clouds:
  - Learn how to [Deploy Milvus on Amazon EKS with Terraform](eks.md)
  - Learn how to [Deploy Milvus Cluster on GCP with Kubernetes](gcp.md)
  - Learn how to [Deploy Milvus on Microsoft Azure With Kubernetes](azure.md)
