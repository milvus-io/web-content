# CacheConfig

Static entry points to tune the process-wide schema and last-DML-timestamp caches.

```rust
use milvus::v2::CacheConfig;
```

Both caches are LRU-bounded; the least-recently-used entries are evicted when the cache exceeds the configured capacity. The default is `DEFAULT_CAPACITY` entries, matching pymilvus; the Java and C++ SDKs leave the timestamp cache unbounded, so this bound is a deliberate pymilvus alignment. Call `set_capacity` before heavy workloads to raise or lower the bound; shrinking below the current size evicts entries immediately.

Evicting a timestamp drops the client's last-write guarantee: SESSION (and default) consistency reads fall back to `ts=1` for that collection until the next DML records a new timestamp. Unlike the schema cache, an evicted timestamp cannot be reloaded from the server, so applications relying on SESSION consistency across many collections should size the cache with `set_capacity` accordingly.

**METHODS:**

- `DEFAULT_CAPACITY: usize`

    The default capacity of the process-wide schema and last-DML-timestamp caches, in entries. Defaults to `4096`.

- `set_capacity(capacity: usize) -> Result<()>`

    Sets the capacity of the process-wide schema and last-DML-timestamp caches. The two resizes happen atomically under a shared lock, so concurrent callers cannot leave the caches at different capacities. Returns a validation `Error` when `capacity` is zero.

- `get_capacity() -> usize`

    Returns the capacity of the process-wide schema and last-DML-timestamp caches. Both caches share the same maximum entry count.

## Example

```rust
use milvus::v2::prelude::*;

CacheConfig::set_capacity(8192)?;
assert_eq!(CacheConfig::get_capacity(), 8192);
```
