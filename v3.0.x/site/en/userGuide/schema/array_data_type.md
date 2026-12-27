---
id: array_data_type.md
title: "Array Field"
summary: "An ARRAY field stores an ordered set of elements of the same data type. Here's an example of how ARRAY fields store data:"
---

# Array Field

An ARRAY field stores an ordered list of elements of the same data type.

Here's an example of how ARRAY fields store data:

```json
{
  "tags": ["pop", "rock", "classic"],
  "ratings": [5, 4, 3]
}
```

## Limits

- **Default Values**: ARRAY fields do not support default values. However, you can set `nullable=True` to allow the entire array field to be `NULL`, or set `element_nullable=True` to allow individual elements inside a non-null array to be `NULL`. For details, refer to [Nullable Fields](nullable-and-default.md) and [Nullable elements in ARRAY fields](#Nullable-elements-in-ARRAY-fields).


- <strong>Data Type:</strong> All elements in an ARRAY field must share the same data type, which is defined by the `element_type` parameter. When `element_type` is set to `VARCHAR`, you must also specify `max_length`, which defines the maximum number of bytes allowed for each array element. The `element_type` accepts any scalar data type supported by Milvus, with the exception of `JSON`. For `element_type=STRUCT`, use a StructArray field and provide a `struct_schema`; for details, refer to [StructArray](create-structarray-field.md). A top-level ARRAY field cannot hold vectors or nested arrays. Starting in Milvus 3.0.8, top-level scalar `ARRAY` fields support null elements via `element_nullable=True` (null elements were previously available only inside StructArray fields, since Milvus 3.0.6).

- **Array Capacity**: The number of elements in an ARRAY field must be less than or equal to the maximum capacity defined when the Array was created, as specified by `max_capacity`. The value must be greater than 0 and must not exceed `proxy.maxArrayCapacity`, which defaults to **4096**.

- **Text Match**: `TEXT_MATCH`, `TEXT_MATCH_FUZZY`, and `PHRASE_MATCH` support only `VARCHAR` and `TEXT` fields; applying them to an ARRAY field returns an error. `enable_analyzer` and `enable_match` have no effect on ARRAY fields. For details on text match, refer to [Text Match](keyword-match.md).
- **Nullable Elements (`element_nullable`)**:
  - `element_nullable` applies to single-level scalar `ARRAY` fields and is configured independently of field-level `nullable`. Once set at field creation time, `element_nullable` cannot be changed afterward. Requires Milvus v3.0.8 or later.
  - Do not create scalar indexes on `ARRAY` fields with `element_nullable=True`; Milvus does not support them. Filters on these fields are evaluated against raw data (subscript predicates such as `ratings[0]` never use a scalar index), and an index on such a field does not track null elements.
  - The `ARRAY_APPEND` and `ARRAY_REMOVE` partial-update operators are not supported on `ARRAY` fields with `element_nullable=True`. Milvus rejects such requests. Use `PATH_REPLACE` or full-field replacement instead.
  - Element-nullable `ARRAY` fields require Storage V2 or V3 (not Storage V1), are not supported when growing-source flush (`common.storage.enableGrowingSourceFlush`) is enabled with Storage V3 (`common.storage.useLoonFFI`), and are not supported in external collections.
- **String Handling**: String values in Array fields are stored as-is, without semantic escaping or conversion. For example, `'a"b'`, `"a'b"`, `'a\'b'`, and `"a\"b"` are stored as entered, while `'a'b'` and `"a"b"` are considered invalid values.

## Add ARRAY field

To add an ARRAY field to the collection schema, set the following parameters:

1. Set the field data type to `ARRAY`.

1. Set `element_type` to the shared data type of the elements.

1. Set `max_capacity` to the maximum number of elements.

Here’s how to define a collection schema that includes ARRAY fields:

<div class="alert note">

To insert fields not defined in the schema, enable the [dynamic field](enable-dynamic-field.md).

</div>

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
# Import necessary libraries
from pymilvus import MilvusClient, DataType

# Define server address
SERVER_ADDR = "http://localhost:19530"

# Create a MilvusClient instance
client = MilvusClient(uri=SERVER_ADDR)

# Define the collection schema
schema = client.create_schema(
    auto_id=False,
    enable_dynamic_field=True,
)

# Add `tags` and `ratings` ARRAY fields with nullable=True
schema.add_field(field_name="tags", datatype=DataType.ARRAY, element_type=DataType.VARCHAR, max_capacity=10, max_length=65535, nullable=True)
schema.add_field(field_name="ratings", datatype=DataType.ARRAY, element_type=DataType.INT64, max_capacity=5, nullable=True)
schema.add_field(field_name="pk", datatype=DataType.INT64, is_primary=True)
schema.add_field(field_name="embedding", datatype=DataType.FLOAT_VECTOR, dim=3)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .build());

CreateCollectionReq.CollectionSchema schema = client.createSchema();
schema.setEnableDynamicField(true);

schema.addField(AddFieldReq.builder()
        .fieldName("tags")
        .dataType(DataType.Array)
        .elementType(DataType.VarChar)
        .maxCapacity(10)
        .maxLength(65535)
        .isNullable(true)
        .build());

schema.addField(AddFieldReq.builder()
        .fieldName("ratings")
        .dataType(DataType.Array)
        .elementType(DataType.Int64)
        .maxCapacity(5)
        .isNullable(true)
        .build());

schema.addField(AddFieldReq.builder()
        .fieldName("pk")
        .dataType(DataType.Int64)
        .isPrimaryKey(true)
        .build());

schema.addField(AddFieldReq.builder()
        .fieldName("embedding")
        .dataType(DataType.FloatVector)
        .dimension(3)
        .build());
```

```go
import (
    "context"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx, cancel := context.WithCancel(context.Background())
defer cancel()

milvusAddr := "http://localhost:19530"

client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: milvusAddr,
})
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
defer client.Close(ctx)

schema := entity.NewSchema().WithDynamicFieldEnabled(true)
schema.WithField(entity.NewField().
    WithName("tags").
    WithDataType(entity.FieldTypeArray).
    WithElementType(entity.FieldTypeVarChar).
    WithMaxCapacity(10).
    WithMaxLength(65535).
    WithNullable(true),
).WithField(entity.NewField().
    WithName("ratings").
    WithDataType(entity.FieldTypeArray).
    WithElementType(entity.FieldTypeInt64).
    WithMaxCapacity(5).
    WithNullable(true),
).WithField(entity.NewField().
    WithName("pk").
    WithDataType(entity.FieldTypeInt64).
    WithIsPrimaryKey(true),
).WithField(entity.NewField().
    WithName("embedding").
    WithDataType(entity.FieldTypeFloatVector).
    WithDim(3),
)
```

```rust
use milvus::v2::error::Result;
use milvus::v2::prelude::*;

let config = ConnectConfig::new().uri("http://localhost:19530").token("root:Milvus");
let client = ClientV2::new(&config).await?;

let schema = CollectionSchema::new()
    .enable_dynamic_field(true)
    .add_field(
        FieldSchema::new()
            .name("tags")
            .data_type(DataType::Array)
            .element_type(DataType::VarChar)
            .max_capacity(10)
            .max_length(65535)
            .nullable(true),
    )
    .add_field(
        FieldSchema::new()
            .name("ratings")
            .data_type(DataType::Array)
            .element_type(DataType::Int64)
            .max_capacity(5)
            .nullable(true),
    )
    .add_field(
        FieldSchema::new()
            .name("pk")
            .data_type(DataType::Int64)
            .primary_key(true),
    )
    .add_field(
        FieldSchema::new()
            .name("embedding")
            .data_type(DataType::FloatVector)
            .dimension(3),
    );
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>
#include <memory>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::CollectionSchemaPtr schema = std::make_shared<milvus::CollectionSchema>();
schema->AddField(milvus::FieldSchema("tags", milvus::DataType::ARRAY)
                                    .WithMaxCapacity(10)
                                    .WithElementType(milvus::DataType::VARCHAR)
                                    .WithMaxLength(65535)
                                    .WithNullable(true));
schema->AddField(milvus::FieldSchema("ratings", milvus::DataType::ARRAY)
                                    .WithMaxCapacity(5)
                                    .WithElementType(milvus::DataType::INT64)
                                    .WithNullable(true));
schema->AddField(milvus::FieldSchema("pk", milvus::DataType::INT64).WithPrimaryKey(true));
schema->AddField(milvus::FieldSchema("embedding", milvus::DataType::FLOAT_VECTOR).WithDimension(3));
```

```javascript
import { MilvusClient, DataType } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({ address: "http://localhost:19530", token: "root:Milvus" });

const schema = [
    {
        name: "tags",
        data_type: DataType.Array,
        element_type: DataType.VarChar,
        max_capacity: 10,
        max_length: 65535,
        nullable: true
    },
    {
        name: "ratings",
        data_type: DataType.Array,
        element_type: DataType.Int64,
        max_capacity: 5,
        nullable: true
    },
    {
        name: "pk",
        data_type: DataType.Int64,
        is_primary_key: true
    },
    {
        name: "embedding",
        data_type: DataType.FloatVector,
        dim: 3
    }
];
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Types;

MilvusClientV2 client = new(new ConnectConfig
{
    Uri = "http://localhost:19530",
    ApiKey = "root:Milvus"
});

// Define the collection schema
CollectionSchema schema = new()
{
    EnableDynamicFields = true,
    Fields =
    {
        // Add `tags` and `ratings` ARRAY fields with nullable=True
        new FieldSchema("tags", DataType.Array) { ElementDataType = DataType.VarChar, MaxCapacity = 10, MaxLength = 65535, Nullable = true },
        new FieldSchema("ratings", DataType.Array) { ElementDataType = DataType.Int64, MaxCapacity = 5, Nullable = true },
        new FieldSchema("pk", DataType.Int64, isPrimaryKey: true),
        new FieldSchema("embedding", DataType.FloatVector) { Dimension = 3 }
    }
};
```

```bash
export arrayField1='{
    "fieldName": "tags",
    "dataType": "Array",
    "elementDataType": "VarChar",
    "elementTypeParams": {
        "max_capacity": 10,
        "max_length": 65535
    },
    "nullable": true
}'

export arrayField2='{
    "fieldName": "ratings",
    "dataType": "Array",
    "elementDataType": "Int64",
    "elementTypeParams": {
        "max_capacity": 5
    },
    "nullable": true
}'

export pkField='{
    "fieldName": "pk",
    "dataType": "Int64",
    "isPrimary": true
}'

export vectorField='{
    "fieldName": "embedding",
    "dataType": "FloatVector",
    "elementTypeParams": {
        "dim": 3
    }
}'

export schema="{
    \"autoID\": false,
    \"enableDynamicField\": true,
    \"fields\": [
        $arrayField1,
        $arrayField2,
        $pkField,
        $vectorField
    ]
}"
```

## Set index params

Vector fields require indexes; scalar indexes are optional. This example requests `AUTOINDEX` on `embedding` and `tags`. For explicit ARRAY index choices and filter support, see [Array index support](#Array-index-support).

<div class="alert note">

> Scalar indexes, including `AUTOINDEX`, do not support recursive ARRAY fields or arrays with nullable elements. See [Array index support](array_data_type.md#Array-index-support) for ordinary-array filters and [Index StructArray Fields](index-structarray-fields.md#Create-scalar-indexes) for subfield rules.

</div>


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
# Set index params
index_params = client.prepare_index_params()

# Index `tags` with AUTOINDEX
index_params.add_index(
    field_name="tags",
    index_type="AUTOINDEX",
    index_name="tags_index"
)

# Index `embedding` with AUTOINDEX and specify similarity metric type
index_params.add_index(
    field_name="embedding",
    index_type="AUTOINDEX",  # Use automatic indexing to simplify complex index settings
    metric_type="COSINE"  # Specify similarity metric type, options include L2, COSINE, or IP
)
```

```java
import io.milvus.v2.common.IndexParam;
import java.util.*;

List<IndexParam> indexes = new ArrayList<>();
indexes.add(IndexParam.builder()
        .fieldName("tags")
        .indexName("tags_index")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .build());

indexes.add(IndexParam.builder()
        .fieldName("embedding")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build());
```

```go
import (
    "github.com/milvus-io/milvus/client/v3/entity"

    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

indexOpt1 := milvusclient.NewCreateIndexOption("my_collection", "tags", index.NewAutoIndex(entity.COSINE)).WithIndexName("tags_index")
indexOpt2 := milvusclient.NewCreateIndexOption("my_collection", "embedding", index.NewAutoIndex(entity.COSINE))
```

```rust
use milvus::v2::prelude::*;

let tags_index = IndexParam::new()
    .field_name("tags")
    .index_name("tags_index")
    .index_type(IndexType::AutoIndex);

let embedding_index = IndexParam::new()
    .field_name("embedding")
    .index_type(IndexType::AutoIndex)
    .metric_type(MetricType::Cosine);
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <vector>

std::vector<milvus::IndexDesc> indexes = {
    milvus::IndexDesc("tags", "tags_index", milvus::IndexType::AUTOINDEX),
    milvus::IndexDesc("embedding", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE)
};
```

```javascript
import { IndexType, MetricType } from "@zilliz/milvus2-sdk-node";

const indexParams = [{
    index_name: 'tags_index',
    field_name: 'tags',
    index_type: IndexType.AUTOINDEX
}, {
    field_name: 'embedding',
    index_type: IndexType.AUTOINDEX,
    metric_type: MetricType.COSINE
}];
```

```csharp
using Milvus.Client.V2.Types;

// Set index params
IndexParam[] indexes =
[
    // Index `tags` with AUTOINDEX
    new IndexParam("tags", "tags_index", IndexType.AutoIndex),
    // Index `embedding` with AUTOINDEX and specify similarity metric type
    new IndexParam("embedding", null, IndexType.AutoIndex, MetricType.Cosine)
];
```

```bash
export indexParams='[
        {
            "fieldName": "tags",
            "indexName": "tags_index",
            "indexType": "AUTOINDEX"
        },
        {
            "fieldName": "embedding",
            "metricType": "COSINE",
            "indexType": "AUTOINDEX"
        }
    ]'
```

<details id="Array-index-support">
<summary><strong>Array index support: index types and accelerated filters</strong></summary>

Scalar indexes on an ordinary ARRAY field index its elements. Choose from the following explicit index types:

| Element type | Explicit index types |
| --- | --- |
| `BOOL`, `INT8`, `INT16`, `INT32`, `INT64`, `VARCHAR` | `INVERTED`, `BITMAP` |
| `FLOAT`, `DOUBLE` | `INVERTED` |

You can also request `AUTOINDEX`; see [Scalar Index](scalar_index.md#AUTOINDEX-behavior) for the default ARRAY selections.

The following filters can use eligible array indexes:

| Filter | Index behavior |
| --- | --- |
| `ARRAY_CONTAINS`, `ARRAY_CONTAINS_ANY`, `ARRAY_CONTAINS_ALL` | `INVERTED`, `BITMAP`, or an eligible automatic selection can look up elements regardless of position. |
| Whole-array `==` or `!=` on Boolean, integer, or VARCHAR arrays | `INVERTED` can find candidates, then check original arrays for order and length. `BITMAP` does not serve this candidate path. |
| Whole-array comparisons on floating-point arrays | Fall back to scanning. |
| Element access, such as `tags[0]`, or array length | Element-membership indexing does not provide index lookup for these operations. |

For expression syntax, see [ARRAY Operators](array-operators.md).

</details>

## Create collection

Once the schema and index are defined, create a collection that includes ARRAY fields.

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
    collection_name="my_collection",
    schema=schema,
    index_params=index_params
)

# Load the collection into memory before performing searches and queries
client.load_collection(collection_name="my_collection")
```

```java
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.collection.request.LoadCollectionReq;

CreateCollectionReq requestCreate = CreateCollectionReq.builder()
        .collectionName("my_collection")
        .collectionSchema(schema)
        .indexParams(indexes)
        .build();
client.createCollection(requestCreate);

client.loadCollection(LoadCollectionReq.builder()
        .collectionName("my_collection")
        .build());
```

```go
import (
    "fmt"

    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption("my_collection", schema).
    WithIndexOptions(indexOpt1, indexOpt2))
if err != nil {
    fmt.Println(err.Error())
    // handle err
}

_, err = client.LoadCollection(ctx, milvusclient.NewLoadCollectionOption("my_collection"))
if err != nil {
    fmt.Println(err.Error())
    // handle err
}
```

```rust
use milvus::v2::prelude::*;

client.create_collection(
    CreateCollectionRequest::builder()
        .collection_name("my_collection")
        .schema(schema)
        .build()?,
).await?;

// Rust creates indexes with separate create_index calls after creating the collection
client.create_index(
    CreateIndexRequest::builder()
        .collection_name("my_collection")
        .index_param(tags_index)
        .index_param(embedding_index)
        .build()?,
).await?;

client.load_collection(
    LoadCollectionRequest::builder()
        .collection_name("my_collection")
        .build()?,
).await?;
```

```cpp
status = client->CreateCollection(milvus::CreateCollectionRequest()
                                    .WithCollectionName("my_collection")
                                    .WithIndexes(std::move(indexes))
                                    .WithCollectionSchema(schema));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

status = client->LoadCollection(milvus::LoadCollectionRequest()
                                .WithCollectionName("my_collection"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
await client.createCollection({
    collection_name: "my_collection",
    schema: schema,
    index_params: indexParams
});

await client.loadCollection({
    collection_name: "my_collection"
});
```

```csharp
using Milvus.Client.V2.Requests.Collection;

await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = "my_collection",
    Schema = schema,
    Indexes = indexes
});

// Load the collection into memory before performing searches and queries
await client.LoadCollectionAsync(new LoadCollectionReq
{
    CollectionName = "my_collection"
});
```

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d "{
    \"collectionName\": \"my_collection\",
    \"schema\": $schema,
    \"indexParams\": $indexParams
}"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/load" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection"
}'
```

## Insert data

After creating the collection, you can insert data that includes ARRAY fields.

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
# Sample data
data = [
  {
      "tags": ["pop", "rock", "classic"],
      "ratings": [5, 4, 3],
      "pk": 1,
      "embedding": [0.12, 0.34, 0.56]
  },
  {
      "tags": None,  # Entire ARRAY is null
      "ratings": [4, 5],
      "pk": 2,
      "embedding": [0.78, 0.91, 0.23]
  },
  {  # The tags field is completely missing
      "ratings": [9, 5],
      "pk": 3,
      "embedding": [0.18, 0.11, 0.23]
  }
]

client.insert(
    collection_name="my_collection",
    data=data
)
```

```java
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.response.InsertResp;

List<JsonObject> rows = new ArrayList<>();
Gson gson = new Gson();
rows.add(gson.fromJson("{\"tags\": [\"pop\", \"rock\", \"classic\"], \"ratings\": [5, 4, 3], \"pk\": 1, \"embedding\": [0.12, 0.34, 0.56]}", JsonObject.class));
rows.add(gson.fromJson("{\"tags\": null, \"ratings\": [4, 5], \"pk\": 2, \"embedding\": [0.78, 0.91, 0.23]}", JsonObject.class));
rows.add(gson.fromJson("{\"ratings\": [9, 5], \"pk\": 3, \"embedding\": [0.18, 0.11, 0.23]}", JsonObject.class));

InsertResp insertR = client.insert(InsertReq.builder()
        .collectionName("my_collection")
        .data(rows)
        .build());
```

```go
import (
    "github.com/milvus-io/milvus/client/v3/column"
)

column1 := column.NewColumnVarCharArray("tags", [][]string{{"pop", "rock", "classic"}})
column1.SetNullable(true)
column1.AppendNull()
column1.AppendNull()
column2 := column.NewColumnInt64Array("ratings", [][]int64{{5, 4, 3}, {4, 5}, {9, 5}})

_, err = client.Insert(ctx, milvusclient.NewColumnBasedInsertOption("my_collection").
    WithInt64Column("pk", []int64{1, 2, 3}).
    WithFloatVectorColumn("embedding", 3, [][]float32{
        {0.12, 0.34, 0.56},
        {0.78, 0.91, 0.23},
        {0.18, 0.11, 0.23},
    }).WithColumns(column1, column2))
if err != nil {
    fmt.Println(err.Error())
    // handle err
}
```

```rust
use milvus::v2::prelude::*;
use serde_json::json;

let rows = vec![
    json!({
        "tags": ["pop", "rock", "classic"],
        "ratings": [5, 4, 3],
        "pk": 1,
        "embedding": [0.12, 0.34, 0.56]
    }),
    json!({
        "tags": None::<String>,
        "ratings": [4, 5],
        "pk": 2,
        "embedding": [0.78, 0.91, 0.23]
    }),
    json!({
        "ratings": [9, 5],
        "pk": 3,
        "embedding": [0.18, 0.11, 0.23]
    }),
];

client.insert(
    InsertRequest::builder()
        .collection_name("my_collection")
        .rows(rows)
        .build()?,
).await?;
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <string>
#include <vector>

milvus::EntityRows data = {{{"pk", 1}, {"tags", std::vector<std::string>{"pop", "rock", "classic"}}, {"ratings", std::vector<int64_t>{5, 4, 3}}, {"embedding", std::vector<float>{0.12, 0.34, 0.56}}},
                           {{"pk", 2}, {"tags", nullptr}, {"ratings", std::vector<int64_t>{4, 5}}, {"embedding", std::vector<float>{0.78, 0.91, 0.23}}},
                           {{"pk", 3}, {"ratings", std::vector<int64_t>{9, 5}}, {"embedding", std::vector<float>{0.18, 0.11, 0.23}}}};

milvus::InsertResponse insert_response;
status = client->Insert(milvus::InsertRequest()
                            .WithCollectionName("my_collection")
                            .WithRowsData(std::move(data)),
                        insert_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
const data = [
    {
        "tags": ["pop", "rock", "classic"],
        "ratings": [5, 4, 3],
        "pk": 1,
        "embedding": [0.12, 0.34, 0.56]
    },
    {
        "tags": null,
        "ratings": [4, 5],
        "pk": 2,
        "embedding": [0.78, 0.91, 0.23]
    },
    {
        "ratings": [9, 5],
        "pk": 3,
        "embedding": [0.18, 0.11, 0.23]
    }
];

await client.insert({
  collection_name: "my_collection",
  data: data,
});
```

```csharp
using Milvus.Client.V2.Requests.Dml;

// Sample data
await client.InsertAsync(new InsertReq
{
    CollectionName = "my_collection",
    RowsData =
    [
        new Dictionary<string, object?> { ["tags"] = new[] { "pop", "rock", "classic" }, ["ratings"] = new long[] { 5, 4, 3 }, ["pk"] = 1L, ["embedding"] = new[] { 0.12f, 0.34f, 0.56f } },
        new Dictionary<string, object?> { ["tags"] = null, ["ratings"] = new long[] { 4, 5 }, ["pk"] = 2L, ["embedding"] = new[] { 0.78f, 0.91f, 0.23f } }, // Entire ARRAY is null
        new Dictionary<string, object?> { ["ratings"] = new long[] { 9, 5 }, ["pk"] = 3L, ["embedding"] = new[] { 0.18f, 0.11f, 0.23f } } // The tags field is completely missing
    ]
});
```

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/insert" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "data": [
        {
            "tags": ["pop", "rock", "classic"],
            "ratings": [5, 4, 3],
            "pk": 1,
            "embedding": [0.12, 0.34, 0.56]
        },
        {
            "tags": null,
            "ratings": [4, 5],
            "pk": 2,
            "embedding": [0.78, 0.91, 0.23]
        },
        {
            "ratings": [9, 5],
            "pk": 3,
            "embedding": [0.18, 0.11, 0.23]
        }
    ],
    "collectionName": "my_collection"
}'
```

<div class="alert note">

Beyond inserting full arrays, `ARRAY` fields also support the `ARRAY_APPEND` and `ARRAY_REMOVE` partial-update operators on the `upsert` API in Milvus v2.6.17 and later. These let you append elements to or remove matching elements from an existing array without first retrieving its current value, which avoids the client-side read-modify-write pattern. For details, see [Upsert ARRAY fields in merge mode](upsert-entities.md#Upsert-in-merge-mode--Milvus-v262).
</div>

## Query with filter expressions

After inserting entities, use the `query` method to retrieve entities that match the specified filter expressions.

To retrieve entities where the `tags` is not null:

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
# Query entities where `tags` is not null
filter = 'tags IS NOT NULL'

res = client.query(
    collection_name="my_collection",
    filter=filter,
    output_fields=["tags", "ratings", "pk"]
)

print(res)
```

```java
import io.milvus.v2.service.vector.request.QueryReq;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.Arrays;

String filter = "tags IS NOT NULL";
QueryResp resp = client.query(QueryReq.builder()
        .collectionName("my_collection")
        .filter(filter)
        .outputFields(Arrays.asList("tags", "ratings", "pk"))
        .build());

System.out.println(resp.getQueryResults());
```

```go
filter := "tags IS NOT NULL"
rs, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter(filter).
    WithOutputFields("tags", "ratings", "pk"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("pk", rs.GetColumn("pk").FieldData().GetScalars())
fmt.Println("tags", rs.GetColumn("tags").FieldData().GetScalars())
fmt.Println("ratings", rs.GetColumn("ratings").FieldData().GetScalars())
```

```rust
use milvus::v2::prelude::*;

let query_results = client
    .query(
        QueryRequest::builder()
            .collection_name("my_collection")
            .filter("tags IS NOT NULL")
            .output_fields(["tags", "ratings", "pk"])
            .build()?,
    )
    .await?;
for row in query_results.results().get_output_rows()? {
    println!("{:?}", row);
}
```

```cpp
milvus::QueryResponse query_response;
status = client->Query(milvus::QueryRequest()
                        .WithCollectionName("my_collection")
                        .WithFilter("tags IS NOT NULL")
                        .AddOutputField("tags")
                        .AddOutputField("ratings")
                        .AddOutputField("pk"),
                        query_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::EntityRows output_rows;
status = query_response.Results().OutputRows(output_rows);
for (const auto& row : output_rows) {
    std::cout << "        " << row << std::endl;
}
```

```javascript
const res = await client.query({
    collection_name: 'my_collection',
    filter: 'tags IS NOT NULL',
    output_fields: ['tags', 'ratings', 'pk']
});

console.log(res);
```

```csharp
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;

// Query entities where `tags` is not null
string filter = "tags IS NOT NULL";

QueryResp res = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = filter,
    Parameters = new QueryParameters { OutputFields = { "tags", "ratings", "pk" } }
});

Console.WriteLine(res);
```

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "tags IS NOT NULL",
    "outputFields": ["tags", "ratings", "pk"]
}'
```

To retrieve entities where the value of the first element of `ratings` is greater than 4:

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
filter = 'ratings[0] > 4'

res = client.query(
    collection_name="my_collection",
    filter=filter,
    output_fields=["tags", "ratings", "embedding"]
)

print(res)
```

```java
import io.milvus.v2.service.vector.request.QueryReq;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.Arrays;

String filter = "ratings[0] > 4";

QueryResp resp = client.query(QueryReq.builder()
        .collectionName("my_collection")
        .filter(filter)
        .outputFields(Arrays.asList("tags", "ratings", "embedding"))
        .build());

System.out.println(resp.getQueryResults());
```

```go
filter = "ratings[0] > 4"
rs, err = client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter(filter).
    WithOutputFields("tags", "ratings", "embedding"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("tags", rs.GetColumn("tags").FieldData().GetScalars())
fmt.Println("ratings", rs.GetColumn("ratings").FieldData().GetScalars())
fmt.Println("embedding", rs.GetColumn("embedding").FieldData().GetVectors())
```

```rust
use milvus::v2::prelude::*;

let query_results = client
    .query(
        QueryRequest::builder()
            .collection_name("my_collection")
            .filter("ratings[0] > 4")
            .output_fields(["tags", "ratings", "embedding"])
            .build()?,
    )
    .await?;
for row in query_results.results().get_output_rows()? {
    println!("{:?}", row);
}
```

```cpp
status = client->Query(milvus::QueryRequest()
                        .WithCollectionName("my_collection")
                        .WithFilter("ratings[0] > 4")
                        .AddOutputField("tags")
                        .AddOutputField("ratings")
                        .AddOutputField("embedding"),
                        query_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

status = query_response.Results().OutputRows(output_rows);
for (const auto& row : output_rows) {
    std::cout << "        " << row << std::endl;
}
```

```javascript
const filter = 'ratings[0] > 4';

const res = await client.query({
    collection_name: "my_collection",
    filter: filter,
    output_fields: ["tags", "ratings", "embedding"]
});

console.log(res);
```

```csharp
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;

string filter = "ratings[0] > 4";

QueryResp res = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = filter,
    Parameters = new QueryParameters { OutputFields = { "tags", "ratings", "embedding" } }
});

Console.WriteLine(res);
```

```bash
# restful
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
  "collectionName": "my_collection",
  "filter": "ratings[0] > 4",
  "outputFields": ["tags", "ratings", "embedding"]
}'
```

## Vector search with filter expressions

Use ARRAY filters in vector search to restrict the eligible entities:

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
filter = 'tags[0] == "pop"'

res = client.search(
    collection_name="my_collection",
    data=[[0.3, -0.6, 0.1]],
    limit=5,
    search_params={"params": {"nprobe": 10}},
    output_fields=["tags", "ratings", "embedding"],
    filter=filter
)

print(res)
```

```java
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.data.FloatVec;
import io.milvus.v2.service.vector.response.SearchResp;
import java.util.*;

String filter = "tags[0] == \"pop\"";
SearchResp searchResp = client.search(SearchReq.builder()
        .collectionName("my_collection")
        .annsField("embedding")
        .data(Collections.singletonList(new FloatVec(new float[]{0.3f, -0.6f, 0.1f})))
        .topK(5)
        .outputFields(Arrays.asList("tags", "ratings", "embedding"))
        .filter(filter)
        .build());

System.out.println(searchResp.getSearchResults());
```

```go
import (
    "fmt"

    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

queryVector := []float32{0.3, -0.6, 0.1}
filter = "tags[0] == \"pop\""

annParam := index.NewCustomAnnParam()
annParam.WithExtraParam("nprobe", 10)
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(
    "my_collection", // collectionName
    5,               // limit
    []entity.Vector{entity.FloatVector(queryVector)},
).WithANNSField("embedding").
    WithFilter(filter).
    WithOutputFields("tags", "ratings", "embedding").
    WithAnnParam(annParam))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

for _, resultSet := range resultSets {
    fmt.Println("IDs: ", resultSet.IDs.FieldData().GetScalars())
    fmt.Println("Scores: ", resultSet.Scores)
    fmt.Println("tags", resultSet.GetColumn("tags").FieldData().GetScalars())
    fmt.Println("ratings", resultSet.GetColumn("ratings").FieldData().GetScalars())
    fmt.Println("embedding", resultSet.GetColumn("embedding").FieldData().GetVectors())
}
```

```rust
use milvus::v2::prelude::*;

let search_results = client
    .search(
        SearchRequest::builder()
            .collection_name("my_collection")
            .vector_field("embedding")
            .vectors(SearchVectors::Float(vec![vec![0.3f32, -0.6, 0.1]]))
            .filter("tags[0] == \"pop\"")
            .output_fields(["tags", "ratings", "embedding"])
            .limit(5)
            .build()?,
    )
    .await?;
for result in search_results.results().iter() {
    for row in result.get_output_rows()? {
        println!("{:?}", row);
    }
}
```

```cpp
std::vector<float> query_vector = {0.3, -0.6, 0.1};
milvus::SearchResponse search_response;
status = client->Search(milvus::SearchRequest()
                            .WithCollectionName("my_collection")
                            .WithAnnsField("embedding")
                            .WithLimit(5)
                            .WithFilter(R"(tags[0] == "pop")")
                            .AddOutputField("tags")
                            .AddOutputField("ratings")
                            .AddOutputField("embedding")
                            .AddFloatVector(query_vector),
                        search_response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto search_results = search_response.Results();
for (const auto& result : search_results.Results()) {
    milvus::EntityRows result_rows;
    status = result.OutputRows(result_rows);
    for (const auto& row : result_rows) {
        std::cout << "        " << row << std::endl;
    }
}
```

```javascript
await client.search({
    collection_name: 'my_collection',
    data: [0.3, -0.6, 0.1],
    limit: 5,
    output_fields: ['tags', 'ratings', 'embedding'],
    filter: 'tags[0] == "pop"'
});
```

```csharp
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;

string filter = "tags[0] == \"pop\"";

SearchResp searchResp = await client.SearchAsync(new SearchReq
{
    CollectionName = "my_collection",
    VectorFieldName = "embedding",
    Vectors = [new[] { 0.3f, -0.6f, 0.1f }],
    Limit = 5,
    Parameters = new SearchParameters
    {
        Expression = filter,
        OutputFields = { "tags", "ratings", "embedding" }
    }
});
```

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/search" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "data": [
        [0.3, -0.6, 0.1]
    ],
    "annsField": "embedding",
    "limit": 5,
    "filter": "tags[0] == \"pop\"",
    "outputFields": ["tags", "ratings", "embedding"]
}'
```

For containment and length filters, see [ARRAY Operators](array-operators.md).

Additionally, Milvus supports advanced Array filtering operators like `ARRAY_CONTAINS`, `ARRAY_CONTAINS_ALL`, `ARRAY_CONTAINS_ANY`, and `ARRAY_LENGTH` to further enhance query capabilities. For more details, refer to [ARRAY Operators](array-operators.md).

## Nullable elements in ARRAY fields

Starting in Milvus v3.0.8, a single-level scalar `ARRAY` field can allow null elements by setting `element_nullable=True` (`element_nullable=True` in PyMilvus v3.0.3 and later, `WithElementNullable(true)` in the Go SDK, `"elementNullable": true` in RESTful API v2). Element nullability is independent of field-level `nullable`:

| `nullable` | `element_nullable` | Null array row (`None` / `null`) | Null elements inside an array (e.g., `[10, None, 30]`) |
| --- | --- | --- | --- |
| `False` | `False` | Not allowed | Not allowed |
| `True` | `False` | Allowed | Not allowed |
| `False` | `True` | Not allowed | Allowed |
| `True` | `True` | Allowed | Allowed |

When `element_nullable=True`:

- **Distinct states**: A null array row (`None` / `null` when `nullable=True`), an empty array (`[]`), and an array containing null elements (such as `[None]` / `[null]`) are distinct values.
- **Capacity counting**: `max_capacity` counts all logical slots, including null elements. For example, `[None, 5, 3]` consumes 3 slots toward `max_capacity`.
- **Immutable setting**: Neither `nullable` nor `element_nullable` can be changed after the field is created.

### Define and insert nullable array elements

The following example creates a collection with a scalar `ARRAY<INT64>` field `ratings` that enables both `nullable=True` and `element_nullable=True`, indexes only the vector field (scalar indexes are not supported on element-nullable `ARRAY` fields), and inserts four rows demonstrating a null element (`[null, 5, 3]`), an empty array (`[]`), a single-null array (`[null]`), and a null array row (`null`):

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#javascript">NodeJS</a>
</div>

```python
from pymilvus import DataType, MilvusClient

client = MilvusClient(uri="http://localhost:19530")

schema = client.create_schema(auto_id=False)
schema.add_field(field_name="pk", datatype=DataType.INT64, is_primary=True)
schema.add_field(field_name="embedding", datatype=DataType.FLOAT_VECTOR, dim=3)
schema.add_field(
    field_name="ratings",
    datatype=DataType.ARRAY,
    element_type=DataType.INT64,
    max_capacity=5,
    nullable=True,
    # highlight-next-line
    element_nullable=True,
)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name="embedding",
    index_type="AUTOINDEX",
    metric_type="COSINE",
)

client.create_collection(
    collection_name="nullable_array_demo",
    schema=schema,
    index_params=index_params,
)

data = [
    {"pk": 1, "embedding": [0.12, 0.34, 0.56], "ratings": [None, 5, 3]},
    {"pk": 2, "embedding": [0.78, 0.91, 0.23], "ratings": []},
    {"pk": 3, "embedding": [0.18, 0.11, 0.23], "ratings": [None]},
    {"pk": 4, "embedding": [0.45, 0.22, 0.88], "ratings": None},
]

client.insert(collection_name="nullable_array_demo", data=data)
```

```java
// java
```

```go
import (
    "context"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/column"
    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

ctx, cancel := context.WithCancel(context.Background())
defer cancel()

milvusAddr := "http://localhost:19530"

client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
    Address: milvusAddr,
})
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
defer client.Close(ctx)

schema := entity.NewSchema().
    WithField(entity.NewField().
        WithName("pk").
        WithDataType(entity.FieldTypeInt64).
        WithIsPrimaryKey(true)).
    WithField(entity.NewField().
        WithName("embedding").
        WithDataType(entity.FieldTypeFloatVector).
        WithDim(3)).
    WithField(entity.NewField().
        WithName("ratings").
        WithDataType(entity.FieldTypeArray).
        WithElementType(entity.FieldTypeInt64).
        WithMaxCapacity(5).
        WithNullable(true).
        // highlight-next-line
        WithElementNullable(true))

indexOpt := milvusclient.NewCreateIndexOption("nullable_array_demo", "embedding", index.NewAutoIndex(entity.COSINE))
err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption("nullable_array_demo", schema).
    WithIndexOptions(indexOpt))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

// Compact mode: values hold non-null elements for non-null rows only;
// elementValidData has one boolean per logical slot of each non-null row.
ratingsCol, err := column.NewElementNullableColumnInt64Array(
    "ratings",
    [][]int64{{5, 3}, {}, {}},
    [][]bool{{false, true, true}, {}, {false}},
    column.WithRowValidData([]bool{true, true, true, false}),
)
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

_, err = client.Insert(ctx, milvusclient.NewColumnBasedInsertOption("nullable_array_demo").
    WithInt64Column("pk", []int64{1, 2, 3, 4}).
    WithFloatVectorColumn("embedding", 3, [][]float32{
        {0.12, 0.34, 0.56},
        {0.78, 0.91, 0.23},
        {0.18, 0.11, 0.23},
        {0.45, 0.22, 0.88},
    }).
    WithColumns(ratingsCol))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```javascript
// nodejs
```

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "nullable_array_demo",
    "schema": {
        "autoID": false,
        "fields": [
            {"fieldName": "pk", "dataType": "Int64", "isPrimary": true},
            {"fieldName": "embedding", "dataType": "FloatVector", "elementTypeParams": {"dim": 3}},
            {
                "fieldName": "ratings",
                "dataType": "Array",
                "elementDataType": "Int64",
                "nullable": true,
                "elementNullable": true,
                "elementTypeParams": {"max_capacity": 5}
            }
        ]
    },
    "indexParams": [
        {"fieldName": "embedding", "metricType": "COSINE", "indexType": "AUTOINDEX"}
    ]
}'

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/insert" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "nullable_array_demo",
    "data": [
        {"pk": 1, "embedding": [0.12, 0.34, 0.56], "ratings": [null, 5, 3]},
        {"pk": 2, "embedding": [0.78, 0.91, 0.23], "ratings": []},
        {"pk": 3, "embedding": [0.18, 0.11, 0.23], "ratings": [null]},
        {"pk": 4, "embedding": [0.45, 0.22, 0.88], "ratings": null}
    ]
}'
```

### Partial upsert and PATH_REPLACE

Partial upsert (`partial_update=True`) supports element-nullable scalar `ARRAY` fields with the following rules:

- **Omitted array field**: Updating another field while omitting an `element_nullable=True` array field preserves the stored array, including all of its null element slots.
- **Whole-field replacement**: Providing a full array value in the upsert payload replaces the entire array and accepts null elements.
- **Single-slot replacement (`PATH_REPLACE`)**: Replaces a single logical slot at zero-based path `[index]` with a one-slot operand, including changing a non-null element to `[None]` / `[null]` or changing a null slot to a non-null value. Targeting a null array row (`null parent`), an index outside the array length (`out of range`), or an operand that does not contain exactly one slot returns an input error.
- **Unsupported operators**: `ARRAY_APPEND` and `ARRAY_REMOVE` are not supported on `element_nullable=True` array fields.

The following example replaces `ratings[1]` with `null` and then replaces `ratings[0]` with `4` for entity `pk = 1` (changing `[None, 5, 3]` to `[None, None, 3]` and then `[4, None, 3]`):

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#javascript">NodeJS</a>
</div>

```python
from pymilvus import FieldOp

# Set logical slot 1 to None: [None, 5, 3] -> [None, None, 3]
client.upsert(
    collection_name="nullable_array_demo",
    data=[{"pk": 1, "ratings": [None]}],
    # highlight-next-line
    field_ops={"ratings": FieldOp.path_replace("[1]")},
)

# Set logical slot 0 to 4: [None, None, 3] -> [4, None, 3]
client.upsert(
    collection_name="nullable_array_demo",
    data=[{"pk": 1, "ratings": [4]}],
    # highlight-next-line
    field_ops={"ratings": FieldOp.path_replace("[0]")},
)
```

```java
// java
```

```go
// Set logical slot 1 to null: [null, 5, 3] -> [null, null, 3]
nullSlot, err := column.NewElementNullableColumnInt64Array(
    "ratings",
    [][]int64{{}},
    [][]bool{{false}},
)
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

_, err = client.Upsert(ctx, milvusclient.NewColumnBasedInsertOption("nullable_array_demo").
    WithInt64Column("pk", []int64{1}).
    WithColumns(nullSlot).
    // highlight-next-line
    WithPathReplace("ratings", "[1]"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

// Set logical slot 0 to 4: [null, null, 3] -> [4, null, 3]
valueSlot, err := column.NewElementNullableColumnInt64Array(
    "ratings",
    [][]int64{{4}},
    [][]bool{{true}},
)
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

_, err = client.Upsert(ctx, milvusclient.NewColumnBasedInsertOption("nullable_array_demo").
    WithInt64Column("pk", []int64{1}).
    WithColumns(valueSlot).
    // highlight-next-line
    WithPathReplace("ratings", "[0]"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```javascript
// nodejs
```

```bash
# Set logical slot 1 to null: [null, 5, 3] -> [null, null, 3]
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/upsert" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "nullable_array_demo",
    "data": [
        {"pk": 1, "ratings": [null]}
    ],
    "fieldOps": [
        {"fieldName": "ratings", "op": "PATH_REPLACE", "path": "[1]"}
    ]
}'

# Set logical slot 0 to 4: [null, null, 3] -> [4, null, 3]
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/upsert" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "nullable_array_demo",
    "data": [
        {"pk": 1, "ratings": [4]}
    ],
    "fieldOps": [
        {"fieldName": "ratings", "op": "PATH_REPLACE", "path": "[0]"}
    ]
}'
```

Filter expressions on `element_nullable=True` scalar `ARRAY` fields follow three-valued logic:

- **Row-level null checks**: `ratings IS NULL` and `ratings IS NOT NULL` evaluate the whole array field. An empty array (`[]`) and an array containing only nulls (`[null]`) are non-null rows.
- **Subscript predicates**: Predicates such as `ratings[0] > 4` evaluate to `UNKNOWN` when the array row is null, the index is out of range, or the element at that index is null. Under three-valued logic, `not (ratings[0] > 4)` also evaluates to `UNKNOWN` and does not match that row. The only exception is membership against an empty set: `ratings[0] in []` is always `false`, and `not (ratings[0] in [])` is always `true`.
- **Array membership operators**: `ARRAY_CONTAINS`, `ARRAY_CONTAINS_ALL`, and `ARRAY_CONTAINS_ANY` never match null elements. On a non-null array row they return `true` or `false`; on a null array row they evaluate to `UNKNOWN`.
- **Array length**: `ARRAY_LENGTH(ratings)` counts all logical slots, including null elements. For example, `ARRAY_LENGTH([null, 5, 3])` is `3` and `ARRAY_LENGTH([null])` is `1`.

### Bulk import and schema evolution

- **Bulk import**: JSON, JSONL, CSV, and Parquet imports support top-level scalar `ARRAY` fields with `element_nullable=True`, including Parquet `List` and `FixedSizeList` columns (and all-null child columns). Null elements are accepted only when `element_nullable=True` and are rejected on non-element-nullable array fields rather than converted to zero values. Because row-level nullability is independent of `element_nullable`, a Parquet file may omit the column only when `nullable=True`.
- **Schema evolution**: You can add a new top-level scalar `ARRAY` field with both `nullable=True` and `element_nullable=True` to an existing collection using `add_collection_field()`. Existing entities return `NULL` for the added field, while new entities can store null elements inside non-null arrays. For details, refer to [Alter Collection Schema](add-fields-to-an-existing-collection.md).