---
id: tutorial-implement-a-time-based-ranking-in-milvus.md
title: "Tutorial: Implement Time-based Ranking in Milvus"
summary: "In many search applications, the freshness of content is just as important as its relevance. News articles, product listings, social media posts, and research papers all benefit from ranking systems that balance semantic relevance with recency. This tutorial demonstrates how to implement time-based ranking in Milvus using decay rankers."
beta: Milvus 2.6.x
---

# Tutorial: Implement Time-based Ranking in Milvus

In many search applications, the freshness of content is just as important as its relevance. News articles, product listings, social media posts, and research papers all benefit from ranking systems that balance semantic relevance with recency. This tutorial demonstrates how to implement time-based ranking in Milvus using decay rankers.

## Understand decay rankers in Milvus

Decay rankers allow you to boost or penalize documents based on numeric values (like timestamps) relative to a reference point. For time-based ranking, this means newer documents can receive higher scores than older ones, even when their semantic relevance is similar.

Milvus supports three types of decay rankers:

- **Gaussian** (`gauss`): A bell-shaped curve providing smooth, gradual decay

- **Exponential** (`exp`): Creates a sharper initial drop-off for strongly emphasizing recent content

- **Linear** (`linear`): A straight-line decay that is predictable and easy to understand

Each ranker has different characteristics that make them suitable for various use cases. For more information, refer to [Decay Ranker Overview](decay-ranker-overview.md).

## Build a time-aware search system

We'll create a news article search system that demonstrates how to effectively rank content based on both relevance and time. Let's start with the implementation:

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
import datetime
import matplotlib.pyplot as plt
import numpy as np
from pymilvus import (
    MilvusClient,
    DataType,
    Function,
    FunctionType,
    AnnSearchRequest,
)

# Create connection to the Milvus server
client = MilvusClient("http://localhost:19530")

# Define collection name
collection_name = "news_articles_tutorial"

# Clean up any existing collection with the same name
client.drop_collection(collection_name)
```

```java
import com.google.gson.JsonObject;
import io.milvus.common.clientenum.FunctionType;
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.ConsistencyLevel;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.collection.request.DropCollectionReq;
import io.milvus.v2.service.vector.request.AnnSearchReq;
import io.milvus.v2.service.vector.request.FunctionScore;
import io.milvus.v2.service.vector.request.HybridSearchReq;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.EmbeddedText;
import io.milvus.v2.service.vector.request.ranker.DecayRanker;
import io.milvus.v2.service.vector.response.SearchResp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

String collectionName = "news_articles_tutorial";
MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build());
client.dropCollection(DropCollectionReq.builder().collectionName(collectionName).build());
```

```go
import (
    "context"
    "fmt"
    "log"
    "math"
    "time"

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

collectionName := "news_articles_tutorial"
_ = client.DropCollection(ctx, milvusclient.NewDropCollectionOption(collectionName))
```

```rust
use chrono::{DateTime, Utc};
use milvus::v2::prelude::*;
use serde_json::json;
use std::collections::HashMap;

let config = ConnectConfig::new().uri("http://localhost:19530");
let client = ClientV2::new(&config).await?;

let collection_name = "news_articles_tutorial";
client.drop_collection(DropCollectionRequest::builder().collection_name(collection_name).build()?).await.ok();
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <cmath>
#include <ctime>
#include <iomanip>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

auto client = milvus::MilvusClientV2::Create();
milvus::ConnectParam connect_param{"http://localhost:19530"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

std::string collection_name = "news_articles_tutorial";
status = client->DropCollection(milvus::DropCollectionRequest().WithCollectionName(collection_name));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { DataType, FunctionType, IndexType, MetricType, MilvusClient } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({ address: "http://localhost:19530", token: "root:Milvus" });
const collection_name = "news_articles_tutorial";

await client.dropCollection({ collection_name });
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;
using System.Collections.Generic;

using var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "http://localhost:19530",
    ApiKey = "root:Milvus"
});
await client.ConnectAsync();

// Define collection name
const string collectionName = "news_articles_tutorial";

// Clean up any existing collection with the same name
await client.DropCollectionAsync(new DropCollectionReq { CollectionName = collectionName });
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/drop" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{"collectionName": "news_articles_tutorial"}'
```

## Step 1: Design the schema

For time-based search, we need to store the publication timestamp along with the content:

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
# Create schema with fields for content and temporal information
schema = client.create_schema(enable_dynamic_field=False, auto_id=True)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("headline", DataType.VARCHAR, max_length=200, enable_analyzer=True)
schema.add_field("content", DataType.VARCHAR, max_length=2000, enable_analyzer=True)
schema.add_field("dense", DataType.FLOAT_VECTOR, dim=1024)  # For dense embeddings
schema.add_field("sparse_vector", DataType.SPARSE_FLOAT_VECTOR)  # For sparse (BM25) search
schema.add_field("publish_date", DataType.INT64)  # Timestamp for decay ranking
```

```java
CreateCollectionReq.CollectionSchema schema = CreateCollectionReq.CollectionSchema.builder().build();
schema.addField(AddFieldReq.builder().fieldName("id").dataType(DataType.Int64).isPrimaryKey(true).autoID(true).build());
schema.addField(AddFieldReq.builder().fieldName("headline").dataType(DataType.VarChar).maxLength(200).enableAnalyzer(true).build());
schema.addField(AddFieldReq.builder().fieldName("content").dataType(DataType.VarChar).maxLength(2000).enableAnalyzer(true).build());
schema.addField(AddFieldReq.builder().fieldName("dense").dataType(DataType.FloatVector).dimension(1024).build());
schema.addField(AddFieldReq.builder().fieldName("sparse_vector").dataType(DataType.SparseFloatVector).build());
schema.addField(AddFieldReq.builder().fieldName("publish_date").dataType(DataType.Int64).build());
```

```go
schema := entity.NewSchema().
    WithField(entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).WithIsAutoID(true)).
    WithField(entity.NewField().WithName("headline").WithDataType(entity.FieldTypeVarChar).WithMaxLength(200).WithEnableAnalyzer(true)).
    WithField(entity.NewField().WithName("content").WithDataType(entity.FieldTypeVarChar).WithMaxLength(2000).WithEnableAnalyzer(true)).
    WithField(entity.NewField().WithName("dense").WithDataType(entity.FieldTypeFloatVector).WithDim(1024)).
    WithField(entity.NewField().WithName("sparse_vector").WithDataType(entity.FieldTypeSparseVector)).
    WithField(entity.NewField().WithName("publish_date").WithDataType(entity.FieldTypeInt64))
```

```rust
let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true).auto_id(true))
    .add_field(FieldSchema::new().name("headline").data_type(DataType::VarChar).max_length(200).enable_analyzer(true))
    .add_field(FieldSchema::new().name("content").data_type(DataType::VarChar).max_length(2000).enable_analyzer(true))
    .add_field(FieldSchema::new().name("dense").data_type(DataType::FloatVector).dimension(1024))
    .add_field(FieldSchema::new().name("sparse_vector").data_type(DataType::SparseFloatVector))
    .add_field(FieldSchema::new().name("publish_date").data_type(DataType::Int64));
```

```cpp
auto schema = std::make_shared<milvus::CollectionSchema>();
schema->AddField(milvus::FieldSchema("id", milvus::DataType::INT64).WithPrimaryKey(true).WithAutoID(true));
schema->AddField(milvus::FieldSchema("headline", milvus::DataType::VARCHAR).WithMaxLength(200).EnableAnalyzer(true));
schema->AddField(milvus::FieldSchema("content", milvus::DataType::VARCHAR).WithMaxLength(2000).EnableAnalyzer(true));
schema->AddField(milvus::FieldSchema("dense", milvus::DataType::FLOAT_VECTOR).WithDimension(1024));
schema->AddField(milvus::FieldSchema("sparse_vector", milvus::DataType::SPARSE_FLOAT_VECTOR));
schema->AddField(milvus::FieldSchema("publish_date", milvus::DataType::INT64));
```

```javascript
const fields = [
  { name: "id", data_type: DataType.Int64, is_primary_key: true, autoID: true },
  { name: "headline", data_type: DataType.VarChar, max_length: 200, enable_analyzer: true },
  { name: "content", data_type: DataType.VarChar, max_length: 2000, enable_analyzer: true },
  { name: "dense", data_type: DataType.FloatVector, dim: 1024 },
  { name: "sparse_vector", data_type: DataType.SparseFloatVector },
  { name: "publish_date", data_type: DataType.Int64 },
];
```

```csharp
// Create schema with fields for content and temporal information
var schema = new CollectionSchema
{
    Fields =
    {
        new FieldSchema("id", DataType.Int64, isPrimaryKey: true, autoId: true),
        FieldSchema.CreateVarchar("headline", maxLength: 200, enableAnalyzer: true),
        FieldSchema.CreateVarchar("content", maxLength: 2000, enableAnalyzer: true),
        FieldSchema.CreateFloatVector("dense", dimension: 1024), // For dense embeddings
        new FieldSchema("sparse_vector", DataType.SparseFloatVector), // For sparse (BM25) search
        new FieldSchema("publish_date", DataType.Int64) // Timestamp for decay ranking
    }
};
```

```bash
fields='[
  {"fieldName": "id", "dataType": "Int64", "isPrimary": true},
  {"fieldName": "headline", "dataType": "VarChar", "elementTypeParams": {"max_length": 200, "enable_analyzer": true}},
  {"fieldName": "content", "dataType": "VarChar", "elementTypeParams": {"max_length": 2000, "enable_analyzer": true}},
  {"fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": {"dim": 1024}},
  {"fieldName": "sparse_vector", "dataType": "SparseFloatVector"},
  {"fieldName": "publish_date", "dataType": "Int64"}
]'
```

## Step 2: Set up embedding functions

We'll configure both dense (semantic) and sparse (keyword) embedding functions:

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
# Create embedding function for semantic search
text_embedding_function = Function(
    name="siliconflow_embedding",
    function_type=FunctionType.TEXTEMBEDDING,
    input_field_names=["content"],
    output_field_names=["dense"],
    params={
        "provider": "siliconflow",
        "model_name": "BAAI/bge-large-en-v1.5",
        "credential": "your-api-key"
    }
)
schema.add_function(text_embedding_function)

# Create BM25 function for keyword search
bm25_function = Function(
    name="bm25",
    input_field_names=["content"],
    output_field_names=["sparse_vector"],
    function_type=FunctionType.BM25,
)
schema.add_function(bm25_function)
```

```java
schema.addFunction(CreateCollectionReq.Function.builder()
        .name("siliconflow_embedding")
        .functionType(FunctionType.TEXTEMBEDDING)
        .inputFieldNames(Collections.singletonList("content"))
        .outputFieldNames(Collections.singletonList("dense"))
        .param("provider", "siliconflow")
        .param("model_name", "BAAI/bge-large-en-v1.5")
        .param("credential", "your-api-key")
        .build());

schema.addFunction(CreateCollectionReq.Function.builder()
        .name("bm25")
        .functionType(FunctionType.BM25)
        .inputFieldNames(Collections.singletonList("content"))
        .outputFieldNames(Collections.singletonList("sparse_vector"))
        .build());
```

```go
textEmbeddingFunction := entity.NewFunction().
    WithName("siliconflow_embedding").
    WithType(entity.FunctionTypeTextEmbedding).
    WithInputFields("content").
    WithOutputFields("dense").
    WithParam("provider", "siliconflow").
    WithParam("model_name", "BAAI/bge-large-en-v1.5").
    WithParam("credential", "your-api-key")

schema = schema.WithFunction(textEmbeddingFunction)

bm25Function := entity.NewFunction().
    WithName("bm25").
    WithType(entity.FunctionTypeBM25).
    WithInputFields("content").
    WithOutputFields("sparse_vector")

schema = schema.WithFunction(bm25Function)
```

```rust
let schema = schema.add_function(
    Function::new()
        .name("siliconflow_embedding")
        .function_type(FunctionType::TextEmbedding)
        .input_fields(vec!["content"])
        .output_fields(vec!["dense"])
        .param("provider", "siliconflow")
        .param("model_name", "BAAI/bge-large-en-v1.5")
        .param("credential", "your-api-key"),
);

let schema = schema.add_function(
    Function::new()
        .name("bm25")
        .function_type(FunctionType::Bm25)
        .input_fields(vec!["content"])
        .output_fields(vec!["sparse_vector"]),
);
```

```cpp
auto embedding_function = std::make_shared<milvus::Function>("siliconflow_embedding", milvus::FunctionType::TEXTEMBEDDING);
embedding_function->AddInputFieldName("content");
embedding_function->AddOutputFieldName("dense");
embedding_function->AddParam("provider", "siliconflow");
embedding_function->AddParam("model_name", "BAAI/bge-large-en-v1.5");
embedding_function->AddParam("credential", "your-api-key");
schema->AddFunction(embedding_function);

auto bm25_function = std::make_shared<milvus::Function>("bm25", milvus::FunctionType::BM25);
bm25_function->AddInputFieldName("content");
bm25_function->AddOutputFieldName("sparse_vector");
schema->AddFunction(bm25_function);
```

```javascript
const functions = [
  {
    name: "siliconflow_embedding",
    type: FunctionType.TEXTEMBEDDING,
    input_field_names: ["content"],
    output_field_names: ["dense"],
    params: { provider: "siliconflow", model_name: "BAAI/bge-large-en-v1.5", credential: "your-api-key" },
  },
  {
    name: "bm25",
    type: FunctionType.BM25,
    input_field_names: ["content"],
    output_field_names: ["sparse_vector"],
    params: {},
  },
];
```

```csharp
// Create embedding function for semantic search
var textEmbeddingFunction = new Function(
    "siliconflow_embedding",
    FunctionType.TextEmbedding,
    inputFieldNames: new[] { "content" },
    outputFieldNames: new[] { "dense" })
{
    Params = new Dictionary<string, string>
    {
        ["provider"] = "siliconflow",
        ["model_name"] = "BAAI/bge-large-en-v1.5",
        ["credential"] = "your-api-key"
    }
};
schema.Functions.Add(textEmbeddingFunction);

// Create BM25 function for keyword search
schema.Functions.Add(new Function(
    "bm25",
    FunctionType.Bm25,
    inputFieldNames: new[] { "content" },
    outputFieldNames: new[] { "sparse_vector" }));
```

```bash
functions='[
  {
    "name": "siliconflow_embedding",
    "type": "TextEmbedding",
    "inputFieldNames": ["content"],
    "outputFieldNames": ["dense"],
    "params": {"provider": "siliconflow", "model_name": "BAAI/bge-large-en-v1.5", "credential": "your-api-key"}
  },
  {
    "name": "bm25",
    "type": "BM25",
    "inputFieldNames": ["content"],
    "outputFieldNames": ["sparse_vector"]
  }
]'
```

For details on how to use Milvus embedding functions, refer to [Embedding Function Overview](embedding-function-overview.md).

## Step 3: Configure index parameters

Let's set up the appropriate index parameters for fast vector search:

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
# Set up indexes for fast search
index_params = client.prepare_index_params()

# Dense vector index
index_params.add_index(field_name="dense", index_type="AUTOINDEX", metric_type="L2")

# Sparse vector index
index_params.add_index(
    field_name="sparse_vector",
    index_name="sparse_inverted_index",
    index_type="AUTOINDEX",
    metric_type="BM25",
)

# Create the collection with our schema and indexes
client.create_collection(
    collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level="Strong"
)
```

```java
IndexParam denseIndex = IndexParam.builder()
        .fieldName("dense")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.L2)
        .build();

IndexParam sparseIndex = IndexParam.builder()
        .fieldName("sparse_vector")
        .indexName("sparse_inverted_index")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.BM25)
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(Arrays.asList(denseIndex, sparseIndex))
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());
```

```go
denseIndex := milvusclient.NewCreateIndexOption(collectionName, "dense", index.NewAutoIndex(entity.L2)).
    WithIndexName("dense")

sparseIndex := milvusclient.NewCreateIndexOption(collectionName, "sparse_vector", index.NewAutoIndex(entity.BM25)).
    WithIndexName("sparse_inverted_index")

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(collectionName, schema).
    WithIndexOptions(denseIndex, sparseIndex).
    WithConsistencyLevel(entity.ClStrong))
if err != nil {
    log.Fatal(err)
}
```

```rust
let index_params = vec![
    IndexParam::new().field_name("dense").index_type(IndexType::AutoIndex).metric_type(MetricType::L2),
    IndexParam::new().field_name("sparse_vector").index_name("sparse_inverted_index").index_type(IndexType::AutoIndex).metric_type(MetricType::Bm25),
];

client.create_collection(CreateCollectionRequest::builder()
    .collection_name(collection_name)
    .schema(schema)
    .index_params(index_params)
    .consistency_level(ConsistencyLevel::Strong)
    .build()?)
.await?;
```

```cpp
milvus::IndexDesc dense_index("dense", "dense", milvus::IndexType::AUTOINDEX, milvus::MetricType::L2);
milvus::IndexDesc sparse_index("sparse_vector", "sparse_inverted_index", milvus::IndexType::AUTOINDEX, milvus::MetricType::BM25);

status = client->CreateCollection(milvus::CreateCollectionRequest()
                                     .WithCollectionName(collection_name)
                                     .WithCollectionSchema(schema)
                                     .WithConsistencyLevel(milvus::ConsistencyLevel::STRONG));
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }

status = client->CreateIndex(milvus::CreateIndexRequest()
                                 .WithCollectionName(collection_name)
                                 .AddIndex(std::move(dense_index))
                                 .AddIndex(std::move(sparse_index)));
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
```

```javascript
const denseIndex = {
  field_name: "dense",
  index_type: IndexType.AUTOINDEX,
  metric_type: MetricType.L2,
};

const sparseIndex = {
  field_name: "sparse_vector",
  index_name: "sparse_inverted_index",
  index_type: IndexType.AUTOINDEX,
  metric_type: MetricType.BM25,
};

await client.createCollection({
  collection_name,
  fields,
  functions,
  index_params: [denseIndex, sparseIndex],
  consistency_level: "Strong",
});
```

```csharp
// Set up indexes for fast search and create the collection
await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    ConsistencyLevel = ConsistencyLevel.Strong,
    Indexes = new[]
    {
        // Dense vector index
        new IndexParam("dense", "dense", IndexType.AutoIndex, MetricType.L2),
        // Sparse vector index
        new IndexParam("sparse_vector", "sparse_inverted_index", IndexType.AutoIndex, MetricType.Bm25)
    }
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "news_articles_tutorial",
    "schema": {
        "fields": [
            {"fieldName": "id", "dataType": "Int64", "isPrimary": true},
            {"fieldName": "headline", "dataType": "VarChar", "elementTypeParams": {"max_length": 200, "enable_analyzer": true}},
            {"fieldName": "content", "dataType": "VarChar", "elementTypeParams": {"max_length": 2000, "enable_analyzer": true}},
            {"fieldName": "dense", "dataType": "FloatVector", "elementTypeParams": {"dim": 1024}},
            {"fieldName": "sparse_vector", "dataType": "SparseFloatVector"},
            {"fieldName": "publish_date", "dataType": "Int64"}
        ],
        "functions": [
            {"name": "siliconflow_embedding", "type": "TextEmbedding", "inputFieldNames": ["content"], "outputFieldNames": ["dense"], "params": {"provider": "siliconflow", "model_name": "BAAI/bge-large-en-v1.5", "credential": "your-api-key"}},
            {"name": "bm25", "type": "BM25", "inputFieldNames": ["content"], "outputFieldNames": ["sparse_vector"]}
        ],
        "autoID": true
    },
    "indexParams": [
        {"fieldName": "dense", "indexType": "AUTOINDEX", "metricType": "L2"},
        {"fieldName": "sparse_vector", "indexName": "sparse_inverted_index", "indexType": "AUTOINDEX", "metricType": "BM25"}
    ],
    "consistencyLevel": "Strong"
}'
```

## Step 4: Prepare sample data

For this tutorial, we'll create a set of news articles with different publication dates. Notice how we've included pairs of articles with nearly identical content but different dates to clearly demonstrate the decay ranking effect:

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
# Get current time
current_time = int(datetime.datetime.now().timestamp())
current_date = datetime.datetime.fromtimestamp(current_time)
print(f"Current time: {current_date.strftime('%Y-%m-%d %H:%M:%S')}")

# Sample news articles spanning different dates
articles = [
    {
        "headline": "AI Breakthrough Enables Medical Diagnosis Advancement",
        "content": "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.",
        "publish_date": int((current_date - datetime.timedelta(days=120)).timestamp())  # ~4 months ago
    },
    {
        "headline": "Tech Giants Compete in New AI Race",
        "content": "Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.",
        "publish_date": int((current_date - datetime.timedelta(days=60)).timestamp())  # ~2 months ago
    },
    {
        "headline": "AI Ethics Guidelines Released by International Body",
        "content": "A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.",
        "publish_date": int((current_date - datetime.timedelta(days=30)).timestamp())  # 1 month ago
    },
    {
        "headline": "Latest Deep Learning Models Show Remarkable Progress",
        "content": "The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.",
        "publish_date": int((current_date - datetime.timedelta(days=15)).timestamp())  # 15 days ago
    },
    # Articles with identical content but different dates
    {
        "headline": "AI Research Advancements Published in January",
        "content": "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.",
        "publish_date": int((current_date - datetime.timedelta(days=90)).timestamp())  # ~3 months ago
    },
    {
        "headline": "New AI Research Results Released This Week",
        "content": "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.",
        "publish_date": int((current_date - datetime.timedelta(days=5)).timestamp())  # Very recent - 5 days ago
    },
    {
        "headline": "AI Development Updates Released Yesterday",
        "content": "Recent developments in artificial intelligence research are showing promising results across various applications.",
        "publish_date": int((current_date - datetime.timedelta(days=1)).timestamp())  # Just yesterday
    },
]

# Insert articles into the collection
client.insert(collection_name, articles)
print(f"Inserted {len(articles)} articles into the collection")
```

```java
long currentTime = System.currentTimeMillis() / 1000;

List<JsonObject> data = new ArrayList<>();
JsonObject a1 = new JsonObject();
a1.addProperty("headline", "AI Breakthrough Enables Medical Diagnosis Advancement");
a1.addProperty("content", "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.");
a1.addProperty("publish_date", currentTime - 120L * 24 * 60 * 60);
data.add(a1);
// ... add the other sample articles the same way

client.insert(InsertReq.builder()
        .collectionName(collectionName)
        .data(data)
        .build());
```

```go
currentTime := time.Now().Unix()

articles := []any{
    map[string]any{
        "headline":     "AI Breakthrough Enables Medical Diagnosis Advancement",
        "content":      "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.",
        "publish_date": currentTime - 120*24*60*60, // ~4 months ago
    },
    map[string]any{
        "headline":     "Tech Giants Compete in New AI Race",
        "content":      "Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.",
        "publish_date": currentTime - 60*24*60*60, // ~2 months ago
    },
    map[string]any{
        "headline":     "AI Ethics Guidelines Released by International Body",
        "content":      "A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.",
        "publish_date": currentTime - 30*24*60*60, // 1 month ago
    },
    map[string]any{
        "headline":     "Latest Deep Learning Models Show Remarkable Progress",
        "content":      "The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.",
        "publish_date": currentTime - 15*24*60*60, // 15 days ago
    },
    map[string]any{
        "headline":     "AI Research Advancements Published in January",
        "content":      "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.",
        "publish_date": currentTime - 90*24*60*60, // ~3 months ago
    },
    map[string]any{
        "headline":     "New AI Research Results Released This Week",
        "content":      "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.",
        "publish_date": currentTime - 5*24*60*60, // Very recent - 5 days ago
    },
    map[string]any{
        "headline":     "AI Development Updates Released Yesterday",
        "content":      "Recent developments in artificial intelligence research are showing promising results across various applications.",
        "publish_date": currentTime - 1*24*60*60, // Just yesterday
    },
}

_, err = client.Insert(ctx, milvusclient.NewRowBasedInsertOption(collectionName, articles...))
if err != nil {
    log.Fatal(err)
}
```

```rust
let current_time = Utc::now().timestamp();

let articles = vec![
    json!({"headline": "AI Breakthrough Enables Medical Diagnosis Advancement", "content": "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.", "publish_date": current_time - 120*24*60*60}),
    // ... add the other sample articles the same way
];

let insert_req = InsertRequest::builder()
    .collection_name(collection_name)
    .rows(articles)
    .build()?;
client.insert(insert_req).await?;
```

```cpp
auto current_time = std::time(nullptr);

milvus::EntityRows rows;
milvus::EntityRow a1{
    {"headline", "AI Breakthrough Enables Medical Diagnosis Advancement"},
    {"content", "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases."},
    {"publish_date", (int64_t)current_time - 120 * 24 * 60 * 60},
};
rows.emplace_back(std::move(a1));
// ... add the other sample articles the same way

milvus::InsertResponse ir;
status = client->Insert(milvus::InsertRequest().WithCollectionName(collection_name).WithRowsData(std::move(rows)), ir);
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
```

```javascript
const current_time = Math.floor(Date.now() / 1000);

const data = [
  {
    headline: "AI Breakthrough Enables Medical Diagnosis Advancement",
    content: "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.",
    publish_date: current_time - 120 * 24 * 60 * 60,
  },
  // ... add the other sample articles the same way
];

await client.insert({ collection_name, data });
```

```csharp
// Get current time
long currentTime = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
DateTimeOffset currentDate = DateTimeOffset.FromUnixTimeSeconds(currentTime);
Console.WriteLine($"Current time: {currentDate:yyyy-MM-dd HH:mm:ss}");

// Sample news articles spanning different dates
var articles = new List<IDictionary<string, object?>>();
string[][] articleData =
[
    ["AI Breakthrough Enables Medical Diagnosis Advancement", "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.", "120"],
    ["Tech Giants Compete in New AI Race", "Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.", "60"],
    ["AI Ethics Guidelines Released by International Body", "A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.", "30"],
    ["Latest Deep Learning Models Show Remarkable Progress", "The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.", "15"],
    ["AI Research Advancements Published in January", "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.", "90"],
    ["New AI Research Results Released This Week", "Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.", "5"],
    ["AI Development Updates Released Yesterday", "Recent developments in artificial intelligence research are showing promising results across various applications.", "1"]
];
foreach (var row in articleData)
{
    articles.Add(new Dictionary<string, object?>
    {
        ["headline"] = row[0],
        ["content"] = row[1],
        ["publish_date"] = currentTime - long.Parse(row[2]) * 24L * 60 * 60
    });
}

// Insert articles into the collection
await client.InsertAsync(new InsertReq { CollectionName = collectionName, RowsData = articles });
Console.WriteLine($"Inserted {articles.Count} articles into the collection");
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/insert" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "news_articles_tutorial",
    "data": [
        {"headline": "AI Breakthrough Enables Medical Diagnosis Advancement", "content": "Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.", "publish_date": "<unix timestamp of ~120 days ago>"}
    ]
}'
```

## Step 5: Configure different decay rankers

Now let's create three different decay rankers, each with distinct parameters to highlight their differences:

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
# Use current time as reference point
print(f"Using current time as reference point")

# Create a Gaussian decay ranker
gaussian_ranker = Function(
    name="time_decay_gaussian",
    input_field_names=["publish_date"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "decay",
        "function": "gauss",           # Gaussian/bell curve decay
        "origin": current_time,        # Current time as reference point
        "offset": 7 * 24 * 60 * 60,    # One week (full relevance)
        "decay": 0.5,                  # Articles from two weeks ago have half relevance
        "scale": 14 * 24 * 60 * 60     # Two weeks scale parameter
    }
)

# Create an exponential decay ranker with different parameters
exponential_ranker = Function(
    name="time_decay_exponential",
    input_field_names=["publish_date"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "decay",
        "function": "exp",             # Exponential decay
        "origin": current_time,        # Current time as reference point
        "offset": 3 * 24 * 60 * 60,    # Shorter offset (3 days vs 7 days)
        "decay": 0.3,                  # Steeper decay (0.3 vs 0.5)
        "scale": 10 * 24 * 60 * 60     # Different scale (10 days vs 14 days)
    }
)

# Create a linear decay ranker
linear_ranker = Function(
    name="time_decay_linear",
    input_field_names=["publish_date"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "decay",
        "function": "linear",          # Linear decay
        "origin": current_time,        # Current time as reference point
        "offset": 7 * 24 * 60 * 60,    # One week (full relevance)
        "decay": 0.5,                  # Articles from two weeks ago have half relevance
        "scale": 14 * 24 * 60 * 60     # Two weeks scale parameter
    }
)
```

```java
long currentTime = System.currentTimeMillis() / 1000;

DecayRanker gaussianRanker = DecayRanker.builder()
        .name("time_decay_gaussian")
        .inputFieldNames(Collections.singletonList("publish_date"))
        .function("gauss")
        .origin(currentTime)
        .offset(7L * 24 * 60 * 60)
        .decay(0.5)
        .scale(14L * 24 * 60 * 60)
        .build();

DecayRanker exponentialRanker = DecayRanker.builder()
        .name("time_decay_exponential")
        .inputFieldNames(Collections.singletonList("publish_date"))
        .function("exp")
        .origin(currentTime)
        .offset(3L * 24 * 60 * 60)
        .decay(0.3)
        .scale(10L * 24 * 60 * 60)
        .build();

DecayRanker linearRanker = DecayRanker.builder()
        .name("time_decay_linear")
        .inputFieldNames(Collections.singletonList("publish_date"))
        .function("linear")
        .origin(currentTime)
        .offset(7L * 24 * 60 * 60)
        .decay(0.5)
        .scale(14L * 24 * 60 * 60)
        .build();
```

```go
gaussianRanker := entity.NewFunction().
    WithName("time_decay_gaussian").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("publish_date").
    WithParam("reranker", "decay").
    WithParam("function", "gauss").
    WithParam("origin", fmt.Sprintf("%d", currentTime)).
    WithParam("offset", "604800").
    WithParam("decay", "0.5").
    WithParam("scale", "1209600")

exponentialRanker := entity.NewFunction().
    WithName("time_decay_exponential").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("publish_date").
    WithParam("reranker", "decay").
    WithParam("function", "exp").
    WithParam("origin", fmt.Sprintf("%d", currentTime)).
    WithParam("offset", "259200").
    WithParam("decay", "0.3").
    WithParam("scale", "864000")

linearRanker := entity.NewFunction().
    WithName("time_decay_linear").
    WithType(entity.FunctionTypeRerank).
    WithInputFields("publish_date").
    WithParam("reranker", "decay").
    WithParam("function", "linear").
    WithParam("origin", fmt.Sprintf("%d", currentTime)).
    WithParam("offset", "604800").
    WithParam("decay", "0.5").
    WithParam("scale", "1209600")
```

```rust
let current_time = Utc::now().timestamp();

let gaussian_ranker = Function::new()
    .name("time_decay_gaussian")
    .function_type(FunctionType::Rerank)
    .input_fields(vec!["publish_date"])
    .param("reranker", "decay")
    .param("function", "gauss")
    .param("origin", current_time.to_string())
    .param("offset", "604800")
    .param("decay", "0.5")
    .param("scale", "1209600");

let exponential_ranker = Function::new()
    .name("time_decay_exponential")
    .function_type(FunctionType::Rerank)
    .input_fields(vec!["publish_date"])
    .param("reranker", "decay")
    .param("function", "exp")
    .param("origin", current_time.to_string())
    .param("offset", "259200")
    .param("decay", "0.3")
    .param("scale", "864000");

let linear_ranker = Function::new()
    .name("time_decay_linear")
    .function_type(FunctionType::Rerank)
    .input_fields(vec!["publish_date"])
    .param("reranker", "decay")
    .param("function", "linear")
    .param("origin", current_time.to_string())
    .param("offset", "604800")
    .param("decay", "0.5")
    .param("scale", "1209600");
```

```cpp
auto current_time = std::time(nullptr);

auto gaussian_ranker = std::make_shared<milvus::DecayRerank>("time_decay_gaussian");
gaussian_ranker->AddInputFieldName("publish_date");
gaussian_ranker->SetFunction("gauss");
gaussian_ranker->SetOrigin(current_time);
gaussian_ranker->SetOffset(7 * 24 * 60 * 60);
gaussian_ranker->SetDecay(0.5);
gaussian_ranker->SetScale(14 * 24 * 60 * 60);

auto exponential_ranker = std::make_shared<milvus::DecayRerank>("time_decay_exponential");
exponential_ranker->AddInputFieldName("publish_date");
exponential_ranker->SetFunction("exp");
exponential_ranker->SetOrigin(current_time);
exponential_ranker->SetOffset(3 * 24 * 60 * 60);
exponential_ranker->SetDecay(0.3);
exponential_ranker->SetScale(10 * 24 * 60 * 60);

auto linear_ranker = std::make_shared<milvus::DecayRerank>("time_decay_linear");
linear_ranker->AddInputFieldName("publish_date");
linear_ranker->SetFunction("linear");
linear_ranker->SetOrigin(current_time);
linear_ranker->SetOffset(7 * 24 * 60 * 60);
linear_ranker->SetDecay(0.5);
linear_ranker->SetScale(14 * 24 * 60 * 60);
```

```javascript
const current_time = Math.floor(Date.now() / 1000);

const gaussian_ranker = {
  name: "time_decay_gaussian",
  input_field_names: ["publish_date"],
  type: FunctionType.RERANK,
  params: {
    reranker: "decay", function: "gauss", origin: current_time,
    offset: 7 * 24 * 60 * 60, decay: 0.5, scale: 14 * 24 * 60 * 60,
  },
};

const exponential_ranker = {
  name: "time_decay_exponential",
  input_field_names: ["publish_date"],
  type: FunctionType.RERANK,
  params: {
    reranker: "decay", function: "exp", origin: current_time,
    offset: 3 * 24 * 60 * 60, decay: 0.3, scale: 10 * 24 * 60 * 60,
  },
};

const linear_ranker = {
  name: "time_decay_linear",
  input_field_names: ["publish_date"],
  type: FunctionType.RERANK,
  params: {
    reranker: "decay", function: "linear", origin: current_time,
    offset: 7 * 24 * 60 * 60, decay: 0.5, scale: 14 * 24 * 60 * 60,
  },
};
```

```csharp
// Use current time as reference point
Console.WriteLine("Using current time as reference point");

// Create a Gaussian decay ranker
var gaussianRanker = new DecayRerank("time_decay_gaussian")
    .WithInputField("publish_date")
    .WithFunction("gauss")           // Gaussian/bell curve decay
    .WithOrigin(currentTime)         // Current time as reference point
    .WithOffset(7L * 24 * 60 * 60)   // One week (full relevance)
    .WithDecay(0.5f)                 // Articles from two weeks ago have half relevance
    .WithScale(14L * 24 * 60 * 60);  // Two weeks scale parameter

// Create an exponential decay ranker with different parameters
var exponentialRanker = new DecayRerank("time_decay_exponential")
    .WithInputField("publish_date")
    .WithFunction("exp")             // Exponential decay
    .WithOrigin(currentTime)         // Current time as reference point
    .WithOffset(3L * 24 * 60 * 60)   // Shorter offset (3 days vs 7 days)
    .WithDecay(0.3f)                 // Steeper decay (0.3 vs 0.5)
    .WithScale(10L * 24 * 60 * 60);  // Different scale (10 days vs 14 days)

// Create a linear decay ranker
var linearRanker = new DecayRerank("time_decay_linear")
    .WithInputField("publish_date")
    .WithFunction("linear")          // Linear decay
    .WithOrigin(currentTime)         // Current time as reference point
    .WithOffset(7L * 24 * 60 * 60)   // One week (full relevance)
    .WithDecay(0.5f)                 // Articles from two weeks ago have half relevance
    .WithScale(14L * 24 * 60 * 60);  // Two weeks scale parameter
```

```bash
# Note: REST API run_analyzer / search rankers use the "type": "Rerank" function object.
gaussian_ranker='{
  "name": "time_decay_gaussian",
  "type": "Rerank",
  "inputFieldNames": ["publish_date"],
  "params": {"reranker": "decay", "function": "gauss", "origin": "<current unix timestamp>", "offset": 604800, "decay": 0.5, "scale": 1209600}
}'
```

In the preceding code:

- `reranker`: Set to `decay` for time-based decay functions

- `function`: The type of decay function (gauss, exp, or linear)

- `origin`: The reference point (usually current time)

- `offset`: The period during which documents maintain full relevance

- `scale`: Controls how quickly relevance decreases beyond the offset

- `decay`: The decay factor at offset+scale (e.g., 0.5 means half relevance)

Notice that we've configured the exponential ranker with different parameters to demonstrate how you can tune these functions for different behaviors.

## Step 6: Visualize the decay rankers

Before performing searches, let's create a visual comparison of how these differently configured decay rankers behave:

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
# Visualize the decay functions with different parameters
days = np.linspace(0, 90, 100)
# Gaussian: offset=7, scale=14, decay=0.5
gaussian_values = [1.0 if d <= 7 else (0.5 ** ((d - 7) / 14)) for d in days]
# Exponential: offset=3, scale=10, decay=0.3
exponential_values = [1.0 if d <= 3 else (0.3 ** ((d - 3) / 10)) for d in days]
# Linear: offset=7, scale=14, decay=0.5
linear_values = [1.0 if d <= 7 else max(0, 1.0 - ((d - 7) / 14) * 0.5) for d in days]

plt.figure(figsize=(10, 6))
plt.plot(days, gaussian_values, label='Gaussian (offset=7, scale=14, decay=0.5)')
plt.plot(days, exponential_values, label='Exponential (offset=3, scale=10, decay=0.3)')
plt.plot(days, linear_values, label='Linear (offset=7, scale=14, decay=0.5)')
plt.axhline(y=0.5, color='gray', linestyle='--', alpha=0.5, label='Half relevance')
plt.xlabel('Days ago')
plt.ylabel('Relevance factor')
plt.title('Decay Functions Comparison')
plt.legend()
plt.grid(True)
plt.savefig('decay_functions.png')
plt.close()

# Print numerical representation
print("\n=== TIME DECAY EFFECT VISUALIZATION ===")
print("Days ago | Gaussian | Exponential | Linear")
print("-----------------------------------------")
for days in [0, 3, 7, 10, 14, 21, 30, 60, 90]:
    # Calculate decay factors based on the parameters in our rankers
    gaussian_decay = 1.0 if days <= 7 else (0.5 ** ((days - 7) / 14))
    exponential_decay = 1.0 if days <= 3 else (0.3 ** ((days - 3) / 10))
    linear_decay = 1.0 if days <= 7 else max(0, 1.0 - ((days - 7) / 14) * 0.5)

    print(f"{days:2d} days | {gaussian_decay:.4f}   | {exponential_decay:.4f}     | {linear_decay:.4f}")
```

```java
// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-java.
```

```go
// Note: This visualization step uses Python matplotlib and is not applicable to the Go SDK.
```

```rust
// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-rust.
```

```cpp
// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-cpp.
```

```javascript
// Note: This visualization step uses Python matplotlib and is not applicable to the Node.js SDK.
```

```csharp
// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-csharp.
```

```bash
# Note: This visualization step uses Python matplotlib and is not applicable to the REST API.
```

Expected output:

```python
=== TIME DECAY EFFECT VISUALIZATION ===
Days ago | Gaussian | Exponential | Linear
-----------------------------------------
 0 days | 1.0000   | 1.0000     | 1.0000
 3 days | 1.0000   | 1.0000     | 1.0000
 7 days | 1.0000   | 0.6178     | 1.0000
10 days | 0.8620   | 0.4305     | 0.8929
14 days | 0.7071   | 0.2660     | 0.7500
21 days | 0.5000   | 0.1145     | 0.5000
30 days | 0.3202   | 0.0387     | 0.1786
60 days | 0.0725   | 0.0010     | 0.0000
90 days | 0.0164   | 0.0000     | 0.0000
```

## Step 7: Helper function for results display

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
# Helper function to format search results with dates and scores
def print_search_results(results, title):
    print(f"\n=== {title} ===")
    for i, hit in enumerate(results[0]):
        publish_date = datetime.datetime.fromtimestamp(hit.get('publish_date'))
        days_from_now = (current_time - hit.get('publish_date')) / (24 * 60 * 60)

        print(f"{i+1}. {hit.get('headline')}")
        print(f"   Published: {publish_date.strftime('%Y-%m-%d')} ({int(days_from_now)} days ago)")
        print(f"   Score: {hit.score:.4f}")
        print()
```

```java
private static void printSearchResults(SearchResp resp, String title) {
    System.out.println("\n=== " + title + " ===");
    long currentTime = System.currentTimeMillis() / 1000;
    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
    int rank = 1;
    for (SearchResp.SearchResult hit : resp.getSearchResults().get(0)) {
        long publishDate = ((Number) hit.getEntity().get("publish_date")).longValue();
        long daysFromNow = (currentTime - publishDate) / (24 * 60 * 60);
        System.out.println((rank++) + ". " + hit.getEntity().get("headline"));
        System.out.println("   Published: " + sdf.format(new Date(publishDate * 1000)) + " (" + daysFromNow + " days ago)");
        System.out.printf("   Score: %.4f%n", hit.getScore());
        System.out.println();
    }
}
```

```go
func printSearchResults(results []milvusclient.ResultSet, title string) {
    fmt.Printf("\n=== %s ===\n", title)
    currentTime := time.Now().Unix()
    for _, rs := range results {
        for j := 0; j < rs.ResultCount; j++ {
            headline, _ := rs.GetColumn("headline").GetAsString(j)
            publishDate, _ := rs.GetColumn("publish_date").GetAsInt64(j)
            daysFromNow := (currentTime - publishDate) / (24 * 60 * 60)

            fmt.Printf("%d. %s\n", j+1, headline)
            fmt.Printf("   Published: %s (%d days ago)\n", time.Unix(publishDate, 0).Format("2006-01-02"), daysFromNow)
            fmt.Printf("   Score: %.4f\n", rs.Scores[j])
        }
    }
}
```

```rust
fn print_search_results(results: &[SingleResult], title: &str) {
    println!("\n=== {} ===", title);
    let current_time = Utc::now().timestamp();
    for result in results {
        for (i, row) in result.rows().unwrap().enumerate() {
            let headline = row.get_str("headline").unwrap();
            let publish_date = row.get_i64("publish_date").unwrap();
            let days_from_now = (current_time - publish_date) / (24 * 60 * 60);

            println!("{}. {}", i + 1, headline);
            println!(
                "   Published: {} ({} days ago)",
                DateTime::from_timestamp(publish_date, 0)
                    .unwrap()
                    .format("%Y-%m-%d"),
                days_from_now
            );
            println!("   Score: {:.4}", result.get_scores()[i]);
        }
    }
}
```

```cpp
void PrintSearchResults(const milvus::SearchResponse& resp, const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
    std::time_t current_time = std::time(nullptr);
    for (const auto& result : resp.Results().Results()) {
        auto headlines = result.OutputField<milvus::VarCharFieldData>("headline");
        auto publish_dates = result.OutputField<milvus::Int64FieldData>("publish_date");
        for (size_t i = 0; i < result.GetRowCount(); ++i) {
            std::time_t ts = publish_dates->Data()[i];
            long days_from_now = (current_time - ts) / (24 * 60 * 60);
            std::tm tmv = *std::localtime(&ts);
            char buf[11];
            std::strftime(buf, sizeof(buf), "%Y-%m-%d", &tmv);
            std::cout << i + 1 << ". " << headlines->Data()[i] << std::endl;
            std::cout << "   Published: " << buf << " (" << days_from_now << " days ago)" << std::endl;
            std::cout << "   Score: " << std::fixed << std::setprecision(4) << result.Scores()[i] << std::endl;
            std::cout << std::endl;
        }
    }
}
```

```javascript
function printSearchResults(results, title) {
  console.log(`
=== ${title} ===`);
  const current_time = Math.floor(Date.now() / 1000);
  results.forEach((hit, i) => {
    const publish_date = Number(hit.publish_date);
    const days_from_now = Math.floor((current_time - publish_date) / (24 * 60 * 60));
    const d = new Date(publish_date * 1000);
    const publish_str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    console.log(`${i + 1}. ${hit.headline}`);
    console.log(`   Published: ${publish_str} (${days_from_now} days ago)`);
    console.log(`   Score: ${Number(hit.score).toFixed(4)}`);
  });
}
```

```csharp
// Helper function to format search results with dates and scores
static void PrintSearchResults(SearchResp results, string title)
{
    Console.WriteLine($"\n=== {title} ===");
    long currentTime = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    SingleResult? single = results.SingleResults?.FirstOrDefault();
    if (single is null)
    {
        return;
    }
    for (int i = 0; i < single.Scores.Count; i++)
    {
        IReadOnlyDictionary<string, object?> row = single.GetRow(i);
        long publishDate = Convert.ToInt64(row["publish_date"]);
        long daysFromNow = (currentTime - publishDate) / (24 * 60 * 60);
        DateTimeOffset date = DateTimeOffset.FromUnixTimeSeconds(publishDate);
        Console.WriteLine($"{i + 1}. {row["headline"]}");
        Console.WriteLine($"   Published: {date:yyyy-MM-dd} ({daysFromNow} days ago)");
        Console.WriteLine($"   Score: {single.Scores[i]:F4}");
        Console.WriteLine();
    }
}
```

```bash
print_search_results() {
    local title="$1"
    local json="$2"
    local current_time=$(date +%s)
    local rank=1

    echo ""
    echo "=== $title ==="
    echo "$json" | jq -r '.data[] | [.headline, .publish_date, .distance] | @tsv' |
    while IFS=$'\t' read -r headline publish_date distance; do
        local days=$(( (current_time - publish_date) / (24 * 60 * 60) ))
        echo "$rank. $headline"
        echo "   Published: $(date -d "@$publish_date" +%Y-%m-%d) ($days days ago)"
        printf "   Score: %.4f\n" "$distance"
        echo ""
        ((rank++))
    done
}
```

## Step 8: Compare standard vs. decay-based search

Now let's run a search query and compare the results with and without decay ranking:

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
# Define our search query
query = "artificial intelligence advancements"

# 1. Search without decay ranking (purely based on semantic relevance)
standard_results = client.search(
    collection_name,
    data=[query],
    anns_field="dense",
    limit=7,  # Get all our articles
    output_fields=["headline", "content", "publish_date"],
    consistency_level="Strong"
)
print_search_results(standard_results, "SEARCH RESULTS WITHOUT DECAY RANKING")

# Store original scores for later comparison
original_scores = {}
for hit in standard_results[0]:
    original_scores[hit.get('headline')] = hit.score

# 2. Search with each decay function
# Gaussian decay
gaussian_results = client.search(
    collection_name,
    data=[query],
    anns_field="dense",
    limit=7,
    output_fields=["headline", "content", "publish_date"],
    ranker=gaussian_ranker,
    consistency_level="Strong"
)
print_search_results(gaussian_results, "SEARCH RESULTS WITH GAUSSIAN DECAY RANKING")

# Exponential decay
exponential_results = client.search(
    collection_name,
    data=[query],
    anns_field="dense",
    limit=7,
    output_fields=["headline", "content", "publish_date"],
    ranker=exponential_ranker,
    consistency_level="Strong"
)
print_search_results(exponential_results, "SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING")

# Linear decay
linear_results = client.search(
    collection_name,
    data=[query],
    anns_field="dense",
    limit=7,
    output_fields=["headline", "content", "publish_date"],
    ranker=linear_ranker,
    consistency_level="Strong"
)
print_search_results(linear_results, "SEARCH RESULTS WITH LINEAR DECAY RANKING")
```

```java
String query = "artificial intelligence advancements";

// 1. Search without decay ranking
SearchResp standard = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new EmbeddedText(query)))
        .annsField("dense")
        .limit(7)
        .outputFields(Arrays.asList("headline", "content", "publish_date"))
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

// 2. Search with Gaussian decay
SearchResp gaussian = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new EmbeddedText(query)))
        .annsField("dense")
        .limit(7)
        .outputFields(Arrays.asList("headline", "content", "publish_date"))
        .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

// 3. Search with exponential decay
SearchResp exponential = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new EmbeddedText(query)))
        .annsField("dense")
        .limit(7)
        .outputFields(Arrays.asList("headline", "content", "publish_date"))
        .functionScore(FunctionScore.builder().addFunction(exponentialRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

// 4. Search with linear decay
SearchResp linear = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new EmbeddedText(query)))
        .annsField("dense")
        .limit(7)
        .outputFields(Arrays.asList("headline", "content", "publish_date"))
        .functionScore(FunctionScore.builder().addFunction(linearRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());
```

```go
query := "artificial intelligence advancements"

// 1. Search without decay ranking
standard, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 7, []entity.Vector{entity.Text(query)}).
    WithANNSField("dense").
    WithOutputFields("headline", "content", "publish_date").
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(standard, "SEARCH RESULTS WITHOUT DECAY RANKING")

// 2. Search with Gaussian decay
gaussian, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 7, []entity.Vector{entity.Text(query)}).
    WithANNSField("dense").
    WithOutputFields("headline", "content", "publish_date").
    WithFunctionReranker(gaussianRanker).
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(gaussian, "SEARCH RESULTS WITH GAUSSIAN DECAY RANKING")

// 3. Search with exponential decay
exponential, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 7, []entity.Vector{entity.Text(query)}).
    WithANNSField("dense").
    WithOutputFields("headline", "content", "publish_date").
    WithFunctionReranker(exponentialRanker).
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(exponential, "SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING")

// 4. Search with linear decay
linear, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 7, []entity.Vector{entity.Text(query)}).
    WithANNSField("dense").
    WithOutputFields("headline", "content", "publish_date").
    WithFunctionReranker(linearRanker).
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(linear, "SEARCH RESULTS WITH LINEAR DECAY RANKING")
```

```rust
let query = "artificial intelligence advancements";

let search_req = |ranker: Function| {
    SearchRequest::builder()
        .collection_name(collection_name)
        .vector_field("dense")
        .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
        .limit(7)
        .output_fields(vec!["headline", "content", "publish_date"])
        .rerank(FunctionScore::new().add_function(ranker))
        .consistency_level(ConsistencyLevel::Strong)
        .build()
};

let standard = client.search(SearchRequest::builder()
    .collection_name(collection_name)
    .vector_field("dense")
    .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
    .limit(7)
    .output_fields(vec!["headline", "content", "publish_date"])
    .consistency_level(ConsistencyLevel::Strong)
    .build()?)
.await?;

let gaussian = client.search(search_req(gaussian_ranker.clone())?).await?;
let exponential = client.search(search_req(exponential_ranker.clone())?).await?;
let linear = client.search(search_req(linear_ranker.clone())?).await?;
```

```cpp
std::string query = "artificial intelligence advancements";

auto build_req = [&](const milvus::FunctionPtr& ranker) {
    return milvus::SearchRequest()
        .WithCollectionName(collection_name)
        .WithAnnsField("dense")
        .AddEmbeddedText(query)
        .WithLimit(7)
        .AddOutputField("headline")
        .AddOutputField("content")
        .AddOutputField("publish_date")
        .WithConsistencyLevel(milvus::ConsistencyLevel::STRONG)
        .WithRerank(std::make_shared<milvus::FunctionScore>());
};

milvus::SearchResponse standard, gaussian, exponential, linear;
status = client->Search(build_req(nullptr), standard);
milvus::SearchResponse g_resp, e_resp, l_resp;
status = client->Search(build_req(gaussian_ranker).WithRerank(MakeFunctionScore(gaussian_ranker)), g_resp);
status = client->Search(build_req(exponential_ranker).WithRerank(MakeFunctionScore(exponential_ranker)), e_resp);
status = client->Search(build_req(linear_ranker).WithRerank(MakeFunctionScore(linear_ranker)), l_resp);
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
```

```javascript
const query = "artificial intelligence advancements";

// 1. Search without decay ranking
const standard = await client.search({
  collection_name, anns_field: "dense", data: [query], limit: 7,
  output_fields: ["headline", "content", "publish_date"], consistency_level: "Strong",
});

// 2. Search with Gaussian decay
const gaussian = await client.search({
  collection_name, anns_field: "dense", data: [query], limit: 7,
  output_fields: ["headline", "content", "publish_date"], rerank: gaussian_ranker, consistency_level: "Strong",
});

// 3. Search with exponential decay
const exponential = await client.search({
  collection_name, anns_field: "dense", data: [query], limit: 7,
  output_fields: ["headline", "content", "publish_date"], rerank: exponential_ranker, consistency_level: "Strong",
});

// 4. Search with linear decay
const linear = await client.search({
  collection_name, anns_field: "dense", data: [query], limit: 7,
  output_fields: ["headline", "content", "publish_date"], rerank: linear_ranker, consistency_level: "Strong",
});
```

```csharp
// Define our search query
string query = "artificial intelligence advancements";

// 1. Search without decay ranking (purely based on semantic relevance)
SearchResp standardResults = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "dense",
    Texts = new[] { query },
    Limit = 7, // Get all our articles
    Parameters = new SearchParameters
    {
        OutputFields = { "headline", "content", "publish_date" },
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(standardResults, "SEARCH RESULTS WITHOUT DECAY RANKING");

// Store original scores for later comparison
var originalScores = new Dictionary<string, float>();
SingleResult? standardSingle = standardResults.SingleResults?.FirstOrDefault();
if (standardSingle is not null)
{
    for (int i = 0; i < standardSingle.Scores.Count; i++)
    {
        string headline = Convert.ToString(standardSingle.GetRow(i)["headline"]) ?? "";
        originalScores[headline] = standardSingle.Scores[i];
    }
}

// 2. Search with each decay function
// Gaussian decay
SearchResp gaussianResults = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "dense",
    Texts = new[] { query },
    Limit = 7,
    Parameters = new SearchParameters
    {
        OutputFields = { "headline", "content", "publish_date" },
        FunctionScoreReranker = gaussianRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(gaussianResults, "SEARCH RESULTS WITH GAUSSIAN DECAY RANKING");

// Exponential decay
SearchResp exponentialResults = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "dense",
    Texts = new[] { query },
    Limit = 7,
    Parameters = new SearchParameters
    {
        OutputFields = { "headline", "content", "publish_date" },
        FunctionScoreReranker = exponentialRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(exponentialResults, "SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING");

// Linear decay
SearchResp linearResults = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "dense",
    Texts = new[] { query },
    Limit = 7,
    Parameters = new SearchParameters
    {
        OutputFields = { "headline", "content", "publish_date" },
        FunctionScoreReranker = linearRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(linearResults, "SEARCH RESULTS WITH LINEAR DECAY RANKING");
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

# 1. Search without decay ranking
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/search" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "news_articles_tutorial",
    "annsField": "dense",
    "data": ["artificial intelligence advancements"],
    "limit": 7,
    "outputFields": ["headline", "content", "publish_date"],
    "consistencyLevel": "Strong"
}'

# 2. Search with Gaussian decay (add "functionScore" with a Rerank function as shown in Step 5)
```

Expected output:

```python
=== SEARCH RESULTS WITHOUT DECAY RANKING ===
1. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

2. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.4315

3. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

4. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.6671

5. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.6674

6. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.7279

7. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.7661

=== SEARCH RESULTS WITH GAUSSIAN DECAY RANKING ===
1. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.5322

2. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

3. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.1180

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0000

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000

=== SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING ===
1. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

2. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.3392

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.1574

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.0297

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0007

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000

=== SEARCH RESULTS WITH LINEAR DECAY RANKING ===
1. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.4767

2. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

3. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.3831

4. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

5. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.3640

6. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.3335

7. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.2158
```

## Step 9: Understand score calculation

Let's break down how final scores are calculated by combining original relevance with decay factors:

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
# Add a detailed breakdown for the first 3 results from Gaussian decay
print("\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===")
for item in gaussian_results[0][:3]:
    headline = item.get('headline')
    publish_date = datetime.datetime.fromtimestamp(item.get('publish_date'))
    days_ago = (current_time - item.get('publish_date')) / (24 * 60 * 60)

    # Get the original score
    original_score = original_scores.get(headline, 0)

    # Calculate decay factor
    decay_factor = 1.0 if days_ago <= 7 else (0.5 ** ((days_ago - 7) / 14))

    # Show breakdown
    print(f"Item: {headline}")
    print(f"  Published: {publish_date.strftime('%Y-%m-%d')} ({int(days_ago)} days ago)")
    print(f"  Original relevance score: {original_score:.4f}")
    print(f"  Decay factor (Gaussian): {decay_factor:.4f}")
    print(f"  Expected final score = Original × Decay: {original_score * decay_factor:.4f}")
    print(f"  Actual final score: {item.score:.4f}")
    print()
```

```java
// Decay factor calculation (Gaussian): 1.0 within offset, then 0.5^((days-offset)/scale)
long daysAgo = (currentTime - publishDate) / (24L * 60 * 60);
double decayFactor = daysAgo <= 7 ? 1.0 : Math.pow(0.5, (daysAgo - 7) / 14.0);
double expectedScore = originalScore * decayFactor;
System.out.println("Expected final score = Original x Decay: " + expectedScore);
```

```go
// Collect the original relevance scores from the standard search results
originalScores := make(map[string]float32)
for _, rs := range standard {
    for j := 0; j < rs.ResultCount; j++ {
        headline, _ := rs.GetColumn("headline").GetAsString(j)
        originalScores[headline] = rs.Scores[j]
    }
}

// Add a detailed breakdown for the first 3 results from Gaussian decay
fmt.Println("\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===")
for _, rs := range gaussian[:1] {
    for j := 0; j < rs.ResultCount && j < 3; j++ {
        headline, _ := rs.GetColumn("headline").GetAsString(j)
        publishDate, _ := rs.GetColumn("publish_date").GetAsInt64(j)
        daysAgo := (currentTime - publishDate) / (24 * 60 * 60)

        originalScore := float64(originalScores[headline])

        decayFactor := 1.0
        if daysAgo > 7 {
            decayFactor = math.Pow(0.5, float64(daysAgo-7)/14.0)
        }

        fmt.Printf("Item: %s\n", headline)
        fmt.Printf("  Published: %s (%d days ago)\n", time.Unix(publishDate, 0).Format("2006-01-02"), daysAgo)
        fmt.Printf("  Original relevance score: %.4f\n", originalScore)
        fmt.Printf("  Decay factor (Gaussian): %.4f\n", decayFactor)
        fmt.Printf("  Expected final score = Original x Decay: %.4f\n", originalScore*decayFactor)
        fmt.Printf("  Actual final score: %.4f\n", rs.Scores[j])
        fmt.Println()
    }
}
```

```rust
let days_ago = (current_time - publish_date) / (24 * 60 * 60);
let decay_factor = if days_ago <= 7 { 1.0 } else { 0.5f64.powf((days_ago - 7) as f64 / 14.0) };
let expected_score = original_score * decay_factor;
println!("Expected final score = Original x Decay: {:.4}", expected_score);
```

```cpp
int64_t days_ago = (current_time - publish_date) / (24 * 60 * 60);
double decay_factor = days_ago <= 7 ? 1.0 : std::pow(0.5, (days_ago - 7) / 14.0);
double expected_score = original_score * decay_factor;
std::cout << "Expected final score = Original x Decay: " << expected_score << std::endl;
```

```javascript
const days_ago = (current_time - publish_date) / (24 * 60 * 60);
const decay_factor = days_ago <= 7 ? 1.0 : Math.pow(0.5, (days_ago - 7) / 14);
const expected_score = original_score * decay_factor;
console.log(`Expected final score = Original x Decay: ${expected_score.toFixed(4)}`);
```

```csharp
// Add a detailed breakdown for the first 3 results from Gaussian decay
Console.WriteLine("\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===");
SingleResult? gaussSingle = gaussianResults.SingleResults?.FirstOrDefault();
if (gaussSingle is not null)
{
    for (int i = 0; i < Math.Min(3, gaussSingle.Scores.Count); i++)
    {
        IReadOnlyDictionary<string, object?> row = gaussSingle.GetRow(i);
        string headline = Convert.ToString(row["headline"]) ?? "";
        long publishDate = Convert.ToInt64(row["publish_date"]);
        long daysAgo = (currentTime - publishDate) / (24 * 60 * 60);
        DateTimeOffset date = DateTimeOffset.FromUnixTimeSeconds(publishDate);
        // Get the original score
        float originalScore = originalScores.TryGetValue(headline, out float os) ? os : 0;
        // Calculate decay factor (Gaussian): 1.0 within offset, then 0.5^((days-offset)/scale)
        double decayFactor = daysAgo <= 7 ? 1.0 : Math.Pow(0.5, (daysAgo - 7) / 14.0);
        // Show breakdown
        Console.WriteLine($"Item: {headline}");
        Console.WriteLine($"  Published: {date:yyyy-MM-dd} ({daysAgo} days ago)");
        Console.WriteLine($"  Original relevance score: {originalScore:F4}");
        Console.WriteLine($"  Decay factor (Gaussian): {decayFactor:F4}");
        Console.WriteLine($"  Expected final score = Original x Decay: {originalScore * decayFactor:F4}");
        Console.WriteLine($"  Actual final score: {gaussSingle.Scores[i]:F4}");
        Console.WriteLine();
    }
}
```

```bash
# Note: score-calculation breakdown is shown directly in the response; see the decay formula in the doc.
```

Expected output:

```python
=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===
Item: Latest Deep Learning Models Show Remarkable Progress
  Published: 2025-04-30 (15 days ago)
  Original relevance score: 0.6674
  Decay factor (Gaussian): 0.6730
  Expected final score = Original × Decay: 0.4491
  Actual final score: 0.5322

Item: New AI Research Results Released This Week
  Published: 2025-05-10 (5 days ago)
  Original relevance score: 0.4316
  Decay factor (Gaussian): 1.0000
  Expected final score = Original × Decay: 0.4316
  Actual final score: 0.4316

Item: AI Development Updates Released Yesterday
  Published: 2025-05-14 (1 days ago)
  Original relevance score: 0.3670
  Decay factor (Gaussian): 1.0000
  Expected final score = Original × Decay: 0.3670
  Actual final score: 0.3670
```

## Step 10: Hybrid search with time decay

For more complex scenarios, we can combine dense (semantic) and sparse (keyword) vectors using hybrid search:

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
# Set up hybrid search (combining dense and sparse vectors)
dense_search = AnnSearchRequest(
    data=[query],
    anns_field="dense",  # Search dense vectors
    param={},
    limit=7
)

sparse_search = AnnSearchRequest(
    data=[query],
    anns_field="sparse_vector",  # Search sparse vectors (BM25)
    param={},
    limit=7
)

# Execute hybrid search with each decay function
# Gaussian decay
hybrid_gaussian_results = client.hybrid_search(
    collection_name,
    [dense_search, sparse_search],
    ranker=gaussian_ranker,
    limit=7,
    output_fields=["headline", "content", "publish_date"]
)
print_search_results(hybrid_gaussian_results, "HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING")

# Exponential decay
hybrid_exponential_results = client.hybrid_search(
    collection_name,
    [dense_search, sparse_search],
    ranker=exponential_ranker,
    limit=7,
    output_fields=["headline", "content", "publish_date"]
)
print_search_results(hybrid_exponential_results, "HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING")
```

```java
HybridSearchReq hybridReq = HybridSearchReq.builder()
        .collectionName(collectionName)
        .searchRequests(Arrays.asList(
                AnnSearchReq.builder().vectorFieldName("dense").limit(7)
                        .vectors(Collections.singletonList(new EmbeddedText(query))).build(),
                AnnSearchReq.builder().vectorFieldName("sparse_vector").limit(7)
                        .vectors(Collections.singletonList(new EmbeddedText(query))).build()))
        .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
        .limit(7)
        .outFields(Arrays.asList("headline", "content", "publish_date"))
        .build();
SearchResp hybridResp = client.hybridSearch(hybridReq);

HybridSearchReq hybridExpReq = HybridSearchReq.builder()
        .collectionName(collectionName)
        .searchRequests(Arrays.asList(
                AnnSearchReq.builder().vectorFieldName("dense").limit(7)
                        .vectors(Collections.singletonList(new EmbeddedText(query))).build(),
                AnnSearchReq.builder().vectorFieldName("sparse_vector").limit(7)
                        .vectors(Collections.singletonList(new EmbeddedText(query))).build()))
        .functionScore(FunctionScore.builder().addFunction(exponentialRanker).build())
        .limit(7)
        .outFields(Arrays.asList("headline", "content", "publish_date"))
        .build();
SearchResp hybridExpResp = client.hybridSearch(hybridExpReq);
```

```go
// Set up hybrid search (combining dense and sparse vectors)
hybridGaussian, err := client.HybridSearch(ctx, milvusclient.NewHybridSearchOption(
    collectionName, 7,
    milvusclient.NewAnnRequest("dense", 7, entity.Text(query)),
    milvusclient.NewAnnRequest("sparse_vector", 7, entity.Text(query)),
).WithFunctionRerankers(gaussianRanker).
    WithOutputFields("headline", "content", "publish_date").
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(hybridGaussian, "HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING")

// Exponential decay
hybridExponential, err := client.HybridSearch(ctx, milvusclient.NewHybridSearchOption(
    collectionName, 7,
    milvusclient.NewAnnRequest("dense", 7, entity.Text(query)),
    milvusclient.NewAnnRequest("sparse_vector", 7, entity.Text(query)),
).WithFunctionRerankers(exponentialRanker).
    WithOutputFields("headline", "content", "publish_date").
    WithConsistencyLevel(entity.ClStrong))
if err != nil { log.Fatal(err) }
printSearchResults(hybridExponential, "HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING")
```

```rust
let hybrid_req = HybridSearchRequest::builder()
    .collection_name(collection_name)
    .sub_requests(vec![
        SubSearchRequest::builder()
            .vector_field("dense")
            .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
            .limit(7)
            .build()?,
        SubSearchRequest::builder()
            .vector_field("sparse_vector")
            .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
            .limit(7)
            .build()?,
    ])
    .rerank(gaussian_ranker.clone())
    .limit(7)
    .output_fields(vec!["headline", "content", "publish_date"])
    .build()?;

let hybrid = client.hybrid_search(hybrid_req).await?;

let hybrid_exp_req = HybridSearchRequest::builder()
    .collection_name(collection_name)
    .sub_requests(vec![
        SubSearchRequest::builder()
            .vector_field("dense")
            .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
            .limit(7)
            .build()?,
        SubSearchRequest::builder()
            .vector_field("sparse_vector")
            .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
            .limit(7)
            .build()?,
    ])
    .rerank(exponential_ranker.clone())
    .limit(7)
    .output_fields(vec!["headline", "content", "publish_date"])
    .build()?;

let hybrid_exp = client.hybrid_search(hybrid_exp_req).await?;
```

```cpp
auto function_score = std::make_shared<milvus::FunctionScore>();
function_score->AddFunction(gaussian_ranker);
milvus::SearchResponse response;
status = client->HybridSearch(milvus::HybridSearchRequest()
                                  .WithCollectionName(collection_name)
                                  .AddSubRequest(milvus::SubSearchRequest()
                                                     .WithVectorFieldName("dense")
                                                     .AddEmbeddedText(query)
                                                     .WithLimit(7))
                                  .AddSubRequest(milvus::SubSearchRequest()
                                                     .WithVectorFieldName("sparse_vector")
                                                     .AddEmbeddedText(query)
                                                     .WithLimit(7))
                                  .WithRerank(function_score)
                                  .WithLimit(7)
                                  .AddOutputField("headline")
                                  .AddOutputField("content")
                                  .AddOutputField("publish_date"),
                              response);
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }

auto function_score_exp = std::make_shared<milvus::FunctionScore>();
function_score_exp->AddFunction(exponential_ranker);

status = client->HybridSearch(milvus::HybridSearchRequest()
                                  .WithCollectionName(collection_name)
                                  .AddSubRequest(milvus::SubSearchRequest()
                                                     .WithVectorFieldName("dense")
                                                     .AddEmbeddedText(query)
                                                     .WithLimit(7))
                                  .AddSubRequest(milvus::SubSearchRequest()
                                                     .WithVectorFieldName("sparse_vector")
                                                     .AddEmbeddedText(query)
                                                     .WithLimit(7))
                                  .WithRerank(function_score_exp)
                                  .WithLimit(7)
                                  .AddOutputField("headline")
                                  .AddOutputField("content")
                                  .AddOutputField("publish_date"),
                              response);
if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
```

```javascript
const hybrid = await client.hybridSearch({
  collection_name,
  data: [
    { anns_field: "dense", data: [query], limit: 7 },
    { anns_field: "sparse_vector", data: [query], limit: 7 },
  ],
  rerank: gaussian_ranker,
  limit: 7,
  output_fields: ["headline", "content", "publish_date"],
});

const hybrid_exp = await client.hybridSearch({
  collection_name,
  data: [
    { anns_field: "dense", data: [query], limit: 7 },
    { anns_field: "sparse_vector", data: [query], limit: 7 },
  ],
  rerank: exponential_ranker,
  limit: 7,
  output_fields: ["headline", "content", "publish_date"],
});
```

```csharp
// Set up hybrid search (combining dense and sparse vectors)
var denseSearch = new AnnSearchReq
{
    VectorFieldName = "dense", // Search dense vectors
    Texts = new[] { query },
    Limit = 7
};

var sparseSearch = new AnnSearchReq
{
    VectorFieldName = "sparse_vector", // Search sparse vectors (BM25)
    Texts = new[] { query },
    Limit = 7
};

// Execute hybrid search with each decay function
// Gaussian decay
SearchResp hybridGaussianResults = await client.HybridSearchAsync(new HybridSearchReq
{
    CollectionName = collectionName,
    SearchRequests = new[] { denseSearch, sparseSearch },
    Reranker = gaussianRanker,
    Limit = 7,
    Parameters = new SearchParameters { OutputFields = { "headline", "content", "publish_date" } }
});
PrintSearchResults(hybridGaussianResults, "HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING");

// Exponential decay
SearchResp hybridExponentialResults = await client.HybridSearchAsync(new HybridSearchReq
{
    CollectionName = collectionName,
    SearchRequests = new[] { denseSearch, sparseSearch },
    Reranker = exponentialRanker,
    Limit = 7,
    Parameters = new SearchParameters { OutputFields = { "headline", "content", "publish_date" } }
});
PrintSearchResults(hybridExponentialResults, "HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING");
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/advanced_search" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "news_articles_tutorial",
    "data": [
        {"annsField": "dense", "data": ["artificial intelligence advancements"], "limit": 7},
        {"annsField": "sparse_vector", "data": ["artificial intelligence advancements"], "limit": 7}
    ],
    "limit": 7,
    "outputFields": ["headline", "content", "publish_date"],
    "functionScore": {
        "functions": [
            {"name": "time_decay_gaussian", "type": "Rerank", "inputFieldNames": ["publish_date"], "params": {"reranker": "decay", "function": "gauss", "origin": "<current unix timestamp>", "offset": 604800, "decay": 0.5, "scale": 1209600}}
        ]
    }
}'
```

Expected output:

```python
=== HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 2.1467

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.7926

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.5322

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.1180

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0000

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000

=== HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 1.6873

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.7926

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.1574

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.0297

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0007

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0001

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000
```

## Step 11: Experiment with different parameter values

Let's see how adjusting the scale parameter affects the Gaussian decay function:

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
# Create variations of the Gaussian decay function with different scale parameters
print("\n=== PARAMETER VARIATION EXPERIMENT: SCALE ===")
for scale_days in [7, 14, 30]:
    scaled_ranker = Function(
        name=f"time_decay_gaussian_{scale_days}",
        input_field_names=["publish_date"],
        function_type=FunctionType.RERANK,
        params={
            "reranker": "decay",
            "function": "gauss",
            "origin": current_time,
            "offset": 7 * 24 * 60 * 60,  # Fixed offset of 7 days
            "decay": 0.5,                # Fixed decay of 0.5
            "scale": scale_days * 24 * 60 * 60  # Variable scale
        }
    )

    # Get results
    scale_results = client.search(
        collection_name,
        data=[query],
        anns_field="dense",
        limit=7,
        output_fields=["headline", "content", "publish_date"],
        ranker=scaled_ranker,
        consistency_level="Strong"
    )

    print_search_results(scale_results, f"SEARCH WITH GAUSSIAN DECAY (SCALE = {scale_days} DAYS)")
```

```java
for (int scaleDays : new int[]{7, 14, 30}) {
    DecayRanker scaledRanker = DecayRanker.builder()
            .name("time_decay_gaussian_" + scaleDays)
            .inputFieldNames(Collections.singletonList("publish_date"))
            .function("gauss")
            .origin(currentTime)
            .offset(7L * 24 * 60 * 60)
            .decay(0.5)
            .scale(scaleDays * 24L * 60 * 60)
            .build();
    SearchResp resp = client.search(SearchReq.builder()
            .collectionName(collectionName)
            .data(Collections.singletonList(new EmbeddedText(query)))
            .annsField("dense")
            .limit(7)
            .outputFields(Arrays.asList("headline", "content", "publish_date"))
            .functionScore(FunctionScore.builder().addFunction(scaledRanker).build())
            .consistencyLevel(ConsistencyLevel.STRONG)
            .build());
    System.out.println("scale = " + scaleDays + " days, hits = " + resp.getSearchResults().get(0).size());
}
```

```go
for _, scaleDays := range []int{7, 14, 30} {
    scaledRanker := entity.NewFunction().
        WithName(fmt.Sprintf("time_decay_gaussian_%d", scaleDays)).
        WithType(entity.FunctionTypeRerank).
        WithInputFields("publish_date").
        WithParam("reranker", "decay").
        WithParam("function", "gauss").
        WithParam("origin", fmt.Sprintf("%d", currentTime)).
        WithParam("offset", "604800").
        WithParam("decay", "0.5").
        WithParam("scale", fmt.Sprintf("%d", scaleDays*24*60*60))

    results, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 7, []entity.Vector{entity.Text(query)}).
        WithANNSField("dense").
        WithOutputFields("headline", "content", "publish_date").
        WithFunctionReranker(scaledRanker).
        WithConsistencyLevel(entity.ClStrong))
    if err != nil { log.Fatal(err) }
    fmt.Printf("scale = %d days, hits = %d\n", scaleDays, results[0].ResultCount)
}
```

```rust
for scale_days in [7, 14, 30] {
    let scaled_ranker = Function::new()
        .name(format!("time_decay_gaussian_{}", scale_days))
        .function_type(FunctionType::Rerank)
        .input_fields(vec!["publish_date"])
        .param("reranker", "decay")
        .param("function", "gauss")
        .param("origin", current_time.to_string())
        .param("offset", "604800")
        .param("decay", "0.5")
        .param("scale", (scale_days * 24 * 60 * 60).to_string());

    let res = client.search(SearchRequest::builder()
        .collection_name(collection_name)
        .vector_field("dense")
        .vectors(SearchVectors::EmbeddedText(vec![query.to_string()]))
        .limit(7)
        .output_fields(vec!["headline", "content", "publish_date"])
        .rerank(FunctionScore::new().add_function(scaled_ranker))
        .consistency_level(ConsistencyLevel::Strong)
        .build()?)
    .await?;
    println!("scale = {} days, hits = {:?}", scale_days, res.results());
}
```

```cpp
for (int scale_days : {7, 14, 30}) {
    auto scaled_ranker = std::make_shared<milvus::DecayRerank>("time_decay_gaussian_" + std::to_string(scale_days));
    scaled_ranker->AddInputFieldName("publish_date");
    scaled_ranker->SetFunction("gauss");
    scaled_ranker->SetOrigin(current_time);
    scaled_ranker->SetOffset(7 * 24 * 60 * 60);
    scaled_ranker->SetDecay(0.5);
    scaled_ranker->SetScale(scale_days * 24 * 60 * 60);

    auto fs = std::make_shared<milvus::FunctionScore>();
    fs->AddFunction(scaled_ranker);
    milvus::SearchResponse response;
    status = client->Search(milvus::SearchRequest()
                                .WithCollectionName(collection_name)
                                .WithAnnsField("dense")
                                .AddEmbeddedText(query)
                                .WithLimit(7)
                                .AddOutputField("headline")
                                .AddOutputField("content")
                                .AddOutputField("publish_date")
                                .WithRerank(fs)
                                .WithConsistencyLevel(milvus::ConsistencyLevel::STRONG),
                            response);
    if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
}
```

```javascript
for (const scale_days of [7, 14, 30]) {
  const scaled_ranker = {
    name: `time_decay_gaussian_${scale_days}`,
    input_field_names: ["publish_date"],
    type: FunctionType.RERANK,
    params: {
      reranker: "decay", function: "gauss", origin: current_time,
      offset: 7 * 24 * 60 * 60, decay: 0.5, scale: scale_days * 24 * 60 * 60,
    },
  };
  const res = await client.search({
    collection_name, anns_field: "dense", data: [query], limit: 7,
    output_fields: ["headline", "content", "publish_date"], rerank: scaled_ranker,
    consistency_level: "Strong",
  });
  console.log(`scale = ${scale_days} days, hits: ${res.results.length}`);
}
```

```csharp
// Create variations of the Gaussian decay function with different scale parameters
Console.WriteLine("\n=== PARAMETER VARIATION EXPERIMENT: SCALE ===");
foreach (int scaleDays in new[] { 7, 14, 30 })
{
    var scaledRanker = new DecayRerank($"time_decay_gaussian_{scaleDays}")
        .WithInputField("publish_date")
        .WithFunction("gauss")
        .WithOrigin(currentTime)
        .WithOffset(7L * 24 * 60 * 60) // Fixed offset of 7 days
        .WithDecay(0.5f)               // Fixed decay of 0.5
        .WithScale(scaleDays * 24L * 60 * 60); // Variable scale
    // Get results
    SearchResp scaleResults = await client.SearchAsync(new SearchReq
    {
        CollectionName = collectionName,
        VectorFieldName = "dense",
        Texts = new[] { query },
        Limit = 7,
        Parameters = new SearchParameters
        {
            OutputFields = { "headline", "content", "publish_date" },
            FunctionScoreReranker = scaledRanker,
            ConsistencyLevel = ConsistencyLevel.Strong
        }
    });
    Console.WriteLine($"scale = {scaleDays} days, hits = {scaleResults.SingleResults?.FirstOrDefault()?.Scores.Count ?? 0}");
}
```

```bash
# Note: run the Step 5 search curl with different "scale" values in the Rerank params.
```

Expected output:

```python
=== PARAMETER VARIATION EXPERIMENT: SCALE ===

=== SEARCH WITH GAUSSIAN DECAY (SCALE = 7 DAYS) ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.2699

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.0004

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0000

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000

=== SEARCH WITH GAUSSIAN DECAY (SCALE = 14 DAYS) ===
1. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.5322

2. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

3. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

4. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.1180

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0000

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000

=== SEARCH WITH GAUSSIAN DECAY (SCALE = 30 DAYS) ===
1. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.6353

2. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.5097

3. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.4316

4. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.3670

5. Tech Giants Compete in New AI Race
   Published: 2025-03-16 (60 days ago)
   Score: 0.0767

6. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0021

7. AI Breakthrough Enables Medical Diagnosis Advancement
   Published: 2025-01-15 (120 days ago)
   Score: 0.0000
```

## Step 12: Testing with different queries

Let's see how decay ranking performs with different search queries:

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
# Try different queries with Gaussian decay
for test_query in ["machine learning", "neural networks", "ethics in AI"]:
    print(f"\n=== TESTING QUERY: '{test_query}' WITH GAUSSIAN DECAY ===")
    test_results = client.search(
        collection_name,
        data=[test_query],
        anns_field="dense",
        limit=4,
        output_fields=["headline", "content", "publish_date"],
        ranker=gaussian_ranker,
        consistency_level="Strong"
    )
    print_search_results(test_results, f"TOP 4 RESULTS FOR '{test_query}'")
```

```java
for (String testQuery : Arrays.asList("machine learning", "neural networks", "ethics in AI")) {
    SearchResp resp = client.search(SearchReq.builder()
            .collectionName(collectionName)
            .data(Collections.singletonList(new EmbeddedText(testQuery)))
            .annsField("dense")
            .limit(4)
            .outputFields(Arrays.asList("headline", "content", "publish_date"))
            .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
            .consistencyLevel(ConsistencyLevel.STRONG)
            .build());
    System.out.println("TOP 4 RESULTS FOR '" + testQuery + "'");
    for (SearchResp.SearchResult hit : resp.getSearchResults().get(0)) {
        System.out.println(hit.getEntity().get("headline") + " (score=" + hit.getScore() + ")");
    }
}
```

```go
for _, testQuery := range []string{"machine learning", "neural networks", "ethics in AI"} {
    results, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, 4, []entity.Vector{entity.Text(testQuery)}).
        WithANNSField("dense").
        WithOutputFields("headline", "content", "publish_date").
        WithFunctionReranker(gaussianRanker).
        WithConsistencyLevel(entity.ClStrong))
    if err != nil { log.Fatal(err) }
    fmt.Printf("TOP 4 RESULTS FOR '%s'\n", testQuery)
    for _, rs := range results {
        fmt.Printf("hits=%d\n", rs.ResultCount)
    }
}
```

```rust
for test_query in ["machine learning", "neural networks", "ethics in AI"] {
    let res = client.search(SearchRequest::builder()
        .collection_name(collection_name)
        .vector_field("dense")
        .vectors(SearchVectors::EmbeddedText(vec![test_query.to_string()]))
        .limit(4)
        .output_fields(vec!["headline", "content", "publish_date"])
        .rerank(FunctionScore::new().add_function(gaussian_ranker.clone()))
        .consistency_level(ConsistencyLevel::Strong)
        .build()?)
    .await?;
    println!("TOP 4 RESULTS FOR '{}': {:?}", test_query, res.results());
}
```

```cpp
for (const std::string& test_query : {"machine learning", "neural networks", "ethics in AI"}) {
    auto fs = std::make_shared<milvus::FunctionScore>();
    fs->AddFunction(gaussian_ranker);
    milvus::SearchResponse response;
    status = client->Search(milvus::SearchRequest()
                                .WithCollectionName(collection_name)
                                .WithAnnsField("dense")
                                .AddEmbeddedText(test_query)
                                .WithLimit(4)
                                .AddOutputField("headline")
                                .AddOutputField("content")
                                .AddOutputField("publish_date")
                                .WithRerank(fs)
                                .WithConsistencyLevel(milvus::ConsistencyLevel::STRONG),
                            response);
    if (!status.IsOk()) { std::cout << status.Message() << std::endl; }
}
```

```javascript
for (const test_query of ["machine learning", "neural networks", "ethics in AI"]) {
  const res = await client.search({
    collection_name, anns_field: "dense", data: [test_query], limit: 4,
    output_fields: ["headline", "content", "publish_date"], rerank: gaussian_ranker,
    consistency_level: "Strong",
  });
  console.log(`TOP 4 RESULTS FOR '${test_query}':`, res.results.length);
}
```

```csharp
// Try different queries with Gaussian decay
foreach (string testQuery in new[] { "machine learning", "neural networks", "ethics in AI" })
{
    Console.WriteLine($"\n=== TESTING QUERY: '{testQuery}' WITH GAUSSIAN DECAY ===");
    SearchResp testResults = await client.SearchAsync(new SearchReq
    {
        CollectionName = collectionName,
        VectorFieldName = "dense",
        Texts = new[] { testQuery },
        Limit = 4,
        Parameters = new SearchParameters
        {
            OutputFields = { "headline", "content", "publish_date" },
            FunctionScoreReranker = gaussianRanker,
            ConsistencyLevel = ConsistencyLevel.Strong
        }
    });
    Console.WriteLine($"TOP 4 RESULTS FOR '{testQuery}'");
    SingleResult? testSingle = testResults.SingleResults?.FirstOrDefault();
    if (testSingle is not null)
    {
        for (int i = 0; i < testSingle.Scores.Count; i++)
        {
            Console.WriteLine($"  {testSingle.GetRow(i)["headline"]} (score={testSingle.Scores[i]:F4})");
        }
    }
}
```

```bash
# Note: run the Step 5 search curl with different "data" query texts.
```

Expected output:

```python
=== TESTING QUERY: 'machine learning' WITH GAUSSIAN DECAY ===

=== TOP 4 RESULTS FOR 'machine learning' ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.8208

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.7287

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.6633

4. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

=== TESTING QUERY: 'neural networks' WITH GAUSSIAN DECAY ===

=== TOP 4 RESULTS FOR 'neural networks' ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.8509

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.7574

3. Latest Deep Learning Models Show Remarkable Progress
   Published: 2025-04-30 (15 days ago)
   Score: 0.6364

4. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000

=== TESTING QUERY: 'ethics in AI' WITH GAUSSIAN DECAY ===

=== TOP 4 RESULTS FOR 'ethics in AI' ===
1. New AI Research Results Released This Week
   Published: 2025-05-10 (5 days ago)
   Score: 0.7977

2. AI Development Updates Released Yesterday
   Published: 2025-05-14 (1 days ago)
   Score: 0.7322

3. AI Ethics Guidelines Released by International Body
   Published: 2025-04-15 (30 days ago)
   Score: 0.0814

4. AI Research Advancements Published in January
   Published: 2025-02-14 (90 days ago)
   Score: 0.0000
```

## Conclusion

Time-based ranking using decay functions in Milvus provides a powerful way to balance semantic relevance with recency. By configuring the appropriate decay function and parameters, you can create search experiences that highlight fresh content while still respecting semantic relevance.

This approach is particularly valuable for:

- News and media platforms

- E-commerce product listings

- Social media content feeds

- Knowledge bases and documentation systems

- Research paper repositories

By understanding the math behind decay functions and experimenting with different parameters, you can fine-tune your search system to provide the optimal balance between relevance and freshness for your specific use case.
