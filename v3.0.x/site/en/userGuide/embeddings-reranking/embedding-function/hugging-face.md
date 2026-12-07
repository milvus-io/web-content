---
id: hugging-face.md
title: "Hugging Face"
summary: "This topic describes how to use hosted Hugging Face Inference Providers for text embedding in Milvus."
beta: Milvus v2.6.20+
---

# Hugging Face

Using a Hugging Face embedding model normally requires your application to manage credentials, call the model separately, and generate embeddings consistently for inserted data and search queries. With a Text Embedding Function, Milvus calls hosted [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers/index) to convert raw text into vectors during insert and search.

This integration uses the hosted Hugging Face router. To connect Milvus to a separately deployed Text Embeddings Inference (TEI) service, see [Hugging Face TEI](hugging-face-tei.md).

## Limits

- The Function output field must use the `FLOAT_VECTOR` data type. Hugging Face embedding in Milvus does not support `INT8_VECTOR`, `BINARY_VECTOR`, `FLOAT16_VECTOR`, or `BFLOAT16_VECTOR` output fields.
- The Function output field dimension must match the selected model's output dimension.

## How it works

![Hugging Face text embedding workflow](../../../../../assets/hugging-face-embedding-flow.png)

The workflow has three stages:

1. **Send raw text.** Your application provides raw text in an insert or search request.
1. **Generate an embedding.** The Text Embedding Function sends the text through `hf-inference` to the Hugging Face `feature-extraction` pipeline. The Function uses `model_name` to select the model and can pass supported inference options such as normalization and truncation.
1. **Use the embedding.** Hugging Face returns one floating-point embedding per input text. During insert, Milvus stores the vector in the Function output field. During search, Milvus uses the vector as the query vector.

The same Function configuration handles insert and search, keeping the model and inference parameters consistent across both operations.


## Before you start

Before using hosted Hugging Face text embedding, ensure that you have:

- Milvus 2.6.20 or later in the 2.6 release line.
- PyMilvus 2.6.16 or later.
- A Hugging Face User Access Token that can call Inference Providers.
- A model currently served by `hf-inference` for the [`feature-extraction`](https://huggingface.co/docs/inference-providers/en/tasks/feature-extraction) task.

<div class="alert note">

Milvus does not control whether a Hugging Face model remains available through `hf-inference`, or whether the model meets your stability, latency, and output-quality requirements. Verify the model on Hugging Face and evaluate it for your workload before using it in production.

</div>

The examples use [`sentence-transformers/all-MiniLM-L6-v2`](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2), which produces 384-dimensional embeddings. The model is used only to demonstrate the configuration and is not a Milvus recommendation or certification.

## Configure credentials

Milvus requires a Hugging Face User Access Token to call the hosted router. You can configure the token in `milvus.yaml` or through an environment variable.

Credential precedence is:

```text
Function credential label -> provider credential label in milvus.yaml -> environment variable
```

### Option 1: Configuration file

Define the token under the top-level `credential` section of `milvus.yaml`, then point the Hugging Face embedding provider to that credential label:

```yaml
# milvus.yaml
credential:
  huggingface_apikey:
    apikey: <YOUR_HUGGING_FACE_TOKEN>

function:
  textEmbedding:
    providers:
      huggingface:
        credential: huggingface_apikey
        # url: https://router.huggingface.co
```

You can also set `credential` in the Function parameters. The value must be the label defined in the top-level `credential` section, not the token itself. A Function-level credential label takes precedence over the provider-level label.

### Option 2: Environment variable

If neither the Function nor the provider configuration specifies a credential label, Milvus reads the token from `MILVUS_HUGGINGFACE_API_KEY`.

For Docker Compose, set the variable in the Milvus standalone service:

```yaml
# docker-compose.yaml
standalone:
  environment:
    MILVUS_HUGGINGFACE_API_KEY: <YOUR_HUGGING_FACE_TOKEN>
```

For details on applying Docker Compose settings, see [Configure Milvus with Docker Compose](configure-docker.md).


## Use Hugging Face text embedding

### Step 1: Create a collection with a text embedding function

#### Define schema fields

Create a collection schema containing:

- A primary field that uniquely identifies each entity.

- A `VARCHAR` field that stores the raw text.

- A `FLOAT_VECTOR` field whose dimension matches the selected model's output dimension.

The following example uses `BAAI/bge-small-en-v1.5`, which produces 384-dimensional vectors.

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
from pymilvus import DataType, Function, FunctionType, MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)

schema = client.create_schema()

schema.add_field(
    field_name="id",
    datatype=DataType.INT64,
    is_primary=True,
    auto_id=False,
)

schema.add_field(
    field_name="document",
    datatype=DataType.VARCHAR,
    max_length=9000
,
)

# The vector dimension must match the model's output dimension.
schema.add_field(
    field_name="dense",
    datatype=DataType.FLOAT_VECTOR,
    # highlight-next-line
    dim=384,
)
```

```java
import io.milvus.v2.common.DataType;
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.common.clientenum.FunctionType;
import io.milvus.v2.service.collection.request.CreateCollectionReq.Function;
import java.util.Collections;
import io.milvus.v2.common.IndexParam;
import java.util.ArrayList;
import java.util.List;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import io.milvus.v2.service.vector.request.InsertReq;
import java.util.Arrays;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.EmbeddedText;
import io.milvus.v2.service.vector.response.SearchResp;

ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build();

MilvusClientV2 client = new MilvusClientV2(connectConfig);

CreateCollectionReq.CollectionSchema schema = client.createSchema();

schema.addField(AddFieldReq.builder()
        .fieldName("id")
        .dataType(DataType.Int64)
        .isPrimaryKey(true)
        .autoID(false)
        .build());

schema.addField(AddFieldReq.builder()
        .fieldName("document")
        .dataType(DataType.VarChar)
        .maxLength(9000)
        .build());

schema.addField(AddFieldReq.builder()
        .fieldName("dense")
        .dataType(DataType.FloatVector)
        .dimension(384)
        .build());
```

```go
schema := entity.NewSchema().
    WithField(entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).WithIsAutoID(false)).
    WithField(entity.NewField().WithName("document").WithDataType(entity.FieldTypeVarChar).WithMaxLength(9000)).
    WithField(entity.NewField().WithName("dense").WithDataType(entity.FieldTypeFloatVector).WithDim(384))
```

```rust
let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true).auto_id(false))
    .add_field(FieldSchema::new().name("document").data_type(DataType::VarChar).max_length(9000))
    .add_field(FieldSchema::new().name("dense").data_type(DataType::FloatVector).dimension(384));
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <vector>
#include <iostream>
#include <utility>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::CollectionSchemaPtr schema = std::make_shared<milvus::CollectionSchema>();
schema->AddField({"id", milvus::DataType::INT64, "", true, false});
schema->AddField(milvus::FieldSchema("document", milvus::DataType::VARCHAR).WithMaxLength(9000));
schema->AddField(milvus::FieldSchema("dense", milvus::DataType::FLOAT_VECTOR).WithDimension(384));
```

```javascript
import { MilvusClient, DataType } from '@zilliz/milvus2-sdk-node';

const client = new MilvusClient({
  address: 'http://localhost:19530',
  token: 'root:Milvus',
});

const schema = {
  fields: [
    { name: 'id', data_type: DataType.Int64, is_primary_key: true, autoID: false },
    { name: 'document', data_type: DataType.VarChar, max_length: 9000 },
    { name: 'dense', data_type: DataType.FloatVector, dim: 384 },
  ],
};
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Types;
using Milvus.Client.V2.Requests.Index;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Requests.Dql;

using var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "http://localhost:19530",
    ApiKey = "root:Milvus"
});
await client.ConnectAsync();

var schema = new CollectionSchema
{
    Fields =
    {
        new FieldSchema("id", DataType.Int64, isPrimaryKey: true, autoId: false),
        FieldSchema.CreateVarchar("document", maxLength: 9000),
        // The vector dimension must match the model's output dimension.
        FieldSchema.CreateFloatVector("dense", dimension: 384)
    }
};
```

```bash
# Define the collection schema
SCHEMA='{
  "fields": [
    { "fieldName": "id", "dataType": "Int64", "isPrimary": true },
    { "fieldName": "document", "dataType": "VarChar", "elementTypeParams": { "max_length": "9000" } },
    { "fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": { "dim": "384" } }
  ]
}'
```

#### Define the text embedding function

Define a `TEXTEMBEDDING` Function that converts values from the `document` field into embeddings and writes them to the `dense` field.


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
text_embedding_function = Function(
    name="hugging_face_embedding",
    input_field_names=["document"],
    output_field_names=["dense"],
    function_type=FunctionType.TEXTEMBEDDING,
    # highlight-start
    params={
        "provider": "huggingface",
        "model_name": "BAAI/bge-small-en-v1.5",
        "credential": "huggingface_apikey",
        "normalize": "true",
        "truncate": "true",
    },
    # highlight-end
)

schema.add_function(text_embedding_function)
```

```java
Function function = Function.builder()
        .functionType(FunctionType.TEXTEMBEDDING)
        .name("hugging_face_embedding")
        .inputFieldNames(Collections.singletonList("document"))
        .outputFieldNames(Collections.singletonList("dense"))
        .param("provider", "huggingface")
        .param("model_name", "BAAI/bge-small-en-v1.5")
        .param("credential", "huggingface_apikey")
        .param("normalize", "true")
        .param("truncate", "true")
        .build();
schema.addFunction(function);
```

```go
function := entity.NewFunction().
    WithName("hugging_face_embedding").
    WithType(entity.FunctionTypeTextEmbedding).
    WithInputFields("document").
    WithOutputFields("dense").
    WithParam("provider", "huggingface").
    WithParam("model_name", "BAAI/bge-small-en-v1.5").
    WithParam("credential", "huggingface_apikey").
    WithParam("normalize", "true").
    WithParam("truncate", "true")

schema.WithFunction(function)
```

```rust
let function = Function::new()
    .name("hugging_face_embedding")
    .function_type(FunctionType::TextEmbedding)
    .input_fields(["document"])
    .output_fields(["dense"])
    .params(HashMap::from([
        ("provider".into(), "huggingface".into()),
        ("model_name".into(), "BAAI/bge-small-en-v1.5".into()),
        ("credential".into(), "huggingface_apikey".into()),
        ("normalize".into(), "true".into()),
        ("truncate".into(), "true".into()),
    ]));

schema.add_function(function);
```

```cpp
milvus::FunctionPtr function = std::make_shared<milvus::Function>("hugging_face_embedding", milvus::FunctionType::TEXTEMBEDDING);
function->AddInputFieldName("document");
function->AddOutputFieldName("dense");
function->AddParam("provider", "huggingface");
function->AddParam("model_name", "BAAI/bge-small-en-v1.5");
function->AddParam("credential", "huggingface_apikey");
function->AddParam("normalize", "true");
function->AddParam("truncate", "true");
schema->AddFunction(function);
```

```javascript
const hfFunc = {
  name: 'hugging_face_embedding',
  type: 'TextEmbedding',
  input_field_names: ['document'],
  output_field_names: ['dense'],
  params: {
    provider: 'huggingface',
    model_name: 'BAAI/bge-small-en-v1.5',
    credential: 'huggingface_apikey',
    normalize: 'true',
    truncate: 'true',
  },
};
```

```csharp
// Note: TEXTEMBEDDING function params (provider/model_name/credential/normalize/truncate)
// are not yet publicly settable in milvus-sdk-csharp as of v3.0.0.
```

```bash
# Define the text embedding function
FUNCTION='{
  "name": "hugging_face_embedding",
  "type": "TextEmbedding",
  "inputFieldNames": ["document"],
  "outputFieldNames": ["dense"],
  "params": {
    "provider": "huggingface",
    "model_name": "BAAI/bge-small-en-v1.5",
    "credential": "huggingface_apikey",
    "normalize": "true",
    "truncate": "true"
  }
}'
```

The following table describes all supported entries in `params`. The Hugging Face request options follow the [Feature Extraction API specification](https://huggingface.co/docs/inference-providers/en/tasks/feature-extraction#api-specification); `provider`, `model_name`, `credential`, and `max_client_batch_size` configure the Milvus integration.

| Parameter | Required | Description |
| --- | --- | --- |
| `provider` | Yes | The Milvus model provider. Set this value to `huggingface`. |
| `model_name` | Yes | The Hugging Face Model ID for a model served through `hf-inference` for the `feature-extraction` task. |
| `credential` | No | The label of a credential defined in the top-level `credential` section of `milvus.yaml`. |
| `normalize` | No | Whether to request normalized embeddings. If omitted, Milvus does not set this option in the Hugging Face request; behavior follows the selected model. |
| `prompt_name` | No | The name of a prompt defined in the selected model's Sentence Transformers configuration. Hugging Face prepends the corresponding prompt text before encoding. If omitted, no prompt is requested. |
| `truncate` | No | Whether to request truncation when an input exceeds the model's supported length. If omitted, Milvus does not set this option in the Hugging Face request; behavior follows the selected model. |
| `truncation_direction` | No | The direction from which Hugging Face truncates an input. Supported values are `left` and `right`. |
| `max_client_batch_size` | No | The maximum number of input texts sent to Hugging Face in one request. The default value is `128`. The value must be greater than `0`. |


#### Configure the index

Configure an index for the output vector field. The following example uses `AUTOINDEX` and cosine similarity.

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
index_params = client.prepare_index_params()

index_params.add_index(
    field_name="dense",
    index_type="AUTOINDEX",
    metric_type="COSINE",
)
```

```java
List<IndexParam> indexes = new ArrayList<>();
indexes.add(IndexParam.builder()
        .fieldName("dense")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build());
```

```go
indexOption := milvusclient.NewCreateIndexOption("hugging_face_demo", "dense", index.NewAutoIndex(entity.COSINE))
```

```rust
let index_params = vec![
    IndexParam::new()
        .field_name("dense")
        .index_type(IndexType::AutoIndex)
        .metric_type(MetricType::Cosine),
];
```

```cpp
std::vector<milvus::IndexDesc> indexes = {
    milvus::IndexDesc("dense", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE)
};
```

```javascript
const indexParams = {
  field_name: 'dense',
  index_type: 'AUTOINDEX',
  metric_type: 'COSINE',
};
```

```csharp
// Prepare index parameters
var indexParam = new IndexParam(
    fieldName: "dense",
    indexType: IndexType.AutoIndex,
    metricType: MetricType.Cosine);
```

```bash
# Define the index parameters
indexParams='{
  "fieldName": "dense",
  "indexName": "dense_index",
  "indexType": "AUTOINDEX",
  "metricType": "COSINE"
}'
```

#### Create the collection

Create the collection with the schema and index parameters.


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
client.create_collection(
    collection_name="hugging_face_demo",
    schema=schema,
    index_params=index_params,
)
```

```java
CreateCollectionReq requestCreate = CreateCollectionReq.builder()
        .collectionName("hugging_face_demo")
        .collectionSchema(schema)
        .indexParams(indexes)
        .build();
client.createCollection(requestCreate);
```

```go
import (
    "log"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption("hugging_face_demo", schema).WithIndexOptions(indexOption))
if err != nil {
    log.Fatal(err)
}
```

```rust
use milvus::v2::prelude::*;
use std::collections::HashMap;
use serde_json::json;

client
    .create_collection(
        CreateCollectionRequest::builder()
            .collection_name("hugging_face_demo")
            .schema(schema)
            .index_params(index_params)
            .build()?,
    )
    .await?;
```

```cpp
auto status = client->CreateCollection(milvus::CreateCollectionRequest()
                                    .WithCollectionName("hugging_face_demo")
                                    .WithIndexes(std::move(indexes))
                                    .WithCollectionSchema(schema));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
await client.createCollection({
  collection_name: 'hugging_face_demo',
  fields: schema.fields,
  functions: [hfFunc],
});

// Create the index on the dense vector field
await client.createIndex({
  collection_name: 'hugging_face_demo',
  ...indexParams,
});
```

```csharp
await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = "hugging_face_demo",
    Schema = schema,
    Indexes = [indexParam]
});
```

```bash
curl --request POST \
  --url "http://localhost:19530/v2/vectordb/collections/create" \
  --header "Authorization: Bearer root:Milvus" \
  --header "Content-Type: application/json" \
  --data '{
    "collectionName": "hugging_face_demo",
    "schema": {
      "fields": [
        { "fieldName": "id", "dataType": "Int64", "isPrimary": true },
        { "fieldName": "document", "dataType": "VarChar", "elementTypeParams": { "max_length": "9000" } },
        { "fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": { "dim": "384" } }
      ],
      "functions": [
        {
          "name": "hugging_face_embedding",
          "type": "TextEmbedding",
          "inputFieldNames": ["document"],
          "outputFieldNames": ["dense"],
          "params": {
            "provider": "huggingface",
            "model_name": "BAAI/bge-small-en-v1.5",
            "credential": "huggingface_apikey",
            "normalize": "true",
            "truncate": "true"
          }
        }
      ]
    },
    "indexParams": [
      {
        "fieldName": "dense",
        "indexName": "dense_index",
        "indexType": "AUTOINDEX",
        "metricType": "COSINE"
      }
    ]
  }'
```


The collection is created with a text embedding function that writes 384-dimensional vectors to the `dense` field.

### Step 2: Insert data

Insert raw text without providing vectors. Milvus calls the Hugging Face model and writes the generated embeddings to the `dense` field.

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
client.insert(
    collection_name="hugging_face_demo",
    data=[
        {
            "id": 1,
            "document": "Milvus simplifies semantic search through embeddings.",
        },
        {
            "id": 2,
            "document": "Vector embeddings convert text into searchable numeric data.",
        },
        {
            "id": 3,
            "document": "Semantic search helps users find relevant information quickly.",
        },
    ],
)
```

```java
Gson gson = new Gson();
List<JsonObject> rows = Arrays.asList(
        gson.fromJson("{\"id\": 1, \"document\": \"Milvus simplifies semantic search through embeddings.\"}", JsonObject.class),
        gson.fromJson("{\"id\": 2, \"document\": \"Vector embeddings convert text into searchable numeric data.\"}", JsonObject.class),
        gson.fromJson("{\"id\": 3, \"document\": \"Semantic search helps users find relevant information quickly.\"}", JsonObject.class)
);

client.insert(InsertReq.builder()
        .collectionName("hugging_face_demo")
        .data(rows)
        .build());
```

```go
_, err = client.Insert(ctx, milvusclient.NewRowBasedInsertOption("hugging_face_demo",
    map[string]any{"id": int64(1), "document": "Milvus simplifies semantic search through embeddings."},
    map[string]any{"id": int64(2), "document": "Vector embeddings convert text into searchable numeric data."},
    map[string]any{"id": int64(3), "document": "Semantic search helps users find relevant information quickly."},
))
if err != nil {
    log.Fatal(err)
}
```

```rust
let rows = vec![
    json!({"id": 1, "document": "Milvus simplifies semantic search through embeddings."}),
    json!({"id": 2, "document": "Vector embeddings convert text into searchable numeric data."}),
    json!({"id": 3, "document": "Semantic search helps users find relevant information quickly."}),
];

client
    .insert(
        InsertRequest::builder()
            .collection_name("hugging_face_demo")
            .rows(rows)
            .build()?,
    )
    .await?;
```

```cpp
milvus::EntityRows data = {
    {{"id", 1}, {"document", "Milvus simplifies semantic search through embeddings."}},
    {{"id", 2}, {"document", "Vector embeddings convert text into searchable numeric data."}},
    {{"id", 3}, {"document", "Semantic search helps users find relevant information quickly."}}
};

milvus::InsertResponse response;
auto status = client->Insert(milvus::InsertRequest()
                                .WithCollectionName("hugging_face_demo")
                                .WithRowsData(std::move(data))
                                , response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
await client.insert({
  collection_name: 'hugging_face_demo',
  fields_data: [
    { id: 1, document: 'Milvus simplifies semantic search through embeddings.' },
    { id: 2, document: 'Vector embeddings convert text into searchable numeric data.' },
    { id: 3, document: 'Semantic search helps users find relevant information quickly.' },
  ],
});
```

```csharp
await client.InsertAsync(new InsertReq
{
    CollectionName = "hugging_face_demo",
    RowsData = new[]
    {
        new Dictionary<string, object?> { ["id"] = 1L, ["document"] = "Milvus simplifies semantic search through embeddings." },
        new Dictionary<string, object?> { ["id"] = 2L, ["document"] = "Vector embeddings convert text into searchable numeric data." },
        new Dictionary<string, object?> { ["id"] = 3L, ["document"] = "Semantic search helps users find relevant information quickly." }
    }
});
```

```bash
curl --request POST \
  --url "http://localhost:19530/v2/vectordb/entities/insert" \
  --header "Authorization: Bearer root:Milvus" \
  --header "Content-Type: application/json" \
  --data '{
    "collectionName": "hugging_face_demo",
    "data": [
      { "id": 1, "document": "Milvus simplifies semantic search through embeddings." },
      { "id": 2, "document": "Vector embeddings convert text into searchable numeric data." },
      { "id": 3, "document": "Semantic search helps users find relevant information quickly." }
    ]
  }'
```

The insert operation stores the raw text and generates one embedding for each entity.

### Step 3: Search with text

Search using raw query text. Milvus uses the same Function, model, and optional inference parameters to convert the query text into an embedding before running vector search.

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
results = client.search(
    collection_name="hugging_face_demo",
    data=["How does Milvus handle semantic search?"],
    anns_field="dense",
    limit=3,
    output_fields=["document"],
)

print(results)
```

```java
SearchResp searchResp = client.search(SearchReq.builder()
        .collectionName("hugging_face_demo")
        .data(Collections.singletonList(new EmbeddedText("How does Milvus handle semantic search?")))
        .annsField("dense")
        .limit(3)
        .outputFields(Collections.singletonList("document"))
        .build());
List<List<SearchResp.SearchResult>> searchResults = searchResp.getSearchResults();
for (List<SearchResp.SearchResult> results : searchResults) {
    for (SearchResp.SearchResult result : results) {
        System.out.println(result);
    }
}
```

```go
searchResults, err := client.Search(ctx, milvusclient.NewSearchOption(
    "hugging_face_demo",
    3,
    []entity.Vector{entity.Text("How does Milvus handle semantic search?")},
).
    WithANNSField("dense").
    WithOutputFields("document"))
if err != nil {
    log.Fatal(err)
}
for _, rs := range searchResults {
    fmt.Println(rs.Fields)
}
```

```rust
let response = client
    .search(
        SearchRequest::builder()
            .collection_name("hugging_face_demo")
            .vector_field("dense")
            .vectors(SearchVectors::EmbeddedText(vec!["How does Milvus handle semantic search?".into()]))
            .limit(3)
            .output_fields(["document"])
            .build()?,
    )
    .await?;
```

```cpp
auto request = milvus::SearchRequest()
                   .WithCollectionName("hugging_face_demo")
                   .AddEmbeddedText("How does Milvus handle semantic search?")
                   .WithAnnsField("dense")
                   .WithLimit(3)
                   .AddOutputField("document");

milvus::SearchResponse response;
auto status = client->Search(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
const results = await client.search({
  collection_name: 'hugging_face_demo',
  data: ['How does Milvus handle semantic search?'],
  anns_field: 'dense',
  limit: 3,
  output_fields: ['document'],
});
console.log(results);
```

```csharp
var results = await client.SearchAsync(new SearchReq
{
    CollectionName = "hugging_face_demo",
    VectorFieldName = "dense",
    Texts = new[] { "How does Milvus handle semantic search?" },
    Limit = 3,
    Parameters = new SearchParameters { OutputFields = { "document" } }
});
```

```bash
curl --request POST \
  --url "http://localhost:19530/v2/vectordb/entities/search" \
  --header "Authorization: Bearer root:Milvus" \
  --header "Content-Type: application/json" \
  --data '{
    "collectionName": "hugging_face_demo",
    "data": ["How does Milvus handle semantic search?"],
    "annsField": "dense",
    "limit": 3,
    "outputFields": ["document"]
  }'
```

The search result contains the documents most relevant to the query text, ordered by cosine similarity.

## Troubleshooting

### The model is unavailable for feature extraction

Open the model page on Hugging Face and check the **Inference Providers** section. Confirm that `hf-inference` serves the model for `feature-extraction`. If not, select another model and update the vector field dimension if necessary.

### The returned vector dimension does not match the field

Check the model output dimension and compare it with `dim` on the Function output field. Milvus rejects a response whose vector dimension differs from the `FLOAT_VECTOR` field dimension.


### Milvus reports missing Hugging Face credentials

Confirm that the Function credential label exists in the top-level `credential` section, that the provider-level label is valid, or that `MILVUS_HUGGINGFACE_API_KEY` is present in the Milvus service environment.


## Next steps

- For general Function concepts and insert/search behavior, see [Embedding Function Overview](embedding-function-overview.md).
- To rerank vector-search candidates with hosted Hugging Face sentence-similarity scores, see [Hugging Face Ranker](hugging-face-ranker.md).
