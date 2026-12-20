# getImportJobProgress()

This operation gets progress for an HTTP import job. Use it to poll job state, imported row count, file details, and failure reason.

```javascript
await milvusClient.getImportJobProgress(params: HttpImportProgressReq)
```

## Request Syntax

```javascript
// include-start milvus
await milvusClient.getImportJobProgress({
    jobId: string,
    dbName?: string,
})
// include-end
// include-start zilliz
await milvusClient.getImportJobProgress({
    jobId: string,
    dbName?: string,
    projectId?: string,
    regionId?: string,
})
// include-end
```

**PARAMETERS:**

- **jobId** (*string*)

    **[REQUIRED]**

    Specifies the import job ID returned by `createImportJobs()`.

- **dbName** (*string*)

    Specifies the database name.

- **projectId** (*string*)

    <!-- doc:block:start id="node-get-import-job-progress-cloud-project-id" -->
    **Zilliz Cloud only.** The ID of the Zilliz Cloud project. Optional.
    <!-- doc:block:end id="node-get-import-job-progress-cloud-project-id" -->

- **regionId** (*string*)

    <!-- doc:block:start id="node-get-import-job-progress-cloud-region-id" -->
    **Zilliz Cloud only.** The ID of the Zilliz Cloud region. Optional.
    <!-- doc:block:end id="node-get-import-job-progress-cloud-region-id" -->

**RETURNS:**

*Promise<HttpImportProgressResponse>*

This method returns a promise that resolves to a **HttpImportProgressResponse** object.

**PARAMETERS:**

- **code** (*number*)

    Specifies the HTTP API response code.

- **data.jobId** (*string*)

    Specifies the import job ID.

- **data.progress** (*number*)

    Specifies the job progress.

- **data.state** (*string*)

    Specifies the current job state.

- **data.totalRows** (*number*)

    Specifies the total row count when available.

- **data.importedRows** (*number*)

    Specifies the imported row count when available.

- **data.fileSize** (*number*)

    Specifies the total file size in bytes when available.

- **data.completeTime** (*string*)

    Specifies the completion time when the job is finished.

- **data.collectionName** (*string*)

    Specifies the target collection name.

- **data.details** (*ImportJobDetailType[]*)

    Lists per-file import progress details when available.

- **data.reason** (*string*)

    Specifies the failure reason when the job fails.


**EXCEPTIONS:**

- **Error**

    This exception is raised when any error occurs during this operation.

## Example

```javascript
// include-start milvus
const progress = await milvusClient.getImportJobProgress({
    jobId: 'job-1234567890',
});
// include-end
// include-start zilliz
const progress = await milvusClient.getImportJobProgress({
    jobId: 'job-1234567890',
    projectId: 'proj-xxx',
    regionId: 'aws-us-west-2',
});
// include-end
```
