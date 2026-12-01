---
id: choose-between-function-chain-and-rerank-functions.md
title: Choose Between Function Chain and Rerank Functions
summary: >-
  Choose between standalone Rerank Functions and Function Chain by scenario, and
  convert existing Weighted, RRF, Decay, and Model rankers.
beta: Milvus 3.0.0+
---
<h1 id="Choose-Between-Function-Chain-and-Rerank-Functions" class="common-anchor-header">Choose Between Function Chain and Rerank Functions<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Choose-Between-Function-Chain-and-Rerank-Functions" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus provides two ways to rerank search results: standalone <a href="/docs/weighted-ranker.md">Rerank Functions</a> (<code translate="no">ranker</code>) for common single-step ranking patterns, and <strong>Function Chain</strong> (<code translate="no">function_chains</code>) for custom multi-step reranking pipelines. Standalone Rerank Functions remain fully supported—switch to Function Chain only when your ranking requirements outgrow a single predefined ranker.</p>
<h2 id="Choose-the-right-approach-for-your-scenario" class="common-anchor-header">Choose the right approach for your scenario<button data-href="#Choose-the-right-approach-for-your-scenario" class="anchor-icon" translate="no">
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
    </button></h2><p>Use a standalone Rerank Function when one predefined strategy already matches your query with minimal setup. Choose Function Chain when you need to compose multiple scoring steps, add business signals after hybrid search fusion, or control where reranking runs across L0, L1, and L2 stages (for how stages work, see <a href="/docs/function-chain-overview.md">Function Chain Overview</a>):</p>
<table>
<thead>
<tr><th style="text-align:left">Your scenario</th><th style="text-align:left">Recommended approach</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Apply one standard strategy (Weighted, RRF, Decay, or Model ranker) with minimal configuration</td><td style="text-align:left">Use standalone Rerank Functions (<code translate="no">ranker</code>)</td></tr>
<tr><td style="text-align:left">Boost or demote candidates with metadata filter expressions or seeded random scoring</td><td style="text-align:left">Use <a href="/docs/boost-ranker.md">Boost Ranker</a></td></tr>
<tr><td style="text-align:left">Combine multiple signals in sequence (such as freshness decay, popularity, and score rounding)</td><td style="text-align:left">Use <strong>Function Chain</strong></td></tr>
<tr><td style="text-align:left">Apply business scoring or external model reranking after hybrid search fusion</td><td style="text-align:left">Use <strong>Function Chain</strong></td></tr>
<tr><td style="text-align:left">Rescore or trim candidates early on QueryNode (L0/L1), or score tabular features with XGBoost</td><td style="text-align:left">Use <strong>Function Chain</strong></td></tr>
</tbody>
</table>
<h2 id="What-changes-when-you-switch" class="common-anchor-header">What changes when you switch<button data-href="#What-changes-when-you-switch" class="anchor-icon" translate="no">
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
    </button></h2><p>If you already use a standalone Rerank Function and decide to rewrite it as a Function Chain, account for four contract differences:</p>
<ul>
<li><strong>Replace <code translate="no">ranker</code> with <code translate="no">function_chains</code></strong>: You cannot pass both <code translate="no">ranker</code> and <code translate="no">function_chains</code> in the same ordinary search or top-level hybrid search request.</li>
<li><strong>Add explicit <code translate="no">sort</code> at L2</strong>: Standalone rankers automatically reorder candidates by the reranked score. In an <code translate="no">L2_RERANK</code> Function Chain, <code translate="no">map(&quot;$score&quot;, ...)</code> updates candidate scores without reordering them—append <code translate="no">.sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> so the rewritten score determines result order.</li>
<li><strong>Combine <code translate="no">fn.decay</code> explicitly with <code translate="no">$score</code></strong>: Standalone <a href="/docs/decay-ranker-overview.md">Decay Ranker</a> computes a decay factor and combines it with vector similarity automatically. In Function Chain, <code translate="no">fn.decay(...)</code> outputs a pure <code translate="no">[0, 1]</code> decay factor that you explicitly combine with <code translate="no">col(&quot;$score&quot;)</code> through <code translate="no">fn.num_combine(...)</code>.</li>
<li><strong>Check signal direction and scale before <code translate="no">fn.num_combine</code></strong>: Standalone Decay Ranker automatically converts <code translate="no">L2</code> and <code translate="no">JACCARD</code> distances into <code translate="no">[0, 1]</code> higher-is-better scores before combining. <code translate="no">fn.num_combine(...)</code> combines raw input values as provided—verify signal polarity and scale (see <a href="/docs/metric.md">Metric Types</a>) before combining scores.</li>
</ul>
<h2 id="Convert-an-existing-rerank-function" class="common-anchor-header">Convert an existing rerank function<button data-href="#Convert-an-existing-rerank-function" class="anchor-icon" translate="no">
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
    </button></h2><p>The before-and-after pairs below show how to rewrite each standalone Rerank Function as an equivalent <code translate="no">FunctionChain</code>. For full operator and expression details, see <a href="/docs/function-chain-reference.md">Function Chain Reference</a>.</p>
<h3 id="Weighted-Ranker-to-mergeweighted" class="common-anchor-header">Weighted Ranker to <code translate="no">merge(&quot;weighted&quot;)</code><button data-href="#Weighted-Ranker-to-mergeweighted" class="anchor-icon" translate="no">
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
    </button></h3><p>Applies to <a href="/docs/multi-vector-search.md">hybrid search</a> (Milvus v3.0.3 or later).</p>
<p><strong>Before (standalone <a href="/docs/weighted-ranker.md">Weighted Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

weighted_ranker = Function(
    name=<span class="hljs-string">&quot;weight&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;weighted&quot;</span>,
        <span class="hljs-string">&quot;weights&quot;</span>: [<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>],
        <span class="hljs-string">&quot;norm_score&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=weighted_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>After (Function Chain):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">weighted_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weight&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>], norm_score=<span class="hljs-literal">True</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=weighted_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="RRF-Ranker-to-mergerrf" class="common-anchor-header">RRF Ranker to <code translate="no">merge(&quot;rrf&quot;)</code><button data-href="#RRF-Ranker-to-mergerrf" class="anchor-icon" translate="no">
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
    </button></h3><p>Applies to <a href="/docs/multi-vector-search.md">hybrid search</a> (Milvus v3.0.3 or later). Function Chain <code translate="no">merge(&quot;rrf&quot;, ...)</code> also supports optional per-sub-search <code translate="no">weights</code> in <code translate="no">[0, 1]</code>.</p>
<p><strong>Before (standalone <a href="/docs/rrf-ranker.md">RRF Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

rrf_ranker = Function(
    name=<span class="hljs-string">&quot;rrf&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;rrf&quot;</span>,
        <span class="hljs-string">&quot;k&quot;</span>: <span class="hljs-number">60</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=rrf_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>After (Function Chain):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">rrf_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rrf&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=rrf_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Decay-Ranker-to-fndecay-and-fnnumcombine" class="common-anchor-header">Decay Ranker to <code translate="no">fn.decay</code> and <code translate="no">fn.num_combine</code><button data-href="#Decay-Ranker-to-fndecay-and-fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p>Applies to ordinary search.</p>
<p><strong>Before (standalone <a href="/docs/decay-ranker-overview.md">Decay Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

decay_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;timestamp&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;exp&quot;</span>,
        <span class="hljs-string">&quot;origin&quot;</span>: <span class="hljs-number">1_767_225_600</span>,
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">0</span>,
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=decay_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>After (Function Chain):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">decay_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;time_decay&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;timestamp&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=<span class="hljs-number">1_767_225_600</span>,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(col(<span class="hljs-string">&quot;$score&quot;</span>), col(<span class="hljs-string">&quot;freshness&quot;</span>), mode=<span class="hljs-string">&quot;multiply&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=decay_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p>Keep these two details aligned during conversion:</p>
<ul>
<li><strong>Time units</strong>: Match <code translate="no">origin</code>, <code translate="no">scale</code>, and <code translate="no">offset</code> to your field’s stored unit (seconds for integer epoch seconds, or epoch microseconds for <code translate="no">TIMESTAMPTZ</code> fields).</li>
<li><strong>Combination mode</strong>: Standalone Decay Ranker multiplies similarity and decay by default (<code translate="no">mode=&quot;multiply&quot;</code> for higher-is-better metrics such as <code translate="no">COSINE</code> or <code translate="no">IP</code>). With Function Chain, you can also switch to <code translate="no">mode=&quot;weighted&quot;</code> or add extra signals such as <code translate="no">popularity</code> in the same <code translate="no">fn.num_combine(...)</code> call.</li>
</ul>
<h3 id="Model-Ranker-to-fnrerankmodel" class="common-anchor-header">Model Ranker to <code translate="no">fn.rerank_model</code><button data-href="#Model-Ranker-to-fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p>Applies to <code translate="no">L2_RERANK</code>.</p>
<p><strong>Before (standalone <a href="/docs/model-ranker-overview.md">Model Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

model_ranker = Function(
    name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;text&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;model&quot;</span>,
        <span class="hljs-string">&quot;provider&quot;</span>: <span class="hljs-string">&quot;voyageai&quot;</span>,
        <span class="hljs-string">&quot;model&quot;</span>: <span class="hljs-string">&quot;rerank-lite-1&quot;</span>,
        <span class="hljs-string">&quot;queries&quot;</span>: [<span class="hljs-string">&quot;how to use function chains&quot;</span>],
        <span class="hljs-string">&quot;truncation&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=model_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>After (Function Chain):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">model_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=model_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Verify-ranking-parity" class="common-anchor-header">Verify ranking parity<button data-href="#Verify-ranking-parity" class="anchor-icon" translate="no">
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
    </button></h2><p>Before switching production traffic from <code translate="no">ranker</code> to <code translate="no">function_chains</code>, verify parity on a representative query set:</p>
<ol>
<li>Run the same queries with <code translate="no">ranker</code> and with the rewritten <code translate="no">function_chains</code> on identical data and <code translate="no">limit</code>.</li>
<li>Confirm that candidate ordering matches expectations—if scores change while order stays unchanged, verify that your L2 chain ends with an explicit <code translate="no">sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code>.</li>
<li>For <code translate="no">L2</code> or <code translate="no">JACCARD</code> collections converted from Decay Ranker, verify score polarity and scale before combining <code translate="no">$score</code> with <code translate="no">fn.decay(...)</code>.</li>
<li>Confirm that <code translate="no">output_fields</code> returns the expected collection fields without relying on chain-internal inputs or intermediate variables.</li>
</ol>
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
<li>Combine fused hybrid search with multi-signal reranking in <a href="/docs/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search with Function Chain</a>.</li>
<li>Add QueryNode tabular scoring in <a href="/docs/rerank-with-xgboost.md">Rerank with XGBoost</a>.</li>
<li>Review all operators, expressions, and limits in <a href="/docs/function-chain-reference.md">Function Chain Reference</a>.</li>
</ul>
