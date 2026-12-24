---
id: function-chain-reference.md
title: 函式鏈參考手冊Compatible with Milvus 3.0.0+
summary: 有關函數鏈各階段、運算子、內建表達式、混合搜尋合併規則及相容性限制的參考資料。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">函式鏈參考手冊<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>使用「函數鏈」來自訂搜尋<a href="/docs/zh-hant/multi-vector-search.md">與混合搜尋候選項</a>的融合、評分、排序及篩選方式。本參考文件記載了鏈結構、運算子、內建表達式、各階段的特定行為、最低版本需求以及相容性限制。</p>
<p>如需完整的可執行操作指南，<a href="/docs/zh-hant/get-started-with-function-chain.md">請參閱《函數鏈入門》</a>。如需以任務為導向的指南，請參閱<a href="/docs/zh-hant/rerank-hybrid-search-with-function-chain.md">《使用函數鏈重新排序混合搜尋</a>》、<a href="/docs/zh-hant/rerank-with-xgboost.md">《使用 XGBoost 重新排序</a>》以及《<a href="/docs/zh-hant/choose-between-function-chain-and-rerank-functions.md">在函數鏈與重新排序函式之間進行選擇</a>》。關於 QueryNodes 與 Proxy 之間的執行模型，請參閱《<a href="/docs/zh-hant/function-chain-overview.md">函數鏈概述》</a>。</p>
<h2 id="Version-requirements" class="common-anchor-header">版本需求<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>依功能區分的最低伺服器版本：</p>
<table>
<thead>
<tr><th style="text-align:left">功能</th><th style="text-align:left">最低伺服器版本</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">一般搜尋<code translate="no">L0_RERANK</code> 及<code translate="no">L2_RERANK</code> ，包含<code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">混合搜尋<code translate="no">merge</code> 位於頂層<code translate="no">L2_RERANK</code> 以及各子搜尋<code translate="no">L0_RERANK</code> /<code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">將動態欄位（<code translate="no">$meta[...]</code> ）路徑作為表達式輸入</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">函式鏈的結構解析<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>函式鏈由三個層級組成：執行<strong>階段</strong>、有序的<strong>運算子</strong>序列，以及在<code translate="no">map</code> 運算子內部求值的<strong>表達式</strong>。</p>
<p>以下結構摘錄省略了表達式參數（詳見「<a href="#operators">運算子</a>」與「<a href="#built-in-expressions">內建表達式</a>」部分）：</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>每個層級各司其職：</p>
<table>
<thead>
<tr><th style="text-align:left">層級</th><th style="text-align:left">角色</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>階段</strong></td><td style="text-align:left">宣告鏈的執行位置：<code translate="no">FunctionChainStage.L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 或<code translate="no">L2_RERANK</code> 。</td></tr>
<tr><td style="text-align:left"><strong>運算子</strong></td><td style="text-align:left">對候選集所施加的有序轉換：<code translate="no">merge</code> （僅限混合搜尋 L2）、<code translate="no">map</code> 、<code translate="no">sort</code> 以及<code translate="no">limit</code> 。</td></tr>
<tr><td style="text-align:left"><strong>表達式</strong></td><td style="text-align:left">在<code translate="no">map</code> 內部評估的計算：<code translate="no">fn.decay(...)</code> 、<code translate="no">fn.num_combine(...)</code> 、<code translate="no">fn.round_decimal(...)</code> 、<code translate="no">fn.rerank_model(...)</code> 以及<code translate="no">fn.xgboost(...)</code> 。</td></tr>
</tbody>
</table>
<p>請將一條鏈或一組鏈（每個階段至多一條）傳遞給<code translate="no">search()</code> 、<code translate="no">hybrid_search()</code> 或<code translate="no">AnnSearchRequest</code> 中的<code translate="no">function_chains</code> ：</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">運算子<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p>在頂層<code translate="no">L2_RERANK</code> 鏈中，將<code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> 用作<a href="/docs/zh-hant/multi-vector-search.md">混合搜尋</a> <strong>的首個且唯一的</strong>合併運算子。<code translate="no">merge</code> 會融合來自所有<code translate="no">AnnSearchRequest</code> 子搜尋的候選集，根據候選者身分去除重複的搜尋結果，計算初始融合的<code translate="no">$score</code> ，並將一個統一的候選集傳遞給後續的<code translate="no">map</code> 、<code translate="no">sort</code> 及<code translate="no">limit</code> 運算子。</p>
<p>以下結構片段展示了一個以<code translate="no">merge</code> 為起點的頂層混合 L2 鏈，並搭配一個可選的、針對<code translate="no">AnnSearchRequest</code> 的<code translate="no">L0_RERANK</code> 子搜尋鏈：</p>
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
<p>支援的<code translate="no">merge</code> 策略與參數：</p>
<table>
<thead>
<tr><th style="text-align:left">策略</th><th style="text-align:left">可接受的參數</th><th style="text-align:left">行為</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> （預設為<code translate="no">60</code> ，在<code translate="no">(0, 16384)</code> 中為有限值），可選的<code translate="no">weights</code> （每個子搜尋在<code translate="no">[0, 1]</code> 中包含一個浮點數）</td><td style="text-align:left">跨子搜尋的互逆排名融合。會拒絕 `<code translate="no">norm_score</code>`。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">必填<code translate="no">weights</code> （每個子搜尋在<code translate="no">[0, 1]</code> 中包含一個浮點數），可選<code translate="no">norm_score</code> （在 PyMilvus 中預設為<code translate="no">True</code> ；若省略，伺服器端則為<code translate="no">false</code> ）</td><td style="text-align:left">子搜尋分數的加權線性組合。會拒絕<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">可選參數<code translate="no">norm_score</code> （在 PyMilvus 中預設為<code translate="no">True</code> ；若未指定，伺服器上預設為<code translate="no">false</code> ）</td><td style="text-align:left">保留各子搜尋中的最高分數。會拒絕<code translate="no">weights</code> 及<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">可選參數<code translate="no">norm_score</code> （在 PyMilvus 中預設為<code translate="no">True</code> ；若未指定，則在伺服器上預設為<code translate="no">false</code> ）</td><td style="text-align:left">將各子搜尋的分數相加。會拒絕<code translate="no">weights</code> 和<code translate="no">k</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">可選參數<code translate="no">norm_score</code> （在 PyMilvus 中預設為<code translate="no">True</code> ；若未指定，伺服器端預設為<code translate="no">false</code> ）</td><td style="text-align:left">對與候選結果匹配的子搜尋結果計算平均分數。會拒絕<code translate="no">weights</code> 和<code translate="no">k</code> 。</td></tr>
</tbody>
</table>
<p><code translate="no">merge</code> 的限制條件：</p>
<ul>
<li>僅在<code translate="no">hybrid_search()</code> 中，位於頂層<code translate="no">L2_RERANK</code> 鏈的索引<code translate="no">0</code> 處有效。</li>
<li>在一般<code translate="no">search()</code> 以及<code translate="no">AnnSearchRequest.function_chains</code> 內部會被拒絕。</li>
<li>當指定<code translate="no">weights</code> 時，其長度必須與<code translate="no">AnnSearchRequest</code> 的子搜尋次數相符，且每個權重必須為有限值並位於<code translate="no">[0, 1]</code> 範圍內。</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> 會針對每個候選解評估一個表達式，並將計算出的值寫入<code translate="no">output</code> 。<code translate="no">map</code> 既不會改變候選解的順序，也不會改變候選解的數量，且不會修改儲存的實體。</p>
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
<p><code translate="no">output</code> 的目標位置決定後續步驟如何使用該結果：</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">角色</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">使用者自訂名稱（例如，<code translate="no">&quot;freshness&quot;</code> ）</td><td style="text-align:left">儲存一個中間變數，可在同一鏈中的後續運算子中透過 `<code translate="no">col(&quot;freshness&quot;)</code> ` 讀取。在 `<code translate="no">output_fields</code>` 中不會返回此變數。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">在後續的計算、排序及回應評分過程中，取代候選人的現行<code translate="no">$score</code> 系統欄位。</td></tr>
</tbody>
</table>
<p>在系統欄位中，僅有<code translate="no">$score</code> 可寫入；<code translate="no">$id</code> 為唯讀，且寫入任何其他以<code translate="no">$</code> 為前綴的系統名稱皆會被拒絕。</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> 針對每個查詢向量獨立重新排序候選項，且不會修改分數或移除候選項。</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">參數</th><th style="text-align:left">參數目的</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">主要排序鍵，可以是欄位名稱，或是指向現有集合欄位、系統欄位或中間變數的<code translate="no">col(...)</code> 參考。</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">主要排序方向：<code translate="no">True</code> （預設）將較大的值排在前面；<code translate="no">False</code> 將較小的值排在前面。</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">可選的次要排序鍵（欄位名稱或<code translate="no">col(...)</code> ），用於主排序鍵值相等時。始終依升序排序。</td></tr>
</tbody>
</table>
<p>請根據較高或較低值何者更佳來選擇<code translate="no">desc</code> ——請參閱<a href="/docs/zh-hant/metric.md">「指標類型</a>」以了解原始向量搜尋分數，或配合<code translate="no">map</code> 之後您重新撰寫的分數極性。<code translate="no">sort</code> 接受欄位參照而非計算表達式；請先在之前的<code translate="no">map</code> 中計算衍生值。</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> 在跳過<code translate="no">offset</code> 候選項後，針對每個查詢向量，從當前排序中保留最多<code translate="no">limit</code> 個候選項。此操作不會對候選項進行排序，也不會計算分數。</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">參數</th><th style="text-align:left">目的</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">在<code translate="no">offset</code> 之後保留的候選項最大數量。必須為正整數。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">在保留結果前需跳過的領先候選項數量。必須為非負整數。預設值為<code translate="no">0</code> 。</td></tr>
</tbody>
</table>
<p>在篩選排名最高的候選項時，將 `<code translate="no">sort</code> ` 置於 `<code translate="no">limit</code> ` 之前。`<code translate="no">limit</code> ` 為上限：若執行 `<code translate="no">offset</code>` 後剩餘的候選項數量少於此數值，Milvus 僅保留現有候選項，且不會檢索額外的實體。</p>
<h2 id="Built-in-expressions" class="common-anchor-header">內建表達式<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>將表達式傳遞至<code translate="no">map(output, expr)</code> ，並透過<code translate="no">col(...)</code> 參照集合輸入欄位、系統欄位（<code translate="no">$id</code> 、<code translate="no">$score</code> ）或先前的中間變數。</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSON 與動態欄位輸入<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>表達式輸入也可以是帶有方括號的路徑，用以讀取嵌套在 JSON 欄位或<a href="/docs/zh-hant/enable-dynamic-field.md">動態欄位</a>內的值，其識別符語法與篩選表達式相同：</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus 會依照以下順序解析輸入名稱：若為精確的架構欄位名稱，則解析為該欄位；若為前綴為 JSON 欄位的括號引用，則解析為該欄位內的路徑；若為<code translate="no">$meta[...]</code> 引用，則解析為動態欄位內的路徑。其餘情況均會被拒絕。</p>
<table>
<thead>
<tr><th style="text-align:left">輸入參照</th><th style="text-align:left">解析</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — 與架構欄位名稱完全匹配的純粹名稱</td><td style="text-align:left">該集合欄位。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — 前綴為 JSON 欄位</td><td style="text-align:left">該 JSON 欄位內的路徑。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">動態欄位內的路徑。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — 未與任何模式欄位匹配的裸名稱</td><td style="text-align:left"><strong>被拒絕。</strong>動態欄位的輸入必須使用明確的<code translate="no">$meta[...]</code> 語法。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> 或<code translate="no">col(&quot;$meta&quot;)</code> — 整個 JSON 根節點</td><td style="text-align:left"><strong>被拒絕。</strong>請改為指定路徑。</td></tr>
</tbody>
</table>
<p>其他規則：</p>
<ul>
<li>JSON 根節點和 JSON 路徑無法用作<code translate="no">map</code> 輸出；僅可寫入命名輸出和<code translate="no">$score</code> 。</li>
<li>JSON-path 輸入必須明確指定輸入資料類型。支援的提示包括<code translate="no">BOOL</code> 、<code translate="no">INT64</code> 、<code translate="no">DOUBLE</code> 及<code translate="no">VARCHAR</code> ，且提示必須與儲存的 JSON 值類型相符（<code translate="no">JSON</code> 本身將被拒絕）。一般欄位輸入可選用提示，該提示必須與欄位的資料類型相容。</li>
</ul>
<p>資料型別提示是透過<code translate="no">map</code> 運算子的<code translate="no">$input_data_types</code> 參數提供：一個資料型別枚舉值的陣列，依輸入順序針對每個表達式輸入各一個，其長度必須等於運算子的輸入數量。</p>
<div class="alert note">
<p><strong>SDK 支援</strong>：自搭配 Milvus v3.0.8 發佈的 SDK 版本起（pymilvus 3.0.5、Java SDK 3.0.15、Node.js SDK 3.0.12）， 目前尚無任何 SDK 提供專用的類型提示參數 — pymilvus 的 `<code translate="no">map()</code> ` 以及 `<code translate="no">fn.*</code> ` 建構器均不會傳遞 `<code translate="no">$input_data_types</code>`，因此目前尚無法透過 pymilvus 公開 API 使用 JSON-path 和 dynamic-path 輸入。在您的 SDK 提供提示參數之前，請改為在表達式中引用純粹的模式欄位。</p>
</div>
<p>內建運算式的摘要：</p>
<table>
<thead>
<tr><th style="text-align:left">表達式</th><th style="text-align:left">支援的階段</th><th style="text-align:left">輸入欄位</th><th style="text-align:left">輸出類型</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1 個數值型或<code translate="no">TIMESTAMPTZ</code> 欄位</td><td style="text-align:left"><code translate="no">FLOAT</code> in<code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">2 個或更多數值欄位</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1 個<code translate="no">FLOAT</code> 欄位</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">僅限 L2</td><td style="text-align:left">1 個<code translate="no">VARCHAR</code> 欄位</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 個或多個數值型特徵欄位</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> 將參考點的距離轉換為<code translate="no">[0, 1]</code> 中的<code translate="no">FLOAT</code> 衰減分數。</p>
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
<tr><th style="text-align:left">參數</th><th style="text-align:left">必填</th><th style="text-align:left">限制與行為</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">是</td><td style="text-align:left"><code translate="no">col(...)</code> 參照數值欄位或<code translate="no">TIMESTAMPTZ</code> 欄位（以時代微秒為單位進行評估）。</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">是</td><td style="text-align:left">衰減曲線：<code translate="no">&quot;gauss&quot;</code> 、<code translate="no">&quot;exp&quot;</code> 或<code translate="no">&quot;linear&quot;</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">是</td><td style="text-align:left">衰減分數等於<code translate="no">1.0</code> 時的參考點。必須使用與<code translate="no">value</code> 相同的單位。</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">是</td><td style="text-align:left">從<code translate="no">origin</code> （超過<code translate="no">offset</code> ）起算，分數達到<code translate="no">decay</code> 的距離。必須為<code translate="no">&gt; 0</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">否</td><td style="text-align:left"><code translate="no">origin</code> 周圍的零衰減平台距離。必須為<code translate="no">&gt;= 0</code> 。預設值為<code translate="no">0</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">否</td><td style="text-align:left">距離<code translate="no">origin ± (offset + scale)</code> 處的目標分數。必須滿足<code translate="no">0.001 &lt;= decay &lt;= 0.999</code> 。預設值為<code translate="no">0.5</code> 。</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> 將兩個或多個數值輸入合併為一個<code translate="no">FLOAT</code> 值。若候選項的任何輸入值為 NULL，則合併後的輸出值為 NULL。</p>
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
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">計算</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">將所有輸入值相加（預設）。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">將所有輸入值相乘。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">選取最小的輸入值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">選取最大的輸入值。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">計算所有輸入值的算術平均數。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">將每個輸入值乘以其在「<code translate="no">weights</code> 」中的對應權重，並將各積相加。</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> 此功能僅在「<code translate="no">mode=&quot;weighted&quot;</code> 」模式下（每個輸入對應一個數值權重，且權重順序與輸入順序相符）為必選項目，在其他所有模式下則被拒收。權重用以表達相對重要性，而不會對輸入範圍進行歸一化——有關距離與相似度分數的語義，請參閱「<a href="/docs/zh-hant/metric.md">度量類型」</a>。</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> 將<code translate="no">FLOAT</code> （32 位元浮點數）輸入欄位四捨五入至<code translate="no">decimal</code> 位小數，並輸出<code translate="no">FLOAT</code> 值。不接受<code translate="no">DOUBLE</code> 及整數輸入。NULL 值仍維持為 NULL。</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> 必須為介於<code translate="no">0</code> 至<code translate="no">6</code> 之間的整數。舍入會修改數值分數本身；若舍入導致分數並列，請將<code translate="no">tie_break_col</code> 傳遞給後續的<code translate="no">sort</code> 。</p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> <strong>僅</strong>在<strong>L2 層</strong>執行，並呼叫外部重新排序模型服務，針對單一<code translate="no">VARCHAR</code> 文字欄位與查詢字串進行評分，產生<code translate="no">FLOAT</code> 評分。NULL 文字值將被視為空字串。</p>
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
<tr><th style="text-align:left">參數</th><th style="text-align:left">必填</th><th style="text-align:left">限制與行為</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">是</td><td style="text-align:left"><code translate="no">col(...)</code> 引用一個<code translate="no">VARCHAR</code> 文字欄位。</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">是</td><td style="text-align:left">由非空查詢字串組成的非空清單。該清單的長度必須與搜尋請求中的查詢向量（<code translate="no">nq</code> ）數量相符。</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> 以及提供者選項</td><td style="text-align:left">是</td><td style="text-align:left">轉發至已配置提供者的外部重新排序提供者參數（<code translate="no">vllm</code> 、<code translate="no">tei</code> 、<code translate="no">siliconflow</code> 、<code translate="no">cohere</code> 、<code translate="no">voyageai</code> 、<code translate="no">ali</code> 或<code translate="no">huggingface</code> ）。有關提供者選項和憑證，請參閱《<a href="/docs/zh-hant/model-ranker-overview.md">模型排序器概述》</a>。</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> 在 QueryNode (<strong>L0</strong>) 上評估已註冊的 UBJ XGBoost 模型，並輸出<code translate="no">FLOAT</code> 預測分數。請先透過「<a href="/docs/zh-hant/manage-file-resources.md">管理檔案資源</a>」註冊 UBJ 模型檔案。</p>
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
<tr><th style="text-align:left">參數</th><th style="text-align:left">必填</th><th style="text-align:left">限制與行為</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">是</td><td style="text-align:left">一個或多個位置型<code translate="no">col(...)</code> 數值特徵輸入，其數量與順序須與已訓練的UBJ模型之特徵數量及順序相符。不支援字面量參數。</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">是</td><td style="text-align:left">指向 UBJ XGBoost 模型的已註冊檔案資源之非空名稱。</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">否</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> （套用受支援的模型目標轉換，例如<code translate="no">binary:logistic</code> 的 sigmoid，此為預設值）或<code translate="no">&quot;raw&quot;</code> （返回原始樹邊界）。</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> 由於 Proxy 不會同步檔案資源，因此此功能在 L2 層級不可用。</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">階段特定行為<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>所宣告的階段會控制允許哪些運算子與表達式、鏈能看到哪些候選作用域，以及 Milvus 是否會套用自動尾隨運算。關於如何在 L0、L1 和 L2 之間進行選擇的概念性指引，請參閱《<a href="/docs/zh-hant/function-chain-overview.md">函數鏈概述》</a>。</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">階段功能對照表<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>這三個階段均支援 `<code translate="no">fn.decay(...)</code>`、`<code translate="no">fn.num_combine(...)</code>` 及 `<code translate="no">fn.round_decimal(...)</code>`。此矩陣列出了運算子及各階段專屬表達式的可用性：</p>
<table>
<thead>
<tr><th style="text-align:left">搜尋類型</th><th style="text-align:left">階段</th><th style="text-align:left">支援的運算子</th><th style="text-align:left">階段專屬運算式</th><th style="text-align:left">鏈後排序與分頁</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">一般搜尋</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">依<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC 自動排序。</td></tr>
<tr><td style="text-align:left">一般搜尋</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>，<code translate="no">sort</code> ，<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">在所有 L1 運算完成後，依<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC 自動排序。</td></tr>
<tr><td style="text-align:left">普通搜尋</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>,<code translate="no">sort</code>,<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">不進行自動<code translate="no">sort</code> 或<code translate="no">limit</code> 排序。</td></tr>
<tr><td style="text-align:left">混合搜尋（依<code translate="no">AnnSearchRequest</code> 排序）</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">在該子搜尋中，依<code translate="no">$score</code> DESC自動排序，並依<code translate="no">$id</code> ASC排序。</td></tr>
<tr><td style="text-align:left">混合搜尋（依據<code translate="no">AnnSearchRequest</code> ）</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>，<code translate="no">sort</code> ，<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">在該子搜尋中，自動依<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC 排序。</td></tr>
<tr><td style="text-align:left">混合搜尋（頂層<code translate="no">hybrid_search</code> ）</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> （必須優先執行），接著依<code translate="no">map</code> 、<code translate="no">sort</code> 排序，<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">使用者操作後不會自動執行<code translate="no">sort</code> ；若未指定 L2<code translate="no">limit</code> ，則套用混合式請求<code translate="no">limit</code> 及<code translate="no">offset</code> 。</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">各階段的執行細節<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>：在每個 QueryNode 內針對各區段執行，且在進行本地區段縮減之前執行。由於 Milvus 會在 L0 階段後，自動將各區段的候選項依<code translate="no">$score</code> 降序排序（若出現並列則以<code translate="no">$id</code> 升序破局），因此重寫<code translate="no">$score</code> 會改變哪些候選項能通過區段縮減。<code translate="no">sort</code> 和<code translate="no">limit</code> 會在 L0 階段被剔除。</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>：在每個 QueryNode 上執行，時間點位於本地區段縮減之後、將候選項回傳至上游之前。使用者定義的<code translate="no">sort</code> 和<code translate="no">limit</code> 會在該 QueryNode 上本地執行——被 L1<code translate="no">limit</code> 移除的候選項無法進入上游縮減或 L2——隨後 Milvus 會透過<code translate="no">$score</code> 降序及<code translate="no">$id</code> 升序對存活的候選項進行正規化，然後將其回傳至上游。</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>：在跨 QueryNode 縮減後（以及在混合搜尋中執行<code translate="no">merge</code> 之後）於 Proxy 中執行。在一般搜尋中，Milvus 不會附加隱含的<code translate="no">sort</code> 或<code translate="no">limit</code> ；請在重寫<code translate="no">$score</code> 後添加顯式的<code translate="no">sort</code> ，以便重寫後的分數決定回應順序。</li>
</ul>
<p>中間變數的作用域嚴格限於其所屬的鏈。它們不會跨越階段（<code translate="no">L0 → L1 → L2</code> ）、跨越混合子搜尋，也不會從子搜尋傳入頂層的混合 L2 鏈。</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">相容性與限制<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>在將函數鏈與其他搜尋功能結合使用時，請檢視以下請求層級規則：</p>
<table>
<thead>
<tr><th style="text-align:left">功能或設定</th><th style="text-align:left">與函數鏈的相容性</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">舊版<code translate="no">ranker</code> /<code translate="no">function_score</code> （一般搜尋）</td><td style="text-align:left"><strong>不相容。</strong>一般搜尋會拒絕同時通過<code translate="no">function_chains</code> 與<code translate="no">ranker</code> （<code translate="no">function_score</code> ）的請求。</td></tr>
<tr><td style="text-align:left">舊版<code translate="no">ranker</code> /<code translate="no">function_score</code> （混合搜尋）</td><td style="text-align:left"><strong>在頂層層級上互斥。</strong>頂層的<code translate="no">function_chains</code> 無法與舊版<code translate="no">ranker</code> 或<code translate="no">function_score</code> 結合使用。各子搜尋的 L0/L1 鏈可與舊版頂層<code translate="no">ranker</code> 或頂層 L2<code translate="no">function_chains</code> 共存，但無法與頂層<code translate="no">function_score</code> 共存。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh-hant/with-iterators.md">搜尋迭代器</a></td><td style="text-align:left"><strong>不相容。</strong>函式鏈無法與搜尋迭代器 (<code translate="no">SearchIteratorV2</code>) 併用。</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>不相容。</strong>請求無法同時指定<code translate="no">order_by</code> 與<code translate="no">function_chains</code> 。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh-hant/search-aggregation.md">搜尋聚合</a></td><td style="text-align:left"><strong>L1 不相容。</strong> <code translate="no">L1_RERANK</code> 鏈無法與<code translate="no">search_aggregation</code> 併用。</td></tr>
<tr><td style="text-align:left"><a href="/docs/zh-hant/grouping-search.md">分組搜尋</a>(<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>受支援。</strong>在一般搜尋中，L1 和 L2 鏈皆接受<code translate="no">group_by_field</code> 。在混合搜尋中，各子搜尋會執行請求層級的<code translate="no">group_by_field</code> ，而頂層 L2 鏈則負責在<code translate="no">merge</code> 之後進行最終排序與資料塑形。</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>獨立。</strong>Milvus 會自動擷取鏈所引用的集合欄位，但不會將其加入回應中；僅有列於<code translate="no">output_fields</code> 中的欄位會出現在每個回傳的實體中。有關輸入與輸出的投影流程，請參閱《<a href="/docs/zh-hant/function-chain-overview.md">函式鏈概覽》</a>。</td></tr>
<tr><td style="text-align:left">系統欄位</td><td style="text-align:left"><code translate="no">$id</code> 為唯讀；<code translate="no">$score</code> 則可讀寫。寫入任何其他以<code translate="no">$</code> 為前綴的系統名稱將被拒絕。</td></tr>
<tr><td style="text-align:left">階段基數</td><td style="text-align:left">每個請求中的每個階段至多包含一條鏈；重複的階段和空鏈（零個運算子）將被拒絕。</td></tr>
</tbody>
</table>
