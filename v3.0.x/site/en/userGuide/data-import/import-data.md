---
id: import-data.md
order: 1
title: Import Data
summary: This page demonstrates the procedure to import the prepared data.
---

# Import data

This page demonstrates the procedure to import the prepared data.

## Before you start

- You have already prepared your data and made it available to Milvus in one of the following ways: 

    - Place it into the Milvus bucket.

        If not, you should use **RemoteBulkWriter** to prepare your data first, and ensure that the prepared data has already been transferred to the Milvus bucket on the MinIO instance started along with your Milvus instance. For details, refer to [Prepare Source Data](prepare-source-data.md).

    - Keep it in an external S3-compatible bucket and let the import job read it directly.

        An ordinary bulk import can read JSON, JSONL, CSV, Parquet, and NumPy files straight from an external S3-compatible bucket using per-request `storage.*` import options, without copying the files into the Milvus bucket first. For details, refer to [Import from an external S3-compatible bucket](#Import-from-an-external-S3-compatible-bucket).

- You have already created a collection with the schema you use to prepare your data. If not, refer to [Manage Collections](manage-collections.md). 

<div class="language-python">

The following code snippet creates a simple collection with the given schema. For more information on parameters, refer to [`create_schema()`](https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md) and [`create_collection()`](https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md) in the SDK reference.

</div>

<div class="language-java">

The following code snippet creates a simple collection with the given schema. For more information on parameters, refer to [`createCollection()`](https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md) in the SDK reference.

</div>

## Import data

If your pipeline may retry a failed or timed-out import request, tag the job with an idempotency key; see [Idempotent Bulk Import](idempotent-import.md).

To import the prepared data, you have to create an import job as follows:

<div class="multipleCode">
  <a href="#python">Python</a>
  <a href="#java">Java</a>
  <a href="#shell">cURL</a>
</div>

```python
from pymilvus.bulk_writer import bulk_import

url = f"http://127.0.0.1:19530"

# Bulk-insert data from a set of Parquet files already uploaded to the MinIO server
resp = bulk_import(
    url=url,
    collection_name="quick_setup",
    files=[['a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet'],
           ['a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet']],
)

job_id = resp.json()['data']['jobId']
print(job_id)
```

```java
private static String bulkImport(List<List<String>> batchFiles) throws InterruptedException {
    MilvusImportRequest milvusImportRequest = MilvusImportRequest.builder()
            .collectionName("quick_setup")
            .files(batchFiles)
            .build();
    String bulkImportResult = BulkImport.bulkImport("http://localhost:19530", milvusImportRequest);
    System.out.println(bulkImportResult);

    JsonObject bulkImportObject = new Gson().fromJson(bulkImportResult, JsonObject.class);
    String jobId = bulkImportObject.getAsJsonObject("data").get("jobId").getAsString();
    System.out.println("Create a bulkInert task, job id: " + jobId);
    return jobId;
}

public static void main(String[] args) throws Exception {
    List<List<String>> batchFiles = uploadData();
    String jobId = bulkImport(batchFiles);
}
```

```shell
export MILVUS_URI="localhost:19530"

curl --request POST "http://${MILVUS_URI}/v2/vectordb/jobs/import/create" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
--data-raw '{
    "files": [
        [
            "/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet"
        ],
        [
            "/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet"
        ]
    ],
    "collectionName": "quick_setup"
}'
```

The request body contains two fields:

- `collectionName`

    The name of the target collection.

- `files`

    A list of lists of file paths relative to the root path of the Milvus bucket on the MinIO instance started along with your Milvus instance. Possible sub-lists are as follows:

    - **JSON files**

        If the prepared file is in JSON format, **each sub-list should contain the path to a single prepared JSON file**.

        ```
        [
            "/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json"
        ]
        ```

    - **Parquet files**

        If the prepared file is in Parquet format, **each sub-list should contain the path to a single prepared parquet file**.

        ```
        [
            "/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet"
        ]
        ```

The possible return is as follows:

```json
{
    "code": 200,
    "data": {
        "jobId": "448707763884413158"
    }
}
```

### Import from an external S3-compatible bucket

Instead of copying files into the Milvus bucket, you can point an import job directly at an external S3-compatible bucket by passing `storage.*` options in the request body's `options` map. The import job then owns a dedicated source connection: all data files are read from the source bucket you specify, while segments, indexes, intermediate files, and import results are still written to the cluster's own configured storage.

```json
{
    "collectionName": "target",
    "files": [
        ["exports/part-000.parquet"],
        ["exports/part-001.parquet"]
    ],
    "options": {
        "storage.endpoint": "s3.us-east-1.amazonaws.com",
        "storage.bucket": "source-bucket",
        "storage.accessKeyID": "<source-access-key>",
        "storage.secretAccessKey": "<source-secret-key>",
        "storage.region": "us-east-1"
    }
}
```

| Option | Requirement / default |
| --- | --- |
| `storage.type` | Optional. Only `remote` is supported and it is the default. |
| `storage.endpoint` | Required. A host or `host:port`, without a scheme, credentials, path, query, or fragment, for example `s3.us-east-1.amazonaws.com`. |
| `storage.bucket` | Required. A valid S3 bucket name. |
| `storage.accessKeyID` | Required. Static access key of the source bucket. |
| `storage.secretAccessKey` | Required. Static secret key matching the access key. |
| `storage.useSSL` | Optional boolean, `true` by default. |
| `storage.region` | Optional. When omitted, region discovery through the storage SDK applies. |
| `storage.useVirtualHost` | Optional boolean, `false` by default. |

<div class="alert note">

- Option names are case-sensitive. Supplying any `storage.*` option requires a complete, self-contained source configuration: the source never inherits the cluster's credentials, IAM settings, bucket, or root path. Missing, duplicate, unknown, or malformed options fail the request before the job is scheduled.
- `files` are complete object keys **relative to the source bucket**, such as `exports/part-000.parquet`. Leading `/` and URI schemes (`s3://`, `https://`) are rejected, and keys are passed to the source bucket as-is: no root path is prepended, and dot components or repeated separators are not normalized. Keys containing colons remain valid.
- Object read permissions (GET/HEAD) are sufficient when `storage.region` is supplied; an omitted region may require bucket-location discovery. The import only reads from the source bucket — a source failure never falls back to reading the Milvus bucket.
- `storage.*` values, including credentials, are redacted in logs and are removed from the import job once it reaches a terminal state.

</div>

**Limitations of external-bucket imports**

- `storage.*` options are only supported for ordinary file imports (JSON, JSONL, CSV, Parquet, NumPy). They cannot be combined with backup restores, snapshot-based imports, or imports of delete-only segments.
- External-bucket imports are rejected on a cluster with a replication (CDC) topology, even when ordinary imports on replicating clusters are enabled with manual commit.
- All proxies, coordinators, and import workers in the cluster must be upgraded to a version that supports these options before you use them. Older workers silently ignore unknown options and read from cluster storage instead.

## `bulk_import` parameters

`bulk_import()` is a thin wrapper around `POST /v2/vectordb/jobs/import/create`. Beyond the
example above, it exposes the following parameters (PyMilvus 2.6 and later).

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `str` | Server address, for example `http://127.0.0.1:19530` or `https://api.cloud.zilliz.com`. |
| `collection_name` | `str` | Target collection. |
| `db_name` | `str` | Target database. Sent as the `DB-Name` header for RBAC. |
| `files` | `list[list[str]]` | Files already available to the Milvus instance, for example on MinIO. These are **server-side paths, not object URLs**. Each sub-list is one JSON or Parquet file, or one set of NumPy files. When `options` carries `storage.*` source settings, each entry is instead an object key relative to the external source bucket; see [Import from an external S3-compatible bucket](#Import-from-an-external-S3-compatible-bucket). |
| `partition_name` | `str` | Target partition. Passed through extra keyword arguments rather than a declared parameter, so it is easy to miss in the signature. Leave it empty for collections that use a partition key. |
| `object_url` | `str` | Single object URL on cloud object storage. Superseded by `object_urls`. |
| `object_urls` | `list[list[str]]` | Object URLs on cloud object storage, for example `s3://bucket/prefix/1.parquet`. Each sub-list is one object or one prefix that ends with `/`. Use this **instead of** `files`; the two are different transports, not synonyms. |
| `cluster_id` | `str` | Zilliz Cloud cluster ID. |
| `project_id` | `str` | Zilliz Cloud project ID, for project databases. |
| `region_id` | `str` | Region of the project database. |
| `api_key` | `str` | API key, or `username:password` for a self-hosted instance. |
| `access_key` / `secret_key` | `str` | Object storage credentials for `object_urls`. |
| `token` | `str` | Session token for short-term object storage credentials. |
| `volume_name` | `str` | Zilliz Cloud volume to import from. Requires `data_paths`. |
| `data_paths` | `list[list[str]]` | Paths inside `volume_name`. Each sub-list is one file or one prefix that ends with `/`. |
| `verify` | `bool` or `str` | Verify the server TLS certificate; `True` by default. A string is treated as a CA bundle path. |
| `cert` | `str` or `tuple` | Client certificate for mutual TLS: a file path, or a `('cert', 'key')` pair. |
| `headers` | `dict[str, str]` | Extra HTTP headers merged into the request; caller values win. Use it to send an idempotency key, for example `{IDEMPOTENCY_KEY_HEADER: "nightly-2026-09-07-batch-3"}`; see [Idempotent Bulk Import](idempotent-import.md). |
| `options` | `dict` | Additional import options forwarded to the server in the request body, such as `auto_commit`, or the `storage.*` keys that read source files from an external S3-compatible bucket; see [Import from an external S3-compatible bucket](#Import-from-an-external-S3-compatible-bucket). |

Any remaining keyword arguments are forwarded to `requests.post`, so `timeout` and `proxies`
work as they do there. The wrapper sends a 20-second timeout by default.

## Snapshot imports in CDC replication

Snapshot-based imports support one more option that trims the snapshot tail at the per-channel flush point of the source cluster so that CDC replay does not duplicate it. Snapshot-based imports into an existing collection are part of the backup and restore tooling rather than the regular import flow; for details, see the [Milvus CDC documentation](bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary).

## Check import progress

Once you get an import job ID, you can check the import progress as follows:

<div class="multipleCode">
  <a href="#python">Python</a>
  <a href="#java">Java</a>
  <a href="#shell">cURL</a>
</div>

```python
import json
from pymilvus.bulk_writer import get_import_progress

url = f"http://127.0.0.1:19530"

# Get bulk-insert job progress
resp = get_import_progress(
    url=url,
    job_id="453265736269038336",
)

print(json.dumps(resp.json(), indent=4))
```

```java
private static void getImportProgress(String jobId) {
    while (true) {
        System.out.println("Wait 5 second to check bulkInsert job state...");
        try {
            TimeUnit.SECONDS.sleep(5);
        } catch (InterruptedException e) {
            break;
        }

        MilvusDescribeImportRequest request = MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        String getImportProgressResult = BulkImport.getImportProgress("http://localhost:19530", request);

        JsonObject getImportProgressObject = new Gson().fromJson(getImportProgressResult, JsonObject.class);
        String state = getImportProgressObject.getAsJsonObject("data").get("state").getAsString();
        String progress = getImportProgressObject.getAsJsonObject("data").get("progress").getAsString();
        if ("Failed".equals(state)) {
            String reason = getImportProgressObject.getAsJsonObject("data").get("reason").getAsString();
            System.out.printf("The job %s failed, reason: %s%n", jobId, reason);
            break;
        } else if ("Completed".equals(state)) {
            System.out.printf("The job %s completed%n", jobId);
            break;
        } else {
            System.out.printf("The job %s is running, state:%s progress:%s%n", jobId, state, progress);
        }
    }
}

public static void main(String[] args) throws Exception {
    List<List<String>> batchFiles = uploadData();
    String jobId = bulkImport(batchFiles);
    getImportProgress(jobId);
}
```

```shell
export MILVUS_URI="localhost:19530"

curl --request POST "http://${MILVUS_URI}/v2/vectordb/jobs/import/describe" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
--data-raw '{
    "jobId": "449839014328146739"
}'
```

The possible response is as follows:

```
{
    "code": 200,
    "data": {
        "collectionName": "quick_setup",
        "completeTime": "2024-05-18T02:57:13Z",
        "details": [
            {
                "completeTime": "2024-05-18T02:57:11Z",
                "fileName": "id:449839014328146740 paths:\"/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet\" ",
                "fileSize": 31567874,
                "importedRows": 100000,
                "progress": 100,
                "state": "Completed",
                "totalRows": 100000
            },
            {
                "completeTime": "2024-05-18T02:57:11Z",
                "fileName": "id:449839014328146741 paths:\"/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet\" ",
                "fileSize": 31517224,
                "importedRows": 100000,
                "progress": 100,
                "state": "Completed",
                "totalRows": 200000            
            }
        ],
        "fileSize": 63085098,
        "importedRows": 200000,
        "jobId": "449839014328146739",
        "progress": 100,
        "state": "Completed",
        "totalRows": 200000
    }
}
```

## List Import Jobs

You can list all import jobs relative to a specific collection as follows:

<div class="multipleCode">
  <a href="#python">Python</a>
  <a href="#java">Java</a>
  <a href="#shell">cURL</a>
</div>

```python
import json
from pymilvus.bulk_writer import list_import_jobs

url = f"http://127.0.0.1:19530"

# List bulk-insert jobs
resp = list_import_jobs(
    url=url,
    collection_name="quick_setup",
)

print(json.dumps(resp.json(), indent=4))
```

```java
private static void listImportJobs() {
    MilvusListImportJobsRequest listImportJobsRequest = MilvusListImportJobsRequest.builder().collectionName("quick_setup").build();
    String listImportJobsResult = BulkImport.listImportJobs("http://localhost:19530", listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

public static void main(String[] args) throws Exception {
    listImportJobs();
}
```

```shell
export MILVUS_URI="localhost:19530"

curl --request POST "http://${MILVUS_URI}/v2/vectordb/jobs/import/list" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
--data-raw '{
    "collectionName": "quick_setup"
}'
```

The possible values are as follows:

```json
{
    "code": 200,
    "data": {
        "records": [
            {
                "collectionName": "quick_setup",
                "jobId": "448761313698322011",
                "progress": 50,
                "state": "Importing"
            }
        ]
    }
}
```

## Limitations

- Each import file size should not exceed **16 GB**.

- The maximum number of files per import request should not exceed **1024**. Each import request can have at most 16GB per file * 1024 files = 16TB of data.

- The maximum number of concurrent import requests is limited to **1024**.



- Only one partition name can be specified in an import request. If no partition name is specified, the data will be inserted into the default partition. Additionally, you cannot set a partition name in the import request if you have set the Partition Key in the target collection.

- The `storage.*` options that read source files from an external bucket apply to ordinary file imports only. They cannot be combined with backup restores, snapshot-based imports, imports of delete-only segments, or replication (CDC) topologies. For details, refer to [Import from an external S3-compatible bucket](#Import-from-an-external-S3-compatible-bucket).

## Constraints

Before importing data, ensure that you have acknowledged the constaints in terms of the following Milvus behaviors:

- Constraints regarding the Load behavior:

    - If a collection has already been loaded before an import, you can use the `refresh_load` function to load the newly imported data after the import is complete.

- Constraints regarding the query & search behaviors:

    - Before the import job status is **Completed**, the newly import data is guaranteed to be invisible to queries and searches.

    - Once the job status is **Completed**,

        - If the collection is not loaded, you can use the `load` function to load the newly imported data.

        - If the collection is already loaded, you can call `load(is_refresh=True)` to load the imported data.

- Constraints regarding the delete behavior:

    - Before the import job status is **Completed**, deletion is not guaranteed and may or may not succeed.

    - Deletion after the job status is **Completed** is guaranted to succeed.

## Recommendations

We highly recommend utilizing the multi-file import feature, which allows you to upload several files in a single request. This method not only simplifies the import process but also significantly boosts import performance. Meanwhile, by consolidating your uploads, you can reduce the time spent on data management and make your workflow more efficient.
