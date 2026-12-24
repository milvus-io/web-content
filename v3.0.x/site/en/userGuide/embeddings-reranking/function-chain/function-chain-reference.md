---
id: function-chain-reference.md
title: "Function Chain Reference"
summary: "Reference for Function Chain stages, operators, built-in expressions, hybrid search merge rules, and compatibility limits."
beta: Milvus 3.0.0+
---

# Function Chain Reference

Use Function Chain to customize how search and [hybrid search](multi-vector-search.md) candidates are fused, scored, ordered, and trimmed. This reference documents chain structure, operators, built-in expressions, stage-specific behavior, minimum version requirements, and compatibility limits.

For a complete runnable walkthrough, see [Get Started with Function Chain](get-started-with-function-chain.md). For task-oriented guides, see [Rerank Hybrid Search with Function Chain](rerank-hybrid-search-with-function-chain.md), [Rerank with XGBoost](rerank-with-xgboost.md), and [Choose Between Function Chain and Rerank Functions](choose-between-function-chain-and-rerank-functions.md). For the execution model across QueryNodes and Proxy, see [Function Chain Overview](function-chain-overview.md).

## Version requirements

Minimum server version by capability:

| Capability | Minimum server version |
| :--- | :--- |
| Ordinary search `L0_RERANK` and `L2_RERANK`, including `fn.xgboost(...)` | Milvus v3.0.0 |
| `L1_RERANK` stage | Milvus v3.0.1 |
| Hybrid search `merge` at top-level `L2_RERANK` and per-sub-search `L0_RERANK` / `L1_RERANK` | Milvus v3.0.3 |
| Dynamic-field (`$meta[...]`) paths as expression inputs | Milvus v3.0.3 |

## Anatomy of a function chain

A function chain is composed of three layers: an execution **stage**, an ordered sequence of **operators**, and **expressions** evaluated inside `map` operators.

The structural excerpt below omits expression arguments (filled in under [Operators](#operators) and [Built-in expressions](#built-in-expressions)):

```python
article_chain = (
    # highlight-next-line
    FunctionChain(FunctionChainStage.L2_RERANK, name="article_ranking")
    # highlight-next-line
    .map("freshness", fn.decay(...))  # Derive a freshness score from published_at.
    .map("$score", fn.num_combine(...))  # Rewrite $score using multiple signals.
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(3)
)
```

Each layer serves a distinct role:

| Layer | Role |
| :--- | :--- |
| **Stage** | Declares where the chain runs: `FunctionChainStage.L0_RERANK`, `L1_RERANK`, or `L2_RERANK`. |
| **Operators** | Ordered transformations applied to the candidate set: `merge` (hybrid search L2 only), `map`, `sort`, and `limit`. |
| **Expressions** | Calculations evaluated inside `map`: `fn.decay(...)`, `fn.num_combine(...)`, `fn.round_decimal(...)`, `fn.rerank_model(...)`, and `fn.xgboost(...)`. |

Pass one chain or a list of chains (at most one per stage) to `function_chains` in `search()`, `hybrid_search()`, or `AnnSearchRequest`:

```python
results = client.search(
    ...,
    # highlight-next-line
    function_chains=article_chain,
)
```

## Operators

### `merge`

Use `merge(strategy, *, weights=None, norm_score=None, k=None)` as the **first and only** merge operator in a top-level `L2_RERANK` chain for [hybrid search](multi-vector-search.md). `merge` fuses candidate sets from all `AnnSearchRequest` sub-searches, deduplicates hits by candidate identity, computes the initial fused `$score`, and passes one unified candidate set to subsequent `map`, `sort`, and `limit` operators.

The structural excerpt below shows a top-level hybrid L2 chain starting with `merge`, alongside an optional per-sub-search `L0_RERANK` chain on an `AnnSearchRequest`:

```python
from pymilvus import AnnSearchRequest, FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

sub_req_1 = AnnSearchRequest(
    ...,
    # highlight-next-line
    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).map(...),  # Optional L0/L1 per sub-search.
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="hybrid_rrf_rerank")
    # highlight-next-line
    .merge("rrf", k=60, weights=[0.7, 0.3])
    .map("$score", fn.round_decimal(col("$score"), decimal=4))
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)

results = client.hybrid_search(
    collection_name="articles",
    reqs=[sub_req_1, sub_req_2],
    limit=10,
    # highlight-next-line
    function_chains=hybrid_chain,
)
```

Supported `merge` strategies and parameters:

| Strategy | Accepted parameters | Behavior |
| :--- | :--- | :--- |
| `"rrf"` | `k` (default `60`, finite in `(0, 16384)`), optional `weights` (one float in `[0, 1]` per sub-search) | Reciprocal Rank Fusion across sub-searches. Rejects `norm_score`. |
| `"weighted"` | Required `weights` (one float in `[0, 1]` per sub-search), optional `norm_score` (defaults to `True` in PyMilvus; `false` on the server if omitted) | Weighted linear combination of sub-search scores. Rejects `k`. |
| `"max"` | Optional `norm_score` (defaults to `True` in PyMilvus; `false` on the server if omitted) | Retains the maximum score across sub-searches. Rejects `weights` and `k`. |
| `"sum"` | Optional `norm_score` (defaults to `True` in PyMilvus; `false` on the server if omitted) | Sums scores across sub-searches. Rejects `weights` and `k`. |
| `"avg"` | Optional `norm_score` (defaults to `True` in PyMilvus; `false` on the server if omitted) | Averages scores across sub-searches that matched the candidate. Rejects `weights` and `k`. |

Constraints for `merge`:

- Valid only at index `0` of a top-level `L2_RERANK` chain in `hybrid_search()`.
- Rejected in ordinary `search()` and inside `AnnSearchRequest.function_chains`.
- When `weights` is specified, its length must match the number of `AnnSearchRequest` sub-searches, and every weight must be finite and within `[0, 1]`.

### `map`

`map(output, expr)` evaluates an expression for every candidate and writes the computed value to `output`. `map` changes neither candidate order nor candidate count, and does not modify stored entities.

```python
from pymilvus import FunctionChain, FunctionChainStage
from pymilvus.function_chain import col, fn

reference_time_us = 1_767_225_600_000_000  # 2026-01-01 00:00:00 UTC in epoch microseconds.
day_us = 86_400_000_000  # One day in microseconds.

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name="article_ranking")
article_chain.map(
    # highlight-next-line
    output="freshness",
    # highlight-next-line
    expr=fn.decay(
        col("published_at"),
        function="exp",
        origin=reference_time_us,
        scale=30 * day_us,
        offset=0,
        decay=0.5,
    ),
)
```

The `output` destination determines how later steps use the result:

| `output` value | Role |
| :--- | :--- |
| User-defined name (for example, `"freshness"`) | Stores an intermediate variable readable through `col("freshness")` in later operators of the same chain. Not returned in `output_fields`. |
| `"$score"` | Replaces the candidate's current `$score` system field for subsequent calculations, sorting, and response scoring. |

Among system fields, only `$score` is writable; `$id` is read-only, and writing any other `$`-prefixed system name is rejected.

### `sort`

`sort(by, desc=True, tie_break_col=None)` reorders candidates independently for each query vector without modifying scores or removing candidates.

```python
article_chain.sort(
    # highlight-next-line
    by=col("$score"),
    desc=True,
    tie_break_col=col("$id"),
)
```

| Parameter | Purpose |
| :--- | :--- |
| `by` | Primary sort key as a field name or `col(...)` reference to an existing collection field, system field, or intermediate variable. |
| `desc` | Primary sort direction: `True` (default) places larger values first; `False` places smaller values first. |
| `tie_break_col` | Optional secondary key (field name or `col(...)`) used when primary values are equal. Always sorts ascending. |

Choose `desc` based on whether higher or lower values are better—see [Metric Types](metric.md) for original vector-search scores, or match the polarity of your rewritten score after `map`. `sort` accepts field references rather than calculation expressions; compute derived values in a preceding `map` first.

### `limit`

`limit(limit, offset=0)` retains up to `limit` candidates from the current order per query vector after skipping `offset` candidates. It does not sort candidates or calculate scores.

```python
article_chain.limit(3)
```

| Parameter | Purpose |
| :--- | :--- |
| `limit` | Maximum number of candidates to retain after `offset`. Must be a positive integer. |
| `offset` | Number of leading candidates to skip before retaining results. Must be a non-negative integer. Defaults to `0`. |

Place `sort` before `limit` when selecting top-ranked candidates. `limit` is an upper bound: if fewer candidates remain after `offset`, Milvus retains only those available and does not retrieve additional entities.

## Built-in expressions

Pass expressions to `map(output, expr)` and reference collection input fields, system fields (`$id`, `$score`), or earlier intermediate variables through `col(...)`.

### JSON and dynamic-field inputs

An expression input can also be a bracketed path that reads a value nested inside a JSON field or the [dynamic field](enable-dynamic-field.md), using the same identifier syntax as filter expressions:

```python
col('metadata["price"]')             # Path inside a JSON field named metadata
col('$meta["ctr"]')                  # Path inside the dynamic field
col('metadata["product"]["price"]')  # Multi-level path
```

Milvus resolves an input name in this order: an exact schema-field name resolves to that field; a bracketed reference whose prefix is a JSON field resolves as a path inside that field; and a `$meta[...]` reference resolves as a path inside the dynamic field. Everything else is rejected.

| Input reference | Resolution |
| :--- | :--- |
| `col("ts")` — plain name matching a schema field | The collection field. |
| `col('metadata["price"]')` — prefix is a JSON field | Path inside that JSON field. |
| `col('$meta["ctr"]')` | Path inside the dynamic field. |
| `col("ctr")` — bare name that matches no schema field | **Rejected.** Dynamic-field inputs must use explicit `$meta[...]` syntax. |
| `col("metadata")` or `col("$meta")` — whole JSON root | **Rejected.** Specify a path instead. |

Additional rules:

- JSON roots and JSON paths cannot be used as `map` outputs; only named outputs and `$score` are writable.
- A JSON-path input requires an explicit input data type. Supported hints are `BOOL`, `INT64`, `DOUBLE`, and `VARCHAR`, and the hint must match the stored JSON value type (`JSON` itself is rejected). Plain-field inputs take an optional hint, which must be compatible with the field's data type.

The data type hints are supplied per `map` operator through the operator's `$input_data_types` parameter: an array of data type enum values, one per expression input in input order, whose length must equal the operator's input count.

<div class="alert note">

**SDK support**: as of the SDK releases paired with Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), no SDK exposes a dedicated type-hint parameter — pymilvus `map()` and the `fn.*` builders do not pass `$input_data_types`, so JSON-path and dynamic-path inputs are not yet usable through pymilvus public APIs. Until your SDK exposes the hint parameter, reference plain schema fields in expressions instead.

</div>

Summary of built-in expressions:

| Expression | Supported stages | Input fields | Output type |
| :--- | :--- | :--- | :--- |
| `fn.decay(...)` | L0, L1, L2 | 1 numeric or `TIMESTAMPTZ` field | `FLOAT` in `[0, 1]` |
| `fn.num_combine(...)` | L0, L1, L2 | 2 or more numeric fields | `FLOAT` |
| `fn.round_decimal(...)` | L0, L1, L2 | 1 `FLOAT` field | `FLOAT` |
| `fn.rerank_model(...)` | L2 only | 1 `VARCHAR` field | `FLOAT` |
| `fn.xgboost(...)` | L0 (QueryNode) | 1 or more numeric feature fields | `FLOAT` |

### `fn.decay`

`fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)` converts distance from a reference point into a `FLOAT` decay score in `[0, 1]`.

```python
fn.decay(
    col("published_at"),
    function="exp",
    origin=1_767_225_600_000_000,
    scale=30 * 86_400_000_000,
    offset=0,
    decay=0.5,
)
```

| Parameter | Required | Constraints and behavior |
| :--- | :--- | :--- |
| `value` | Yes | `col(...)` referencing a numeric field or a `TIMESTAMPTZ` field (evaluated in epoch microseconds). |
| `function` | Yes | Decay curve: `"gauss"`, `"exp"`, or `"linear"`. |
| `origin` | Yes | Reference point where the decay score equals `1.0`. Must use the same unit as `value`. |
| `scale` | Yes | Distance from `origin` (beyond `offset`) where the score reaches `decay`. Must be `> 0`. |
| `offset` | No | Zero-decay plateau distance around `origin`. Must be `>= 0`. Defaults to `0`. |
| `decay` | No | Target score at distance `origin ± (offset + scale)`. Must satisfy `0.001 <= decay <= 0.999`. Defaults to `0.5`. |

### `fn.num_combine`

`fn.num_combine(*cols, mode="sum", weights=None)` combines two or more numeric inputs into one `FLOAT` value. If any input value for a candidate is NULL, the combined output value is NULL.

```python
article_chain.map(
    output="$score",
    expr=fn.num_combine(
        col("$score"),
        col("freshness"),
        col("popularity"),
        # highlight-start
        mode="weighted",
        weights=[0.7, 0.2, 0.1],
        # highlight-end
    ),
)
```

| `mode` | Calculation |
| :--- | :--- |
| `"sum"` | Adds all input values (default). |
| `"multiply"` | Multiplies all input values. |
| `"min"` | Selects the smallest input value. |
| `"max"` | Selects the largest input value. |
| `"avg"` | Computes the arithmetic mean of all input values. |
| `"weighted"` | Multiplies each input by its matching weight in `weights` and sums the products. |

`weights` is required when `mode="weighted"` (with one numeric weight per input in matching order) and rejected for all other modes. Weights express relative importance without normalizing input ranges—see [Metric Types](metric.md) for distance and similarity score semantics.

### `fn.round_decimal`

`fn.round_decimal(value, *, decimal)` rounds a `FLOAT` (32-bit floating-point) input field to `decimal` decimal places and outputs a `FLOAT` value. `DOUBLE` and integer inputs are not accepted. NULL values remain NULL.

```python
rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name="rounded_scores")
rounding_chain.map(
    output="$score",
    # highlight-next-line
    expr=fn.round_decimal(col("$score"), decimal=3),
)
```

`decimal` must be an integer from `0` through `6`. Rounding modifies the numeric score itself; if rounding creates score ties, pass `tie_break_col` to a subsequent `sort`.

### `fn.rerank_model`

`fn.rerank_model(value, *, queries, **provider_params)` runs at **L2 only** and calls an external rerank model service to score a single `VARCHAR` text field against query strings, producing a `FLOAT` score. NULL text values are treated as empty strings.

```python
model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name="cross_encoder_rerank")
    .map(
        "$score",
        # highlight-start
        fn.rerank_model(
            col("text"),
            queries=["how to use function chains"],
            provider="voyageai",
            model="rerank-lite-1",
            truncation=True,
        ),
        # highlight-end
    )
    .sort(col("$score"), desc=True, tie_break_col=col("$id"))
    .limit(10)
)
```

| Parameter | Required | Constraints and behavior |
| :--- | :--- | :--- |
| `value` | Yes | `col(...)` referencing one `VARCHAR` text field. |
| `queries` | Yes | Non-empty list of non-empty query strings. The list length must match the number of query vectors (`nq`) in the search request. |
| `provider` and provider options | Yes | External rerank provider parameters forwarded to the configured provider (`vllm`, `tei`, `siliconflow`, `cohere`, `voyageai`, `ali`, or `huggingface`). See [Model Ranker Overview](model-ranker-overview.md) for provider options and credentials. |

### `fn.xgboost`

`fn.xgboost(*features, model_resource, output="default")` evaluates a registered UBJ XGBoost model on QueryNode (**L0**) and outputs a `FLOAT` prediction score. Register the UBJ model file first using [Manage File Resources](manage-file-resources.md).

```python
xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name="xgb_rerank").map(
    "$score",
    # highlight-start
    fn.xgboost(
        col("price"),
        col("popularity"),
        model_resource="xgb_ranker",
        output="default",
    ),
    # highlight-end
)
```

| Parameter | Required | Constraints and behavior |
| :--- | :--- | :--- |
| `*features` | Yes | One or more positional `col(...)` numeric feature inputs matching the trained UBJ model's feature count and order. Literal arguments are not supported. |
| `model_resource` | Yes | Non-empty name of the registered file resource pointing to the UBJ XGBoost model. |
| `output` | No | `"default"` (applies supported model objective transforms such as sigmoid for `binary:logistic`, default) or `"raw"` (returns raw tree margin). |

`fn.xgboost` is unavailable at L2 because Proxy does not synchronize file resources.

## Stage-specific behavior

The declared stage controls which operators and expressions are allowed, which candidate scope the chain sees, and whether Milvus applies automatic trailing operations. For conceptual guidance on choosing between L0, L1, and L2, see [Function Chain Overview](function-chain-overview.md).

### Stage capability matrix

All three stages support `fn.decay(...)`, `fn.num_combine(...)`, and `fn.round_decimal(...)`. The matrix lists operator and stage-specific expression availability:

| Search type | Stage | Supported operators | Stage-specific expressions | Post-chain ordering and pagination |
| :--- | :--- | :--- | :--- | :--- |
| Ordinary search | `L0_RERANK` | `map` | `fn.xgboost(...)` | Automatic sort by `$score` DESC, `$id` ASC. |
| Ordinary search | `L1_RERANK` | `map`, `sort`, `limit` | — | Automatic sort by `$score` DESC, `$id` ASC after all L1 ops. |
| Ordinary search | `L2_RERANK` | `map`, `sort`, `limit` | `fn.rerank_model(...)` | No automatic `sort` or `limit`. |
| Hybrid search (per `AnnSearchRequest`) | `L0_RERANK` | `map` | `fn.xgboost(...)` | Automatic sort by `$score` DESC, `$id` ASC within that sub-search. |
| Hybrid search (per `AnnSearchRequest`) | `L1_RERANK` | `map`, `sort`, `limit` | — | Automatic sort by `$score` DESC, `$id` ASC within that sub-search. |
| Hybrid search (top-level `hybrid_search`) | `L2_RERANK` | `merge` (required first), then `map`, `sort`, `limit` | `fn.rerank_model(...)` | No automatic `sort` after user ops; if no L2 `limit` is specified, applies the hybrid request `limit` and `offset`. |

### Execution details by stage

- **L0 (`L0_RERANK`)**: Runs per segment inside each QueryNode before local segment reduction. Because Milvus automatically sorts each segment's candidates by `$score` descending (tie-broken by `$id` ascending) after L0, rewriting `$score` changes which candidates survive segment reduction. `sort` and `limit` are rejected at L0.
- **L1 (`L1_RERANK`)**: Runs on each QueryNode after local segment reduction and before returning candidates upstream. User-defined `sort` and `limit` run locally on that QueryNode—candidates removed by an L1 `limit` cannot reach upstream reduction or L2—and Milvus then normalizes surviving candidates by `$score` descending, `$id` ascending before returning them upstream.
- **L2 (`L2_RERANK`)**: Runs in Proxy after cross-QueryNode reduction (and after `merge` in hybrid search). In ordinary search, Milvus does not append an implicit `sort` or `limit`; add explicit `sort` after rewriting `$score` so the rewritten score governs response order.

Intermediate variables are scoped strictly to the chain that created them. They do not carry across stages (`L0 → L1 → L2`), across hybrid sub-searches, or from sub-searches into a top-level hybrid L2 chain.

## Compatibility and limits

Review the following request-level rules when combining Function Chain with other search features:

| Feature or setting | Compatibility with Function Chain |
| :--- | :--- |
| Legacy `ranker` / `function_score` (ordinary search) | **Not compatible.** Ordinary search rejects requests that pass both `function_chains` and `ranker` (`function_score`). |
| Legacy `ranker` / `function_score` (hybrid search) | **Mutually exclusive at top level.** Top-level `function_chains` cannot be combined with a legacy `ranker` or `function_score`. Per-sub-search L0/L1 chains can coexist with a legacy top-level `ranker` or a top-level L2 `function_chains`, but not with top-level `function_score`. |
| [Search iterators](with-iterators.md) | **Not compatible.** Function Chain cannot be used with search iterators (`SearchIteratorV2`). |
| `order_by` | **Not compatible.** Requests cannot specify both `order_by` and `function_chains`. |
| [Search aggregation](search-aggregation.md) | **L1 not compatible.** `L1_RERANK` chains cannot be used with `search_aggregation`. |
| [Grouping search](grouping-search.md) (`group_by_field`) | **Supported.** In ordinary search, L1 and L2 chains accept `group_by_field`. In hybrid search, request-level `group_by_field` runs in each sub-search, while the top-level L2 chain owns final ordering and shaping after `merge`. |
| `output_fields` | **Independent.** Milvus automatically fetches collection fields referenced by the chain without adding them to the response; only fields listed in `output_fields` appear in each returned entity. See [Function Chain Overview](function-chain-overview.md) for the input-versus-output projection flow. |
| System fields | `$id` is read-only; `$score` is readable and writable. Writing any other `$`-prefixed system name is rejected. |
| Stage cardinality | At most one chain per stage in a request; duplicate stages and empty chains (zero operators) are rejected. |
