---
id: voyage-ai-ranker.md
title: "Voyage AI Ranker"
summary: "The Voyage AI Ranker leverages Voyage AI's specialized rerankers to enhance search relevance through semantic reranking. It provides high-performance reranking capabilities optimized for retrieval-augmented generation (RAG) and search applications."
beta: Milvus 2.6.x
---

# Voyage AI Ranker

The Voyage AI Ranker leverages [Voyage AI's](https://www.voyageai.com/) specialized rerankers to enhance search relevance through semantic reranking. It provides high-performance reranking capabilities optimized for retrieval-augmented generation (RAG) and search applications.

Voyage AI Ranker is particularly valuable for applications requiring:

- Advanced semantic understanding with models specifically trained for reranking tasks

- High-performance processing with optimized inference for production workloads

- Flexible truncation controls for handling diverse document lengths

- Fine-tuned performance across different model variants (rerank-2, rerank-lite, etc.)


## Prerequisites

Before implementing Voyage AI Ranker in Milvus, ensure you have:

- A Milvus collection with a `VARCHAR` field containing the text to be reranked

- A valid Voyage AI API key with access to rerankers. Sign up at [Voyage AI's platform](https://www.voyageai.com/) to obtain your API credentials. You can either:

    - Set the `VOYAGE_API_KEY` environment variable, or

    - Specify the API key directly in the ranker configuration


## Use Voyage AI Ranker

This section shows how to apply Voyage AI Ranker during search to rerank retrieved results.

The rerank function is defined and applied at search time, allowing you to enable, disable, or change reranking behavior on a per-query basis.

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

collection_name = "voyage_rerank_demo"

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
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.common.clientenum.FunctionType;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.FloatVec;
import io.milvus.v2.service.vector.response.SearchResp;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("YOUR_ZILLIZ_CLOUD_URI")
        .token("YOUR_ZILLIZ_CLOUD_TOKEN")
        .build();
MilvusClientV2 client = new MilvusClientV2(connectConfig);

String collectionName = "voyage_rerank_demo";

CreateCollectionReq.CollectionSchema schema = CreateCollectionReq.CollectionSchema.builder().build();
schema.addField(AddFieldReq.builder().fieldName("id").dataType(DataType.Int64).isPrimaryKey(true).autoID(false).build());
schema.addField(AddFieldReq.builder().fieldName("document").dataType(DataType.VarChar).maxLength(1000).build());
schema.addField(AddFieldReq.builder().fieldName("dense").dataType(DataType.FloatVector).dimension(4).build());

List<IndexParam> indexes = new ArrayList<>();
indexes.add(IndexParam.builder()
        .fieldName("dense")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build());

client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(indexes)
        .build());

Gson gson = new Gson();
List<JsonObject> data = new ArrayList<>();
int[] ids = {1, 2, 3, 4};
String[] documents = {
    "Recent renewable energy developments include improved solar efficiency.",
    "Climate policy and carbon markets have evolved rapidly in recent years.",
    "New battery technology helps stabilize wind and solar power generation.",
    "Vector databases support similarity search for machine learning applications."
};
float[][] vectors = {
    {0.10f, 0.20f, 0.30f, 0.40f},
    {0.11f, 0.19f, 0.28f, 0.39f},
    {0.90f, 0.10f, 0.05f, 0.02f},
    {0.01f, 0.02f, 0.03f, 0.04f}
};
for (int i = 0; i < ids.length; i++) {
    JsonObject row = new JsonObject();
    row.addProperty("id", ids[i]);
    row.addProperty("document", documents[i]);
    List<Float> dense = new ArrayList<>();
    for (float v : vectors[i]) {
        dense.add(v);
    }
    row.add("dense", gson.toJsonTree(dense));
    data.add(row);
}

client.insert(InsertReq.builder().collectionName(collectionName).data(data).build());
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
    // handle err
}
defer client.Close(ctx)

schema := &entity.Schema{}
schema.WithField(entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).WithIsAutoID(false))
schema.WithField(entity.NewField().WithName("document").WithDataType(entity.FieldTypeVarChar).WithMaxLength(1000))
schema.WithField(entity.NewField().WithName("dense").WithDataType(entity.FieldTypeFloatVector).WithDim(4))

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption("voyage_rerank_demo", schema).WithIndexOptions(
    milvusclient.NewCreateIndexOption("voyage_rerank_demo", "dense", index.NewAutoIndex(entity.COSINE)),
))
if err != nil {
    // handle err
}

_, err = client.Insert(ctx, milvusclient.NewColumnBasedInsertOption("voyage_rerank_demo").
    WithInt64Column("id", []int64{1, 2, 3, 4}).
    WithVarcharColumn("document", []string{
        "Recent renewable energy developments include improved solar efficiency.",
        "Climate policy and carbon markets have evolved rapidly in recent years.",
        "New battery technology helps stabilize wind and solar power generation.",
        "Vector databases support similarity search for machine learning applications.",
    }).
    WithFloatVectorColumn("dense", 4, [][]float32{
        {0.10, 0.20, 0.30, 0.40},
        {0.11, 0.19, 0.28, 0.39},
        {0.90, 0.10, 0.05, 0.02},
        {0.01, 0.02, 0.03, 0.04},
    }))
if err != nil {
    // handle err
}
```

```rust
use milvus::v2::prelude::*;

let config = ConnectConfig::new()
    .uri("YOUR_ZILLIZ_CLOUD_URI")
    .token("YOUR_ZILLIZ_CLOUD_TOKEN");
let client = ClientV2::new(&config).await?;

let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true).auto_id(false))
    .add_field(FieldSchema::new().name("document").data_type(DataType::VarChar).max_length(1000))
    .add_field(FieldSchema::new().name("dense").data_type(DataType::FloatVector).dimension(4));

client
    .create_collection(
        CreateCollectionRequest::builder()
            .collection_name("voyage_rerank_demo")
            .schema(schema)
            .index_params(vec![IndexParam::new()
                .field_name("dense")
                .index_type(IndexType::AutoIndex)
                .metric_type(MetricType::Cosine)])
            .build()?,
    )
    .await?;

client
    .insert(
        InsertRequest::builder()
            .collection_name("voyage_rerank_demo")
            .columns(vec![
                FieldData::int64("id", vec![1, 2, 3, 4]),
                FieldData::varchar("document", vec![
                    "Recent renewable energy developments include improved solar efficiency.".to_string(),
                    "Climate policy and carbon markets have evolved rapidly in recent years.".to_string(),
                    "New battery technology helps stabilize wind and solar power generation.".to_string(),
                    "Vector databases support similarity search for machine learning applications.".to_string(),
                ]),
                FieldData::float_vector("dense", vec![
                    vec![0.10, 0.20, 0.30, 0.40],
                    vec![0.11, 0.19, 0.28, 0.39],
                    vec![0.90, 0.10, 0.05, 0.02],
                    vec![0.01, 0.02, 0.03, 0.04],
                ]),
            ])
            .build()?,
    )
    .await?;
```

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <vector>
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();
auto status = client->Connect(milvus::ConnectParam("YOUR_ZILLIZ_CLOUD_URI").WithToken("YOUR_ZILLIZ_CLOUD_TOKEN"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::CollectionSchema schema("voyage_rerank_demo");
schema.AddField(milvus::FieldSchema("id", milvus::DataType::INT64).WithPrimaryKey(true).WithAutoID(false));
schema.AddField(milvus::FieldSchema("document", milvus::DataType::VARCHAR).WithMaxLength(1000));
schema.AddField(milvus::FieldSchema("dense", milvus::DataType::FLOAT_VECTOR).WithDimension(4));

milvus::CreateCollectionRequest create_request;
create_request.WithCollectionName("voyage_rerank_demo");
create_request.WithCollectionSchema(std::make_shared<milvus::CollectionSchema>(schema));
std::vector<milvus::IndexDesc> indexes;
indexes.emplace_back("dense", "dense_idx", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE);
create_request.WithIndexes(std::move(indexes));

status = client->CreateCollection(create_request);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::InsertRequest insert_request;
insert_request.WithCollectionName("voyage_rerank_demo")
    .AddRowData({{"id", 1}, {"document", "Recent renewable energy developments include improved solar efficiency."}, {"dense", std::vector<float>{0.10f, 0.20f, 0.30f, 0.40f}}})
    .AddRowData({{"id", 2}, {"document", "Climate policy and carbon markets have evolved rapidly in recent years."}, {"dense", std::vector<float>{0.11f, 0.19f, 0.28f, 0.39f}}})
    .AddRowData({{"id", 3}, {"document", "New battery technology helps stabilize wind and solar power generation."}, {"dense", std::vector<float>{0.90f, 0.10f, 0.05f, 0.02f}}})
    .AddRowData({{"id", 4}, {"document", "Vector databases support similarity search for machine learning applications."}, {"dense", std::vector<float>{0.01f, 0.02f, 0.03f, 0.04f}}});
milvus::InsertResponse insert_response;
status = client->Insert(insert_request, insert_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient, DataType, FunctionType } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({
  address: "YOUR_ZILLIZ_CLOUD_URI",
  token: "YOUR_ZILLIZ_CLOUD_TOKEN",
});

const collection_name = "voyage_rerank_demo";

await client.createCollection({
  collection_name,
  fields: [
    { name: "id", data_type: DataType.Int64, is_primary_key: true, autoID: false },
    { name: "document", data_type: DataType.VarChar, max_length: 1000 },
    { name: "dense", data_type: DataType.FloatVector, dim: 4 },
  ],
});

await client.createIndex({
  collection_name,
  field_name: "dense",
  index_type: "AUTOINDEX",
  metric_type: "COSINE",
});

const data = [
  { id: 1, document: "Recent renewable energy developments include improved solar efficiency.", dense: [0.10, 0.20, 0.30, 0.40] },
  { id: 2, document: "Climate policy and carbon markets have evolved rapidly in recent years.", dense: [0.11, 0.19, 0.28, 0.39] },
  { id: 3, document: "New battery technology helps stabilize wind and solar power generation.", dense: [0.90, 0.10, 0.05, 0.02] },
  { id: 4, document: "Vector databases support similarity search for machine learning applications.", dense: [0.01, 0.02, 0.03, 0.04] },
];
await client.insert({ collection_name, data });
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Requests.Index;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;
using System;
using System.Collections.Generic;

var config = new ConnectConfig
{
    Uri = "YOUR_ZILLIZ_CLOUD_URI",
    ApiKey = "YOUR_ZILLIZ_CLOUD_TOKEN"
};
using var client = new MilvusClientV2(config);
await client.ConnectAsync();

string collectionName = "voyage_rerank_demo";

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
  --data '{
    "collectionName": "voyage_rerank_demo",
    "schema": {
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
  --data '{
    "collectionName": "voyage_rerank_demo",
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
voyage_ranker = Function(
    name="voyage_semantic_ranker",
    input_field_names=["document"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "model",
        "provider": "voyageai",
        "model_name": "rerank-2.5",
        "queries": ["renewable energy developments"],
        "truncation": True,
        "credential": "voyage_apikey",
    }
)
```

```java
Map<String, String> params = new HashMap<>();
params.put("reranker", "model");
params.put("provider", "voyageai");
params.put("model_name", "rerank-2.5");
params.put("queries", "[\"renewable energy developments\"]");
params.put("truncation", "true");
params.put("credential", "voyage_apikey");

CreateCollectionReq.Function voyage_ranker = CreateCollectionReq.Function.builder()
        .name("voyage_semantic_ranker")
        .functionType(FunctionType.RERANK)
        .inputFieldNames(Arrays.asList("document"))
        .params(params)
        .build();
```

```go
voyage_ranker := entity.NewFunction().
    WithName("voyage_semantic_ranker").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("document").
    WithParam("reranker", "model").
    WithParam("provider", "voyageai").
    WithParam("model_name", "rerank-2.5").
    WithParam("queries", []string{"renewable energy developments"}).
    WithParam("truncation", true)
voyage_ranker.WithParam("credential", "voyage_apikey")
```

```rust
let voyage_ranker = Function::new()
    .name("voyage_semantic_ranker")
    .function_type(FunctionType::Rerank)
    .input_fields(["document"])
    .param("reranker", "model")
    .param("provider", "voyageai")
    .param("model_name", "rerank-2.5")
    .param("queries", "[\"renewable energy developments\"]")
    .param("truncation", "true")
    .param("credential", "voyage_apikey");
```

```cpp
milvus::FunctionPtr voyage_ranker = std::make_shared<milvus::Function>(
    "voyage_semantic_ranker", milvus::FunctionType::RERANK);
voyage_ranker->AddInputFieldName("document");
voyage_ranker->AddParam("reranker", "model");
voyage_ranker->AddParam("provider", "voyageai");
voyage_ranker->AddParam("model_name", "rerank-2.5");
voyage_ranker->AddParam("queries", "[\"renewable energy developments\"]");
voyage_ranker->AddParam("truncation", "true");
voyage_ranker->AddParam("credential", "voyage_apikey");
```

```javascript
const voyage_ranker = {
  name: "voyage_semantic_ranker",
  type: FunctionType.RERANK,
  input_field_names: ["document"],
  params: {
    reranker: "model",
    provider: "voyageai",
    model_name: "rerank-2.5",
    queries: ["renewable energy developments"],
    truncation: true,
    credential: "voyage_apikey",
  },
};
```

```csharp
var voyageRanker = new ModelRerank("voyage_semantic_ranker")
    .WithProvider("voyageai")
    .WithQueries(new[] { "renewable energy developments" });
voyageRanker.InputFieldNames.Add("document");
voyageRanker.Params["model_name"] = "rerank-2.5";
voyageRanker.Params["credential"] = "voyage_apikey";
```

```bash
# Note: The RESTful API defines the rerank function inline in the search
# request via the "functionScore" field; there is no separate "define
# function" step for the RESTful API.
```

### Voyage AI ranker-specific parameters

The following parameters are specific to the Voyage AI ranker:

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
     <td><p><code>"voyageai"</code></p></td>
   </tr>
   <tr>
     <td><p><code>model_name</code></p></td>
     <td><p>Yes</p></td>
     <td><p>The Voyage AI reranker to use from supported models on Voyage AI platform.</p><p>For a list of rerankers available, refer to <a href="https://docs.voyageai.com/docs/reranker">Voyage AI</a><a href="https://docs.voyageai.com/docs/reranker"> documentation</a>.</p></td>
     <td><p><code>"rerank-2.5"</code></p></td>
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
     <td><p><code>truncation</code></p></td>
     <td><p>No</p></td>
     <td><p>Whether to truncate the input to satisfy the "context length limit" on the query and the documents.</p><ul><li><p>If <code>True</code>, the query and documents will be truncated to fit within the context length limit, before processed by the reranker model.</p></li><li><p>If <code>False</code>, an error will be raised when the query exceeds 8,000 tokens for <code>rerank-2.5</code> and <code>rerank-2.5-lite</code>; 4,000 tokens for <code>rerank-2</code>; 2,000 tokens <code>rerank-2-lite</code> and <code>rerank-1</code>; and 1,000 tokens for <code>rerank-lite-1</code>, or the sum of the number of tokens in the query and the number of tokens in any single document exceeds 16,000 for <code>rerank-2</code>; 8,000 for <code>rerank-2-lite</code> and <code>rerank-1</code>; and 4,000 for <code>rerank-lite-1</code>.</p></li></ul></td>
     <td><p><code>True</code> (default) or <code>False</code></p></td>
   </tr>
   <tr>
     <td><p><code>credential</code></p></td>
     <td><p>No</p></td>
     <td><p>Authentication credential for accessing Voyage AI API services. If not specified, the system will look for the <code>VOYAGE_API_KEY</code> environment variable.</p></td>
     <td><p><em>"your-voyage-api-key"</em></p></td>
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
    ranker=voyage_ranker,
)

print(results)
```

```java
List<Float> queryVector = Arrays.asList(0.12f, 0.21f, 0.29f, 0.41f);

SearchReq searchReq = SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new FloatVec(queryVector)))
        .annsField("dense")
        .topK(3)
        .outputFields(Arrays.asList("document"))
        .ranker(voyage_ranker)
        .build();

SearchResp results = client.search(searchReq);
System.out.println(results.getSearchResults());
```

```go
query_vector := entity.FloatVector{0.12, 0.21, 0.29, 0.41}

results, err := client.Search(ctx, milvusclient.NewSearchOption("voyage_rerank_demo", 3,
    []entity.Vector{query_vector}).
    WithANNSField("dense").
    WithOutputFields("document").
    WithFunctionReranker(voyage_ranker))
if err != nil {
    // handle err
}

fmt.Println(results)
```

```rust
let query_vector = vec![0.12, 0.21, 0.29, 0.41];

let results = client
    .search(
        SearchRequest::builder()
            .collection_name("voyage_rerank_demo")
            .vector_field("dense")
            .vectors(SearchVectors::Float(vec![query_vector]))
            .limit(3)
            .output_fields(["document"])
            .rerank(FunctionScore::new().add_function(voyage_ranker))
            .build()?,
    )
    .await?;

println!("{results:?}");
```

```cpp
std::vector<float> query_vector = {0.12f, 0.21f, 0.29f, 0.41f};

milvus::SearchRequest search_request;
search_request.WithCollectionName("voyage_rerank_demo")
    .WithLimit(3)
    .WithAnnsField("dense")
    .WithOutputFields({"document"});
search_request.AddFloatVector(query_vector);

milvus::FunctionScorePtr function_score = std::make_shared<milvus::FunctionScore>();
function_score->AddFunction(voyage_ranker);
search_request.WithRerank(function_score);
milvus::SearchResponse search_response;
status = client->Search(search_request, search_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
const query_vector = [0.12, 0.21, 0.29, 0.41];

const results = await client.search({
  collection_name,
  vector: query_vector,
  anns_field: "dense",
  limit: 3,
  output_fields: ["document"],
  rerank: voyage_ranker,
});

console.log(results);
```

```csharp
var voyageRanker = new ModelRerank("voyage_semantic_ranker")
    .WithProvider("voyageai")
    .WithQueries(new[] { "renewable energy developments" });
voyageRanker.InputFieldNames.Add("document");

var queryVector = new ReadOnlyMemory<float>(new[] { 0.12f, 0.21f, 0.29f, 0.41f });

SearchResp results = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    Vectors = [queryVector],
    VectorFieldName = "dense",
    Limit = 3,
    Parameters = new SearchParameters
    {
        OutputFields = { "document" },
        FunctionScoreReranker = voyageRanker
    }
});
Console.WriteLine(results);
```

```bash
curl --request POST \
  --url "https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/entities/search" \
  --header "Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "collectionName": "voyage_rerank_demo",
    "data": [[0.12, 0.21, 0.29, 0.41]],
    "annsField": "dense",
    "limit": 3,
    "outputFields": ["document"],
    "functionScore": {
      "functions": [
        {
          "name": "voyage_semantic_ranker",
          "type": "Rerank",
          "inputFieldNames": ["document"],
          "outputFieldNames": [],
          "params": {
            "reranker": "model",
            "provider": "voyageai",
            "model_name": "rerank-2.5",
            "queries": ["renewable energy developments"],
            "truncation": true,
            "credential": "YOUR_VOYAGE_API_KEY"
          }
        }
      ],
      "params": {}
    }
  }'
```

During this search:

1. Candidates are retrieved using vector search.

1. Voyage AI Ranker evaluates semantic relevance for each candidate.

1. The result set is reordered before being returned.

## Next steps

Voyage AI Ranker can also be used with hybrid search.

Search and hybrid search apply the ranker in the same manner:

In both cases, you pass the rerank function via the `ranker` parameter at search time.

For details, see [Multi-Vector Hybrid Search](multi-vector-search.md).
