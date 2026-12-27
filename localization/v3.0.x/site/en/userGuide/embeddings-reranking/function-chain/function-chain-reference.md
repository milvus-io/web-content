---
id: function-chain-reference.md
title: Function Chain Reference
summary: >-
  Reference for Function Chain stages, operators, built-in expressions, hybrid
  search merge rules, and compatibility limits.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Function Chain Reference<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Use Function Chain to customize how search and <a href="/docs/multi-vector-search.md">hybrid search</a> candidates are fused, scored, ordered, and trimmed. This reference documents chain structure, operators, built-in expressions, stage-specific behavior, minimum version requirements, and compatibility limits.</p>
<p>For a complete runnable walkthrough, see <a href="/docs/get-started-with-function-chain.md">Get Started with Function Chain</a>. For task-oriented guides, see <a href="/docs/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search with Function Chain</a>, <a href="/docs/rerank-with-xgboost.md">Rerank with XGBoost</a>, and <a href="/docs/choose-between-function-chain-and-rerank-functions.md">Choose Between Function Chain and Rerank Functions</a>. For the execution model across QueryNodes and Proxy, see <a href="/docs/function-chain-overview.md">Function Chain Overview</a>.</p>
<h2 id="Version-requirements" class="common-anchor-header">Version requirements<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Minimum server version by capability:</p>
<table>
<thead>
<tr><th style="text-align:left">Capability</th><th style="text-align:left">Minimum server version</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Ordinary search <code translate="no">L0_RERANK</code> and <code translate="no">L2_RERANK</code>, including <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Hybrid search <code translate="no">merge</code> at top-level <code translate="no">L2_RERANK</code> and per-sub-search <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Dynamic-field (<code translate="no">$meta[...]</code>) paths as expression inputs</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomy of a function chain<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>A function chain is composed of three layers: an execution <strong>stage</strong>, an ordered sequence of <strong>operators</strong>, and <strong>expressions</strong> evaluated inside <code translate="no">map</code> operators.</p>
<p>The structural excerpt below omits expression arguments (filled in under <a href="#operators">Operators</a> and <a href="#built-in-expressions">Built-in expressions</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Each layer serves a distinct role:</p>
<table>
<thead>
<tr><th style="text-align:left">Layer</th><th style="text-align:left">Role</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Stage</strong></td><td style="text-align:left">Declares where the chain runs: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code>, or <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Operators</strong></td><td style="text-align:left">Ordered transformations applied to the candidate set: <code translate="no">merge</code> (hybrid search L2 only), <code translate="no">map</code>, <code translate="no">sort</code>, and <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Expressions</strong></td><td style="text-align:left">Calculations evaluated inside <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code>, and <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Pass one chain or a list of chains (at most one per stage) to <code translate="no">function_chains</code> in <code translate="no">search()</code>, <code translate="no">hybrid_search()</code>, or <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operators<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Use <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> as the <strong>first and only</strong> merge operator in a top-level <code translate="no">L2_RERANK</code> chain for <a href="/docs/multi-vector-search.md">hybrid search</a>. <code translate="no">merge</code> fuses candidate sets from all <code translate="no">AnnSearchRequest</code> sub-searches, deduplicates hits by candidate identity, computes the initial fused <code translate="no">$score</code>, and passes one unified candidate set to subsequent <code translate="no">map</code>, <code translate="no">sort</code>, and <code translate="no">limit</code> operators.</p>
<p>The structural excerpt below shows a top-level hybrid L2 chain starting with <code translate="no">merge</code>, alongside an optional per-sub-search <code translate="no">L0_RERANK</code> chain on an <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Supported <code translate="no">merge</code> strategies and parameters:</p>
<table>
<thead>
<tr><th style="text-align:left">Strategy</th><th style="text-align:left">Accepted parameters</th><th style="text-align:left">Behavior</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (default <code translate="no">60</code>, finite in <code translate="no">(0, 16384)</code>), optional <code translate="no">weights</code> (one float in <code translate="no">[0, 1]</code> per sub-search)</td><td style="text-align:left">Reciprocal Rank Fusion across sub-searches. Rejects <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Required <code translate="no">weights</code> (one float in <code translate="no">[0, 1]</code> per sub-search), optional <code translate="no">norm_score</code> (defaults to <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> on the server if omitted)</td><td style="text-align:left">Weighted linear combination of sub-search scores. Rejects <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (defaults to <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> on the server if omitted)</td><td style="text-align:left">Retains the maximum score across sub-searches. Rejects <code translate="no">weights</code> and <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (defaults to <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> on the server if omitted)</td><td style="text-align:left">Sums scores across sub-searches. Rejects <code translate="no">weights</code> and <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (defaults to <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> on the server if omitted)</td><td style="text-align:left">Averages scores across sub-searches that matched the candidate. Rejects <code translate="no">weights</code> and <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Constraints for <code translate="no">merge</code>:</p>
<ul>
<li>Valid only at index <code translate="no">0</code> of a top-level <code translate="no">L2_RERANK</code> chain in <code translate="no">hybrid_search()</code>.</li>
<li>Rejected in ordinary <code translate="no">search()</code> and inside <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>When <code translate="no">weights</code> is specified, its length must match the number of <code translate="no">AnnSearchRequest</code> sub-searches, and every weight must be finite and within <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> evaluates an expression for every candidate and writes the computed value to <code translate="no">output</code>. <code translate="no">map</code> changes neither candidate order nor candidate count, and does not modify stored entities.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>The <code translate="no">output</code> destination determines how later steps use the result:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">Role</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">User-defined name (for example, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Stores an intermediate variable readable through <code translate="no">col(&quot;freshness&quot;)</code> in later operators of the same chain. Not returned in <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Replaces the candidate’s current <code translate="no">$score</code> system field for subsequent calculations, sorting, and response scoring.</td></tr>
</tbody>
</table>
<p>Among system fields, only <code translate="no">$score</code> is writable; <code translate="no">$id</code> is read-only, and writing any other <code translate="no">$</code>-prefixed system name is rejected.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> reorders candidates independently for each query vector without modifying scores or removing candidates.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Purpose</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Primary sort key as a field name or <code translate="no">col(...)</code> reference to an existing collection field, system field, or intermediate variable.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Primary sort direction: <code translate="no">True</code> (default) places larger values first; <code translate="no">False</code> places smaller values first.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Optional secondary key (field name or <code translate="no">col(...)</code>) used when primary values are equal. Always sorts ascending.</td></tr>
</tbody>
</table>
<p>Choose <code translate="no">desc</code> based on whether higher or lower values are better—see <a href="/docs/metric.md">Metric Types</a> for original vector-search scores, or match the polarity of your rewritten score after <code translate="no">map</code>. <code translate="no">sort</code> accepts field references rather than calculation expressions; compute derived values in a preceding <code translate="no">map</code> first.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> retains up to <code translate="no">limit</code> candidates from the current order per query vector after skipping <code translate="no">offset</code> candidates. It does not sort candidates or calculate scores.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Purpose</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Maximum number of candidates to retain after <code translate="no">offset</code>. Must be a positive integer.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Number of leading candidates to skip before retaining results. Must be a non-negative integer. Defaults to <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>Place <code translate="no">sort</code> before <code translate="no">limit</code> when selecting top-ranked candidates. <code translate="no">limit</code> is an upper bound: if fewer candidates remain after <code translate="no">offset</code>, Milvus retains only those available and does not retrieve additional entities.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Built-in expressions<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Pass expressions to <code translate="no">map(output, expr)</code> and reference collection input fields, system fields (<code translate="no">$id</code>, <code translate="no">$score</code>), or earlier intermediate variables through <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSON and dynamic-field inputs<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>An expression input can also be a bracketed path that reads a value nested inside a JSON field or the <a href="/docs/enable-dynamic-field.md">dynamic field</a>, using the same identifier syntax as filter expressions:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus resolves an input name in this order: an exact schema-field name resolves to that field; a bracketed reference whose prefix is a JSON field resolves as a path inside that field; and a <code translate="no">$meta[...]</code> reference resolves as a path inside the dynamic field. Everything else is rejected.</p>
<table>
<thead>
<tr><th style="text-align:left">Input reference</th><th style="text-align:left">Resolution</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — plain name matching a schema field</td><td style="text-align:left">The collection field.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — prefix is a JSON field</td><td style="text-align:left">Path inside that JSON field.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Path inside the dynamic field.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — bare name that matches no schema field</td><td style="text-align:left"><strong>Rejected.</strong> Dynamic-field inputs must use explicit <code translate="no">$meta[...]</code> syntax.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> or <code translate="no">col(&quot;$meta&quot;)</code> — whole JSON root</td><td style="text-align:left"><strong>Rejected.</strong> Specify a path instead.</td></tr>
</tbody>
</table>
<p>Additional rules:</p>
<ul>
<li>JSON roots and JSON paths cannot be used as <code translate="no">map</code> outputs; only named outputs and <code translate="no">$score</code> are writable.</li>
<li>A JSON-path input requires an explicit input data type. Supported hints are <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code>, and <code translate="no">VARCHAR</code>, and the hint must match the stored JSON value type (<code translate="no">JSON</code> itself is rejected). Plain-field inputs take an optional hint, which must be compatible with the field’s data type.</li>
</ul>
<p>The data type hints are supplied per <code translate="no">map</code> operator through the operator’s <code translate="no">$input_data_types</code> parameter: an array of data type enum values, one per expression input in input order, whose length must equal the operator’s input count.</p>
<div class="alert note">
<p><strong>SDK support</strong>: as of the SDK releases paired with Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), no SDK exposes a dedicated type-hint parameter — pymilvus <code translate="no">map()</code> and the <code translate="no">fn.*</code> builders do not pass <code translate="no">$input_data_types</code>, so JSON-path and dynamic-path inputs are not yet usable through pymilvus public APIs. Until your SDK exposes the hint parameter, reference plain schema fields in expressions instead.</p>
</div>
<p>Summary of built-in expressions:</p>
<table>
<thead>
<tr><th style="text-align:left">Expression</th><th style="text-align:left">Supported stages</th><th style="text-align:left">Input fields</th><th style="text-align:left">Output type</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 numeric or <code translate="no">TIMESTAMPTZ</code> field</td><td style="text-align:left"><code translate="no">FLOAT</code> in <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 or more numeric fields</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 <code translate="no">FLOAT</code> field</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">L2 only</td><td style="text-align:left">1 <code translate="no">VARCHAR</code> field</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 or more numeric feature fields</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> converts distance from a reference point into a <code translate="no">FLOAT</code> decay score in <code translate="no">[0, 1]</code>.</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Required</th><th style="text-align:left">Constraints and behavior</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Yes</td><td style="text-align:left"><code translate="no">col(...)</code> referencing a numeric field or a <code translate="no">TIMESTAMPTZ</code> field (evaluated in epoch microseconds).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Yes</td><td style="text-align:left">Decay curve: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code>, or <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Yes</td><td style="text-align:left">Reference point where the decay score equals <code translate="no">1.0</code>. Must use the same unit as <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Yes</td><td style="text-align:left">Distance from <code translate="no">origin</code> (beyond <code translate="no">offset</code>) where the score reaches <code translate="no">decay</code>. Must be <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">No</td><td style="text-align:left">Zero-decay plateau distance around <code translate="no">origin</code>. Must be <code translate="no">&gt;= 0</code>. Defaults to <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">No</td><td style="text-align:left">Target score at distance <code translate="no">origin ± (offset + scale)</code>. Must satisfy <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. Defaults to <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> combines two or more numeric inputs into one <code translate="no">FLOAT</code> value. If any input value for a candidate is NULL, the combined output value is NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Calculation</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Adds all input values (default).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Multiplies all input values.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Selects the smallest input value.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Selects the largest input value.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Computes the arithmetic mean of all input values.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Multiplies each input by its matching weight in <code translate="no">weights</code> and sums the products.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> is required when <code translate="no">mode=&quot;weighted&quot;</code> (with one numeric weight per input in matching order) and rejected for all other modes. Weights express relative importance without normalizing input ranges—see <a href="/docs/metric.md">Metric Types</a> for distance and similarity score semantics.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> rounds a <code translate="no">FLOAT</code> (32-bit floating-point) input field to <code translate="no">decimal</code> decimal places and outputs a <code translate="no">FLOAT</code> value. <code translate="no">DOUBLE</code> and integer inputs are not accepted. NULL values remain NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> must be an integer from <code translate="no">0</code> through <code translate="no">6</code>. Rounding modifies the numeric score itself; if rounding creates score ties, pass <code translate="no">tie_break_col</code> to a subsequent <code translate="no">sort</code>.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> runs at <strong>L2 only</strong> and calls an external rerank model service to score a single <code translate="no">VARCHAR</code> text field against query strings, producing a <code translate="no">FLOAT</code> score. NULL text values are treated as empty strings.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Required</th><th style="text-align:left">Constraints and behavior</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Yes</td><td style="text-align:left"><code translate="no">col(...)</code> referencing one <code translate="no">VARCHAR</code> text field.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Yes</td><td style="text-align:left">Non-empty list of non-empty query strings. The list length must match the number of query vectors (<code translate="no">nq</code>) in the search request.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> and provider options</td><td style="text-align:left">Yes</td><td style="text-align:left">External rerank provider parameters forwarded to the configured provider (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code>, or <code translate="no">huggingface</code>). See <a href="/docs/model-ranker-overview.md">Model Ranker Overview</a> for provider options and credentials.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> evaluates a registered UBJ XGBoost model on QueryNode (<strong>L0</strong>) and outputs a <code translate="no">FLOAT</code> prediction score. Register the UBJ model file first using <a href="/docs/manage-file-resources.md">Manage File Resources</a>.</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Required</th><th style="text-align:left">Constraints and behavior</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Yes</td><td style="text-align:left">One or more positional <code translate="no">col(...)</code> numeric feature inputs matching the trained UBJ model’s feature count and order. Literal arguments are not supported.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Yes</td><td style="text-align:left">Non-empty name of the registered file resource pointing to the UBJ XGBoost model.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">No</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (applies supported model objective transforms such as sigmoid for <code translate="no">binary:logistic</code>, default) or <code translate="no">&quot;raw&quot;</code> (returns raw tree margin).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> is unavailable at L2 because Proxy does not synchronize file resources.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Stage-specific behavior<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>The declared stage controls which operators and expressions are allowed, which candidate scope the chain sees, and whether Milvus applies automatic trailing operations. For conceptual guidance on choosing between L0, L1, and L2, see <a href="/docs/function-chain-overview.md">Function Chain Overview</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Stage capability matrix<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>All three stages support <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, and <code translate="no">fn.round_decimal(...)</code>. The matrix lists operator and stage-specific expression availability:</p>
<table>
<thead>
<tr><th style="text-align:left">Search type</th><th style="text-align:left">Stage</th><th style="text-align:left">Supported operators</th><th style="text-align:left">Stage-specific expressions</th><th style="text-align:left">Post-chain ordering and pagination</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Ordinary search</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Automatic sort by <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC.</td></tr>
<tr><td style="text-align:left">Ordinary search</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Automatic sort by <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC after all L1 ops.</td></tr>
<tr><td style="text-align:left">Ordinary search</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">No automatic <code translate="no">sort</code> or <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Hybrid search (per <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Automatic sort by <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC within that sub-search.</td></tr>
<tr><td style="text-align:left">Hybrid search (per <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Automatic sort by <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC within that sub-search.</td></tr>
<tr><td style="text-align:left">Hybrid search (top-level <code translate="no">hybrid_search</code>)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (required first), then <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">No automatic <code translate="no">sort</code> after user ops; if no L2 <code translate="no">limit</code> is specified, applies the hybrid request <code translate="no">limit</code> and <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Execution details by stage<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Runs per segment inside each QueryNode before local segment reduction. Because Milvus automatically sorts each segment’s candidates by <code translate="no">$score</code> descending (tie-broken by <code translate="no">$id</code> ascending) after L0, rewriting <code translate="no">$score</code> changes which candidates survive segment reduction. <code translate="no">sort</code> and <code translate="no">limit</code> are rejected at L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Runs on each QueryNode after local segment reduction and before returning candidates upstream. User-defined <code translate="no">sort</code> and <code translate="no">limit</code> run locally on that QueryNode—candidates removed by an L1 <code translate="no">limit</code> cannot reach upstream reduction or L2—and Milvus then normalizes surviving candidates by <code translate="no">$score</code> descending, <code translate="no">$id</code> ascending before returning them upstream.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Runs in Proxy after cross-QueryNode reduction (and after <code translate="no">merge</code> in hybrid search). In ordinary search, Milvus does not append an implicit <code translate="no">sort</code> or <code translate="no">limit</code>; add explicit <code translate="no">sort</code> after rewriting <code translate="no">$score</code> so the rewritten score governs response order.</li>
</ul>
<p>Intermediate variables are scoped strictly to the chain that created them. They do not carry across stages (<code translate="no">L0 → L1 → L2</code>), across hybrid sub-searches, or from sub-searches into a top-level hybrid L2 chain.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Compatibility and limits<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Review the following request-level rules when combining Function Chain with other search features:</p>
<table>
<thead>
<tr><th style="text-align:left">Feature or setting</th><th style="text-align:left">Compatibility with Function Chain</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Legacy <code translate="no">ranker</code> / <code translate="no">function_score</code> (ordinary search)</td><td style="text-align:left"><strong>Not compatible.</strong> Ordinary search rejects requests that pass both <code translate="no">function_chains</code> and <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left">Legacy <code translate="no">ranker</code> / <code translate="no">function_score</code> (hybrid search)</td><td style="text-align:left"><strong>Mutually exclusive at top level.</strong> Top-level <code translate="no">function_chains</code> cannot be combined with a legacy <code translate="no">ranker</code> or <code translate="no">function_score</code>. Per-sub-search L0/L1 chains can coexist with a legacy top-level <code translate="no">ranker</code> or a top-level L2 <code translate="no">function_chains</code>, but not with top-level <code translate="no">function_score</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/with-iterators.md">Search iterators</a></td><td style="text-align:left"><strong>Not compatible.</strong> Function Chain cannot be used with search iterators (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Not compatible.</strong> Requests cannot specify both <code translate="no">order_by</code> and <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/search-aggregation.md">Search aggregation</a></td><td style="text-align:left"><strong>L1 not compatible.</strong> <code translate="no">L1_RERANK</code> chains cannot be used with <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/grouping-search.md">Grouping search</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Supported.</strong> In ordinary search, L1 and L2 chains accept <code translate="no">group_by_field</code>. In hybrid search, request-level <code translate="no">group_by_field</code> runs in each sub-search, while the top-level L2 chain owns final ordering and shaping after <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Independent.</strong> Milvus automatically fetches collection fields referenced by the chain without adding them to the response; only fields listed in <code translate="no">output_fields</code> appear in each returned entity. See <a href="/docs/function-chain-overview.md">Function Chain Overview</a> for the input-versus-output projection flow.</td></tr>
<tr><td style="text-align:left">System fields</td><td style="text-align:left"><code translate="no">$id</code> is read-only; <code translate="no">$score</code> is readable and writable. Writing any other <code translate="no">$</code>-prefixed system name is rejected.</td></tr>
<tr><td style="text-align:left">Stage cardinality</td><td style="text-align:left">At most one chain per stage in a request; duplicate stages and empty chains (zero operators) are rejected.</td></tr>
</tbody>
</table>
