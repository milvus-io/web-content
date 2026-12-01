---
id: get-started-with-function-chain.md
title: Function Chain の始め方Compatible with Milvus 3.0.0+
summary: ベクトル類似度、新鮮度、人気度を組み合わせて検索結果の順位付けを行う、エンドツーエンドのL2ファンクションチェーンを構築し、実行する。
beta: Milvus 3.0.0+
---
<h1 id="Get-Started-with-Function-Chain" class="common-anchor-header">Function Chain の始め方<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Get-Started-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>セマンティックな関連性に加え、最新かつ人気のある記事を優先して表示する記事検索システムを構築していると仮定しましょう。ベクトル検索によって初期候補と類似度スコアが提供される一方、コレクションには各記事の公開日時が `<code translate="no">published_at</code> ` に、事前に計算された「数値が高いほど良い」人気スコアが `<code translate="no">popularity</code>` に格納されています。</p>
<p>このチュートリアルでは、5件の記事からなるコレクションを作成し、ベースラインとなるベクトル検索を実行して純粋な類似度によるランキングを確認した後、L2ファンクションチェーンを適用します。このファンクションチェーンは、<code translate="no">published_at</code> から新鮮度を導出し、新鮮度と人気度をベクトル類似度と組み合わせて、再ランク付けされた上位3件の記事を返します。</p>
<h2 id="Prerequisites" class="common-anchor-header">前提条件<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>開始する前に、以下の環境を準備してください：</p>
<ul>
<li>稼働中の Milvus インスタンス（<code translate="no">http://localhost:19530</code> からアクセス可能）。</li>
<li>MilvusクライアントSDK：</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus
<button class="copy-code-btn"></button></code></pre>
<h2 id="Prepare-the-sample-collection" class="common-anchor-header">サンプルコレクションの準備<button data-href="#Prepare-the-sample-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvusに接続し、<code translate="no">function_chain_quickstart</code> という名前のディスポーザブルコレクションを準備します。同名の既存のコレクションを保持したい場合は、<code translate="no">collection_name</code> の名前を変更してください:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_quickstart&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=<span class="hljs-literal">False</span>,
    enable_dynamic_field=<span class="hljs-literal">False</span>,
)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;published_at&quot;</span>, DataType.TIMESTAMPTZ)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;FLAT&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>,
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>固定された参照タイムスタンプ（<code translate="no">2026-01-01T00:00:00Z</code> ）に紐づいた 5 件のサンプル記事を挿入し、実行のたびに鮮度スコアと順位が再現可能になるようにします。<code translate="no">published_at</code> は鮮度計算用のタイムスタンプを提供し、<code translate="no">popularity</code> は<code translate="no">[0, 1]</code> に正規化された事前計算済みスコアを提供します：</p>
<pre><code translate="no" class="language-python">REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    <span class="hljs-keyword">return</span> timestamp.isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Function chain quickstart&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.995</span>, <span class="hljs-number">0.1</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Ranking with multiple signals&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">30</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.2</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production vector search&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">10</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.8</span>, <span class="hljs-number">0.6</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">105</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Schema design patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.30</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;insert_count=<span class="hljs-subst">{insert_result[<span class="hljs-string">&#x27;insert_count&#x27;</span>]}</span>&quot;</span>)

client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>5つのエンティティすべてが挿入されていることを確認してください：</p>
<pre><code translate="no" class="language-plaintext">insert_count=5
<button class="copy-code-btn"></button></code></pre>
<h2 id="Run-a-baseline-search" class="common-anchor-header">ベースライン検索を実行します<button data-href="#Run-a-baseline-search" class="anchor-icon" translate="no">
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
    </button></h2><p>関数チェーンを適用する前に、<code translate="no">COSINE</code> の類似度のみでランク付けされた5つの記事をすべて取得します：</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
    <span class="hljs-string">&quot;params&quot;</span>: {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> baseline[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>ベースライン検索の結果は次のとおりです：</p>
<pre><code translate="no" class="language-plaintext">101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
<button class="copy-code-btn"></button></code></pre>
<p>ID<code translate="no">101</code> は、その埋め込みベクトルがクエリベクトルと完全に一致するため、1位にランクインしています。これは、公開から60日が経過しており、人気スコアも低い（<code translate="no">0.20</code> ）にもかかわらずです。一方、ID<code translate="no">102</code> は、ほぼ同程度の類似度（<code translate="no">0.9950</code> ）を持ち、<code translate="no">REFERENCE_TIME</code> に公開されており、はるかに人気があります（<code translate="no">0.90</code> ）。</p>
<h2 id="Define-and-run-the-L2-function-chain" class="common-anchor-header">L2関数チェーンの定義と実行<button data-href="#Define-and-run-the-L2-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">L2_RERANK</code> チェーンを構築します（L2とL0およびL1を比較するには、<a href="/docs/ja/function-chain-overview.md">「関数チェーンの概要」</a>を参照）。このチェーンは、<code translate="no">published_at</code> から新鮮度スコアを計算し、<code translate="no">$score</code> 、<code translate="no">freshness</code> 、および<code translate="no">popularity</code> を組み合わせ、書き換えられた<code translate="no">$score</code> に基づいて候補を並べ替え、上位3つの記事を保持します：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

<span class="highlighted-comment-line">multisignal_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(</span>
<span class="highlighted-comment-line">        FunctionChainStage.L2_RERANK,</span>
<span class="highlighted-comment-line">        name=<span class="hljs-string">&quot;multisignal_rerank&quot;</span>,</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;published_at&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=REFERENCE_TIME_US,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * DAY_US,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;freshness&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">            mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">            weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        desc=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvusはこれらの演算子を順に実行します：</p>
<ol>
<li>最初の<code translate="no">map</code> は、<code translate="no">published_at</code> （エポック単位のマイクロ秒）に対する指数関数的減衰を評価し、その結果を中間変数<code translate="no">freshness</code> に書き込みます。<code translate="no">REFERENCE_TIME</code> で公開された記事には<code translate="no">1.0</code> が割り当てられ、<code translate="no">REFERENCE_TIME</code> から離れるごとに30日ごとにスコアが半減します。</li>
<li>2つ目の<code translate="no">map</code> は<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> を計算し、その結果を<code translate="no">$score</code> に書き戻します。<code translate="no">$score</code> を更新すると、候補の順序を変更することなくスコアが変更されます。</li>
<li><code translate="no">sort</code> 候補を、書き換えられた<code translate="no">$score</code> の値の降順で並べ替え、同点の場合は<code translate="no">$id</code> の昇順を使用して順位を決定します。</li>
<li><code translate="no">limit(3)</code> 上位 3 人の候補者をその順序のまま保持します。</li>
</ol>
<p>すべての演算子および式オプションについては、「<a href="/docs/ja/function-chain-reference.md">関数チェーンリファレンス</a>」を参照してください。</p>
<div class="alert note">
<blockquote>
<p>重み（Weights）は、入力を正規化することなく相対的な重要度を表します。本番環境でシグナルを結合する前に、すべてのシグナルが同じ方向と比較可能なスケールを使用していることを確認してください。特に、<code translate="no">COSINE</code> のスコアが<code translate="no">[0, 1]</code> の範囲内にあることは保証されません。</p>
</blockquote>
</div>
<p>`<code translate="no">multisignal_chain</code> ` を `<code translate="no">function_chains</code>` を通じて同じ検索リクエストに渡します：</p>
<pre><code translate="no" class="language-python">results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=multisignal_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>再ランク付けされた検索の結果は次のようになります：</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
<button class="copy-code-btn"></button></code></pre>
<h2 id="Compare-the-results" class="common-anchor-header">結果を比較します<button data-href="#Compare-the-results" class="anchor-icon" translate="no">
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
    </button></h2><p>この関数チェーンは、候補のスコアを更新し、順位を変更し、レスポンスを3件の結果に絞り込みます：</p>
<table>
<thead>
<tr><th style="text-align:left">Rank</th><th style="text-align:left">チェーンなしの場合</th><th style="text-align:left">スコア</th><th style="text-align:left">チェーン適用後</th><th style="text-align:left">スコア</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">1</td><td style="text-align:left">ID<code translate="no">101</code></td><td style="text-align:left">1.0000</td><td style="text-align:left">ID<code translate="no">102</code></td><td style="text-align:left">0.9865</td></tr>
<tr><td style="text-align:left">2</td><td style="text-align:left">ID<code translate="no">102</code></td><td style="text-align:left">0.9950</td><td style="text-align:left">ID<code translate="no">103</code></td><td style="text-align:left">0.8659</td></tr>
<tr><td style="text-align:left">3</td><td style="text-align:left">ID<code translate="no">103</code></td><td style="text-align:left">0.9798</td><td style="text-align:left">ID<code translate="no">104</code></td><td style="text-align:left">0.8137</td></tr>
<tr><td style="text-align:left">4</td><td style="text-align:left">ID<code translate="no">104</code></td><td style="text-align:left">0.8000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
<tr><td style="text-align:left">5</td><td style="text-align:left">ID<code translate="no">105</code></td><td style="text-align:left">0.6000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
</tbody>
</table>
<p>ID<code translate="no">102</code> は、鮮度と人気度が<code translate="no">$score</code> に反映された結果、1位に浮上した。ID<code translate="no">104</code> がトップ3入りし、<code translate="no">limit(3)</code> は残りの候補を排除した。</p>
<p><code translate="no">output_fields=[&quot;title&quot;]</code> が、チェーンによって読み込まれるフィールドとは独立して、応答の投影を制御していることを確認してください：</p>
<pre><code translate="no" class="language-python">first_hit = results[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

<span class="hljs-built_in">print</span>(first_hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{first_hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;published_at&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;popularity&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;freshness&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>この検証により、チェーンの入力フィールドも中間変数も<code translate="no">entity</code> には現れないことが確認されます：</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 {&#x27;title&#x27;: &#x27;Function chain quickstart&#x27;}
False
False
False
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">クリーンアップ<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>チュートリアル完了後、サンプルコレクションを削除します：</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">次のステップ<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>「<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">Function Chain を使用した Rerank Hybrid Search</a>」で、マルチベクトルリコールを融合し、融合後の再ランク付けを適用します。</li>
<li>「<a href="/docs/ja/rerank-with-xgboost.md">XGBoost を使用した再ランク付け</a>」において、L0 レベルで表形式の特徴量にスコアを付ける。</li>
<li>「<a href="/docs/ja/choose-between-function-chain-and-rerank-functions.md">Function ChainとRerank関数の選択</a>」で、各アプローチを比較し、既存のランカーを変換します。</li>
<li>サポートされているすべてのステージ（<code translate="no">L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 、<code translate="no">L2_RERANK</code> ）、ハイブリッド検索<code translate="no">merge</code> 、組み込み式（<code translate="no">decay</code> 、<code translate="no">num_combine</code> 、<code translate="no">round_decimal</code> 、<code translate="no">rerank_model</code> 、<code translate="no">xgboost</code> ）、および互換性ルールについては、『<a href="/docs/ja/function-chain-reference.md">Function Chain リファレンス</a>』を参照してください。</li>
<li>「<a href="/docs/ja/function-chain-overview.md">関数チェーンの概要」を</a>参照し、関数チェーンが QueryNodes および Proxy 間でどのように実行されるかを理解してください。</li>
</ul>
