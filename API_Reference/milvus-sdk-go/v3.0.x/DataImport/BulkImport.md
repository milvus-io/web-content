# BulkImport()

This function submits a bulk import job to a Milvus or Zilliz Cloud cluster via the RESTful import API. Use this when you need to load large datasets that have already been staged in object storage or are accessible by file path lists. The call returns immediately with a job ID; track the job's progress with `GetImportProgress()` and list outstanding jobs with `ListImportJobs()`.

<div class="alert note">

`BulkImport()` is a package-level function in `github.com/milvus-io/milvus/client/v3/bulkwriter`, not a method on `*milvusclient.Client`. It speaks the REST `/v2/vectordb/jobs/import/create` endpoint directly, so it works with both Milvus open-source clusters (use `NewBulkImportOption`) and Zilliz Cloud (use `NewCloudBulkImportOption` or `NewCloudBulkImportOptionV2`).

</div>

```go
func BulkImport(ctx context.Context, option *BulkImportOption) (*BulkImportResponse, error)
```

## Request Syntax

<!-- doc:block:start id="go-bulk-import-cloud-request-syntax" -->

```go
var option *bulkwriter.BulkImportOption

// include-start milvus
option = bulkwriter.NewBulkImportOption(uri, collectionName, files).
    WithPartition(partitionName).
    WithAPIKey(apiKey)
// include-end
// include-start zilliz
option = bulkwriter.NewCloudBulkImportOptionV2(uri, collectionName, apiKey, objectUrls, clusterID, accessKey, secretKey).
    WithProjectDatabase(projectID, regionID).
    WithToken(token).
    WithDbName(dbName)
// include-end

resp, err := bulkwriter.BulkImport(ctx, option)
```

<!-- doc:block:end id="go-bulk-import-cloud-request-syntax" -->

**PARAMETERS:**

- **ctx** (*context.Context*)
The context for cancellation and deadlines. The HTTP request inherits this context, so canceling it aborts the in-flight call.

- **option** (*BulkImportOption*)
The fully populated import option created with `NewBulkImportOption()` for self-hosted Milvus or `NewCloudBulkImportOption()` / `NewCloudBulkImportOptionV2()` for Zilliz Cloud. Required.

```go
type BulkImportOption struct {
    URL            string
    CollectionName string
    Files          [][]string
    PartitionName  string
    APIKey         string
    ObjectURL      string
    ObjectUrls     [][]string
    ClusterID      string
    AccessKey      string
    SecretKey      string
    DbName         string
    ProjectID      string
    RegionID       string
    Token          string
    VolumeName     string
    DataPaths      [][]string
    Options        map[string]string
}
```

- **URL** (*string*)
The base URL of the Milvus or Zilliz Cloud cluster. Do not include the path; the function appends `/v2/vectordb/jobs/import/create` automatically.

- **CollectionName** (*string*)
The name of the target collection. Required.

- **Files** (*[][]string*)
The list of file paths to import. Each inner slice represents a batch of files that will be imported together. Used with `NewBulkImportOption()`. Optional for cloud imports.

- **PartitionName** (*string*)
The target partition within the collection. Optional; if omitted, data lands in the default partition.

- **APIKey** (*string*)
The authorization token sent as a `Bearer` header. Optional; required when the server enforces token-based auth.

<!-- doc:block:start id="go-bulk-import-cloud-options" -->
- **ObjectURL** (*string*)
**Zilliz Cloud only.** Deprecated singular object URL for cloud imports. Use `ObjectUrls` instead. Optional.

- **ObjectUrls** (*[][]string*)
**Zilliz Cloud only.** The list of object URLs to import. Each inner slice contains a single object URL. Used with `NewCloudBulkImportOptionV2()`. Optional.

- **ClusterID** (*string*)
**Zilliz Cloud only.** The Zilliz Cloud cluster ID. Used with `NewCloudBulkImportOption()` or `NewCloudBulkImportOptionV2()`. Optional.

- **AccessKey** (*string*)
**Zilliz Cloud only.** The access key for the object store. Optional.

- **SecretKey** (*string*)
**Zilliz Cloud only.** The secret key for the object store. Optional.

- **DbName** (*string*)
The name of the target database. Optional.

- **ProjectID** (*string*)
**Zilliz Cloud only.** The Zilliz Cloud project ID for project database routing. Optional.

- **RegionID** (*string*)
**Zilliz Cloud only.** The Zilliz Cloud region ID for project database routing. Optional.

- **Token** (*string*)
**Zilliz Cloud only.** The short-term cloud credential token. Optional.

- **VolumeName** (*string*)
**Zilliz Cloud only.** The source volume name for volume import. Optional.

- **DataPaths** (*[][]string*)
**Zilliz Cloud only.** The data paths within `VolumeName` to import. Each inner slice contains a single path. Optional.
<!-- doc:block:end id="go-bulk-import-cloud-options" -->

- **Options** (*map[string]string*)
Extra key-value parameters forwarded to the import API. Use `WithOption()` to add entries.

**BUILDER METHODS:**

- `WithPartition(partitionName string)`
This sets the target partition for the imported data.

- `WithDbName(dbName string)`
This sets the target database name.

<!-- doc:block:start id="go-bulk-import-cloud-builders" -->
- `WithObjectUrls(objectUrls ...[]string)`
**Zilliz Cloud only.** This sets the object URLs that contain the data to import. Each sub-list contains a single object URL.

- `WithVolumeSource(volumeName string, dataPaths ...[]string)`
**Zilliz Cloud only.** This imports from a Zilliz Cloud volume. `dataPaths` lists the paths that contain the data to import; each sub-list contains a single path.

- `WithProjectDatabase(projectID, regionID string)`
**Zilliz Cloud only.** This sets the Zilliz Cloud project database routing fields.

- `WithToken(token string)`
**Zilliz Cloud only.** This sets the short-term cloud credential token.
<!-- doc:block:end id="go-bulk-import-cloud-builders" -->

- `WithAPIKey(key string)`
This sets the authorization token sent as a `Bearer` header.

- `WithOption(key, value string)`
This adds an extra key-value parameter to the request payload. Call multiple times to add more entries.

**CONSTRUCTORS:**

- `NewBulkImportOption(uri string, collectionName string, files [][]string)`
This creates a BulkImportOption for self-hosted Milvus clusters. The `files` argument is a list of batches, where each batch is a slice of file paths.

<!-- doc:block:start id="go-bulk-import-cloud-constructors" -->
- `NewCloudBulkImportOption(uri string, collectionName string, apiKey string, objectURL string, clusterID string, accessKey string, secretKey string)`
**Zilliz Cloud only.** This creates a BulkImportOption for Zilliz Cloud clusters. Uses `ObjectURL` instead of `Files` for cloud object storage.

- `NewCloudBulkImportOptionV2(uri string, collectionName string, apiKey string, objectUrls [][]string, clusterID string, accessKey string, secretKey string)`
**Zilliz Cloud only.** This creates a BulkImportOption for Zilliz Cloud clusters using the plural object URLs form. `objectUrls` is a list of batches, where each batch is a slice containing a single object URL.
<!-- doc:block:end id="go-bulk-import-cloud-constructors" -->

**RETURN TYPE:**

*\*BulkImportResponse, error*

**RETURNS:**

This class represents the response returned by the `BulkImport()` package function. It embeds `ResponseBase` for the common `Status` and `Message` fields, and exposes the assigned import job ID under `Data.JobID`. Use the embedded `CheckStatus()` method to verify the call succeeded before reading `Data`.

```go
type BulkImportResponse struct {
    ResponseBase
    Data struct {
        JobID string `json:"jobId"`
    } `json:"data"`
}
```

**PARAMETERS:**

- **Status** (*int*)
Inherited from `ResponseBase`. A value of `0` indicates success; any other value indicates an error.

- **Message** (*string*)
Inherited from `ResponseBase`. Human-readable error description when `Status` is non-zero.

- **Data.JobID** (*string*)
The unique identifier assigned to the submitted bulk import job. Pass this to `GetImportProgress()` to track completion.

**METHODS:**

- `CheckStatus()`

    This validates the response status. Returns nil when `Status == 0`; otherwise returns a formatted error containing `Status` and `Message`.

**ERROR HANDLING:**

- **error**

    Check `err != nil` for failure details. Common failures include malformed option payloads, network errors, authentication rejection (when `WithAPIKey` is set incorrectly), and server-side validation errors surfaced through the response status.

## Example

<!-- doc:block:start id="go-bulk-import-cloud-example" -->

```go
import (
	"context"
	"fmt"
	"log"

	"github.com/milvus-io/milvus/client/v3/bulkwriter"
)

ctx, cancel := context.WithCancel(context.Background())
defer cancel()

collectionName := "quick_setup"
var option *bulkwriter.BulkImportOption

// include-start milvus
milvusAddr := "http://127.0.0.1:19530"
files := [][]string{
	{"data/part_001.json"},
	{"data/part_002.json"},
}
option = bulkwriter.NewBulkImportOption(milvusAddr, collectionName, files).
	WithAPIKey("root:Milvus")
// include-end
// include-start zilliz
zillizAddr := "https://api.cloud.zilliz.com"
objectUrls := [][]string{
	{"s3://my-bucket/data/part_001.parquet"},
	{"s3://my-bucket/data/part_002.parquet"},
}
option = bulkwriter.NewCloudBulkImportOptionV2(
	zillizAddr,
	collectionName,
	"YOUR_API_KEY",
	objectUrls,
	"in0x-xxxx",
	"YOUR_ACCESS_KEY",
	"YOUR_SECRET_KEY",
).WithDbName("quick_setup")
// include-end

resp, err := bulkwriter.BulkImport(ctx, option)
if err != nil {
	log.Fatal(err)
}

fmt.Println(resp.Data.JobID)
```

<!-- doc:block:end id="go-bulk-import-cloud-example" -->
