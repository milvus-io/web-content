---
id: function-chain-overview.md
title: "Function Chain Overview"
summary: "Learn how Function Chain defines ordered, stage-aware rerank pipelines across L0, L1, and L2 for search and hybrid search."
beta: Milvus 3.0.0+
---

# Function Chain Overview

Function Chain defines an ordered, per-request rerank pipeline over candidates produced by Milvus search and [hybrid search](multi-vector-search.md). Because each operation can consume values produced earlier in the same chain, you can express multi-step fusion, scoring, ordering, and candidate trimming policies explicitly.

## Why function chains exist

Consider a content search application. Vector search ranks articles by semantic similarity, but similarity alone rarely reflects the full ranking policy. The application may also need to favor recent articles and content that readers have found popular.

That ranking policy is not a single calculation: each step depends on values produced by earlier steps. Function Chain models this dependency as an ordered pipeline:

1. Convert each article's publication time into a recency score.
2. Combine vector similarity, recency, and normalized popularity into one ranking score.
3. Sort the candidates by the combined score.
4. Retain the top candidates.

## How a function chain works

A Function Chain processes search candidates through an ordered sequence of **operators**—individual steps that transform the candidate set, such as computing values (`map`), reordering hits (`sort`), trimming results (`limit`), or fusing hybrid sub-searches (`merge`). The article-search example below follows a single chain from its inputs, through each operator, to the final search response.

### Inputs

Before any operator runs, vector search compares the query vector against the stored `embedding` field and produces an initial candidate set. The diagram shows how fields from the collection and values from vector search enter the chain:

![Candidate inputs entering a Function Chain](../../../../../assets/function-chain-inputs.png)

Each candidate enters the chain with three categories of values:

- **System fields**: Milvus supplies the primary key in `$id` (read-only) and the initial vector-search result in `$score` (readable and writable).
- **Collection input fields**: Milvus automatically fetches any collection fields referenced by the chain's expressions—here, `published_at` and `popularity`.
- **Derived signals**: `published_at` is a `TIMESTAMPTZ` value representing an absolute time rather than a comparable ranking signal, so the chain transforms it into a numeric score. By contrast, `popularity` already stores a precomputed, higher-is-better score normalized to `[0, 1]`, so the chain uses it directly.

### Step-by-step execution

Each operator transforms the candidate set and passes the updated candidates to the next operator. The diagram traces the same five candidates through four operators:

![Step-by-step candidate flow through map, sort, and limit](../../../../../assets/function-chain-flow.png)

The chain processes the candidates in order:

1. **Derive `freshness`**: The first `map` operator evaluates a decay expression over `published_at` and writes the recency score to an intermediate variable named `freshness`. Intermediate variables exist only during request execution.
2. **Rewrite `$score`**: The second `map` operator computes a weighted combination (`0.7 × $score + 0.2 × freshness + 0.1 × popularity`) and writes the result back to `$score`. Updating `$score` changes candidate scores without changing candidate order or count.
3. **Sort the candidates**: The `sort` operator reorders candidates by the rewritten `$score` descending and uses `$id` ascending as a deterministic tie-breaker.
4. **Retain the top candidates**: The `limit(3)` operator keeps the first three candidates in that order and removes the rest.

<div class="alert note">

> **Check signal direction and scale before combining inputs.** Weighted combination applies your weights directly to raw input values without normalizing them. Before combining `$score` with business signals, verify that every signal points in the same direction and spans a comparable range—for example, `COSINE` scores are not guaranteed to fall within `[0, 1]` for every dataset. See [Metric Types](metric.md) for distance and similarity score semantics.

</div>

When a search request contains multiple query vectors, Milvus applies the chain independently to each query vector's candidates.

### What the search returns

A Function Chain does not change which collection fields appear in the search response, and it never modifies stored entities. The diagram illustrates this separation using the article example with `output_fields=["title"]`:

![Function Chain inputs versus search response output projection](../../../../../assets/function-chain-output.png)

- **Ranking inputs are fetched internally**: Milvus reads `published_at` and `popularity` because the chain expressions reference them, without adding them to the response.
- **Intermediate variables stay internal**: Values such as `freshness` exist only during chain execution and never appear in `output_fields`.
- **Response fields stay controlled by `output_fields`**: Each returned hit includes its ID, final score, and only the collection fields requested in `output_fields` (here, `title`). Include `published_at` or `popularity` in `output_fields` only if your application needs them returned.

## Choosing a stage: L0, L1, and L2

Every `FunctionChain` declares an execution stage (`L0_RERANK`, `L1_RERANK`, or `L2_RERANK`). In Milvus, search executes in stages across QueryNodes and Proxy: each QueryNode searches its loaded segments and combines their results, and Proxy combines results from all participating QueryNodes before returning the response.

The diagram shows where the three stages sit in that flow. QueryNode × N represents the participating QueryNodes, and Proxy is a separate component:

![Function Chain execution stages across QueryNodes and Proxy](../../../../../assets/function-chain-stages.png)

Choose the stage that matches the candidate scope and capabilities your ranking policy needs:

| Stage | Where it runs | When to choose it |
| :--- | :--- | :--- |
| **`L0_RERANK`** | Per segment on a QueryNode, before segment results are combined | Rescore candidates early so they survive segment reduction, or run QueryNode-local scoring such as `fn.xgboost(...)`. |
| **`L1_RERANK`** | Per QueryNode after local segment reduction, before returning candidates upstream | Reorder or trim candidates locally on each QueryNode to reduce what gets sent upstream. |
| **`L2_RERANK`** | Globally in Proxy after results from all QueryNodes are combined | **Default choice** for final multi-signal ranking, external model reranking (`fn.rerank_model(...)`), or fusing hybrid search sub-searches (`merge`). |

Keep three practical rules in mind when assigning stages in code:

- **Configure only the stages you need**: Most workflows need only a single `L2_RERANK` chain. When a request includes multiple stages, Milvus always executes them in **L0 → L1 → L2** order regardless of request order; intermediate variables do not carry across stages, and a later stage cannot recover candidates discarded earlier.
- **L0 and L1 sort automatically; L2 does not**: After an L0 or L1 chain finishes, Milvus automatically orders the surviving candidates by `$score` descending (with `$id` ascending as tie-breaker) for upstream reduction. At L2, rewriting `$score` does not reorder results unless you add an explicit `sort`.
- **Ordinary search versus hybrid search**: In ordinary search, L0, L1, and L2 all attach to the single search request. In [hybrid search](multi-vector-search.md), each sub-search can optionally run its own L0 or L1 chain before fusion, while one top-level L2 chain starts with `merge` to fuse the sub-searches and apply final reranking.

Function Chain cannot be combined in the same request with legacy rerankers (`ranker` / `function_score`), [search iterators](with-iterators.md), or `order_by`. For exact operator allowlists, version requirements, and compatibility limits, see [Function Chain Reference](function-chain-reference.md).

## Next steps

- Follow [Get Started with Function Chain](get-started-with-function-chain.md) to build and run the article-ranking example end to end.
- Fuse and rerank multi-vector queries in [Rerank Hybrid Search with Function Chain](rerank-hybrid-search-with-function-chain.md).
- Score tabular features on QueryNode in [Rerank with XGBoost](rerank-with-xgboost.md).
- Compare approaches and convert existing rankers in [Choose Between Function Chain and Rerank Functions](choose-between-function-chain-and-rerank-functions.md).
- Consult [Function Chain Reference](function-chain-reference.md) for all supported stages, operators (`merge`, `map`, `sort`, `limit`), built-in expressions (`decay`, `num_combine`, `round_decimal`, `rerank_model`, `xgboost`), minimum versions, and compatibility rules.
