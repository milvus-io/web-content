# Query()

Query with a set of criteria, and results in a list of records that match the query exactly.

```cpp
Status Query(const QueryRequest& request, QueryResponse& response)
```

## Request Syntax

```cpp
auto request = QueryRequest()
    .WithDatabaseName(db_name)
    .WithCollectionName(collection_name)
    .WithPartitionNames(partition_names)
    .AddPartitionName(partition_name)
    .WithOutputFields(output_field_names)
    .AddOutputField(output_field)
    .WithConsistencyLevel(consistency_level)
    .WithFilter(filter)
    .AddFilterTemplate(key, filter_template)
    .WithFilterTemplates(filter_templates)
    .WithIDs(int64_id_array)
    .WithIDs(string_id_array)
    .WithLimit(limit)
    .WithOffset(offset)
    .WithIgnoreGrowing(ignore_growing)
    .AddExtraParam(key, value)
    .WithTimezone(timezone)
    .WithTimeFields(time_fields)
    .WithOrderByFields(order_by_fields)
    .AddOrderByField(order_by_field)
    .WithGroupByFields(group_by_fields);
```

**REQUEST METHODS:**

- `WithDatabaseName(const std::string& db_name)`

    Set target db name, use default database if it is empty.

- `SetDatabaseName(const std::string& db_name)`

    Set target db name, use default database if it is empty.

- `WithCollectionName(const std::string& collection_name)`

    Set name of the collection.

- `SetCollectionName(const std::string& collection_name)`

    Set the collection name.

- `WithPartitionNames(std::set<std::string>&& partition_names)`

    Set the partition names. If partition names are empty, will query in the entire collection.

- `SetPartitionNames(std::set<std::string>&& partition_names)`

    Set the partition names. If partition names are empty, the entire collection is queried.

- `AddPartitionName(const std::string& partition_name)`

    Add a partition name.

- `WithOutputFields(std::set<std::string>&& output_field_names)`

    Set the output field names.

- `SetOutputFields(std::set<std::string>&& output_field_names)`

    Set the output field names.

- `AddOutputField(const std::string& output_field)`

    Add an output field.

- `WithConsistencyLevel(ConsistencyLevel consistency_level)`

    Set the consistency level. [Consistency Level](https://milvus.io/docs/consistency.md#Consistency-Level).

- `SetConsistencyLevel(::milvus::ConsistencyLevel consistency_level)`

    Set the consistency level.

- `WithFilter(std::string filter)`

    Set filter expression.

- `SetFilter(std::string filter)`

    Set filter expression.

- `AddFilterTemplate(std::string key, const nlohmann::json& filter_template)`

    Adds one value for a placeholder in the filter expression. It is used only when the request has a non-empty filter and avoids repeatedly parsing large literal values.

- `WithFilterTemplates(std::unordered_map<std::string, nlohmann::json>&& filter_templates)`

    Replaces all placeholder values used by the filter expression. Keys correspond to placeholders such as {age} or {city}; values may be boolean, numeric, string, or array data.

- `SetFilterTemplates(std::unordered_map<std::string, nlohmann::json>&& filter_templates)`

    Set filter templates. Read the doc for more info: https://milvus.io/docs/filtering-templating.md#Filter-Templating

- `WithIDs(std::vector<int64_t>&& id_array)`

    Set integer primary keys whose records are returned. Note: IDs and filter cannot be set at the same time.

- `SetIDs(std::vector<int64_t>&& id_array)`

    Set integer IDs to query. Note: IDs and filter cannot be set at the same time.

- `WithIDs(std::vector<std::string>&& id_array)`

    Set string primary keys whose records are returned. Note: IDs and filter cannot be set at the same time.

- `SetIDs(std::vector<std::string>&& id_array)`

    Set string IDs to query. Note: IDs and filter cannot be set at the same time.

- `WithLimit(int64_t limit)`

    Set limit value, only available when expression is empty. Note: this value is stored in the ExtraParams.

- `SetLimit(int64_t limit)`

    Set limit value, only available when expression is empty. Note: this value is stored in the ExtraParams.

- `WithOffset(int64_t offset)`

    Set offset value, only available when expression is empty. Note: this value is stored in the ExtraParams.

- `SetOffset(int64_t offset)`

    Set offset value, only available when expression is empty. Note: this value is stored in the ExtraParams.

- `WithIgnoreGrowing(bool ignore_growing)`

    Set ignore growing segments. Note: this value is stored in the ExtraParams.

- `SetIgnoreGrowing(bool ignore_growing)`

    Set ignore growing segments. Note: this value is stored in the ExtraParams.

- `AddExtraParam(const std::string& key, const std::string& value)`

    Add extra param.

- `WithTimezone(const std::string& timezone)`

    Set timezone, takes effect for Timestamptz field. Note: this value is stored in the ExtraParams.

- `SetTimezone(const std::string& timezone)`

    Set timezone, takes effect for Timestamptz field. Note: this value is stored in the ExtraParams.

- `TimeFields() const`

    Get the timestamp elements to extract from Timestamptz fields. Returns a comma-separated list such as `"year, month, day"`. Note: this value is stored in the ExtraParams.

- `SetTimeFields(const std::string& time_fields)`

    Set the timestamp elements to extract from Timestamptz fields, for example `"year, month, day"`. Note: this value is stored in the ExtraParams.

- `WithTimeFields(const std::string& time_fields)`

    Set the timestamp elements to extract from Timestamptz fields, for example `"year, month, day"`. Note: this value is stored in the ExtraParams.

- `WithOrderByFields(std::vector<OrderByField>&& order_by_fields)`

    Set fields used to order query results.

- `SetOrderByFields(std::vector<OrderByField>&& order_by_fields)`

    Set fields used to order query results.

- `AddOrderByField(OrderByField order_by_field)`

    Add a field used to order query results.

- `SetSkipRLS(bool skip_rls)`

    Sets whether to bypass row-level-security enforcement for this request.

- `WithSkipRLS(bool skip_rls)`

    Sets whether to bypass row-level-security enforcement for this request.

- `SetRLSPrincipal(const std::string& principal)`

    Sets the application-level row-level-security principal for this request.

- `WithRLSPrincipal(const std::string& principal)`

    Sets the application-level row-level-security principal for this request.

- `SetGroupByFields(std::vector<std::string>&& group_by_fields)`

    Sets the fields used to group query results.

- `WithGroupByFields(std::vector<std::string>&& group_by_fields)`

    Sets the fields used to group query results.

**RETURNS:**

*[Status](../Client/Status.md)*

Returns a status indicating whether the operation succeeded.

### [FieldData](FieldData.md)

Field payloads use [FieldData](FieldData.md), its concrete aliases, and `FieldDataPtr`. See that page for template methods, array and binary specializations, and supported payload forms.

### QueryResults

This class holds the column-based result data returned by a `Query()` call. Access it via `Results()` on a `QueryResponse` object.

```cpp
const QueryResults& results = response.Results();
```

**METHODS:**

- `FieldDataPtr GetFieldByName(const std::string& name)`

    **Deprecated.** Returns the named output field. Use `OutputField()` instead.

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

#### QueryResponse statistics

The `QueryResponse` object exposes execution statistics that describe the cost of the query.

**METHODS:**

- `int64_t Cost() const`

    Returns the execution cost of the query in cost units, -1 when not reported.

- `int64_t ScannedRemoteBytes() const`

    Returns the number of bytes scanned from remote storage.

- `int64_t ScannedTotalBytes() const`

    Returns the total number of bytes scanned.

- `float CacheHitRatio() const`

    Returns the cache hit ratio as a value between 0.0 and 1.0.

- `uint64_t SessionTs() const`

    Returns the session timestamp of the query, used to guarantee consistency in a session.

#### Output field types

Requested entity fields are returned through `FieldDataPtr`. The concrete `XxxFieldData` type follows the field's schema [DataType](../Collections/DataType.md); use `OutputField(name)` for the base pointer or `OutputField<T>(name)` for a checked shared-pointer cast.

The pointer convention is `XxxFieldDataPtr = std::shared_ptr<XxxFieldData>`. This result representation is shared by search and query interfaces and does not make the pointer aliases separate API pages.

**ERROR HANDLING:**

- **[Status](../Client/Status.md)**

    Failures are reported through the returned [Status](../Client/Status.md). The SDK converts internal exceptions into a non-OK [Status](../Client/Status.md); public API calls do not throw. Inspect `status.IsOk()` and `status.Message()` for failure details.

## Example

Demonstrates Query() with the C++ SDK.

```cpp
auto client = milvus::MilvusClientV2::Create();
milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
util::CheckStatus(client->Connect(connect_param));

auto request = milvus::QueryRequest();
milvus::QueryResponse response;
util::CheckStatus(client->Query(request, response));
```
