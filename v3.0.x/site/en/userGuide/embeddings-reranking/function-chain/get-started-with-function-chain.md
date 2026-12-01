---
id: get-started-with-function-chain.md
title: "Get Started with Function Chain"
summary: "Build and run an end-to-end L2 Function Chain that combines vector similarity, freshness, and popularity to rerank search results."
beta: Milvus 3.0.0+
---

# Get Started with Function Chain

Suppose you are building an article search that should favor recent and popular articles alongside semantic relevance. Vector search supplies initial candidates and similarity scores, while the collection also stores each article's publication time in `published_at` and a precomputed, higher-is-better popularity score in `popularity`.

In this tutorial, you create a five-article collection, run a baseline vector search to observe pure similarity ranking, and then apply an L2 Function Chain that derives freshness from `published_at`, combines freshness and popularity with vector similarity, and returns the top three reranked articles.

## Prerequisites

Before starting, prepare the following environment:

- A running Milvus instance (accessible at `http://localhost:19530`).
- The Milvus client SDK:

```bash
python -m pip install -U pymilvus
```

## Prepare the sample collection

Connect to Milvus and prepare a disposable collection named `function_chain_quickstart`. Rename `collection_name` if you want to preserve an existing collection with that name:

```python
from datetime import datetime, timedelta, timezone

from pymilvus import DataType, MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)
collection_name = "function_chain_quickstart"

if client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=False,
    enable_dynamic_field=False,
)
schema.add_field("id", DataType.INT64, is_primary=True)
schema.add_field("title", DataType.VARCHAR, max_length=256)
schema.add_field("published_at", DataType.TIMESTAMPTZ)
schema.add_field("popularity", DataType.FLOAT)
schema.add_field("embedding", DataType.FLOAT_VECTOR, dim=2)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name="embedding",
    index_type="FLAT",
    metric_type="COSINE",
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level="Strong",
)
```

Insert five sample articles anchored to a fixed reference timestamp (`2026-01-01T00:00:00Z`) so the freshness scores and ranking order are reproducible on every run. `published_at` supplies the timestamp for freshness calculation, and `popularity` supplies a precomputed score normalized to `[0, 1]`:

```python
REFERENCE_TIME = datetime(2026, 1, 1, tzinfo=timezone.utc)


def iso_timestamp(days_ago: int) -> str:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    return timestamp.isoformat().replace("+00:00", "Z")


articles = [
    {
        "id": 101,
        "title": "Vector search basics",
        "published_at": iso_timestamp(60),
        "popularity": 0.20,
        "embedding": [1.0, 0.0],
    },
    {
        "id": 102,
        "title": "Function chain quickstart",
        "published_at": iso_timestamp(0),
        "popularity": 0.90,
        "embedding": [0.995, 0.1],
    },
    {
        "id": 103,
        "title": "Ranking with multiple signals",
        "published_at": iso_timestamp(30),
        "popularity": 0.80,
        "embedding": [0.98, 0.2],
    },
    {
        "id": 104,
        "title": "Production vector search",
        "published_at": iso_timestamp(10),
        "popularity": 0.95,
        "embedding": [0.8, 0.6],
    },
    {
        "id": 105,
        "title": "Schema design patterns",
        "published_at": iso_timestamp(0),
        "popularity": 0.30,
        "embedding": [0.6, 0.8],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
print(f"insert_count={insert_result['insert_count']}")

client.load_collection(collection_name=collection_name)
```

Confirm that all five entities are inserted:

```plaintext
insert_count=5
```

## Run a baseline search

Retrieve all five articles ranked purely by `COSINE` similarity before applying a function chain:

```python
search_params = {
    "metric_type": "COSINE",
    "params": {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[1.0, 0.0]],
    anns_field="embedding",
    search_params=search_params,
    limit=5,
    output_fields=["title"],
)

for hit in baseline[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

The baseline search returns:

```plaintext
101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
```

ID `101` ranks first because its embedding matches the query vector exactly—even though it is 60 days old with a low popularity score (`0.20`), while ID `102` is nearly as similar (`0.9950`), published at `REFERENCE_TIME`, and much more popular (`0.90`).

## Define and run the L2 function chain

Build an `L2_RERANK` chain (to compare L2 with L0 and L1, see [Function Chain Overview](function-chain-overview.md)) that computes a freshness score from `published_at`, combines `$score`, `freshness`, and `popularity`, sorts candidates by the rewritten `$score`, and retains the top three articles:

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

REFERENCE_TIME_US = int(REFERENCE_TIME.timestamp() * 1_000_000)
DAY_US = int(timedelta(days=1).total_seconds() * 1_000_000)

# highlight-start
multisignal_chain = (
    FunctionChain(
        FunctionChainStage.L2_RERANK,
        name="multisignal_rerank",
    )
    .map(
        "freshness",
        fn.decay(
            col("published_at"),
            function="exp",
            origin=REFERENCE_TIME_US,
            scale=30 * DAY_US,
            offset=0,
            decay=0.5,
        ),
    )
    .map(
        "$score",
        fn.num_combine(
            col("$score"),
            col("freshness"),
            col("popularity"),
            mode="weighted",
            weights=[0.7, 0.2, 0.1],
        ),
    )
    .sort(
        col("$score"),
        desc=True,
        tie_break_col=col("$id"),
    )
    .limit(3)
)
# highlight-end
```

Milvus executes these operators in order:

1. The first `map` evaluates exponential decay on `published_at` (in epoch microseconds) and writes the result to the intermediate variable `freshness`. An article published at `REFERENCE_TIME` receives `1.0`, and the score halves every 30 days away from `REFERENCE_TIME`.
2. The second `map` computes `0.7 × $score + 0.2 × freshness + 0.1 × popularity` and writes the result back to `$score`. Updating `$score` changes scores without reordering candidates.
3. `sort` orders candidates by the rewritten `$score` descending, using `$id` ascending to break ties.
4. `limit(3)` keeps the first three candidates in that order.

For all operator and expression options, see [Function Chain Reference](function-chain-reference.md).

<div class="alert note">

> Weights express relative importance without normalizing inputs. Before combining signals in production, confirm that every signal uses the same direction and a comparable scale—in particular, `COSINE` scores are not guaranteed to fall within `[0, 1]`.

</div>

Pass `multisignal_chain` to the same search request through `function_chains`:

```python
results = client.search(
    collection_name=collection_name,
    data=[[1.0, 0.0]],
    anns_field="embedding",
    search_params=search_params,
    limit=5,
    output_fields=["title"],
    # highlight-next-line
    function_chains=multisignal_chain,
)

for hit in results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

The reranked search returns:

```plaintext
102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
```

## Compare the results

The function chain updates candidate scores, changes the ranking order, and trims the response to three results:

| Rank | Without the chain | Score | With the chain | Score |
| :--- | :--- | :--- | :--- | :--- |
| 1 | ID `101` | 1.0000 | ID `102` | 0.9865 |
| 2 | ID `102` | 0.9950 | ID `103` | 0.8659 |
| 3 | ID `103` | 0.9798 | ID `104` | 0.8137 |
| 4 | ID `104` | 0.8000 | — | — |
| 5 | ID `105` | 0.6000 | — | — |

ID `102` moves to rank one after freshness and popularity contribute to `$score`. ID `104` enters the top three, and `limit(3)` drops the remaining candidates.

Verify that `output_fields=["title"]` controls response projection independently of the fields read by the chain:

```python
first_hit = results[0][0]

print(first_hit["id"], f'{first_hit["distance"]:.4f}', first_hit["entity"])
print("published_at" in first_hit["entity"])
print("popularity" in first_hit["entity"])
print("freshness" in first_hit["entity"])
```

The inspection confirms that neither the chain's input fields nor its intermediate variable appear in `entity`:

```plaintext
102 0.9865 {'title': 'Function chain quickstart'}
False
False
False
```

## Clean up

Drop the sample collection after completing the tutorial:

```python
client.drop_collection(collection_name)
```

## Next steps

- Fuse multi-vector recall and apply post-fusion reranking in [Rerank Hybrid Search with Function Chain](rerank-hybrid-search-with-function-chain.md).
- Score tabular features at L0 in [Rerank with XGBoost](rerank-with-xgboost.md).
- Compare approaches and convert existing rankers in [Choose Between Function Chain and Rerank Functions](choose-between-function-chain-and-rerank-functions.md).
- Consult [Function Chain Reference](function-chain-reference.md) for all supported stages (`L0_RERANK`, `L1_RERANK`, `L2_RERANK`), hybrid search `merge`, built-in expressions (`decay`, `num_combine`, `round_decimal`, `rerank_model`, `xgboost`), and compatibility rules.
- Read [Function Chain Overview](function-chain-overview.md) to understand how Function Chain runs across QueryNodes and Proxy.
