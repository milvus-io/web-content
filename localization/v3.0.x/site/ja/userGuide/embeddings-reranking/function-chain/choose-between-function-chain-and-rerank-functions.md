---
id: choose-between-function-chain-and-rerank-functions.md
title: 「関数チェーン」と「再ランク付け関数」の選択Compatible with Milvus 3.0.0+
summary: シナリオに応じて、スタンドアロンの再ランク付け関数と関数チェーンのいずれかを選択し、既存の加重、RRF、減衰、およびモデルベースのランカーを変換します。
beta: Milvus 3.0.0+
---
<h1 id="Choose-Between-Function-Chain-and-Rerank-Functions" class="common-anchor-header">「関数チェーン」と「再ランク付け関数」の選択<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Choose-Between-Function-Chain-and-Rerank-Functions" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvusでは、検索結果の再ランク付けに2つの方法を提供しています。一般的な単一ステップのランク付けパターン向けのスタンドアロン型<a href="/docs/ja/weighted-ranker.md">再ランク付け関数</a>（<code translate="no">ranker</code> ）と、カスタムな多段階の再ランク付けパイプライン向けの<strong>関数チェーン</strong>（<code translate="no">function_chains</code> ）です。 スタンドアロンの再ランク付け関数は引き続き完全にサポートされています。ランキングの要件が、単一の事前定義されたランカーでは対応しきれない場合にのみ、ファンクションチェーンに切り替えてください。</p>
<h2 id="Choose-the-right-approach-for-your-scenario" class="common-anchor-header">シナリオに適したアプローチを選択してください<button data-href="#Choose-the-right-approach-for-your-scenario" class="anchor-icon" translate="no">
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
    </button></h2><p>最小限の設定で、あらかじめ定義された戦略の1つがクエリにすでに一致する場合は、スタンドアロンの再ランク付け関数を使用してください。複数のスコアリングステップを組み合わせたり、ハイブリッド検索の融合後にビジネスシグナルを追加したり、L0、L1、L2の各ステージで再ランク付けを実行する場所を制御する必要がある場合は、ファンクションチェーンを選択してください（ステージの仕組みについては、「<a href="/docs/ja/function-chain-overview.md">ファンクションチェーンの概要</a>」<a href="/docs/ja/function-chain-overview.md">を</a>参照してください）：</p>
<table>
<thead>
<tr><th style="text-align:left">シナリオ</th><th style="text-align:left">推奨されるアプローチ</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">最小限の設定で、1つの標準戦略（Weighted、RRF、Decay、またはModelランカー）を適用する場合</td><td style="text-align:left">スタンドアロンの再ランク付け関数（<code translate="no">ranker</code> ）を使用する</td></tr>
<tr><td style="text-align:left">メタデータフィルター式またはシード付きランダムスコアリングを使用して、候補を上位表示または下位表示する</td><td style="text-align:left"><a href="/docs/ja/boost-ranker.md">ブーストランカー</a>を使用する</td></tr>
<tr><td style="text-align:left">複数のシグナル（鮮度減衰、人気、スコアの丸めなど）を順次組み合わせる</td><td style="text-align:left"><strong>関数チェーン</strong>を使用する</td></tr>
<tr><td style="text-align:left">ハイブリッド検索融合後に、ビジネススコアリングまたは外部モデルによる再ランク付けを適用する</td><td style="text-align:left">「<strong>Function Chain</strong>」を使用する</td></tr>
<tr><td style="text-align:left">QueryNode（L0/L1）の早い段階で候補の再スコアリングまたは絞り込みを行うか、XGBoost を使用して表形式の特徴量にスコアリングを行う</td><td style="text-align:left"><strong>関数チェーン</strong>を使用する</td></tr>
</tbody>
</table>
<h2 id="What-changes-when-you-switch" class="common-anchor-header">切り替え時に変更される点<button data-href="#What-changes-when-you-switch" class="anchor-icon" translate="no">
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
    </button></h2><p>すでにスタンドアロンの再ランク付け関数を使用しており、それを関数チェーンとして書き換えることにした場合は、以下の4つの契約上の違いに注意してください：</p>
<ul>
<li><strong> <code translate="no">ranker</code> を<code translate="no">function_chains</code> に置き換える</strong>：通常の検索またはトップレベルのハイブリッド検索リクエストにおいて、<code translate="no">ranker</code> と<code translate="no">function_chains</code> の両方を同時に渡すことはできません。</li>
<li><strong>L2に明示的な<code translate="no">sort</code> を追加する</strong>：スタンドアロンのランカーは、再ランク付けされたスコアに基づいて候補の順序を自動的に並べ替えます。<code translate="no">L2_RERANK</code> のファンクションチェーンでは、<code translate="no">map(&quot;$score&quot;, ...)</code> は候補のスコアを更新するものの、順序は変更しません。そのため、書き換えられたスコアが結果の順序を決定するように、<code translate="no">.sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> を追加してください。</li>
<li><strong> <code translate="no">fn.decay</code> を<code translate="no">$score</code> と明示的に組み合わせる</strong>：<a href="/docs/ja/decay-ranker-overview.md">スタンドアロンのDecay Rankerは</a>減衰係数を計算し、それをベクトル類似度と自動的に組み合わせます。Function Chain内では、<code translate="no">fn.decay(...)</code> は純粋な<code translate="no">[0, 1]</code> 減衰係数を出力し、これを<code translate="no">fn.num_combine(...)</code> を通じて<code translate="no">col(&quot;$score&quot;)</code> と明示的に組み合わせます。</li>
<li><strong> <code translate="no">fn.num_combine</code> を実行する前に</strong>、<strong>シグナルの向きとスケールを確認してください</strong>：Standalone Decay Rankerは、<code translate="no">L2</code> および<code translate="no">JACCARD</code> の距離を、結合する前に自動的に<code translate="no">[0, 1]</code> の「値が大きいほど良い」スコアに変換します。<code translate="no">fn.num_combine(...)</code> は、提供された生の入力値をそのまま結合します。スコアを結合する前に、シグナルの極性とスケールを確認してください（<a href="/docs/ja/metric.md">「メトリックタイプ」</a>を参照）。</li>
</ul>
<h2 id="Convert-an-existing-rerank-function" class="common-anchor-header">既存の再ランク付け関数の変換<button data-href="#Convert-an-existing-rerank-function" class="anchor-icon" translate="no">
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
    </button></h2><p>以下の「変更前と変更後」のペアは、各スタンドアロンの再ランク付け関数を、同等の<code translate="no">FunctionChain</code> として書き換える方法を示しています。演算子および式の詳細については、「<a href="/docs/ja/function-chain-reference.md">関数チェーンリファレンス</a>」を参照してください。</p>
<h3 id="Weighted-Ranker-to-mergeweighted" class="common-anchor-header">Weighted Ranker から<code translate="no">merge(&quot;weighted&quot;)</code><button data-href="#Weighted-Ranker-to-mergeweighted" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>（Milvus v3.0.3以降）に適用されます。</p>
<p><strong>変更前（スタンドアロンのWeighted<a href="/docs/ja/weighted-ranker.md">Ranker</a>）：</strong></p>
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
<p><strong>変更後（関数チェーン）：</strong></p>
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
<h3 id="RRF-Ranker-to-mergerrf" class="common-anchor-header">RRF Ranker から<code translate="no">merge(&quot;rrf&quot;)</code><button data-href="#RRF-Ranker-to-mergerrf" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>（Milvus v3.0.3以降）に適用されます。Function Chain<code translate="no">merge(&quot;rrf&quot;, ...)</code> では、<code translate="no">[0, 1]</code> において、サブ検索ごとのオプションの<code translate="no">weights</code> もサポートされています。</p>
<p><strong>変更<a href="/docs/ja/rrf-ranker.md">前</a>（スタンドアロンのRRFランカー）：</strong></p>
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
<p><strong>適用後（ファンクションチェーン）：</strong></p>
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
<h3 id="Decay-Ranker-to-fndecay-and-fnnumcombine" class="common-anchor-header">Decay Ranker →<code translate="no">fn.decay</code> および<code translate="no">fn.num_combine</code><button data-href="#Decay-Ranker-to-fndecay-and-fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p>通常の検索に適用されます。</p>
<p><strong>変更前（スタンドアロンのDecay<a href="/docs/ja/decay-ranker-overview.md">Ranker</a>）：</strong></p>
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
<p><strong>変換後（関数チェーン）：</strong></p>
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
<p>変換の際は、以下の2つの詳細を整合させてください：</p>
<ul>
<li><strong>時間単位</strong>：<code translate="no">origin</code> 、<code translate="no">scale</code> 、および<code translate="no">offset</code> を、フィールドの保存単位に合わせてください（整数エポック秒の場合は秒、<code translate="no">TIMESTAMPTZ</code> フィールドの場合はエポックマイクロ秒）。</li>
<li><strong>組み合わせモード</strong>: スタンドアロンの Decay Ranker では、デフォルトで類似度と減衰率を乗算します（<code translate="no">COSINE</code> や<code translate="no">IP</code> などの「数値が高いほど良い」メトリクスの場合は<code translate="no">mode=&quot;multiply&quot;</code> ）。Function Chain を使用すると、同じ<code translate="no">fn.num_combine(...)</code> 呼び出し内で、<code translate="no">mode=&quot;weighted&quot;</code> に切り替えたり、<code translate="no">popularity</code> などの追加シグナルを追加したりすることもできます。</li>
</ul>
<h3 id="Model-Ranker-to-fnrerankmodel" class="common-anchor-header">Rankerをモデル化するには<code translate="no">fn.rerank_model</code><button data-href="#Model-Ranker-to-fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">L2_RERANK</code> に適用されます。</p>
<p><strong>以前（スタンドアロンのModel<a href="/docs/ja/model-ranker-overview.md">Ranker</a>）：</strong></p>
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
<p><strong>変更後（Function Chain）：</strong></p>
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
<h2 id="Verify-ranking-parity" class="common-anchor-header">ランキングの一致を確認する<button data-href="#Verify-ranking-parity" class="anchor-icon" translate="no">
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
    </button></h2><p>本番トラフィックを<code translate="no">ranker</code> から<code translate="no">function_chains</code> へ切り替える前に、代表的なクエリセットで結果の一致を確認してください：</p>
<ol>
<li>同一のデータと<code translate="no">limit</code> に対して、<code translate="no">ranker</code> および書き換えられた<code translate="no">function_chains</code> で同じクエリを実行します。</li>
<li>候補の順序が期待通りであることを確認してください。順序が変わらないのにスコアが変化する場合は、L2チェーンが明示的な<code translate="no">sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> で終了していることを確認してください。</li>
<li>Decay Ranker から変換された<code translate="no">L2</code> または<code translate="no">JACCARD</code> コレクションについては、<code translate="no">$score</code> と<code translate="no">fn.decay(...)</code> を組み合わせる前に、スコアの極性とスケールを確認してください。</li>
<li><code translate="no">output_fields</code> が、チェーン内部の入力や中間変数に依存することなく、期待されるコレクションフィールドを返すことを確認してください。</li>
</ol>
<h2 id="Next-steps" class="common-anchor-header">次の手順<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>「<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">関数チェーンを使用したハイブリッド検索の再ランク付け</a>」で、融合されたハイブリッド<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">検索</a>とマルチシグナル再ランク付けを組み合わせてください。</li>
<li>「<a href="/docs/ja/rerank-with-xgboost.md">XGBoost を使用した再ランク付け</a>」で、QueryNode 表形式のスコアリングを追加します。</li>
<li>「<a href="/docs/ja/function-chain-reference.md">Function Chain リファレンス</a>」ですべての演算子、式、および制限事項を確認してください。</li>
</ul>
