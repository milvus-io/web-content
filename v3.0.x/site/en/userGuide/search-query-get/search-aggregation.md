---
id: search-aggregation.md
title: "Search Aggregation"
summary: "Group vector search results into buckets, compute per-bucket metrics, order buckets, and return representative hits."
beta: Milvus 3.0.x
---

# Search Aggregation

When a shopper searches for "black running shoes for daily training," approximate nearest neighbor (ANN) search ranks products by vector similarity and returns a flat Top-K list. The results can be relevant but repetitive: in the example below, four of the first six results are Brand A products, while Brand B and Brand C appear once each.

A flat list cannot directly provide a bucket-oriented summary. An application may need to compare brands by retained candidate count or average price, inspect a small number of representative products from each brand, or organize the results into multiple bucket levels.

Search Aggregation organizes retained ANN candidates into buckets based on selected scalar fields. In this example, each brand becomes a separate bucket. Milvus can calculate statistics for each bucket, order the buckets, and attach representative products. The application consumes this bucket-first response through `result.agg_buckets`.

![A flat running-shoe search result becomes a set of comparable brand buckets](../../../../assets/search-aggregation-overview.png)

Search Aggregation does not run an exact full-collection aggregation. Bucket existence, counts, metrics, ordering, and representative hits depend on the candidates retained by the ANN and grouping stages.

## How it works

![ANN candidates grouped by bucket keys and returned with counts, metrics, and representative hits](../../../../assets/search-aggregation-bucketing.png)

1. **Retrieve candidates.** Milvus runs ANN search to find entities closest to the query vector. The grouping stage then retains a bounded number of candidates for each full composite key. This per-key candidate budget is the largest `TopHits.size` anywhere in the aggregation tree, or `1` when no level configures `top_hits`.

2. **Build buckets.** `SearchAggregation.fields` defines the bucket key. Each unique combination of field values creates a separate key. In the figure, `fields=["brand"]` creates `(Brand A)`, `(Brand B)`, and `(Brand C)` bucket keys. Retained candidates with the same key belong to the same bucket and contribute to its `count`. `SearchAggregation.size` limits how many buckets Milvus returns.

3. **Calculate and return results.** Each returned bucket contains its key and retained-candidate count. Milvus can also calculate configured metrics, order the buckets, return representative entities, and build child buckets. Each `AggregationBucket` in `result.agg_buckets` exposes `key`, `count`, `metrics`, `hits`, and `sub_groups`. When Search Aggregation is enabled, the ordinary search-hit list is empty.

In the diagram, `TopHits.size=4` supplies a per-key candidate budget of four, so the four retained Brand A candidates produce `count: 4`. The completed Brand A card shows only two of the four returned representative hits to keep the figure compact.

With `sub_aggregation`, Milvus repeats steps 2 and 3 inside each parent bucket. Changes in ANN recall or the per-key candidate budget can change bucket counts, metrics, ordering, hits, and nested results.

## Limits

Before using Search Aggregation, note the following limits:

- **Nested aggregations:** A request can contain one root `SearchAggregation` and up to three nested `sub_aggregation` levels, for a maximum of four levels in total. Across all levels, at most 10 fields can be used to create bucket keys.

- **Fields used to create bucket keys:** `SearchAggregation.fields` supports Boolean, integer, `VARCHAR`, and `TIMESTAMPTZ` fields. It does not support `FLOAT`, `DOUBLE`, `ARRAY`, `JSON`, `GEOMETRY`, `TEXT`, vector, or dynamic fields.

- **Metric fields:** `count` accepts `"*"` or any non-`JSON`, non-dynamic field and skips `NULL` values when a field is specified. `sum` and `avg` accept integer and floating-point fields. `min` and `max` additionally accept string and `TIMESTAMPTZ` fields.

- **Top Hits sorting fields:** `TopHits.sort` accepts comparable Boolean, integer, floating-point, string, and `TIMESTAMPTZ` fields, plus `_score`. It does not support `ARRAY`, `JSON`, `GEOMETRY`, vector, or dynamic fields.

- **Candidate budget:** The largest `TopHits.size` anywhere in the aggregation tree is also the number of candidates retained per full composite key. If no level configures `top_hits`, Milvus retains one candidate per key. Bucket `count` and metrics are calculated from these retained candidates, so changing `TopHits.size` can change them.

- **Nullable bucket fields:** A `NULL` value forms its own bucket key. To exclude the null bucket, add a filter such as `brand is not null` to the search request.

- **Repeated fields:** The same field cannot appear in more than one `SearchAggregation.fields` list. For example, if the root aggregation uses `fields=["category"]`, a nested `sub_aggregation` cannot also use `fields=["category"]`.

- **Unsupported combinations:** Search Aggregation cannot be combined with a non-zero `offset`, Search Iterators, Hybrid Search, a Highlighter, or Grouping Search. A top-level `offset` value of `0` is equivalent to omitting the parameter. In REST v2 search requests, `searchAggregation` and `ids` cannot be specified together.

- **Returned entries:** By default, Milvus rejects a Search Aggregation request when the request's calculated maximum number of result entries exceeds 10,000. This threshold is controlled by `proxy.maxSearchAggregationResultEntries`. Set the configuration value to `0` or a negative number to disable this check.

  Milvus calculates this maximum as:

  `number of query vectors × product of the effective search_size at every aggregation level × largest TopHits.size at any level`

  For this server-side calculation, the effective `search_size` at a level is the explicitly configured `search_size`, or that level's `size` when `search_size` is omitted. The PyMilvus API used in this guide does not currently expose `search_size`, so PyMilvus requests use each level's `size` for this calculation. Use `1` for the last factor when no level configures `TopHits`. For example, one query vector, 10 root buckets, five child buckets per root bucket, and two hits per child bucket produce a calculated maximum of:

  `1 × 10 × 5 × 2 = 100`

## Use Search Aggregation

Choose an example based on what you want to accomplish:

| Go to | Description | Key settings |
|---|---|---|
| [Compare and sort buckets](#Compare-and-sort-buckets) | Calculate per-bucket statistics to compare buckets, then sort the returned buckets by metrics, counts, or keys. | `fields`, `size`, `metrics`, `order` |
| [Show representative results from each bucket](#Show-representative-results-from-each-bucket) | Return a limited number of entities from each bucket and sort those entities independently by scalar fields or vector score. | `top_hits`, `TopHits.size`, `TopHits.sort` |
| [Group results at multiple levels](#Group-results-at-multiple-levels) | Organize results into parent and child bucket levels to analyze multiple dimensions in sequence. | `sub_aggregation` |

The examples below use a product collection with brand, category, color, price, and rating fields. All brand names, product names, prices, ratings, and search results are synthetic example data. Expand the following section to create the collection and define the shared search variables.

<details>

<summary>Set up the example collection</summary>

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
from pymilvus import DataType, MilvusClient, SearchAggregation, TopHits

client = MilvusClient(
    uri="YOUR_CLUSTER_OR_PROJECT_ENDPOINT",
    token="YOUR_AUTHORIZED_TOKEN",
)

collection_name = "product_search_aggregation"

if client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(auto_id=False, enable_dynamic_field=False)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("embedding", DataType.FLOAT_VECTOR, dim=5)
schema.add_field("name", DataType.VARCHAR, max_length=200)
schema.add_field("brand", DataType.VARCHAR, max_length=100)
schema.add_field("category", DataType.VARCHAR, max_length=100)
schema.add_field("color", DataType.VARCHAR, max_length=50)
schema.add_field("price", DataType.DOUBLE)
schema.add_field("rating", DataType.DOUBLE)
schema.add_field("in_stock", DataType.BOOL)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name="embedding",
    index_type="AUTOINDEX",
    metric_type="COSINE",
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    # Make preceding writes visible to searches from this client.
    consistency_level="Session",
)

client.insert(
    collection_name=collection_name,
    data=[
        {
            "id": 1,
            "embedding": [0.12, 0.42, 0.18, 0.66, 0.31],
            "name": "Runner A1",
            "brand": "Brand A",
            "category": "running_shoes",
            "color": "black",
            "price": 129.99,
            "rating": 4.7,
            "in_stock": True,
        },
        {
            "id": 2,
            "embedding": [0.10, 0.39, 0.20, 0.61, 0.29],
            "name": "Trail A2",
            "brand": "Brand A",
            "category": "running_shoes",
            "color": "blue",
            "price": 139.99,
            "rating": 4.6,
            "in_stock": True,
        },
        {
            "id": 3,
            "embedding": [0.14, 0.44, 0.19, 0.68, 0.33],
            "name": "Runner B1",
            "brand": "Brand B",
            "category": "running_shoes",
            "color": "white",
            "price": 159.99,
            "rating": 4.8,
            "in_stock": True,
        },
        {
            "id": 4,
            "embedding": [0.16, 0.41, 0.22, 0.62, 0.30],
            "name": "Runner C1",
            "brand": "Brand C",
            "category": "running_shoes",
            "color": "red",
            "price": 119.99,
            "rating": 4.4,
            "in_stock": False,
        },
        {
            "id": 5,
            "embedding": [0.48, 0.20, 0.59, 0.15, 0.71],
            "name": "Jacket A1",
            "brand": "Brand A",
            "category": "jackets",
            "color": "black",
            "price": 99.99,
            "rating": 4.5,
            "in_stock": True,
        },
        {
            "id": 6,
            "embedding": [0.45, 0.18, 0.55, 0.17, 0.69],
            "name": "Jacket B1",
            "brand": "Brand B",
            "category": "jackets",
            "color": "blue",
            "price": 89.99,
            "rating": 4.3,
            "in_stock": True,
        },
        {
            "id": 7,
            "embedding": [0.09, 0.38, 0.17, 0.60, 0.27],
            "name": "Runner A3",
            "brand": "Brand A",
            "category": "running_shoes",
            "color": "black",
            "price": 159.99,
            "rating": 4.8,
            "in_stock": True,
        },
        {
            "id": 8,
            "embedding": [0.13, 0.43, 0.21, 0.65, 0.32],
            "name": "Runner A4",
            "brand": "Brand A",
            "category": "running_shoes",
            "color": "black",
            "price": 149.99,
            "rating": 4.9,
            "in_stock": True,
        },
    ],
)

client.load_collection(collection_name)

query_vector = [0.11, 0.40, 0.19, 0.64, 0.30]
search_params = {
    "metric_type": "COSINE",
    "params": {},
}
```

```java
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.DataType;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.collection.request.AddFieldReq;
import io.milvus.v2.service.collection.request.CreateCollectionReq;
import io.milvus.v2.service.collection.request.DropCollectionReq;
import io.milvus.v2.service.collection.request.HasCollectionReq;
import io.milvus.v2.service.collection.request.LoadCollectionReq;
import io.milvus.v2.service.vector.request.InsertReq;
import io.milvus.v2.service.vector.request.SearchReq;
import io.milvus.v2.service.vector.request.aggregation.AggDirection;
import io.milvus.v2.service.vector.request.aggregation.MetricOps;
import io.milvus.v2.service.vector.request.aggregation.MetricSpec;
import io.milvus.v2.service.vector.request.aggregation.OrderSpec;
import io.milvus.v2.service.vector.request.aggregation.SearchAggregation;
import io.milvus.v2.service.vector.request.aggregation.SortSpec;
import io.milvus.v2.service.vector.request.aggregation.TopHitsSpec;
import io.milvus.v2.service.vector.request.data.FloatVec;
import io.milvus.v2.service.vector.response.SearchResp;
import io.milvus.v2.service.vector.response.aggregation.AggregationBucket;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

MilvusClientV2 client = new MilvusClientV2(ConnectConfig.builder()
        .uri("http://localhost:19530").token("root:Milvus").build());
String collectionName = "product_search_aggregation";

if (client.hasCollection(HasCollectionReq.builder().collectionName(collectionName).build())) {
    client.dropCollection(DropCollectionReq.builder().collectionName(collectionName).build());
}

CreateCollectionReq.CollectionSchema schema = CreateCollectionReq.CollectionSchema.builder().build();
schema.addField(AddFieldReq.builder().fieldName("id").dataType(DataType.Int64).isPrimaryKey(true).autoID(false).build());
schema.addField(AddFieldReq.builder().fieldName("embedding").dataType(DataType.FloatVector).dimension(5).build());
schema.addField(AddFieldReq.builder().fieldName("name").dataType(DataType.VarChar).maxLength(200).build());
schema.addField(AddFieldReq.builder().fieldName("brand").dataType(DataType.VarChar).maxLength(100).build());
schema.addField(AddFieldReq.builder().fieldName("category").dataType(DataType.VarChar).maxLength(100).build());
schema.addField(AddFieldReq.builder().fieldName("color").dataType(DataType.VarChar).maxLength(50).build());
schema.addField(AddFieldReq.builder().fieldName("price").dataType(DataType.Double).build());
schema.addField(AddFieldReq.builder().fieldName("rating").dataType(DataType.Double).build());
schema.addField(AddFieldReq.builder().fieldName("in_stock").dataType(DataType.Bool).build());

client.createCollection(CreateCollectionReq.builder().collectionName(collectionName).collectionSchema(schema)
        .indexParams(Collections.singletonList(IndexParam.builder().fieldName("embedding")
                .indexType(IndexParam.IndexType.AUTOINDEX).metricType(IndexParam.MetricType.COSINE).build()))
        .build());

Gson gson = new Gson();
List<JsonObject> data = new ArrayList<>();

JsonObject row1 = new JsonObject();
row1.addProperty("id", 1L);
row1.add("embedding", gson.toJsonTree(new float[]{0.12f, 0.42f, 0.18f, 0.66f, 0.31f}));
row1.addProperty("name", "Runner A1");
row1.addProperty("brand", "Brand A");
row1.addProperty("category", "running_shoes");
row1.addProperty("color", "black");
row1.addProperty("price", 129.99);
row1.addProperty("rating", 4.7);
row1.addProperty("in_stock", true);
data.add(row1);

JsonObject row2 = new JsonObject();
row2.addProperty("id", 2L);
row2.add("embedding", gson.toJsonTree(new float[]{0.10f, 0.39f, 0.20f, 0.61f, 0.29f}));
row2.addProperty("name", "Trail A2");
row2.addProperty("brand", "Brand A");
row2.addProperty("category", "running_shoes");
row2.addProperty("color", "blue");
row2.addProperty("price", 139.99);
row2.addProperty("rating", 4.6);
row2.addProperty("in_stock", true);
data.add(row2);

JsonObject row3 = new JsonObject();
row3.addProperty("id", 3L);
row3.add("embedding", gson.toJsonTree(new float[]{0.14f, 0.44f, 0.19f, 0.68f, 0.33f}));
row3.addProperty("name", "Runner B1");
row3.addProperty("brand", "Brand B");
row3.addProperty("category", "running_shoes");
row3.addProperty("color", "white");
row3.addProperty("price", 159.99);
row3.addProperty("rating", 4.8);
row3.addProperty("in_stock", true);
data.add(row3);

JsonObject row4 = new JsonObject();
row4.addProperty("id", 4L);
row4.add("embedding", gson.toJsonTree(new float[]{0.16f, 0.41f, 0.22f, 0.62f, 0.30f}));
row4.addProperty("name", "Runner C1");
row4.addProperty("brand", "Brand C");
row4.addProperty("category", "running_shoes");
row4.addProperty("color", "red");
row4.addProperty("price", 119.99);
row4.addProperty("rating", 4.4);
row4.addProperty("in_stock", false);
data.add(row4);

JsonObject row5 = new JsonObject();
row5.addProperty("id", 5L);
row5.add("embedding", gson.toJsonTree(new float[]{0.48f, 0.20f, 0.59f, 0.15f, 0.71f}));
row5.addProperty("name", "Jacket A1");
row5.addProperty("brand", "Brand A");
row5.addProperty("category", "jackets");
row5.addProperty("color", "black");
row5.addProperty("price", 99.99);
row5.addProperty("rating", 4.5);
row5.addProperty("in_stock", true);
data.add(row5);

JsonObject row6 = new JsonObject();
row6.addProperty("id", 6L);
row6.add("embedding", gson.toJsonTree(new float[]{0.45f, 0.18f, 0.55f, 0.17f, 0.69f}));
row6.addProperty("name", "Jacket B1");
row6.addProperty("brand", "Brand B");
row6.addProperty("category", "jackets");
row6.addProperty("color", "blue");
row6.addProperty("price", 89.99);
row6.addProperty("rating", 4.3);
row6.addProperty("in_stock", true);
data.add(row6);

JsonObject row7 = new JsonObject();
row7.addProperty("id", 7L);
row7.add("embedding", gson.toJsonTree(new float[]{0.09f, 0.38f, 0.17f, 0.60f, 0.27f}));
row7.addProperty("name", "Runner A3");
row7.addProperty("brand", "Brand A");
row7.addProperty("category", "running_shoes");
row7.addProperty("color", "black");
row7.addProperty("price", 159.99);
row7.addProperty("rating", 4.8);
row7.addProperty("in_stock", true);
data.add(row7);

JsonObject row8 = new JsonObject();
row8.addProperty("id", 8L);
row8.add("embedding", gson.toJsonTree(new float[]{0.13f, 0.43f, 0.21f, 0.65f, 0.32f}));
row8.addProperty("name", "Runner A4");
row8.addProperty("brand", "Brand A");
row8.addProperty("category", "running_shoes");
row8.addProperty("color", "black");
row8.addProperty("price", 149.99);
row8.addProperty("rating", 4.9);
row8.addProperty("in_stock", true);
data.add(row8);
client.insert(InsertReq.builder().collectionName(collectionName).data(data).build());
client.loadCollection(LoadCollectionReq.builder().collectionName(collectionName).build());

List<Float> queryVector = Arrays.asList(0.11f, 0.40f, 0.19f, 0.64f, 0.30f);
```

```go
import (
    "context"
    "fmt"
    "log"

    "github.com/milvus-io/milvus/client/v3/entity"
    "github.com/milvus-io/milvus/client/v3/index"
    "github.com/milvus-io/milvus/client/v3/milvusclient"
)

client, err := milvusclient.New(context.Background(), &milvusclient.ClientConfig{
    Address: "http://localhost:19530",
    APIKey:  "root:Milvus",
})
if err != nil {
    log.Fatal(err)
}
defer client.Close(context.Background())

collectionName := "product_search_aggregation"
client.DropCollection(context.Background(), milvusclient.NewDropCollectionOption(collectionName))

schema := entity.NewSchema()
schema.WithField(entity.NewField().WithName("id").WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(true).
    WithIsAutoID(false),
).WithField(entity.NewField().WithName("embedding").WithDataType(entity.FieldTypeFloatVector).WithDim(5),
).WithField(entity.NewField().WithName("name").WithDataType(entity.FieldTypeVarChar).WithMaxLength(200),
).WithField(entity.NewField().WithName("brand").WithDataType(entity.FieldTypeVarChar).WithMaxLength(100),
).WithField(entity.NewField().WithName("category").WithDataType(entity.FieldTypeVarChar).WithMaxLength(100),
).WithField(entity.NewField().WithName("color").WithDataType(entity.FieldTypeVarChar).WithMaxLength(50),
).WithField(entity.NewField().WithName("price").WithDataType(entity.FieldTypeDouble),
).WithField(entity.NewField().WithName("rating").WithDataType(entity.FieldTypeDouble),
).WithField(entity.NewField().WithName("in_stock").WithDataType(entity.FieldTypeBool),
)

indexOpt := milvusclient.NewCreateIndexOption(collectionName, "embedding", index.NewAutoIndex(entity.COSINE))

err = client.CreateCollection(context.Background(), milvusclient.NewCreateCollectionOption(collectionName, schema).
    WithIndexOptions(indexOpt))
if err != nil {
    log.Fatal(err)
}

rows := []any{
    map[string]any{"id": int64(1), "embedding": []float32{0.12, 0.42, 0.18, 0.66, 0.31}, "name": "Runner A1", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 129.99, "rating": 4.7, "in_stock": true},
    map[string]any{"id": int64(2), "embedding": []float32{0.10, 0.39, 0.20, 0.61, 0.29}, "name": "Trail A2", "brand": "Brand A", "category": "running_shoes", "color": "blue", "price": 139.99, "rating": 4.6, "in_stock": true},
    map[string]any{"id": int64(3), "embedding": []float32{0.14, 0.44, 0.19, 0.68, 0.33}, "name": "Runner B1", "brand": "Brand B", "category": "running_shoes", "color": "white", "price": 159.99, "rating": 4.8, "in_stock": true},
    map[string]any{"id": int64(4), "embedding": []float32{0.16, 0.41, 0.22, 0.62, 0.30}, "name": "Runner C1", "brand": "Brand C", "category": "running_shoes", "color": "red", "price": 119.99, "rating": 4.4, "in_stock": false},
    map[string]any{"id": int64(5), "embedding": []float32{0.48, 0.20, 0.59, 0.15, 0.71}, "name": "Jacket A1", "brand": "Brand A", "category": "jackets", "color": "black", "price": 99.99, "rating": 4.5, "in_stock": true},
    map[string]any{"id": int64(6), "embedding": []float32{0.45, 0.18, 0.55, 0.17, 0.69}, "name": "Jacket B1", "brand": "Brand B", "category": "jackets", "color": "blue", "price": 89.99, "rating": 4.3, "in_stock": true},
    map[string]any{"id": int64(7), "embedding": []float32{0.09, 0.38, 0.17, 0.60, 0.27}, "name": "Runner A3", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 159.99, "rating": 4.8, "in_stock": true},
    map[string]any{"id": int64(8), "embedding": []float32{0.13, 0.43, 0.21, 0.65, 0.32}, "name": "Runner A4", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 149.99, "rating": 4.9, "in_stock": true},
}
_, err = client.Insert(context.Background(), milvusclient.NewRowBasedInsertOption(collectionName, rows...))
if err != nil {
    log.Fatal(err)
}

_, err = client.LoadCollection(context.Background(), milvusclient.NewLoadCollectionOption(collectionName))
if err != nil {
    log.Fatal(err)
}

queryVector := []float32{0.11, 0.40, 0.19, 0.64, 0.30}
```

```rust
use milvus::v2::error::Result;
use milvus::v2::prelude::*;
use serde_json::json;

let config = ConnectConfig::new().uri("http://localhost:19530").token("root:Milvus");
let client = ClientV2::new(&config).await?;

let collection_name = "product_search_aggregation";
client.drop_collection(
    DropCollectionRequest::builder().collection_name(collection_name).build()?,
).await.ok();

let schema = CollectionSchema::new()
    .add_field(FieldSchema::new().name("id").data_type(DataType::Int64).primary_key(true))
    .add_field(FieldSchema::new().name("embedding").data_type(DataType::FloatVector).dimension(5))
    .add_field(FieldSchema::new().name("name").data_type(DataType::VarChar).max_length(200))
    .add_field(FieldSchema::new().name("brand").data_type(DataType::VarChar).max_length(100))
    .add_field(FieldSchema::new().name("category").data_type(DataType::VarChar).max_length(100))
    .add_field(FieldSchema::new().name("color").data_type(DataType::VarChar).max_length(50))
    .add_field(FieldSchema::new().name("price").data_type(DataType::Double))
    .add_field(FieldSchema::new().name("rating").data_type(DataType::Double))
    .add_field(FieldSchema::new().name("in_stock").data_type(DataType::Bool));

let index_param = IndexParam::new()
    .field_name("embedding")
    .index_type(IndexType::AutoIndex)
    .metric_type(MetricType::Cosine);

client.create_collection(
    CreateCollectionRequest::builder()
        .collection_name(collection_name)
        .schema(schema)
        .index_param(index_param)
        .build()?,
).await?;

let rows = vec![
    json!({"id": 1, "embedding": [0.12, 0.42, 0.18, 0.66, 0.31], "name": "Runner A1", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 129.99, "rating": 4.7, "in_stock": true}),
    json!({"id": 2, "embedding": [0.10, 0.39, 0.20, 0.61, 0.29], "name": "Trail A2", "brand": "Brand A", "category": "running_shoes", "color": "blue", "price": 139.99, "rating": 4.6, "in_stock": true}),
    json!({"id": 3, "embedding": [0.14, 0.44, 0.19, 0.68, 0.33], "name": "Runner B1", "brand": "Brand B", "category": "running_shoes", "color": "white", "price": 159.99, "rating": 4.8, "in_stock": true}),
    json!({"id": 4, "embedding": [0.16, 0.41, 0.22, 0.62, 0.30], "name": "Runner C1", "brand": "Brand C", "category": "running_shoes", "color": "red", "price": 119.99, "rating": 4.4, "in_stock": false}),
    json!({"id": 5, "embedding": [0.48, 0.20, 0.59, 0.15, 0.71], "name": "Jacket A1", "brand": "Brand A", "category": "jackets", "color": "black", "price": 99.99, "rating": 4.5, "in_stock": true}),
    json!({"id": 6, "embedding": [0.45, 0.18, 0.55, 0.17, 0.69], "name": "Jacket B1", "brand": "Brand B", "category": "jackets", "color": "blue", "price": 89.99, "rating": 4.3, "in_stock": true}),
    json!({"id": 7, "embedding": [0.09, 0.38, 0.17, 0.60, 0.27], "name": "Runner A3", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 159.99, "rating": 4.8, "in_stock": true}),
    json!({"id": 8, "embedding": [0.13, 0.43, 0.21, 0.65, 0.32], "name": "Runner A4", "brand": "Brand A", "category": "running_shoes", "color": "black", "price": 149.99, "rating": 4.9, "in_stock": true}),
];
client.insert(
    InsertRequest::builder()
        .collection_name(collection_name)
        .rows(rows)
        .build()?,
).await?;

client.load_collection(
    LoadCollectionRequest::builder().collection_name(collection_name).build()?,
).await?;
```

```cpp
#include "milvus/MilvusClientV2.h"
#include <iostream>
#include <memory>

auto client = milvus::MilvusClientV2::Create();
milvus::ConnectParam connect_param{"http://localhost:19530", "root:Milvus"};
auto status = client->Connect(connect_param);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::CollectionSchemaPtr schema = std::make_shared<milvus::CollectionSchema>();
schema->AddField(milvus::FieldSchema("id", milvus::DataType::INT64).WithPrimaryKey(true));
schema->AddField(milvus::FieldSchema("embedding", milvus::DataType::FLOAT_VECTOR).WithDimension(5));
schema->AddField(milvus::FieldSchema("name", milvus::DataType::VARCHAR).WithMaxLength(200));
schema->AddField(milvus::FieldSchema("brand", milvus::DataType::VARCHAR).WithMaxLength(100));
schema->AddField(milvus::FieldSchema("category", milvus::DataType::VARCHAR).WithMaxLength(100));
schema->AddField(milvus::FieldSchema("color", milvus::DataType::VARCHAR).WithMaxLength(50));
schema->AddField(milvus::FieldSchema("price", milvus::DataType::DOUBLE));
schema->AddField(milvus::FieldSchema("rating", milvus::DataType::DOUBLE));
schema->AddField(milvus::FieldSchema("in_stock", milvus::DataType::BOOL));
milvus::IndexDesc index("embedding", "", milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE);

status = client->CreateCollection(milvus::CreateCollectionRequest()
                                      .WithCollectionName("product_search_aggregation")
                                      .WithCollectionSchema(schema)
                                      .WithIndexes({std::move(index)}));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

milvus::EntityRows rows;
rows.emplace_back(milvus::EntityRow{{"id", 1}, {"embedding", std::vector<float>{0.12f, 0.42f, 0.18f, 0.66f, 0.31f}}, {"name", "Runner A1"}, {"brand", "Brand A"}, {"category", "running_shoes"}, {"color", "black"}, {"price", 129.99}, {"rating", 4.7}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 2}, {"embedding", std::vector<float>{0.10f, 0.39f, 0.20f, 0.61f, 0.29f}}, {"name", "Trail A2"}, {"brand", "Brand A"}, {"category", "running_shoes"}, {"color", "blue"}, {"price", 139.99}, {"rating", 4.6}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 3}, {"embedding", std::vector<float>{0.14f, 0.44f, 0.19f, 0.68f, 0.33f}}, {"name", "Runner B1"}, {"brand", "Brand B"}, {"category", "running_shoes"}, {"color", "white"}, {"price", 159.99}, {"rating", 4.8}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 4}, {"embedding", std::vector<float>{0.16f, 0.41f, 0.22f, 0.62f, 0.30f}}, {"name", "Runner C1"}, {"brand", "Brand C"}, {"category", "running_shoes"}, {"color", "red"}, {"price", 119.99}, {"rating", 4.4}, {"in_stock", false}});
rows.emplace_back(milvus::EntityRow{{"id", 5}, {"embedding", std::vector<float>{0.48f, 0.20f, 0.59f, 0.15f, 0.71f}}, {"name", "Jacket A1"}, {"brand", "Brand A"}, {"category", "jackets"}, {"color", "black"}, {"price", 99.99}, {"rating", 4.5}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 6}, {"embedding", std::vector<float>{0.45f, 0.18f, 0.55f, 0.17f, 0.69f}}, {"name", "Jacket B1"}, {"brand", "Brand B"}, {"category", "jackets"}, {"color", "blue"}, {"price", 89.99}, {"rating", 4.3}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 7}, {"embedding", std::vector<float>{0.09f, 0.38f, 0.17f, 0.60f, 0.27f}}, {"name", "Runner A3"}, {"brand", "Brand A"}, {"category", "running_shoes"}, {"color", "black"}, {"price", 159.99}, {"rating", 4.8}, {"in_stock", true}});
rows.emplace_back(milvus::EntityRow{{"id", 8}, {"embedding", std::vector<float>{0.13f, 0.43f, 0.21f, 0.65f, 0.32f}}, {"name", "Runner A4"}, {"brand", "Brand A"}, {"category", "running_shoes"}, {"color", "black"}, {"price", 149.99}, {"rating", 4.9}, {"in_stock", true}});
milvus::InsertResponse insert_resp;
status = client->Insert(milvus::InsertRequest().WithCollectionName("product_search_aggregation").WithRowsData(std::move(rows)), insert_resp);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}

status = client->LoadCollection(milvus::LoadCollectionRequest().WithCollectionName("product_search_aggregation"));
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
import { DataType, MilvusClient } from '@zilliz/milvus2-sdk-node';

const client = new MilvusClient({
  address: 'http://localhost:19530', token: 'root:Milvus',
});
const collectionName = 'product_search_aggregation';

if ((await client.hasCollection({ collection_name: collectionName })).value) {
  await client.dropCollection({ collection_name: collectionName });
}
await client.createCollection({
  collection_name: collectionName,
  consistency_level: 'Session',
  fields: [
    { name: 'id', data_type: DataType.Int64, is_primary_key: true, autoID: false },
    { name: 'embedding', data_type: DataType.FloatVector, dim: 5 },
    { name: 'name', data_type: DataType.VarChar, max_length: 200 },
    { name: 'brand', data_type: DataType.VarChar, max_length: 100 },
    { name: 'category', data_type: DataType.VarChar, max_length: 100 },
    { name: 'color', data_type: DataType.VarChar, max_length: 50 },
    { name: 'price', data_type: DataType.Double },
    { name: 'rating', data_type: DataType.Double },
    { name: 'in_stock', data_type: DataType.Bool },
  ],
});

const data = [
  { id: 1, embedding: [0.12, 0.42, 0.18, 0.66, 0.31], name: 'Runner A1', brand: 'Brand A', category: 'running_shoes', color: 'black', price: 129.99, rating: 4.7, in_stock: true },
  { id: 2, embedding: [0.10, 0.39, 0.20, 0.61, 0.29], name: 'Trail A2', brand: 'Brand A', category: 'running_shoes', color: 'blue', price: 139.99, rating: 4.6, in_stock: true },
  { id: 3, embedding: [0.14, 0.44, 0.19, 0.68, 0.33], name: 'Runner B1', brand: 'Brand B', category: 'running_shoes', color: 'white', price: 159.99, rating: 4.8, in_stock: true },
  { id: 4, embedding: [0.16, 0.41, 0.22, 0.62, 0.30], name: 'Runner C1', brand: 'Brand C', category: 'running_shoes', color: 'red', price: 119.99, rating: 4.4, in_stock: false },
  { id: 5, embedding: [0.48, 0.20, 0.59, 0.15, 0.71], name: 'Jacket A1', brand: 'Brand A', category: 'jackets', color: 'black', price: 99.99, rating: 4.5, in_stock: true },
  { id: 6, embedding: [0.45, 0.18, 0.55, 0.17, 0.69], name: 'Jacket B1', brand: 'Brand B', category: 'jackets', color: 'blue', price: 89.99, rating: 4.3, in_stock: true },
  { id: 7, embedding: [0.09, 0.38, 0.17, 0.60, 0.27], name: 'Runner A3', brand: 'Brand A', category: 'running_shoes', color: 'black', price: 159.99, rating: 4.8, in_stock: true },
  { id: 8, embedding: [0.13, 0.43, 0.21, 0.65, 0.32], name: 'Runner A4', brand: 'Brand A', category: 'running_shoes', color: 'black', price: 149.99, rating: 4.9, in_stock: true },
];
await client.insert({ collection_name: collectionName, data });
await client.createIndex({ collection_name: collectionName, field_name: 'embedding', index_type: 'AUTOINDEX', metric_type: 'COSINE' });
await client.loadCollectionSync({ collection_name: collectionName });

const queryVector = [0.11, 0.40, 0.19, 0.64, 0.30];
const searchParams = { metric_type: 'COSINE', params: {} };
```

```csharp
using Milvus.Client.V2;
using Milvus.Client.V2.Requests.Collection;
using Milvus.Client.V2.Requests.Dml;
using Milvus.Client.V2.Requests.Dql;
using Milvus.Client.V2.Requests.Index;
using Milvus.Client.V2.Types;
using System.Collections.Generic;
using System.Linq;

var client = new MilvusClientV2(new ConnectConfig
{
    Uri = "YOUR_CLUSTER_OR_PROJECT_ENDPOINT",
    Username = "YOUR_AUTHORIZED_TOKEN"
});

string collectionName = "product_search_aggregation";

if ((await client.HasCollectionAsync(new HasCollectionReq { CollectionName = collectionName })).Has)
{
    await client.DropCollectionAsync(new DropCollectionReq { CollectionName = collectionName });
}

var schema = new CollectionSchema { Name = collectionName };
schema.Fields.Add(new FieldSchema("id", DataType.Int64, isPrimaryKey: true));
schema.Fields.Add(FieldSchema.CreateFloatVector("embedding", 5));
schema.Fields.Add(new FieldSchema("name", DataType.VarChar) { MaxLength = 200 });
schema.Fields.Add(new FieldSchema("brand", DataType.VarChar) { MaxLength = 100 });
schema.Fields.Add(new FieldSchema("category", DataType.VarChar) { MaxLength = 100 });
schema.Fields.Add(new FieldSchema("color", DataType.VarChar) { MaxLength = 50 });
schema.Fields.Add(new FieldSchema("price", DataType.Double));
schema.Fields.Add(new FieldSchema("rating", DataType.Double));
schema.Fields.Add(new FieldSchema("in_stock", DataType.Bool));

await client.CreateCollectionAsync(new CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    Indexes = [ new IndexParam("embedding", null, IndexType.AutoIndex, MetricType.Cosine) ],
    // Make preceding writes visible to searches from this client.
    ConsistencyLevel = ConsistencyLevel.Session
});

var rows = new List<IDictionary<string, object?>>
{
    new Dictionary<string, object?> { ["id"] = 1L, ["embedding"] = new[] { 0.12f, 0.42f, 0.18f, 0.66f, 0.31f }, ["name"] = "Runner A1", ["brand"] = "Brand A", ["category"] = "running_shoes", ["color"] = "black", ["price"] = 129.99, ["rating"] = 4.7, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 2L, ["embedding"] = new[] { 0.10f, 0.39f, 0.20f, 0.61f, 0.29f }, ["name"] = "Trail A2", ["brand"] = "Brand A", ["category"] = "running_shoes", ["color"] = "blue", ["price"] = 139.99, ["rating"] = 4.6, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 3L, ["embedding"] = new[] { 0.14f, 0.44f, 0.19f, 0.68f, 0.33f }, ["name"] = "Runner B1", ["brand"] = "Brand B", ["category"] = "running_shoes", ["color"] = "white", ["price"] = 159.99, ["rating"] = 4.8, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 4L, ["embedding"] = new[] { 0.16f, 0.41f, 0.22f, 0.62f, 0.30f }, ["name"] = "Runner C1", ["brand"] = "Brand C", ["category"] = "running_shoes", ["color"] = "red", ["price"] = 119.99, ["rating"] = 4.4, ["in_stock"] = false },
    new Dictionary<string, object?> { ["id"] = 5L, ["embedding"] = new[] { 0.48f, 0.20f, 0.59f, 0.15f, 0.71f }, ["name"] = "Jacket A1", ["brand"] = "Brand A", ["category"] = "jackets", ["color"] = "black", ["price"] = 99.99, ["rating"] = 4.5, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 6L, ["embedding"] = new[] { 0.45f, 0.18f, 0.55f, 0.17f, 0.69f }, ["name"] = "Jacket B1", ["brand"] = "Brand B", ["category"] = "jackets", ["color"] = "blue", ["price"] = 89.99, ["rating"] = 4.3, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 7L, ["embedding"] = new[] { 0.09f, 0.38f, 0.17f, 0.60f, 0.27f }, ["name"] = "Runner A3", ["brand"] = "Brand A", ["category"] = "running_shoes", ["color"] = "black", ["price"] = 159.99, ["rating"] = 4.8, ["in_stock"] = true },
    new Dictionary<string, object?> { ["id"] = 8L, ["embedding"] = new[] { 0.13f, 0.43f, 0.21f, 0.65f, 0.32f }, ["name"] = "Runner A4", ["brand"] = "Brand A", ["category"] = "running_shoes", ["color"] = "black", ["price"] = 149.99, ["rating"] = 4.9, ["in_stock"] = true },
};

await client.InsertAsync(new InsertReq { CollectionName = collectionName, RowsData = rows });
await client.LoadCollectionAsync(new LoadCollectionReq { CollectionName = collectionName });

float[] queryVector = new[] { 0.11f, 0.40f, 0.19f, 0.64f, 0.30f };
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"
export COLLECTION_NAME="product_search_aggregation"
search() {
  curl --request POST \
    --url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/search" \
    --header "Authorization: Bearer ${TOKEN}" \
    --header "Content-Type: application/json" \
    --data "$1"
}
schema='{"autoID":false,"enableDynamicField":false,"fields":[{"fieldName":"id","dataType":"Int64","isPrimary":true},{"fieldName":"embedding","dataType":"FloatVector","elementTypeParams":{"dim":5}},{"fieldName":"name","dataType":"VarChar","elementTypeParams":{"max_length":200}},{"fieldName":"brand","dataType":"VarChar","elementTypeParams":{"max_length":100}},{"fieldName":"category","dataType":"VarChar","elementTypeParams":{"max_length":100}},{"fieldName":"color","dataType":"VarChar","elementTypeParams":{"max_length":50}},{"fieldName":"price","dataType":"Double"},{"fieldName":"rating","dataType":"Double"},{"fieldName":"in_stock","dataType":"Bool"}]}'
indexParams='[{"fieldName":"embedding","indexType":"AUTOINDEX","metricType":"COSINE"}]'
data='[{"id":1,"embedding":[0.12,0.42,0.18,0.66,0.31],"name":"Runner A1","brand":"Brand A","category":"running_shoes","color":"black","price":129.99,"rating":4.7,"in_stock":true},{"id":2,"embedding":[0.10,0.39,0.20,0.61,0.29],"name":"Trail A2","brand":"Brand A","category":"running_shoes","color":"blue","price":139.99,"rating":4.6,"in_stock":true},{"id":3,"embedding":[0.14,0.44,0.19,0.68,0.33],"name":"Runner B1","brand":"Brand B","category":"running_shoes","color":"white","price":159.99,"rating":4.8,"in_stock":true},{"id":4,"embedding":[0.16,0.41,0.22,0.62,0.30],"name":"Runner C1","brand":"Brand C","category":"running_shoes","color":"red","price":119.99,"rating":4.4,"in_stock":false},{"id":5,"embedding":[0.48,0.20,0.59,0.15,0.71],"name":"Jacket A1","brand":"Brand A","category":"jackets","color":"black","price":99.99,"rating":4.5,"in_stock":true},{"id":6,"embedding":[0.45,0.18,0.55,0.17,0.69],"name":"Jacket B1","brand":"Brand B","category":"jackets","color":"blue","price":89.99,"rating":4.3,"in_stock":true},{"id":7,"embedding":[0.09,0.38,0.17,0.60,0.27],"name":"Runner A3","brand":"Brand A","category":"running_shoes","color":"black","price":159.99,"rating":4.8,"in_stock":true},{"id":8,"embedding":[0.13,0.43,0.21,0.65,0.32],"name":"Runner A4","brand":"Brand A","category":"running_shoes","color":"black","price":149.99,"rating":4.9,"in_stock":true}]'
curl --request POST --url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/create" --header "Authorization: Bearer ${TOKEN}" --header "Content-Type: application/json" --data "{\"collectionName\":\"${COLLECTION_NAME}\",\"schema\":${schema},\"indexParams\":${indexParams}}"
curl --request POST --url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/insert" --header "Authorization: Bearer ${TOKEN}" --header "Content-Type: application/json" --data "{\"collectionName\":\"${COLLECTION_NAME}\",\"data\":${data}}"
curl --request POST --url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/load" --header "Authorization: Bearer ${TOKEN}" --header "Content-Type: application/json" --data "{\"collectionName\":\"${COLLECTION_NAME}\"}"
```

</details>

The setup above configures `COSINE` for both the vector index and the search parameters. Therefore, later examples use `{"_score": "desc"}` to place higher cosine similarity first. For a distance metric such as `L2`, use `{"_score": "asc"}`.

### Compare and sort buckets

Use this pattern when you need to compare groups of retrieved entities using calculated statistics and control the order in which the buckets are returned. In this example, Milvus groups retrieved products by `brand`, calculates price metrics for each brand bucket, and sorts the buckets by average price.

If your goal is only to improve result diversity by returning one or more entities per field value, use [Grouping Search](grouping-search.md) instead.

The following configuration creates up to three brand buckets, calculates metrics for each bucket, and sorts the buckets by average price:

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
aggregation = SearchAggregation(
    # highlight-start
    # Form one bucket for each distinct brand value.
    fields=["brand"],
    # Return up to three buckets at this aggregation level.
    size=3,
    # Calculate named metrics for every selected bucket.
    metrics={
        "product_count": {"count": "*"},
        "avg_price": {"avg": "price"},
        "min_price": {"min": "price"},
    },
    # Sort buckets by average price, highest first.
    order=[
        {"avg_price": "desc"},
        # If average prices are equal, sort by bucket key in ascending order.
        {"_key": "asc"},
    ],
    # highlight-end
)
```

```java
SearchAggregation aggregation = SearchAggregation.builder()
        .fields(Collections.singletonList("brand"))
        .size(3)
        .addMetric("product_count", MetricSpec.builder().op(MetricOps.COUNT).fieldName("*").build())
        .addMetric("avg_price", MetricSpec.builder().op(MetricOps.AVG).fieldName("price").build())
        .addMetric("min_price", MetricSpec.builder().op(MetricOps.MIN).fieldName("price").build())
        .addOrder(OrderSpec.builder().key("avg_price").direction(AggDirection.DESC).build())
        .addOrder(OrderSpec.builder().key("_key").direction(AggDirection.ASC).build())
        .build();
```

```go
aggregation := milvusclient.NewSearchAggregation([]string{"brand"}, 3).
    WithMetric("product_count", "count", "*").
    WithMetric("avg_price", "avg", "price").
    WithMetric("min_price", "min", "price").
    WithOrder("avg_price", "desc").
    WithOrder("_key", "asc")
```

```rust
let aggregation = SearchAggregation::new()
    .fields(["brand"])
    .size(3)
    .add_metric("product_count", MetricSpec::new().op(MetricOp::Count).field_name("*"))
    .add_metric("avg_price", MetricSpec::new().op(MetricOp::Avg).field_name("price"))
    .add_metric("min_price", MetricSpec::new().op(MetricOp::Min).field_name("price"))
    .add_order(OrderSpec::new().key("avg_price").direction(AggDirection::Desc))
    .add_order(OrderSpec::new().key("_key").direction(AggDirection::Asc));
```

```cpp
milvus::SearchAggregationPtr aggregation = std::make_shared<milvus::SearchAggregation>();
aggregation->WithFields({"brand"}).
    WithSize(3).
    WithMetrics({
        {"product_count", milvus::AggregationMetric(milvus::AggregationMetricOp::COUNT, "*")},
        {"avg_price", milvus::AggregationMetric(milvus::AggregationMetricOp::AVG, "price")},
        {"min_price", milvus::AggregationMetric(milvus::AggregationMetricOp::MIN, "price")},
    }).
    WithOrders({
        milvus::AggregationOrder("avg_price", milvus::AggregationDirection::DESC),
        milvus::AggregationOrder("_key", milvus::AggregationDirection::ASC),
    });
```

```javascript
const aggregation = {
  fields: ['brand'],
  size: 3,
  metrics: {
    product_count: { op: 'count', field_name: '*' },
    avg_price: { op: 'avg', field_name: 'price' },
    min_price: { op: 'min', field_name: 'price' },
  },
  order: [
    { key: 'avg_price', direction: 'desc' },
    { key: '_key', direction: 'asc' },
  ],
};
```

```csharp
// Form one bucket for each distinct brand value.
var aggregation = new SearchAggregation
{
    Fields = { "brand" },   // Group by brand
    Size = 3,               // Return up to three buckets at this aggregation level
    Metrics =
    {
        ["product_count"] = new AggregationMetricSpec { Op = AggregationMetricOp.Count, FieldName = "*" },
        ["avg_price"] = new AggregationMetricSpec { Op = AggregationMetricOp.Avg, FieldName = "price" },
        ["min_price"] = new AggregationMetricSpec { Op = AggregationMetricOp.Min, FieldName = "price" }
    },
    Order =
    {
        // Sort buckets by average price, highest first
        new AggregationOrder { Key = "avg_price", Direction = AggregationDirection.Desc },
        // If average prices are equal, sort by bucket key in ascending order
        new AggregationOrder { Key = "_key", Direction = AggregationDirection.Asc }
    }
};
```

```bash
payload='{
  "collectionName": "product_search_aggregation",
  "data": [[0.11, 0.40, 0.19, 0.64, 0.30]],
  "annsField": "embedding", "limit": 10,
  "searchParams": {"metric_type": "COSINE", "params": {}},
  "searchAggregation": {
    "fields": ["brand"], "size": 3,
    "metrics": {"product_count": {"op": "count", "fieldName": "*"}, "avg_price": {"op": "avg", "fieldName": "price"}, "min_price": {"op": "min", "fieldName": "price"}},
    "order": [{"key": "avg_price", "direction": "desc"}, {"key": "_key", "direction": "asc"}]
  }
}'
search "$payload"
```

Pass the object to the `search_aggregation` parameter of `MilvusClient.search()`:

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
result = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="embedding",
    search_params=search_params,
    output_fields=[
        "name",
        "brand",
        "category",
        "color",
        "price",
        "rating",
        "in_stock",
    ],
    # highlight-next-line
    search_aggregation=aggregation,
)
for bucket in result.agg_buckets[0]:
    print(bucket)
# Output:
# AggregationBucket(key=[{'field_name': 'brand', 'field_id': 103, 'value': 'Brand B'}], count=1, metrics={'min_price': 159.99, 'product_count': 1, 'avg_price': 159.99}, hits=0, sub_groups=0)
# AggregationBucket(key=[{'field_name': 'brand', 'field_id': 103, 'value': 'Brand A'}], count=1, metrics={'min_price': 129.99, 'product_count': 1, 'avg_price': 129.99}, hits=0, sub_groups=0)
# AggregationBucket(key=[{'field_name': 'brand', 'field_id': 103, 'value': 'Brand C'}], count=1, metrics={'min_price': 119.99, 'product_count': 1, 'avg_price': 119.99}, hits=0, sub_groups=0)
```

```java
SearchResp result = client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(new FloatVec(queryVector)))
        .annsField("embedding")
        .limit(10)
        .searchParams(Collections.singletonMap("metric_type", "COSINE"))
        .outputFields(Arrays.asList("name", "brand", "category", "color", "price", "rating", "in_stock"))
        .searchAggregation(aggregation)
        .build());

List<AggregationBucket> buckets = result.getAggregationBuckets().get(0);
for (AggregationBucket bucket : buckets) {
    System.out.println(bucket);
}
// Output:
// AggregationBucket{key=[KeyEntry{fieldId=103, fieldName='brand', value=Brand B}], count=1, metrics={min_price=159.99, product_count=1, avg_price=159.99}, hits=[], subGroups=[]}
// AggregationBucket{key=[KeyEntry{fieldId=103, fieldName='brand', value=Brand A}], count=1, metrics={min_price=129.99, product_count=1, avg_price=129.99}, hits=[], subGroups=[]}
// AggregationBucket{key=[KeyEntry{fieldId=103, fieldName='brand', value=Brand C}], count=1, metrics={min_price=119.99, product_count=1, avg_price=119.99}, hits=[], subGroups=[]}
```

```go
resultSets, err := client.Search(context.Background(), milvusclient.NewSearchOption(
    collectionName,
    10,
    []entity.Vector{entity.FloatVector(queryVector)},
).WithANNSField("embedding").
    WithSearchParam("metric_type", "COSINE").
    WithOutputFields("name", "brand", "category", "color", "price", "rating", "in_stock").
    WithSearchAggregation(aggregation))
if err != nil {
    log.Fatal(err)
}

buckets := resultSets[0].AggregationBuckets
for _, bucket := range buckets {
    fmt.Println(bucket)
}
// Output:
// {[{brand 103 Brand B}] 1 map[avg_price:159.99 min_price:159.99 product_count:1] [] []}
// {[{brand 103 Brand A}] 1 map[avg_price:129.99 min_price:129.99 product_count:1] [] []}
// {[{brand 103 Brand C}] 1 map[avg_price:119.99 min_price:119.99 product_count:1] [] []}
```

```rust
let result = client.search(
    SearchRequest::builder()
        .collection_name("product_search_aggregation")
        .vector_field("embedding")
        .vectors(SearchVectors::Float(vec![vec![0.11f32, 0.40, 0.19, 0.64, 0.30]]))
        .limit(10)
        .output_fields(["name", "brand", "category", "color", "price", "rating", "in_stock"])
        .search_aggregation(aggregation)
        .build()?,
).await?;
println!("{:?}", result.results().get_agg_buckets());
// Output:
// [[AggregationBucket { key: [BucketKeyEntry { field_id: 103, field_name: "brand", value: String("Brand B") }], count: 1, metrics: {"avg_price": Double(159.99), "product_count": Int(1), "min_price": Double(159.99)}, hits: [], sub_groups: [] }, AggregationBucket { key: [BucketKeyEntry { field_id: 103, field_name: "brand", value: String("Brand A") }], count: 1, metrics: {"product_count": Int(1), "min_price": Double(129.99), "avg_price": Double(129.99)}, hits: [], sub_groups: [] }, AggregationBucket { key: [BucketKeyEntry { field_id: 103, field_name: "brand", value: String("Brand C") }], count: 1, metrics: {"product_count": Int(1), "avg_price": Double(119.99), "min_price": Double(119.99)}, hits: [], sub_groups: [] }]]
```

```cpp
milvus::SearchResponse search_resp;
status = client->Search(milvus::SearchRequest()
                            .WithCollectionName("product_search_aggregation")
                            .WithAnnsField("embedding")
                            .WithLimit(10)
                            .WithOutputFields({"name", "brand", "category", "color", "price", "rating", "in_stock"})
                            .AddFloatVector({0.11f, 0.40f, 0.19f, 0.64f, 0.30f})
                            .WithSearchAggregation(aggregation),
                        search_resp);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
const auto& buckets = search_resp.AggregationBuckets()[0];
for (const auto& bucket : buckets) {
    std::cout << bucket.key[0].value.dump() << ": count=" << bucket.count
              << ", avg_price=" << bucket.metrics.at("avg_price").dump()
              << ", min_price=" << bucket.metrics.at("min_price").dump() << std::endl;
}
// Output:
// "Brand B": count=1, avg_price=159.99, min_price=159.99
// "Brand A": count=1, avg_price=129.99, min_price=129.99
// "Brand C": count=1, avg_price=119.99, min_price=119.99
```

```javascript
const result = await client.search({
  collection_name: collectionName,
  data: queryVector,
  anns_field: 'embedding',
  limit: 10,
  ...searchParams,
  output_fields: ['name', 'brand', 'category', 'color', 'price', 'rating', 'in_stock'],
  search_aggregation: aggregation,
});

const buckets = result.agg_buckets;
for (const bucket of buckets) {
  console.log(bucket.key[0].value, bucket.count, bucket.metrics);
}
// Output:
// Brand B 1 { min_price: 159.99, product_count: '1', avg_price: 159.99 }
// Brand A 1 { avg_price: 129.99, min_price: 129.99, product_count: '1' }
// Brand C 1 { product_count: '1', avg_price: 119.99, min_price: 119.99 }
```

```csharp
var result = await client.SearchAsync(new SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = "embedding",
    Vectors = new[] { new ReadOnlyMemory<float>(queryVector) },
    Limit = 10,
    MetricType = MetricType.Cosine,
    Parameters = new SearchParameters
    {
        OutputFields = { "name", "brand", "category", "color", "price", "rating", "in_stock" }
    },
    SearchAggregation = aggregation
});

var buckets = result.AggregationBuckets?.FirstOrDefault();
foreach (var bucket in buckets)
{
    Console.WriteLine($"{bucket.Key[0].Value}: count={bucket.Count}, avg_price={bucket.Metrics["avg_price"]}, min_price={bucket.Metrics["min_price"]}");
}
// Output:
// Brand B: count=1, avg_price=159.99, min_price=159.99
// Brand A: count=1, avg_price=129.99, min_price=129.99
// Brand C: count=1, avg_price=119.99, min_price=119.99
```

```bash
curl --request POST \
  --url "${CLUSTER_ENDPOINT}/v2/vectordb/entities/search" \
  --header "Authorization: Bearer ${TOKEN}" \
  --header "Content-Type: application/json" \
  --data '{
    "collectionName": "product_search_aggregation",
    "data": [[0.11, 0.40, 0.19, 0.64, 0.30]],
    "annsField": "embedding",
    "limit": 10,
    "outputFields": ["name", "brand", "category", "color", "price", "rating", "in_stock"],
    "searchParams": {"metric_type": "COSINE", "params": {}},
    "searchAggregation": {
      "fields": ["brand"], "size": 3,
      "metrics": {"product_count": {"op": "count", "fieldName": "*"}, "avg_price": {"op": "avg", "fieldName": "price"}, "min_price": {"op": "min", "fieldName": "price"}},
      "order": [{"key": "avg_price", "direction": "desc"}, {"key": "_key", "direction": "asc"}]
    }
  }'
# Output:
# {"aggTopks":[3],"code":0,"cost":0,"data":[{"buckets":[{"count":1,"hits":[],"key":[{"fieldId":103,"fieldName":"brand","value":"Brand B"}],"metrics":{"avg_price":159.99,"min_price":159.99,"product_count":1},"subGroups":[]},{"count":1,"hits":[],"key":[{"fieldId":103,"fieldName":"brand","value":"Brand A"}],"metrics":{"avg_price":129.99,"min_price":129.99,"product_count":1},"subGroups":[]},{"count":1,"hits":[],"key":[{"fieldId":103,"fieldName":"brand","value":"Brand C"}],"metrics":{"avg_price":119.99,"min_price":119.99,"product_count":1},"subGroups":[]}]}]}
```

When `search_aggregation` is set, PyMilvus returns no ordinary entity hits in `result[0]`. Read the bucket response from `result.agg_buckets[0]` instead. The `output_fields` parameter controls which scalar fields appear in each returned `AggregationHit.fields` mapping; Milvus can still use metric-source and sort fields that are not listed in `output_fields`.

<details>

<summary>View the example bucket output</summary>

The following response was captured from the request above and serialized as JSON for readability. PyMilvus returns `AggregationBucket` objects rather than JSON, exposing each key component as a `field_name`/`field_id`/`value` dict. Either way, the `key` value is always an ordered list of key components, even when `fields` contains only one field. This preserves field order for composite keys.

```json
{
  "aggTopks": [
    3
  ],
  "code": 0,
  "cost": 0,
  "data": [
    {
      "buckets": [
        {
          "count": 1,
          "hits": [],
          "key": [
            {
              "fieldId": 103,
              "fieldName": "brand",
              "value": "Brand B"
            }
          ],
          "metrics": {
            "avg_price": 159.99,
            "min_price": 159.99,
            "product_count": 1
          },
          "subGroups": []
        },
        {
          "count": 1,
          "hits": [],
          "key": [
            {
              "fieldId": 103,
              "fieldName": "brand",
              "value": "Brand A"
            }
          ],
          "metrics": {
            "avg_price": 129.99,
            "min_price": 129.99,
            "product_count": 1
          },
          "subGroups": []
        },
        {
          "count": 1,
          "hits": [],
          "key": [
            {
              "fieldId": 103,
              "fieldName": "brand",
              "value": "Brand C"
            }
          ],
          "metrics": {
            "avg_price": 119.99,
            "min_price": 119.99,
            "product_count": 1
          },
          "subGroups": []
        }
      ]
    }
  ]
}
```

</details>

For the single query vector in this guide, read the returned top-level buckets from `result.agg_buckets[0]`. Each bucket exposes its ordered key components, retained-candidate `count`, calculated `metrics`, representative `hits`, and nested buckets in `sub_groups`.

Read the configuration as follows:

| Setting | What it controls | In this example |
|---|---|---|
| `fields` | How Milvus creates bucket keys | Creates one bucket for each distinct `brand` value. |
| `size` | The maximum number of returned buckets | Returns up to three brand buckets. |
| `metrics` | The statistics calculated for each bucket | Calculates product count, average price, and minimum price. |
| `order` | How Milvus sorts the returned buckets | Sorts by average price, then uses the bucket key to break ties. |

Milvus ignores `limit` when `search_aggregation` is set. Use the root `SearchAggregation.size` value to control the number of top-level buckets.

With these settings, Milvus returns the Brand B, Brand A, and Brand C buckets in descending `avg_price` order. The `_key` criterion applies only when buckets have the same average price. Because this configuration does not define `top_hits`, every bucket's `hits` list is empty and the per-key candidate budget is `1`. The displayed counts and metrics therefore describe one retained candidate per brand. Configure `top_hits` with a larger `TopHits.size` when the aggregation needs a wider per-key metric window.

<details>

<summary>Metric and ordering rules</summary>

Each `SearchAggregation.metrics` entry maps a user-defined alias to `{operation: source}`:

| Source | Supported operations | Behavior |
|---|---|---|
| Any non-`JSON`, non-dynamic field | `count` | Counts retained candidates whose source field is not `NULL`. |
| Integer or floating-point field | `sum`, `avg`, `min`, `max` | Calculates over non-null retained values. |
| String or `TIMESTAMPTZ` field | `min`, `max` | Selects the minimum or maximum non-null retained value. |
| `"*"` | `count` | Counts every retained candidate in the bucket. The result matches `bucket.count`. |
| `_score` | `sum`, `avg`, `min`, `max` | Aggregates ANN similarity or distance values for retained candidates. |

`SearchAggregation.order` accepts the following keys:

| Order key | Meaning |
|---|---|
| A metric alias | Sorts by a value calculated in `metrics` at the same aggregation level, such as `avg_price`. |
| `_count` | Sorts by the number of retained candidates in each bucket. |
| `_key` | Sorts by the bucket key rather than a collection field named `_key`. |

Each `order` entry maps a key to `"asc"` or `"desc"`. Milvus evaluates multiple entries from first to last. If you omit `order`, Milvus keeps the bucket discovery order from the retained candidate set.

To sort buckets by vector match quality, first calculate a bucket-level metric from `_score`, and then use the metric alias in `order`. You cannot use `_score` directly as a bucket-order key because each bucket can contain multiple entity scores. For example, with `COSINE` or `IP`:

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
aggregation = SearchAggregation(
    fields=["brand"],
    size=3,
    metrics={"max_score": {"max": "_score"}},
    order=[{"max_score": "desc"}],
)
```

```java
SearchAggregation aggregation = SearchAggregation.builder()
        .fields(Collections.singletonList("brand"))
        .size(3)
        .addMetric("max_score", MetricSpec.builder().op(MetricOps.MAX).fieldName("_score").build())
        .addOrder(OrderSpec.builder().key("max_score").direction(AggDirection.DESC).build())
        .build();
```

```go
aggregation := milvusclient.NewSearchAggregation([]string{"brand"}, 3).
    WithMetric("max_score", "max", "_score").
    WithOrder("max_score", "desc")
```

```rust
let aggregation = SearchAggregation::new()
    .fields(["brand"])
    .size(3)
    .add_metric("max_score", MetricSpec::new().op(MetricOp::Max).field_name("_score"))
    .add_order(OrderSpec::new().key("max_score").direction(AggDirection::Desc));
```

```cpp
milvus::SearchAggregationPtr aggregation = std::make_shared<milvus::SearchAggregation>();
aggregation->WithFields({"brand"}).
    WithSize(3).
    WithMetrics({{"max_score", milvus::AggregationMetric(milvus::AggregationMetricOp::MAX, "_score")}}).
    WithOrders({milvus::AggregationOrder("max_score", milvus::AggregationDirection::DESC)});
```

```javascript
const aggregation = {
  fields: ['brand'],
  size: 3,
  metrics: { max_score: { op: 'max', field_name: '_score' } },
  order: [{ key: 'max_score', direction: 'desc' }],
};
```

```csharp
var aggregation = new SearchAggregation
{
    Fields = { "brand" },
    Size = 3,
    Metrics =
    {
        ["max_score"] = new AggregationMetricSpec { Op = AggregationMetricOp.Max, FieldName = "_score" }
    },
    Order = { new AggregationOrder { Key = "max_score", Direction = AggregationDirection.Desc } }
};
```

```bash
payload='{
  "collectionName": "product_search_aggregation",
  "data": [[0.11, 0.40, 0.19, 0.64, 0.30]], "annsField": "embedding", "limit": 10,
  "searchParams": {"metric_type": "COSINE", "params": {}},
  "searchAggregation": {"fields": ["brand"], "size": 3, "metrics": {"max_score": {"op": "max", "fieldName": "_score"}}, "order": [{"key": "max_score", "direction": "desc"}]}
}'
search "$payload"
```

With `L2`, calculate the minimum `_score` value and sort the metric alias in ascending order so that buckets with the lowest distance come first.

</details>

<details>

<summary>Create composite bucket keys</summary>

To create a composite bucket key, pass multiple field names in the same list:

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
aggregation = SearchAggregation(
    # highlight-start
    # Combine brand and color to form a composite bucket key.
    fields=["brand", "color"],
    # highlight-end
    size=6,
)
```

```java
SearchAggregation aggregation = SearchAggregation.builder()
        .fields(Arrays.asList("brand", "color"))
        .size(6)
        .build();
```

```go
aggregation := milvusclient.NewSearchAggregation([]string{"brand", "color"}, 6)
```

```rust
let aggregation = SearchAggregation::new()
    .fields(["brand", "color"])
    .size(6);
```

```cpp
milvus::SearchAggregationPtr aggregation = std::make_shared<milvus::SearchAggregation>();
aggregation->WithFields({"brand", "color"}).WithSize(6);
```

```javascript
const aggregation = {
  fields: ['brand', 'color'],
  size: 6,
};
```

```csharp
// Combine brand and color to form a composite bucket key
var aggregation = new SearchAggregation
{
    Fields = { "brand", "color" },
    Size = 6
};
```

```bash
payload='{
  "collectionName": "product_search_aggregation",
  "data": [[0.11, 0.40, 0.19, 0.64, 0.30]], "annsField": "embedding", "limit": 10,
  "searchParams": {"metric_type": "COSINE", "params": {}},
  "searchAggregation": {"fields": ["brand", "color"], "size": 6}
}'
search "$payload"
```

This configuration can produce keys such as `(Brand A, black)`, `(Brand A, blue)`, and `(Brand B, white)`. Two entities share a bucket only when both values match. Milvus preserves the list order, so `brand` is the first key component and `color` is the second. When `_key` is used in `order`, Milvus compares composite key components in the same order. Pass multiple strings in one flat list; nested lists are not supported.

`size=6` is the maximum number of composite buckets returned at this aggregation level. The example data contains five distinct brand-color combinations, so all five can be returned. In the [returned-entry limit](#Limits), this request contributes `1 query vector × 6 buckets × 1 = 6` configured result entries.

Multiple fields in one `SearchAggregation.fields` list create a composite bucket key at that aggregation level. To create a parent-child bucket hierarchy, use a [nested aggregation](#Group-results-at-multiple-levels).

</details>

The examples that follow redefine `aggregation`. Pass the updated object to the same `search_aggregation` parameter and rerun the search call.

### Show representative results from each bucket

Include representative entities when the application needs to show actual products from each bucket. In this example, Milvus returns up to two products from each brand bucket, ordered by rating and then by vector score.

Configure `TopHits` as follows:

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
aggregation = SearchAggregation(
    fields=["brand"],
    size=3,
    # highlight-start
    # Return and sort representative entities for each selected bucket.
    top_hits=TopHits(
        # Return up to two entities per bucket.
        size=2,
        # Apply sort criteria in list order.
        sort=[
            {"rating": "desc"},
            {"_score": "desc"},
        ],
    ),
    # highlight-end
)
```

```java
SearchAggregation aggregation = SearchAggregation.builder().fields(Collections.singletonList("brand")).size(3)
        .topHits(TopHitsSpec.builder().size(2)
                .addSort(SortSpec.builder().fieldName("rating").direction(AggDirection.DESC).build())
                .addSort(SortSpec.builder().fieldName("_score").direction(AggDirection.DESC).build()).build())
        .build();
```

```go
aggregation := milvusclient.NewSearchAggregation([]string{"brand"}, 3).
    WithTopHits(milvusclient.NewTopHits(2).
        WithSort("rating", "desc").
        WithSort("_score", "desc"))
```

```rust
let aggregation = SearchAggregation::new()
    .fields(["brand"])
    .size(3)
    .top_hits(TopHitsSpec::new()
        .size(2)
        .add_sort(SortSpec::new().field_name("rating").direction(AggDirection::Desc))
        .add_sort(SortSpec::new().field_name("_score").direction(AggDirection::Desc)));
```

```cpp
milvus::AggregationTopHitsPtr top_hits = std::make_shared<milvus::AggregationTopHits>();
top_hits->WithSize(2).
    WithSorts({
        milvus::AggregationSort("rating", milvus::AggregationDirection::DESC),
        milvus::AggregationSort("_score", milvus::AggregationDirection::DESC),
    });

milvus::SearchAggregationPtr aggregation = std::make_shared<milvus::SearchAggregation>();
aggregation->WithFields({"brand"}).WithSize(3).WithTopHits(top_hits);
```

```javascript
const aggregation = {
  fields: ['brand'],
  size: 3,
  top_hits: {
    size: 2,
    sort: [
      { field_name: 'rating', direction: 'desc' },
      { field_name: '_score', direction: 'desc' },
    ],
  },
};
```

```csharp
// Return and sort representative entities for each selected bucket
var aggregation = new SearchAggregation
{
    Fields = { "brand" },
    Size = 3,
    TopHits = new AggregationTopHits
    {
        // Return up to two entities per bucket
        Size = 2,
        // Apply sort criteria in list order
        Sort =
        {
            new AggregationSort { FieldName = "rating", Direction = AggregationDirection.Desc },
            new AggregationSort { FieldName = "_score", Direction = AggregationDirection.Desc }
        }
    }
};
```

```bash
payload='{
  "collectionName": "product_search_aggregation",
  "data": [[0.11, 0.40, 0.19, 0.64, 0.30]], "annsField": "embedding", "limit": 10,
  "searchParams": {"metric_type": "COSINE", "params": {}},
  "searchAggregation": {"fields": ["brand"], "size": 3, "topHits": {"size": 2, "sort": [{"fieldName": "rating", "direction": "desc"}, {"fieldName": "_score", "direction": "desc"}]}}
}'
search "$payload"
```

<details>

<summary>View a bucket with representative hits</summary>

The following Brand A bucket was captured from the request above and serialized as JSON for readability. In the REST response, each hit carries the primary key under the primary-key field's name (`id` here), the similarity score as `distance`, and the requested output fields flattened onto the hit object.

```json
{
  "count": 2,
  "hits": [
    {
      "brand": "Brand A",
      "category": "running_shoes",
      "color": "black",
      "distance": 0.99976647,
      "id": 1,
      "in_stock": true,
      "name": "Runner A1",
      "price": 129.99,
      "rating": 4.7
    },
    {
      "brand": "Brand A",
      "category": "running_shoes",
      "color": "blue",
      "distance": 0.99970484,
      "id": 2,
      "in_stock": true,
      "name": "Trail A2",
      "price": 139.99,
      "rating": 4.6
    }
  ],
  "key": [
    {
      "fieldId": 103,
      "fieldName": "brand",
      "value": "Brand A"
    }
  ],
  "metrics": {},
  "subGroups": []
}
```

</details>

| Parameter | Purpose |
|---|---|
| `top_hits` | Optional. Configures representative entities for this aggregation level. If omitted, `bucket.hits` is empty and the per-key candidate budget defaults to one. |
| `TopHits.size` | Returns up to two representative entities from each selected bucket and sets the per-key candidate budget to two for the entire aggregation tree. |
| `TopHits.sort` | Orders entities inside each bucket using the listed criteria. |

Configure `top_hits` when the application needs representative entities or when counts and metrics need a wider per-key candidate window. A larger `TopHits.size` increases both the candidate budget and the maximum returned-entry calculation in [Limits](#Limits).

`SearchAggregation.order` sorts buckets, while `TopHits.sort` sorts the retained entities inside each bucket. The sort order does not change which candidates were retained for `count` and metrics. `TopHits.sort` accepts supported comparable scalar field names and the built-in `_score` field, which represents the ANN similarity or distance. Milvus evaluates the `sort` entries from first to last. In this example, it orders products by `rating` from highest to lowest and uses `_score` only when two ratings are equal. Because the setup uses `COSINE`, descending `_score` places the more similar product first.

The fields used by `metrics` or `TopHits.sort` do not have to appear in `output_fields`. Milvus fetches those fields internally, but only fields explicitly listed in `output_fields` are included in each returned hit's `fields` mapping. Primary keys and vector scores remain available through `AggregationHit.pk` and `AggregationHit.score`.

Each returned `AggregationHit` exposes its primary key in `pk`, vector score in `score`, and requested output fields in `fields`.

### Group results at multiple levels

Use nested aggregation when you need one level of buckets inside another. In this example, Milvus creates category buckets first, and then creates brand buckets within each category.

The child aggregation receives only the entities assigned to its parent bucket. `fields` controls the bucket key at each aggregation level, while `sub_aggregation` creates the parent-child hierarchy.

The configuration below creates a category bucket with the key `(running_shoes)`. Within that parent bucket, the child aggregation creates separate brand buckets with keys such as `(Brand A)`, `(Brand B)`, and `(Brand C)`.

```text
Parent bucket key:
(running_shoes)

Child bucket keys:
├── (Brand A)
├── (Brand B)
└── (Brand C)
```

Each level can independently use multiple fields. For example, using `fields=["brand", "color"]` in the child aggregation would create composite child keys such as `(Brand A, black)`.

The following configuration implements this hierarchy:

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
aggregation = SearchAggregation(
    fields=["category"],
    size=2,
    metrics={
        "product_count": {"count": "*"},
        "avg_price": {"avg": "price"},
    },
    order=[{"product_count": "desc"}],
    # highlight-start
    # For each category bucket, group only its entities by brand.
    sub_aggregation=SearchAggregation(
        fields=["brand"],
        size=3,
        metrics={
            "brand_count": {"count": "*"},
            "avg_rating": {"avg": "rating"},
        },
        order=[{"avg_rating": "desc"}],
        top_hits=TopHits(
            size=2,
            sort=[{"rating": "desc"}],
        ),
    ),
    # highlight-end
)
```

```java
SearchAggregation aggregation = SearchAggregation.builder().fields(Collections.singletonList("category")).size(2)
        .addMetric("product_count", MetricSpec.builder().op(MetricOps.COUNT).fieldName("*").build())
        .addMetric("avg_price", MetricSpec.builder().op(MetricOps.AVG).fieldName("price").build())
        .addOrder(OrderSpec.builder().key("product_count").direction(AggDirection.DESC).build())
        .subAggregation(SearchAggregation.builder().fields(Collections.singletonList("brand")).size(3)
                .addMetric("brand_count", MetricSpec.builder().op(MetricOps.COUNT).fieldName("*").build())
                .addMetric("avg_rating", MetricSpec.builder().op(MetricOps.AVG).fieldName("rating").build())
                .addOrder(OrderSpec.builder().key("avg_rating").direction(AggDirection.DESC).build())
                .topHits(TopHitsSpec.builder().size(2).addSort(SortSpec.builder().fieldName("rating").direction(AggDirection.DESC).build()).build()).build())
        .build();
```

```go
aggregation := milvusclient.NewSearchAggregation([]string{"category"}, 2).
    WithMetric("product_count", "count", "*").
    WithMetric("avg_price", "avg", "price").
    WithOrder("product_count", "desc").
    WithSubAggregation(milvusclient.NewSearchAggregation([]string{"brand"}, 3).
        WithMetric("brand_count", "count", "*").
        WithMetric("avg_rating", "avg", "rating").
        WithOrder("avg_rating", "desc").
        WithTopHits(milvusclient.NewTopHits(2).WithSort("rating", "desc")))
```

```rust
let aggregation = SearchAggregation::new()
    .fields(["category"])
    .size(2)
    .add_metric("product_count", MetricSpec::new().op(MetricOp::Count).field_name("*"))
    .add_metric("avg_price", MetricSpec::new().op(MetricOp::Avg).field_name("price"))
    .add_order(OrderSpec::new().key("product_count").direction(AggDirection::Desc))
    .sub_aggregation(
        SearchAggregation::new()
            .fields(["brand"])
            .size(3)
            .add_metric("brand_count", MetricSpec::new().op(MetricOp::Count).field_name("*"))
            .add_metric("avg_rating", MetricSpec::new().op(MetricOp::Avg).field_name("rating"))
            .add_order(OrderSpec::new().key("avg_rating").direction(AggDirection::Desc))
            .top_hits(TopHitsSpec::new()
                .size(2)
                .add_sort(SortSpec::new().field_name("rating").direction(AggDirection::Desc))),
    );
```

```cpp
milvus::SearchAggregationPtr sub = std::make_shared<milvus::SearchAggregation>();
sub->WithFields({"brand"}).
    WithSize(3).
    WithMetrics({
        {"brand_count", milvus::AggregationMetric(milvus::AggregationMetricOp::COUNT, "*")},
        {"avg_rating", milvus::AggregationMetric(milvus::AggregationMetricOp::AVG, "rating")},
    }).
    WithOrders({milvus::AggregationOrder("avg_rating", milvus::AggregationDirection::DESC)});

milvus::AggregationTopHitsPtr top_hits = std::make_shared<milvus::AggregationTopHits>();
top_hits->WithSize(2).WithSorts({milvus::AggregationSort("rating", milvus::AggregationDirection::DESC)});
sub->WithTopHits(top_hits);

milvus::SearchAggregationPtr aggregation = std::make_shared<milvus::SearchAggregation>();
aggregation->WithFields({"category"}).
    WithSize(2).
    WithMetrics({
        {"product_count", milvus::AggregationMetric(milvus::AggregationMetricOp::COUNT, "*")},
        {"avg_price", milvus::AggregationMetric(milvus::AggregationMetricOp::AVG, "price")},
    }).
    WithOrders({milvus::AggregationOrder("product_count", milvus::AggregationDirection::DESC)}).
    WithSubAggregation(sub);
```

```javascript
const aggregation = {
  fields: ['category'],
  size: 2,
  metrics: {
    product_count: { op: 'count', field_name: '*' },
    avg_price: { op: 'avg', field_name: 'price' },
  },
  order: [{ key: 'product_count', direction: 'desc' }],
  sub_aggregation: {
    fields: ['brand'],
    size: 3,
    metrics: {
      brand_count: { op: 'count', field_name: '*' },
      avg_rating: { op: 'avg', field_name: 'rating' },
    },
    order: [{ key: 'avg_rating', direction: 'desc' }],
    top_hits: {
      size: 2,
      sort: [{ field_name: 'rating', direction: 'desc' }],
    },
  },
};
```

```csharp
// For each category bucket, group only its entities by brand
var aggregation = new SearchAggregation
{
    Fields = { "category" },
    Size = 2,
    Metrics =
    {
        ["product_count"] = new AggregationMetricSpec { Op = AggregationMetricOp.Count, FieldName = "*" },
        ["avg_price"] = new AggregationMetricSpec { Op = AggregationMetricOp.Avg, FieldName = "price" }
    },
    Order = { new AggregationOrder { Key = "product_count", Direction = AggregationDirection.Desc } },
    SubAggregation = new SearchAggregation
    {
        Fields = { "brand" },
        Size = 3,
        Metrics =
        {
            ["brand_count"] = new AggregationMetricSpec { Op = AggregationMetricOp.Count, FieldName = "*" },
            ["avg_rating"] = new AggregationMetricSpec { Op = AggregationMetricOp.Avg, FieldName = "rating" }
        },
        Order = { new AggregationOrder { Key = "avg_rating", Direction = AggregationDirection.Desc } },
        TopHits = new AggregationTopHits { Size = 2, Sort = { new AggregationSort { FieldName = "rating", Direction = AggregationDirection.Desc } } }
    }
};
```

```bash
payload='{
  "collectionName": "product_search_aggregation",
  "data": [[0.11, 0.40, 0.19, 0.64, 0.30]], "annsField": "embedding", "limit": 10,
  "searchParams": {"metric_type": "COSINE", "params": {}},
  "searchAggregation": {
    "fields": ["category"], "size": 2,
    "metrics": {"product_count": {"op": "count", "fieldName": "*"}, "avg_price": {"op": "avg", "fieldName": "price"}},
    "order": [{"key": "product_count", "direction": "desc"}],
    "subAggregation": {"fields": ["brand"], "size": 3, "metrics": {"brand_count": {"op": "count", "fieldName": "*"}, "avg_rating": {"op": "avg", "fieldName": "rating"}}, "order": [{"key": "avg_rating", "direction": "desc"}], "topHits": {"size": 2, "sort": [{"fieldName": "rating", "direction": "desc"}]}}
  }
}'
search "$payload"
```

<details>

<summary>View a nested bucket result</summary>

The following serialized excerpt shows the `running_shoes` parent bucket and its Brand B child bucket. The Brand A and Brand C child buckets are omitted for brevity.

```json
{
  "count": 4,
  "hits": [],
  "key": [
    {
      "fieldId": 104,
      "fieldName": "category",
      "value": "running_shoes"
    }
  ],
  "metrics": {
    "avg_price": 137.49,
    "product_count": 4
  },
  "subGroups": [
    {
      "count": 1,
      "hits": [
        {
          "brand": "Brand B",
          "category": "running_shoes",
          "color": "white",
          "distance": 0.99945426,
          "id": 3,
          "in_stock": true,
          "name": "Runner B1",
          "price": 159.99,
          "rating": 4.8
        }
      ],
      "key": [
        {
          "fieldId": 103,
          "fieldName": "brand",
          "value": "Brand B"
        }
      ],
      "metrics": {
        "avg_rating": 4.8,
        "brand_count": 1
      },
      "subGroups": []
    }
  ]
}
```

</details>

The displayed result represents the bucket path `(running_shoes) → (Brand B)`, not a single composite bucket key `(running_shoes, Brand B)`.

Milvus first selects up to two category buckets, ordered by `product_count`. It then runs `sub_aggregation` independently within each selected category and returns up to three brand buckets, ordered by `avg_rating`.

In the output above:

- The root `running_shoes` bucket contains four retained candidates across its child composite keys. Its `metrics` contain the root-level `avg_price` and `product_count` values.
- The root bucket's `sub_groups` list contains the child brand buckets. The displayed Brand B bucket contains one retained candidate and its own `avg_rating` and `brand_count` values.
- The root bucket's `hits` list is empty because the root aggregation does not configure `top_hits`. The Brand B child contains a representative hit because `top_hits` is configured in `sub_aggregation`.

## FAQ

### How accurate are bucket counts and metrics?

Search Aggregation summarizes retained ANN candidates. It does not run a full-collection aggregation.

Candidate retention has two approximation stages. ANN search can omit relevant collection entities, and the grouping stage retains at most the largest `TopHits.size` candidates for each full composite key. If no level configures `top_hits`, this per-key limit is one.

For example, suppose a collection contains 5,000 Brand A products and many are relevant to the vector query. If the aggregation uses `TopHits(size=4)`, the Brand A bucket can retain at most four candidates for a full composite key. Its `count` and metrics describe those retained candidates, not all relevant Brand A products and not all 5,000 collection entities.

Approximation matters most when `order` uses a metric alias. Changes in search recall can change the metric values and therefore change which buckets fit within `SearchAggregation.size`. Nested aggregation can amplify this effect because each child level operates on the entities available in its parent bucket.

If you need exact statistics over every matching entity, use an exact query aggregation workflow instead of Search Aggregation.

### How does Search Aggregation differ from Grouping Search?

Choose based on the application's primary result shape:

| Primary need | Prefer | Response to consume |
|---|---|---|
| Return a standard ranked entity list with fewer repeated values in a grouping field | [Grouping Search](grouping-search.md) | Flat search hits for each query vector |
| Inspect or compare groups as buckets, with keys, counts, metrics, ordering, representative hits, or child buckets | Search Aggregation | `AggregationBucket` objects in `result.agg_buckets` |

Even when Search Aggregation configures `top_hits`, its primary response remains a bucket tree. Grouping Search remains useful when the application already processes ordinary search hits and primarily wants result diversity.

The APIs are mutually exclusive. PyMilvus raises `ParamError` when `search_aggregation` is combined with `group_by_field` or `group_by_fields` in the same request.
