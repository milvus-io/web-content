# Function

Describes a function in a collection schema, such as a BM25 full-text-search or text-embedding function.

```csharp
public sealed class Function
{
    public Function(string name, FunctionType type, IEnumerable<string> inputFieldNames, IEnumerable<string> outputFieldNames, string description = "", long id = 0)

    public long Id { get; }
    public string Name { get; }
    public FunctionType Type { get; }
    public string Description { get; }
    public IList<string> InputFieldNames { get; }
    public IList<string> OutputFieldNames { get; }
    public IList<long> InputFieldIds { get; }
    public IList<long> OutputFieldIds { get; }
    public IDictionary<string, string>? Params { get; set; }
}
```

**PARAMETERS:**

- `Id` (*long*) -

    The ID of the function.

- `Name` (*string*) -

    The name of the function.

- `Type` (*FunctionType*) -

    The type of the function. See [FunctionType](FunctionType.md).

- `Description` (*string*) -

    A description of the function.

- `InputFieldNames` (*IList\<string\>*) -

    The names of the input fields.

- `OutputFieldNames` (*IList\<string\>*) -

    The names of the output fields.

- `InputFieldIds` (*IList\<long\>*) -

    The IDs of the input fields. Server-assigned, populated only by `describe_collection`; not sent on create.

- `OutputFieldIds` (*IList\<long\>*) -

    The IDs of the output fields. Server-assigned, populated only by `describe_collection`; not sent on create.

- `Params` (*IDictionary\<string, string\>?*) -

    Optional function parameters sent to the server, e.g. BM25 knn settings or, for a `TextEmbedding` function, the embedding `model_name` and related settings. Defaults to `null`.

**METHODS:**

- `Function(string name, FunctionType type, IEnumerable<string> inputFieldNames, IEnumerable<string> outputFieldNames, string description = "", long id = 0)` -

    Initializes a new instance of the `Function` class.

## Example

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Types;

using var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "localhost:19530",
    Username = "root",
    Password = "Milvus"
});

var schema = new CollectionSchema { Name = "my_collection" };
schema.Fields.Add(new FieldSchema("id", DataType.Int64, isPrimaryKey: true, autoId: true));
schema.Fields.Add(FieldSchema.CreateVarchar("text", maxLength: 1024, enableAnalyzer: true));
schema.Fields.Add(FieldSchema.CreateSparseFloatVector("sparse"));

schema.Functions.Add(new Function(
    "bm25",
    FunctionType.Bm25,
    inputFieldNames: ["text"],
    outputFieldNames: ["sparse"]));

await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = "my_collection",
    Schema = schema
});
```
