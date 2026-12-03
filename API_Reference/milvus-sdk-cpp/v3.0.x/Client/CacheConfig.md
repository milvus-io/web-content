# CacheConfig

This class provides static entry points to tune the in-process SDK caches. The schema and collection-timestamp caches are process-wide singletons that keep a bounded LRU of per-collection entries. Both default to `DEFAULT_CAPACITY` (4096) entries and evict the least recently used entry once the configured capacity is exceeded.

```cpp
class CacheConfig {
 public:
    static Status SetCapacity(size_t capacity);
    static size_t GetCapacity();
};
```

**METHODS:**

- `static Status SetCapacity(size_t capacity)`

    Sets the maximum number of cached collection schemas and timestamps for both caches. `capacity` must be greater than zero; shrinking below the current size evicts entries immediately. Returns an `INVALID_ARGUMENT` [Status](Status.md) when the capacity is not valid.

- `static size_t GetCapacity()`

    Returns the current maximum number of cached collection schemas and timestamps. Both caches share the same value when configured through `SetCapacity()`.

**NOTES:**

- The collection-timestamp cache backs the `SESSION` consistency level. Once a client tracks more than the configured number of collections, the least recently used timestamps are evicted and `SESSION` reads for those collections fall back to eventual consistency until a later mutation stores a fresh timestamp. This mirrors pymilvus, which bounds both caches at 4096.
- The two caches are sized by one shared capacity on purpose; growing the capacity raises `SESSION` coverage and schema retention together. Callers needing very large `SESSION` working sets should weigh the additional schema memory against their collection count.

## Example

Raises the shared cache capacity before starting a heavy workload, then reads it back.

```cpp
#include "milvus/MilvusClientV2.h"

auto status = milvus::CacheConfig::SetCapacity(8192);
if (!status.IsOk()) {
    std::cerr << status.Message() << std::endl;
}

std::cout << "Cache capacity: " << milvus::CacheConfig::GetCapacity() << std::endl;
```
