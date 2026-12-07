---
id: cohere-ranker.md
title: "Cohere Ranker"
summary: "The Cohere Ranker leverages Cohere's powerful rerank models to enhance search relevance through semantic reranking. It provides enterprise-grade reranking capabilities with robust API infrastructure and optimized performance for production environments."
beta: Milvus 2.6.x
---

# Cohere Ranker

The Cohere Ranker leverages [Cohere's](https://cohere.com/) powerful rerank models to enhance search relevance through semantic reranking. It provides enterprise-grade reranking capabilities with robust API infrastructure and optimized performance for production environments.

Cohere Ranker is particularly valuable for applications requiring:

- High-quality semantic understanding with state-of-the-art rerank models

- Enterprise-grade reliability and scalability for production workloads

- Multilingual reranking capabilities across diverse content types

- Consistent API performance with built-in rate limiting and error handling


## Prerequisites

Before implementing Cohere Ranker in Milvus, ensure you have:

- A Milvus collection with a `VARCHAR` field containing the text to be reranked

- A valid Cohere API key with access to reranking models. Sign up at [Cohere's platform](https://dashboard.cohere.com/) to obtain your API credentials. You can either:

    - Set the `COHERE_API_KEY` environment variable, or

    - Specify the API key directly in the `credential` of the [ranker configuration](cohere-ranker.md#Define-the-rerank-function)


## Use Cohere Ranker

This section shows how to apply Cohere Ranker during search to rerank retrieved results.

Cohere Ranker is defined and applied at search time, allowing you to enable or disable reranking per query.

### Preparations

The following setup prepares a collection and sample data for search and reranking.

<details>

<summary><strong>Prepare a collection with sample data</strong></summary>

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
from pymilvus import MilvusClient, DataType, Function, FunctionType

client = MilvusClient(
    uri="YOUR_ZILLIZ_CLOUD_URI",
    token="YOUR_ZILLIZ_CLOUD_TOKEN",
)

collection_name = "cohere_rerank_demo"

# Define collection schema
schema = client.create_schema()

schema.add_field("id", DataType.INT64, is_primary=True, auto_id=False)
schema.add_field("document", DataType.VARCHAR, max_length=1000)
schema.add_field("dense", DataType.FLOAT_VECTOR, dim=4)

# Configure index
index_params = client.prepare_index_params()

index_params.add_index(
    field_name="dense",
    index_type="AUTOINDEX",
    metric_type="COSINE"
)

# Create collection
client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params
)

# Insert sample data
data = [
    {
        "id": 1,
        "document": "Recent renewable energy developments include improved solar efficiency.",
        "dense": [0.10, 0.20, 0.30, 0.40],
    },
    {
        "id": 2,
        "document": "Climate policy and carbon markets have evolved rapidly in recent years.",
        "dense": [0.11, 0.19, 0.28, 0.39],
    },
    {
        "id": 3,
        "document": "New battery technology helps stabilize wind and solar power generation.",
        "dense": [0.90, 0.10, 0.05, 0.02],
    },
    {
        "id": 4,
        "document": "Vector databases support similarity search for machine learning applications.",
        "dense": [0.01, 0.02, 0.03, 0.04],
    },
]

client.insert(collection_name, data)
```

```java
import io.milvus.common.clientenum.FunctionType;
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.FloatVec;
import io.milvus.v2.service.vector.response.SearchResp;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("YOUR_ZILLIZ_CLOUD_URI")
        .token("YOUR_ZILLIZ_CLOUD_TOKEN")
        .build();
MilvusClientV2 client = new MilvusClientV2(connectConfig);

String collectionName = "cohere_rerank_demo";

// Define collection schema
CreateCollectionReq.CollectionSchema schema = client.createSchema();
schema.addField(AddFieldReq.builder().fieldName("id").dataType(DataType.Int64).isPrimaryKey(true).autoID(false).build());
schema.addField(AddFieldReq.builder().fieldName("document").dataType(DataType.VarChar).maxLength(1000).build());
schema.addField(AddFieldReq.builder().fieldName("dense").dataType(DataType.FloatVector).dimension(4).build());

// Configure index
IndexParam indexParam = IndexParam.builder()
        .fieldName("dense")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();

// Create collection
client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(Collections.singletonList(indexParam))
        .build());

// Insert sample data
Gson gson = new Gson();
List<JsonObject> data = Arrays.asList(
        gson.fromJson("{\"id\": 1, \"document\": \"Recent renewable energy developments include improved solar efficiency.\", \"dense\": [0.10, 0.20, 0.30, 0.40]}", JsonObject.class),
        gson.fromJson("{\"id\": 2, \"document\": \"Climate policy and carbon markets have evolved rapidly in recent years.\", \"dense\": [0.11, 0.19, 0.28, 0.39]}", JsonObject.class),
        gson.fromJson("{\"id\": 3, \"document\": \"New battery technology helps stabilize wind and solar power generation.\", \"dense\": [0.90, 0.10, 0.05, 0.02]}", JsonObject.class),
        gson.fromJson("{\"id\": 4, \"document\": \"Vector databases support similarity search for machine learning applications.\", \"dense\": [0.01, 0.02, 0.03, 0.04]}", JsonObject.class)
);

client.insert(InsertReq.builder()
        .collectionName(collectionName)
        .data(data)
        .build());
```

```go
import (
    "context"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: "YOUR_ZILLIZ_CLOUD_URI",
    APIKey:  "YOUR_ZILLIZ_CLOUD_TOKEN",
})
if err != nil {
    panic(err)
}

collectionName := "cohere_rerank_demo"

// Define collection schema
schema := entity.NewSchema().WithName(collectionName).WithField(
    entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).WithIsAutoID(false),
).WithField(
    entity.NewField().WithName("document").WithDataType(entity.FieldTypeVarChar).WithMaxLength(1000),
).WithField(
    entity.NewField().WithName("dense").WithDataType(entity.FieldTypeFloatVector).WithDim(4),
)

// Configure index and create collection
err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(collectionName, schema).WithIndexOptions(
    milvusclient.NewCreateIndexOption(collectionName, "dense", index.NewAutoIndex(entity.COSINE)),
))
if err != nil {
    panic(err)
}

// Insert sample data
_, err = client.Insert(ctx, milvusclient.NewRowBasedInsertOption(collectionName,
    map[string]any{"id": int64(1), "document": "Recent renewable energy developments include improved solar efficiency.", "dense": []float32{0.10, 0.20, 0.30, 0.40}},
    map[string]any{"id": int64(2), "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": []float32{0.11, 0.19, 0.28, 0.39}},
    map[string]any{"id": int64(3), "document": "New battery technology helps stabilize wind and solar power generation.", "dense": []float32{0.90, 0.10, 0.05, 0.02}},
    map[string]any{"id": int64(4), "document": "Vector databases support similarity search for machine learning applications.", "dense": []float32{0.01, 0.02, 0.03, 0.04}},
))
if err != nil {
    panic(err)
}
```

```rust
use milvus::v2::prelude::*;
use serde_json;

let client = ClientV2::new(&ConnectConfig::new().uri("YOUR_ZILLIZ_CLOUD_URI").token("YOUR_ZILLIZ_CLOUD_TOKEN")).await?;

let collection_name = "cohere_rerank_demo";

// Define collection schema
let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true).auto_id(false))
    .add_field(FieldSchema::new().name("document").data_type(DataType::VarChar).max_length(1000))
    .add_field(FieldSchema::new().name("dense").data_type(DataType::FloatVector).dimension(4));

// Configure index and create collection
let index_param = IndexParam::new()
    .field_name("dense")
    .index_type(IndexType::AutoIndex)
    .metric_type(MetricType::Cosine);

client.create_collection(
    CreateCollectionRequest::builder()
        .collection_name(collection_name)
        .schema(schema)
        .index_param(index_param)
        .build()?,
).await?;

// Insert sample data
let rows = vec![
    serde_json::json!({"id": 1, "document": "Recent renewable energy developments include improved solar efficiency.", "dense": [0.10, 0.20, 0.30, 0.40]}),
    serde_json::json!({"id": 2, "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": [0.11, 0.19, 0.28, 0.39]}),
    serde_json::json!({"id": 3, "document": "New battery technology helps stabilize wind and solar power generation.", "dense": [0.90, 0.10, 0.05, 0.02]}),
    serde_json::json!({"id": 4, "document": "Vector databases support similarity search for machine learning applications.", "dense": [0.01, 0.02, 0.03, 0.04]}),
];

client.insert(
    InsertRequest::builder()
        .collection_name(collection_name)
        .rows(rows)
        .build()?,
).await?;
```

```cpp
#include <iostream>
#include <string>
#include <vector>
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();
auto status = client->Connect(milvus::ConnectParam("YOUR_ZILLIZ_CLOUD_URI").WithToken("YOUR_ZILLIZ_CLOUD_TOKEN"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

std::string collection_name = "cohere_rerank_demo";

// Define collection schema
auto schema = std::make_shared<milvus::CollectionSchema>();
schema->AddField(milvus::FieldSchema("id", milvus::DataType::INT64, "", true, false));
schema->AddField(milvus::FieldSchema("document", milvus::DataType::VARCHAR, "").WithMaxLength(1000));
schema->AddField(milvus::FieldSchema("dense", milvus::DataType::FLOAT_VECTOR, "").WithDimension(4));

// Configure index and create collection
milvus::IndexDesc index_desc("dense", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE);
std::vector<milvus::IndexDesc> indexes;
indexes.emplace_back(std::move(index_desc));

status = client->CreateCollection(
    milvus::CreateCollectionRequest().WithCollectionName(collection_name).WithCollectionSchema(schema).WithIndexes(std::move(indexes)));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Insert sample data
milvus::EntityRows rows;
rows.emplace_back(milvus::EntityRow{{"id", 1}, {"document", "Recent renewable energy developments include improved solar efficiency."}, {"dense", std::vector<float>{0.10f, 0.20f, 0.30f, 0.40f}}});
rows.emplace_back(milvus::EntityRow{{"id", 2}, {"document", "Climate policy and carbon markets have evolved rapidly in recent years."}, {"dense", std::vector<float>{0.11f, 0.19f, 0.28f, 0.39f}}});
rows.emplace_back(milvus::EntityRow{{"id", 3}, {"document", "New battery technology helps stabilize wind and solar power generation."}, {"dense", std::vector<float>{0.90f, 0.10f, 0.05f, 0.02f}}});
rows.emplace_back(milvus::EntityRow{{"id", 4}, {"document", "Vector databases support similarity search for machine learning applications."}, {"dense", std::vector<float>{0.01f, 0.02f, 0.03f, 0.04f}}});
milvus::InsertResponse resp;
status = client->Insert(
    milvus::InsertRequest().WithCollectionName(collection_name).WithRowsData(std::move(rows)), resp);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient, DataType, FunctionType } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({ address: "YOUR_ZILLIZ_CLOUD_URI", token: "YOUR_ZILLIZ_CLOUD_TOKEN" });

const collection_name = "cohere_rerank_demo";

// Define collection schema
const schema = [
    { name: "id", data_type: DataType.Int64, is_primary_key: true },
    { name: "document", data_type: DataType.VarChar, max_length: 1000 },
    { name: "dense", data_type: DataType.FloatVector, dim: 4 },
];

// Configure index
const index_params = { field_name: "dense", index_type: "AUTOINDEX", metric_type: "COSINE" };

// Create collection
await client.createCollection({
    collection_name: collection_name,
    fields: schema,
});

await client.createIndex({
    collection_name: collection_name,
    ...index_params,
});

// Insert sample data
const data = [
    { id: 1, document: "Recent renewable energy developments include improved solar efficiency.", dense: [0.10, 0.20, 0.30, 0.40] },
    { id: 2, document: "Climate policy and carbon markets have evolved rapidly in recent years.", dense: [0.11, 0.19, 0.28, 0.39] },
    { id: 3, document: "New battery technology helps stabilize wind and solar power generation.", dense: [0.90, 0.10, 0.05, 0.02] },
    { id: 4, document: "Vector databases support similarity search for machine learning applications.", dense: [0.01, 0.02, 0.03, 0.04] },
];

await client.insert({
    collection_name: collection_name,
    data: data,
});
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Requests.Index;
using Milvus.Client.V2.Types;

var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "YOUR_ZILLIZ_CLOUD_URI",
    Username = "YOUR_ZILLIZ_CLOUD_TOKEN"
});

string collectionName = "cohere_rerank_demo";

// Define collection schema
var schema = new CollectionSchema { Name = collectionName };
schema.Fields.Add(new FieldSchema("id", DataType.Int64, isPrimaryKey: true));
schema.Fields.Add(new FieldSchema("document", DataType.VarChar) { MaxLength = 1000 });
schema.Fields.Add(FieldSchema.CreateFloatVector("dense", 4));

// Configure index and create collection
await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    Indexes = [new IndexParam("dense", null, IndexType.AutoIndex, MetricType.Cosine)]
});

// Insert sample data
var data = new List<IDictionary<string, object?>>
{
    new Dictionary<string, object?> { ["id"] = 1L, ["document"] = "Recent renewable energy developments include improved solar efficiency.", ["dense"] = new[] { 0.10f, 0.20f, 0.30f, 0.40f } },
    new Dictionary<string, object?> { ["id"] = 2L, ["document"] = "Climate policy and carbon markets have evolved rapidly in recent years.", ["dense"] = new[] { 0.11f, 0.19f, 0.28f, 0.39f } },
    new Dictionary<string, object?> { ["id"] = 3L, ["document"] = "New battery technology helps stabilize wind and solar power generation.", ["dense"] = new[] { 0.90f, 0.10f, 0.05f, 0.02f } },
    new Dictionary<string, object?> { ["id"] = 4L, ["document"] = "Vector databases support similarity search for machine learning applications.", ["dense"] = new[] { 0.01f, 0.02f, 0.03f, 0.04f } },
};
await client.InsertAsync(new InsertReq { CollectionName = collectionName, RowsData = data });
```

```bash
curl --request POST \
--url "https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/collections/create" \
--header "Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "cohere_rerank_demo",
    "schema": {
        "autoId": false,
        "fields": [
            {"fieldName": "id", "dataType": "Int64", "isPrimary": true},
            {"fieldName": "document", "dataType": "VarChar", "elementTypeParams": {"max_length": 1000}},
            {"fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": {"dim": 4}}
        ]
    },
    "indexParams": [
        {"fieldName": "dense", "indexType": "AUTOINDEX", "metricType": "COSINE"}
    ]
}'

curl --request POST \
--url "https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/entities/insert" \
--header "Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "cohere_rerank_demo",
    "data": [
        {"id": 1, "document": "Recent renewable energy developments include improved solar efficiency.", "dense": [0.10, 0.20, 0.30, 0.40]},
        {"id": 2, "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": [0.11, 0.19, 0.28, 0.39]},
        {"id": 3, "document": "New battery technology helps stabilize wind and solar power generation.", "dense": [0.90, 0.10, 0.05, 0.02]},
        {"id": 4, "document": "Vector databases support similarity search for machine learning applications.", "dense": [0.01, 0.02, 0.03, 0.04]}
    ]
}'
```

</details>


### Define the rerank function

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
cohere_ranker = Function(
    name="cohere_semantic_ranker",
    input_field_names=["document"],
    # highlight-next-line
    function_type=FunctionType.RERANK,
    params={
        "reranker": "model",
        "provider": "cohere",
        "model_name": "rerank-english-v3.0",
        "queries": ["renewable energy developments"],
        "credential": "cohere_apikey",
    }
)
```

```java
CreateCollectionReq.Function cohere_ranker = CreateCollectionReq.Function.builder()
        .name("cohere_semantic_ranker")
        .functionType(FunctionType.RERANK)
        .inputFieldNames(Collections.singletonList("document"))
        .param("reranker", "model")
        .param("provider", "cohere")
        .param("model_name", "rerank-english-v3.0")
        .param("queries", "[\"renewable energy developments\"]")
        .param("credential", "cohere_apikey")
        .build();
```

```go
cohere_ranker := entity.NewFunction().
    WithName("cohere_semantic_ranker").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("document").
    WithParam("reranker", "model").
    WithParam("provider", "cohere").
    WithParam("model_name", "rerank-english-v3.0").
    WithParam("queries", []string{"renewable energy developments"})
cohere_ranker.WithParam("credential", "cohere_apikey")
```

```rust
let cohere_ranker = FunctionScore::new().add_function(
    Function::new()
        .name("cohere_semantic_ranker")
        .function_type(FunctionType::Rerank)
        .input_fields(["document"])
        .param("reranker", "model")
        .param("provider", "cohere")
        .param("model_name", "rerank-english-v3.0")
        .param("queries", "[\"renewable energy developments\"]")
        .param("credential", "cohere_apikey")
);
```

```cpp
auto cohere_ranker = std::make_shared<milvus::FunctionScore>();
auto cohere_function = std::make_shared<milvus::Function>("cohere_semantic_ranker", milvus::FunctionType::RERANK);
cohere_function->AddInputFieldName("document");
cohere_function->AddParam("reranker", "model");
cohere_function->AddParam("provider", "cohere");
cohere_function->AddParam("model_name", "rerank-english-v3.0");
cohere_function->AddParam("queries", "[\"renewable energy developments\"]");
cohere_function->AddParam("credential", "cohere_apikey");
cohere_ranker->AddFunction(cohere_function);
```

```javascript
const cohere_ranker = {
    name: "cohere_semantic_ranker",
    type: FunctionType.RERANK,
    input_field_names: ["document"],
    params: {
        reranker: "model",
        provider: "cohere",
        model_name: "rerank-english-v3.0",
        queries: ["renewable energy developments"],
        credential: "cohere_apikey",
    },
};
```

```csharp
var cohereRanker = new ModelRerank("cohere_semantic_ranker")
    .WithProvider("cohere")
    .WithQueries(new[] { "renewable energy developments" });
cohereRanker.InputFieldNames.Add("document");
cohereRanker.Params["model_name"] = "rerank-english-v3.0";
cohereRanker.Params["credential"] = "cohere_apikey";
```

```bash
# The rerank function is defined at search time in the RESTful API.
# Pass it inline as the "functionScore" parameter of the /v2/vectordb/entities/search request (see the next section).
```

### Cohere ranker-specific parameters

The following parameters are specific to the Cohere ranker:

<table>
   <tr>
     <th><p><strong>Parameter</strong></p></th>
     <th><p><strong>Required?</strong></p></th>
     <th><p><strong>Description</strong></p></th>
     <th><p><strong>Value / Example</strong></p></th>
   </tr>
   <tr>
     <td><p><code>reranker</code></p></td>
     <td><p>Yes</p></td>
     <td><p>Must be set to <code>"model"</code> to enable model reranking.</p></td>
     <td><p><code>"model"</code></p></td>
   </tr>
   <tr>
     <td><p><code>provider</code></p></td>
     <td><p>Yes</p></td>
     <td><p>The model service provider to use for reranking.</p></td>
     <td><p><code>"cohere"</code></p></td>
   </tr>
   <tr>
     <td><p><code>model_name</code></p></td>
     <td><p>Yes</p></td>
     <td><p>The Cohere rerank model to use from supported models on Cohere platform.</p><p>For a list of rerank models available, refer to <a href="https://docs.cohere.com/docs/rerank">Cohere documentation</a>.</p></td>
     <td><p><code>"rerank-english-v3.0"</code>, <code>"rerank-multilingual-v3.0"</code></p></td>
   </tr>
   <tr>
     <td><p><code>queries</code></p></td>
     <td><p>Yes</p></td>
     <td><p>List of query strings used by the rerank model to calculate relevance scores. The number of query strings must match exactly the number of queries in your search operation (even when using query vectors instead of text), otherwise an error will be reported.</p></td>
     <td><p><em>["search query"]</em></p></td>
   </tr>
   <tr>
     <td><p><code>max_client_batch_size</code></p></td>
     <td><p>No</p></td>
     <td><p>Since model services may not process all data at once, this sets the batch size for accessing the model service in multiple requests.</p></td>
     <td><p><code>128</code> (default)</p></td>
   </tr>
   <tr>
     <td><p><code>max_tokens_per_doc</code></p></td>
     <td><p>No</p></td>
     <td><p>Maximum number of tokens per document. Long documents will be automatically truncated to the specified number of tokens.</p></td>
     <td><p><code>4096</code> (default)</p></td>
   </tr>
   <tr>
     <td><p><code>credential</code></p></td>
     <td><p>No</p></td>
     <td><p>Authentication credential for accessing Cohere API services. If not specified, the system will look for the <code>COHERE_API_KEY</code> environment variable.</p></td>
     <td><p><em>"your-cohere-api-key"</em></p></td>
   </tr>
</table>

<div class="alert note">

For general parameters shared across all model rankers (e.g., `provider`, `queries`), refer to [Create a model ranker](model-ranker-overview.md#Create-a-model-ranker).

</div>



### Search with the rerank function

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>

```python
query_vector = [0.12, 0.21, 0.29, 0.41]

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="dense",
    limit=3,
    output_fields=["document"],
    # highlight-next-line
    ranker=cohere_ranker,
)

print(results)
```

```java
String collectionName = "cohere_rerank_demo";

CreateCollectionReq.Function cohere_ranker = CreateCollectionReq.Function.builder()
        .name("cohere_semantic_ranker")
        .functionType(FunctionType.RERANK)
        .inputFieldNames(Collections.singletonList("document"))
        .param("reranker", "model")
        .param("provider", "cohere")
        .param("model_name", "rerank-english-v3.0")
        .param("queries", "[\"renewable energy developments\"]")
        .param("credential", "cohere_apikey")
        .build();

List<Float> queryVector = Arrays.asList(0.12f, 0.21f, 0.29f, 0.41f);

SearchResp searchResp = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new FloatVec(queryVector)))
        .annsField("dense")
        .topK(3)
        .outputFields(Collections.singletonList("document"))
        // highlight-next-line
        .ranker(cohere_ranker)
        .build());

System.out.println(searchResp.getSearchResults());
```

```go
collectionName := "cohere_rerank_demo"

cohere_ranker := entity.NewFunction().
    WithName("cohere_semantic_ranker").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("document").
    WithParam("reranker", "model").
    WithParam("provider", "cohere").
    WithParam("model_name", "rerank-english-v3.0").
    WithParam("queries", []string{"renewable energy developments"})
cohere_ranker.WithParam("credential", "cohere_apikey")

query_vector := entity.FloatVector{0.12, 0.21, 0.29, 0.41}

results, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 3, []entity.Vector{query_vector}).
    WithANNSField("dense").
    WithOutputFields("document").
    // highlight-next-line
    WithFunctionReranker(cohere_ranker))
if err != nil {
    panic(err)
}

for _, result := range results {
    fmt.Println(result)
}
```

```rust
let collection_name = "cohere_rerank_demo";

let cohere_ranker = FunctionScore::new().add_function(
    Function::new()
        .name("cohere_semantic_ranker")
        .function_type(FunctionType::Rerank)
        .input_fields(["document"])
        .param("reranker", "model")
        .param("provider", "cohere")
        .param("model_name", "rerank-english-v3.0")
        .param("queries", "[\"renewable energy developments\"]")
        .param("credential", "cohere_apikey")
);

let query_vector = vec![0.12f32, 0.21, 0.29, 0.41];

let response = client.search(
    SearchRequest::builder()
        .collection_name(collection_name)
        .vector_field("dense")
        .vectors(SearchVectors::Float(vec![query_vector]))
        .limit(3)
        .output_fields(["document"])
        // highlight-next-line
        .rerank(cohere_ranker)
        .build()?,
).await?;

println!("{:?}", response);
```

```cpp
std::string collection_name = "cohere_rerank_demo";

auto cohere_ranker = std::make_shared<milvus::FunctionScore>();
auto cohere_function = std::make_shared<milvus::Function>("cohere_semantic_ranker", milvus::FunctionType::RERANK);
cohere_function->AddInputFieldName("document");
cohere_function->AddParam("reranker", "model");
cohere_function->AddParam("provider", "cohere");
cohere_function->AddParam("model_name", "rerank-english-v3.0");
cohere_function->AddParam("queries", "[\"renewable energy developments\"]");
cohere_function->AddParam("credential", "cohere_apikey");
cohere_ranker->AddFunction(cohere_function);

std::vector<float> query_vector = {0.12f, 0.21f, 0.29f, 0.41f};

milvus::SearchRequest request = milvus::SearchRequest()
    .WithCollectionName(collection_name)
    .WithRerank(cohere_ranker)
    .WithLimit(3)
    .WithAnnsField("dense")
    .AddOutputField("document")
    .AddFloatVector(query_vector);

milvus::SearchResponse response;
auto status = client->Search(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::EntityRows output_rows;
status = response.Results().Results().at(0).OutputRows(output_rows);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
for (const auto& row : output_rows) {
    std::cout << row << std::endl;
}
```

```javascript
const collection_name = "cohere_rerank_demo";

const cohere_ranker = {
    name: "cohere_semantic_ranker",
    type: FunctionType.RERANK,
    input_field_names: ["document"],
    params: {
        reranker: "model",
        provider: "cohere",
        model_name: "rerank-english-v3.0",
        queries: ["renewable energy developments"],
        credential: "cohere_apikey",
    },
};

const query_vector = [0.12, 0.21, 0.29, 0.41];

const results = await client.search({
    collection_name: collection_name,
    data: [query_vector],
    anns_field: "dense",
    limit: 3,
    output_fields: ["document"],
    // highlight-next-line
    rerank: cohere_ranker,
});

console.log(results);
```

```csharp
// Execute search with the Cohere rerank function
var queryVector = new ReadOnlyMemory<float>(new float[] { 0.12f, 0.21f, 0.29f, 0.41f }); // Replace with your query vector

SearchResp results = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    Vectors = [queryVector],
    VectorFieldName = "dense",
    Limit = 3,
    Parameters = new SearchParameters
    {
        OutputFields = { "document" },
        FunctionScoreReranker = cohereRanker
    }
});
```

```bash
curl --request POST \
--url "https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/entities/search" \
--header "Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "cohere_rerank_demo",
    "data": [[0.12, 0.21, 0.29, 0.41]],
    "annsField": "dense",
    "limit": 3,
    "outputFields": ["document"],
    "functionScore": {
        "functions": [
            {
                "name": "cohere_semantic_ranker",
                "type": "Rerank",
                "inputFieldNames": ["document"],
                "params": {
                    "reranker": "model",
                    "provider": "cohere",
                    "model_name": "rerank-english-v3.0",
                    "queries": ["renewable energy developments"],
                    "credential": "cohere_apikey"
                }
            }
        ]
    }
}'
```

During this search:

1. Milvus retrieves candidates using vector search.

1. Cohere Ranker evaluates semantic relevance for each candidate.

1. The result set is reordered before being returned.


## Next steps

Cohere Ranker can also be used with hybrid search.

Search and hybrid search apply the ranker in the same manner.

In both cases, you pass the rerank function via the `ranker` parameter at search time.

For details, see [Multi-Vector Hybrid Search](multi-vector-search.md).
