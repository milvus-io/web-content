---
id: rerank-hybrid-search-with-function-chain.md
title: "Rerank Hybrid Search with Function Chain"
summary: "Fuse multi-vector hybrid search results with Function Chain, apply post-fusion multi-signal reranking, and rescore individual recall paths."
beta: Milvus 3.0.3+
---

# Rerank Hybrid Search with Function Chain

In [hybrid search](multi-vector-search.md), each sub-search retrieves candidates from a different vector field. Standalone rankers such as Weighted Ranker or RRF Ranker can fuse those candidate sets, but they cannot apply additional scoring steps after fusion or rescore individual recall paths before fusion.

This guide shows how to use Function Chain in hybrid search to fuse candidates across sub-searches, rerank the fused results with business signals such as freshness and popularity, and optionally rescore individual recall paths before fusion.

## Limits

Before configuring Function Chain for hybrid search, review the following rules (if you are new to L0, L1, and L2 stages, see [Function Chain Overview](function-chain-overview.md)):

- **Top-level chain (`L2_RERANK`, post-recall fusion in Proxy)**: `hybrid_search()` accepts at most one top-level `L2_RERANK` chain, and its first (and only) `merge` operator must appear at index `0`.
- **Sub-search chains (`L0_RERANK` / `L1_RERANK`, per-recall scoring on QueryNode)**: Each `AnnSearchRequest` accepts `L0_RERANK` and/or `L1_RERANK` chains only (`L2_RERANK` and `merge` are rejected inside sub-searches). Intermediate variables do not carry across sub-searches or into the top-level L2 chain.
- **Mutual exclusion**: Top-level `function_chains` cannot be combined with a legacy `ranker` or `function_score`. Per-sub-search L0/L1 chains can coexist with a legacy top-level `ranker` or a top-level L2 `function_chains`, but not with top-level `function_score`.

## Prepare a multi-vector collection

Consider an article search that retrieves candidates across two vector fields—`title_vec` (headline semantics) and `body_vec` (full-text semantics)—while also storing `published_at` and a normalized `popularity` score in `[0, 1]`.

In the four-article sample below:

- Article `101` matches the `title_vec` query exactly (`[1.0, 0.0]`), but has a weak `body_vec` match, is 60 days old, and has low popularity (`0.20`).
- Article `102` is strong on both vectors, published at `REFERENCE_TIME`, and highly popular (`0.90`).
- Article `103` is balanced across both vectors, 15 days old, and popular (`0.80`).
- Article `104` matches the `body_vec` query exactly (`[1.0, 0.0]`), is 5 days old, and has the highest popularity (`0.95`).

Connect to Milvus, create the collection, and insert the four articles:

```python
from datetime import datetime, timedelta, timezone

from pymilvus import DataType, MilvusClient

client = MilvusClient(
    uri="http://localhost:19530",
    token="root:Milvus",
)
collection_name = "function_chain_hybrid_demo"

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
schema.add_field("title_vec", DataType.FLOAT_VECTOR, dim=2)
schema.add_field("body_vec", DataType.FLOAT_VECTOR, dim=2)

index_params = client.prepare_index_params()
index_params.add_index(field_name="title_vec", index_type="FLAT", metric_type="COSINE")
index_params.add_index(field_name="body_vec", index_type="FLAT", metric_type="COSINE")

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level="Strong",
)

REFERENCE_TIME = datetime(2026, 1, 1, tzinfo=timezone.utc)


def iso_timestamp(days_ago: int) -> str:
    return (REFERENCE_TIME - timedelta(days=days_ago)).isoformat().replace("+00:00", "Z")


articles = [
    {
        "id": 101,
        "title": "Vector search basics",
        "published_at": iso_timestamp(60),
        "popularity": 0.20,
        "title_vec": [1.0, 0.0],
        "body_vec": [0.4, 0.9165],
    },
    {
        "id": 102,
        "title": "Hybrid search with function chains",
        "published_at": iso_timestamp(0),
        "popularity": 0.90,
        "title_vec": [0.95, 0.3122],
        "body_vec": [0.98, 0.1990],
    },
    {
        "id": 103,
        "title": "Multi-signal ranking patterns",
        "published_at": iso_timestamp(15),
        "popularity": 0.80,
        "title_vec": [0.85, 0.5268],
        "body_vec": [0.92, 0.3919],
    },
    {
        "id": 104,
        "title": "Production indexing checklist",
        "published_at": iso_timestamp(5),
        "popularity": 0.95,
        "title_vec": [0.6, 0.8],
        "body_vec": [1.0, 0.0],
    },
]

client.insert(collection_name=collection_name, data=articles)
client.load_collection(collection_name=collection_name)
```

## Fuse sub-searches and apply post-fusion reranking

Define two `AnnSearchRequest` sub-searches—one over `title_vec` and one over `body_vec`—and pass a top-level `L2_RERANK` chain that starts with `merge` and then incorporates freshness and popularity:

```python
from pymilvus import AnnSearchRequest, FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

REFERENCE_TIME_US = int(REFERENCE_TIME.timestamp() * 1_000_000)
DAY_US = int(timedelta(days=1).total_seconds() * 1_000_000)

req_title = AnnSearchRequest(
    data=[[1.0, 0.0]],
    anns_field="title_vec",
    param={"metric_type": "COSINE", "params": {}},
    limit=4,
)

req_body = AnnSearchRequest(
    data=[[1.0, 0.0]],
    anns_field="body_vec",
    param={"metric_type": "COSINE", "params": {}},
    limit=4,
)

# highlight-start
hybrid_l2_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="hybrid_fresh_popular")
    .merge("weighted", weights=[0.6, 0.4], norm_score=True)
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
    .map("$score", fn.round_decimal(col("$score"), decimal=4))
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(3)
)
# highlight-end

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=3,
    output_fields=["title"],
    # highlight-next-line
    function_chains=hybrid_l2_chain,
)

for hit in results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

Expected output:

```plaintext
102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
```

Article `102` ranks first because it combines strong title/body relevance with maximum freshness and high popularity. Article `104` climbs ahead of `103` due to its 5-day recency and highest popularity (`0.95`), while article `101`—despite an exact `title_vec` match—drops out of the top three because it is 60 days old and has low popularity.

The chain executes in order after both sub-searches complete:

1. `merge("weighted", weights=[0.6, 0.4], norm_score=True)` deduplicates candidates across `req_title` and `req_body` and writes the initial fused score to `$score`.
2. The first `map` computes `freshness` from `published_at`.
3. The second `map` combines the fused `$score`, `freshness`, and `popularity`, and the third `map` rounds `$score` to four decimal places.
4. `sort` orders candidates by the final `$score` descending (tie-broken by `$id` ascending), and `limit(3)` retains the top three results.

<div class="alert note">

> If you omit `limit(...)` from a top-level hybrid L2 chain, Milvus applies the `limit` and `offset` from `hybrid_search()`. When you include an explicit L2 `limit(...)`, that operator controls final pagination.

</div>

## Choose a merge strategy

Select the `merge` strategy based on whether your sub-searches share comparable score distributions:

| Strategy | When to choose it |
| :--- | :--- |
| `"rrf"` | Sub-searches use different metrics or incompatible score scales (such as dense `COSINE` and sparse `BM25`) where rank position matters more than raw score magnitude. |
| `"weighted"` | Raw similarity scores are meaningful and you want explicit per-path weights. |
| `"max"`, `"sum"`, `"avg"` | You want equal-weight score aggregation across sub-searches without per-path weights. |

For example, switching to rank-based Reciprocal Rank Fusion without post-fusion business signals changes the ranking dramatically:

```python
rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="hybrid_rrf")
    # highlight-next-line
    .merge("rrf", k=60, weights=[0.7, 0.3])
    .map("$score", fn.round_decimal(col("$score"), decimal=4))
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(3)
)

rrf_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=3,
    output_fields=["title"],
    function_chains=rrf_chain,
)

for hit in rrf_results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

Expected output:

```plaintext
101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
```

Without freshness or popularity adjustments, rank-based RRF puts article `101` back in first place because it ranks #1 in the higher-weighted `title_vec` path (`0.7`).

For full parameter ranges and defaults for every `merge` strategy, see [Function Chain Reference](function-chain-reference.md).

## Rescore individual sub-searches at L0 or L1

When one recall path needs its own early scoring or candidate trimming before fusion, attach an `L0_RERANK` or `L1_RERANK` chain directly to that `AnnSearchRequest`.

The example below folds `popularity` into `req_title` at `L0_RERANK` while leaving `req_body` unchanged, then fuses both paths at top-level `L2_RERANK` with no post-fusion `map` steps:

```python
# highlight-start
title_l0_chain = FunctionChain(FunctionChainStage.L0_RERANK, name="title_popularity_l0").map(
    "$score",
    fn.num_combine(
        col("$score"),
        col("popularity"),
        mode="weighted",
        weights=[0.8, 0.2],
    ),
)

req_title_with_l0 = AnnSearchRequest(
    data=[[1.0, 0.0]],
    anns_field="title_vec",
    param={"metric_type": "COSINE", "params": {}},
    limit=4,
    function_chains=title_l0_chain,
)
# highlight-end

fusion_only_l2 = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="weighted_fusion")
    .merge("weighted", weights=[0.6, 0.4], norm_score=True)
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(3)
)

sub_chain_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title_with_l0, req_body],
    limit=3,
    output_fields=["title"],
    function_chains=fusion_only_l2,
)

for hit in sub_chain_results[0]:
    print(hit["id"], f'{hit["distance"]:.4f}', hit["entity"]["title"])
```

Expected output:

```plaintext
102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
```

Scoring `req_title` by `popularity` at L0 lowers article `101` before fusion even runs, dropping it out of the top three without adding any post-fusion `map` operator. Because no post-fusion freshness decay is applied here, article `103` stays ahead of `104`.

When a sub-search chain rewrites `$score`, Milvus preserves the rewritten score into top-level fusion rather than re-normalizing it as an unmodified distance metric. Intermediate variables created in a sub-search chain do not carry over to other sub-searches or to the top-level L2 chain.

## Clean up

Drop the sample collection when finished:

```python
client.drop_collection(collection_name)
```

## Next steps

- Review all `merge` strategies, stage matrices, and limits in [Function Chain Reference](function-chain-reference.md).
- Learn how to score candidates with a trained model at L0 in [Rerank with XGBoost](rerank-with-xgboost.md).
- Compare approaches and convert standalone `WeightedRanker` or `RRFRanker` pipelines in [Choose Between Function Chain and Rerank Functions](choose-between-function-chain-and-rerank-functions.md).
