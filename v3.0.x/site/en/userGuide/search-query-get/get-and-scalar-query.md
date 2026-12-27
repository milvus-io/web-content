---
id: get-and-scalar-query.md
title: "Query"
summary: "Use Query, Get, and QueryIterator to retrieve entities, filter metadata, sort query results, and aggregate scalar values in Milvus."
---

# Query

In addition to ANN searches, Milvus also supports metadata filtering through queries. This page introduces how to use Query, Get, and QueryIterators to retrieve entities, filter metadata, sort query results, and aggregate scalar values.

<div class="alert note">

If you add new fields after the collection has been created, queries that include these fields return the defined default values or `NULL` for entities that have not explicitly set values. For details, refer to [Alter Collection Schema](add-fields-to-an-existing-collection.md).

</div>

## Overview

A Collection can store various types of scalar fields. You can have Milvus filter Entities based on one or more scalar fields. Milvus offers three types of queries: Query, Get, and QueryIterator. The table below compares these three query types.

<table>
   <tr>
     <th></th>
     <th><p>Get</p></th>
     <th><p>Query</p></th>
     <th><p>QueryIterator</p></th>
   </tr>
   <tr>
     <td><p>Applicable scenarios</p></td>
     <td><p>To find entities that hold the specified primary keys.</p></td>
     <td><p>To find all or a specified number of entities that meet the custom filtering conditions</p></td>
     <td><p>To find all entities that meet the custom filtering conditions in paginated queries.</p></td>
   </tr>
   <tr>
     <td><p>Filtering method</p></td>
     <td><p>By primary keys</p></td>
     <td><p>By filtering expressions.</p></td>
     <td><p>By filtering expressions.</p></td>
   </tr>
   <tr>
     <td><p>Mandatory parameters</p></td>
     <td><ul><li><p>Collection name</p></li><li><p>Primary keys</p></li></ul></td>
     <td><ul><li><p>Collection name</p></li><li><p>Filtering expressions</p></li></ul></td>
     <td><ul><li><p>Collection name</p></li><li><p>Filtering expressions</p></li><li><p>Number of entities to return per query</p></li></ul></td>
   </tr>
   <tr>
     <td><p>Optional parameters</p></td>
     <td><ul><li><p>Partition name</p></li><li><p>Output fields</p></li></ul></td>
     <td><ul><li><p>Partition name</p></li><li><p>Number of entities to return</p></li><li><p>Output fields</p></li></ul></td>
     <td><ul><li><p>Partition name</p></li><li><p>Number of entities to return in total</p></li><li><p>Output fields</p></li></ul></td>
   </tr>
   <tr>
     <td><p>Returns</p></td>
     <td><p>Returns entities that hold the specified primary keys in the specified collection or partition.</p></td>
     <td><p>Returns all or a specified number of entities that meet the custom filtering conditions in the specified collection or partition.</p></td>
     <td><p>Returns all entities that meet the custom filtering conditions in the specified collection or partition through paginated queries.</p></td>
   </tr>
</table>

For more on metadata filtering, refer to [Boolean Expression Rules](basic-operators.md).

## Use Get

When you need to find entities by their primary keys, you can use the **Get** method. The following code examples assume that there are three fields named `id`, `vector`, and `color` in your collection.

```plaintext
[
        {"id": 0, "vector": [0.3580376395471989, -0.6023495712049978, 0.18414012509913835, -0.26286205330961354, 0.9029438446296592], "color": "pink_8682"},
        {"id": 1, "vector": [0.19886812562848388, 0.06023560599112088, 0.6976963061752597, 0.2614474506242501, 0.838729485096104], "color": "red_7025"},
        {"id": 2, "vector": [0.43742130801983836, -0.5597502546264526, 0.6457887650909682, 0.7894058910881185, 0.20785793220625592], "color": "orange_6781"},
        {"id": 3, "vector": [0.3172005263489739, 0.9719044792798428, -0.36981146090600725, -0.4860894583077995, 0.95791889146345], "color": "pink_9298"},
        {"id": 4, "vector": [0.4452349528804562, -0.8757026943054742, 0.8220779437047674, 0.46406290649483184, 0.30337481143159106], "color": "red_4794"},
        {"id": 5, "vector": [0.985825131989184, -0.8144651566660419, 0.6299267002202009, 0.1206906911183383, -0.1446277761879955], "color": "yellow_4222"},
        {"id": 6, "vector": [0.8371977790571115, -0.015764369584852833, -0.31062937026679327, -0.562666951622192, -0.8984947637863987], "color": "red_9392"},
        {"id": 7, "vector": [-0.33445148015177995, -0.2567135004164067, 0.8987539745369246, 0.9402995886420709, 0.5378064918413052], "color": "grey_8510"},
        {"id": 8, "vector": [0.39524717779832685, 0.4000257286739164, -0.5890507376891594, -0.8650502298996872, -0.6140360785406336], "color": "white_9381"},
        {"id": 9, "vector": [0.5718280481994695, 0.24070317428066512, -0.3737913482606834, -0.06726932177492717, -0.6980531615588608], "color": "purple_4976"},
]
```

You can get entities by their IDs as follows.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus"
)

res = client.get(
    collection_name="my_collection",
    ids=[0, 1, 2],
    output_fields=["vector", "color"]
)

print(res)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.service.vector.request.GetReq;
import io.milvus.v2.service.vector.response.GetResp;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.*;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build());

GetReq getReq = GetReq.builder()
        .collectionName("my_collection")
        .ids(Arrays.asList(0, 1, 2))
        .outputFields(Arrays.asList("vector", "color"))
        .build();

GetResp getResp = client.get(getReq);

List<QueryResp.QueryResult> results = getResp.getQueryResults();
for (QueryResp.QueryResult result : results) {
    System.out.println(result.getEntity());
}

// Output
// {color=pink_8682, vector=[0.35803765, -0.6023496, 0.18414013, -0.26286206, 0.90294385], id=0}
// {color=red_7025, vector=[0.19886813, 0.060235605, 0.6976963, 0.26144746, 0.8387295], id=1}
// {color=orange_6781, vector=[0.43742132, -0.55975026, 0.6457888, 0.7894059, 0.20785794], id=2}
```

```go
import (
    "context"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/column"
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

resultSet, err := client.Get(ctx, milvusclient.NewQueryOption("my_collection").
    WithConsistencyLevel(entity.ClStrong).
    WithIDs(column.NewColumnInt64("id", []int64{0, 1, 2})).
    WithOutputFields("vector", "color"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("vector: ", resultSet.GetColumn("vector").FieldData().GetVectors())
fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())
```

```rust
use milvus::v2::prelude::*;
let client = ClientV2::new(
    &ConnectConfig::new()
        .uri("http://localhost:19530")
        .token("root:Milvus"),
)
.await?;

let res = client.get(
    GetRequest::builder()
        .collection_name("my_collection")
        .ids(Ids::Int64(vec![0, 1, 2]))
        .output_fields(["vector", "color"])
        .build()?,
)
.await?;
```

```javascript
import { MilvusClient, DataType } from "@zilliz/milvus2-sdk-node";

const address = "http://localhost:19530";
const token = "root:Milvus";
const client = new MilvusClient({address, token});

const res = await client.get({
    collection_name: "my_collection",
    ids: [0, 1, 2],
    output_fields: ["vector", "color"]
})
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Responses.Dql;
using Milvus.Client.V2.Types;

var config = new ConnectConfig
{
    Uri = "http://localhost:19530",
    Username = "root",
    Password = "Milvus"
};
using var client = new MilvusClientV2(config);
await client.ConnectAsync();

GetResp getResp = await client.GetAsync(new GetReq
{
    CollectionName = "my_collection",
    Ids = [0, 1, 2],
    OutputFields = ["vector", "color"]
});
Console.WriteLine(getResp);
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/get" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "id": [0, 1, 2],
    "outputFields": ["vector", "color"]
}'

# {"code":0,"cost":0,"data":[{"color":"pink_8682","id":0,"vector":[0.35803765,-0.6023496,0.18414013,-0.26286206,0.90294385]},{"color":"red_7025","id":1,"vector":[0.19886813,0.060235605,0.6976963,0.26144746,0.8387295]},{"color":"orange_6781","id":2,"vector":[0.43742132,-0.55975026,0.6457888,0.7894059,0.20785794]}]}
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::GetRequest()
                   .WithCollectionName("my_collection")
                   .WithIDs({0, 1, 2})
                   .AddOutputField("vector")
                   .AddOutputField("color");

milvus::GetResponse response;
status = client->Get(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

## Use Query

### Basic Query

When you need to find entities by custom filtering conditions, use the **Query** method. The following code examples assume there are three fields named `id`, `vector`, and `color` and return the specified number of entities that hold a `color` value starting with `red`.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus"
)

res = client.query(
    collection_name="my_collection",
    filter="color like \"red%\"",
    output_fields=["vector", "color"],
    limit=3
)
```

```java
import io.milvus.v2.service.vector.request.QueryReq;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.Arrays;
import java.util.List;

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("color like \"red%\"")
        .outputFields(Arrays.asList("vector", "color"))
        .limit(3)
        .build();

QueryResp queryResp = client.query(queryReq);

List<QueryResp.QueryResult> results = queryResp.getQueryResults();
for (QueryResp.QueryResult result : results) {
    System.out.println(result.getEntity());
}

// Output
// {color=red_7025, vector=[0.19886813, 0.060235605, 0.6976963, 0.26144746, 0.8387295], id=1}
// {color=red_4794, vector=[0.44523495, -0.8757027, 0.82207793, 0.4640629, 0.3033748], id=4}
// {color=red_9392, vector=[0.8371978, -0.015764369, -0.31062937, -0.56266695, -0.8984948], id=6}
```

```go
resultSet, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("color like \"red%\"").
    WithOutputFields("vector", "color"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("vector: ", resultSet.GetColumn("vector").FieldData().GetVectors())
fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())

```

```rust
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("color like \"red%\"")
        .output_fields(["vector", "color"])
        .limit(3)
        .build()?,
)
.await?;
```

```javascript
import { MilvusClient, DataType } from "@zilliz/milvus2-sdk-node";

const address = "http://localhost:19530";
const token = "root:Milvus";
const client = new MilvusClient({address, token});

const res = await client.query({
    collection_name: "my_collection",
    filter: 'color like "red%"',
    output_fields: ["vector", "color"],
    limit: 3
})
```

```csharp
QueryResp res = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        OutputFields = { "vector", "color" },
        Limit = 3
    }
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "color like \"red%\"",
    "limit": 3,
    "outputFields": ["vector", "color"]
}'
#{"code":0,"cost":0,"data":[{"color":"red_7025","id":1,"vector":[0.19886813,0.060235605,0.6976963,0.26144746,0.8387295]},{"color":"red_4794","id":4,"vector":[0.44523495,-0.8757027,0.82207793,0.4640629,0.3033748]},{"color":"red_9392","id":6,"vector":[0.8371978,-0.015764369,-0.31062937,-0.56266695,-0.8984948]}]}
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("color like \"red%\"")
                   .WithLimit(3)
                   .AddOutputField("vector")
                   .AddOutputField("color");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

<a id="Sort-Query-Results"></a>

### Sort Query Results

By default, Query returns results in an unspecified order. Use the `order_by` parameter to sort results by one or more scalar fields. When using `order_by`, note that:

- `order_by` must be used together with `limit`.

- Supported field types: `INT8`, `INT16`, `INT32`, `INT64`, `FLOAT`, `DOUBLE`, and `VARCHAR`. Sorting by vector, `JSON`, or `ARRAY` fields is not supported.

- When sorting by a nullable field, NULL values are placed at the end for ascending order (NULLS LAST) and at the beginning for descending order (NULLS FIRST).

#### Basic Sort

Pass a list of `"field_name:direction"` strings to the `order_by` parameter, where `direction` is either `asc` (ascending) or `desc` (descending). Note that `asc` and `desc` are case-sensitive.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus"
)

# Sort results by id in ascending order
res = client.query(
    collection_name="my_collection",
    filter="color like \"red%\"",
    output_fields=["vector", "color"],
    limit=3,
    # highlight-next-line
    order_by=["id:asc"],
)
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("order_by_fields", "id:asc");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("color like \"red%\"")
        .outputFields(Arrays.asList("vector", "color"))
        .limit(3)
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
resultSet, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("color like \"red%\"").
    WithOutputFields("vector", "color").
    WithLimit(3).
    WithOrderByFields("id:asc"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())
```

```rust
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("color like \"red%\"")
        .output_fields(["vector", "color"])
        .limit(3)
        .order_by_fields([OrderByField::new().field_name("id").direction(AggDirection::Asc)])
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
  collection_name: "my_collection",
  filter: 'color like "red%"',
  output_fields: ["vector", "color"],
  limit: 3,
  // highlight-next-line
  order_by: ["id:asc"],
});

console.log(res.data);
```

```csharp
// Note: Query ORDER BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "color like \"red%\"",
    "limit": 3,
    "outputFields": ["vector", "color"],
    "orderByFields": ["id:asc"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Sort results by id in ascending order
auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("color like \"red%\"")
                   .WithLimit(3)
                   .WithOrderBy("id:asc")
                   .AddOutputField("vector")
                   .AddOutputField("color");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

#### Multi-field Sort

You can sort by multiple fields at once. Results are first ordered by the first field in the list. When two rows have the same value in that field, the second field determines their order, and so on.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
# Sort by rating descending, then by price ascending for ties
res = client.query(
    collection_name="my_collection",
    filter="",
    output_fields=["color", "rating", "price"],
    limit=10,
    # highlight-next-line
    order_by=["rating:desc", "price:asc"],
)
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("order_by_fields", "rating:desc,price:asc");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("")
        .outputFields(Arrays.asList("color", "rating", "price"))
        .limit(10)
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
resultSet, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("").
    WithOutputFields("color", "rating", "price").
    WithLimit(10).
    WithOrderByFields("rating:desc", "price:asc"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())
fmt.Println("rating: ", resultSet.GetColumn("rating").FieldData().GetScalars())
fmt.Println("price: ", resultSet.GetColumn("price").FieldData().GetScalars())
```

```rust
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("")
        .output_fields(["color", "rating", "price"])
        .limit(10)
        .order_by_fields([
            OrderByField::new().field_name("rating").direction(AggDirection::Desc),
            OrderByField::new().field_name("price").direction(AggDirection::Asc),
        ])
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
  collection_name: "my_collection",
  filter: "",
  output_fields: ["color", "rating", "price"],
  limit: 10,
  // highlight-next-line
  order_by: ["rating:desc", "price:asc"],
});

console.log(res.data);
```

```csharp
// Note: Query ORDER BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "",
    "limit": 10,
    "outputFields": ["color", "rating", "price"],
    "orderByFields": ["rating:desc", "price:asc"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Sort by rating descending, then by price ascending for ties
auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("")
                   .WithLimit(10)
                   .WithOrderBy("rating:desc")
                   .WithOrderBy("price:asc")
                   .AddOutputField("color")
                   .AddOutputField("rating")
                   .AddOutputField("price");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

#### Pagination with Sort

Use `order_by` together with `limit` and `offset` to paginate through sorted results. For example, to display a product list sorted by price across multiple pages, each page shows the next batch of items in the correct price order without duplicates or gaps.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
# Page 1
page1 = client.query(
    collection_name="my_collection",
    filter="color like \"red%\"",
    output_fields=["color", "price"],
    limit=5,
    offset=0,
    # highlight-next-line
    order_by=["price:asc"],
)

# Page 2
page2 = client.query(
    collection_name="my_collection",
    filter="color like \"red%\"",
    output_fields=["color", "price"],
    limit=5,
    offset=5,
    # highlight-next-line
    order_by=["price:asc"],
)
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("order_by_fields", "price:asc");

QueryReq page1Req = QueryReq.builder()
        .collectionName("my_collection")
        .filter("color like \"red%\"")
        .outputFields(Arrays.asList("color", "price"))
        .limit(5)
        .offset(0)
        .queryParams(queryParams)
        .build();

QueryResp page1 = client.query(page1Req);
for (QueryResp.QueryResult result : page1.getQueryResults()) {
    System.out.println(result.getEntity());
}

QueryReq page2Req = QueryReq.builder()
        .collectionName("my_collection")
        .filter("color like \"red%\"")
        .outputFields(Arrays.asList("color", "price"))
        .limit(5)
        .offset(5)
        .queryParams(queryParams)
        .build();

QueryResp page2 = client.query(page2Req);
for (QueryResp.QueryResult result : page2.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
page1, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("color like \"red%\"").
    WithOutputFields("color", "price").
    WithLimit(5).
    WithOffset(0).
    WithOrderByFields("price:asc"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

page2, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("color like \"red%\"").
    WithOutputFields("color", "price").
    WithLimit(5).
    WithOffset(5).
    WithOrderByFields("price:asc"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("page1: ", page1.GetColumn("color").FieldData().GetScalars())
fmt.Println("page2: ", page2.GetColumn("color").FieldData().GetScalars())
```

```rust
let page1 = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("color like \"red%\"")
        .output_fields(["color", "price"])
        .limit(5)
        .offset(0)
        .order_by_fields([OrderByField::new().field_name("price").direction(AggDirection::Asc)])
        .build()?,
)
.await?;

let page2 = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("color like \"red%\"")
        .output_fields(["color", "price"])
        .limit(5)
        .offset(5)
        .order_by_fields([OrderByField::new().field_name("price").direction(AggDirection::Asc)])
        .build()?,
)
.await?;
```

```javascript
const page1 = await client.query({
  collection_name: "my_collection",
  filter: 'color like "red%"',
  output_fields: ["color", "price"],
  limit: 5,
  offset: 0,
  // highlight-next-line
  order_by: ["price:asc"],
});

console.log(page1.data);

const page2 = await client.query({
  collection_name: "my_collection",
  filter: 'color like "red%"',
  output_fields: ["color", "price"],
  limit: 5,
  offset: 5,
  // highlight-next-line
  order_by: ["price:asc"],
});

console.log(page2.data);
```

```csharp
// Note: order_by is not supported in milvus-sdk-csharp as of v3.0.0.

// Page 1
QueryResp page1 = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        OutputFields = { "color", "price" },
        Limit = 5,
        Offset = 0
    }
});

// Page 2
QueryResp page2 = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        OutputFields = { "color", "price" },
        Limit = 5,
        Offset = 5
    }
});
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "color like \"red%\"",
    "limit": 5,
    "offset": 0,
    "outputFields": ["color", "price"],
    "orderByFields": ["price:asc"]
}'

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "color like \"red%\"",
    "limit": 5,
    "offset": 5,
    "outputFields": ["color", "price"],
    "orderByFields": ["price:asc"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Page 1
auto request1 = milvus::QueryRequest()
                    .WithCollectionName("my_collection")
                    .WithFilter("color like \"red%\"")
                    .WithLimit(5)
                    .WithOffset(0)
                    .WithOrderBy("price:asc")
                    .AddOutputField("color")
                    .AddOutputField("price");

milvus::QueryResponse response1;
status = client->Query(request1, response1);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Page 2
auto request2 = milvus::QueryRequest()
                    .WithCollectionName("my_collection")
                    .WithFilter("color like \"red%\"")
                    .WithLimit(5)
                    .WithOffset(5)
                    .WithOrderBy("price:asc")
                    .AddOutputField("color")
                    .AddOutputField("price");

milvus::QueryResponse response2;
status = client->Query(request2, response2);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

### Aggregate Query Results

You can group query results by one or more scalar fields and compute aggregations per group. The supported aggregation operators are `count`, `min`, `max`, `sum`, and `avg`.

When using `group_by_fields`, note that:

- Supported field types for `group_by_fields`: `INT8`, `INT16`, `INT32`, `INT64`, `VARCHAR`, and `TIMESTAMPTZ`. Grouping by `FLOAT`, `DOUBLE`, vector, `JSON`, or `ARRAY` fields returns an error.

- `sum` and `avg` are numeric only. You can apply them to numeric fields, including `FLOAT` and `DOUBLE`, but applying them to a `VARCHAR` field returns an error.

To enable aggregation, pass `group_by_fields` to `query()` and add aggregation expressions (`count(*)`, `count(<field>)`, `min(<field>)`, `max(<field>)`, `sum(<field>)`, `avg(<field>)`) to `output_fields`.

The following example groups entities by the `color` field and returns the number of entities in each color group:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
from pymilvus import MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus"
)

res = client.query(
    collection_name="my_collection",
    filter="",
    # highlight-start
    group_by_fields=["color"],
    output_fields=["color", "count(*)"],
    # highlight-end
)

# [{'color': 'red',    'count(*)': 10},
#  {'color': 'orange', 'count(*)': 10},
#  {'color': 'yellow', 'count(*)': 10},
#  {'color': 'green',  'count(*)': 10},
#  {'color': 'blue',   'count(*)': 10}]
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("group_by_fields", "color");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("")
        .outputFields(Arrays.asList("color", "count(*)"))
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
// The Go SDK does not expose query-level group-by aggregation. Grouping is
// available on the search path through WithGroupByField().
```

```rust
use std::collections::HashMap;
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("")
        .extra_params(HashMap::from([
            ("group_by_fields".to_string(), "color".to_string()),
        ]))
        .output_fields(["color", "count(*)"])
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
    collection_name: "my_collection",
    filter: "",
    output_fields: ["color", "count(*)"],
    group_by_fields: ["color"]
});

console.log(res.data);
```

```csharp
// Note: Query GROUP BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "",
    "outputFields": ["color", "count(*)"],
    "groupByFields": ["color"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("")
                   .WithGroupByFields({"color"})
                   .AddOutputField("color")
                   .AddOutputField("count(*)");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

You can request several aggregation expressions in a single call. The following example groups by `color` and returns the entity count, average price, and maximum rating for each group:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
res = client.query(
    collection_name="my_collection",
    filter="",
    # highlight-start
    group_by_fields=["color"],
    output_fields=["color", "count(*)", "avg(price)", "max(rating)"],
    # highlight-end
)

# [{'color': 'red',    'count(*)': 10, 'avg(price)': 65.22, 'max(rating)': 5},
#  {'color': 'orange', 'count(*)': 10, 'avg(price)': 48.67, 'max(rating)': 5},
#  {'color': 'yellow', 'count(*)': 10, 'avg(price)': 64.15, 'max(rating)': 3},
#  {'color': 'green',  'count(*)': 10, 'avg(price)': 58.28, 'max(rating)': 5},
#  {'color': 'blue',   'count(*)': 10, 'avg(price)': 50.20, 'max(rating)': 5}]
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("group_by_fields", "color");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("")
        .outputFields(Arrays.asList("color", "count(*)", "avg(price)", "max(rating)"))
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
// The Go SDK does not expose query-level group-by aggregation. Grouping is
// available on the search path through WithGroupByField().
```

```rust
use std::collections::HashMap;
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("")
        .extra_params(HashMap::from([
            ("group_by_fields".to_string(), "color".to_string()),
        ]))
        .output_fields(["color", "count(*)", "avg(price)", "max(rating)"])
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
    collection_name: "my_collection",
    filter: "",
    output_fields: ["color", "count(*)", "avg(price)", "max(rating)"],
    group_by_fields: ["color"]
});

console.log(res.data);
```

```csharp
// Note: Query GROUP BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "",
    "outputFields": ["color", "count(*)", "avg(price)", "max(rating)"],
    "groupByFields": ["color"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("")
                   .WithGroupByFields({"color"})
                   .AddOutputField("color")
                   .AddOutputField("count(*)")
                   .AddOutputField("avg(price)")
                   .AddOutputField("max(rating)");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

Pass more than one field to `group_by_fields` to compute composite groups. The following example groups by `(color, rating)` and computes the price range in each group:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
res = client.query(
    collection_name="my_collection",
    filter="",
    # highlight-start
    group_by_fields=["color", "rating"],
    output_fields=["color", "rating", "min(price)", "max(price)"],
    # highlight-end
)

# [{'color': 'red',    'rating': 5, 'min(price)': 34.51, 'max(price)': 70.90},
#  {'color': 'orange', 'rating': 2, 'min(price)': 12.39, 'max(price)': 81.99},
#  {'color': 'yellow', 'rating': 2, 'min(price)': 22.62, 'max(price)': 88.24},
#  {'color': 'green',  'rating': 1, 'min(price)': 18.35, 'max(price)': 59.53},
#  {'color': 'blue',   'rating': 4, 'min(price)': 21.23, 'max(price)': 82.45},
#  ...]
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("group_by_fields", "color,rating");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("")
        .outputFields(Arrays.asList("color", "rating", "min(price)", "max(price)"))
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
// The Go SDK does not expose query-level group-by aggregation. Grouping is
// available on the search path through WithGroupByField().
```

```rust
use std::collections::HashMap;
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("")
        .extra_params(HashMap::from([
            ("group_by_fields".to_string(), "color,rating".to_string()),
        ]))
        .output_fields(["color", "rating", "min(price)", "max(price)"])
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
    collection_name: "my_collection",
    filter: "",
    output_fields: ["color", "rating", "min(price)", "max(price)"],
    group_by_fields: ["color", "rating"]
});

console.log(res.data);
```

```csharp
// Note: Query GROUP BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "",
    "outputFields": ["color", "rating", "min(price)", "max(price)"],
    "groupByFields": ["color", "rating"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("")
                   .WithGroupByFields({"color", "rating"})
                   .AddOutputField("color")
                   .AddOutputField("rating")
                   .AddOutputField("min(price)")
                   .AddOutputField("max(price)");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

You can also combine `group_by_fields` with `limit` to cap how many groups come back. This is useful when a field has high cardinality and you only need a sample of groups:

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
res = client.query(
    collection_name="my_collection",
    filter="",
    group_by_fields=["color"],
    output_fields=["color", "avg(price)", "count(*)"],
    # highlight-next-line
    limit=5,
)

# [{'color': 'red',    'avg(price)': 65.22, 'count(*)': 10},
#  {'color': 'orange', 'avg(price)': 48.67, 'count(*)': 10},
#  {'color': 'yellow', 'avg(price)': 64.15, 'count(*)': 10},
#  {'color': 'green',  'avg(price)': 58.28, 'count(*)': 10},
#  {'color': 'blue',   'avg(price)': 50.20, 'count(*)': 10}]
```

```java
Map<String, Object> queryParams = new HashMap<>();
// highlight-next-line
queryParams.put("group_by_fields", "color");

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("")
        .outputFields(Arrays.asList("color", "avg(price)", "count(*)"))
        // highlight-next-line
        .limit(5)
        .queryParams(queryParams)
        .build();

QueryResp queryResp = client.query(queryReq);
for (QueryResp.QueryResult result : queryResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
// The Go SDK does not expose query-level group-by aggregation. Grouping is
// available on the search path through WithGroupByField().
```

```rust
use std::collections::HashMap;
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("")
        .extra_params(HashMap::from([
            ("group_by_fields".to_string(), "color".to_string()),
        ]))
        .output_fields(["color", "avg(price)", "count(*)"])
        .limit(5)
        .build()?,
)
.await?;
```

```javascript
const res = await client.query({
    collection_name: "my_collection",
    filter: "",
    limit: 5,
    output_fields: ["color", "avg(price)", "count(*)"],
    group_by_fields: ["color"]
});

console.log(res.data);
```

```csharp
// Note: Query GROUP BY is not supported in milvus-sdk-csharp as of v3.0.0.
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "",
    "limit": 5,
    "outputFields": ["color", "avg(price)", "count(*)"],
    "groupByFields": ["color"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("")
                   .WithGroupByFields({"color"})
                   .AddOutputField("color")
                   .AddOutputField("avg(price)")
                   .AddOutputField("count(*)")
                   .WithLimit(5);

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

### Base64-encoded float vectors in REST responses

Available in Milvus v3.0.7 and later.

By default, RESTful API responses return `FLOAT_VECTOR` fields as numeric arrays. You can opt in to Base64 encoding by sending the `Accept-Type-Float-Vector-Encoding: base64` header on any request to the following endpoints: `/v2/vectordb/entities/get`, `/v2/vectordb/entities/query`, `/v2/vectordb/entities/search`, `/v2/vectordb/entities/advanced_search`, and `/v2/vectordb/entities/hybrid_search`.

The header accepts a single value:

- `array` (default): float vectors are returned as numeric arrays, one number per dimension.
- `base64`: each `FLOAT_VECTOR` value is returned as a standard Base64 string of the raw vector bytes, encoded as little-endian 32-bit IEEE-754 floats (four bytes per dimension, in dimension order). This also applies to `FLOAT_VECTOR` fields nested inside [Struct Array](array-of-structs.md) fields. Other vector types (`FLOAT16_VECTOR`, `BF16_VECTOR`, `BINARY_VECTOR`, and sparse vectors) are unaffected and keep their existing response formats.

If you omit the header or leave it empty, Milvus returns numeric arrays. Milvus rejects unsupported values and repeated headers, even when the values are identical.

The following example requests Base64-encoded float vectors in a query:

<div class="multipleCode">
    <a href="#bash">cURL</a>
</div>

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Accept-Type-Float-Vector-Encoding: base64" \
-d '{
    "collectionName": "my_collection",
    "filter": "color == \"red_7025\"",
    "outputFields": ["id", "vector"]
}'

# {"code":0,"cost":0,"data":[{"id":1,"vector":"FqRLPpy5dj06nDI/cdyFPvq2Vj8="}]}
```

Decode the Base64 string as little-endian float32 bytes on the client side. For example, in Python:

```python
import base64
import struct

b64 = "FqRLPpy5dj06nDI/cdyFPvq2Vj8="  # In your application, use row["vector"].
raw = base64.b64decode(b64)
vector = struct.unpack(f"<{len(raw) // 4}f", raw)
# (0.19886813, 0.060235605, 0.6976963, 0.26144746, 0.8387295)
```

<div class="alert note">

If you use NumPy, `numpy.frombuffer(raw, dtype="<f4")` decodes the same bytes.

</div>

## Use QueryIterator

When you need to find entities by custom filtering conditions through paginated queries, create a **QueryIterator** and use its **next()** method to iterate over all entities to find those meeting the filtering conditions. The following code examples assume that there are three fields named `id`, `vector`, and `color` and return all entities that hold a `color` value starting with `red`.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
iterator = client.query_iterator(
    "my_collection",
    batch_size=10,
    filter="color like \"red%\"",
    output_fields=["color"]
)

results = []

while True:
    result = iterator.next()
    if not result:
        iterator.close()
        break

    print(result)
    results += result
```

```java
import io.milvus.orm.iterator.QueryIterator;
import io.milvus.response.QueryResultsWrapper;
import io.milvus.v2.common.ConsistencyLevel;
import io.milvus.v2.service.vector.request.QueryIteratorReq;

QueryIteratorReq req = QueryIteratorReq.builder()
        .collectionName("my_collection")
        .expr("color like \"red%\"")
        .batchSize(10L)
        .outputFields(Collections.singletonList("color"))
        .build();
QueryIterator queryIterator = client.queryIterator(req);

while (true) {
    List<QueryResultsWrapper.RowRecord> res = queryIterator.next();
    if (res.isEmpty()) {
        queryIterator.close();
        break;
    }

    for (QueryResultsWrapper.RowRecord record : res) {
        System.out.println(record);
    }
}

// Output
// [color:red_7025, id:1]
// [color:red_4794, id:4]
// [color:red_9392, id:6]
```

```go
iterator, err := client.QueryIterator(ctx, milvusclient.NewQueryIteratorOption("my_collection").
    WithFilter("color like \"red%\"").
    WithBatchSize(10).
    WithOutputFields("color"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

for {
    resultSet, err := iterator.Next(ctx)
    // io.EOF marks the end of the iterator
    if err != nil {
        break
    }
    fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())
}
```

```rust
let mut iterator = client.query_iterator(
    QueryIteratorRequest::builder()
        .query(
            QueryRequest::builder()
                .collection_name("my_collection")
                .filter("color like \"red%\"")
                .output_fields(["color"])
                .build()?,
        )
        .batch_size(10)
        .build()?,
)
.await?;

while let Some(result) = iterator.next().await? {
    println!("{:?}", result);
}
```

```javascript
const iterator = await client.queryIterator({
  collection_name: 'my_collection',
  batchSize: 10,
  expr: 'color like "red%"',
  output_fields: ['color'],
});

const results = [];
for await (const value of iterator) {
  results.push(...value);
}
```

```csharp
await foreach (IReadOnlyList<FieldData> batch in client.QueryIteratorAsync(new QueryIteratorReq
{
    CollectionName = "my_collection",
    BatchSize = 10,
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        OutputFields = { "color" }
    }
}))
{
    Console.WriteLine(batch);
}
```

```bash
# The RESTful API does not expose QueryIterator. Paginate with repeated query
# calls that increase offset, or use the Python, Java, Go, or Node.js SDK.
```

```cpp
// C++ QueryIterator is not supported in the current SDK.
```

## Queries in Partitions

You can also perform queries within one or multiple partitions by including the partition names in the Get, Query, or QueryIterator request. The following code examples assume that there is a partition named **PartitionA** in the collection.

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
res = client.get(
    collection_name="my_collection",
    # highlight-next-line
    partition_names=["partitionA"],
    ids=[10, 11, 12],
    output_fields=["vector", "color"]
)

res = client.query(
    collection_name="my_collection",
    # highlight-next-line
    partition_names=["partitionA"],
    filter="color like \"red%\"",
    output_fields=["vector", "color"],
    limit=3
)

# Use QueryIterator
iterator = client.query_iterator(
    "my_collection",
    partition_names=["partitionA"],
    batch_size=10,
    filter="color like \"red%\"",
    output_fields=["color"]
)

results = []
while True:
    result = iterator.next()
    if not result:
        iterator.close()
        break

    print(result)
    results += result

```

```java
GetReq getReq = GetReq.builder()
        .collectionName("my_collection")
        .partitionName("partitionA")
        .ids(Arrays.asList(10, 11, 12))
        .outputFields(Collections.singletonList("color"))
        .build();

GetResp getResp = client.get(getReq);

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .partitionNames(Collections.singletonList("partitionA"))
        .filter("color like \"red%\"")
        .outputFields(Collections.singletonList("color"))
        .limit(3)
        .build();

QueryResp queryResp = client.query(queryReq);

QueryIteratorReq req = QueryIteratorReq.builder()
        .collectionName("my_collection")
        .partitionNames(Collections.singletonList("partitionA"))
        .expr("color like \"red%\"")
        .batchSize(50L)
        .outputFields(Collections.singletonList("color"))
        .consistencyLevel(ConsistencyLevel.BOUNDED)
        .build();
QueryIterator queryIterator = client.queryIterator(req);
```

```go
resultSet, err := client.Get(ctx, milvusclient.NewQueryOption("my_collection").
    WithPartitions("partitionA").
    WithIDs(column.NewColumnInt64("id", []int64{10, 11, 12})).
    WithOutputFields("vector", "color"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("vector: ", resultSet.GetColumn("vector").FieldData().GetVectors())
fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())

resultSet, err = client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithPartitions("partitionA").
    WithFilter("color like \"red%\"").
    WithOutputFields("vector", "color"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("vector: ", resultSet.GetColumn("vector").FieldData().GetVectors())
fmt.Println("color: ", resultSet.GetColumn("color").FieldData().GetScalars())
```

```rust
let res = client.get(
    GetRequest::builder()
        .collection_name("my_collection")
        .partition_names(["partitionA"])
        .ids(Ids::Int64(vec![10, 11, 12]))
        .output_fields(["vector", "color"])
        .build()?,
)
.await?;

let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .partition_names(["partitionA"])
        .filter("color like \"red%\"")
        .output_fields(["vector", "color"])
        .limit(3)
        .build()?,
)
.await?;

let mut iterator = client.query_iterator(
    QueryIteratorRequest::builder()
        .query(
            QueryRequest::builder()
                .collection_name("my_collection")
                .partition_names(["partitionA"])
                .filter("color like \"red%\"")
                .output_fields(["color"])
                .build()?,
        )
        .batch_size(10)
        .build()?,
)
.await?;

while let Some(result) = iterator.next().await? {
    println!("{:?}", result);
}
```

```javascript
// Use get
var res = await client.get({
    collection_name: "my_collection",
    // highlight-next-line
    partition_names: ["partitionA"],
    ids: [10, 11, 12],
    output_fields: ["vector", "color"]
})

// Use query
res = await client.query({
    collection_name: "my_collection",
    // highlight-next-line
    partition_names: ["partitionA"],
    filter: 'color like "red%"',
    output_fields: ["vector", "color"],
    limit: 3
})

// Use queryiterator
const iterator = await client.queryIterator({
  collection_name: 'my_collection',
  partition_names: ['partitionA'],
  batchSize: 10,
  expr: 'color like "red%"',
  output_fields: ['vector', 'color'],
});

const results = [];
let page = 0;
for await (const value of iterator) {
  results.push(...value);
  page += 1;
}
```

```csharp
GetResp getResp = await client.GetAsync(new GetReq
{
    CollectionName = "my_collection",
    Partitions = ["partitionA"],
    Ids = [10, 11, 12],
    OutputFields = ["vector", "color"]
});

QueryResp queryResp = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        PartitionNames = { "partitionA" },
        OutputFields = { "vector", "color" },
        Limit = 3
    }
});

// Use QueryIterator
await foreach (IReadOnlyList<FieldData> batch in client.QueryIteratorAsync(new QueryIteratorReq
{
    CollectionName = "my_collection",
    BatchSize = 10,
    Expression = "color like \"red%\"",
    Parameters = new QueryParameters
    {
        PartitionNames = { "partitionA" },
        OutputFields = { "color" }
    }
}))
{
    Console.WriteLine(batch);
}
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

# Use get
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/get" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "partitionNames": ["partitionA"],
    "id": [10, 11, 12],
    "outputFields": ["vector", "color"]
}'

# Use query
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/get" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "partitionNames": ["partitionA"],
    "filter": "color like \"red%\"",
    "limit": 3,
    "outputFields": ["vector", "color"],
    "id": [0, 1, 2]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Get entities from a partition
auto getRequest = milvus::GetRequest()
                      .WithCollectionName("my_collection")
                      .WithPartitionNames({"partitionA"})
                      .WithIDs({10, 11, 12})
                      .AddOutputField("vector")
                      .AddOutputField("color");

milvus::GetResponse getResponse;
status = client->Get(getRequest, getResponse);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Query a partition
auto queryRequest = milvus::QueryRequest()
                        .WithCollectionName("my_collection")
                        .WithPartitionNames({"partitionA"})
                        .WithFilter("color like \"red%\"")
                        .WithLimit(3)
                        .AddOutputField("vector")
                        .AddOutputField("color");

milvus::QueryResponse queryResponse;
status = client->Query(queryRequest, queryResponse);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

## Random Sampling with Query

To extract a representative subset of data from your collection for data exploration or development testing, use the `RANDOM_SAMPLE(sampling_factor)` expression, where the `sampling_factor` is a float between 0 and 1 representing the percentage of data to sample.

<div class="alert note">

For detailed usage, advanced examples, and best practices, refer to [Random Sampling](random-sampling.md).

</div>

<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
# Sample 1% of the entire collection
res = client.query(
    collection_name="my_collection",
    # highlight-next-line
    filter="RANDOM_SAMPLE(0.01)",
    output_fields=["vector", "color"]
)

print(f"Sampled {len(res)} entities from collection")

# Combine with other filters - first filter, then sample
res = client.query(
    collection_name="my_collection",
    # highlight-next-line
    filter="color like \"red%\" AND RANDOM_SAMPLE(0.005)",
    output_fields=["vector", "color"],
    limit=10
)

print(f"Found {len(res)} red items in sample")
```

```java
import io.milvus.v2.service.vector.request.QueryReq;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.Arrays;

QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("RANDOM_SAMPLE(0.01)")
        .outputFields(Arrays.asList("vector", "color"))
        .build();

QueryResp getResp = client.query(queryReq);
for (QueryResp.QueryResult result : getResp.getQueryResults()) {
    System.out.println(result.getEntity());
}

queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("color like \"red%\" AND RANDOM_SAMPLE(0.005)")
        .outputFields(Arrays.asList("vector", "color"))
        .limit(10)
        .build();

getResp = client.query(queryReq);
for (QueryResp.QueryResult result : getResp.getQueryResults()) {
    System.out.println(result.getEntity());
}
```

```go
import (
    "context"
    "fmt"

    "github.com/milvus-io/milvus/client/v3/column"
    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

resultSet, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("RANDOM_SAMPLE(0.01)").
    WithOutputFields("vector", "color"))
if err != nil {
    return err
}

resultSet, err = client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("color like \"red%\" AND RANDOM_SAMPLE(0.005)").
    WithLimit(10).
    WithOutputFields("vector", "color"))
if err != nil {
    return err
}
```

```rust
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("RANDOM_SAMPLE(0.01)")
        .output_fields(["vector", "color"])
        .build()?,
)
.await?;

let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("color like \"red%\" AND RANDOM_SAMPLE(0.005)")
        .output_fields(["vector", "color"])
        .limit(10)
        .build()?,
)
.await?;
```

```javascript
// Sample 1% of the entire collection
let res = await client.query({
    collection_name: "my_collection",
    filter: "RANDOM_SAMPLE(0.01)",
    output_fields: ["vector", "color"]
});

console.log(`Sampled ${res.data.length} entities from collection`);

// Combine with other filters - first filter, then sample
res = await client.query({
    collection_name: "my_collection",
    filter: 'color like "red%" AND RANDOM_SAMPLE(0.005)',
    output_fields: ["vector", "color"],
    limit: 10
});

console.log(`Found ${res.data.length} red items in sample`);
```

```csharp
// Sample 1% of the entire collection
QueryResp res = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "RANDOM_SAMPLE(0.01)",
    Parameters = new QueryParameters
    {
        OutputFields = { "vector", "color" }
    }
});
Console.WriteLine($"Sampled {res.RowCount} entities from collection");

// Combine with other filters - first filter, then sample
QueryResp res2 = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "color like \"red%\" AND RANDOM_SAMPLE(0.005)",
    Parameters = new QueryParameters
    {
        OutputFields = { "vector", "color" },
        Limit = 10
    }
});
Console.WriteLine($"Found {res2.RowCount} red items in sample");
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "RANDOM_SAMPLE(0.01)",
    "outputFields": ["vector", "color"]
}'

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "color like \"red%\" AND RANDOM_SAMPLE(0.005)",
    "limit": 10,
    "outputFields": ["vector", "color"]
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Sample 1% of the entire collection
auto request1 = milvus::QueryRequest()
                    .WithCollectionName("my_collection")
                    .WithFilter("RANDOM_SAMPLE(0.01)")
                    .AddOutputField("vector")
                    .AddOutputField("color");

milvus::QueryResponse response1;
status = client->Query(request1, response1);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Combine with other filters - first filter, then sample
auto request2 = milvus::QueryRequest()
                    .WithCollectionName("my_collection")
                    .WithFilter("color like \"red%\" AND RANDOM_SAMPLE(0.005)")
                    .WithLimit(10)
                    .AddOutputField("vector")
                    .AddOutputField("color");

milvus::QueryResponse response2;
status = client->Query(request2, response2);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

## Temporarily Set a Timezone for a Query

If your collection has a `TIMESTAMPTZ` field, you can temporarily override the database or collection default timezone for a single operation by setting the `timezone` parameter in the query call. This controls how `TIMESTAMPTZ` values are displayed and compared during the operation.

The value of `timezone` must be a valid [IANA time zone identifier](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) (for example, **Asia/Shanghai**, **America/Chicago**, or **UTC**). For details on how to use a `TIMESTAMPTZ` field, refer to [TIMESTAMPTZ Field](timestamptz-field.md).

The example below shows how to temporarily set a timezone for a query operation:


<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#bash">cURL</a>
    <a href="#cpp">C++</a>
</div>

```python
# Query data and display the tsz field converted to "America/Havana"
results = client.query(
    "my_collection",
    filter="id <= 10",
    output_fields=["id", "tsz", "vec"],
    limit=2,
    # highlight-next-line
    timezone="America/Havana",
)
```

```java
import io.milvus.v2.service.vector.request.QueryReq;
import io.milvus.v2.service.vector.response.QueryResp;
import java.util.Arrays;
import java.util.List;

// Query data and display the tsz field converted to "America/Havana"
QueryReq queryReq = QueryReq.builder()
        .collectionName("my_collection")
        .filter("id <= 10")
        .outputFields(Arrays.asList("id", "tsz", "vec"))
        .limit(2)
        .timezone("America/Havana")
        .build();

QueryResp queryResp = client.query(queryReq);

List<QueryResp.QueryResult> results = queryResp.getQueryResults();
for (QueryResp.QueryResult result : results) {
    System.out.println(result.getEntity());
}
```

```javascript
// The Node.js SDK does not expose the `timezone` query parameter. Query results
// for TIMESTAMPTZ fields use the database or collection default timezone.
const res = await client.query({
    collection_name: "my_collection",
    filter: 'id <= 10',
    output_fields: ["id", "tsz", "vec"],
    limit: 2
});
```

```csharp
// Query data and display the tsz field converted to "America/Havana"
QueryResp results = await client.QueryAsync(new QueryReq
{
    CollectionName = "my_collection",
    Expression = "id <= 10",
    Parameters = new QueryParameters
    {
        OutputFields = { "id", "tsz", "vec" },
        Limit = 2,
        Timezone = "America/Havana"
    }
});
```

```go
// The Go SDK does not expose the `timezone` query parameter. Query results for
// TIMESTAMPTZ fields use the database or collection default timezone.
resultSet, err := client.Query(ctx, milvusclient.NewQueryOption("my_collection").
    WithFilter("id <= 10").
    WithLimit(2).
    WithOutputFields("id", "tsz", "vec"))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}

fmt.Println("id: ", resultSet.GetColumn("id").FieldData().GetScalars())
fmt.Println("tsz: ", resultSet.GetColumn("tsz").FieldData().GetScalars())
fmt.Println("vec: ", resultSet.GetColumn("vec").FieldData().GetVectors())
```

```rust
let res = client.query(
    QueryRequest::builder()
        .collection_name("my_collection")
        .filter("id <= 10")
        .output_fields(["id", "tsz", "vec"])
        .limit(2)
        .timezone("America/Havana")
        .build()?,
)
.await?;
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

# Query data and display the tsz field converted to "America/Havana"
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/query" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
--header "Request-Timeout: 10" \
-d '{
    "collectionName": "my_collection",
    "filter": "id <= 10",
    "limit": 2,
    "outputFields": ["id", "tsz", "vec"],
    "timezone": "America/Havana"
}'
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>

auto client = milvus::MilvusClientV2::Create();

milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

// Query data and display the tsz field converted to "America/Havana"
auto request = milvus::QueryRequest()
                   .WithCollectionName("my_collection")
                   .WithFilter("id <= 10")
                   .WithLimit(2)
                   .WithTimeZone("America/Havana")
                   .AddOutputField("id")
                   .AddOutputField("tsz")
                   .AddOutputField("vec");

milvus::QueryResponse response;
status = client->Query(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

