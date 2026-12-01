---
id: function-chain-overview.md
title: Function Chain Overview
summary: >-
  Learn how Function Chain defines ordered, stage-aware rerank pipelines across
  L0, L1, and L2 for search and hybrid search.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Function Chain Overview<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h1><p>Function Chain defines an ordered, per-request rerank pipeline over candidates produced by Milvus search and <a href="/docs/multi-vector-search.md">hybrid search</a>. Because each operation can consume values produced earlier in the same chain, you can express multi-step fusion, scoring, ordering, and candidate trimming policies explicitly.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Why function chains exist<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Consider a content search application. Vector search ranks articles by semantic similarity, but similarity alone rarely reflects the full ranking policy. The application may also need to favor recent articles and content that readers have found popular.</p>
<p>That ranking policy is not a single calculation: each step depends on values produced by earlier steps. Function Chain models this dependency as an ordered pipeline:</p>
<ol>
<li>Convert each article’s publication time into a recency score.</li>
<li>Combine vector similarity, recency, and normalized popularity into one ranking score.</li>
<li>Sort the candidates by the combined score.</li>
<li>Retain the top candidates.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">How a function chain works<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>A Function Chain processes search candidates through an ordered sequence of <strong>operators</strong>—individual steps that transform the candidate set, such as computing values (<code translate="no">map</code>), reordering hits (<code translate="no">sort</code>), trimming results (<code translate="no">limit</code>), or fusing hybrid sub-searches (<code translate="no">merge</code>). The article-search example below follows a single chain from its inputs, through each operator, to the final search response.</p>
<h3 id="Inputs" class="common-anchor-header">Inputs<button data-href="#Inputs" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>Before any operator runs, vector search compares the query vector against the stored <code translate="no">embedding</code> field and produces an initial candidate set. The diagram shows how fields from the collection and values from vector search enter the chain:</p>
<p>
  <span class="img-wrapper">
    <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" />
    <span>Candidate inputs entering a Function Chain</span>
  </span>
</p>
<p>Each candidate enters the chain with three categories of values:</p>
<ul>
<li><strong>System fields</strong>: Milvus supplies the primary key in <code translate="no">$id</code> (read-only) and the initial vector-search result in <code translate="no">$score</code> (readable and writable).</li>
<li><strong>Collection input fields</strong>: Milvus automatically fetches any collection fields referenced by the chain’s expressions—here, <code translate="no">published_at</code> and <code translate="no">popularity</code>.</li>
<li><strong>Derived signals</strong>: <code translate="no">published_at</code> is a <code translate="no">TIMESTAMPTZ</code> value representing an absolute time rather than a comparable ranking signal, so the chain transforms it into a numeric score. By contrast, <code translate="no">popularity</code> already stores a precomputed, higher-is-better score normalized to <code translate="no">[0, 1]</code>, so the chain uses it directly.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Step-by-step execution<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>Each operator transforms the candidate set and passes the updated candidates to the next operator. The diagram traces the same five candidates through four operators:</p>
<p>
  <span class="img-wrapper">
    <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" />
    <span>Step-by-step candidate flow through map, sort, and limit</span>
  </span>
</p>
<p>The chain processes the candidates in order:</p>
<ol>
<li><strong>Derive <code translate="no">freshness</code></strong>: The first <code translate="no">map</code> operator evaluates a decay expression over <code translate="no">published_at</code> and writes the recency score to an intermediate variable named <code translate="no">freshness</code>. Intermediate variables exist only during request execution.</li>
<li><strong>Rewrite <code translate="no">$score</code></strong>: The second <code translate="no">map</code> operator computes a weighted combination (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) and writes the result back to <code translate="no">$score</code>. Updating <code translate="no">$score</code> changes candidate scores without changing candidate order or count.</li>
<li><strong>Sort the candidates</strong>: The <code translate="no">sort</code> operator reorders candidates by the rewritten <code translate="no">$score</code> descending and uses <code translate="no">$id</code> ascending as a deterministic tie-breaker.</li>
<li><strong>Retain the top candidates</strong>: The <code translate="no">limit(3)</code> operator keeps the first three candidates in that order and removes the rest.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Check signal direction and scale before combining inputs.</strong> Weighted combination applies your weights directly to raw input values without normalizing them. Before combining <code translate="no">$score</code> with business signals, verify that every signal points in the same direction and spans a comparable range—for example, <code translate="no">COSINE</code> scores are not guaranteed to fall within <code translate="no">[0, 1]</code> for every dataset. See <a href="/docs/metric.md">Metric Types</a> for distance and similarity score semantics.</p>
</blockquote>
</div>
<p>When a search request contains multiple query vectors, Milvus applies the chain independently to each query vector’s candidates.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">What the search returns<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h3><p>A Function Chain does not change which collection fields appear in the search response, and it never modifies stored entities. The diagram illustrates this separation using the article example with <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p>
  <span class="img-wrapper">
    <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" />
    <span>Function Chain inputs versus search response output projection</span>
  </span>
</p>
<ul>
<li><strong>Ranking inputs are fetched internally</strong>: Milvus reads <code translate="no">published_at</code> and <code translate="no">popularity</code> because the chain expressions reference them, without adding them to the response.</li>
<li><strong>Intermediate variables stay internal</strong>: Values such as <code translate="no">freshness</code> exist only during chain execution and never appear in <code translate="no">output_fields</code>.</li>
<li><strong>Response fields stay controlled by <code translate="no">output_fields</code></strong>: Each returned hit includes its ID, final score, and only the collection fields requested in <code translate="no">output_fields</code> (here, <code translate="no">title</code>). Include <code translate="no">published_at</code> or <code translate="no">popularity</code> in <code translate="no">output_fields</code> only if your application needs them returned.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Choosing a stage: L0, L1, and L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><p>Every <code translate="no">FunctionChain</code> declares an execution stage (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code>, or <code translate="no">L2_RERANK</code>). In Milvus, search executes in stages across QueryNodes and Proxy: each QueryNode searches its loaded segments and combines their results, and Proxy combines results from all participating QueryNodes before returning the response.</p>
<p>The diagram shows where the three stages sit in that flow. QueryNode × N represents the participating QueryNodes, and Proxy is a separate component:</p>
<p>
  <span class="img-wrapper">
    <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" />
    <span>Function Chain execution stages across QueryNodes and Proxy</span>
  </span>
</p>
<p>Choose the stage that matches the candidate scope and capabilities your ranking policy needs:</p>
<table>
<thead>
<tr><th style="text-align:left">Stage</th><th style="text-align:left">Where it runs</th><th style="text-align:left">When to choose it</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Per segment on a QueryNode, before segment results are combined</td><td style="text-align:left">Rescore candidates early so they survive segment reduction, or run QueryNode-local scoring such as <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Per QueryNode after local segment reduction, before returning candidates upstream</td><td style="text-align:left">Reorder or trim candidates locally on each QueryNode to reduce what gets sent upstream.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Globally in Proxy after results from all QueryNodes are combined</td><td style="text-align:left"><strong>Default choice</strong> for final multi-signal ranking, external model reranking (<code translate="no">fn.rerank_model(...)</code>), or fusing hybrid search sub-searches (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Keep three practical rules in mind when assigning stages in code:</p>
<ul>
<li><strong>Configure only the stages you need</strong>: Most workflows need only a single <code translate="no">L2_RERANK</code> chain. When a request includes multiple stages, Milvus always executes them in <strong>L0 → L1 → L2</strong> order regardless of request order; intermediate variables do not carry across stages, and a later stage cannot recover candidates discarded earlier.</li>
<li><strong>L0 and L1 sort automatically; L2 does not</strong>: After an L0 or L1 chain finishes, Milvus automatically orders the surviving candidates by <code translate="no">$score</code> descending (with <code translate="no">$id</code> ascending as tie-breaker) for upstream reduction. At L2, rewriting <code translate="no">$score</code> does not reorder results unless you add an explicit <code translate="no">sort</code>.</li>
<li><strong>Ordinary search versus hybrid search</strong>: In ordinary search, L0, L1, and L2 all attach to the single search request. In <a href="/docs/multi-vector-search.md">hybrid search</a>, each sub-search can optionally run its own L0 or L1 chain before fusion, while one top-level L2 chain starts with <code translate="no">merge</code> to fuse the sub-searches and apply final reranking.</li>
</ul>
<p>Function Chain cannot be combined in the same request with legacy rerankers (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/with-iterators.md">search iterators</a>, or <code translate="no">order_by</code>. For exact operator allowlists, version requirements, and compatibility limits, see <a href="/docs/function-chain-reference.md">Function Chain Reference</a>.</p>
<h2 id="Next-steps" class="common-anchor-header">Next steps<button data-href="#Next-steps" class="anchor-icon" translate="no">
      <svg translate="no"
        aria-hidden="true"
        focusable="false"
        height="20"
        version="1.1"
        viewBox="0 0 16 16"
        width="16"
      >
        <path
          fill="#0092E4"
          fill-rule="evenodd"
          d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"
        ></path>
      </svg>
    </button></h2><ul>
<li>Follow <a href="/docs/get-started-with-function-chain.md">Get Started with Function Chain</a> to build and run the article-ranking example end to end.</li>
<li>Fuse and rerank multi-vector queries in <a href="/docs/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search with Function Chain</a>.</li>
<li>Score tabular features on QueryNode in <a href="/docs/rerank-with-xgboost.md">Rerank with XGBoost</a>.</li>
<li>Compare approaches and convert existing rankers in <a href="/docs/choose-between-function-chain-and-rerank-functions.md">Choose Between Function Chain and Rerank Functions</a>.</li>
<li>Consult <a href="/docs/function-chain-reference.md">Function Chain Reference</a> for all supported stages, operators (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), built-in expressions (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), minimum versions, and compatibility rules.</li>
</ul>
