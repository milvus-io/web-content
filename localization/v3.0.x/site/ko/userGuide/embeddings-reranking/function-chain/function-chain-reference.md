---
id: function-chain-reference.md
title: 함수 체인 참조Compatible with Milvus 3.0.0+
summary: '함수 체인의 단계, 연산자, 내장 표현식, 하이브리드 검색 병합 규칙 및 호환성 제한에 대한 참조 정보.'
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">함수 체인 참조<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>함수 체인을 사용하여 검색 및 <a href="/docs/ko/multi-vector-search.md">하이브리드 검색</a> 후보의 융합, 점수 산정, 정렬 및 트리밍 방식을 사용자 정의할 수 있습니다. 이 참조 문서에서는 체인 구조, 연산자, 내장 표현식, 단계별 동작, 최소 버전 요구 사항 및 호환성 제한 사항을 설명합니다.</p>
<p>실행 가능한 전체 단계별 안내를 보려면 <a href="/docs/ko/get-started-with-function-chain.md">‘함수 체인 시작하기’를</a> 참조하십시오. 작업별 가이드는 <a href="/docs/ko/rerank-hybrid-search-with-function-chain.md">‘함수 체인을 사용한 하이브리드 검색 재순위</a> 지정’, <a href="/docs/ko/rerank-with-xgboost.md">‘XGBoost를 사용한 재순위</a> 지정’, <a href="/docs/ko/choose-between-function-chain-and-rerank-functions.md">‘함수 체인과 재순위 지정 함수 중 선택’을</a> 참조하십시오. QueryNodes 및 Proxy 전반의 실행 모델에 대해서는 <a href="/docs/ko/function-chain-overview.md">‘함수 체인 개요’를</a> 참조하십시오.</p>
<h2 id="Version-requirements" class="common-anchor-header">버전 요구 사항<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>기능별 최소 서버 버전:</p>
<table>
<thead>
<tr><th style="text-align:left">기능</th><th style="text-align:left">최소 서버 버전</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">일반 검색 <code translate="no">L0_RERANK</code> 및 <code translate="no">L2_RERANK</code>(다음 포함) <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">하이브리드 검색 <code translate="no">merge</code> 최상위 수준 <code translate="no">L2_RERANK</code> 및 하위 검색별 <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">표현식 입력으로 사용되는 동적 필드(<code translate="no">$meta[...]</code>) 경로</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">함수 체인의 구조<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>함수 체인은 실행 <strong>단계</strong>, 순차적으로 배열된 <strong>연산자</strong>, 그리고 <code translate="no">map</code> 연산자 내에서 평가되는 <strong>표현식이라는</strong> 세 가지 계층으로 구성됩니다.</p>
<p>아래의 구조적 발췌문에서는 표현식 인수를 생략했습니다( <a href="#operators">‘연산자’</a> 및 <a href="#built-in-expressions">‘내장 표현식’</a> 항목에서 확인할 수 있음):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>각 계층은 서로 다른 역할을 수행합니다:</p>
<table>
<thead>
<tr><th style="text-align:left">계층</th><th style="text-align:left">역할</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>단계</strong></td><td style="text-align:left">체인이 실행되는 위치를 선언합니다: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> 또는 <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>연산자</strong></td><td style="text-align:left">후보 집합에 적용되는 순차적 변환: <code translate="no">merge</code> (하이브리드 검색 L2 전용), <code translate="no">map</code>, <code translate="no">sort</code> 및 <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>표현식</strong></td><td style="text-align:left"><code translate="no">map</code> 내에서 평가되는 계산: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> 및 <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p><code translate="no">search()</code>, <code translate="no">hybrid_search()</code> 또는 <code translate="no">AnnSearchRequest</code> 의 ` <code translate="no">function_chains</code> ` 함수에 하나의 체인 또는 체인 목록(각 단계당 최대 하나)을 전달하십시오:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">연산자<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ko/multi-vector-search.md">하이브리드 검색을</a> 위해 최상위 <code translate="no">L2_RERANK</code> 체인에서 <strong>첫 번째이자 유일한</strong> 병합 연산자로 <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> 를 사용하십시오. <code translate="no">merge</code> 는 모든 <code translate="no">AnnSearchRequest</code> 하위 검색의 후보 집합을 병합하고, 후보 ID별로 중복 결과를 제거하며, 초기 병합된 <code translate="no">$score</code> 를 계산한 후, 하나의 통합된 후보 집합을 후속 <code translate="no">map</code>, <code translate="no">sort</code> 및 <code translate="no">limit</code> 연산자로 전달합니다.</p>
<p>아래의 구조적 발췌문은 <code translate="no">merge</code> 로 시작하는 최상위 하이브리드 L2 체인과, <code translate="no">AnnSearchRequest</code> 에서 선택적으로 수행되는 서브 검색별 <code translate="no">L0_RERANK</code> 체인을 보여줍니다:</p>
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
<p>지원되는 <code translate="no">merge</code> 전략 및 매개변수:</p>
<table>
<thead>
<tr><th style="text-align:left">전략</th><th style="text-align:left">허용되는 매개변수</th><th style="text-align:left">동작</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (기본값: <code translate="no">60</code>, <code translate="no">(0, 16384)</code> 내에서 유한), 선택적 <code translate="no">weights</code> (서브 검색당 <code translate="no">[0, 1]</code> 에 부동소수점 수 1개)</td><td style="text-align:left">하위 탐색 간 상호 순위 융합. <code translate="no">norm_score</code> 을 거부합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">필수: <code translate="no">weights</code> (하위 검색당 <code translate="no">[0, 1]</code> 에 실수형 값 1개), 선택 사항: <code translate="no">norm_score</code> (PyMilvus에서는 <code translate="no">True</code> 로 기본 설정되며, 생략 시 서버에서는 <code translate="no">false</code> 로 설정됨)</td><td style="text-align:left">부분 검색 점수의 가중 선형 조합. <code translate="no">k</code> 는 거부됩니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">선택 사항인 <code translate="no">norm_score</code> (PyMilvus에서는 기본값이 <code translate="no">True</code> 이며, 생략 시 서버에서는 <code translate="no">false</code> 로 설정됨)</td><td style="text-align:left">하위 검색 전반에 걸쳐 최대 점수를 유지합니다. ` <code translate="no">weights</code> ` 및 ` <code translate="no">k</code>`을 거부합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">선택 사항인 <code translate="no">norm_score</code> (PyMilvus에서는 기본값이 <code translate="no">True</code> 이며, 생략 시 서버에서는 <code translate="no">false</code> )</td><td style="text-align:left">하위 검색 결과의 점수를 합산합니다. <code translate="no">weights</code> 및 <code translate="no">k</code> 는 거부합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">선택 사항인 <code translate="no">norm_score</code> (PyMilvus에서는 기본값이 <code translate="no">True</code> 이며, 생략 시 서버에서는 <code translate="no">false</code> 로 설정됨)</td><td style="text-align:left">후보와 일치하는 하위 검색 결과들의 점수를 평균화합니다. <code translate="no">weights</code> 및 <code translate="no">k</code> 는 거부합니다.</td></tr>
</tbody>
</table>
<p><code translate="no">merge</code> 에 대한 제약 조건:</p>
<ul>
<li><code translate="no">hybrid_search()</code> 내 최상위 <code translate="no">L2_RERANK</code> 체인의 인덱스 <code translate="no">0</code> 에서만 유효합니다.</li>
<li>일반적인 ` <code translate="no">search()</code> ` 및 ` <code translate="no">AnnSearchRequest.function_chains</code>` 내부에서는 거부됩니다.</li>
<li><code translate="no">weights</code> 가 지정된 경우, 그 길이는 <code translate="no">AnnSearchRequest</code> 하위 검색의 개수와 일치해야 하며, 모든 가중치는 유한해야 하고 <code translate="no">[0, 1]</code> 범위 내에 있어야 합니다.</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> 는 모든 후보에 대해 식을 평가하고, 계산된 값을 <code translate="no">output</code> 에 기록합니다. <code translate="no">map</code> 는 후보의 순서나 개수를 변경하지 않으며, 저장된 엔티티를 수정하지도 않습니다.</p>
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
<p><code translate="no">output</code> 의 대상은 후속 단계에서 결과를 어떻게 사용할지 결정합니다:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">역할</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">사용자 정의 이름(예: <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">동일한 체인의 후속 연산자에서 <code translate="no">col(&quot;freshness&quot;)</code> 을 통해 읽을 수 있는 중간 변수를 저장합니다. <code translate="no">output_fields</code> 에서는 반환되지 않습니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">후속 계산, 정렬 및 응답 채점을 위해 후보의 현재 <code translate="no">$score</code> 시스템 필드를 대체합니다.</td></tr>
</tbody>
</table>
<p>시스템 필드 중 <code translate="no">$score</code> 만 쓰기 가능하며, <code translate="no">$id</code> 는 읽기 전용이며, <code translate="no">$</code> 접두사가 붙은 다른 시스템 이름에 대한 쓰기 시도는 거부됩니다.</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> 점수를 수정하거나 후보를 제거하지 않고 각 쿼리 벡터에 대해 후보를 독립적으로 재정렬합니다.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">매개변수</th><th style="text-align:left">목적</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">필드 이름 또는 기존 컬렉션 필드, 시스템 필드 또는 중간 변수에 대한 <code translate="no">col(...)</code> 참조 형식의 기본 정렬 키.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">기본 정렬 방향: <code translate="no">True</code> (기본값)은 더 큰 값을 먼저 배치하고, <code translate="no">False</code> 는 더 작은 값을 먼저 배치합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">1차 값이 동일한 경우 사용되는 선택적 2차 키(필드 이름 또는 <code translate="no">col(...)</code>). 항상 오름차순으로 정렬합니다.</td></tr>
</tbody>
</table>
<p>더 큰 값이 더 좋은지, 더 작은 값이 더 좋은지에 따라 <code translate="no">desc</code> 를 선택하십시오. 원본 벡터 검색 점수에 대해서는 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하거나, <code translate="no">map</code> 를 적용한 후 재작성된 점수의 극성을 일치시키십시오. <code translate="no">sort</code> 는 계산 표현식 대신 필드 참조를 허용합니다. 파생된 값은 먼저 앞선 <code translate="no">map</code> 에서 계산하십시오.</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> <code translate="no">offset</code> 후보를 건너뛴 후, 쿼리 벡터당 현재 순서에서 최대 개의 후보를 유지합니다. 후보를 정렬하거나 점수를 계산하지는 않습니다. <code translate="no">limit</code> </p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">매개변수</th><th style="text-align:left">목적</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left"><code translate="no">offset</code> 후 유지할 후보의 최대 개수입니다. 양의 정수여야 합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">결과를 유지하기 전에 건너뛸 상위 후보의 수입니다. 0 이상의 정수여야 합니다. 기본값은 <code translate="no">0</code> 입니다.</td></tr>
</tbody>
</table>
<p>상위 순위 후보자를 선택할 때 ` <code translate="no">sort</code> `을 ` <code translate="no">limit</code> `보다 먼저 적용합니다. ` <code translate="no">limit</code> `은 상한값입니다. 즉, ` <code translate="no">offset</code>` 후 남은 후보자 수가 이 값보다 적을 경우, Milvus는 사용 가능한 후보자만 유지하고 추가 엔티티를 검색하지 않습니다.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">내장 표현식<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">map(output, expr)</code> 에 표현식을 전달하고, <code translate="no">col(...)</code> 을 통해 컬렉션 입력 필드, 시스템 필드(<code translate="no">$id</code>, <code translate="no">$score</code>) 또는 이전 중간 변수를 참조할 수 있습니다.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSON 및 동적 필드 입력<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>표현식 입력은 필터 표현식과 동일한 식별자 구문을 사용하여 JSON 필드나 <a href="/docs/ko/enable-dynamic-field.md">동적 필드</a> 내부에 중첩된 값을 읽어오는 괄호로 묶인 경로일 수도 있습니다:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus는 입력 이름을 다음 순서대로 해석합니다. 정확한 스키마 필드 이름은 해당 필드로 해석되고, 접두사가 JSON 필드인 괄호로 묶인 참조는 해당 필드 내의 경로로 해석되며, <code translate="no">$meta[...]</code> 참조는 동적 필드 내의 경로로 해석됩니다. 그 외의 모든 것은 거부됩니다.</p>
<table>
<thead>
<tr><th style="text-align:left">입력 참조</th><th style="text-align:left">해결 방식</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — 스키마 필드와 일치하는 일반 이름</td><td style="text-align:left">컬렉션 필드.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — 접두사가 JSON 필드인 경우</td><td style="text-align:left">해당 JSON 필드 내의 경로.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">동적 필드 내부의 경로.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — 스키마 필드와 일치하지 않는 단순 이름</td><td style="text-align:left"><strong>거부됨.</strong> 동적 필드 입력에는 반드시 명시적인 <code translate="no">$meta[...]</code> 구문을 사용해야 합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> 또는 <code translate="no">col(&quot;$meta&quot;)</code> — 전체 JSON 루트</td><td style="text-align:left"><strong>거부됨.</strong> 대신 경로를 지정하십시오.</td></tr>
</tbody>
</table>
<p>추가 규칙:</p>
<ul>
<li>JSON 루트 및 JSON 경로는 <code translate="no">map</code> 출력으로 사용할 수 없습니다. 이름이 지정된 출력 및 <code translate="no">$score</code> 만 쓰기 가능합니다.</li>
<li>JSON-path 입력에는 명시적인 입력 데이터 유형이 필요합니다. 지원되는 힌트는 <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> 및 <code translate="no">VARCHAR</code> 이며, 힌트는 저장된 JSON 값의 유형과 일치해야 합니다(<code translate="no">JSON</code> 자체는 거부됨). 일반 필드 입력은 선택적 힌트를 사용할 수 있으며, 이 힌트는 필드의 데이터 유형과 호환되어야 합니다.</li>
</ul>
<p>데이터 유형 힌트는 각 <code translate="no">map</code> 연산자에 대해 해당 연산자의 ` <code translate="no">$input_data_types</code> ` 매개변수를 통해 제공됩니다. 이는 데이터 유형 열거형 값의 배열로, 입력 순서대로 각 표현식 입력에 하나씩 할당되며, 배열의 길이는 연산자의 입력 개수와 동일해야 합니다.</p>
<div class="alert note">
<p><strong>SDK 지원</strong>: Milvus v3.0.8과 함께 출시된 SDK(pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12) 기준, 현재 전용 타입 힌트 매개변수를 제공하는 SDK는 없습니다. pymilvus의 ` <code translate="no">map()</code> ` 및 ` <code translate="no">fn.*</code> ` 빌더는 ` <code translate="no">$input_data_types</code>`를 전달하지 않으므로, pymilvus 공개 API를 통해 JSON-path 및 dynamic-path 입력을 아직 사용할 수 없습니다. 해당 SDK에서 힌트 매개변수를 제공할 때까지는 대신 표현식에서 일반 스키마 필드를 참조하십시오.</p>
</div>
<p>내장 표현식 요약:</p>
<table>
<thead>
<tr><th style="text-align:left">표현식</th><th style="text-align:left">지원되는 단계</th><th style="text-align:left">입력 필드</th><th style="text-align:left">출력 유형</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">숫자 또는 <code translate="no">TIMESTAMPTZ</code> 필드 1개</td><td style="text-align:left"><code translate="no">FLOAT</code> in <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2개 이상의 숫자 필드</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left"><code translate="no">FLOAT</code> 필드 1개</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">L2만</td><td style="text-align:left"><code translate="no">VARCHAR</code> 필드 1개</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1개 이상의 숫자형 피처 필드</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> <code translate="no">[0, 1]</code> 에서 기준점으로부터의 거리를 감쇠 점수로 변환합니다. <code translate="no">FLOAT</code> </p>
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
<tr><th style="text-align:left">매개변수</th><th style="text-align:left">필수</th><th style="text-align:left">제약 조건 및 동작</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">예</td><td style="text-align:left"><code translate="no">col(...)</code> 숫자형 필드 또는 <code translate="no">TIMESTAMPTZ</code> 필드를 참조합니다(에포크 마이크로초 단위로 평가됨).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">예</td><td style="text-align:left">감쇠 곡선: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> 또는 <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">예</td><td style="text-align:left">감쇠 점수가 <code translate="no">1.0</code> 와 동일한 기준점입니다. <code translate="no">value</code> 와 동일한 단위를 사용해야 합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">예</td><td style="text-align:left"><code translate="no">origin</code> 에서 ( <code translate="no">offset</code> 을 넘어) 점수가 <code translate="no">decay</code> 에 도달하는 거리입니다. 반드시 <code translate="no">&gt; 0</code> 이어야 합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">아니요</td><td style="text-align:left"><code translate="no">origin</code> 주변의 감쇠가 0인 평탄 구간 거리. 반드시 <code translate="no">&gt;= 0</code> 이어야 합니다. 기본값은 <code translate="no">0</code> 입니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">아니요</td><td style="text-align:left"><code translate="no">origin ± (offset + scale)</code> 거리에서의 목표 점수. <code translate="no">0.001 &lt;= decay &lt;= 0.999</code> 조건을 충족해야 합니다. 기본값은 <code translate="no">0.5</code> 입니다.</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> 두 개 이상의 숫자형 입력값을 하나의 <code translate="no">FLOAT</code> 값으로 결합합니다. 후보에 대한 입력값 중 하나라도 NULL인 경우, 결합된 출력값은 NULL이 됩니다.</p>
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
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">계산</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">모든 입력 값을 더합니다(기본값).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">모든 입력 값을 곱합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">가장 작은 입력 값을 선택합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">가장 큰 입력 값을 선택합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">모든 입력 값의 산술 평균을 구합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">각 입력값에 ‘ <code translate="no">weights</code> ’에서 해당하는 가중치를 곱한 뒤, 그 곱의 합을 구합니다.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> <code translate="no">mode=&quot;weighted&quot;</code> (입력당 하나의 숫자 가중치가 일치하는 순서대로 지정됨) 모드에서는 필수이며, 다른 모든 모드에서는 거부됩니다. 가중치는 입력 범위를 정규화하지 않고 상대적 중요도를 나타냅니다. 거리 및 유사도 점수의 의미론에 대해서는 <a href="/docs/ko/metric.md">'메트릭 유형'을</a> 참조하십시오.</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> <code translate="no">FLOAT</code> (32비트 부동 소수점) 입력 필드를 소수 자릿수로 반올림하여 값을 출력합니다. 및 정수 입력은 허용되지 않습니다. NULL 값은 NULL로 유지됩니다. <code translate="no">decimal</code> <code translate="no">FLOAT</code> <code translate="no">DOUBLE</code> </p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> <code translate="no">0</code> 부터 까지의 정수여야 합니다. 반올림은 수치 점수 자체를 수정합니다. 반올림으로 인해 점수가 동점이 되는 경우, 를 후속 에 전달하십시오. <code translate="no">6</code> <code translate="no">tie_break_col</code> <code translate="no">sort</code></p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> <strong>L2에서만</strong> 실행되며, 외부 재순위 모델 서비스를 호출하여 단일 <code translate="no">VARCHAR</code> 텍스트 필드를 쿼리 문자열에 대해 평가하고, <code translate="no">FLOAT</code> 점수를 산출합니다. NULL 텍스트 값은 빈 문자열로 처리됩니다.</p>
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
<tr><th style="text-align:left">매개변수</th><th style="text-align:left">필수</th><th style="text-align:left">제약 조건 및 동작</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">예</td><td style="text-align:left"><code translate="no">col(...)</code> <code translate="no">VARCHAR</code> 텍스트 필드 하나를 참조합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">예</td><td style="text-align:left">비어 있지 않은 쿼리 문자열 목록. 목록의 길이는 검색 요청에 포함된 쿼리 벡터(<code translate="no">nq</code>)의 수와 일치해야 합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> 및 공급자 옵션</td><td style="text-align:left">예</td><td style="text-align:left">구성된 제공자(<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> 또는 <code translate="no">huggingface</code>)로 전달되는 외부 재순위 지정 제공자 매개변수입니다. 제공자 옵션 및 자격 증명에 대해서는 <a href="/docs/ko/model-ranker-overview.md">모델 랭커 개요를</a> 참조하십시오.</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> QueryNode(<strong>L0</strong>)에서 등록된 UBJ XGBoost 모델을 평가하고, <code translate="no">FLOAT</code> 예측 점수를 출력합니다. 먼저 <a href="/docs/ko/manage-file-resources.md">‘파일 리소스 관리’를</a> 사용하여 UBJ 모델 파일을 등록하십시오.</p>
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
<tr><th style="text-align:left">매개변수</th><th style="text-align:left">필수</th><th style="text-align:left">제약 조건 및 동작</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">예</td><td style="text-align:left">훈련된 UBJ 모델의 특징 개수 및 순서와 일치하는 하나 이상의 위치 기반 <code translate="no">col(...)</code> 숫자형 특징 입력. 리터럴 인수는 지원되지 않습니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">예</td><td style="text-align:left">UBJ XGBoost 모델을 가리키는 등록된 파일 리소스의 비어 있지 않은 이름.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">아니요</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> ( <code translate="no">binary:logistic</code> 에 대해 시그모이드와 같은 지원되는 모델 목표 변환을 적용, 기본값) 또는 <code translate="no">&quot;raw&quot;</code> (원시 트리 마진을 반환).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> Proxy는 파일 리소스를 동기화하지 않으므로 L2에서는 사용할 수 없습니다.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">단계별 동작<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>선언된 스테이지는 허용되는 연산자 및 표현식, 체인이 인식하는 후보 범위, Milvus가 자동 후행 연산을 적용할지 여부를 제어합니다. L0, L1, L2 중 하나를 선택하는 데 대한 개념적 지침은 <a href="/docs/ko/function-chain-overview.md">함수 체인 개요를</a> 참조하십시오.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">스테이지 기능 매트릭스<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>세 단계 모두 <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code> 및 <code translate="no">fn.round_decimal(...)</code> 를 지원합니다. 이 매트릭스에는 연산자 및 단계별 표현식의 사용 가능 여부가 나열되어 있습니다:</p>
<table>
<thead>
<tr><th style="text-align:left">검색 유형</th><th style="text-align:left">스테이지</th><th style="text-align:left">지원되는 연산자</th><th style="text-align:left">단계별 표현식</th><th style="text-align:left">체인 후 정렬 및 페이지 나누기</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">일반 검색</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left"><code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC에 따른 자동 정렬.</td></tr>
<tr><td style="text-align:left">일반 검색</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">모든 L1 연산 후 <code translate="no">$score</code> 내림차순(DESC), <code translate="no">$id</code> 오름차순(ASC)으로 자동 정렬.</td></tr>
<tr><td style="text-align:left">일반 검색</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left"><code translate="no">sort</code> 또는 <code translate="no">limit</code> 에 의한 자동 정렬 없음.</td></tr>
<tr><td style="text-align:left">하이브리드 검색 ( <code translate="no">AnnSearchRequest</code> 기준)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">해당 하위 검색 내에서 ‘ <code translate="no">$score</code> DESC’ 순서로 자동 정렬되며, ‘ <code translate="no">$id</code> ASC’ 순서로 정렬됩니다.</td></tr>
<tr><td style="text-align:left">하이브리드 검색 ( <code translate="no">AnnSearchRequest</code> 기준)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">해당 하위 검색 내에서 <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC 순으로 자동 정렬됩니다.</td></tr>
<tr><td style="text-align:left">하이브리드 검색 (최상위 <code translate="no">hybrid_search</code>)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (먼저 지정해야 함), 그 다음 <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">사용자 연산 후 자동으로 <code translate="no">sort</code> 가 수행되지 않습니다. L2 <code translate="no">limit</code> 가 지정되지 않은 경우, 하이브리드 요청 <code translate="no">limit</code> 및 <code translate="no">offset</code> 가 적용됩니다.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">단계별 실행 세부 정보<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: 로컬 세그먼트 축소 전에 각 QueryNode 내부의 세그먼트별로 실행됩니다. Milvus는 L0 이후 각 세그먼트의 후보를 <code translate="no">$score</code> 내림차순(동점 시 <code translate="no">$id</code> 오름차순으로 결정)으로 자동 정렬하므로, <code translate="no">$score</code> 을 재작성하면 세그먼트 축소 후 살아남는 후보가 변경됩니다. <code translate="no">sort</code> 및 <code translate="no">limit</code> 은 L0 단계에서 거부됩니다.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: 로컬 세그먼트 축소 후, 후보를 상류로 반환하기 전에 각 QueryNode에서 실행됩니다. 사용자 정의 함수인 <code translate="no">sort</code> 및 <code translate="no">limit</code> 는 해당 QueryNode에서 로컬로 실행되며—L1의 <code translate="no">limit</code> 에 의해 제거된 후보는 상류 축소 단계나 L2에 도달할 수 없습니다—Milvus는 이후 <code translate="no">$score</code> (내림차순) 및 <code translate="no">$id</code> (오름차순)을 통해 살아남은 후보를 정규화한 뒤 상류로 반환합니다.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: 쿼리노드 간 축소(cross-QueryNode reduction) 후(하이브리드 검색의 경우 <code translate="no">merge</code> 이후) 프록시(Proxy)에서 실행됩니다. 일반 검색에서 Milvus는 암시적인 <code translate="no">sort</code> 또는 <code translate="no">limit</code> 를 추가하지 않습니다. <code translate="no">$score</code> 를 재작성한 후 명시적인 <code translate="no">sort</code> 를 추가하여, 재작성된 점수가 응답 순서를 결정하도록 합니다.</li>
</ul>
<p>중간 변수의 범위는 이를 생성한 체인에 엄격하게 제한됩니다. 이러한 변수는 단계 간(<code translate="no">L0 → L1 → L2</code>), 하이브리드 하위 검색 간, 또는 하위 검색에서 최상위 하이브리드 L2 체인으로 넘어가지 않습니다.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">호환성 및 제한 사항<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>함수 체인을 다른 검색 기능과 결합할 때는 다음 요청 수준 규칙을 확인하십시오:</p>
<table>
<thead>
<tr><th style="text-align:left">기능 또는 설정</th><th style="text-align:left">Function Chain과의 호환성</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">기존 <code translate="no">ranker</code> / <code translate="no">function_score</code> (일반 검색)</td><td style="text-align:left"><strong>호환되지 않습니다.</strong> 일반 검색은 <code translate="no">function_chains</code> 및 <code translate="no">ranker</code> (<code translate="no">function_score</code>)을 모두 통과하는 요청을 거부합니다.</td></tr>
<tr><td style="text-align:left">레거시 <code translate="no">ranker</code> / <code translate="no">function_score</code> (하이브리드 검색)</td><td style="text-align:left"><strong>최상위 수준에서는 상호 배타적입니다.</strong> 최상위 수준의 <code translate="no">function_chains</code> 는 레거시 <code translate="no">ranker</code> 또는 <code translate="no">function_score</code> 와 결합할 수 없습니다<strong>.</strong> 하위 검색별 L0/L1 체인은 레거시 최상위 수준의 <code translate="no">ranker</code> 또는 최상위 수준의 L2 <code translate="no">function_chains</code> 와 공존할 수 있지만, 최상위 수준의 <code translate="no">function_score</code> 와는 공존할 수 없습니다.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ko/with-iterators.md">검색 이터레이터</a></td><td style="text-align:left"><strong>호환되지 않습니다.</strong> 함수 체인(Function Chain)은 검색 이터레이터(<code translate="no">SearchIteratorV2</code>)와 함께 사용할 수 없습니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>호환되지 않습니다.</strong> 요청에서 <code translate="no">order_by</code> 와 <code translate="no">function_chains</code> 를 동시에 지정할 수 없습니다.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ko/search-aggregation.md">검색 집계</a></td><td style="text-align:left"><strong>L1과 호환되지 않습니다.</strong> <code translate="no">L1_RERANK</code> 체인은 <code translate="no">search_aggregation</code> 와 함께 사용할 수 없습니다.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ko/grouping-search.md">그룹화 검색</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>지원됨.</strong> 일반 검색에서 L1 및 L2 체인은 <code translate="no">group_by_field</code> 를 허용합니다. 하이브리드 검색에서는 각 하위 검색에서 요청 수준의 <code translate="no">group_by_field</code> 가 실행되며, 최상위 L2 체인이 <code translate="no">merge</code> 이후의 최종 정렬 및 형상화를 담당합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>독립적입니다.</strong> Milvus는 체인이 참조하는 컬렉션 필드를 응답에 추가하지 않고 자동으로 가져오며, <code translate="no">output_fields</code> 에 나열된 필드만 각 반환된 엔티티에 나타납니다. 입력 대 출력 투영 흐름에 대해서는 <a href="/docs/ko/function-chain-overview.md">‘함수 체인 개요’를</a> 참조하십시오.</td></tr>
<tr><td style="text-align:left">시스템 필드</td><td style="text-align:left"><code translate="no">$id</code> 는 읽기 전용이며, <code translate="no">$score</code> 는 읽기 및 쓰기가 가능합니다. <code translate="no">$</code> 접두사가 붙은 다른 시스템 이름을 작성하면 거부됩니다.</td></tr>
<tr><td style="text-align:left">단계 카디널리티</td><td style="text-align:left">요청 내 각 스테이지당 체인은 최대 하나만 허용되며, 중복된 스테이지와 빈 체인(연산자 0개)은 거부됩니다.</td></tr>
</tbody>
</table>
