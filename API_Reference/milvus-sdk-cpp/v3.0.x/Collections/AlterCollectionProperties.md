# AlterCollectionProperties()

This operation alters the properties of an existing collection.

```cpp
Status AlterCollectionProperties(const AlterCollectionPropertiesRequest& request)
```

## Request Syntax

```cpp
auto request = AlterCollectionPropertiesRequest()
    .WithDatabaseName(db_name)
    .WithCollectionName(collection_name)
    .WithProperties(properties)
    .AddProperty(key, property);
```

**REQUEST METHODS:**

- `WithDatabaseName(const std::string& db_name)`

    Sets the name of the target database. If left empty, the default database is used.

- `SetDatabaseName(const std::string& db_name)`

    Set target db name, use default database if it is empty.

- `WithCollectionName(const std::string& collection_name)`

    Sets the name of the collection to alter.

- `SetCollectionName(const std::string& collection_name)`

    Set the collection name.

- `WithProperties(std::unordered_map<std::string, std::string>&& properties)`

    Sets the properties to apply to the collection as key/value pairs. The request takes ownership of the map via an rvalue reference, so pass it with std::move.

- `SetProperties(std::unordered_map<std::string, std::string>&& properties)`

    Set altered properties of this collection.

- `AddProperty(const std::string& key, const std::string& property)`

    Adds a single property key/value pair to apply to the collection.

**RETURNS:**

*[Status](../Client/Status.md)*

Returns a [Status](../Client/Status.md) indicating whether the collection properties were altered successfully.

**ERROR HANDLING:**

- **[Status](../Client/Status.md)**

    Failures are reported through the returned [Status](../Client/Status.md). The SDK converts internal exceptions into a non-OK [Status](../Client/Status.md); public API calls do not throw. Inspect `status.IsOk()` and `status.Message()` for failure details.

## Example

Call AlterCollectionProperties() on a connected MilvusClientV2 to alter the properties of the collection.

```cpp
auto client = milvus::MilvusClientV2::Create();
milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::AlterCollectionPropertiesRequest()
    .WithDatabaseName(db_name)
    .WithCollectionName(collection_name)
    .AddProperty("mmap.enabled", "true");
status = client->AlterCollectionProperties(request);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Scale a loaded collection to two replicas across rg1 and rg2
// without releasing and reloading it. The keys are also available
// as the constants milvus::COLLECTION_REPLICA_NUMBER and
// milvus::COLLECTION_RESOURCE_GROUPS.
auto scale_request = milvus::AlterCollectionPropertiesRequest()
    .WithCollectionName(collection_name)
    .AddProperty("collection.replica.number", "2")
    .AddProperty("collection.resource_groups", "rg1,rg2");
status = client->AlterCollectionProperties(scale_request);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```
