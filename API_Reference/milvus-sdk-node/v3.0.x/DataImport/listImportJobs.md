# listImportJobs()

This operation lists import jobs submitted through the HTTP import job API. Use it to review job IDs, collection names, progress, and state.

```javascript
await milvusClient.listImportJobs(params: HttpImportListReq)
```

## Request Syntax

```javascript
// include-start milvus
await milvusClient.listImportJobs({
    collectionName: string,
    dbName?: string,
})
// include-end
// include-start zilliz
await milvusClient.listImportJobs({
    collectionName: string,
    dbName?: string,
    projectId?: string,
    regionId?: string,
})
// include-end
```

**PARAMETERS:**

- **collectionName** (*string*)

    **[REQUIRED]**

    Specifies the target collection name.

- **dbName** (*string*)

    Specifies the database name.

- **projectId** (*string*)

    <!-- doc:block:start id="node-list-import-jobs-cloud-project-id" -->
    **Zilliz Cloud only.** The ID of the Zilliz Cloud project. Optional.
    <!-- doc:block:end id="node-list-import-jobs-cloud-project-id" -->

- **regionId** (*string*)

    <!-- doc:block:start id="node-list-import-jobs-cloud-region-id" -->
    **Zilliz Cloud only.** The ID of the Zilliz Cloud region. Optional.
    <!-- doc:block:end id="node-list-import-jobs-cloud-region-id" -->

**RETURNS:**

*Promise<HttpImportListResponse>*

This method returns a promise that resolves to a **HttpImportListResponse** object.

**PARAMETERS:**

- **code** (*number*)

    Specifies the HTTP API response code.

- **data.records** (*ImportJobType[]*)

    Lists import jobs with collection name, job ID, progress, and state.

- **message** (*string*)

    Specifies the response message.


**EXCEPTIONS:**

- **Error**

    This exception is raised when any error occurs during this operation.

## Example

```javascript
// include-start milvus
const jobs = await milvusClient.listImportJobs({
    collectionName: 'my_collection',
    dbName: 'default',
});
// include-end
// include-start zilliz
const jobs = await milvusClient.listImportJobs({
    collectionName: 'my_collection',
    dbName: 'default',
    projectId: 'proj-xxx',
    regionId: 'aws-us-west-2',
});
// include-end
```
