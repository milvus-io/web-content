---
id: function-chain-reference.md
title: 函数链参考Compatible with Milvus 3.0.0+
summary: 有关函数链阶段、操作符、内置表达式、混合搜索合并规则以及兼容性限制的参考资料。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">函数链参考<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>使用函数链自定义搜索和<a href="/docs/zh/multi-vector-search.md">混合搜索候选项的</a>融合、评分、排序和筛选方式。本参考文档记录了链结构、操作符、内置表达式、各阶段的特定行为、最低版本要求以及兼容性限制。</p>
<p>如需完整的可运行操作指南，请<a href="/docs/zh/get-started-with-function-chain.md">参阅《函数链入门》</a>。如需面向具体任务的指南，请参阅<a href="/docs/zh/rerank-hybrid-search-with-function-chain.md">《使用函数链对混合搜索进行重新排序</a>》、<a href="/docs/zh/rerank-with-xgboost.md">《使用 XGBoost 进行重新排序</a>》以及《<a href="/docs/zh/choose-between-function-chain-and-rerank-functions.md">在函数链和重新排序函数之间进行选择</a>》。关于跨 QueryNodes 和代理的执行模型，请参阅<a href="/docs/zh/function-chain-overview.md">《函数链概述》</a>。</p>
<h2 id="Version-requirements" class="common-anchor-header">版本要求<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>按功能划分的最低服务器版本：</p>
<table>
<thead>
<tr><th style="text-align:left">功能</th><th style="text-align:left">最低服务器版本</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">普通搜索<code translate="no">L0_RERANK</code> 和<code translate="no">L2_RERANK</code> ，包括<code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> 测试版</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">混合搜索<code translate="no">merge</code> （位于顶级<code translate="no">L2_RERANK</code> 以及每个子搜索<code translate="no">L0_RERANK</code> /）<code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Dynamic Field（<code translate="no">$meta[...]</code> ）路径作为表达式输入</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">函数链的结构解析<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>函数链由三层组成：执行<strong>阶段</strong>、有序<strong>的操作符</strong>序列，以及在<code translate="no">map</code> 操作符内部求值的<strong>表达式</strong>。</p>
<p>下面的结构片段省略了表达式参数（在<a href="#operators">“操作符</a>”和<a href="#built-in-expressions">“内置表达式</a>”部分中已填入）：</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>每一层都发挥着不同的作用：</p>
<table>
<thead>
<tr><th style="text-align:left">层级</th><th style="text-align:left">作用</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>阶段</strong></td><td style="text-align:left">声明链的运行位置：<code translate="no">FunctionChainStage.L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 或<code translate="no">L2_RERANK</code> 。</td></tr>
<tr><td style="text-align:left"><strong>操作符</strong></td><td style="text-align:left">对候选集应用的有序变换：<code translate="no">merge</code> （仅限混合搜索 L2）、<code translate="no">map</code> 、<code translate="no">sort</code> 以及<code translate="no">limit</code> 。</td></tr>
<tr><td style="text-align:left"><strong>表达式</strong></td><td style="text-align:left">在<code translate="no">map</code> 中求值的计算：<code translate="no">fn.decay(...)</code> 、<code translate="no">fn.num_combine(...)</code> 、<code translate="no">fn.round_decimal(...)</code> 、<code translate="no">fn.rerank_model(...)</code> 以及<code translate="no">fn.xgboost(...)</code> 。</td></tr>
</tbody>
</table>
<p>向<code translate="no">search()</code> 、<code translate="no">hybrid_search()</code> 或<code translate="no">AnnSearchRequest</code> 中的<code translate="no">function_chains</code> 传递一条链或一组链（每个阶段至多一条）：</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">操作符<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p>在顶级<code translate="no">L2_RERANK</code> 链中，将<code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> 用作<a href="/docs/zh/multi-vector-search.md">混合搜索</a>中的<strong>首个且唯一的</strong>合并操作符。<code translate="no">merge</code> 会融合来自所有<code translate="no">AnnSearchRequest</code> 子搜索的候选集，根据候选标识对匹配结果进行去重，计算初始融合的<code translate="no">$score</code> ，并将一个统一的候选集传递给后续的<code translate="no">map</code> 、<code translate="no">sort</code> 和<code translate="no">limit</code> 操作符。</p>
<p>下面的结构片段展示了一个以<code translate="no">merge</code> 开头的顶级混合L2链，以及一个针对<code translate="no">AnnSearchRequest</code> 的可选的、针对每个子搜索的<code translate="no">L0_RERANK</code> 链：</p>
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
<p>支持的<code translate="no">merge</code> 策略和参数：</p>
<table>
<thead>
<tr><th style="text-align:left">策略</th><th style="text-align:left">支持的参数</th><th style="text-align:left">行为</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> （默认<code translate="no">60</code> ，在<code translate="no">(0, 16384)</code> 中为有限值），可选<code translate="no">weights</code> （每个子搜索在<code translate="no">[0, 1]</code> 中包含一个浮点数）</td><td style="text-align:left">跨子搜索的互逆秩融合。拒绝<code translate="no">norm_score</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">必填<code translate="no">weights</code> （每个子搜索在<code translate="no">[0, 1]</code> 中包含一个浮点数），可选<code translate="no">norm_score</code> （在 PyMilvus 中默认为<code translate="no">True</code> ；若省略，则服务器端默认为<code translate="no">false</code> ）</td><td style="text-align:left">子搜索得分的加权线性组合。不接受<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">可选参数<code translate="no">norm_score</code> （在 PyMilvus 中默认值为<code translate="no">True</code> ；若省略，则服务器端默认值为<code translate="no">false</code> ）</td><td style="text-align:left">保留各子搜索中的最高得分。拒绝<code translate="no">weights</code> 和<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">可选参数<code translate="no">norm_score</code> （在 PyMilvus 中默认值为<code translate="no">True</code> ；若省略，则服务器端默认值为<code translate="no">false</code> ）</td><td style="text-align:left">汇总各子搜索的分数。拒绝<code translate="no">weights</code> 和<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">可选参数<code translate="no">norm_score</code> （在 PyMilvus 中默认为<code translate="no">True</code> ；若省略，则服务器端默认为<code translate="no">false</code> ）</td><td style="text-align:left">对匹配候选项的子搜索结果进行分数平均。将拒绝<code translate="no">weights</code> 和<code translate="no">k</code> 。</td></tr>
</tbody>
</table>
<p><code translate="no">merge</code> 的约束条件：</p>
<ul>
<li>仅在<code translate="no">hybrid_search()</code> 中顶级<code translate="no">L2_RERANK</code> 链的索引<code translate="no">0</code> 处有效。</li>
<li>在普通<code translate="no">search()</code> 以及<code translate="no">AnnSearchRequest.function_chains</code> 内部会被拒绝。</li>
<li>当指定<code translate="no">weights</code> 时，其长度必须与<code translate="no">AnnSearchRequest</code> 的子搜索次数相匹配，且每个权重必须是有限的，并且在<code translate="no">[0, 1]</code> 范围内。</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> 该函数会针对每个候选解求解表达式，并将计算结果写入<code translate="no">output</code> 。<code translate="no">map</code> 既不改变候选解的顺序，也不改变候选解的数量，且不会修改已存储的实体。</p>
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
<p><code translate="no">output</code> 目标决定了后续步骤如何使用该结果：</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">角色</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">用户定义的名称（例如，<code translate="no">&quot;freshness&quot;</code> ）</td><td style="text-align:left">存储一个中间变量，可在同一链中的后续操作符中通过<code translate="no">col(&quot;freshness&quot;)</code> 读取。在<code translate="no">output_fields</code> 中不返回该值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">在后续计算、排序和响应评分过程中，替换候选人的当前<code translate="no">$score</code> 系统字段。</td></tr>
</tbody>
</table>
<p>在系统字段中，仅<code translate="no">$score</code> 可写；<code translate="no">$id</code> 为只读，且对任何其他以<code translate="no">$</code> 为前缀的系统名称的写入操作均会被拒绝。</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> 该算法针对每个查询向量独立地重新排序候选项，且不会修改得分或移除候选项。</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">参数</th><th style="text-align:left">参数目的</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">主排序键，可以是字段名，也可以是<code translate="no">col(...)</code> 对现有 Collection 字段、系统字段或中间变量的引用。</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">主排序方向：<code translate="no">True</code> （默认）将较大值放在前面；<code translate="no">False</code> 将较小值放在前面。</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">可选的次要排序键（字段名称或<code translate="no">col(...)</code> ），用于主排序键值相等时。始终按升序排序。</td></tr>
</tbody>
</table>
<p>根据“更高”或“更低”的值是否更优来选择<code translate="no">desc</code> ——请参阅<a href="/docs/zh/metric.md">“指标类型”</a>以了解原始向量搜索得分，或匹配使用<code translate="no">map</code> 重写后的得分的极性。<code translate="no">sort</code> 接受字段引用而非计算表达式；请先在之前的<code translate="no">map</code> 中计算派生值。</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> 在跳过<code translate="no">offset</code> 候选项后，根据每个查询向量从当前排序中保留最多<code translate="no">limit</code> 个候选项。该函数不会对候选项进行排序，也不会计算得分。</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">参数</th><th style="text-align:left">用途</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left"><code translate="no">offset</code> 之后保留的候选项最大数量。必须为正整数。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">在保留结果前跳过的领先候选项数量。必须为非负整数。默认值为<code translate="no">0</code> 。</td></tr>
</tbody>
</table>
<p>在筛选排名靠前的候选人时，将<code translate="no">sort</code> 置于<code translate="no">limit</code> 之前。<code translate="no">limit</code> 是一个上限：若在<code translate="no">offset</code> 之后剩余的候选人数量少于该值，Milvus仅保留现有候选人，且不会检索其他实体。</p>
<h2 id="Built-in-expressions" class="common-anchor-header">内置表达式<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>将表达式传递给<code translate="no">map(output, expr)</code> ，并通过<code translate="no">col(...)</code> 引用集合输入字段、系统字段（<code translate="no">$id</code> 、<code translate="no">$score</code> ）或之前的中间变量。</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSON 和 Dynamic Field 输入<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>表达式输入也可以是带方括号的路径，该路径可读取嵌套在 JSON 字段或<a href="/docs/zh/enable-dynamic-field.md">Dynamic Field</a> 内部的值，其标识符语法与过滤器表达式相同：</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus 按以下顺序解析输入名称：精确的 Schema 字段名称解析为该字段；前缀为 JSON 字段的括号引用解析为该字段内的路径；<code translate="no">$meta[...]</code> 引用解析为 Dynamic Field 内的路径。其他所有情况均被拒绝。</p>
<table>
<thead>
<tr><th style="text-align:left">输入引用</th><th style="text-align:left">解析</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — 与Schema字段匹配的纯名称</td><td style="text-align:left">Collection字段。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — 前缀为 JSON 字段</td><td style="text-align:left">该 JSON 字段内的路径。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Dynamic Field内部的路径。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — 未匹配任何Schema字段的裸名称</td><td style="text-align:left"><strong>被拒绝。</strong>Dynamic Field 输入必须使用显式的<code translate="no">$meta[...]</code> 语法。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> 或<code translate="no">col(&quot;$meta&quot;)</code> — 整个 JSON 根节点</td><td style="text-align:left"><strong>被拒绝。</strong>请指定路径。</td></tr>
</tbody>
</table>
<p>附加规则：</p>
<ul>
<li>JSON 根节点和 JSON 路径不能用作<code translate="no">map</code> 输出；仅命名输出和<code translate="no">$score</code> 可写入。</li>
<li>JSON-path 输入需要显式指定输入数据类型。支持的提示包括<code translate="no">BOOL</code> 、<code translate="no">INT64</code> 、<code translate="no">DOUBLE</code> 和<code translate="no">VARCHAR</code> ，且提示必须与存储的 JSON 值类型匹配（<code translate="no">JSON</code> 本身将被拒绝）。普通字段输入可选提示，该提示必须与字段的数据类型兼容。</li>
</ul>
<p>数据类型提示是通过<code translate="no">map</code> 操作符的<code translate="no">$input_data_types</code> 参数提供的：这是一个数据类型枚举值的数组，按输入顺序为每个表达式输入提供一个值，其长度必须等于操作符的输入个数。</p>
<div class="alert note">
<p><strong>SDK 支持</strong>：自与 Milvus v3.0.8 配套发布的 SDK 版本起（pymilvus 3.0.5、Java SDK 3.0.15、Node.js SDK 3.0.12）， 目前尚无 SDK 提供专用的类型提示参数——pymilvus 的 `<code translate="no">map()</code> ` 以及 `<code translate="no">fn.*</code> ` 构建器均不传递 `<code translate="no">$input_data_types</code>`，因此尚无法通过 pymilvus 公共 API 使用 JSON-path 和 dynamic-path 输入。在您的 SDK 提供该提示参数之前，请在表达式中引用普通模式字段。</p>
</div>
<p>内置表达式摘要：</p>
<table>
<thead>
<tr><th style="text-align:left">表达式</th><th style="text-align:left">支持的处理阶段</th><th style="text-align:left">输入字段</th><th style="text-align:left">输出类型</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1个数值型或<code translate="no">TIMESTAMPTZ</code> 字段</td><td style="text-align:left"><code translate="no">FLOAT</code> 输入<code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">2个或更多数值字段</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1个<code translate="no">FLOAT</code> 字段</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">仅限L2</td><td style="text-align:left">1 个<code translate="no">VARCHAR</code> 字段</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 个或多个数值特征字段</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> 将参考点之间的距离转换为<code translate="no">[0, 1]</code> 中的<code translate="no">FLOAT</code> 衰减分数。</p>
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
<tr><th style="text-align:left">参数</th><th style="text-align:left">必填</th><th style="text-align:left">约束和行为</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">是</td><td style="text-align:left"><code translate="no">col(...)</code> 引用一个数值字段或<code translate="no">TIMESTAMPTZ</code> 字段（以纪元微秒为单位进行计算）。</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">是</td><td style="text-align:left">衰减曲线：<code translate="no">&quot;gauss&quot;</code> 、<code translate="no">&quot;exp&quot;</code> 或<code translate="no">&quot;linear&quot;</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">是</td><td style="text-align:left">衰减得分等于<code translate="no">1.0</code> 时的参考点。必须使用与<code translate="no">value</code> 相同的单位。</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">是</td><td style="text-align:left">从<code translate="no">origin</code> （超出<code translate="no">offset</code> 范围）开始，分数达到<code translate="no">decay</code> 时的距离。必须为<code translate="no">&gt; 0</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">否</td><td style="text-align:left"><code translate="no">origin</code> 周围的零衰减平台距离。必须为<code translate="no">&gt;= 0</code> 。默认值为<code translate="no">0</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">否</td><td style="text-align:left">在距离<code translate="no">origin ± (offset + scale)</code> 处的目标分数。必须满足<code translate="no">0.001 &lt;= decay &lt;= 0.999</code> 。默认值为<code translate="no">0.5</code> 。</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> 将两个或多个数值输入合并为一个<code translate="no">FLOAT</code> 值。如果某个候选项的任何输入值为 NULL，则合并后的输出值为 NULL。</p>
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
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">计算</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">将所有输入值相加（默认）。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">将所有输入值相乘。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">选择最小的输入值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">选择最大的输入值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">计算所有输入值的算术平均值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">将每个输入值乘以其在<code translate="no">weights</code> 中的对应权重，然后将各乘积相加。</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> 在“<code translate="no">mode=&quot;weighted&quot;</code> ”模式下（每个输入按匹配顺序对应一个数值权重）必须使用该操作，而在其他模式下则被拒绝。权重表达的是相对重要性，而不对输入范围进行归一化——有关距离和相似度得分的语义，请参阅<a href="/docs/zh/metric.md">“度量类型”</a>。</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> 将<code translate="no">FLOAT</code> （32位浮点数）输入字段四舍五入至<code translate="no">decimal</code> 位小数，并输出<code translate="no">FLOAT</code> 值。不接受<code translate="no">DOUBLE</code> 和整数输入。NULL值保持为NULL。</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> 必须是介于<code translate="no">0</code> 到<code translate="no">6</code> 之间的整数。舍入操作会修改数值分数本身；若舍入导致分数并列，请将<code translate="no">tie_break_col</code> 传递给后续的<code translate="no">sort</code> 。</p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> <strong>仅</strong>在<strong>L2 层</strong>运行，并调用外部重新排序模型服务，针对单个<code translate="no">VARCHAR</code> 文本字段与查询字符串进行评分，生成<code translate="no">FLOAT</code> 分数。NULL 文本值将被视为空字符串。</p>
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
<tr><th style="text-align:left">参数</th><th style="text-align:left">必填</th><th style="text-align:left">约束和行为</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">是</td><td style="text-align:left"><code translate="no">col(...)</code> 引用一个<code translate="no">VARCHAR</code> 文本字段。</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">是</td><td style="text-align:left">非空查询字符串列表，且列表中每个元素均为非空。该列表的长度必须与搜索请求中的查询向量（<code translate="no">nq</code> ）数量相匹配。</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> 以及提供商选项</td><td style="text-align:left">是</td><td style="text-align:left">转发给已配置提供程序（<code translate="no">vllm</code> 、<code translate="no">tei</code> 、<code translate="no">siliconflow</code> 、<code translate="no">cohere</code> 、<code translate="no">voyageai</code> 、<code translate="no">ali</code> 或<code translate="no">huggingface</code> ）的外部重新排序提供程序参数。有关提供程序选项和凭据，请参阅《<a href="/docs/zh/model-ranker-overview.md">模型排名器概述》</a>。</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> 在 QueryNode (<strong>L0</strong>) 上对已注册的 UBJ XGBoost 模型进行评估，并输出<code translate="no">FLOAT</code> 预测分数。请先通过<a href="/docs/zh/manage-file-resources.md">“管理文件资源</a>”注册 UBJ 模型文件。</p>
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
<tr><th style="text-align:left">参数</th><th style="text-align:left">必填</th><th style="text-align:left">约束条件和行为</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">是</td><td style="text-align:left">一个或多个位置型<code translate="no">col(...)</code> 数值特征输入，其数量和顺序需与已训练的UBJ模型的特征数量和顺序相匹配。不支持字面量参数。</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">是</td><td style="text-align:left">指向 UBJ XGBoost 模型的已注册文件资源的非空名称。</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">否</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> （应用支持的模型目标变换，例如针对<code translate="no">binary:logistic</code> 的sigmoid，默认）或<code translate="no">&quot;raw&quot;</code> （返回原始树边界）。</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> 由于Proxy不同步文件资源，因此该参数在L2中不可用。</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">特定阶段的行为<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>声明的阶段控制允许使用哪些操作符和表达式、链可见哪些候选作用域，以及 Milvus 是否应用自动尾部操作。有关在 L0、L1 和 L2 之间进行选择的概念性指导，请参阅<a href="/docs/zh/function-chain-overview.md">“函数链概述”</a>。</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">阶段功能矩阵<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>这三个阶段均支持<code translate="no">fn.decay(...)</code> 、<code translate="no">fn.num_combine(...)</code> 和<code translate="no">fn.round_decimal(...)</code> 。下表列出了操作符及各阶段特有的表达式可用性：</p>
<table>
<thead>
<tr><th style="text-align:left">搜索类型</th><th style="text-align:left">处理阶段</th><th style="text-align:left">支持的操作符</th><th style="text-align:left">阶段特有的表达式</th><th style="text-align:left">链后排序和分页</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">普通搜索</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">按<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC自动排序。</td></tr>
<tr><td style="text-align:left">普通搜索</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>，<code translate="no">sort</code> ，<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">在所有 L1 操作之后，按<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC 自动排序。</td></tr>
<tr><td style="text-align:left">普通搜索</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>,<code translate="no">sort</code>,<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">不进行自动<code translate="no">sort</code> 或<code translate="no">limit</code> 排序。</td></tr>
<tr><td style="text-align:left">混合搜索（按<code translate="no">AnnSearchRequest</code> ）</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">在该子搜索中，按<code translate="no">$score</code> DESC自动排序，按<code translate="no">$id</code> ASC排序。</td></tr>
<tr><td style="text-align:left">混合搜索（依据<code translate="no">AnnSearchRequest</code> ）</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>，<code translate="no">sort</code> ，<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">在该子搜索中，按<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC自动排序。</td></tr>
<tr><td style="text-align:left">混合搜索（顶级<code translate="no">hybrid_search</code> ）</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> （必须首先指定），然后是<code translate="no">map</code> 、<code translate="no">sort</code> ，<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">用户操作后不自动执行<code translate="no">sort</code> ；若未指定二级<code translate="no">limit</code> ，则应用混合请求<code translate="no">limit</code> 和<code translate="no">offset</code> 。</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">各阶段的执行细节<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0（<code translate="no">L0_RERANK</code> ）</strong>：在每个QueryNode内部，针对每个分段在本地分段缩减之前运行。由于Milvus会在L0之后自动按<code translate="no">$score</code> 降序（平局时按<code translate="no">$id</code> 升序）对每个分段的候选结果进行排序，因此重写<code translate="no">$score</code> 会改变哪些候选结果能通过分段缩减。<code translate="no">sort</code> 和<code translate="no">limit</code> 在L0阶段会被拒绝。</li>
<li><strong>L1（<code translate="no">L1_RERANK</code> ）</strong>：在每个 QueryNode 上，于本地分段缩减之后、将候选结果回传上游之前运行。用户定义的<code translate="no">sort</code> 和<code translate="no">limit</code> 在该 QueryNode 上本地运行——被 L1<code translate="no">limit</code> 移除的候选结果无法进入上游缩减或 L2——随后 Milvus 通过<code translate="no">$score</code> （降序）和<code translate="no">$id</code> （升序）对幸存的候选结果进行规范化处理，然后将其回传上游。</li>
<li><strong>L2（<code translate="no">L2_RERANK</code> ）</strong>：在跨QueryNode归约后（以及在混合搜索中<code translate="no">merge</code> 之后）于代理节点上运行。在普通搜索中，Milvus不会附加隐式<code translate="no">sort</code> 或<code translate="no">limit</code> ；在重写<code translate="no">$score</code> 后，需显式添加<code translate="no">sort</code> ，以便重写后的得分决定响应顺序。</li>
</ul>
<p>中间变量的作用域严格限定在创建它们的链中。它们不会跨越不同阶段（<code translate="no">L0 → L1 → L2</code> ）、跨越混合子搜索，也不会从子搜索传递到顶级混合 L2 链中。</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">兼容性与限制<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>在将函数链与其他搜索功能结合使用时，请查看以下请求级规则：</p>
<table>
<thead>
<tr><th style="text-align:left">功能或设置</th><th style="text-align:left">与函数链的兼容性</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">传统<code translate="no">ranker</code> /<code translate="no">function_score</code> （普通搜索）</td><td style="text-align:left"><strong>不兼容。</strong>普通搜索会拒绝同时通过<code translate="no">function_chains</code> 和<code translate="no">ranker</code> （<code translate="no">function_score</code> ）的请求。</td></tr>
<tr><td style="text-align:left">旧版<code translate="no">ranker</code> /<code translate="no">function_score</code> （混合搜索）</td><td style="text-align:left"><strong>在顶级层面互斥。</strong>顶级<code translate="no">function_chains</code> 不能与旧版<code translate="no">ranker</code> 或<code translate="no">function_score</code> 结合使用。每个子搜索的 L0/L1 链可以与旧版顶级<code translate="no">ranker</code> 或顶级 L2<code translate="no">function_chains</code> 共存，但不能与顶级<code translate="no">function_score</code> 共存。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh/with-iterators.md">搜索迭代器</a></td><td style="text-align:left"><strong>不兼容。</strong>函数链不能与搜索迭代器（<code translate="no">SearchIteratorV2</code> ）一起使用。</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>不兼容。</strong>请求不能同时指定<code translate="no">order_by</code> 和<code translate="no">function_chains</code> 。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh/search-aggregation.md">搜索聚合</a></td><td style="text-align:left"><strong>L1 不兼容。</strong> <code translate="no">L1_RERANK</code> 链不能与<code translate="no">search_aggregation</code> 一起使用。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh/grouping-search.md">分组搜索</a>(<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>受支持。</strong>在普通搜索中，L1 和 L2 链均支持<code translate="no">group_by_field</code> 。在混合搜索中，每个子搜索都会运行请求级别的<code translate="no">group_by_field</code> ，而顶级 L2 链负责在<code translate="no">merge</code> 之后进行最终排序和结果整形。</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>独立。</strong>Milvus 会自动获取链所引用的 Collection 字段，但不会将其添加到响应中；只有<code translate="no">output_fields</code> 中列出的字段才会出现在每个返回的实体中。有关输入与输出的投影流程，请参阅《<a href="/docs/zh/function-chain-overview.md">函数链概述》</a>。</td></tr>
<tr><td style="text-align:left">系统字段</td><td style="text-align:left"><code translate="no">$id</code> 为只读；<code translate="no">$score</code> 既可读也可写。写入任何其他以<code translate="no">$</code> 为前缀的系统名称都会被拒绝。</td></tr>
<tr><td style="text-align:left">阶段基数</td><td style="text-align:left">每个请求中的每个阶段最多包含一条链；重复的阶段和空链（零个操作符）将被拒绝。</td></tr>
</tbody>
</table>
