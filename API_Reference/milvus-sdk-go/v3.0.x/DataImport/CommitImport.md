# CommitImport()

This function commits a bulk import job via the RESTful import API. Use it for import modes that stage data first and commit at the end, such as when the import job requires an explicit final commit before the imported data becomes queryable.

<div class="alert note">

`CommitImport()` is a package-level function in `github.com/milvus-io/milvus/client/v3/bulkwriter`, not a method on `*milvusclient.Client`. It speaks the REST `/v2/vectordb/jobs/import/commit` endpoint directly, so it works with both Milvus open-source clusters (use `NewCommitImportOption`) and Zilliz Cloud (use `NewCloudCommitImportOption`).

</div>

```go
func CommitImport(ctx context.Context, option *CommitImportOption) (*CommitImportResponse, error)
```

## Request Syntax

<!-- doc:block:start id="go-commit-import-cloud-request-syntax" -->

```go
var option *bulkwriter.CommitImportOption

// include-start milvus
option = bulkwriter.NewCommitImportOption(uri, jobID).
    WithAPIKey(apiKey)
// include-end
// include-start zilliz
option = bulkwriter.NewCloudCommitImportOption(uri, jobID, apiKey, clusterID)
// include-end

resp, err := bulkwriter.CommitImport(ctx, option)
```

<!-- doc:block:end id="go-commit-import-cloud-request-syntax" -->

**PARAMETERS:**

- **ctx** (*context.Context*)
The context for cancellation and deadlines. The HTTP request inherits this context, so canceling it aborts the in-flight call.

- **option** (*CommitImportOption*)
The commit option created with `NewCommitImportOption()` for self-hosted Milvus or `NewCloudCommitImportOption()` for Zilliz Cloud. The job ID returned by `BulkImport()` is required.

```go
type CommitImportOption struct {
    URL       string
    JobID     string
    ClusterID string
    APIKey    string
}
```

- **URL** (*string*)
The base URL of the Milvus or Zilliz Cloud cluster. Do not include the path; the function appends `/v2/vectordb/jobs/import/commit` automatically.

- **JobID** (*string*)
The unique identifier of the import job to commit. Pass the value returned by `BulkImport()`. Required.

<!-- doc:block:start id="go-commit-import-cloud-options" -->
- **ClusterID** (*string*)
**Zilliz Cloud only.** The Zilliz Cloud cluster ID. Optional; used only for cloud imports.
<!-- doc:block:end id="go-commit-import-cloud-options" -->

- **APIKey** (*string*)
The authorization token sent as a `Bearer` header. Optional; required when the server enforces token-based auth.

**BUILDER METHODS:**

- `WithAPIKey(key string)`

    This sets the authorization token sent as a `Bearer` header.

**CONSTRUCTORS:**

- `NewCommitImportOption(uri string, jobID string)`
This creates a CommitImportOption for self-hosted Milvus clusters.

<!-- doc:block:start id="go-commit-import-cloud-constructors" -->
- `NewCloudCommitImportOption(uri string, jobID string, apiKey string, clusterID string)`
**Zilliz Cloud only.** This creates a CommitImportOption for Zilliz Cloud clusters, pre-filling `APIKey` and `ClusterID`.
<!-- doc:block:end id="go-commit-import-cloud-constructors" -->

**RETURN TYPE:**

*\*CommitImportResponse, error*

**RETURNS:**

This class represents the response returned by the `CommitImport()` package function. It embeds `ResponseBase` for the common `Status` and `Message` fields. Use the embedded `CheckStatus()` method to verify the call succeeded.

```go
type CommitImportResponse struct {
    ResponseBase
}
```

**PARAMETERS:**

- **Status** (*int*)
Inherited from `ResponseBase`. A value of `0` indicates success; any other value indicates an error.

- **Message** (*string*)
Inherited from `ResponseBase`. Human-readable error description when `Status` is non-zero.

**METHODS:**

- `CheckStatus()`

    This validates the response status. Returns nil when `Status == 0`; otherwise returns a formatted error containing `Status` and `Message`.

**ERROR HANDLING:**

- **error**

    Check `err != nil` for failure details. Common failures include malformed option payloads, network errors, authentication rejection (when `WithAPIKey` is set incorrectly), and server-side validation errors surfaced through the response status.

## Example

<!-- doc:block:start id="go-commit-import-cloud-example" -->

```go
import (
	"context"
	"log"

	"github.com/milvus-io/milvus/client/v3/bulkwriter"
)

ctx, cancel := context.WithCancel(context.Background())
defer cancel()

jobID := "453291002847301"
var option *bulkwriter.CommitImportOption

// include-start milvus
milvusAddr := "http://127.0.0.1:19530"
option = bulkwriter.NewCommitImportOption(milvusAddr, jobID).
	WithAPIKey("root:Milvus")
// include-end
// include-start zilliz
zillizAddr := "https://api.cloud.zilliz.com"
option = bulkwriter.NewCloudCommitImportOption(zillizAddr, jobID, "YOUR_API_KEY", "in0x-xxxx")
// include-end

resp, err := bulkwriter.CommitImport(ctx, option)
if err != nil {
	log.Fatal(err)
}

if resp.Status != 0 {
	log.Fatalf("commit import failed: %s", resp.Message)
}
```

<!-- doc:block:end id="go-commit-import-cloud-example" -->
