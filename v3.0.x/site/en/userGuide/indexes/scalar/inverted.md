---
id: inverted.md
title: "INVERTED"
summary: "Use INVERTED for scalar filtering on scalar fields, arrays, and typed JSON paths. Check supported filters, memory use, and index creation."
---

# INVERTED

`INVERTED` is a general-purpose scalar index that maps each distinct field value to the entities containing it. Instead of scanning every entity during scalar filtering, it looks up matching entity IDs directly from these value-to-entity mappings.

Use `INVERTED` to accelerate filtering across common scalar fields, high-cardinality fields with many distinct values, `ARRAY` elements, and typed `JSON` paths. This page covers supported targets and filters, memory considerations, and index creation.

## Overview

<a id="When-to-use-INVERTED-indexes"></a>

Use `INVERTED` for equality, membership, and range filters on compatible fields or JSON paths, such as `category == "electronics"`.

<a id="Supported-data-types"></a>
<a id="Queries-accelerated-by-INVERTED"></a>
<a id="Supported-filters"></a>
<a id="Filter-acceleration"></a>

### Index targets and filters

The following table pairs supported `INVERTED` index targets with the filters the index can help evaluate:

| Index target | Filters that can use the index |
| --- | --- |
| `BOOL` field | Equality (`==`, `!=`) and membership (`in`, `not in`). |
| Numeric field (`INT8`, `INT16`, `INT32`, `INT64`, `FLOAT`, `DOUBLE`) | Equality, membership, and ranges (`<`, `<=`, `>`, `>=`). |
| `VARCHAR` field | Equality, membership, ranges, prefix matching such as `name LIKE "abc%"`, and general LIKE such as `name LIKE "a%b_c"`. |
| Ordinary `ARRAY` field with `BOOL`, `INT8`, `INT16`, `INT32`, `INT64`, `FLOAT`, `DOUBLE`, or `VARCHAR` elements | Element containment and eligible whole-array comparisons. See [Array index support](array_data_type.md#Array-index-support). |
| Typed JSON path | Filters appropriate to the indexed cast. Specify path and cast parameters; see [JSON Indexing](json-indexing.md#Understand-cast-types) for cast compatibility and [JSON filter details](json-indexing.md#Supported-filters) for query behavior. |

<div class="alert note">

> Scalar indexes, including `AUTOINDEX`, do not support recursive ARRAY fields or arrays with nullable elements. See [Array index support](array_data_type.md#Array-index-support) for ordinary-array filters and [Index StructArray Fields](index-structarray-fields.md#Create-scalar-indexes) for subfield rules.

</div>


Simple suffix (`LIKE "%abc"`) and substring (`LIKE "%abc%"`) filters use a scan path, even though more complex LIKE patterns can use this index. Regex filters do not use direct INVERTED pattern lookup. These rules apply after [query-planning simplifications](pattern-matching.md#Accelerate-pattern-matching-with-indexes).

A scalar `INVERTED` index does not enable token-based `TEXT_MATCH` or `PHRASE_MATCH`; see [Text Match](keyword-match.md).

<div class="alert note">

> These are index capabilities, not limits on valid filter expressions. See [Scalar Index](scalar_index.md#Filter-execution) for shared lookup constraints. For `AND`, `OR`, `NOT`, and NULL tests (`IS NULL`, `IS NOT NULL`), see [Basic Operators](basic-operators.md).

</div>


### Memory considerations

For a rough loaded-memory estimate, use `S` bytes, where `S` is the size of the built index before storage compression. Build an index on representative data to obtain `S`; raw field data size is not a substitute.

These rough estimates cover loaded index memory with memory mapping disabled. Calculate them per segment, then sum across loaded segments and replicas.

<div class="alert note">

> Allow extra memory for loaded field data, vector indexes, collection and index overhead, and temporary allocations. Validate with representative data and queries; arrays, JSON, older index formats, and memory mapping require separate measurement.

</div>


<a id="How-INVERTED-indexes-work"></a>

### How INVERTED works

<details>
<summary><strong>View a value lookup example</strong></summary>

An inverted index reverses the mapping from entity IDs to field values. In the diagram, **"electronics"** maps to IDs **1** and **3**, while **"books"** maps to IDs **2** and **5**.

![How Inverted Index Works](https://milvus-docs.s3.us-west-2.amazonaws.com/assets/how-inverted-index-works.png)

For `category == "electronics"`, Milvus retrieves IDs **1** and **3** from the index rather than checking every entity's category.

</details>

## Create indexes on non-JSON fields

To create an index on a non-JSON field, follow these steps:

1. Prepare your index parameters:

    <div class="multipleCode">
        <a href="#python">Python</a>
        <a href="#java">Java</a>
        <a href="#go">Go</a>
        <a href="#rust">Rust</a>
        <a href="#cpp">C++</a>
        <a href="#javascript">NodeJS</a>
        <a href="#bash">cURL</a>
    </div>

    ```python
    from pymilvus import MilvusClient

    client = MilvusClient(uri="http://localhost:19530") # Replace with your server address

    # Create an empty index parameter object
    index_params = client.prepare_index_params()
    ```

    ```java
    import io.milvus.v2.client.ConnectConfig;
    import io.milvus.v2.client.MilvusClientV2;

    // Initialize Milvus client
    MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
            .uri("http://localhost:19530") // Replace with your server address
            .build());
    ```

    ```go
    import (
        "context"
        "fmt"

        "github.com/milvus-io/milvus/client/v3/milvusclient"
    )

    ctx, cancel := context.WithCancel(context.Background())
    defer cancel()

    // Initialize Milvus client
    client, err := milvusclient.New(ctx, &milvusclient.ClientConfig{
        Address: "http://localhost:19530", // Replace with your server address
    })
    if err != nil {
        fmt.Println(err.Error())
        // handle error
    }
    ```

    ```rust
    use milvus::v2::prelude::*;

    // Initialize Milvus client
    let config = ConnectConfig::new().uri("http://localhost:19530"); // Replace with your server address
    let client = ClientV2::new(&config).await?;
    ```

    ```cpp
    #include "milvus/MilvusClientV2.h"

    // Initialize Milvus client
    auto client = milvus::MilvusClientV2::Create();
    auto status = client->Connect(milvus::ConnectParam("http://localhost:19530")); // Replace with your server address
    if (!status.IsOk()) {
        std::cout << status.Message() << std::endl;
    }
    ```

    ```javascript
    import { MilvusClient } from "@zilliz/milvus2-sdk-node";

    // Initialize Milvus client
    const client = new MilvusClient({
        address: "http://localhost:19530", // Replace with your server address
    });
    ```

    ```bash
    export CLUSTER_ENDPOINT="http://localhost:19530"
    export TOKEN="root:Milvus"
    ```

1. Add the `INVERTED` index:

    <div class="multipleCode">
        <a href="#python">Python</a>
        <a href="#java">Java</a>
        <a href="#go">Go</a>
        <a href="#rust">Rust</a>
        <a href="#cpp">C++</a>
        <a href="#javascript">NodeJS</a>
        <a href="#bash">cURL</a>
    </div>

    ```python
    index_params.add_index(
        field_name="category",           # Name of the field to index
        # highlight-next-line
        index_type="INVERTED",          # Specify INVERTED index type
        index_name="category_index"     # Give your index a name
    )
    ```

    ```java
    import io.milvus.v2.common.IndexParam;

    // Add the INVERTED index
    IndexParam indexParam = IndexParam.builder()
            .fieldName("category") // Name of the field to index
            .indexType(IndexParam.IndexType.INVERTED) // Specify INVERTED index type
            .indexName("category_index") // Give your index a name
            .build();
    ```

    ```go
    import "github.com/milvus-io/milvus/client/v3/index"

    // Add the INVERTED index
    idx := index.NewInvertedIndex() // Specify INVERTED index type
    ```

    ```rust
    // Add the INVERTED index
    let index_params = vec![
        IndexParam::new()
            .field_name("category") // Name of the field to index
            .index_type(IndexType::Inverted) // Specify INVERTED index type
            .index_name("category_index"), // Give your index a name
    ];
    ```

    ```cpp
    // Add the INVERTED index
    milvus::IndexDesc index_desc("category", "category_index", milvus::IndexType::INVERTED); // field name, index name, index type
    ```

    ```javascript
    import { IndexType } from "@zilliz/milvus2-sdk-node";

    // Add the INVERTED index
    const indexParams = {
        field_name: "category", // Name of the field to index
        index_type: IndexType.INVERTED, // Specify INVERTED index type
        index_name: "category_index", // Give your index a name
    };
    ```

    ```bash
    # Add the INVERTED index
    export indexParams='[
        {
            "fieldName": "category",
            "indexName": "category_index",
            "indexType": "INVERTED"
        }
    ]'
    ```

1. Create the index:

    <div class="multipleCode">
        <a href="#python">Python</a>
        <a href="#java">Java</a>
        <a href="#go">Go</a>
        <a href="#rust">Rust</a>
        <a href="#cpp">C++</a>
        <a href="#javascript">NodeJS</a>
        <a href="#bash">cURL</a>
    </div>

    ```python
    client.create_index(
        collection_name="my_collection", # Replace with your collection name
        index_params=index_params
    )
    ```

    ```java
    import io.milvus.v2.service.index.request.CreateIndexReq;
    import java.util.Collections;

    // Create the index
    client.createIndex(CreateIndexReq.builder()
            .collectionName("my_collection") // Replace with your collection name
            .indexParams(Collections.singletonList(indexParam))
            .build());
    ```

    ```go
    import (
        "fmt"

        "github.com/milvus-io/milvus/client/v3/milvusclient"
    )

    // Create the index
    _, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption("my_collection", "category", idx).
        WithIndexName("category_index")) // Replace with your collection name
    if err != nil {
        fmt.Println(err.Error())
        // handle error
    }
    ```

    ```rust
    // Create the index
    client
        .create_index(
            CreateIndexRequest::builder()
                .collection_name("my_collection") // Replace with your collection name
                .index_params(index_params)
                .build()?,
        )
        .await?;
    ```

    ```cpp
    // Create the index
    status = client->CreateIndex(milvus::CreateIndexRequest()
                                     .WithCollectionName("my_collection") // Replace with your collection name
                                     .WithIndexes({std::move(index_desc)}));
    if (!status.IsOk()) {
        std::cout << status.Message() << std::endl;
    }
    ```

    ```javascript
    // Create the index
    await client.createIndex({
        collection_name: "my_collection", // Replace with your collection name
        field_name: indexParams.field_name,
        index_type: indexParams.index_type,
        index_name: indexParams.index_name,
    });
    ```

    ```bash
    # Create the index
    curl --request POST \
    --url "${CLUSTER_ENDPOINT}/v2/vectordb/indexes/create" \
    --header "Authorization: Bearer ${TOKEN}" \
    --header "Content-Type: application/json" \
    --header "Request-Timeout: 10" \
    -d "{
        \"collectionName\": \"my_collection\",
        \"indexParams\": $indexParams
    }"
    ```


## Create indexes on JSON fields | Milvus 2.5.11+

You can also create INVERTED indexes on specific paths within JSON fields. This requires additional parameters to specify the JSON path and data type:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
# Build index params
index_params.add_index(
    field_name="metadata",                    # JSON field name
    # highlight-next-line
    index_type="INVERTED",
    index_name="metadata_category_index",
    # highlight-start
    params={
        "json_path": "metadata[\"category\"]",    # Path to the JSON key
        "json_cast_type": "varchar"              # Data type to cast to during indexing
    }
    # highlight-end
)

# Create index
client.create_index(
    collection_name="my_collection", # Replace with your collection name
    index_params=index_params
)
```

```java
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.index.request.CreateIndexReq;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

// Build index params
Map<String, Object> extraParams = new HashMap<>();
extraParams.put("json_path", "metadata[\"category\"]"); // Path to the JSON key
extraParams.put("json_cast_type", "varchar"); // Data type to cast to during indexing

IndexParam jsonIndexParam = IndexParam.builder()
        .fieldName("metadata") // JSON field name
        .indexType(IndexParam.IndexType.INVERTED)
        .indexName("metadata_category_index")
        .extraParams(extraParams)
        .build();

// Create index
client.createIndex(CreateIndexReq.builder()
        .collectionName("my_collection") // Replace with your collection name
        .indexParams(Collections.singletonList(jsonIndexParam))
        .build());
```

```go
import (
    "fmt"

    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

// Build index params
jsonIdx := index.NewJSONPathIndex(index.Inverted, "varchar", "metadata[\"category\"]") // indexType, json_cast_type, json_path
jsonIdx.WithIndexName("metadata_category_index")

// Create index
_, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption("my_collection", "metadata", jsonIdx)) // Replace with your collection name
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```rust
use std::collections::HashMap;

// Build index params
let json_index_params = vec![
    IndexParam::new()
        .field_name("metadata") // JSON field name
        .index_type(IndexType::Inverted)
        .index_name("metadata_category_index")
        .extra_params(HashMap::from([
            ("json_path".into(), "metadata[\"category\"]".into()), // Path to the JSON key
            ("json_cast_type".into(), "varchar".into()), // Data type to cast to during indexing
        ])),
];

// Create index
client
    .create_index(
        CreateIndexRequest::builder()
            .collection_name("my_collection") // Replace with your collection name
            .index_params(json_index_params)
            .build()?,
    )
    .await?;
```

```cpp
// Build index params
milvus::IndexDesc json_index_desc("metadata", "metadata_category_index", milvus::IndexType::INVERTED); // JSON field name, index name, index type
json_index_desc.AddExtraParam("json_path", "metadata[\"category\"]"); // Path to the JSON key
json_index_desc.AddExtraParam("json_cast_type", "varchar"); // Data type to cast to during indexing

// Create index
status = client->CreateIndex(milvus::CreateIndexRequest()
                                 .WithCollectionName("my_collection") // Replace with your collection name
                                 .WithIndexes({std::move(json_index_desc)}));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { IndexType } from "@zilliz/milvus2-sdk-node";

// Build index params
await client.createIndex({
    collection_name: "my_collection", // Replace with your collection name
    field_name: "metadata", // JSON field name
    index_type: IndexType.INVERTED,
    index_name: "metadata_category_index",
    params: {
        json_path: "metadata[\"category\"]", // Path to the JSON key
        json_cast_type: "varchar", // Data type to cast to during indexing
    },
});
```

```bash
# Build index params
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/indexes/create" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "indexParams": [
        {
            "fieldName": "metadata",
            "indexName": "metadata_category_index",
            "indexType": "INVERTED",
            "params": {
                "json_path": "metadata[\"category\"]",
                "json_cast_type": "varchar"
            }
        }
    ]
}'
```

For detailed information about JSON field indexing, including supported paths, data types, and limitations, refer to [JSON Indexing](json-indexing.md).

## Drop an index

Use the `drop_index()` method to remove an existing index from a collection.

<div class="alert note">

> For release requirements when dropping a scalar index, see [Scalar Index](scalar_index.md#Drop-index-compatibility).

</div>


<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#bash">cURL</a>
</div>

```python
client.drop_index(
    collection_name="my_collection",   # Name of the collection
    index_name="category_index" # Name of the index to drop
)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.service.index.request.DropIndexReq;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build());

client.dropIndex(DropIndexReq.builder()
        .collectionName("my_collection")
        .indexName("category_index")
        .build());
```

```go
import (
    "log"

    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

err = client.DropIndex(ctx, milvusclient.NewDropIndexOption("my_collection", "category_index"))
if err != nil {
    log.Fatal(err)
}
```

```rust
use milvus::v2::prelude::*;

let client = ClientV2::new(&ConnectConfig::new().uri("http://localhost:19530").token("root:Milvus")).await?;

client
    .drop_index(
        DropIndexRequest::builder()
            .collection_name("my_collection")
            .index_name("category_index")
            .build()?,
    )
    .await?;
```

```cpp
#include <iostream>
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

status = client->DropIndex(milvus::DropIndexRequest()
                           .WithCollectionName("my_collection")
                           .WithIndexName("category_index"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { MilvusClient } from "@zilliz/milvus2-sdk-node";

const client = new MilvusClient({
    address: "http://localhost:19530",
    token: "root:Milvus"
});

await client.dropIndex({
    collection_name: "my_collection",
    index_name: "category_index"
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/indexes/drop" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "indexName": "category_index"
}'
```

<a id="Best-practices"></a>


## Next steps

- Compare scalar indexes and plan resources in [Scalar Index](scalar_index.md#Whats-next).

- See [JSON Indexing](json-indexing.md) for advanced JSON indexing scenarios
