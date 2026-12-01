---
id: rerank-hybrid-search-with-function-chain.md
title: 関数チェーンを用いたハイブリッド検索の再ランク付けCompatible with Milvus 3.0.3+
summary: >-
  Function Chain
  を使用してマルチベクトルハイブリッド検索結果を統合し、統合後のマルチシグナル再ランク付けを適用し、個々のリコールパスを再スコアリングする。
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">関数チェーンを用いたハイブリッド検索の再ランク付け<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p><a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>では、各サブ検索が異なるベクトルフィールドから候補を抽出します。Weighted Ranker や RRF Ranker などのスタンドアロンのランカーは、これらの候補セットを融合することはできますが、融合後に追加のスコアリングステップを適用したり、融合前に個々のリコールパスを再スコアリングしたりすることはできません。</p>
<p>このガイドでは、ハイブリッド検索においてFunction Chainを使用して、サブ検索間で候補を融合し、融合された結果を「鮮度」や「人気」といったビジネスシグナルに基づいて再ランク付けし、必要に応じて融合前に個々のリコールパスを再スコアリングする方法を説明します。</p>
<h2 id="Limits" class="common-anchor-header">制限事項<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>ハイブリッド検索用にFunction Chainを設定する前に、以下のルールを確認してください（L0、L1、L2ステージについて初めての方は、<a href="/docs/ja/function-chain-overview.md">「Function Chainの概要</a>」を参照してください）：</p>
<ul>
<li><strong>トップレベルチェーン（<code translate="no">L2_RERANK</code> 、Proxy でのリコール後の融合）</strong>：<code translate="no">hybrid_search()</code> は、最大 1 つのトップレベル<code translate="no">L2_RERANK</code> チェーンのみを受け付け、その最初（かつ唯一の）<code translate="no">merge</code> オペレーターは、インデックス<code translate="no">0</code> に配置する必要があります。</li>
<li><strong>サブ検索チェーン（<code translate="no">L0_RERANK</code> /<code translate="no">L1_RERANK</code> 、QueryNode におけるリコールごとのスコアリング）</strong>：各<code translate="no">AnnSearchRequest</code> は、<code translate="no">L0_RERANK</code> および／または<code translate="no">L1_RERANK</code> チェーンのみを受け入れます（<code translate="no">L2_RERANK</code> および<code translate="no">merge</code> はサブ検索内では拒否されます）。中間変数は、サブ検索間やトップレベルの L2 チェーンには引き継がれません。</li>
<li><code translate="no">ranker</code> 相互排他<strong></strong>：トップレベルの<code translate="no">function_chains</code> は、従来の<code translate="no">ranker</code> や<code translate="no">function_score</code> と組み合わせることはできません。サブ検索ごとのL0/L1チェーンは、従来のトップレベルの やトップレベルのL2<code translate="no">function_chains</code> とは共存できますが、トップレベルの<code translate="no">function_score</code> とは共存できません。</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">マルチベクトルコレクションの準備<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>2つのベクトルフィールド（<code translate="no">title_vec</code> （見出しのセマンティクス）および<code translate="no">body_vec</code> （全文のセマンティクス））にわたって候補を検索する記事検索を想定します。この際、<code translate="no">published_at</code> および正規化された<code translate="no">popularity</code> スコアを<code translate="no">[0, 1]</code> に格納します。</p>
<p>以下の4つの記事のサンプルでは：</p>
<ul>
<li>記事<code translate="no">101</code> は、<code translate="no">title_vec</code> クエリと完全に一致していますが（<code translate="no">[1.0, 0.0]</code> ）、<code translate="no">body_vec</code> との一致度は低く、公開から 60 日が経過しており、人気も低いです（<code translate="no">0.20</code> ）。</li>
<li>記事<code translate="no">102</code> は、両方のベクトルで強い一致を示し、<code translate="no">REFERENCE_TIME</code> に公開されており、人気も非常に高い (<code translate="no">0.90</code>)。</li>
<li>記事<code translate="no">103</code> は、両方のベクトルでバランスが取れており、公開から 15 日が経過しており、人気があります (<code translate="no">0.80</code>)。</li>
<li>記事<code translate="no">104</code> は、<code translate="no">body_vec</code> のクエリと完全に一致し（<code translate="no">[1.0, 0.0]</code> ）、公開から 5 日が経過しており、人気も最も高い（<code translate="no">0.95</code> ）。</li>
</ul>
<p>Milvusに接続し、コレクションを作成して、4つの記事を挿入します：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_hybrid_demo&quot;</span>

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
schema.add_field(<span class="hljs-string">&quot;title_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)
schema.add_field(<span class="hljs-string">&quot;body_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;title_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)
index_params.add_index(field_name=<span class="hljs-string">&quot;body_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    <span class="hljs-keyword">return</span> (REFERENCE_TIME - timedelta(days=days_ago)).isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.4</span>, <span class="hljs-number">0.9165</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Hybrid search with function chains&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.3122</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.1990</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Multi-signal ranking patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">15</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.5268</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.92</span>, <span class="hljs-number">0.3919</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production indexing checklist&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">5</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
]

client.insert(collection_name=collection_name, data=articles)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">サブ検索を統合し、統合後の再ランク付けを適用する<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>2つの<code translate="no">AnnSearchRequest</code> サブ検索（1つは<code translate="no">title_vec</code> を対象とし、もう1つは<code translate="no">body_vec</code>を対象とする）を定義し、<code translate="no">merge</code> から始まり、その後、鮮度と人気度を組み込んだトップレベルの<code translate="no">L2_RERANK</code> チェーンを渡します：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

req_title = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

req_body = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;body_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

<span class="highlighted-comment-line">hybrid_l2_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_fresh_popular&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)</span>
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
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=hybrid_l2_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>期待される出力：</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>記事<code translate="no">102</code> は、タイトルと本文の関連性が高く、最新性が最大で人気も高いため、1位にランクインします。記事<code translate="no">104</code> は、5日という最新性と最高の人気度（<code translate="no">0.95</code> ）により、<code translate="no">103</code> を上回ります。一方、記事<code translate="no">101</code>は、<code translate="no">title_vec</code> と完全に一致しているにもかかわらず、公開から60日が経過しており、人気度が低いため、トップ3から外れます。</p>
<p>チェーンは、両方のサブ検索が完了した後、順に実行されます：</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> <code translate="no">req_title</code> と にわたる候補の重複を排除し、初期の統合スコアを に書き込みます。<code translate="no">req_body</code> <code translate="no">$score</code></li>
<li>最初の<code translate="no">map</code> は、<code translate="no">published_at</code> から<code translate="no">freshness</code> を計算します。</li>
<li>2番目の<code translate="no">map</code> は、融合された<code translate="no">$score</code> 、<code translate="no">freshness</code> 、および<code translate="no">popularity</code> を組み合わせ、3番目の<code translate="no">map</code> は、<code translate="no">$score</code> を小数点以下4桁に丸めます。</li>
<li><code translate="no">sort</code> candidatesを最終的な<code translate="no">$score</code> の降順で並べ替え（同順位の場合は<code translate="no">$id</code> の昇順で決定）、<code translate="no">limit(3)</code> は上位3つの結果を保持します。</li>
</ol>
<div class="alert note">
<blockquote>
<p>トップレベルのハイブリッド L2 チェーンから<code translate="no">limit(...)</code> を省略した場合、Milvus は<code translate="no">hybrid_search()</code> から<code translate="no">limit</code> および<code translate="no">offset</code> を適用します。明示的な L2<code translate="no">limit(...)</code> を含める場合、その演算子が最終的なページネーションを制御します。</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">マージ戦略の選択<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>サブ検索のスコア分布が類似しているかどうかに基づいて、<code translate="no">merge</code> 戦略を選択してください：</p>
<table>
<thead>
<tr><th style="text-align:left">戦略</th><th style="text-align:left">選択すべき場合</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">サブ検索で異なるメトリクスや互換性のないスコア尺度（例えば、高密度な<code translate="no">COSINE</code> と疎な<code translate="no">BM25</code> など）が使用されており、生のスコアの大きさよりも順位が重要である場合。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">生の類似度スコアに意味があり、パスごとの重みを明示的に指定したい場合。</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>、<code translate="no">&quot;sum&quot;</code> 、<code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">パスごとの重み付けを行わず、サブ検索間で等重みでのスコア集計を行いたい場合。</td></tr>
</tbody>
</table>
<p>例えば、融合後のビジネスシグナルを使用せずにランクベースの「Reciprocal Rank Fusion」に切り替えると、ランキングが劇的に変化します：</p>
<pre><code translate="no" class="language-python">rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

rrf_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=rrf_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> rrf_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>期待される出力：</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>鮮度や人気度による調整がない場合、ランクベースのRRFでは、記事「<code translate="no">101</code> 」が、重み付けの高い「<code translate="no">title_vec</code> 」パス（<code translate="no">0.7</code> ）で1位となっているため、再び1位に返り咲きます。</p>
<p>各<code translate="no">merge</code> 戦略のパラメータの全範囲およびデフォルト値については、「<a href="/docs/ja/function-chain-reference.md">関数チェーンリファレンス</a>」を参照してください。</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">L0 または L1 で個々のサブ検索を再スコアリングする<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>あるリコールパスで、融合の前に独自の早期スコアリングや候補の絞り込みが必要な場合は、<code translate="no">L0_RERANK</code> または<code translate="no">L1_RERANK</code> チェーンをその<code translate="no">AnnSearchRequest</code> に直接接続します。</p>
<p>以下の例では、<code translate="no">L0_RERANK</code> において<code translate="no">popularity</code> を<code translate="no">req_title</code> に組み込みつつ、<code translate="no">req_body</code> は変更せずに、トップレベルの<code translate="no">L2_RERANK</code> で両方のパスを融合し、融合後の<code translate="no">map</code> ステップは行いません：</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">title_l0_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;title_popularity_l0&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.num_combine(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.8</span>, <span class="hljs-number">0.2</span>],</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>
<span class="highlighted-comment-line"></span>
<span class="highlighted-comment-line">req_title_with_l0 = AnnSearchRequest(</span>
<span class="highlighted-comment-line">    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],</span>
<span class="highlighted-comment-line">    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,</span>
<span class="highlighted-comment-line">    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},</span>
<span class="highlighted-comment-line">    limit=<span class="hljs-number">4</span>,</span>
<span class="highlighted-comment-line">    function_chains=title_l0_chain,</span>
<span class="highlighted-comment-line">)</span>

fusion_only_l2 = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weighted_fusion&quot;</span>)
    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

sub_chain_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title_with_l0, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=fusion_only_l2,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> sub_chain_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>期待される出力：</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>L0レベルで<code translate="no">popularity</code> による<code translate="no">req_title</code> のスコアリングを行うと、融合が実行される前に記事<code translate="no">101</code> のスコアが低下し、融合後の<code translate="no">map</code> 演算子を追加することなく、トップ3から外れます。ここでは融合後の鮮度減衰が適用されないため、記事<code translate="no">103</code> は<code translate="no">104</code> より上位に留まります。</p>
<p>サブ検索チェーンが<code translate="no">$score</code> を書き換えた場合、Milvus は書き換えられたスコアを、変更されていない距離メトリックとして再正規化するのではなく、トップレベルのフュージョンに保持します。サブ検索チェーンで作成された中間変数は、他のサブ検索やトップレベルの L2 チェーンには引き継がれません。</p>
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
    </button></h2><p>完了したら、サンプルコレクションを破棄します：</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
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
<li>『<a href="/docs/ja/function-chain-reference.md">Function Chain Reference</a>』で、すべての<code translate="no">merge</code> 戦略、ステージ行列、および制限事項を確認してください。</li>
<li>「<a href="/docs/ja/rerank-with-xgboost.md">XGBoost を使用した再ランク付け</a>」で、L0 において学習済みモデルを使用して候補を評価する方法を学びます。</li>
<li>「<a href="/docs/ja/choose-between-function-chain-and-rerank-functions.md">Function ChainとRerank関数の選択</a>」で、各アプローチを比較し、スタンドアロンの<code translate="no">WeightedRanker</code> または<code translate="no">RRFRanker</code> パイプラインを変換してください。</li>
</ul>
