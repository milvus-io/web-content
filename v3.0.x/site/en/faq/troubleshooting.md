---
id: troubleshooting.md
summary: Diagnose and resolve common Milvus 3.0 boot, Woodpecker WAL, StreamingNode, memory/mmap, RBAC, etcd, MinIO, and API errors.
title: Troubleshooting
---

# Troubleshooting

This page lists common issues that occur when deploying and operating Milvus, along with diagnostic commands, verified configuration keys, and error code references. Issues on this page fall into the following categories:

- [Boot issues](#boot-issues)
- [Woodpecker WAL and StreamingNode issues](#woodpecker-wal-and-streamingnode-issues)
- [Memory, OOM, and mmap tuning](#memory-oom-and-mmap-tuning)
- [Authentication and RBAC issues](#authentication-and-rbac-issues)
- [Runtime issues](#runtime-issues)
- [API issues](#api-issues)
- [etcd crash issues](#etcd-crash-issues)
- [MinIO and object storage connectivity](#minio-and-object-storage-connectivity)
- [Common error codes](#common-error-codes)

## Boot issues

Boot errors are usually fatal and cause the Milvus container or pod to exit during initialization. Inspect startup logs first:

```bash
# Docker
docker logs <your-milvus-container-id>

# Kubernetes
kubectl logs -n <namespace> <milvus-pod-name> --previous
```

### Non-root container volume permissions

Milvus 3.0 container images run as the non-root `milvus:milvus` user and write local state under `/var/lib/milvus` (including `localStorage.path`, which defaults to `/var/lib/milvus/data/`). Startup fails with `permission denied` if a bind-mounted host directory or PersistentVolume is owned by `root` without write access for the container user.

To resolve volume permission errors:

1. For Docker bind mounts, grant ownership or write permissions on the host data directories before starting Milvus:

   ```bash
   docker run --rm --entrypoint id milvusdb/milvus:v3.0.7
   # Update host volume ownership to match the container UID:GID (for example, 1000:1000)
   sudo chown -R <uid>:<gid> /path/to/volumes/milvus
   ```

2. For Kubernetes Helm deployments, set `securityContext.fsGroup` (and `runAsUser` / `runAsGroup` if required by your cluster policy) in `values.yaml` so mounted PersistentVolumes are writable by the `milvus` process.
3. Verify that `localStorage.path` is an **absolute** filesystem path (see [localStorage-related Configurations](configure_localstorage.md)). Milvus refuses to start if `localStorage.path` is empty or relative.

### etcd authentication mismatch at startup

In Milvus 3.0, `etcd.auth.enabled` defaults to `true`, with `etcd.auth.userName` and `etcd.auth.password` defaulting to `etcdadmin` (see [etcd-related Configurations](configure_etcd.md)). If you run Milvus against an external etcd cluster without authentication enabled, or clear the credentials while `etcd.auth.enabled` remains `true`, startup fails or panics with:

```text
etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
```

To resolve this issue:

- If your external etcd cluster does not enforce authentication, set `etcd.auth.enabled: false` in `user.yaml` or `milvus.yaml`.
- If your external etcd cluster enforces authentication, configure matching `etcd.auth.userName` and `etcd.auth.password` values (or environment variables `etcd_auth_userName` and `etcd_auth_password`).
- Embedded etcd (`etcd.use.embed: true`) does not support authentication; Milvus automatically disables `etcd.auth.enabled` with a warning log when embedded etcd is active.

## Woodpecker WAL and StreamingNode issues

Milvus 3.x uses [Woodpecker](woodpecker.md) as its default cloud-native write-ahead log (WAL) and `streamingNode` to serve append and tail reads. See [Message Queue Overview](mqtype-overview.md) and [streamingNode-related Configurations](configure_streamingnode.md) for architecture and parameter details.

### Woodpecker local storage rejected in cluster mode

Distributed (cluster) deployments cannot share a local filesystem across nodes. Starting a cluster deployment with `woodpecker.storage.type: local` panics at startup with:

```text
woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
```

To fix this error:

- Set `woodpecker.storage.type: minio` (default, backed by S3/MinIO object storage) or `woodpecker.storage.type: service` (dedicated Woodpecker logstore pods) for distributed deployments.
- For standalone deployments using `woodpecker.storage.type: local`, leave `woodpecker.storage.rootPath: default` (which resolves to `<localStorage.path>/wp`) or pre-create any custom directory before startup.

### Woodpecker write timeouts and message size limits

If writes time out or fail during WAL append:

- Check the client-side group commit limits: `woodpecker.client.segmentAppend.maxBatchBytes` (default `2000000` bytes / 2 MB) caps the total payload of one coalesced WAL append batch, and `woodpecker.client.segmentAppend.maxBatchEntries` (default `1000`) caps the number of appends it may contain. A batch is flushed as one request once either cap is reached.
- In service mode, check Woodpecker logstore pod health, etcd reachability (`woodpecker.meta.type: etcd`), and client timeout settings (`woodpecker.client.segmentAppend.sendTimeout`, default `2s`; `woodpecker.client.quorum.selectNodesTimeout`, default `2s`; `woodpecker.client.quorum.quorumSelectStrategy.replicas`, default `3`).
- Inspect logstore compaction pressure if storage grows or compactions fail (`woodpecker.logstore.segmentCompactionPolicy.timeout`, default `300s`; `woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark`, default `0.7`).

### StreamingNode connectivity and time-tick stalls

Errors such as code `11` (`time tick long delay`) or `505` (`channel tsafe stalled`) indicate that a `streamingNode` cannot append to the WAL or advance channel timestamps:

1. Check `streamingNode` pod logs and verify port `22222` (`streamingNode.port`) is reachable from Proxy and QueryNode pods.
2. Verify gRPC message limits (`streamingNode.grpc.serverMaxRecvSize` and `streamingNode.grpc.serverMaxSendSize`, both defaulting to `268435456` bytes / 256 MiB) match your workload and Proxy settings.
3. Check WAL balancer health in logs and review `streaming.walBalancer.*` parameters (see [streaming-related Configurations](configure_streaming.md)).

## Memory, OOM, and mmap tuning

Out-of-memory kills (`OOMKilled` in Kubernetes), error code `3` (`memory limit exceeded`), or error code `605` (`segment request resource failed`) happen when loaded collections exceed available QueryNode or DataNode RAM.

### Enable memory mapping (mmap)

In Milvus 3.0, `queryNode.mmap.vectorField` and `queryNode.mmap.jsonShredding` default to `true`, while `queryNode.mmap.vectorIndex`, `queryNode.mmap.scalarField`, `queryNode.mmap.scalarIndex`, and `queryNode.mmap.growingMmapEnabled` default to `false` (see [queryNode-related Configurations](configure_querynode.md) and [Use mmap](mmap.md)).

To reduce QueryNode RAM consumption:

- Enable mmap for additional data types in `milvus.yaml` (or per collection/field via collection properties):
  - `queryNode.mmap.vectorIndex: true`
  - `queryNode.mmap.scalarField: true`
  - `queryNode.mmap.scalarIndex: true`
  - `queryNode.mmap.growingMmapEnabled: true` (reduces growing-segment RAM at the cost of higher query latency on unsealed data)
- Monitor local disk capacity on QueryNodes when mmap is enabled: `queryNode.maxDiskUsagePercentage` defaults to `95` and `queryNode.mmap.maxDiskUsagePercentageForMmapAlloc` defaults to `50`.

### Quota and memory protection rejections

In Milvus 3.0, `quotaAndLimits.enabled` and `quotaAndLimits.limitWriting.memProtection.enabled` default to `true` (see [quotaAndLimits-related Configurations](configure_quotaandlimits.md)):

- Writes are throttled when DataNode or QueryNode memory utilization exceeds `0.85` (`dataNodeMemoryLowWaterLevel` / `queryNodeMemoryLowWaterLevel`) and rejected with code `3` or `9` above `0.95` (`dataNodeMemoryHighWaterLevel` / `queryNodeMemoryHighWaterLevel`).
- Single insert or upsert requests larger than `quotaAndLimits.limits.maxInsertSize` (default `-1`, meaning no size limit; see [quotaAndLimits-related Configurations](configure_quotaandlimits.md)) or `proxy.grpc.serverMaxRecvSize` (default `134217728` bytes / 128 MiB; see [proxy-related Configurations](configure_proxy.md)) are rejected. In default Milvus 3.0 deployments, `proxy.grpc.serverMaxRecvSize` is the effective per-request cap. Split large uploads into smaller batches or use bulk import.

## Authentication and RBAC issues

See [Authenticate User Access](authenticate.md) and [Enable RBAC](rbac.md) for setup details.

- **Client requests fail with code `1400` (`not authenticated`) or `1800` (`user hasn't authenticated`):** When `common.security.authorizationEnabled` is `true` (default `false`; see [common-related Configurations](configure_common.md)), supply a valid `token` (`"<user>:<password>"`) when initializing `MilvusClient`. The built-in root password defaults to `common.security.defaultRootPassword` (`Milvus`) until rotated.
- **Client requests fail with code `1401` (`privilege not permitted`):** Verify the user is assigned a role with the required cluster, database, or collection privilege. Check `common.security.enablePublicPrivilege` (default `true`) if relying on public role grants.
- **Management endpoints on port `9091` return `401` or `403`:** When `common.security.adminAuthEnabled` is `true` (default `false`), `/management/*`, `/log/level`, `/eventlog`, `/debug/pprof/*`, and the web console require HTTP Basic authentication as `root`, and requests without `Origin` or Fetch Metadata headers must include `X-Milvus-Admin-Request: true`.

## Runtime issues

Errors that occur during runtime may cause degraded queries or service interruption. Before making cluster changes:

1. Verify version compatibility between the Milvus server and your SDK client.
2. Check cluster and component status using [Milvus WebUI](milvus-webui.md) or [Birdwatcher](birdwatcher_overview.md).
3. Inspect coordinator and worker logs for node offline (`902`), channel not available (`503`), or disk limit (`7`) errors.

## API issues

API errors occur during RPC or RESTful calls between your client and the Milvus Proxy and are returned synchronously or asynchronously.

In `pymilvus`, `MilvusException` exposes three fields directly from the server `Status`:

- `e.code`: numeric Milvus error code (see [Common error codes](#common-error-codes)).
- `e.is_input_error`: `True` when the server classified the failure as invalid caller input (fix the request rather than retrying).
- `e.retriable`: `True` when retrying the same request with backoff may succeed.

```python
from pymilvus import MilvusException

try:
    res = client.search(...)
except MilvusException as e:
    print(f"code={e.code}, input_error={e.is_input_error}, retriable={e.retriable}, msg={e.message}")
```

## etcd crash issues

### 1. etcd pod pending

The etcd cluster uses a PVC by default. Ensure a valid `StorageClass` is preconfigured in your Kubernetes cluster and that volumes can bind.

### 2. etcd pod crash

When an etcd pod crashes with `Error: bad member ID arg (strconv.ParseUint: parsing "": invalid syntax), expecting ID in Hex`, log into the pod and delete the `/bitnami/etcd/data/member_id` file.

### 3. Multiple pods keep crashing while `etcd-0` is still running

Run the following commands if multiple etcd pods keep crashing while `etcd-0` remains healthy:

```bash
kubectl scale sts <etcd-sts> --replicas=1
# Delete the PVCs for etcd-1 and etcd-2
kubectl scale sts <etcd-sts> --replicas=3
```

### 4. All pods crash

When all etcd pods crash, copy the `/bitnami/etcd/data/member/snap/db` file and use [`bbolt`](https://github.com/etcd-io/bbolt) to inspect and back up the database.

All Milvus metadata are stored in the `key` bucket. Back up the data in this bucket (keys under the `by-dev/meta/session` prefix do not need to be backed up) and reset the StatefulSet:

```bash
kubectl scale sts <etcd-sts> --replicas=0
# Delete the PVCs for etcd-0, etcd-1, and etcd-2
kubectl scale sts <etcd-sts> --replicas=1
# Restore the backed-up key bucket data before scaling back up
```

## MinIO and object storage connectivity

Object storage errors typically appear as codes `1001` (`IO failed`), `1005` (`permission denied`), `1006` (`bucket not found`), or `1007` (`invalid credentials`). Check the following settings in `milvus.yaml` (see [minio-related Configurations](configure_minio.md)):

- **`minio.address` and `minio.port`:** `minio.address` defaults to `localhost:9000` (overridden by the `MINIO_ADDRESS` environment variable). Verify DNS resolution and port reachability from every DataNode, QueryNode, and StreamingNode pod.
- **Credentials and IAM:** Verify `minio.accessKeyID` / `minio.secretAccessKey` (or `MINIO_ACCESS_KEY_ID` / `MINIO_SECRET_ACCESS_KEY`), or set `minio.useIAM: true` with the matching `minio.cloudProvider` (`aws`, `gcp`, or `aliyun`).
- **TLS and bucket:** Confirm `minio.useSSL` (default `false`) and `minio.ssl.tlsCACert` match your object store endpoint, and verify `minio.bucketName` (default `a-bucket`) exists and is writable by the configured credentials.
- **Timeouts:** If large segment uploads or `ListObjects` calls time out under high latency, inspect `minio.requestTimeoutMs` (default `10000` ms).

## Common error codes

The table below lists frequently encountered Milvus 3.0 server error codes verified from `pkg/util/merr/errors.go`. Use `retriable` and `is_input_error` to decide whether to retry with backoff or fix the request/configuration:

| Code | Error name | Retryable | Cause and recommended action |
| ---: | --- | :---: | --- |
| `0` | `Success` | No | Operation completed successfully. |
| `1` | `ErrServiceNotReady` | Yes | Service is still initializing; wait for readiness probes and retry. |
| `2` | `ErrServiceUnavailable` | Yes | Target component is temporarily unreachable; check pod health and retry. |
| `3` | `ErrServiceMemoryLimitExceeded` | No | Memory limit exceeded on DataNode or QueryNode; enable mmap, free unused collections, or scale memory. |
| `4` | `ErrServiceTooManyRequests` | Yes | Concurrent request queue is full; apply client backoff or scale Proxy/QueryNode replicas. |
| `7` | `ErrServiceDiskLimitExceeded` | No | Disk quota or local disk limit exceeded; check `quotaAndLimits.limitWriting.diskProtection.*` and local volume space. |
| `8` | `ErrServiceRateLimit` | Yes | Request throttled by quota/rate limiter; back off and check `quotaAndLimits.*` settings. |
| `9` | `ErrServiceQuotaExceeded` | No | Hard quota or force-deny limit reached (for example memory high watermark or disk quota); inspect `quotaAndLimits.*`. |
| `11` | `ErrServiceTimeTickLongDelay` | No | WAL time-tick lag exceeded `quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay` (default `1200` s); check Woodpecker/MQ and StreamingNode health. |
| `12` | `ErrServiceResourceInsufficient` | Yes | Insufficient cluster resources for the requested operation; scale worker nodes or retry after load drops. |
| `100` | `ErrCollectionNotFound` | No | Collection does not exist in the selected database; verify collection and database names. |
| `101` | `ErrCollectionNotLoaded` | No | Collection is not loaded into memory; call `load_collection()` before searching or querying. |
| `102` | `ErrCollectionNumLimitExceeded` | No | Collection count limit exceeded; drop unused collections or adjust limits. |
| `103` | `ErrCollectionNotFullyLoaded` | Yes | Collection load is still in progress or partially degraded; wait for load completion and retry. |
| `105` | `ErrCollectionIllegalSchema` | No | Invalid schema definition (for example exceeding `proxy.maxFieldNum` default `256` or `proxy.maxVectorFieldNum` default `10`). |
| `109` | `ErrCollectionSchemaMismatch` | No | Input data does not match the collection schema; align field names, types, and dimensions. |
| `200` | `ErrPartitionNotFound` | No | Partition does not exist in the collection; verify the partition name. |
| `300` | `ErrResourceGroupNotFound` | No | Specified resource group does not exist; create it or check the name. |
| `503` | `ErrChannelNotAvailable` | No | Channel is unavailable on StreamingNode/QueryNode; check StreamingNode and WAL health. |
| `505` | `ErrChannelTSafeStalled` | Yes | Channel `tSafe` stopped advancing; inspect StreamingNode and WAL consumption lag. |
| `604` | `ErrSegmentLoadFailed` | No | QueryNode failed to load a segment; inspect QueryNode logs for object storage or index corruption errors. |
| `605` | `ErrSegmentRequestResourceFailed` | No | QueryNode lacked memory, disk, or GPU resources to load a segment; enable mmap or add capacity. |
| `700` | `ErrIndexNotFound` | No | Requested index does not exist; create the index before loading or describing it. |
| `800` | `ErrDatabaseNotFound` | No | Target database does not exist; verify `db_name`. |
| `902` | `ErrNodeOffline` | No | Worker node went offline; check pod restarts, OOM events, and etcd session health. |
| `1001` | `ErrIoFailed` | No | Object storage I/O failure; check MinIO/S3 connectivity and `minio.*` configuration. |
| `1005` | `ErrIoPermissionDenied` | No | Object storage denied access; check bucket policy, IAM role, or credentials. |
| `1006` | `ErrIoBucketNotFound` | No | Configured `minio.bucketName` does not exist; create the bucket or fix `minio.bucketName`. |
| `1007` | `ErrIoInvalidCredentials` | No | Object storage rejected credentials; verify `minio.accessKeyID` and `minio.secretAccessKey`. |
| `1012` | `ErrIoEntityTooLarge` | No | Single payload exceeds storage/request limits; reduce batch size. |
| `1100` | `ErrParameterInvalid` | No | One or more request parameters are invalid; check the error message for the offending field. |
| `1101` | `ErrParameterMissing` | No | Required request parameter is missing. |
| `1102` | `ErrParameterTooLarge` | No | Request or batch exceeds a size limit (such as `quotaAndLimits.limits.maxInsertSize`, default `-1` for no limit, or `proxy.grpc.serverMaxRecvSize`, default 128 MiB); split the request into smaller batches. |
| `1400` | `ErrPrivilegeNotAuthenticated` | No | Client is not authenticated; provide valid `token` credentials. |
| `1401` | `ErrPrivilegeNotPermitted` | No | Authenticated user lacks the required RBAC privilege for this operation. |
| `1700` | `ErrFieldNotFound` | No | Referenced field does not exist in the collection schema. |
| `1800` | `ErrNeedAuthenticate` | No | RESTful API request missing valid authentication credentials. |
| `2100` | `ErrImportFailed` | No | Bulk import failed due to malformed input files or schema mismatch; inspect import job details. |
| `2101` | `ErrImportSysFailed` | No | Server-side bulk import orchestration or storage failure; check DataCoord/DataNode logs and object storage health. |
| `2400` | `ErrFunctionFailed` | No | Built-in or external function runner (BM25, embedding, rerank, analyzer, or PyUDF) failed; check function provider credentials and logs. |
| `10000` | `CanceledCode` | No | Request context was canceled by the client or upstream proxy. |
| `10001` | `TimeoutCode` | No | Request exceeded its deadline (`context.DeadlineExceeded`); increase client timeout or investigate server latency before retrying. |

## Get additional help

If you still need help resolving an issue:

- Join the [Milvus Discord channel](https://discord.com/invite/8uyFbECzPX) to ask the community and Milvus team.
- [File an issue](https://github.com/milvus-io/milvus/issues/new/choose) on GitHub with your Milvus version, deployment mode, error code, and relevant logs.
