---
id: rerank-hybrid-search-with-function-chain.md
title: 함수 체인을 활용한 하이브리드 검색의 재순위 지정Compatible with Milvus 3.0.3+
summary: >-
  Function Chain을 사용하여 다중 벡터 하이브리드 검색 결과를 통합하고, 통합 후 다중 신호 재순위 지정을 적용하며, 개별 리콜
  경로에 대해 재점수를 매깁니다.
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">함수 체인을 활용한 하이브리드 검색의 재순위 지정<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p><a href="/docs/ko/multi-vector-search.md">하이브리드 검색에서</a> 각 하위 <a href="/docs/ko/multi-vector-search.md">검색은</a> 서로 다른 벡터 필드에서 후보를 검색합니다. 가중치 랭커(Weighted Ranker)나 RRF 랭커(RRF Ranker)와 같은 독립형 랭커는 이러한 후보 집합을 융합할 수는 있지만, 융합 후 추가적인 점수 산정 단계를 적용하거나 융합 전에 개별 리콜 경로의 점수를 재산정할 수는 없습니다.</p>
<p>이 가이드에서는 하이브리드 검색에서 함수 체인을 사용하여 하위 검색 간 후보를 융합하고, 융합된 결과를 최신성 및 인기도와 같은 비즈니스 신호를 바탕으로 재순위 지정하며, 선택적으로 융합 전에 개별 리콜 경로를 재평가하는 방법을 설명합니다.</p>
<h2 id="Limits" class="common-anchor-header">제한 사항<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>하이브리드 검색을 위해 함수 체인을 구성하기 전에 다음 규칙을 검토하십시오(L0, L1, L2 단계가 처음이라면 <a href="/docs/ko/function-chain-overview.md">‘함수 체인 개요’를</a> 참조하십시오):</p>
<ul>
<li><strong>최상위 체인(<code translate="no">L2_RERANK</code>, Proxy 내 리콜 후 융합)</strong>: <code translate="no">hybrid_search()</code> 은 최대 하나의 최상위 <code translate="no">L2_RERANK</code> 체인만 허용하며, 이 체인의 첫 번째(그리고 유일한) <code translate="no">merge</code> 연산자는 인덱스 <code translate="no">0</code> 에 위치해야 합니다.</li>
<li><strong>하위 검색 체인 (<code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code>, QueryNode에 대한 리콜별 점수 산정)</strong>: 각 <code translate="no">AnnSearchRequest</code> 는 <code translate="no">L0_RERANK</code> 및/또는 <code translate="no">L1_RERANK</code> 체인만 허용합니다(하위 검색 내에서는<code translate="no">L2_RERANK</code> 및 <code translate="no">merge</code> 가 거부됩니다). 중간 변수는 하위 검색 간에 전달되거나 최상위 L2 체인으로 전달되지 않습니다.</li>
<li><strong>상호 배제</strong>: 최상위 <code translate="no">function_chains</code> 는 기존 <code translate="no">ranker</code> 또는 <code translate="no">function_score</code> 와 결합할 수 없습니다. 하위 검색별 L0/L1 체인은 기존 최상위 <code translate="no">ranker</code> 또는 최상위 L2 <code translate="no">function_chains</code> 와 공존할 수 있지만, 최상위 <code translate="no">function_score</code> 와는 공존할 수 없습니다.</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">다중 벡터 컬렉션 준비<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">title_vec</code> (헤드라인 의미론)과 <code translate="no">body_vec</code> (전체 텍스트 의미론)이라는 두 벡터 필드에서 후보를 검색하는 기사 검색을 고려해 봅시다. 이때 <code translate="no">published_at</code> 와 정규화된 <code translate="no">popularity</code> 점수를 <code translate="no">[0, 1]</code> 에 저장합니다.</p>
<p>아래의 4개 기사 샘플에서:</p>
<ul>
<li>기사 <code translate="no">101</code> 는 <code translate="no">title_vec</code> 쿼리와 정확히 일치하지만(<code translate="no">[1.0, 0.0]</code>), <code translate="no">body_vec</code> 일치도는 낮고, 게시된 지 60일이 지났으며, 인기도가 낮습니다(<code translate="no">0.20</code>).</li>
<li>기사 <code translate="no">102</code> 는 두 벡터 모두에서 강한 일치도를 보이며, <code translate="no">REFERENCE_TIME</code> 에 게시되었고, 인기도가 매우 높습니다(<code translate="no">0.90</code>).</li>
<li>기사 <code translate="no">103</code> 는 두 벡터 모두에서 균형을 이루고 있으며, 게시된 지 15일 되었고, 인기가 높습니다(<code translate="no">0.80</code>).</li>
<li>기사 <code translate="no">104</code> 는 <code translate="no">body_vec</code> 쿼리와 정확히 일치하며(<code translate="no">[1.0, 0.0]</code>), 게시된 지 5일 되었고, 인기도가 가장 높습니다(<code translate="no">0.95</code>).</li>
</ul>
<p>Milvus에 연결하고, 컬렉션을 생성한 다음, 네 개의 기사를 삽입합니다:</p>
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
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">하위 검색을 통합하고 통합 후 재순위를 적용합니다.<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>두 개의 <code translate="no">AnnSearchRequest</code> 하위 검색(하나는 <code translate="no">title_vec</code>, 다른 하나는 <code translate="no">body_vec</code>대상)을 정의하고, <code translate="no">merge</code> 로 시작하여 최신성과 인기도를 반영하는 최상위 <code translate="no">L2_RERANK</code> 체인을 전달합니다:</p>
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
<p>예상 결과:</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>기사 <code translate="no">102</code> 는 제목 및 본문 관련성이 뛰어나고 최신성이 가장 높으며 인기도가 높아 1위를 차지합니다. 기사 <code translate="no">104</code> 는 5일 전 게시된 최신성과 가장 높은 인기도(<code translate="no">0.95</code>) 덕분에 <code translate="no">103</code> 보다 순위가 앞섭니다. 반면 기사 <code translate="no">101</code>는 <code translate="no">title_vec</code> 와 정확히 일치함에도 불구하고, 게시된 지 60일이 지났고 인기도가 낮아 상위 3위권에서 제외됩니다.</p>
<p>두 하위 검색이 모두 완료된 후 체인은 순서대로 실행됩니다:</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> <code translate="no">req_title</code> 와 에 걸쳐 후보 항목의 중복을 제거하고, 초기 통합 점수를 에 기록합니다. <code translate="no">req_body</code> <code translate="no">$score</code></li>
<li>첫 번째 <code translate="no">map</code> 는 <code translate="no">published_at</code> 를 기반으로 <code translate="no">freshness</code> 를 계산합니다.</li>
<li>두 번째 <code translate="no">map</code> 는 병합된 <code translate="no">$score</code>, <code translate="no">freshness</code> 및 <code translate="no">popularity</code> 를 결합하고, 세 번째 <code translate="no">map</code> 는 <code translate="no">$score</code> 를 소수점 이하 4자리로 반올림합니다.</li>
<li><code translate="no">sort</code> candidates를 최종 <code translate="no">$score</code> 값이 내림차순으로 정렬하며(동점 시 <code translate="no">$id</code> 값이 오름차순인 순서로 결정), <code translate="no">limit(3)</code> 는 상위 3개의 결과를 유지합니다.</li>
</ol>
<div class="alert note">
<blockquote>
<p>최상위 하이브리드 L2 체인에서 <code translate="no">limit(...)</code> 을 생략하면, Milvus는 <code translate="no">hybrid_search()</code> 의 <code translate="no">limit</code> 및 <code translate="no">offset</code> 을 적용합니다. 명시적인 L2 <code translate="no">limit(...)</code> 을 포함하면, 해당 연산자가 최종 페이지 분할을 제어합니다.</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">병합 전략 선택<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>하위 검색들이 유사한 점수 분포를 공유하는지 여부에 따라 ‘ <code translate="no">merge</code> ’ 전략을 선택하십시오:</p>
<table>
<thead>
<tr><th style="text-align:left">전략</th><th style="text-align:left">선택 시점</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">하위 검색이 서로 다른 메트릭을 사용하거나 호환되지 않는 점수 척도(예: 밀집형 <code translate="no">COSINE</code> 과 희소형 <code translate="no">BM25</code>)를 사용하는 경우로, 원시 점수의 크기보다 순위 위치가 더 중요한 경우입니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">원시 유사도 점수가 의미가 있으며 경로별 가중치를 명시적으로 지정하고자 할 때.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>, <code translate="no">&quot;sum&quot;</code>, <code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">경로별 가중치 없이 하위 검색 간에 균등한 가중치로 점수를 집계하고자 할 때.</td></tr>
</tbody>
</table>
<p>예를 들어, 융합 후 비즈니스 신호를 적용하지 않고 순위 기반 상호 순위 융합(Reciprocal Rank Fusion)으로 전환하면 순위가 극적으로 달라집니다:</p>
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
<p>예상 결과:</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>신선도나 인기도 조정이 없는 경우, 순위 기반 RRF는 가중치가 더 높은 <code translate="no">title_vec</code> 경로(<code translate="no">0.7</code>)에서 1위를 차지하기 때문에 기사 <code translate="no">101</code> 를 다시 1위로 올립니다.</p>
<p>각 <code translate="no">merge</code> 전략에 대한 전체 매개변수 범위 및 기본값은 <a href="/docs/ko/function-chain-reference.md">함수 체인 참조를</a> 참조하십시오.</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">L0 또는 L1에서 개별 하위 검색에 대해 재점수 부여<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>하나의 리콜 경로에 대해 융합 전에 별도의 초기 점수 산정이나 후보 트리밍이 필요한 경우, <code translate="no">L0_RERANK</code> 또는 <code translate="no">L1_RERANK</code> 체인을 해당 <code translate="no">AnnSearchRequest</code> 에 직접 연결하십시오.</p>
<p>아래 예제는 <code translate="no">L0_RERANK</code> 에서 <code translate="no">popularity</code> 을 <code translate="no">req_title</code> 으로 접어 넣으면서 <code translate="no">req_body</code> 은 변경하지 않은 채, <code translate="no">L2_RERANK</code> 최상위 수준에서 두 경로를 병합하고, 병합 후 <code translate="no">map</code> 단계는 수행하지 않습니다:</p>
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
<p>예상 출력:</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>L0에서 <code translate="no">popularity</code> 에 의해 <code translate="no">req_title</code> 을 점수화하면, 병합이 실행되기도 전에 <code translate="no">101</code> 의 순위가 낮아져, 별도의 병합 후 <code translate="no">map</code> 연산자를 추가하지 않고도 상위 3위권 밖으로 밀려납니다. 여기서는 병합 후 신선도 감쇠가 적용되지 않기 때문에, <code translate="no">103</code> 는 <code translate="no">104</code> 보다 앞선 순위를 유지합니다.</p>
<p>하위 검색 체인이 <code translate="no">$score</code> 를 재작성할 때, Milvus는 이를 수정되지 않은 거리 측정값으로 재정규화하지 않고 재작성된 점수를 최상위 융합에 그대로 보존합니다. 하위 검색 체인에서 생성된 중간 변수는 다른 하위 검색이나 최상위 L2 체인으로 이어지지 않습니다.</p>
<h2 id="Clean-up" class="common-anchor-header">정리<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>작업이 완료되면 샘플 컬렉션을 삭제합니다:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">다음 단계<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li><a href="/docs/ko/function-chain-reference.md">'함수 체인 참조(Function Chain Reference</a>)'에서 모든 <code translate="no">merge</code> 전략, 스테이지 행렬 및 제한 사항을 검토하십시오.</li>
<li><a href="/docs/ko/rerank-with-xgboost.md">'XGBoost를 사용한 재순위 지정(Rerank with XGBoost</a>)'에서 L0 단계에서 훈련된 모델을 사용하여 후보에 점수를 매기는 방법을 알아보세요.</li>
<li><a href="/docs/ko/choose-between-function-chain-and-rerank-functions.md">'Function Chain과 Rerank 함수 중 선택</a>'에서 각 접근 방식을 비교하고, 독립형 <code translate="no">WeightedRanker</code> 또는 <code translate="no">RRFRanker</code> 파이프라인을 변환하십시오.</li>
</ul>
