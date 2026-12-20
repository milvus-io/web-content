# list_import_jobs()

Lists bulk-import jobs visible to the target deployment.

```rust
pub async fn list_import_jobs(&self, request: ListImportJobsRequest) -> Result<BulkImportResponse>
```

## Request Syntax

```rust
let request = ListImportJobsRequest::builder()
    .collection_name("books")
    .page_size(10)
    .current_page(1)
    .build()?;
```

**REQUEST FIELDS:**

- `database_name: String`

    Name of the database that holds the collection.

- `collection_name: String`

    Name of the collection to filter jobs by.

<!-- doc:block:start id="rust-list-import-jobs-cloud-fields" -->

- `cluster_id: String`

    **Zilliz Cloud only.** Cluster ID of the target deployment. Cannot be combined with `project_id` and `region_id`.

- `project_id: String`

    **Zilliz Cloud only.** Project ID of the target deployment. Must be specified together with `region_id`.

- `region_id: String`

    **Zilliz Cloud only.** Region ID of the target deployment. Must be specified together with `project_id`.

<!-- doc:block:end id="rust-list-import-jobs-cloud-fields" -->

- `page_size: u32`

    Number of jobs per page. Must be greater than zero. Defaults to `10`.

- `current_page: u32`

    Page number to return, starting from `1`. Must be greater than zero. Defaults to `1`.

**RETURN TYPE:**

*Result\<BulkImportResponse\>*

**RETURNS:**

A **[BulkImportResponse](BulkImportResponse.md)** object containing the bulk-import endpoint response. Returns an `Error` if the operation fails. See [BulkImportResponse](BulkImportResponse.md) for its methods.

## Example

```rust
let request = ListImportJobsRequest::builder()
    .collection_name("books")
    .build()?;
let resp = bulk.list_import_jobs(request).await?;
```
