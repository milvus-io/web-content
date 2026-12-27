---
id: function-chain-reference.md
title: 関数チェーンのリファレンスCompatible with Milvus 3.0.0+
summary: 関数チェーンの各段階、演算子、組み込み式、ハイブリッド検索のマージ規則、および互換性の制限に関するリファレンス。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">関数チェーンのリファレンス<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>関数チェーンを使用して、<a href="/docs/ja/multi-vector-search.md">検索およびハイブリッド検索の</a>候補の融合、スコアリング、順序付け、および絞り込みの方法をカスタマイズします。このリファレンスでは、チェーンの構造、演算子、組み込み式、各ステージ固有の動作、最小バージョン要件、および互換性の制限について説明しています。</p>
<p>実行可能な完全な手順については、<a href="/docs/ja/get-started-with-function-chain.md">「Function Chain の入門」を</a>参照してください。タスク別のガイドについては、<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">「Function Chain を使用したハイブリッド検索の再ランク付け</a>」、<a href="/docs/ja/rerank-with-xgboost.md">「XGBoost を使用した再ランク付け</a>」、および<a href="/docs/ja/choose-between-function-chain-and-rerank-functions.md">「Function Chain と再ランク付け関数の選択」</a>を参照してください。QueryNodes および Proxy 全体にわたる実行モデルについては、「<a href="/docs/ja/function-chain-overview.md">Function Chain の概要</a>」を参照してください。</p>
<h2 id="Version-requirements" class="common-anchor-header">バージョン要件<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>機能ごとのサーバーの最小バージョン：</p>
<table>
<thead>
<tr><th style="text-align:left">機能</th><th style="text-align:left">最小サーバーバージョン</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">通常検索<code translate="no">L0_RERANK</code> および<code translate="no">L2_RERANK</code> （以下を含む）<code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> ステージ</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">ハイブリッド検索<code translate="no">merge</code> （トップレベル<code translate="no">L2_RERANK</code> およびサブ検索ごと<code translate="no">L0_RERANK</code> /<code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">式入力としての動的フィールド (<code translate="no">$meta[...]</code>) パス</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">関数チェーンの構造<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>関数チェーンは、実行<strong>段階</strong>、順序付けられた<strong>演算子の</strong>シーケンス、および<code translate="no">map</code> 演算子内で評価される<strong>式の</strong>3 つの層で構成されています。</p>
<p>以下の構造の抜粋では、式引数は省略されています（<a href="#operators">「演算子</a>」および<a href="#built-in-expressions">「組み込み式</a>」の項で説明されています）：</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>各層はそれぞれ異なる役割を果たします：</p>
<table>
<thead>
<tr><th style="text-align:left">層</th><th style="text-align:left">役割</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>ステージ</strong></td><td style="text-align:left">チェーンが実行される場所を宣言します：<code translate="no">FunctionChainStage.L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 、または<code translate="no">L2_RERANK</code> 。</td></tr>
<tr><td style="text-align:left"><strong>演算子</strong></td><td style="text-align:left">候補集合に適用される順序付き変換：<code translate="no">merge</code> （ハイブリッド検索 L2 のみ）、<code translate="no">map</code> 、<code translate="no">sort</code> 、および<code translate="no">limit</code> 。</td></tr>
<tr><td style="text-align:left"><strong>式</strong></td><td style="text-align:left"><code translate="no">map</code> 内で評価される計算：<code translate="no">fn.decay(...)</code> 、<code translate="no">fn.num_combine(...)</code> 、<code translate="no">fn.round_decimal(...)</code> 、<code translate="no">fn.rerank_model(...)</code> 、および<code translate="no">fn.xgboost(...)</code> 。</td></tr>
</tbody>
</table>
<p><code translate="no">search()</code> 、<code translate="no">hybrid_search()</code> 、または<code translate="no">AnnSearchRequest</code> 内の `<code translate="no">function_chains</code> ` 関数に、1 つのチェーンまたはチェーンのリスト（各ステージにつき最大 1 つ）を渡します：</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">演算子<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>を行う場合、トップレベルの<code translate="no">L2_RERANK</code> チェーンにおいて、<strong>最初の（かつ唯一の）</strong>マージ演算子として<code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> を使用します。<code translate="no">merge</code> は、すべての<code translate="no">AnnSearchRequest</code> サブ検索からの候補セットを統合し、候補の ID に基づいてヒットを重複排除し、初期の統合済み<code translate="no">$score</code> を計算し、1 つの統一された候補セットを後続の<code translate="no">map</code> 、<code translate="no">sort</code> 、および<code translate="no">limit</code> 演算子に渡します。</p>
<p>以下の構造抜粋は、<code translate="no">merge</code> から始まるトップレベルのハイブリッド L2 チェーンと、<code translate="no">AnnSearchRequest</code> 上のサブ検索ごとのオプションの<code translate="no">L0_RERANK</code> チェーンを示しています：</p>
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
<p>サポートされている<code translate="no">merge</code> の戦略とパラメータ：</p>
<table>
<thead>
<tr><th style="text-align:left">戦略</th><th style="text-align:left">使用可能なパラメータ</th><th style="text-align:left">動作</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> （デフォルトは<code translate="no">60</code> 、<code translate="no">(0, 16384)</code> 内では有限）、オプションの<code translate="no">weights</code> （サブ検索ごとに<code translate="no">[0, 1]</code> に1つのfloat）</td><td style="text-align:left">サブ検索間の相互ランク融合。<code translate="no">norm_score</code> を拒否する。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">必須の<code translate="no">weights</code> （サブ検索ごとに<code translate="no">[0, 1]</code> に浮動小数点数1つ）、オプションの<code translate="no">norm_score</code> （PyMilvusではデフォルトで<code translate="no">True</code> 、省略された場合はサーバー上で<code translate="no">false</code> ）</td><td style="text-align:left">サブ検索スコアの重み付き線形結合。<code translate="no">k</code> は拒否されます。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">オプションの<code translate="no">norm_score</code> （PyMilvusではデフォルトで<code translate="no">True</code> 、省略した場合はサーバー上で<code translate="no">false</code> ）</td><td style="text-align:left">サブ検索全体で最大のスコアを保持します。<code translate="no">weights</code> および<code translate="no">k</code> を拒否します。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">オプションの<code translate="no">norm_score</code> （PyMilvus ではデフォルトで<code translate="no">True</code> 、省略した場合はサーバー上で<code translate="no">false</code> ）</td><td style="text-align:left">サブ検索ごとのスコアを合計します。「<code translate="no">weights</code> 」および「<code translate="no">k</code> 」は拒否されます。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">オプションの<code translate="no">norm_score</code> （PyMilvus ではデフォルトで<code translate="no">True</code> 、省略した場合はサーバー上で<code translate="no">false</code> ）</td><td style="text-align:left">候補に一致したサブ検索のスコアを平均化します。「<code translate="no">weights</code> 」および「<code translate="no">k</code> 」は却下されます。</td></tr>
</tbody>
</table>
<p><code translate="no">merge</code> に対する制約：</p>
<ul>
<li><code translate="no">hybrid_search()</code> 内の最上位<code translate="no">L2_RERANK</code> チェーンの<code translate="no">0</code> インデックスでのみ有効。</li>
<li>通常の<code translate="no">search()</code> および<code translate="no">AnnSearchRequest.function_chains</code> 内では拒否されます。</li>
<li><code translate="no">weights</code> が指定された場合、その長さは<code translate="no">AnnSearchRequest</code> のサブ検索回数と一致しなければならず、すべての重みは有限であり、かつ<code translate="no">[0, 1]</code> の範囲内である必要があります。</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> は、すべての候補について式を評価し、計算された値を<code translate="no">output</code> に書き込みます。<code translate="no">map</code> は、候補の順序や候補の数を変更せず、保存されたエンティティも変更しません。</p>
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
<p><code translate="no">output</code> の宛先によって、後のステップで結果がどのように使用されるかが決まります：</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">役割</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">ユーザー定義名（例：<code translate="no">&quot;freshness&quot;</code> ）</td><td style="text-align:left">同じチェーン内の後続の演算子で `<code translate="no">col(&quot;freshness&quot;)</code> ` を通じて読み取れる中間変数を格納します。<code translate="no">output_fields</code> では返されません。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">後続の計算、ソート、および回答の採点において、候補者の現在の<code translate="no">$score</code> システムフィールドを置き換えます。</td></tr>
</tbody>
</table>
<p>システムフィールドのうち、書き込み可能なのは<code translate="no">$score</code> のみです。<code translate="no">$id</code> は読み取り専用であり、<code translate="no">$</code> で始まるその他のシステム名への書き込みは拒否されます。</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> スコアを変更したり候補を削除したりすることなく、クエリベクトルごとに候補を個別に並べ替えます。</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">パラメータ</th><th style="text-align:left">目的</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">フィールド名、または既存のコレクションフィールド、システムフィールド、中間変数への<code translate="no">col(...)</code> 参照として、一次ソートキーを指定します。</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">一次ソート順：<code translate="no">True</code> （デフォルト）は値の大きいものを先に配置し、<code translate="no">False</code> は値の小さいものを先に配置します。</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">オプションの二次キー（フィールド名または<code translate="no">col(...)</code> ）。一次キーの値が等しい場合に使用されます。常に昇順でソートされます。</td></tr>
</tbody>
</table>
<p><code translate="no">desc</code> は、値が大きい方が良いか小さい方が良いかによって選択してください。元のベクトル検索スコアについては<a href="/docs/ja/metric.md">「メトリックタイプ」</a>を参照するか、<code translate="no">map</code> による再計算後のスコアの極性に合わせてください。<code translate="no">sort</code> は、計算式ではなくフィールド参照を受け入れます。派生値は、先行する<code translate="no">map</code> で事前に計算しておいてください。</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> <code translate="no">offset</code> の候補をスキップした後、クエリベクトルごとに現在の順序から最大 個の候補を保持します。候補の並べ替えやスコアの計算は行いません。<code translate="no">limit</code> </p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">パラメータ</th><th style="text-align:left">目的</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left"><code translate="no">offset</code> の後に保持する候補の最大数。正の整数でなければなりません。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">結果を保持する前にスキップする上位候補の数。非負の整数でなければなりません。デフォルトは<code translate="no">0</code> です。</td></tr>
</tbody>
</table>
<p>上位の候補者を選択する際、<code translate="no">sort</code> を<code translate="no">limit</code> の前に実行します。<code translate="no">limit</code> は上限値です。<code translate="no">offset</code> の後に残る候補者がこれより少ない場合、Milvusは利用可能な候補者のみを保持し、追加のエンティティは取得しません。</p>
<h2 id="Built-in-expressions" class="common-anchor-header">組み込み式<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">map(output, expr)</code> に式を渡して、コレクション入力フィールド、システムフィールド（<code translate="no">$id</code> 、<code translate="no">$score</code> ）、または<code translate="no">col(...)</code> を通じて以前の中間変数を参照します。</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSONおよび動的フィールド入力<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>式入力には、フィルタ式と同じ識別子構文を使用して、JSONフィールドや<a href="/docs/ja/enable-dynamic-field.md">動的フィールド</a>内にネストされた値を読み取る、角括弧で囲まれたパスを指定することもできます：</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvusは入力名を以下の順序で解決します。正確なスキーマフィールド名は当該フィールドに解決され、接頭辞がJSONフィールドである括弧付き参照はそのフィールド内のパスとして解決され、<code translate="no">$meta[...]</code> 参照は動的フィールド内のパスとして解決されます。それ以外はすべて拒否されます。</p>
<table>
<thead>
<tr><th style="text-align:left">入力参照</th><th style="text-align:left">解決</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — スキーマフィールドと一致する単純な名前</td><td style="text-align:left">コレクションフィールド。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — プレフィックスがJSONフィールドの場合</td><td style="text-align:left">そのJSONフィールド内のパス。</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">動的フィールド内のパス。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — どのスキーマフィールドにも一致しない単純な名前</td><td style="text-align:left"><strong>拒否されました。</strong>動的フィールドへの入力には、明示的な `<code translate="no">$meta[...]</code> ` 構文を使用する必要があります。</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> または<code translate="no">col(&quot;$meta&quot;)</code> — JSON ルート全体</td><td style="text-align:left"><strong>無効です。</strong>代わりにパスを指定してください。</td></tr>
</tbody>
</table>
<p>追加のルール：</p>
<ul>
<li>JSONルートおよびJSONパスは<code translate="no">map</code> の出力として使用できません。書き込み可能なのは、名前付き出力および<code translate="no">$score</code> のみです。</li>
<li>JSON-path入力には、明示的な入力データ型が必要です。サポートされるヒントは、<code translate="no">BOOL</code> 、<code translate="no">INT64</code> 、<code translate="no">DOUBLE</code> 、および<code translate="no">VARCHAR</code> であり、ヒントは格納されるJSON値の型と一致する必要があります（<code translate="no">JSON</code> 自体は拒否されます）。プレーンフィールド入力ではオプションでヒントを指定できますが、そのヒントはフィールドのデータ型と互換性がある必要があります。</li>
</ul>
<p>データ型のヒントは、<code translate="no">map</code> 演算子ごとに、その演算子の<code translate="no">$input_data_types</code> パラメータを通じて指定されます。これは、式への入力ごとに1つずつ、入力順に並べられたデータ型の列挙値の配列であり、その長さは演算子の入力数と一致する必要があります。</p>
<div class="alert note">
<p><strong>SDKのサポート状況</strong>：Milvus v3.0.8と組み合わされたSDKリリース（pymilvus 3.0.5、Java SDK 3.0.15、Node.js SDK 3.0.12）の時点で、 どのSDKも専用の型ヒントパラメータを公開していません。pymilvusの<code translate="no">map()</code> および<code translate="no">fn.*</code> ビルダーは<code translate="no">$input_data_types</code> を渡さないため、pymilvusの公開APIを通じてJSON-pathおよびdynamic-path入力を使用することは現時点ではできません。お使いのSDKがヒントパラメータを公開するまでは、代わりに式内でプレーンスキーマフィールドを参照してください。</p>
</div>
<p>組み込み式の概要:</p>
<table>
<thead>
<tr><th style="text-align:left">式</th><th style="text-align:left">サポートされているステージ</th><th style="text-align:left">入力フィールド</th><th style="text-align:left">出力型</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1つの数値型または<code translate="no">TIMESTAMPTZ</code> 型フィールド</td><td style="text-align:left"><code translate="no">FLOAT</code> in<code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">2つ以上の数値フィールド</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0、L1、L2</td><td style="text-align:left">1つの<code translate="no">FLOAT</code> フィールド</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">L2のみ</td><td style="text-align:left"><code translate="no">VARCHAR</code> フィールドが1つ</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1つ以上の数値フィーチャフィールド</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> 参照点からの距離を、<code translate="no">[0, 1]</code> における「<code translate="no">FLOAT</code> 」の減衰スコアに変換します。</p>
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
<tr><th style="text-align:left">パラメータ</th><th style="text-align:left">必須</th><th style="text-align:left">制約と動作</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">はい</td><td style="text-align:left"><code translate="no">col(...)</code> 数値フィールドまたは<code translate="no">TIMESTAMPTZ</code> フィールドを参照します（評価単位はエポックマイクロ秒）。</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">はい</td><td style="text-align:left">減衰曲線：<code translate="no">&quot;gauss&quot;</code> 、<code translate="no">&quot;exp&quot;</code> 、または<code translate="no">&quot;linear&quot;</code> 。</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">はい</td><td style="text-align:left">減衰スコアが<code translate="no">1.0</code> に等しくなる基準点。<code translate="no">value</code> と同じ単位を使用する必要があります。</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">はい</td><td style="text-align:left">スコアが<code translate="no">decay</code> に達する、<code translate="no">origin</code> からの距離（<code translate="no">offset</code> より遠い位置）。<code translate="no">&gt; 0</code> でなければなりません。</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">いいえ</td><td style="text-align:left"><code translate="no">origin</code> 周辺のゼロ減衰プラトー距離。<code translate="no">&gt;= 0</code> でなければなりません。デフォルトは<code translate="no">0</code> です。</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">いいえ</td><td style="text-align:left">距離<code translate="no">origin ± (offset + scale)</code> における目標スコア。<code translate="no">0.001 &lt;= decay &lt;= 0.999</code> を満たす必要があります。デフォルトは<code translate="no">0.5</code> です。</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> 2つ以上の数値入力を1つの<code translate="no">FLOAT</code> 値に結合します。候補の入力値のいずれかがNULLの場合、結合された出力値はNULLになります。</p>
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
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">すべての入力値を加算します（デフォルト）。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">すべての入力値に掛け算を行います。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">最小の入力値を選択します。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">入力値のうち最大の値を選択します。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">すべての入力値の算術平均を算出します。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">各入力を、<code translate="no">weights</code> 内の対応する重みで乗算し、その積を合計します。</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> <code translate="no">mode=&quot;weighted&quot;</code> （入力ごとに 1 つの数値重みがあり、対応する順序で指定されている）の場合に必須であり、その他のモードでは拒否されます。重みは、入力範囲を正規化することなく相対的な重要度を表します。距離および類似度スコアのセマンティクスについては、<a href="/docs/ja/metric.md">「メトリックタイプ」</a>を参照してください。</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> <code translate="no">FLOAT</code> （32ビット浮動小数点）の入力フィールドを 桁に丸め、 値を出力します。 および整数の入力は受け入れられません。NULL値はNULLのままとなります。<code translate="no">decimal</code> <code translate="no">FLOAT</code> <code translate="no">DOUBLE</code> </p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> <code translate="no">0</code> から までの整数でなければなりません。丸め処理は数値スコア自体を変更します。丸め処理によってスコアが同点になる場合は、 を後続の に渡してください。<code translate="no">6</code> <code translate="no">tie_break_col</code> <code translate="no">sort</code></p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> <strong>L2でのみ</strong>実行され、外部の再ランク付けモデルサービスを呼び出して、単一の<code translate="no">VARCHAR</code> テキストフィールドをクエリ文字列に対して評価し、<code translate="no">FLOAT</code> スコアを生成します。NULLのテキスト値は空の文字列として扱われます。</p>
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
<tr><th style="text-align:left">パラメータ</th><th style="text-align:left">必須</th><th style="text-align:left">制約と動作</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">はい</td><td style="text-align:left"><code translate="no">col(...)</code> 1つの<code translate="no">VARCHAR</code> テキストフィールドを参照します。</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">はいxml-ph-0000@deepl.internal テキストフィールドを1つ参照します。</td><td style="text-align:left">空ではないクエリ文字列のリスト。リストの長さは、検索リクエスト内のクエリベクトル（<code translate="no">nq</code> ）の数と一致している必要があります。</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> およびプロバイダーのオプション</td><td style="text-align:left">はい</td><td style="text-align:left">設定されたプロバイダー（<code translate="no">vllm</code> 、<code translate="no">tei</code> 、<code translate="no">siliconflow</code> 、<code translate="no">cohere</code> 、<code translate="no">voyageai</code> 、<code translate="no">ali</code> 、または<code translate="no">huggingface</code> ）に転送される、外部再ランク付けプロバイダーのパラメータ。プロバイダーのオプションおよび認証情報については、「<a href="/docs/ja/model-ranker-overview.md">モデルランカーの概要」を</a>参照してください。</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> QueryNode (<strong>L0</strong>) 上で登録済みの UBJ XGBoost モデルを評価し、<code translate="no">FLOAT</code> の予測スコアを出力します。まず、「<a href="/docs/ja/manage-file-resources.md">ファイルリソースの管理</a>」を使用して UBJ モデルファイルを登録してください。</p>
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
<tr><th style="text-align:left">パラメータ</th><th style="text-align:left">必須</th><th style="text-align:left">制約と動作</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">はい</td><td style="text-align:left">学習済みのUBJモデルの特徴数および順序と一致する、1つ以上の位置指定型<code translate="no">col(...)</code> 数値特徴入力。リテラル引数はサポートされていません。</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">はい</td><td style="text-align:left">UBJ XGBoostモデルを参照する、登録済みファイルリソースの空でない名前。</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">いいえ</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> （<code translate="no">binary:logistic</code> に対してシグモイドなどのサポートされているモデル目的関数変換を適用、デフォルト）または<code translate="no">&quot;raw&quot;</code> （生のツリーマージンを返す）。</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> Proxyはファイルリソースを同期しないため、L2では利用できません。</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">ステージ固有の挙動<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>宣言されたステージによって、使用可能な演算子や式、チェーンが認識する候補スコープ、および Milvus が自動の末尾演算を適用するかどうかが決まります。L0、L1、L2 の選択に関する概念的なガイダンスについては、「<a href="/docs/ja/function-chain-overview.md">関数チェーンの概要」を</a>参照してください。</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">ステージ機能マトリックス<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>3つのステージすべてが、<code translate="no">fn.decay(...)</code> 、<code translate="no">fn.num_combine(...)</code> 、および<code translate="no">fn.round_decimal(...)</code> をサポートしています。このマトリックスには、演算子およびステージ固有の式の利用可能性が記載されています：</p>
<table>
<thead>
<tr><th style="text-align:left">検索タイプ</th><th style="text-align:left">ステージ</th><th style="text-align:left">サポートされる演算子</th><th style="text-align:left">ステージ固有の式</th><th style="text-align:left">チェーン後の順序付けとページネーション</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">通常の検索</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left"><code translate="no">$score</code> DESC、<code translate="no">$id</code> ASC による自動ソート。</td></tr>
<tr><td style="text-align:left">通常の検索</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>、<code translate="no">sort</code> 、<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">すべてのL1演算終了後に、<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASCによる自動ソート。</td></tr>
<tr><td style="text-align:left">通常の検索</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>、<code translate="no">sort</code> 、<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left"><code translate="no">sort</code> または<code translate="no">limit</code> による自動ソートは行わない。</td></tr>
<tr><td style="text-align:left">ハイブリッド検索（<code translate="no">AnnSearchRequest</code> による）</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">そのサブ検索内では、<code translate="no">$score</code> DESCによる自動ソート、<code translate="no">$id</code> ASCによる自動ソートが行われます。</td></tr>
<tr><td style="text-align:left">ハイブリッド検索（<code translate="no">AnnSearchRequest</code> による）</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>、<code translate="no">sort</code> 、<code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">そのサブ検索内での<code translate="no">$score</code> DESC、<code translate="no">$id</code> ASCによる自動ソート。</td></tr>
<tr><td style="text-align:left">ハイブリッド検索（最上位の<code translate="no">hybrid_search</code> ）</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> （最初に指定必須）、次に<code translate="no">map</code> 、<code translate="no">sort</code> 、<code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">ユーザー操作後の自動的な<code translate="no">sort</code> は行われない。L2の<code translate="no">limit</code> が指定されていない場合、ハイブリッドリクエスト<code translate="no">limit</code> および<code translate="no">offset</code> が適用される。</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">ステージごとの実行詳細<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: ローカルなセグメント削減の前に、各QueryNode内でセグメントごとに実行される。MilvusはL0の後、各セグメントの候補を<code translate="no">$score</code> の降順（同順位の場合は<code translate="no">$id</code> の昇順で決定）で自動的にソートするため、<code translate="no">$score</code> を書き換えると、セグメント削減を生き残る候補が変わる。<code translate="no">sort</code> および<code translate="no">limit</code> はL0で却下される。</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: ローカルなセグメント削減の後、候補を上流に返す前に、各QueryNode上で実行される。ユーザー定義の<code translate="no">sort</code> および<code translate="no">limit</code> は、そのQueryNode上でローカルに実行される（L1の<code translate="no">limit</code> によって削除された候補は、上流の削減やL2に到達できない）。その後、Milvusは、<code translate="no">$score</code> の降順および<code translate="no">$id</code> の昇順で生き残った候補を正規化し、上流に返す。</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: クエリノード間のリダクション（およびハイブリッド検索における<code translate="no">merge</code> の実行後）に、プロキシ上で実行される。通常の検索では、Milvusは暗黙の<code translate="no">sort</code> や<code translate="no">limit</code> を追加しない。<code translate="no">$score</code> を書き換えた後、明示的な<code translate="no">sort</code> を追加し、書き換えられたスコアが応答順序を決定するようにする。</li>
</ul>
<p>中間変数のスコープは、それを作成したチェーンに厳密に限定されます。これらは、ステージ間（<code translate="no">L0 → L1 → L2</code> ）、ハイブリッド部分検索間、あるいは部分検索からトップレベルのハイブリッド L2 チェーンへは持ち越されません。</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">互換性と制限<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>ファンクションチェーンを他の検索機能と組み合わせる際は、以下のリクエストレベルのルールを確認してください：</p>
<table>
<thead>
<tr><th style="text-align:left">機能または設定</th><th style="text-align:left">Function Chain との互換性</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">従来の<code translate="no">ranker</code> /<code translate="no">function_score</code> （通常の検索）</td><td style="text-align:left"><strong>互換性はありません。</strong>通常の検索では、<code translate="no">function_chains</code> と<code translate="no">ranker</code> の両方に合格したリクエストは拒否されます（<code translate="no">function_score</code> ）。</td></tr>
<tr><td style="text-align:left">レガシー<code translate="no">ranker</code> /<code translate="no">function_score</code> （ハイブリッド検索）</td><td style="text-align:left"><strong>最上位レベルでは相互に排他的です。</strong>最上位レベルの<code translate="no">function_chains</code> は<strong>、</strong>レガシー形式の<code translate="no">ranker</code> や<code translate="no">function_score</code> と組み合わせることはできません。サブ検索ごとの L0/L1 チェーンは、レガシー形式の最上位レベル<code translate="no">ranker</code> や最上位レベルの L2<code translate="no">function_chains</code> とは共存できますが、最上位レベルの<code translate="no">function_score</code> とは共存できません。</td></tr>
<tr><td style="text-align:left"><a href="/docs/ja/with-iterators.md">検索イテレータ</a></td><td style="text-align:left"><strong>互換性なし。</strong>関数チェーンは検索イテレータ（<code translate="no">SearchIteratorV2</code> ）では使用できません。</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>互換性なし。</strong>リクエストでは、<code translate="no">order_by</code> と<code translate="no">function_chains</code> の両方を指定することはできません。</td></tr>
<tr><td style="text-align:left"><a href="/docs/ja/search-aggregation.md">検索集計</a></td><td style="text-align:left"><strong>L1 では互換性がありません。</strong> <code translate="no">L1_RERANK</code> チェーンは、<code translate="no">search_aggregation</code> と一緒に使用することはできません。</td></tr>
<tr><td style="text-align:left"><a href="/docs/ja/grouping-search.md">グループ検索</a>(<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>サポートされています。</strong>通常の検索では、L1およびL2チェーンは<code translate="no">group_by_field</code> を受け入れます。ハイブリッド検索では、各サブ検索でリクエストレベルの<code translate="no">group_by_field</code> が実行され、トップレベルのL2チェーンが<code translate="no">merge</code> 後の最終的な順序付けと整形を担当します。</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>独立しています。</strong>Milvusは、チェーンによって参照されるコレクションフィールドを、レスポンスに追加することなく自動的に取得します。各エンティティには、<code translate="no">output_fields</code> にリストされているフィールドのみが含まれます。入力と出力のプロジェクションフローについては、「<a href="/docs/ja/function-chain-overview.md">関数チェーンの概要</a>」を参照してください。</td></tr>
<tr><td style="text-align:left">システムフィールド</td><td style="text-align:left"><code translate="no">$id</code> は読み取り専用です。<code translate="no">$score</code> は読み書き可能です。<code translate="no">$</code> で始まるその他のシステム名の書き込みは拒否されます。</td></tr>
<tr><td style="text-align:left">ステージのカーディナリティ</td><td style="text-align:left">リクエスト内の各ステージにつき、チェーンは最大1つまでです。重複するステージや空のチェーン（演算子が0個）は拒否されます。</td></tr>
</tbody>
</table>
