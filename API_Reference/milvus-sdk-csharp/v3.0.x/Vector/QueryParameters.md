# QueryParameters

A set of optional parameters for performing a query.

```csharp
public sealed class QueryParameters
{
    public int? Limit { get; set; }
    public int? Offset { get; set; }
    public ConsistencyLevel? ConsistencyLevel { get; set; }
    public ulong? GuaranteeTimestamp { get; set; }
    public ulong? TimeTravelTimestamp { get; set; }
    public IList<string> PartitionNames { get; }
    public IList<string> OutputFields { get; }
    public bool? IgnoreGrowing { get; set; }
    public string? Timezone { get; set; }
    public IDictionary<string, object> FilterTemplates { get; }
    public IReadOnlyList<object>? Ids { get; set; }
    public IList<OrderByField> OrderByFields { get; }
    public IList<string> GroupByFields { get; }
    public IDictionary<string, string> ExtraParameters { get; }
}
```

**PARAMETERS:**

- `Limit` (*int?*) -

    The maximum number of rows to return. For a one-shot query this must be positive (the server enforces the offset+limit bound itself: 16,384 by default, 1,000,000 for collections with `query_mode=large_topk`). A query iterator instead accepts `0` (no rows) and a negative value (no limit), matching the C++/Rust/Java iterators.

- `Offset` (*int?*) -

    The number of rows to skip. Must be non-negative for a one-shot query; the server enforces the offset+limit bound itself (16,384 by default, 1,000,000 for collections with `query_mode=large_topk`).

- `ConsistencyLevel` (*ConsistencyLevel?*) -

    The consistency level to be used in the query. Defaults to the consistency level configured for the collection. See [ConsistencyLevel](../Collections/ConsistencyLevel.md).

- `GuaranteeTimestamp` (*ulong?*) -

    If set, guarantees that the query is performed after any updates up to the provided timestamp.

- `TimeTravelTimestamp` (*ulong?*) -

    Specifies an optional time travel timestamp; the query gets results based on the data at that point in time.

- `PartitionNames` (*IList\<string\>*) -

    An optional list of partitions to be queried in the collection. Entries are added via the collection-initializer syntax `PartitionNames = { ... }`.

- `OutputFields` (*IList\<string\>*) -

    The names of the fields to be returned from the query. Entries are added via the collection-initializer syntax `OutputFields = { ... }`.

- `IgnoreGrowing` (*bool?*) -

    Whether to ignore the growing segments during the query.

- `Timezone` (*string?*) -

    The timezone used for the query, e.g. `"+08:00"` or `"America/New_York"`.

- `FilterTemplates` (*IDictionary\<string, object\>*) -

    Named expression-template values used by the query's filter expression, for parameterized filters; placeholders are written with curly braces inside the expression. Entries are added via the collection-initializer syntax `FilterTemplates = { ... }`.

- `Ids` (*IReadOnlyList\<object\>?*) -

    The primary key values identifying the rows to return. Mutually exclusive with the query's expression; when set, an expression is generated from the collection's primary key field.

- `OrderByFields` (*IList\<OrderByField\>*) -

    The ordered list of fields to sort the query results by, carried on the wire `order_by_fields` key. Entries are added via the collection-initializer syntax `OrderByFields = { ... }`. See [OrderByField](OrderByField.md).

- `GroupByFields` (*IList\<string\>*) -

    The fields to group the query results by, carried on the wire `group_by_fields` key (a comma-separated list of field names). Entries are added via the collection-initializer syntax `GroupByFields = { ... }`.

- `ExtraParameters` (*IDictionary\<string, string\>*) -

    Additional query parameters passed through to the server verbatim, mirroring the Java SDK's `QueryReq.queryParams` map. Entries are added via the collection-initializer syntax `ExtraParameters = { ... }`.

## Example

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;

using var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "localhost:19530",
    Username = "root",
    Password = "Milvus"
});

QueryResp results = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "pages > {minPages}",
    Parameters = new QueryParameters
    {
        Limit = 10,
        OutputFields = { "title", "pages" },
        ConsistencyLevel = ConsistencyLevel.Bounded,
        FilterTemplates = { ["minPages"] = 100 }
    }
});
```
