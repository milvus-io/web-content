# Get()

This operation issues a query with primary keys and returns a list of records.

```cpp
Status Get(const GetRequest& request, GetResponse& response)
```

## Request Syntax

```cpp
auto request = GetRequest()
    .WithDatabaseName(db_name)
    .WithCollectionName(collection_name)
    .WithPartitionNames(partition_names)
    .WithOutputFields(output_field_names)
    .WithConsistencyLevel(consistency_level)
    .WithIDs(id_array)
    .AddExtraParam(key, value);
```

**REQUEST METHODS:**

- `WithDatabaseName(const std::string& db_name)`

    Sets the target database name. The default database applies if it is empty.

- `SetDatabaseName(const std::string& db_name)`

    Set target db name, use default database if it is empty.

- `WithCollectionName(const std::string& collection_name)`

    Sets the name of the collection.

- `SetCollectionName(const std::string& collection_name)`

    Set the collection name.

- `WithPartitionNames(std::set<std::string>&& partition_names)`

    Sets the names of the partitions. If partition names are empty, the entire collection is queried.

- `SetPartitionNames(std::set<std::string>&& partition_names)`

    Set the partition names. If partition names are empty, the entire collection is queried.

- `AddPartitionName(const std::string& partition_name)`

    Adds a partition name.

- `WithOutputFields(std::set<std::string>&& output_field_names)`

    Sets the output field names.

- `SetOutputFields(std::set<std::string>&& output_field_names)`

    Set the output field names.

- `AddOutputField(const std::string& output_field)`

    Adds an output field.

- `WithConsistencyLevel(ConsistencyLevel consistency_level)`

    Sets the consistency level. 

- `SetConsistencyLevel(::milvus::ConsistencyLevel consistency_level)`

    Set the consistency level.

- `WithIDs(std::vector<int64_t>&& id_array)`

    Sets an integer ID array.

- `SetIDs(std::vector<int64_t>&& id_array)`

    Set id array. Note: this method will reset the id array.

- `WithIDs(std::vector<std::string>&& id_array)`

    Sets a string ID array.

- `SetIDs(std::vector<std::string>&& id_array)`

    Set id array. Note: this method will reset the id array.

- `SetSkipRLS(bool skip_rls)`

    Sets whether to bypass row-level-security enforcement for this request.

- `WithSkipRLS(bool skip_rls)`

    Sets whether to bypass row-level-security enforcement for this request.

- `SetRLSPrincipal(const std::string& principal)`

    Sets the application-level row-level-security principal for this request.

- `WithRLSPrincipal(const std::string& principal)`

    Sets the application-level row-level-security principal for this request.

- `AddExtraParam(const std::string& key, const std::string& value)`

    Adds an extra parameter that takes effect for the underlying query, for example `"time_fields"`.

**RETURNS:**

*[Status](../Client/Status.md)* with *GetResponse*

Check `status.IsOk()` to confirm success.

### [FieldData](FieldData.md)

Field payloads use [FieldData](FieldData.md), its concrete aliases, and `FieldDataPtr`. See that page for template methods, array and binary specializations, and supported payload forms.

### QueryResults

This class holds the column-based result data returned by a `Query()` call. Access it via `Results()` on a `QueryResponse` object.

```cpp
const QueryResults& results = response.Results();
```

**METHODS:**

- `FieldDataPtr OutputField(const std::string& name) const`

    Returns the named output field as a `FieldDataPtr`. Cast to the concrete type with `std::dynamic_pointer_cast<Int64FieldData>(results.OutputField("id"))`.

- `const std::vector<FieldDataPtr>& OutputFields() const`

    Returns all output fields in the order they were returned by the server.

- `const std::set<std::string>& OutputFieldNames() const`

    Returns the set of output field names that were requested in the query.

- `Status OutputRows(EntityRows& rows) const`

    Converts all result rows to a vector of JSON-like row maps and stores them in `rows`.

- `Status OutputRow(int i, EntityRow& row) const`

    Converts the row at index `i` to a JSON-like row map.

- `uint64_t GetRowCount() const`

    Number of rows returned. When the query uses `count(*)`, this returns the aggregate count.

- `const std::vector<std::vector<int64_t>>& ElementIndices() const`

    The per-row element indices. Each inner list holds the element offsets within an entity that matched an `element_filter` query; ordinary queries leave this empty. The query iterator instead expands each entity into one row per matched element with an appended `offset` column, so its delivered pages carry no element indices.

- `void Clear()`

    Clears the result data.

#### GetResponse statistics

The `GetResponse` object exposes execution statistics that describe the cost of the operation.

**METHODS:**

- `int64_t Cost() const`

    Returns the execution cost of the operation in cost units, -1 when not reported.

- `int64_t ScannedRemoteBytes() const`

    Returns the number of bytes scanned from remote storage.

- `int64_t ScannedTotalBytes() const`

    Returns the total number of bytes scanned.

- `float CacheHitRatio() const`

    Returns the cache hit ratio as a value between 0.0 and 1.0.

- `uint64_t SessionTs() const`

    Returns the session timestamp used for consistent reads.

**ERROR HANDLING:**

- **[Status](../Client/Status.md)**

    Failures are reported through the returned [Status](../Client/Status.md). The SDK converts internal exceptions into a non-OK [Status](../Client/Status.md); public API calls do not throw. Inspect `status.IsOk()` and `status.Message()` for failure details. See [Status](../Client/Status.md).

## Field-data type aliases

<table>
   <tr>
     <th><p>Category</p></th>
     <th><p>Concrete types</p></th>
     <th><p>Representation and notes</p></th>
   </tr>
   <tr>
     <td><p>Scalar</p></td>
     <td><p>BoolFieldData, Int8FieldData, Int16FieldData, Int32FieldData, Int64FieldData, FloatFieldData, DoubleFieldData, VarCharFieldData, JSONFieldData, GeometryFieldData, TimestamptzFieldData</p></td>
     <td><p>Aliases of [FieldData](FieldData.md)<T, [DataType](../Collections/DataType.md)::…>. Geometry uses WKT strings; timestamptz uses ISO-8601 strings.</p></td>
   </tr>
   <tr>
     <td><p>Vector</p></td>
     <td><p>FloatVecFieldData, Float16VecFieldData, BFloat16VecFieldData, Int8VecFieldData, SparseFloatVecFieldData, BinaryVecFieldData</p></td>
     <td><p>Dense and sparse vector containers. BinaryVecFieldData is a derived class with string conversion helpers.</p></td>
   </tr>
   <tr>
     <td><p>Array and struct</p></td>
     <td><p>ArrayBoolFieldData, ArrayInt8FieldData, ArrayInt16FieldData, ArrayInt32FieldData, ArrayInt64FieldData, ArrayFloatFieldData, ArrayDoubleFieldData, ArrayVarCharFieldData, StructFieldData</p></td>
     <td><p>Aliases of ArrayFieldData<T, Et>; each entity row is a vector. Struct values use JSON storage.</p></td>
   </tr>
   <tr>
     <td><p>Shared pointers</p></td>
     <td><p>XxxFieldDataPtr</p></td>
     <td><p>Each concrete field-data type has a corresponding std::shared_ptr<XxxFieldData> alias.</p></td>
   </tr>
</table>

## Example

```cpp
#include "milvus/MilvusClientV2.h"
auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

std::vector<int64_t> ids = {5, 1, 10, 8};
auto request = milvus::GetRequest()
                   .WithCollectionName(collection_name)
                   .WithIDs(std::move(ids))
                   .AddOutputField(field_vector);

milvus::GetResponse response;
status = client->Get(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto query_results = response.Results();
milvus::EntityRows output_rows;
status = query_results.OutputRows(output_rows);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
std::cout << "Get results:" << std::endl;
for (const auto& row : output_rows) {
    std::cout << "\t" << row << std::endl;
}
```
