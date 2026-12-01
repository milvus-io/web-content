---
id: choose-between-function-chain-and-rerank-functions.md
title: 함수 체인과 재순위 지정 함수 중 선택하기Compatible with Milvus 3.0.0+
summary: >-
  시나리오에 따라 독립형 재순위 지정 함수(Rerank Functions)와 함수 체인(Function Chain) 중 하나를 선택하고,
  기존의 가중치(Weighted), RRF, 감쇠(Decay), 모델(Model) 순위 지정기를 변환하십시오.
beta: Milvus 3.0.0+
---
<h1 id="Choose-Between-Function-Chain-and-Rerank-Functions" class="common-anchor-header">함수 체인과 재순위 지정 함수 중 선택하기<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Choose-Between-Function-Chain-and-Rerank-Functions" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus는 검색 결과를 재순위 지정하는 두 가지 방법을 제공합니다. 일반적인 단일 단계 순위 지정 패턴을 위한 독립형 <a href="/docs/ko/weighted-ranker.md">재순위 지정 함수</a> (<code translate="no">ranker</code>)와 사용자 정의 다단계 재순위 지정 파이프라인을 위한 <strong>함수 체인</strong> (<code translate="no">function_chains</code>)이 있습니다. 독립형 재순위 지정 함수는 계속해서 완벽하게 지원되므로, 순위 지정 요구 사항이 하나의 사전 정의된 순위 지정기로는 처리할 수 없을 때만 함수 체인으로 전환하십시오.</p>
<h2 id="Choose-the-right-approach-for-your-scenario" class="common-anchor-header">사용 환경에 적합한 접근 방식을 선택하세요<button data-href="#Choose-the-right-approach-for-your-scenario" class="anchor-icon" translate="no">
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
    </button></h2><p>사전 정의된 전략 중 하나가 최소한의 설정만으로 쿼리와 일치하는 경우 독립형 재순위 지정 함수를 사용하십시오. 여러 스코어링 단계를 조합해야 하거나, 하이브리드 검색 융합 후 비즈니스 신호를 추가해야 하거나, L0, L1, L2 단계 중 어디에서 재순위 지정이 실행될지 제어해야 하는 경우(단계 작동 방식에 대해서는 <a href="/docs/ko/function-chain-overview.md">‘함수 체인 개요’</a> 참조)에는 함수 체인을 선택하십시오:</p>
<table>
<thead>
<tr><th style="text-align:left">사용자의 시나리오</th><th style="text-align:left">권장 접근 방식</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">최소한의 구성으로 하나의 표준 전략(가중치, RRF, 감쇠 또는 모델 랭커)을 적용하는 경우</td><td style="text-align:left">독립형 재순위 지정 함수(<code translate="no">ranker</code>) 사용</td></tr>
<tr><td style="text-align:left">메타데이터 필터 표현식 또는 시드된 무작위 점수를 사용하여 후보를 상향 조정하거나 하향 조정</td><td style="text-align:left"><a href="/docs/ko/boost-ranker.md">부스트 랭커(Boost Ranker)를</a> 사용하십시오</td></tr>
<tr><td style="text-align:left">여러 신호(예: 최신도 감쇠, 인기, 점수 반올림 등)를 순차적으로 결합하십시오</td><td style="text-align:left"><strong>함수 체인</strong> 사용</td></tr>
<tr><td style="text-align:left">하이브리드 검색 융합 후 비즈니스 점수 산정 또는 외부 모델 재순위를 적용하십시오</td><td style="text-align:left"><strong>함수 체인</strong> 사용</td></tr>
<tr><td style="text-align:left">QueryNode(L0/L1) 단계에서 후보에 대한 재점수 산정 또는 후보 수를 조기에 조정하거나, XGBoost를 사용하여 표 형식 특징에 점수를 매기세요</td><td style="text-align:left"><strong>함수 체인</strong> 사용</td></tr>
</tbody>
</table>
<h2 id="What-changes-when-you-switch" class="common-anchor-header">전환 시 변경 사항<button data-href="#What-changes-when-you-switch" class="anchor-icon" translate="no">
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
    </button></h2><p>이미 독립형 재순위 지정 함수를 사용하고 있다가 이를 함수 체인으로 재작성하기로 결정한 경우, 다음 네 가지 계약상의 차이점을 고려해야 합니다:</p>
<ul>
<li><strong> <code translate="no">ranker</code> 를 <code translate="no">function_chains</code> 로 대체하십시오</strong>: 동일한 일반 검색 또는 최상위 하이브리드 검색 요청에서 <code translate="no">ranker</code> 와 <code translate="no">function_chains</code> 를 동시에 전달할 수 없습니다.</li>
<li><strong>L2에 명시적인 ` <code translate="no">sort</code> ` 추가</strong>: 독립형 랭커는 재순위화된 점수에 따라 후보를 자동으로 재정렬합니다. ` <code translate="no">L2_RERANK</code> ` 함수 체인에서는 ` <code translate="no">map(&quot;$score&quot;, ...)</code> `가 후보의 순서를 재정렬하지 않고 점수만 업데이트하므로, 재작성된 점수가 결과 순서를 결정하도록 ` <code translate="no">.sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> `를 추가해야 합니다.</li>
<li><strong> <code translate="no">fn.decay</code> 를 <code translate="no">$score</code> 와 명시적으로 결합하세요</strong>: 독립형 <a href="/docs/ko/decay-ranker-overview.md">Decay Ranker는</a> 감쇠 계수를 계산하여 벡터 유사도와 자동으로 결합합니다. Function Chain에서 <code translate="no">fn.decay(...)</code> 는 순수한 <code translate="no">[0, 1]</code> 감쇠 계수를 출력하며, 사용자는 <code translate="no">fn.num_combine(...)</code> 를 통해 이를 <code translate="no">col(&quot;$score&quot;)</code> 와 명시적으로 결합해야 합니다.</li>
<li><strong> <code translate="no">fn.num_combine</code> 를 호출하기 전에 신호의 방향과 스케일을 확인하십시오</strong>: 독립형 Decay Ranker는 결합하기 전에 <code translate="no">L2</code> 및 <code translate="no">JACCARD</code> 거리를 <code translate="no">[0, 1]</code> 의 ‘높을수록 좋은’ 점수로 자동으로 변환합니다. <code translate="no">fn.num_combine(...)</code> 는 제공된 원시 입력 값을 그대로 결합하므로, 점수를 결합하기 전에 신호의 극성과 스케일을 확인하십시오( <a href="/docs/ko/metric.md">‘메트릭 유형’</a> 참조).</li>
</ul>
<h2 id="Convert-an-existing-rerank-function" class="common-anchor-header">기존 재순위 지정 함수 변환<button data-href="#Convert-an-existing-rerank-function" class="anchor-icon" translate="no">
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
    </button></h2><p>아래의 ‘변경 전/후’ 쌍은 각 독립형 재순위 지정 함수(Rerank Function)를 동등한 가중 순위 지정자( <code translate="no">FunctionChain</code>)로 재작성하는 방법을 보여줍니다. 연산자 및 표현식에 대한 자세한 내용은 <a href="/docs/ko/function-chain-reference.md">함수 체인 참조를</a> 참조하십시오.</p>
<h3 id="Weighted-Ranker-to-mergeweighted" class="common-anchor-header">가중 순위 지정기(Weighted Ranker)를 <code translate="no">merge(&quot;weighted&quot;)</code><button data-href="#Weighted-Ranker-to-mergeweighted" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ko/multi-vector-search.md">하이브리드 검색</a> (Milvus v3.0.3 이상)에 적용됩니다.</p>
<p><strong>변경 전(독립형 <a href="/docs/ko/weighted-ranker.md">가중 순위 지정기</a>):</strong></p>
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
<p><strong>변경 후 (함수 체인):</strong></p>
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
<h3 id="RRF-Ranker-to-mergerrf" class="common-anchor-header">RRF 랭커 → <code translate="no">merge(&quot;rrf&quot;)</code><button data-href="#RRF-Ranker-to-mergerrf" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ko/multi-vector-search.md">하이브리드 검색</a> (Milvus v3.0.3 이상)에 적용됩니다. 함수 체인 <code translate="no">merge(&quot;rrf&quot;, ...)</code> 은 또한 <code translate="no">[0, 1]</code> 에서 서브 검색별 <code translate="no">weights</code> 을 선택적으로 지원합니다.</p>
<p><strong>이전 (독립형 <a href="/docs/ko/rrf-ranker.md">RRF 랭커</a>):</strong></p>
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
<p><strong>변경 후 (함수 체인):</strong></p>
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
<h3 id="Decay-Ranker-to-fndecay-and-fnnumcombine" class="common-anchor-header">Decay Ranker를 <code translate="no">fn.decay</code> 로 변경하고 <code translate="no">fn.num_combine</code><button data-href="#Decay-Ranker-to-fndecay-and-fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p>일반 검색에 적용됩니다.</p>
<p><strong>이전 (독립형 <a href="/docs/ko/decay-ranker-overview.md">Decay Ranker</a>):</strong></p>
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
<p><strong>변경 후 (함수 체인):</strong></p>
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
<p>변환 과정에서 다음 두 가지 세부 사항을 일치시켜야 합니다:</p>
<ul>
<li><strong>시간 단위</strong>: <code translate="no">origin</code>, <code translate="no">scale</code> 및 <code translate="no">offset</code> 를 필드의 저장 단위와 일치시켜야 합니다(정수 에포크 초의 경우 초, <code translate="no">TIMESTAMPTZ</code> 필드의 경우 에포크 마이크로초).</li>
<li><strong>결합 모드</strong>: 독립형 Decay Ranker는 기본적으로 유사도와 감쇠를 곱합니다( <code translate="no">COSINE</code> 또는 <code translate="no">IP</code> 과 같이 수치가 높을수록 좋은 지표의 경우<code translate="no">mode=&quot;multiply&quot;</code> 참조). Function Chain을 사용하면 <code translate="no">mode=&quot;weighted&quot;</code> 로 전환하거나, 동일한 <code translate="no">fn.num_combine(...)</code> 호출 내에서 <code translate="no">popularity</code> 와 같은 추가 신호를 추가할 수도 있습니다.</li>
</ul>
<h3 id="Model-Ranker-to-fnrerankmodel" class="common-anchor-header">Ranker 모델을 <code translate="no">fn.rerank_model</code><button data-href="#Model-Ranker-to-fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">L2_RERANK</code> 에 적용됩니다.</p>
<p><strong>이전(독립형 <a href="/docs/ko/model-ranker-overview.md">모델 랭커</a>):</strong></p>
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
<p><strong>이후 (함수 체인):</strong></p>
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
<h2 id="Verify-ranking-parity" class="common-anchor-header">순위 일치성 확인<button data-href="#Verify-ranking-parity" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">ranker</code> 에서 <code translate="no">function_chains</code> 로 프로덕션 트래픽을 전환하기 전에, 대표적인 쿼리 세트를 사용하여 결과의 일치 여부를 확인하십시오:</p>
<ol>
<li>동일한 데이터와 <code translate="no">limit</code> 환경에서 <code translate="no">ranker</code> 및 재작성된 <code translate="no">function_chains</code> 을 사용하여 동일한 쿼리를 실행하십시오.</li>
<li>후보 순서가 예상과 일치하는지 확인하십시오. 순서는 변하지 않았으나 점수가 변경된 경우, L2 체인이 명시적인 <code translate="no">sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> 로 끝나는지 확인하십시오.</li>
<li>Decay Ranker에서 변환된 <code translate="no">L2</code> 또는 <code translate="no">JACCARD</code> 컬렉션의 경우, <code translate="no">$score</code> 를 <code translate="no">fn.decay(...)</code> 와 결합하기 전에 점수의 극성과 척도를 확인하십시오.</li>
<li><code translate="no">output_fields</code> 가 체인 내부 입력값이나 중간 변수에 의존하지 않고 예상되는 컬렉션 필드를 반환하는지 확인하십시오.</li>
</ol>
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
<li><a href="/docs/ko/rerank-hybrid-search-with-function-chain.md">'함수 체인을 사용한</a> 하이브리드 검색 재순위 지정( <a href="/docs/ko/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search with Function Chain</a>)'에서 융합된 하이브리드 검색과 다중 신호 재순위 지정을 결합하십시오.</li>
<li><a href="/docs/ko/rerank-with-xgboost.md">'XGBoost를 사용한 재순위</a> 지정'에서 QueryNode 표 형식 점수 산정을 추가합니다.</li>
<li><a href="/docs/ko/function-chain-reference.md">'함수 체인</a> 참조'에서 모든 연산자, 표현식 및 제한 <a href="/docs/ko/function-chain-reference.md">사항을</a> 검토하십시오.</li>
</ul>
