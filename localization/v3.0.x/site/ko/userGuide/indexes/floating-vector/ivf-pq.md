---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  IVF_PQ 지수는 고차원 공간에서 근사 최인접 이웃 검색을 위한 양자화 기반 색인 생성 알고리즘입니다. 일부 그래프 기반 방법만큼 빠르지는
  않지만, IVF_PQ는 대개 메모리 사용량이 훨씬 적기 때문에 대규모 데이터셋에 실용적인 선택지입니다.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_PQ</strong> 인덱스는 고차원 공간에서 근사 최인접 이웃 검색을 위한 <strong>양자화 기반</strong> 인덱싱 알고리즘입니다. 일부 그래프 기반 방법만큼 빠르지는 않지만, <strong>IVF_PQ는</strong> 필요한 메모리 용량이 현저히 적기 때문에 대규모 데이터셋에 실용적인 선택지입니다.</p>
<h2 id="Overview" class="common-anchor-header">개요<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>IVF_PQ는</strong> <strong>‘곱 양자화(Product Quantization)를 적용한 역파일(Inverted</strong> <strong>File</strong> ) <strong>’을</strong> 의미하며, 효율적인 벡터 검색 및 검색을 위해 색인화와 압축을 결합한 하이브리드 접근 방식입니다. 이 알고리즘은 <strong>역파일(IVF)</strong> 과 <strong>곱 양자화(PQ)</strong>라는 두 가지 핵심 구성 요소를 활용합니다.</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF는 마치 책에 색인을 만드는 것과 같습니다. 모든 페이지(이 경우 모든 벡터)를 일일이 스캔하는 대신, 색인에서 특정 키워드(클러스터)를 조회하여 관련 페이지(벡터)를 빠르게 찾아냅니다. 이 시나리오에서 벡터는 클러스터로 그룹화되며, 알고리즘은 쿼리 벡터와 가까운 몇 개의 클러스터 내에서 검색을 수행합니다.</p>
<p>작동 원리는 다음과 같습니다:</p>
<ol>
<li><p><strong>클러스터링:</strong> k-means와 같은 클러스터링 알고리즘을 사용하여 벡터 데이터셋을 지정된 수의 클러스터로 나눕니다. 각 클러스터에는 중심점(클러스터를 대표하는 벡터)이 있습니다.</p></li>
<li><p><strong>할당:</strong> 각 벡터는 자신과 가장 가까운 중심점을 가진 클러스터에 할당됩니다.</p></li>
<li><p><strong>역색인:</strong> 각 클러스터의 중심점을 해당 클러스터에 할당된 벡터 목록에 매핑하는 색인이 생성됩니다.</p></li>
<li><p><strong>검색:</strong> 가장 가까운 이웃을 검색할 때, 검색 알고리즘은 쿼리 벡터를 클러스터 중심점과 비교하여 가장 유력한 클러스터를 선택합니다. 그런 다음 검색 범위는 선택된 클러스터 내의 벡터들로 좁혀집니다.</p></li>
</ol>
<p>기술적 세부 사항에 대해 더 자세히 알아보려면 <a href="/docs/ko/ivf-flat.md">IVF_FLAT</a>을 참조하십시오.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>제품 양자화(PQ)</strong> 는 고차원 벡터를 위한 압축 방법으로, 저장 공간 요구 사항을 대폭 줄이면서 빠른 유사도 검색 작업을 가능하게 합니다.</p>
<p>PQ 프로세스는 다음과 같은 주요 단계를 거칩니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>차원 분해</strong>: 알고리즘은 먼저 각 고차원 벡터를 <code translate="no">m</code> 개의 동일한 크기의 부분 벡터로 분해하는 것으로 시작합니다. 이 분해를 통해 원래의 D차원 공간은 <code translate="no">m</code> 개의 서로 교집합이 없는 부분 공간으로 변환되며, 각 부분 공간은 <em>D/m</em> 차원을 포함합니다. 매개변수 <code translate="no">m</code> 는 분해의 세분화 정도를 제어하며 압축률에 직접적인 영향을 미칩니다.</p></li>
<li><p><strong>부분공간 코드북 생성</strong>: 각 부분공간 내에서 알고리즘은 <a href="https://en.wikipedia.org/wiki/K-means_clustering">k-means 클러스터링을</a> 적용하여 대표 벡터(중심점) 집합을 학습합니다. 이러한 중심점들은 종합적으로 해당 부분공간의 코드북을 형성합니다. 각 코드북의 중심점 수는 매개변수 ` <code translate="no">nbits</code>`에 의해 결정되며, 각 코드북은 `<sup>2nbits</sup> `개의 중심점을 포함합니다. 예를 들어, ` <code translate="no">nbits = 8</code>`일 경우 각 코드북은 256개의 중심점을 포함하게 됩니다. 각 중심점에는 ` <code translate="no">nbits</code> `비트의 고유 인덱스가 할당됩니다.</p></li>
<li><p><strong>벡터</strong> <strong>양자화</strong>: 원본 벡터의 각 부분 벡터에 대해, PQ는 특정 메트릭 유형을 사용하여 해당 부분 공간 내에서 가장 가까운 중심점을 식별합니다. 이 과정은 각 부분 벡터를 코드북 내의 가장 가까운 대표 벡터에 효과적으로 매핑합니다. 전체 부분 벡터 좌표를 저장하는 대신, 일치하는 중심점의 인덱스만 유지됩니다.</p></li>
<li><p><strong>압축된 표현</strong>: 최종 압축된 표현은 각 부분공간에서 하나씩 총 <code translate="no">m</code> 개의 인덱스로 구성되며, <strong>이를</strong> 통칭하여 <strong>PQ 코드라고</strong> 합니다. 이 인코딩 방식은 저장 공간 요구량을 <em>D × 32비트</em> (32비트 부동소수점 수를 가정할 경우)에서 <em>m</em> × <em>n비트로</em> 줄여주어, 벡터 거리를 근사할 수 있는 능력을 유지하면서 상당한 압축 효과를 달성합니다.</p></li>
</ol>
<p>매개변수 조정 및 최적화에 대한 자세한 내용은 <a href="/docs/ko/ivf-pq.md#Index-params">‘Index params’를</a> 참조하십시오.</p>
<div class="alert note">
<p>32비트 부동소수점 수를 사용하는 <em>D = 128차원의</em> 벡터를 고려해 봅시다. PQ 매개변수 <em>m = 64</em> (부분 벡터) 및 <em>nbits = 8</em> (따라서 <em>k =</em><sup>2⁸</sup> <em>= 256</em>, 부분공간당 256개의 중심점)을 사용할 때, 저장 공간 요구량을 다음과 같이 비교할 수 있습니다:</p>
<ul>
<li><p>원본 벡터: 128차원 × 32비트 = 4,096비트</p></li>
<li><p>PQ 압축 벡터: 64개 부분 벡터 × 8비트 = 512비트</p></li>
</ul>
<p>이는 저장 공간 요구량이 8분의 1로 줄어든 것을 의미합니다.</p>
</div>
<p><strong>PQ를 이용한 거리 계산</strong></p>
<p>쿼리 벡터를 사용하여 유사도 검색을 수행할 때, PQ는 다음 단계를 통해 효율적인 거리 계산을 가능하게 합니다:</p>
<ol>
<li><p><strong>쿼리 전처리</strong></p>
<ul>
<li><p>쿼리 벡터는 원래 PQ 분해 구조와 일치하도록 <code translate="no">m</code> 개의 부분 벡터로 분해됩니다.</p></li>
<li><p>각 쿼리 부분 벡터와 이에 대응하는 코드북(<sup>2n비트의</sup> 중심점을 포함)에 대해, 모든 중심점까지의 거리를 계산하여 저장합니다.</p></li>
<li><p>이를 통해 <code translate="no">m</code> 개의 조회 테이블이 생성되며, 각 테이블에는<sup>2nbits의</sup> 거리 값이 포함됩니다.</p></li>
</ul></li>
<li><p><strong>거리 근사</strong></p>
<p>PQ 코드로 표현된 모든 데이터베이스 벡터에 대해, 쿼리 벡터와의 근사 거리는 다음과 같이 계산됩니다.</p>
<ul>
<li><p><code translate="no">m</code> 개의 부분 벡터 각각에 대해, 저장된 중심점 인덱스를 사용하여 해당 조회 테이블에서 미리 계산된 거리를 검색합니다.</p></li>
<li><p>이 <code translate="no">m</code> 거리들을 합산하여 특정 거리 측정 기준(예: 유클리드 거리)에 기반한 근사 거리를 구합니다.</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>IVF_PQ</strong> 인덱스는 <strong>IVF와 PQ의</strong> 장점을 결합하여 검색 속도를 높입니다. 이 과정은 두 단계로 진행됩니다:</p>
<ol>
<li><p><strong>IVF를 이용한 대략적인 필터링</strong>: IVF는 벡터 공간을 클러스터로 분할하여 검색 범위를 축소합니다. 이 알고리즘은 전체 데이터셋을 평가하는 대신, 쿼리 벡터에 가장 가까운 클러스터에만 집중합니다.</p></li>
<li><p><strong>PQ를 이용한 정밀 비교</strong>: 선택된 클러스터 내에서 PQ는 압축 및 양자화된 벡터 표현을 사용하여 근사 거리를 신속하게 계산합니다.</p></li>
</ol>
<p><strong>IVF_PQ</strong> 인덱스의 성능은 IVF 및 PQ 알고리즘을 모두 제어하는 매개변수의 영향을 크게 받습니다. 주어진 데이터셋과 애플리케이션에 대해 최적의 결과를 얻으려면 이러한 매개변수를 적절히 조정하는 것이 매우 중요합니다. 이러한 매개변수와 조정 방법에 대한 자세한 정보는 <a href="/docs/ko/ivf-pq.md#Index-params">‘인덱스 매개변수’에서</a> 확인할 수 있습니다.</p>
<h2 id="Build-index" class="common-anchor-header">인덱스 생성<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus의 벡터 필드에 <code translate="no">IVF_PQ</code> 인덱스를 생성하려면, ` <code translate="no">add_index()</code> ` 메서드를 사용하여 ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` 및 인덱스에 대한 추가 매개변수를 지정하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서:</p>
<ul>
<li><p><code translate="no">index_type</code>: 생성할 인덱스의 유형입니다. 이 예제에서는 값을 <code translate="no">IVF_PQ</code> 로 설정합니다.</p></li>
<li><p><code translate="no">metric_type</code>: 벡터 간의 거리를 계산하는 데 사용되는 방법입니다. 지원되는 값으로는 <code translate="no">COSINE</code>, <code translate="no">L2</code> 및 <code translate="no">IP</code> 이 있습니다. 자세한 내용은 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하십시오.</p></li>
<li><p><code translate="no">params</code>: 인덱스 생성을 위한 추가 구성 옵션입니다.</p>
<ul>
<li><code translate="no">m</code>: 벡터를 분할할 하위 벡터의 수입니다.</li>
</ul>
<p><code translate="no">IVF_PQ</code> 인덱스에 사용할 수 있는 인덱스 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-pq.md#Index-building-params">‘인덱스 생성 매개변수’를</a> 참조하십시오.</p></li>
</ul>
<p>인덱스 매개변수 구성이 완료되면, ` <code translate="no">create_index()</code> ` 메서드를 직접 사용하거나 ` <code translate="no">create_collection</code> ` 메서드에 인덱스 매개변수를 전달하여 인덱스를 생성할 수 있습니다. 자세한 내용은 <a href="/docs/ko/create-collection.md">‘컬렉션 생성’을</a> 참조하십시오.</p>
<h2 id="Search-on-index" class="common-anchor-header">인덱스 검색<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>인덱스가 생성되고 엔티티가 삽입되면, 인덱스를 사용하여 유사도 검색을 수행할 수 있습니다.</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서는:</p>
<ul>
<li><p><code translate="no">params</code>: 인덱스 검색을 위한 추가 구성 옵션.</p>
<ul>
<li><code translate="no">nprobe</code>: 검색할 클러스터 수.</li>
</ul>
<p><code translate="no">IVF_PQ</code> 인덱스에서 사용할 수 있는 검색 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-pq.md#Index-specific-search-params">‘인덱스별 검색 매개변수’를</a> 참조하십시오.</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">인덱스 매개변수<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>이 섹션에서는 인덱스를 구축하고 인덱스에서 검색을 수행하는 데 사용되는 매개변수에 대한 개요를 제공합니다.</p>
<h3 id="Index-building-params" class="common-anchor-header">인덱스 생성 매개변수<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-pq.md#Build-index">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개 변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th></th>
     <th><p>매개 변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>튜닝 권장 사항</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>인덱스 생성 시 k-means 알고리즘을 사용하여 생성할 클러스터의 수입니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, 65536]</p><p><strong>기본값</strong>: <code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> 값을 크게 설정하면 더 세분화된 클러스터를 생성하여 리콜을 향상시키지만, 인덱스 생성 시간이 증가합니다. 데이터셋 크기와 사용 가능한 리소스를 고려하여 최적화하십시오. 대부분의 경우 [32, 4096] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>양자화 과정에서 각 고차원 벡터를 분할할 하위 벡터의 수(양자화에 사용됨)입니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, 65536]</p><p><strong>기본값</strong>: 없음</p></td>
     <td><p><code translate="no">m</code> 값이 높을수록 정확도는 향상될 수 있지만, 계산 복잡도와 메모리 사용량도 증가합니다. 올바른 분해를 보장하려면 <code translate="no">m</code> 가 벡터 차원(<em>D</em>)의 약수여야 합니다. 일반적으로 권장되는 값은 <em>m = D/2입니다</em>.</p><p>대부분의 경우, [D/8, D] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>압축된 형태에서 각 부분 벡터의 중심점 인덱스를 표현하는 데 사용되는 비트 수입니다. 이는 각 코드북의 크기를 직접 결정합니다. 각 코드북에는<sup>2n비트의</sup> 중심점이 포함됩니다. 예를 들어, ` <code translate="no">nbits</code> `가 8로 설정된 경우, 각 부분 벡터는 8비트 중심점 인덱스로 표현됩니다. 이를 통해 해당 부분 벡터에 대한 코드북에는<sup>2⁸</sup> (256)개의 가능한 중심점이 포함될 수 있습니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, 24]</p><p><strong>기본값</strong>: <code translate="no">8</code></p></td>
     <td><p><code translate="no">nbits</code> 값이 높을수록 더 큰 코드북을 사용할 수 있어, 원본 벡터를 더 정확하게 표현할 가능성이 높아집니다. 그러나 이는 각 인덱스를 저장하는 데 더 많은 비트를 사용하게 되어 압축률이 낮아진다는 의미이기도 합니다. 대부분의 경우, [1, 16] 범위 내의 값을 설정하는 것을 권장합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>검색 중에 정밀화 단계가 적용될지 여부를 제어하는 부울 플래그입니다. 정밀화란 쿼리 벡터와 후보 벡터 간의 정확한 거리를 계산하여 초기 결과의 순위를 재조정하는 과정을 말합니다.</p></td>
     <td><p><strong>유형</strong>: 부울 <strong>범위</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>기본값</strong>: <code translate="no">false</code></p></td>
     <td><p>높은 정확도가 필수적이며 검색 시간이 약간 느려지는 것은 감수할 수 있는 경우 <code translate="no">true</code> 로 설정하십시오. 속도가 우선이며 정확도에서 약간의 타협이 허용되는 경우 <code translate="no">false</code> 를 사용하십시오.</p><p><code translate="no">refine</code> 가 <code translate="no">true</code> 로 설정된 경우, <code translate="no">refine_type</code> 도 함께 설정해야 합니다. 그렇지 않으면 정밀화 처리가 수행되지 않습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>정제 과정에서 사용되는 데이터의 정밀도를 결정합니다. 이 정밀도는 압축된 벡터의 정밀도( <code translate="no">m</code> 및 <code translate="no">nbits</code> 매개변수로 설정된 값)보다 높아야 합니다. <code translate="no">refine</code> 가 <code translate="no">true</code> 로 설정된 경우 필수입니다.</p></td>
     <td><p><strong>유형</strong>: 문자열 <strong>범위</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>기본값</strong>: 없음</p></td>
     <td><p>더 높은 메모리 비용을 감수하고 최대 정밀도를 얻으려면 <code translate="no">FP32</code> 또는 <code translate="no">FLAT</code> 을, 더 나은 압축률을 원한다면 <code translate="no">SQ6</code>/<code translate="no">SQ8</code> 을 사용하십시오. <code translate="no">BF16</code> 및 <code translate="no">FP16</code> 은 균형 잡힌 대안을 제공합니다.</p></td>
   </tr>
</table>
<p>기본적으로 IVF_PQ는 최적화된 k-means 구현체인 <strong>SuperKMeans</strong>(<code translate="no">use_super_kmeans</code> 의 기본값은 <code translate="no">true</code>)를 사용하여 <code translate="no">nlist</code> 파티션을 생성하는 k-means 클러스터링을 학습합니다. 벡터 차원이 32 미만일 경우, 인덱스 구축은 자동으로 표준 k-means 클러스터링으로 전환됩니다. SuperKMeans를 비활성화하려면 인덱스 생성 설정( <code translate="no">params</code>)에서 ` <code translate="no">use_super_kmeans</code> `을 ` <code translate="no">false</code> `으로 설정하십시오.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">인덱스별 검색 매개변수<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-pq.md#Search-on-index">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th></th>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>후보군을 검색할 클러스터의 수입니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, <em>nlist</em>]</p><p><strong>기본값</strong>: <code translate="no">8</code></p></td>
     <td><p>값을 높이면 더 많은 클러스터를 검색할 수 있어 검색 범위를 확장함으로써 리콜을 향상시키지만, 쿼리 지연 시간이 증가하는 단점이 있습니다. 속도와 정확도의 균형을 맞추려면 ` <code translate="no">nprobe</code> `를 ` <code translate="no">nlist</code> `에 비례하여 설정하십시오.</p><p>대부분의 경우 [1, nlist] 범위 내의 값을 설정하는 것을 권장합니다.</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>요청된 상위 K개 결과에 비해, 정제(재순위 지정) 단계에서 추가로 검토되는 후보의 수를 제어하는 확대 계수입니다. 이 설정은 인덱스를 생성할 때 ` <code translate="no">refine</code> `를 ` <code translate="no">true</code>`로 설정했을 때만 적용됩니다.</p></td>
     <td><p><strong>유형</strong>: 부동 소수점 <strong>범위</strong>: [1, <em>float_max</em>)</p><p><strong>기본값</strong>: <code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> 의 값을 높이면 재현율과 정확도를 향상시킬 수 있지만, 검색 시간과 리소스 사용량도 증가합니다. 값이 1인 경우, 정밀화 과정에서는 초기 상위 K개 결과만 고려합니다.</p></td>
   </tr>
</table>
