# abort_import()

Aborts a bulk-import job.

```rust
pub async fn abort_import(&self, request: DescribeImportRequest) -> Result<BulkImportResponse>
```

## Request Syntax

```rust
let request = DescribeImportRequest::builder()
    .job_id("job-1")
    .build()?;
```

**REQUEST FIELDS:**

- `database_name: String`

    Name of the database that holds the collection.

- `job_id: String`

    ID of the import job to abort. Required.

<!-- doc:block:start id="rust-abort-import-cloud-fields" -->

- `cluster_id: String`

    **Zilliz Cloud only.** Cluster ID of the target deployment. Cannot be combined with `project_id` and `region_id`.

- `project_id: String`

    **Zilliz Cloud only.** Project ID of the target deployment. Must be specified together with `region_id`.

- `region_id: String`

    **Zilliz Cloud only.** Region ID of the target deployment. Must be specified together with `project_id`.

<!-- doc:block:end id="rust-abort-import-cloud-fields" -->

**RETURN TYPE:**

*Result\<BulkImportResponse\>*

**RETURNS:**

A **[BulkImportResponse](BulkImportResponse.md)** object containing the bulk-import endpoint response. Returns an `Error` if the operation fails. See [BulkImportResponse](BulkImportResponse.md) for its methods.

## Example

```rust
let request = DescribeImportRequest::builder()
    .job_id("job-1")
    .build()?;
let resp = bulk.abort_import(request).await?;
```
