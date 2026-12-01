---
id: choose-between-function-chain-and-rerank-functions.md
title: "Choose Between Function Chain and Rerank Functions"
summary: "Choose between standalone Rerank Functions and Function Chain by scenario, and convert existing Weighted, RRF, Decay, and Model rankers."
beta: Milvus 3.0.0+
---

# Choose Between Function Chain and Rerank Functions

Milvus provides two ways to rerank search results: standalone [Rerank Functions](weighted-ranker.md) (`ranker`) for common single-step ranking patterns, and **Function Chain** (`function_chains`) for custom multi-step reranking pipelines. Standalone Rerank Functions remain fully supported—switch to Function Chain only when your ranking requirements outgrow a single predefined ranker.

## Choose the right approach for your scenario

Use a standalone Rerank Function when one predefined strategy already matches your query with minimal setup. Choose Function Chain when you need to compose multiple scoring steps, add business signals after hybrid search fusion, or control where reranking runs across L0, L1, and L2 stages (for how stages work, see [Function Chain Overview](function-chain-overview.md)):

| Your scenario | Recommended approach |
| :--- | :--- |
| Apply one standard strategy (Weighted, RRF, Decay, or Model ranker) with minimal configuration | Use standalone Rerank Functions (`ranker`) |
| Boost or demote candidates with metadata filter expressions or seeded random scoring | Use [Boost Ranker](boost-ranker.md) |
| Combine multiple signals in sequence (such as freshness decay, popularity, and score rounding) | Use **Function Chain** |
| Apply business scoring or external model reranking after hybrid search fusion | Use **Function Chain** |
| Rescore or trim candidates early on QueryNode (L0/L1), or score tabular features with XGBoost | Use **Function Chain** |

## What changes when you switch

If you already use a standalone Rerank Function and decide to rewrite it as a Function Chain, account for four contract differences:

- **Replace `ranker` with `function_chains`**: You cannot pass both `ranker` and `function_chains` in the same ordinary search or top-level hybrid search request.
- **Add explicit `sort` at L2**: Standalone rankers automatically reorder candidates by the reranked score. In an `L2_RERANK` Function Chain, `map("$score", ...)` updates candidate scores without reordering them—append `.sort(col("$score"), desc=True, tie_break_col=col("$id"))` so the rewritten score determines result order.
- **Combine `fn.decay` explicitly with `$score`**: Standalone [Decay Ranker](decay-ranker-overview.md) computes a decay factor and combines it with vector similarity automatically. In Function Chain, `fn.decay(...)` outputs a pure `[0, 1]` decay factor that you explicitly combine with `col("$score")` through `fn.num_combine(...)`.
- **Check signal direction and scale before `fn.num_combine`**: Standalone Decay Ranker automatically converts `L2` and `JACCARD` distances into `[0, 1]` higher-is-better scores before combining. `fn.num_combine(...)` combines raw input values as provided—verify signal polarity and scale (see [Metric Types](metric.md)) before combining scores.

## Convert an existing rerank function

The before-and-after pairs below show how to rewrite each standalone Rerank Function as an equivalent `FunctionChain`. For full operator and expression details, see [Function Chain Reference](function-chain-reference.md).

### Weighted Ranker to `merge("weighted")`

Applies to [hybrid search](multi-vector-search.md) (Milvus v3.0.3 or later).

**Before (standalone [Weighted Ranker](weighted-ranker.md)):**

```python
from pymilvus import Function, FunctionType

weighted_ranker = Function(
    name="weight",
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "weighted",
        "weights": [0.7, 0.3],
        "norm_score": True,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=weighted_ranker,
    limit=10,
    output_fields=["title"],
)
```

**After (Function Chain):**

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col

# highlight-start
weighted_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="weight")
    .merge("weighted", weights=[0.7, 0.3], norm_score=True)
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)
# highlight-end

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    # highlight-next-line
    function_chains=weighted_chain,
    limit=10,
    output_fields=["title"],
)
```

### RRF Ranker to `merge("rrf")`

Applies to [hybrid search](multi-vector-search.md) (Milvus v3.0.3 or later). Function Chain `merge("rrf", ...)` also supports optional per-sub-search `weights` in `[0, 1]`.

**Before (standalone [RRF Ranker](rrf-ranker.md)):**

```python
from pymilvus import Function, FunctionType

rrf_ranker = Function(
    name="rrf",
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "rrf",
        "k": 60,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=rrf_ranker,
    limit=10,
    output_fields=["title"],
)
```

**After (Function Chain):**

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col

# highlight-start
rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="rrf")
    .merge("rrf", k=60)
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)
# highlight-end

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    # highlight-next-line
    function_chains=rrf_chain,
    limit=10,
    output_fields=["title"],
)
```

### Decay Ranker to `fn.decay` and `fn.num_combine`

Applies to ordinary search.

**Before (standalone [Decay Ranker](decay-ranker-overview.md)):**

```python
from pymilvus import Function, FunctionType

decay_ranker = Function(
    name="time_decay",
    input_field_names=["timestamp"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "decay",
        "function": "exp",
        "origin": 1_767_225_600,
        "scale": 30 * 86_400,
        "offset": 0,
        "decay": 0.5,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    ranker=decay_ranker,
    limit=10,
    output_fields=["title"],
)
```

**After (Function Chain):**

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

# highlight-start
decay_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="time_decay")
    .map(
        "freshness",
        fn.decay(
            col("timestamp"),
            function="exp",
            origin=1_767_225_600,
            scale=30 * 86_400,
            offset=0,
            decay=0.5,
        ),
    )
    .map(
        "$score",
        fn.num_combine(col("$score"), col("freshness"), mode="multiply"),
    )
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)
# highlight-end

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    # highlight-next-line
    function_chains=decay_chain,
    limit=10,
    output_fields=["title"],
)
```

Keep these two details aligned during conversion:

- **Time units**: Match `origin`, `scale`, and `offset` to your field's stored unit (seconds for integer epoch seconds, or epoch microseconds for `TIMESTAMPTZ` fields).
- **Combination mode**: Standalone Decay Ranker multiplies similarity and decay by default (`mode="multiply"` for higher-is-better metrics such as `COSINE` or `IP`). With Function Chain, you can also switch to `mode="weighted"` or add extra signals such as `popularity` in the same `fn.num_combine(...)` call.

### Model Ranker to `fn.rerank_model`

Applies to `L2_RERANK`.

**Before (standalone [Model Ranker](model-ranker-overview.md)):**

```python
from pymilvus import Function, FunctionType

model_ranker = Function(
    name="semantic_ranker",
    input_field_names=["text"],
    function_type=FunctionType.RERANK,
    params={
        "reranker": "model",
        "provider": "voyageai",
        "model": "rerank-lite-1",
        "queries": ["how to use function chains"],
        "truncation": True,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    ranker=model_ranker,
    limit=10,
    output_fields=["title"],
)
```

**After (Function Chain):**

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

# highlight-start
model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="semantic_ranker")
    .map(
        "$score",
        fn.rerank_model(
            col("text"),
            queries=["how to use function chains"],
            provider="voyageai",
            model="rerank-lite-1",
            truncation=True,
        ),
    )
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)
# highlight-end

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field="embedding",
    search_params={"metric_type": "COSINE", "params": {}},
    # highlight-next-line
    function_chains=model_chain,
    limit=10,
    output_fields=["title"],
)
```

## Verify ranking parity

Before switching production traffic from `ranker` to `function_chains`, verify parity on a representative query set:

1. Run the same queries with `ranker` and with the rewritten `function_chains` on identical data and `limit`.
2. Confirm that candidate ordering matches expectations—if scores change while order stays unchanged, verify that your L2 chain ends with an explicit `sort(col("$score"), desc=True, tie_break_col=col("$id"))`.
3. For `L2` or `JACCARD` collections converted from Decay Ranker, verify score polarity and scale before combining `$score` with `fn.decay(...)`.
4. Confirm that `output_fields` returns the expected collection fields without relying on chain-internal inputs or intermediate variables.

## Next steps

- Combine fused hybrid search with multi-signal reranking in [Rerank Hybrid Search with Function Chain](rerank-hybrid-search-with-function-chain.md).
- Add QueryNode tabular scoring in [Rerank with XGBoost](rerank-with-xgboost.md).
- Review all operators, expressions, and limits in [Function Chain Reference](function-chain-reference.md).
