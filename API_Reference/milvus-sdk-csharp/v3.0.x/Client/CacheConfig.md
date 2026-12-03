# CacheConfig

Static entry points to tune the in-process SDK caches.

The schema and collection-timestamp caches are process-wide singletons that keep a bounded LRU of per-collection entries. Both default to `DefaultCapacity` entries and evict the least-recently-accessed entry once the configured capacity is exceeded. The collection-timestamp cache backs the `Session` consistency level; once a client tracks more collections than the configured capacity, the least-recently-used timestamps are evicted and Session reads for those collections fall back to eventual consistency until a later mutation stores a fresh timestamp.

```csharp
public static class CacheConfig
{
    public const int DefaultCapacity = 4096;

    public static void SetCapacity(int capacity)

    public static int Capacity { get; }
}
```

**PARAMETERS:**

- `DefaultCapacity` (*int*) -

    The default maximum number of cached entries for both caches, matching PyMilvus's `DEFAULT_CAPACITY` (4096).

- `Capacity` (*int*) -

    The current maximum number of cached collection schemas and timestamps. Both caches share the same capacity: they default to the same value and `SetCapacity` always configures them together.

**METHODS:**

- `SetCapacity(int capacity)` (*static*) -

    Sets the maximum number of cached collection schemas and timestamps for both process-wide caches. `capacity` must be greater than zero; shrinking below the current size evicts entries immediately. Call it before heavy workloads to raise or lower the bound.

## Example

```csharp
using Milvus.Client.V2.Utils;

CacheConfig.SetCapacity(8192);
int capacity = CacheConfig.Capacity;
```
