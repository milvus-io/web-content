---
id: alter-external-collection-schema.md
title: "Alter External Collection Schema"
summary: "Learn how to expose an additional field from an external data source in an existing external collection."
beta: Milvus 3.0.x
---

# Alter External Collection Schema

External data sources often evolve after you create an external collection. For example, a lakehouse table that already stores embeddings might later include a new scalar field, such as a score, category, or timestamp, that you want to return in query results or use in filters.

Instead of recreating the external collection or copying the source data into Milvus, add a Milvus field that maps to the existing field in the external data source. After adding the field, refresh the external collection so the new field can be used in queries and searches. You can also add a subfield to an existing StructArray field to expose a child column that the source data provides.

## Limits

- External collections currently support adding fields after creation. Other schema changes, such as dropping fields, renaming fields, changing field data types, changing vector dimensions, or remapping `external_field`, are not supported.
- You can only add a field that is backed by a column in the external data source. This operation maps an existing external field to a Milvus field. It does not create a new field in the external data source or backfill source data. You may declare the field before the source data provides the column. For an added StructArray subfield, the refresh validates every source file for a compatible child column before publishing the mapping and fails otherwise. For an added top-level field, the refresh validates only the first source file: ensure that every source file contains a compatible top-level column before you refresh, because a refresh can create new segments in which only the first carries data for the added field.
- You can add a precomputed sparse vector field to an existing external collection: declare it nullable, map it to the source column with `external_field`, and refresh the collection. You cannot add a BM25 function and its output field after creation, although an external collection can define a BM25 function and its sparse output field when it is created (for example, in the Parquet format).
- Adding a whole StructArray field to an existing external collection is supported only in collections that use the `milvus-table` format, starting in Milvus 3.0.7. The field does not need to exist in the source snapshot yet: you can declare it ahead of the source data, and the refresh binds it to the source column and validates the source files. External collections in other formats do not support adding a whole StructArray field: define it in the collection schema when you create the collection. For details, see [Add a whole StructArray field](#Add-a-whole-StructArray-field).
- Starting in Milvus 3.0.8, external collections that use the `parquet`, `lance-table`, `vortex`, or `iceberg-table` format also support adding a subfield to an existing StructArray field (`milvus-table` has supported this since Milvus 3.0.7). Adding a subfield follows the same rules as in managed collections: use the `structArray[subfield]` path as the field name, declare the subfield nullable, and map it to the source child with the same name. Subfield renaming is not supported. For details, see [Add a subfield to an existing StructArray field](#Add-a-subfield-to-an-existing-StructArray-field).

## Add a field

Before adding a field to an external collection, verify that the field already exists in the external data source. Then call `add_collection_field()` to expose that field in Milvus by setting `external_field` to the field name in the external data source. Set `data_type` to the Milvus data type that matches the field in the external data source. For example, if the mapped field stores double-precision values, use `DataType.DOUBLE`.

Unlike managed collections, values for the added field are read from the external data source after you refresh the external collection.

### Add a scalar field

Use `add_collection_field()` to add a scalar field when you want to return the field in query results or use it in filters. The following example adds a `score` field that maps to the `score` field in the external data source.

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

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)

client.add_collection_field(
    collection_name="product_embeddings",
    field_name="score",
    data_type=DataType.DOUBLE,
    nullable=True,
    # highlight-next-line
    external_field="score",
)
```

```java
// Note: milvus-sdk-java does not support adding a field to an
// external collection as of v3.0.10 (addCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```go
// Note: The Go SDK does not support adding a field to an external
// collection as of client/v3.0.0 (AddCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```rust
use milvus::v2 as sdk;
use milvus::v2::error::Result;
use milvus::v2::prelude::*;

let client = ClientV2::new(
    &ConnectConfig::new()
        .uri("http://localhost:19530")
        .token("root:Milvus"),
).await?;

client.add_collection_field(
    sdk::request::collection::AddCollectionFieldRequest::builder()
        .collection_name("product_embeddings")
        .field(
            sdk::FieldSchema::new()
                .name("score")
                .data_type(sdk::DataType::Double)
                .nullable(true)
                .external_field("score"),
        )
        .build()?,
).await?;
```

```cpp
// Note: milvus-sdk-cpp does not support adding a field to an external
// collection as of v3.0.3 (AddCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```javascript
const { MilvusClient, DataType } = require("@zilliz/milvus2-sdk-node");

const address = "http://localhost:19530";
const token = "root:Milvus";
const client = new MilvusClient({address, token});

await client.addCollectionField({
   collection_name: 'product_embeddings',
   field: {
     name: 'score',
     data_type: DataType.Double,
     nullable: true,
     external_field: 'score',
   },
 });
```

```csharp
// Note: milvus-sdk-csharp does not support adding a field to an external
// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the
// external_field mapping).
```

```bash
# Note: The RESTful API does not support adding a field to an external
# collection (POST /v2/vectordb/collections/fields/add routes through
# AlterCollectionSchema, which rejects external collections). This applies
# to external collections in formats other than milvus-table. To add a
# StructArray field to a milvus-table external collection, use
# POST /v2/vectordb/collections/struct_fields/add instead. See
# Add a StructArray field for details.
```

In this example, `score` is the Milvus field name and `external_field="score"` maps it to the `score` field in the external data source. Set `nullable=True` because the field is added after the collection has already been created.

### Add a vector field

You can also add a vector field if the external data source already contains the vector values. Set the vector `data_type` and `dim` to match the vector field in the external data source.

The following example adds a dense vector field named `image_embedding_v2`.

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
client.add_collection_field(
    collection_name="product_embeddings",
    field_name="image_embedding_v2",
    data_type=DataType.FLOAT_VECTOR,
    dim=768,
    nullable=True,
    # highlight-next-line
    external_field="image_embedding_v2",
)
```

```java
// Note: milvus-sdk-java does not support adding a field to an
// external collection as of v3.0.10 (addCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```go
// Note: The Go SDK does not support adding a field to an external
// collection as of client/v3.0.0 (AddCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```rust
client.add_collection_field(
    sdk::request::collection::AddCollectionFieldRequest::builder()
        .collection_name("product_embeddings")
        .field(
            sdk::FieldSchema::new()
                .name("image_embedding_v2")
                .data_type(sdk::DataType::FloatVector)
                .dimension(768)
                .nullable(true)
                .external_field("image_embedding_v2"),
        )
        .build()?,
).await?;
```

```cpp
// Note: milvus-sdk-cpp does not support adding a field to an external
// collection as of v3.0.3 (AddCollectionField() routes through
// AlterCollectionSchema, which rejects external collections).
```

```javascript
await client.addCollectionField({
   collection_name: 'product_embeddings',
   field: {
     name: 'image_embedding_v2',
     data_type: DataType.FloatVector,
     dim: 768,
     nullable: true,
     external_field: 'image_embedding_v2',
   },
 });
```

```csharp
// Note: milvus-sdk-csharp does not support adding a field to an external
// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the
// external_field mapping).
```

```bash
# Note: The RESTful API does not support adding a field to an external
# collection (POST /v2/vectordb/collections/fields/add routes through
# AlterCollectionSchema, which rejects external collections). This applies
# to external collections in formats other than milvus-table.
```

If you plan to run vector search on the added vector field, create an index for the field before refreshing the external collection.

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
    field_name="image_embedding_v2",
    index_type="AUTOINDEX",
    metric_type="COSINE",
)

client.create_index(
    collection_name="product_embeddings",
    index_params=index_params,
)
```

```java
import io.milvus.v2.client.ConnectConfig;
import io.milvus.v2.client.MilvusClientV2;
import io.milvus.v2.common.IndexParam;
import io.milvus.v2.service.index.request.CreateIndexReq;
import java.util.Collections;
import io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
import io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;

ConnectConfig connectConfig = ConnectConfig.builder()
        .uri("http://localhost:19530")
        .token("root:Milvus")
        .build();
MilvusClientV2 client = new MilvusClientV2(connectConfig);

IndexParam indexParam = IndexParam.builder()
        .fieldName("image_embedding_v2")
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
client.createIndex(CreateIndexReq.builder()
        .collectionName("product_embeddings")
        .indexParams(Collections.singletonList(indexParam))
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
    Address: "http://localhost:19530",
    APIKey:  "root:Milvus",
})
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
defer client.Close(ctx)

_, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption(
    "product_embeddings", "image_embedding_v2",
    index.NewAutoIndex(index.MetricType(entity.COSINE))))
if err != nil {
    fmt.Println(err.Error())
    // handle error
}
```

```rust
client.create_index(
    sdk::request::index::CreateIndexRequest::builder()
        .collection_name("product_embeddings")
        .index_param(
            sdk::IndexParam::new()
                .field_name("image_embedding_v2")
                .index_type(sdk::IndexType::AutoIndex)
                .metric_type(sdk::MetricType::Cosine),
        )
        .build()?,
).await?;
```

```cpp
#include 
#include "milvus/MilvusClientV2.h"

auto client = milvus::MilvusClientV2::Create();
auto status = client->Connect(milvus::ConnectParam("http://localhost:19530").WithToken("root:Milvus"));
if (!status.IsOk()) {
    std::cout CreateIndex(milvus::CreateIndexRequest()
                                 .WithCollectionName("product_embeddings")
                                 .AddIndex(std::move(index_desc)));
if (!status.IsOk()) {
    std::cout RefreshExternalCollection(request, response);
if (!status.IsOk()) {
    std::cout << status.Message() << std::endl;
}
```

```javascript
await client.refreshExternalCollection({
   collection_name: 'product_embeddings',
 });
```

```csharp
RefreshExternalCollectionResp resp = await client.RefreshExternalCollectionAsync(
    new RefreshExternalCollectionReq
    {
        CollectionName = "product_embeddings"
    });
```

```bash
export CLUSTER_ENDPOINT="http://localhost:19530"
export TOKEN="root:Milvus"

curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/jobs/external_collection/refresh" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "product_embeddings"
}' 
```

<div class="alert note">

If the external collection is loaded, release and reload it after the refresh completes so the added field becomes queryable.

</div>

## Add a StructArray field

You can extend the StructArray schema of an external collection after creation in two ways, depending on the source format:

- **Add a whole StructArray field** by mapping it to a StructArray field in the source snapshot schema through `external_field`. This is supported only in `milvus-table` external collections, starting in Milvus 3.0.7.
- **Add a subfield to an existing StructArray field** by using the `structArray[subfield]` path as the field name. The subfield maps to the source child with the same name and must be nullable. Starting in Milvus 3.0.8, this is supported in external collections that use the `parquet`, `lance-table`, `vortex`, or `iceberg-table` format, in addition to `milvus-table`.

### Add a whole StructArray field

In a `milvus-table` external collection, you can add a whole StructArray field after creation, starting in Milvus 3.0.7, by mapping it to a StructArray field in the source snapshot schema through `external_field`. The field does not need to exist in the source snapshot yet: you can declare it ahead of the source data. At refresh time, the refresh binds the field to the source column and validates the source files; if the source snapshot still does not provide the column, the refresh job fails and the previous revision stays live. After the field is added, refresh the external collection and release and reload it, as described above.

The following example adds a whole StructArray field named `extra` that maps to the `extra` field in the source snapshot.

<div class="multipleCode">
    <a href="#bash">cURL</a>
</div>

```bash
curl --request POST \
--url "${CLUSTER_ENDPOINT}/v2/vectordb/collections/struct_fields/add" \
--header "Authorization: Bearer ${TOKEN}" \
--header "Content-Type: application/json" \
-d '{
    "collectionName": "snapshot_external_collection",
    "schema": {
        "fieldName": "extra",
        "dataType": "Array",
        "elementDataType": "Struct",
        "externalField": "extra",
        "nullable": true,
        "fields": [
            {"fieldName": "weight", "dataType": "Array", "elementDataType": "Double", "elementTypeParams": {"max_capacity": "8"}}
        ]
    }
}'
```

### Add a subfield to an existing StructArray field

Starting in Milvus 3.0.8, external collections backed by Parquet, Lance, Vortex, and Iceberg sources support adding a subfield to a StructArray field that already exists in the collection schema. The `milvus-table` format has supported this since Milvus 3.0.7.

As in managed collections, call `add_collection_field()` with the `structArray[subfield]` path as the field name and declare the subfield nullable. The subfield reads the source child with the same name under the mapped source column of the parent StructArray field. In external collections that use a format other than `milvus-table`, set `external_field` on the new subfield to either the child column name or its full path `parent_external_field[child]`. Omitting `external_field` also resolves the mapping to the same-named child of the parent's source column. Subfield renaming is not supported. On the RESTful API, use `POST /v2/vectordb/collections/fields/add` with the same bracket path as the field name (e.g. `metadata[tag]`) and set `externalField` to the source child column. The RESTful request has no SDK conveniences, so declare the subfield type explicitly: set `dataType` to `Array` with `elementDataType` set to the child data type (e.g. `VarChar`), and set `elementNullable` to `true`. Omit `nullable`: the server takes the subfield's row-level nullability from the parent StructArray field, and rejects a request that sets `nullable` on a subfield of a non-nullable parent.

In a `milvus-table` external collection, the subfield does not need to exist in the source snapshot yet either: you can declare it ahead of the source data, and the refresh binds it to the source child and validates the source files, failing if the source does not provide the child column. The following example adds a `tag` subfield to the existing `metadata` StructArray field.

<div class="multipleCode">
    <a href="#python">Python</a>
</div>

```python
client.add_collection_field(
    collection_name="snapshot_external_collection",
    field_name="metadata[tag]",
    data_type=DataType.VARCHAR,
    max_length=64,
    nullable=True,
)
```

After the subfield is added, refresh the external collection and release and reload it, as described above.

In external collections that use other formats, the child column can arrive later with a source refresh: the schema change succeeds even if the source does not provide the column yet. The following example adds a nullable `tag` subfield of type `VARCHAR` to the existing `metadata` StructArray field of an external collection backed by a Parquet source.

<div class="multipleCode">
    <a href="#python">Python</a>
</div>

```python
client.add_collection_field(
    collection_name="product_embeddings",
    field_name="metadata[tag]",
    data_type=DataType.VARCHAR,
    max_length=64,
    nullable=True,
    # highlight-next-line
    external_field="tag",
)
```

Here, `metadata[tag]` is the Milvus subfield path and `external_field="tag"` maps it to the child column `tag` under the source column that the `metadata` StructArray field maps to. If the parent is mapped to a renamed source column, such as `doc_meta`, the mapping resolves to `doc_meta[tag]`, and the source must provide `tag` under `doc_meta`. Until a successful refresh publishes the new mapping, queries and searches that reference `metadata[tag]` fail with an error asking you to refresh the external collection and reload it, while the existing subfields of `metadata` keep working.

Make the new subfield queryable as follows:

1. Refresh the external collection as described above. Before publishing a new revision, the refresh validates every source file against the StructArray schema. If a source file does not contain the child column, or its data type is incompatible with the declared subfield, the refresh job fails and reports the reason, and the previous revision stays live: existing subfields keep working, and you can fix the source data and refresh again. When the source files of a retained segment already contain the child column, the refresh only updates the field bindings of that segment.
2. Release and reload the collection if it is loaded, as described above, so the updated revision becomes visible.

<div class="alert note">

If you plan to run vector search on a vector subfield, such as an `ArrayOfVector` subfield, create an index for it after the refresh succeeds and before reloading the collection.

</div>

For `parquet`, `lance-table`, `vortex`, and `iceberg-table` external collections, adding a whole StructArray field is still not supported: define the StructArray field in the collection schema when you create the collection. For details, see [Use a StructArray field in an external collection](create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307).