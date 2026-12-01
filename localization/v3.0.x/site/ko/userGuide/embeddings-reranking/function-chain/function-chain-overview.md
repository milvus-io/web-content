---
id: function-chain-overview.md
title: 함수 체인 개요Compatible with Milvus 3.0.0+
summary: >-
  Function Chain이 검색 및 하이브리드 검색을 위해 L0, L1, L2 전반에 걸쳐 순서가 정해져 있고 단계를 고려한 재순위 지정
  파이프라인을 어떻게 정의하는지 알아보세요.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">함수 체인 개요<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>함수 체인은 Milvus 검색 및 <a href="/docs/ko/multi-vector-search.md">하이브리드 검색에서</a> 생성된 후보에 대해, 요청별로 정렬된 재순위 지정 파이프라인을 정의합니다. 각 연산은 동일한 체인 내에서 이전에 생성된 값을 활용할 수 있으므로, 다단계 융합, 점수 산정, 정렬 및 후보 트리밍 정책을 명시적으로 표현할 수 있습니다.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">함수 체인이 존재하는 이유<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>콘텐츠 검색 애플리케이션을 예로 들어 보겠습니다. 벡터 검색은 의미적 유사성에 따라 기사를 순위를 매기지만, 유사성만으로는 전체 순위 정책을 반영하기 어렵습니다. 이 애플리케이션은 최근 기사나 독자들이 선호하는 콘텐츠를 우선적으로 표시해야 할 수도 있습니다.</p>
<p>이러한 순위 결정 정책은 단일 계산으로 이루어지지 않습니다. 각 단계는 이전 단계에서 생성된 값에 의존하기 때문입니다. 함수 체인은 이러한 의존성을 순차적인 파이프라인으로 모델링합니다.</p>
<ol>
<li>각 기사의 게시 시간을 최신도 점수로 변환합니다.</li>
<li>벡터 유사도, 최신도, 정규화된 인기도를 하나의 순위 점수로 통합합니다.</li>
<li>결합된 점수에 따라 후보들을 정렬합니다.</li>
<li>상위 후보들을 선별합니다.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">함수 체인의 작동 방식<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>함수 체인은 순서대로 배열된 <strong>연산자</strong>시퀀스를 통해 검색 후보를 처리합니다. <strong>연산자란</strong>값 계산(<code translate="no">map</code>), 검색 결과 재정렬(<code translate="no">sort</code>), 결과 트리밍(<code translate="no">limit</code>) 또는 하이브리드 하위 검색 통합(<code translate="no">merge</code>)과 같이 후보 집합을 변환하는 개별 단계를 말합니다. 아래의 기사 검색 예시는 입력값부터 각 연산자를 거쳐 최종 검색 응답에 이르기까지 단일 체인을 따릅니다.</p>
<h3 id="Inputs" class="common-anchor-header">입력<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>어떤 연산자도 실행되기 전에, 벡터 검색은 쿼리 벡터를 저장된 ` <code translate="no">embedding</code> ` 필드와 비교하여 초기 후보 집합을 생성합니다. 다음 다이어그램은 컬렉션의 필드와 벡터 검색의 값이 체인에 어떻게 입력되는지를 보여줍니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>함수 체인에 입력되는 후보</span>
  
 </span></p>
<p>각 후보 항목은 다음 세 가지 범주의 값을 가지고 체인에 진입합니다:</p>
<ul>
<li><strong>시스템 필드</strong>: Milvus는 ` <code translate="no">$id</code> `(읽기 전용)에 기본 키를, ` <code translate="no">$score</code> `(읽기 및 쓰기 가능)에 초기 벡터 검색 결과를 제공합니다.</li>
<li><strong>컬렉션 입력 필드</strong>: Milvus는 체인의 표현식에서 참조되는 모든 컬렉션 필드(여기서는 <code translate="no">published_at</code> 및 <code translate="no">popularity</code>)를 자동으로 가져옵니다.</li>
<li><strong>파생 신호</strong>: <code translate="no">published_at</code> 는 비교 가능한 순위 신호가 아닌 절대 시간을 나타내는 <code translate="no">TIMESTAMPTZ</code> 값이므로, 체인은 이를 숫자 점수로 변환합니다. 반면, <code translate="no">popularity</code> 는 이미 <code translate="no">[0, 1]</code> 로 정규화된, 값이 높을수록 좋은 사전 계산된 점수를 저장하고 있으므로, 체인은 이를 직접 사용합니다.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">단계별 실행<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>각 연산자는 후보 집합을 변환하고, 업데이트된 후보들을 다음 연산자로 전달합니다. 다음 다이어그램은 네 개의 연산자를 거치는 동일한 다섯 개의 후보를 보여줍니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>map, sort, limit을 거치는 후보의 단계별 흐름</span>
  
 </span></p>
<p>이 체인은 후보 집합을 순서대로 처리합니다:</p>
<ol>
<li><strong> <code translate="no">freshness</code> 도출</strong>: 첫 번째 <code translate="no">map</code> 연산자는 <code translate="no">published_at</code> 에 대한 감쇠 표현식을 평가하고, 최신도 점수를 <code translate="no">freshness</code> 라는 중간 변수에 기록합니다. 중간 변수는 요청 실행 중에만 존재합니다.</li>
<li><strong> <code translate="no">$score</code> 재작성</strong>: 두 번째 <code translate="no">map</code> 연산자는 가중 조합(<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>)을 계산하고 그 결과를 <code translate="no">$score</code> 에 다시 저장합니다. <code translate="no">$score</code> 를 업데이트하면 후보의 순서나 개수는 변경되지 않은 채 후보 점수만 변경됩니다.</li>
<li><strong>후보 정렬</strong>: <code translate="no">sort</code> 연산자는 재작성된 <code translate="no">$score</code> 값을 기준으로 후보를 내림차순으로 재정렬하고, <code translate="no">$id</code> 값을 오름차순으로 사용하여 결정론적인 동점 처리 기준을 적용합니다.</li>
<li><strong>상위 후보 유지</strong>: ` <code translate="no">limit(3)</code> ` 연산자는 상위 세<strong>후보를</strong> 해당 순서대로 유지하고 나머지는 제거합니다.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>입력을 결합하기 전에 신호의 방향과 범위를 확인하십시오.</strong> 가중 결합은 원시 입력 값을 정규화하지 않고 가중치를 직접 적용합니다. <code translate="no">$score</code> 를 비즈니스 신호와 결합하기 전에, 모든 신호가 동일한 방향을 가리키고 비교 가능한 범위를 갖는지 확인하십시오. 예를 들어, 모든 데이터셋에서 <code translate="no">COSINE</code> 점수가 <code translate="no">[0, 1]</code> 내에 포함된다는 보장은 없습니다. 거리 및 유사도 점수의 의미론에 대해서는 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하십시오.</p>
</blockquote>
</div>
<p>검색 요청에 여러 쿼리 벡터가 포함된 경우, Milvus는 각 쿼리 벡터의 후보에 대해 체인을 독립적으로 적용합니다.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">검색 결과<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>함수 체인은 검색 응답에 표시되는 컬렉션 필드를 변경하지 않으며, 저장된 엔티티를 수정하지도 않습니다. 다음 다이어그램은 <code translate="no">output_fields=[&quot;title&quot;]</code> 의 기사 예시를 통해 이러한 분리를 설명합니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>함수 체인 입력과 검색 응답 출력 투영의 비교</span>
  
 </span></p>
<ul>
<li><strong>순위 지정 입력값은 내부적으로 가져옵니다</strong>. 체인 표현식이 참조하기 때문에 Milvus는 <code translate="no">published_at</code> 및 <code translate="no">popularity</code> 를 읽지만, 이를 응답에 추가하지는 않습니다.</li>
<li><strong>중간 변수는 내부적으로만 유지됩니다</strong>: <code translate="no">freshness</code> 과 같은 값은 체인 실행 중에만 존재하며, <code translate="no">output_fields</code> 에는 절대 나타나지 않습니다.</li>
<li><strong>응답 필드는 <code translate="no">output_fields</code> 에 의해 제어됩니다</strong>. 반환된 각 검색 결과에는 ID, 최종 점수, 그리고 <code translate="no">output_fields</code> 에서 요청된 컬렉션 필드(여기서는 <code translate="no">title</code>)만 포함됩니다. 애플리케이션에서 반환이 필요한 경우에만 <code translate="no">published_at</code> 또는 <code translate="no">popularity</code> 를 <code translate="no">output_fields</code> 에 포함시키십시오.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">단계 선택: L0, L1 및 L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>모든 <code translate="no">FunctionChain</code> 는 실행 단계(<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> 또는 <code translate="no">L2_RERANK</code>)를 선언합니다. Milvus에서 검색은 QueryNodes와 Proxy를 가로지르는 여러 단계에 걸쳐 실행됩니다. 각 QueryNode는 로드된 세그먼트를 검색하여 결과를 결합하고, Proxy는 응답을 반환하기 전에 참여하는 모든 QueryNode의 결과를 통합합니다.</p>
<p>이 다이어그램은 해당 흐름에서 세 단계가 어디에 위치하는지 보여줍니다. QueryNode × N은 참여하는 쿼리 노드들을 나타내며, 프록시는 별도의 구성 요소입니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>QueryNode 및 Proxy에 걸친 함수 체인 실행 단계</span>
  
 </span></p>
<p>순위 지정 정책에 필요한 후보 범위 및 기능에 부합하는 단계를 선택하십시오:</p>
<table>
<thead>
<tr><th style="text-align:left">단계</th><th style="text-align:left">실행 위치</th><th style="text-align:left">선택 시점</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">쿼리 노드(QueryNode)의 각 세그먼트별로, 세그먼트 결과가 결합되기 전</td><td style="text-align:left">후보에 대해 조기에 재점수를 부여하여 세그먼트 축소 과정을 통과하게 하거나, ` <code translate="no">fn.xgboost(...)</code>`와 같은 QueryNode 로컬 점수 산정 기능을 실행합니다.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">로컬 세그먼트 축소 후, 후보를 상류로 반환하기 전 각 쿼리 노드(QueryNode)별로</td><td style="text-align:left">각 쿼리 노드에서 후보를 로컬로 재정렬하거나 트리밍하여 업스트림으로 전송되는 양을 줄입니다.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">모든 QueryNode의 결과가 통합된 후 프록시(Proxy)에서 전역적으로</td><td style="text-align:left">최종 다중 신호 순위 지정, 외부 모델 재순위 지정(<code translate="no">fn.rerank_model(...)</code>), 또는 하이브리드 검색 하위 검색의 융합(<code translate="no">merge</code>)을 위한<strong>기본 선택 사항입니다</strong>.</td></tr>
</tbody>
</table>
<p>코드에서 단계를 할당할 때 다음 세 가지 실용적인 규칙을 염두에 두십시오:</p>
<ul>
<li><strong>필요한 단계만 구성하십시오</strong>: 대부분의 워크플로에는 단일 <code translate="no">L2_RERANK</code> 체인만 필요합니다. 요청에 여러 단계가 포함된 경우, Milvus는 요청 순서와 관계없이 항상 <strong>L0 → L1 → L2</strong> 순서로 실행합니다. 중간 변수는 단계 간에 전달되지 않으며, 후속 단계에서는 이전에 제거된 후보를 복구할 수 없습니다.</li>
<li><strong>L0와 L1은 자동으로 정렬되지만, L2는 그렇지 않습니다</strong>: L0 또는 L1 체인이 완료된 후, Milvus는 상류 감소를 위해 살아남은 후보들을 ‘ <code translate="no">$score</code> ’ 내림차순(동점 시 ‘ <code translate="no">$id</code> ’ 오름차순)으로 자동 정렬합니다. L2에서는 ‘ <code translate="no">$score</code> ’ 재작성 시 명시적인 ‘ <code translate="no">sort</code> ’을 추가하지 않는 한 결과의 순서가 재조정되지 않습니다.</li>
<li><strong>일반 검색과 하이브리드 검색의 차이</strong>: 일반 검색에서는 L0, L1, L2가 모두 단일 검색 요청에 연결됩니다. <a href="/docs/ko/multi-vector-search.md">하이브리드 검색에서는</a> 각 하위 검색이 융합 전에 선택적으로 자체 L0 또는 L1 체인을 실행할 수 있는 반면, 하나의 최상위 L2 체인은 <code translate="no">merge</code> 로 시작하여 하위 검색을 융합하고 최종 재순위를 적용합니다.</li>
</ul>
<p>Function Chain은 기존 재순위 지정기(<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/ko/with-iterators.md">검색 반복기</a> 또는 <code translate="no">order_by</code> 와 동일한 요청에서 결합할 수 없습니다. 정확한 연산자 허용 목록, 버전 요구 사항 및 호환성 제한 사항에 대해서는 <a href="/docs/ko/function-chain-reference.md">Function Chain 참조를</a> 참조하십시오.</p>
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
<li><a href="/docs/ko/get-started-with-function-chain.md">'Function Chain 시작하기'를</a> 따라 기사 순위 지정 예제를 처음부터 끝까지 구축하고 실행해 보세요.</li>
<li><a href="/docs/ko/rerank-hybrid-search-with-function-chain.md">함수 체인을 사용하여 Rerank Hybrid Search에서</a> 다중 벡터 쿼리를 융합하고 재순위를 매기세요.</li>
<li><a href="/docs/ko/rerank-with-xgboost.md">Rerank</a>에서 <a href="/docs/ko/rerank-with-xgboost.md">XGBoost를 사용하여</a> QueryNode의 표 형식 특징에 점수를 매깁니다.</li>
<li><a href="/docs/ko/choose-between-function-chain-and-rerank-functions.md">'Function Chain과 Rerank 함수 중 선택</a>'에서 다양한 접근 방식을 비교하고 기존 랭커를 변환해 보세요.</li>
<li><a href="/docs/ko/function-chain-reference.md">'Function Chain 참조'에서</a> 지원되는 모든 단계, 연산자(<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), 내장 표현식(<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), 최소 버전 및 호환성 규칙을 확인하십시오.</li>
</ul>
