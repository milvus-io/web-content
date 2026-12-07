---
id: hugging-face-ranker.md
title: "Hugging Face Ranker"
summary: "This topic describes how to rerank Milvus search results with hosted Hugging Face sentence-similarity models."
beta: Milvus v2.6.20+
---

# Hugging Face Ranker

Vector search orders results by vector distance, but the initial order may not reflect how well each candidate's text answers the query. Hugging Face Ranker sends query and candidate text to hosted [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers/index) and uses `sentence-similarity` scores to reorder the candidates returned by Milvus.

This integration uses the hosted Hugging Face router. To rerank with a separately deployed Text Embeddings Inference (TEI) service, see [TEI Ranker](tei-ranker.md).

## Limits

- The Function must reference exactly one non-nullable `VARCHAR` field in `input_field_names`.
- The number of strings in `queries` must equal the number of search queries (`nq`).

## How it works

![Hugging Face Ranker workflow](../../../../../assets/hugging-face-ranker-flow.png)

Hugging Face Ranker runs after the initial vector search:

1. **Retrieve candidate entities.** Milvus searches the configured vector field and collects candidate entities.
1. **Prepare text for reranking.** The Function reads query text from `params.queries` and candidate text from the `VARCHAR` field specified in `input_field_names`.
1. **Request similarity scores.** Milvus sends the query as `source_sentence` and the candidate texts as `sentences` through `hf-inference` to the Hugging Face `sentence-similarity` pipeline.
1. **Rerank the candidates.** Hugging Face returns one score per candidate. Milvus orders candidates from highest to lowest score and returns the reranked results.

**How similarity scores are calculated**

![How Hugging Face Ranker calculates similarity scores](../../../../../assets/hugging-face-ranker-scoring.png)

The Hugging Face model calculates the scores in three stages:

1. **Prepare the text inputs.** The Ranker reads the query text from `params.queries` and candidate text from the configured `VARCHAR` field.
1. **Create separate model representations.** Milvus sends the query as `source_sentence` and candidate texts as `sentences`. The model internally encodes the query and each candidate separately.
1. **Compare and return scores.** The model compares the query representation with each candidate representation and returns one similarity score per candidate.

The embeddings or representations used by the Hugging Face model are intermediate model processing. Hugging Face returns scores, not vectors. Initial vector retrieval and model reranking therefore use separate representations and may use different models.


## Before you start

Before using Hugging Face Ranker, ensure that you have:

- Milvus 2.6.20 or later in the 2.6 release line.
- PyMilvus 2.6.16 or later.
- A Hugging Face User Access Token that can call Inference Providers.
- A model currently served by `hf-inference` for the [`sentence-similarity`](https://huggingface.co/tasks/sentence-similarity) task.
- A collection that stores candidate text in a non-nullable `VARCHAR` field.

<div class="alert note">

Milvus does not control whether a Hugging Face model remains available through `hf-inference`, or whether the model meets your stability, latency, and output-quality requirements. Verify the model on Hugging Face and evaluate it for your workload before using it in production.

</div>

The examples use [`sentence-transformers/all-MiniLM-L6-v2`](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) only to demonstrate the configuration. The model is not a Milvus recommendation or certification.

## Configure credentials

You can configure the Hugging Face User Access Token in `milvus.yaml` or through an environment variable.

Credential precedence is:

```text
Function credential label -> provider credential label in milvus.yaml -> environment variable
```

### Option 1: Configuration file

Define the token under the top-level `credential` section, then point the Hugging Face ranker provider to the credential label:

```yaml
# milvus.yaml
credential:
  huggingface_apikey:
    apikey: <YOUR_HUGGING_FACE_TOKEN>

function:
  rerank:
    model:
      providers:
        huggingface:
          credential: huggingface_apikey
          # url: https://router.huggingface.co
```

A Function-level `credential` parameter can override the provider-level label. Its value must be a credential label defined in `milvus.yaml`, not the token itself.

### Option 2: Environment variable

If neither the Function nor the provider configuration specifies a credential label, set `MILVUS_HUGGINGFACE_API_KEY` in the Milvus service environment:

```yaml
# docker-compose.yaml
standalone:
  environment:
    MILVUS_HUGGINGFACE_API_KEY: <YOUR_HUGGING_FACE_TOKEN>
```


## Use Hugging Face Ranker

Hugging Face Ranker is defined and applied at search time. You can change or omit the ranker for each search without changing the collection schema.

### Step 1: Prepare a collection

The following example creates a collection with a text field for reranking and a vector field for initial retrieval:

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
from pymilvus import DataType, MilvusClient
from pymilvus import Function, FunctionType

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)

collection_name = "hugging_face_rerank_demo"

schema = client.create_schema()

schema.add_field("id", DataType.INT64, is_primary=True, auto_id=False)
schema.add_field("document", DataType.VARCHAR, max_length=1000)
schema.add_field("dense", DataType.FLOAT_VECTOR, dim=4)

index_params = client.prepare_index_params()

index_params.add_index(
    field_name="dense",
    index_type="AUTOINDEX",
    metric_type="COSINE",
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
)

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

client.insert(collection_name=collection_name, data=data)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.response.InsertResp;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.util.*;
import io.milvus.common.clientenum.FunctionType;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.FloatVec;
import io.milvus.v2.service.vector.response.SearchResp;
import java.util.Collections;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build());

String collectionName = "hugging_face_rerank_demo";

CreateCollectionReq.CollectionSchema schema = CreateCollectionReq.CollectionSchema.builder()
        .fieldSchemaList(Arrays.asList(
                CreateCollectionReq.FieldSchema.builder().name("id").dataType(DataType.Int64).isPrimaryKey(true).autoID(false).build(),
                CreateCollectionReq.FieldSchema.builder().name("document").dataType(DataType.VarChar).maxLength(1000).build(),
                CreateCollectionReq.FieldSchema.builder().name("dense").dataType(DataType.FloatVector).dimension(4).build()
        ))
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(Collections.singletonList(
                IndexParam.builder()
                        .fieldName("dense")
                        .indexType(IndexParam.IndexType.AUTOINDEX)
                        .metricType(IndexParam.MetricType.COSINE)
                        .build()
        ))
        .build());

JsonObject row1 = new JsonObject();
row1.addProperty("id", 1);
row1.addProperty("document", "Recent renewable energy developments include improved solar efficiency.");
row1.add("dense", JsonParser.parseString("[0.10, 0.20, 0.30, 0.40]"));

JsonObject row2 = new JsonObject();
row2.addProperty("id", 2);
row2.addProperty("document", "Climate policy and carbon markets have evolved rapidly in recent years.");
row2.add("dense", JsonParser.parseString("[0.11, 0.19, 0.28, 0.39]"));

JsonObject row3 = new JsonObject();
row3.addProperty("id", 3);
row3.addProperty("document", "New battery technology helps stabilize wind and solar power generation.");
row3.add("dense", JsonParser.parseString("[0.90, 0.10, 0.05, 0.02]"));

JsonObject row4 = new JsonObject();
row4.addProperty("id", 4);
row4.addProperty("document", "Vector databases support similarity search for machine learning applications.");
row4.add("dense", JsonParser.parseString("[0.01, 0.02, 0.03, 0.04]"));

InsertResp insertResp = client.insert(InsertReq.builder()
        .collectionName(collectionName)
        .data(Arrays.asList(row1, row2, row3, row4))
        .build());
```

```go
import (
    "context"
    "log"
    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: "http://localhost:19530",
    APIKey:  "root:Milvus",
})
if err != nil {
    log.Fatal(err)
}

collectionName := "hugging_face_rerank_demo"

schema := entity.NewSchema().
    WithField(entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).WithIsAutoID(false)).
    WithField(entity.NewField().WithName("document").WithDataType(entity.FieldTypeVarChar).WithMaxLength(1000)).
    WithField(entity.NewField().WithName("dense").WithDataType(entity.FieldTypeFloatVector).WithDim(4))

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(collectionName, schema).
    WithIndexOptions(milvusclient.NewCreateIndexOption(collectionName, "dense", index.NewAutoIndex(entity.COSINE))))
if err != nil {
    log.Fatal(err)
}

_, err = client.LoadCollection(ctx, milvusclient.NewLoadCollectionOption(collectionName))
if err != nil {
    log.Fatal(err)
}

_, err = client.Insert(ctx, milvusclient.NewRowBasedInsertOption(collectionName,
    map[string]any{"id": int64(1), "document": "Recent renewable energy developments include improved solar efficiency.", "dense": []float32{0.10, 0.20, 0.30, 0.40}},
    map[string]any{"id": int64(2), "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": []float32{0.11, 0.19, 0.28, 0.39}},
    map[string]any{"id": int64(3), "document": "New battery technology helps stabilize wind and solar power generation.", "dense": []float32{0.90, 0.10, 0.05, 0.02}},
    map[string]any{"id": int64(4), "document": "Vector databases support similarity search for machine learning applications.", "dense": []float32{0.01, 0.02, 0.03, 0.04}},
))
if err != nil {
    log.Fatal(err)
}
```

```rust
use milvus::v2::prelude::*;

let client = ClientV2::new(&ConnectConfig::new().uri("http://localhost:19530").token("root:Milvus")).await?;

let collection_name = "hugging_face_rerank_demo";

let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true).auto_id(false))
    .add_field(FieldSchema::new().name("document").data_type(DataType::VarChar).max_length(1000))
    .add_field(FieldSchema::new().name("dense").data_type(DataType::FloatVector).dimension(4));

client.create_collection(
    CreateCollectionRequest::builder()
        .collection_name(collection_name)
        .schema(schema)
        .index_params(vec![IndexParam::new()
            .field_name("dense")
            .index_type(IndexType::AutoIndex)
            .metric_type(MetricType::Cosine)])
        .build()?,
)
.await?;

client.insert(
    InsertRequest::builder()
        .collection_name(collection_name)
        .rows(vec![
            serde_json::json!({"id": 1, "document": "Recent renewable energy developments include improved solar efficiency.", "dense": [0.10, 0.20, 0.30, 0.40]}),
            serde_json::json!({"id": 2, "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": [0.11, 0.19, 0.28, 0.39]}),
            serde_json::json!({"id": 3, "document": "New battery technology helps stabilize wind and solar power generation.", "dense": [0.90, 0.10, 0.05, 0.02]}),
            serde_json::json!({"id": 4, "document": "Vector databases support similarity search for machine learning applications.", "dense": [0.01, 0.02, 0.03, 0.04]}),
        ])
        .build()?,
)
.await?;
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>
#include <vector>

auto client = milvus::MilvusClientV2::Create();
auto status = client->Connect(milvus::ConnectParam("http://localhost:19530").WithToken("root:Milvus"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

std::string collection_name = "hugging_face_rerank_demo";

milvus::CollectionSchema schema;
schema.AddField(milvus::FieldSchema("id", milvus::DataType::INT64, "", true, false));
schema.AddField(milvus::FieldSchema("document", milvus::DataType::VARCHAR).WithMaxLength(1000));
schema.AddField(milvus::FieldSchema("dense", milvus::DataType::FLOAT_VECTOR).WithDimension(4));

milvus::CreateCollectionRequest request;
request.WithCollectionName(collection_name)
    .WithCollectionSchema(std::make_shared<milvus::CollectionSchema>(schema))
    .WithIndexes({milvus::IndexDesc("dense", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE)});
status = client->CreateCollection(request);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::InsertRequest insert_request;
insert_request.WithCollectionName(collection_name)
    .AddRowData({{"id", 1}, {"document", "Recent renewable energy developments include improved solar efficiency."}, {"dense", std::vector<float>{0.10f, 0.20f, 0.30f, 0.40f}}})
    .AddRowData({{"id", 2}, {"document", "Climate policy and carbon markets have evolved rapidly in recent years."}, {"dense", std::vector<float>{0.11f, 0.19f, 0.28f, 0.39f}}})
    .AddRowData({{"id", 3}, {"document", "New battery technology helps stabilize wind and solar power generation."}, {"dense", std::vector<float>{0.90f, 0.10f, 0.05f, 0.02f}}})
    .AddRowData({{"id", 4}, {"document", "Vector databases support similarity search for machine learning applications."}, {"dense", std::vector<float>{0.01f, 0.02f, 0.03f, 0.04f}}});

milvus::InsertResponse insert_resp;
status = client->Insert(insert_request, insert_resp);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient, DataType } from '@zilliz/milvus2-sdk-node';
import { FunctionType } from '@zilliz/milvus2-sdk-node';

const client = new MilvusClient({
  address: 'http://localhost:19530',
  token: 'root:Milvus',
});

const collectionName = 'hugging_face_rerank_demo';

const schema = {
  fields: [
    { name: 'id', data_type: DataType.Int64, is_primary_key: true, autoID: false },
    { name: 'document', data_type: DataType.VarChar, max_length: 1000 },
    { name: 'dense', data_type: DataType.FloatVector, dim: 4 },
  ],
};

await client.createCollection({
  collection_name: collectionName,
  fields: schema.fields,
  index_params: [
    { field_name: 'dense', index_type: 'AUTOINDEX', metric_type: 'COSINE' },
  ],
});

const data = [
  { id: 1, document: 'Recent renewable energy developments include improved solar efficiency.', dense: [0.10, 0.20, 0.30, 0.40] },
  { id: 2, document: 'Climate policy and carbon markets have evolved rapidly in recent years.', dense: [0.11, 0.19, 0.28, 0.39] },
  { id: 3, document: 'New battery technology helps stabilize wind and solar power generation.', dense: [0.90, 0.10, 0.05, 0.02] },
  { id: 4, document: 'Vector databases support similarity search for machine learning applications.', dense: [0.01, 0.02, 0.03, 0.04] },
];

await client.insert({
  collection_name: collectionName,
  data: data,
});
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Types;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;

MilvusClientV2 client = new(new ConnectConfig
{
    Uri = "http://localhost:19530",
    Username = "root",
    Password = "Milvus"
});

string collectionName = "hugging_face_rerank_demo";

CollectionSchema schema = new()
{
    Fields =
    {
        new FieldSchema("id", DataType.Int64, isPrimaryKey: true),
        new FieldSchema("document", DataType.VarChar) { MaxLength = 1000 },
        new FieldSchema("dense", DataType.FloatVector) { Dimension = 4 }
    }
};

await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    Indexes = [new IndexParam("dense", null, IndexType.AutoIndex, MetricType.Cosine)]
});

await client.InsertAsync(new InsertReq
{
    CollectionName = collectionName,
    RowsData =
    [
        new Dictionary<string, object?> { ["id"] = 1L, ["document"] = "Recent renewable energy developments include improved solar efficiency.", ["dense"] = new[] { 0.10f, 0.20f, 0.30f, 0.40f } },
        new Dictionary<string, object?> { ["id"] = 2L, ["document"] = "Climate policy and carbon markets have evolved rapidly in recent years.", ["dense"] = new[] { 0.11f, 0.19f, 0.28f, 0.39f } },
        new Dictionary<string, object?> { ["id"] = 3L, ["document"] = "New battery technology helps stabilize wind and solar power generation.", ["dense"] = new[] { 0.90f, 0.10f, 0.05f, 0.02f } },
        new Dictionary<string, object?> { ["id"] = 4L, ["document"] = "Vector databases support similarity search for machine learning applications.", ["dense"] = new[] { 0.01f, 0.02f, 0.03f, 0.04f } }
    ]
});
```

```bash
# restful
export MILVUS_HOST="http://localhost:19530"
export MILVUS_TOKEN="root:Milvus"

curl -X POST "http://${MILVUS_HOST}/v2/vectordb/collections/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MILVUS_TOKEN}" \
  -d '{
    "collectionName": "hugging_face_rerank_demo",
    "schema": {
        "fields": [
            {"fieldName": "id", "dataType": "Int64", "isPrimary": true, "autoId": false},
            {"fieldName": "document", "dataType": "VarChar", "elementTypeParams": {"max_length": 1000}},
            {"fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": {"dim": 4}}
        ]
    },
    "indexParams": [
        {"fieldName": "dense", "indexType": "AUTOINDEX", "metricType": "COSINE"}
    ]
  }'

curl -X POST "http://${MILVUS_HOST}/v2/vectordb/entities/insert" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MILVUS_TOKEN}" \
  -d '{
    "collectionName": "hugging_face_rerank_demo",
    "data": [
        {"id": 1, "document": "Recent renewable energy developments include improved solar efficiency.", "dense": [0.10, 0.20, 0.30, 0.40]},
        {"id": 2, "document": "Climate policy and carbon markets have evolved rapidly in recent years.", "dense": [0.11, 0.19, 0.28, 0.39]},
        {"id": 3, "document": "New battery technology helps stabilize wind and solar power generation.", "dense": [0.90, 0.10, 0.05, 0.02]},
        {"id": 4, "document": "Vector databases support similarity search for machine learning applications.", "dense": [0.01, 0.02, 0.03, 0.04]}
    ]
  }'
```


### Step 2: Define the rerank Function

Define a `RERANK` Function that reads candidate text from `document` and uses the query text in `queries`:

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
hugging_face_ranker = Function(
    name="hugging_face_semantic_ranker",
    # Use the text stored in the "document" VARCHAR field for reranking.
    input_field_names=["document"],
    function_type=FunctionType.RERANK,
    # highlight-start
    params={
        "reranker": "model",
        "provider": "huggingface",
        "model_name": "sentence-transformers/all-MiniLM-L6-v2",
        "queries": ["renewable energy developments"],
        "credential": "huggingface_apikey",
        "max_client_batch_size": 32,
    },
    # highlight-end
)
```

```java
CreateCollectionReq.Function huggingFaceRanker = CreateCollectionReq.Function.builder()
        .functionType(FunctionType.RERANK)
        .name("hugging_face_semantic_ranker")
        // Use the text stored in the "document" VARCHAR field for reranking.
        .inputFieldNames(Collections.singletonList("document"))
        .param("reranker", "model")
        .param("provider", "huggingface")
        .param("model_name", "sentence-transformers/all-MiniLM-L6-v2")
        .param("queries", "[\"renewable energy developments\"]")
        .param("credential", "huggingface_apikey")
        .param("max_client_batch_size", "32")
        .build();
```

```go
huggingFaceRanker := entity.NewFunction().
    WithName("hugging_face_semantic_ranker").
    // Use the text stored in the "document" VARCHAR field for reranking.
    WithInputFields("document").
    WithType(entity.FunctionTypeRerank).
    WithParam("reranker", "model").
    WithParam("provider", "huggingface").
    WithParam("model_name", "sentence-transformers/all-MiniLM-L6-v2").
    WithParam("queries", []string{"renewable energy developments"}).
    WithParam("credential", "huggingface_apikey").
    WithParam("max_client_batch_size", 32)
```

```rust
let hugging_face_ranker = Function::new()
    .name("hugging_face_semantic_ranker")
    // Use the text stored in the "document" VARCHAR field for reranking.
    .input_fields(["document"])
    .function_type(FunctionType::Rerank)
    .param("reranker", "model")
    .param("provider", "huggingface")
    .param("model_name", "sentence-transformers/all-MiniLM-L6-v2")
    .param("queries", "[\"renewable energy developments\"]")
    .param("credential", "huggingface_apikey")
    .param("max_client_batch_size", "32");
```

```cpp
auto hugging_face_ranker = std::make_shared<milvus::ModelRerank>("hugging_face_semantic_ranker");
hugging_face_ranker->AddInputFieldName("document");
// Use the text stored in the "document" VARCHAR field for reranking.
hugging_face_ranker->SetProvider("huggingface");
hugging_face_ranker->AddParam("model_name", "sentence-transformers/all-MiniLM-L6-v2");
hugging_face_ranker->SetQueries({"renewable energy developments"});
hugging_face_ranker->AddParam("credential", "huggingface_apikey");
hugging_face_ranker->AddParam("max_client_batch_size", "32");
```

```javascript
const huggingFaceRanker = {
  name: 'hugging_face_semantic_ranker',
  // Use the text stored in the "document" VARCHAR field for reranking.
  input_field_names: ['document'],
  type: FunctionType.RERANK,
  params: {
    reranker: 'model',
    provider: 'huggingface',
    model_name: 'sentence-transformers/all-MiniLM-L6-v2',
    queries: ['renewable energy developments'],
    credential: 'huggingface_apikey',
    max_client_batch_size: 32,
  },
};
```

```csharp
ModelRerank huggingFaceRanker = new ModelRerank("hugging_face_semantic_ranker")
    // Use the text stored in the "document" VARCHAR field for reranking.
    .WithProvider("huggingface")
    .WithQueries(["renewable energy developments"]);
huggingFaceRanker.InputFieldNames.Add("document");
huggingFaceRanker.Params["model_name"] = "sentence-transformers/all-MiniLM-L6-v2";
huggingFaceRanker.Params["credential"] = "huggingface_apikey";
huggingFaceRanker.Params["max_client_batch_size"] = "32";
```

```bash
# restful
export RANKER='{
    "name": "hugging_face_semantic_ranker",
    "type": "Rerank",
    "inputFieldNames": ["document"],
    "outputFieldNames": [],
    "params": {
        "reranker": "model",
        "provider": "huggingface",
        "model_name": "sentence-transformers/all-MiniLM-L6-v2",
        "queries": ["renewable energy developments"],
        "credential": "huggingface_apikey",
        "max_client_batch_size": 32
    }
}'
```

If you use only the provider-level credential or environment variable, omit `credential` from the Function parameters.

The following table describes the Hugging Face Ranker parameters:

| Parameter | Required? | Description |
|-|-|-|
| `reranker` | Yes | The reranking implementation. Set this value to `model`. |
| `provider` | Yes | The model provider. Set this value to `huggingface`. |
| `model_name` | Yes | The Hugging Face model ID for a model served through `hf-inference` for the `sentence-similarity` task. |
| `queries` | Yes | Query strings used for reranking. Provide exactly one string per search query, even when initial retrieval uses query vectors. |
| `hf_provider` | No | The Hugging Face Inference Provider route. The default and only supported value in Milvus 2.6.20 is `hf-inference`. |
| `credential` | No | The label of a credential defined in the top-level `credential` section of `milvus.yaml`. This value is not the token itself. |
| `max_client_batch_size` | No | The maximum number of candidate texts sent in one Hugging Face request. The default value is `32`, and the value must be greater than `0`. |



### Step 3: Search with the ranker

Pass the Function through the `ranker` parameter of `search()`:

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
    ranker=hugging_face_ranker,
)

print(results)
```

```java
SearchResp searchResp = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new FloatVec(new float[]{0.12f, 0.21f, 0.29f, 0.41f})))
        .annsField("dense")
        .topK(3)
        .outputFields(Collections.singletonList("document"))
        .ranker(huggingFaceRanker)
        .build());
```

```go
resultSet, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 3, []entity.Vector{
    entity.FloatVector{0.12, 0.21, 0.29, 0.41},
}).
    WithANNSField("dense").
    WithOutputFields("document").
    WithFunctionReranker(huggingFaceRanker))
if err != nil {
    log.Fatal(err)
}
```

```rust
let query_vector = vec![0.12, 0.21, 0.29, 0.41];

let response = client
    .search(
        SearchRequest::builder()
            .collection_name(collection_name)
            .vector_field("dense")
            .vectors(SearchVectors::Float(vec![query_vector]))
            .limit(3)
            .output_fields(["document"])
            .rerank(FunctionScore::new().add_function(hugging_face_ranker))
            .build()?,
    )
    .await?;
```

```cpp
std::vector<float> query_vector = {0.12f, 0.21f, 0.29f, 0.41f};

auto function_score = std::make_shared<milvus::FunctionScore>();
function_score->AddFunction(hugging_face_ranker);

auto search_request = milvus::SearchRequest()
                          .WithCollectionName(collection_name)
                          .WithAnnsField("dense")
                          .WithLimit(3)
                          .WithRerank(function_score)
                          .AddOutputField("document")
                          .AddFloatVector(query_vector);

milvus::SearchResponse search_resp;
status = client->Search(search_request, search_resp);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
const queryVector = [0.12, 0.21, 0.29, 0.41];

const results = await client.search({
  collection_name: collectionName,
  data: queryVector,
  anns_field: 'dense',
  limit: 3,
  output_fields: ['document'],
  rerank: huggingFaceRanker,
});

console.log(results);
```

```csharp
float[] queryVector = [0.12f, 0.21f, 0.29f, 0.41f];

SearchResp results = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "dense",
    Vectors = [queryVector],
    Limit = 3,
    Parameters = new SearchParameters
    {
        OutputFields = { "document" },
        FunctionScoreReranker = huggingFaceRanker
    }
});
```

```bash
# restful
curl -X POST "http://${MILVUS_HOST}/v2/vectordb/entities/search" \
  -H "Content-Type: application/json" \
  -H "Request-Timeout: 10" \
  -H "Authorization: Bearer ${MILVUS_TOKEN}" \
  -d '{
    "collectionName": "hugging_face_rerank_demo",
    "data": [[0.12, 0.21, 0.29, 0.41]],
    "annsField": "dense",
    "limit": 3,
    "outputFields": ["document"],
    "functionScore": {
        "functions": [
            {
                "name": "hugging_face_semantic_ranker",
                "type": "Rerank",
                "inputFieldNames": ["document"],
                "outputFieldNames": [],
                "params": {
                    "reranker": "model",
                    "provider": "huggingface",
                    "model_name": "sentence-transformers/all-MiniLM-L6-v2",
                    "queries": ["renewable energy developments"],
                    "credential": "huggingface_apikey",
                    "max_client_batch_size": 32
                }
            }
        ]
    }
  }'
```

Milvus first retrieves candidates from `dense`, then uses the query text in `queries` and the candidate text in `document` to calculate sentence-similarity scores. The returned candidates are ordered by the Hugging Face scores.


## Troubleshooting

### The model is unavailable for sentence similarity

Open the model page on Hugging Face and check the **Inference Providers** section. Confirm that `hf-inference` serves the model for `sentence-similarity`. If not, select another model that supports the task.

### The number of query strings does not match the search request

The number of strings in `queries` must equal the number of search queries (`nq`). For a search with one query vector, provide exactly one query string.

### Candidate text is missing or nullable

Ensure that `input_field_names` contains exactly one non-nullable `VARCHAR` field and that every candidate entity contains text in that field.


### Milvus reports missing Hugging Face credentials

Confirm that the Function credential label exists in `milvus.yaml`, that the provider-level label is valid, or that `MILVUS_HUGGINGFACE_API_KEY` is present in the Milvus service environment.


## Next steps

- For shared model-ranker behavior and limits, see [Model Ranker Overview](model-ranker-overview.md).
- To generate embeddings through hosted Hugging Face Inference Providers, see [Hugging Face](hugging-face.md).
- To apply the ranker to hybrid search, see [Multi-Vector Hybrid Search](multi-vector-search.md).
