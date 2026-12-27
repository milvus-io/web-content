---
id: rerank-with-xgboost.md
title: "Rerank with XGBoost"
summary: "Register a trained UBJ XGBoost model as a file resource and use it in a Function Chain to rerank search candidates on QueryNode."
beta: Milvus 3.0.0+
---

# Rerank with XGBoost

Recommendation and learning-to-rank pipelines often recall candidates by vector similarity and then score them with a tabular gradient-boosted decision tree model over scalar business features such as price, click-through rate, or popularity. With Function Chain, Milvus evaluates your trained XGBoost model directly inside QueryNode during search, avoiding an external re-query and rerank round trip.

This guide shows how to export an XGBoost model in UBJ format, register it as a [file resource](manage-file-resources.md), and use it to rerank search candidates.

## Limits

Before deploying an XGBoost model for Function Chain reranking, verify that your model and schema satisfy the following constraints:

- **Model format**: Universal Binary JSON (**UBJ**, `.ubj`) only. JSON and legacy binary XGBoost formats are not supported.
- **Booster and trees**: Supports `gbtree` with `num_parallel_tree=1` and numeric feature splits only. Categorical splits, `gblinear`, and `dart` are rejected.
- **Supported objectives**: Supports `reg:squarederror` and `binary:logistic` only.
- **Feature fields**: Positional numeric scalar fields only (`INT8`, `INT16`, `INT32`, `INT64`, `FLOAT`, `DOUBLE`). Argument count and order must match the trained model. Literal arguments are not supported. `NULL` feature values are evaluated as missing (`NaN`) and follow each node's trained default split direction.
- **Stage availability**: `fn.xgboost(...)` runs at `L0_RERANK` (per-segment scoring on QueryNode) and is unavailable at `L2_RERANK` because Proxy does not synchronize file resources. If you are new to L0, L1, and L2 stages, see [Function Chain Overview](function-chain-overview.md).

## Prerequisites

Prepare the following setup for exporting and registering the model file:

- Remote object storage configured for [file resources](manage-file-resources.md), along with your bucket name and `rootPath` prefix (for example, `minio.bucketName` and `minio.rootPath`).
- Python packages for training a sample UBJ model, uploading it to S3/MinIO, and calling the client SDK:

```bash
python -m pip install -U pymilvus xgboost minio numpy
```

## Train and export a UBJ model

Train a small `binary:logistic` XGBoost model over two numeric features (`price_score` and `popularity`) and save it in `.ubj` format. The feature order used during training (`[price_score, popularity]`) defines the exact positional order you pass to `fn.xgboost(...)` at search time:

```python
import numpy as np
import xgboost as xgb

X_train = np.array(
    [
        [0.10, 0.15],
        [0.20, 0.25],
        [0.35, 0.20],
        [0.45, 0.70],
        [0.65, 0.35],
        [0.72, 0.68],
        [0.85, 0.85],
        [0.95, 0.92],
    ],
    dtype=np.float32,
)
y_train = np.array([0.0, 0.0, 0.2, 0.4, 0.6, 0.8, 0.95, 1.0], dtype=np.float32)

dtrain = xgb.DMatrix(X_train, label=y_train)
booster = xgb.train(
    params={
        "booster": "gbtree",
        "objective": "binary:logistic",
        "max_depth": 2,
        "min_child_weight": 0.1,
        "eta": 0.5,
        "base_score": 0.5,
    },
    dtrain=dtrain,
    num_boost_round=6,
)

# highlight-next-line
booster.save_model("product_ranker.ubj")
```

## Upload and register the model as a file resource

Upload `product_ranker.ubj` to the object store bucket used by Milvus, then register the object key with `add_file_resource()`.

Replace the MinIO endpoint, credentials, bucket name, and `remote_path` prefix to match your deployment's object-storage configuration. The object key must be a complete key starting with the `file_resource` subdirectory of your configured `rootPath` — for a deployment with `rootPath: file`, that means `file/file_resource/...` — and the model file must not exceed the 64 MiB registration cap (`common.fileResource.maxFileSize`). See [Manage File Resources](manage-file-resources.md) for the full object-key prefix rules:

```python
from pathlib import Path
from minio import Minio
from pymilvus import MilvusClient

# 1. Upload the UBJ file to the object store configured for your deployment.
minio_client = Minio(
    "localhost:9000",
    access_key="minioadmin",
    secret_key="minioadmin",
    secure=False,
)
bucket_name = "milvus-bucket"
remote_path = "file/file_resource/xgboost/product_ranker.ubj"

minio_client.fput_object(bucket_name, remote_path, str(Path("product_ranker.ubj")))

# 2. Register the uploaded object as a named file resource.
client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)
resource_name = "product_xgb_ranker"

# highlight-start
client.add_file_resource(
    name=resource_name,
    path=remote_path,
)
# highlight-end
```

`add_file_resource()` validates synchronously that the object exists at `remote_path` in the configured bucket. QueryNodes lazily load the UBJ model into an in-memory cache on the first search request that references `product_xgb_ranker`.

## Run L0 reranking with `fn.xgboost`

Consider a four-product catalog where product `1` (`Budget cable`) matches the query vector `[1.0, 0.0]` exactly but has low `price_score` (`0.15`) and `popularity` (`0.20`), whereas products `2` (`Flagship headphones`) and `4` (`Studio microphone`) have much higher feature scores and product `3` (`Travel adapter`) sits in the middle.

Create the collection, insert the four products, and rerank the recalled candidates at `L0_RERANK`:

```python
from pymilvus import DataType, FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

collection_name = "function_chain_xgboost_demo"
if client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(auto_id=False, enable_dynamic_field=False)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("title", DataType.VARCHAR, max_length=256)
schema.add_field("price_score", DataType.FLOAT)
schema.add_field("popularity", DataType.FLOAT)
schema.add_field("embedding", DataType.FLOAT_VECTOR, dim=2)

index_params = client.prepare_index_params()
index_params.add_index(field_name="embedding", index_type="FLAT", metric_type="COSINE")

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level="Strong",
)

products = [
    {"id": 1, "title": "Budget cable", "price_score": 0.15, "popularity": 0.20, "embedding": [1.0, 0.0]},
    {"id": 2, "title": "Flagship headphones", "price_score": 0.90, "popularity": 0.88, "embedding": [0.95, 0.31]},
    {"id": 3, "title": "Travel adapter", "price_score": 0.50, "popularity": 0.65, "embedding": [0.90, 0.44]},
    {"id": 4, "title": "Studio microphone", "price_score": 0.75, "popularity": 0.72, "embedding": [0.80, 0.60]},
]

client.insert(collection_name=collection_name, data=products)
client.load_collection(collection_name=collection_name)

# highlight-start
xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name="xgb_product_rerank").map(
    "$score",
    fn.xgboost(
        col("price_score"),
        col("popularity"),
        model_resource=resource_name,
        output="default",
    ),
)
# highlight-end

results = client.search(
    collection_name=collection_name,
    data=[[1.0, 0.0]],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    limit=4,
    output_fields=["title"],
    # highlight-next-line
    function_chains=xgb_chain,
)

for hit in results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

Expected output (matching the local `binary:logistic` probabilities):

```plaintext
2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
```

Product `1` drops from first place (on pure vector similarity) to fourth, while products `2` and `4` move to the top two based on their predicted `binary:logistic` probabilities.

Because `xgb_chain` runs at `L0_RERANK`, Milvus automatically sorts each segment's candidates by the XGBoost-predicted `$score` descending (with `$id` ascending as tie-breaker) before segment reduction. You do not add a `sort` operator at L0.

<div class="alert note">

> You can also pass `col("$score")` as one of the positional features to `fn.xgboost(...)` if your model was trained with the vector similarity score as an input feature. Keep the exact feature position used during training.

</div>

## Choose between `default` and `raw` output

Set the `output` parameter based on whether downstream scoring expects transformed probabilities or raw tree margins:

| `output` | `binary:logistic` | `reg:squarederror` |
| :--- | :--- | :--- |
| `"default"` (default) | Applies the sigmoid transform and returns a probability in `(0, 1)`. | Returns the raw regression prediction. |
| `"raw"` | Returns the raw log-odds margin before sigmoid. | Returns the raw regression prediction. |

To inspect raw tree margins instead of sigmoid probabilities, set `output="raw"`:

```python
xgb_raw_chain = FunctionChain(FunctionChainStage.L0_RERANK, name="xgb_raw_margin").map(
    "$score",
    fn.xgboost(
        col("price_score"),
        col("popularity"),
        model_resource=resource_name,
        # highlight-next-line
        output="raw",
    ),
)

raw_results = client.search(
    collection_name=collection_name,
    data=[[1.0, 0.0]],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    limit=4,
    output_fields=["title"],
    function_chains=xgb_raw_chain,
)

for hit in raw_results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

Expected output (raw log-odds margins before sigmoid):

```plaintext
2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
```

The ranking order stays identical because sigmoid is monotonic, while the returned scores reflect raw log-odds margins (positive for higher-ranked products, negative for lower-ranked ones).

## Update or remove a model resource

To roll out a retrained UBJ model without restarting QueryNodes, upload the new `.ubj` object to a new object key and register it under a new `model_resource` name (or remove and re-add the resource name). QueryNodes evict stale cached model handles automatically when file resources synchronize.

Remove a model resource after no active searches reference it:

```python
client.remove_file_resource(name=resource_name)
```

## Clean up

Drop the sample collection and remove the sample file resource when finished:

```python
client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
```

## Next steps

- Review all `fn.xgboost` parameters and stage rules in [Function Chain Reference](function-chain-reference.md).
- Combine L0 XGBoost scoring with top-level fusion in [Rerank Hybrid Search with Function Chain](rerank-hybrid-search-with-function-chain.md).
- Manage remote file resources across deployments in [Manage File Resources](manage-file-resources.md).
