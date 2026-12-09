# RestoreSnapshotJobInfo

Information of a snapshot restore job, as returned by `list_restore_snapshot_jobs()` and `get_restore_snapshot_state()`.

**METHODS:**

- `get_job_id()` (*i64*)

    The restore job identifier.

- `get_snapshot_name()` (*&str*)

    The name of the snapshot being restored.

- `get_database_name()` (*&str*)

    The name of the database the snapshot belongs to.

- `get_collection_name()` (*&str*)

    The name of the collection being restored.

- `get_state()` (*RestoreSnapshotStateCode*)

    The current state of the restore job.

    This enum represents the state of a snapshot restore job.

    ```rust
    pub enum RestoreSnapshotStateCode {
        Unknown,
        Pending,
        Executing,
        Completed,
        Failed,
    }
    ```

    **Constants:**

    - **Unknown**

        The restore state is unknown. This is the default.

    - **Pending**

        The restore task has been created but has not started running.

    - **Executing**

        The restore task is running.

    - **Completed**

        The restore task completed successfully.

    - **Failed**

        The restore task failed.

- `get_progress()` (*i32*)

    The restore progress in percent (0 to 100).

- `get_reason()` (*&str*)

    The failure reason of the restore job, empty when the job has not failed.

- `get_start_time()` (*u64*)

    The start timestamp of the restore job.

- `get_time_cost()` (*u64*)

    The elapsed time of the restore job.

## Example

```rust
use milvus::v2::prelude::*;

let request = ListRestoreSnapshotJobsRequest::builder()
    .collection_name("books")
    .build()?;
let resp = client.list_restore_snapshot_jobs(request).await?;
for job in resp.jobs() {
    println!("{}: {:?}", job.get_snapshot_name(), job.get_state());
}
```
