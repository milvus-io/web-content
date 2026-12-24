---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  IVF_SQ8 인덱스는 대규모 유사도 검색 문제를 해결하기 위해 고안된 양자화 기반 인덱싱 알고리즘입니다. 이 인덱스 유형은 전수 검색
  방식에 비해 훨씬 적은 메모리 사용량으로 더 빠른 검색 속도를 제공합니다.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_SQ8</strong> 인덱스는 대규모 유사도 검색 문제를 해결하기 위해 설계된 <strong>양자화 기반</strong> 인덱싱 알고리즘입니다. 이 인덱스 유형은 전수 검색 방식에 비해 훨씬 적은 메모리 사용량으로 더 빠른 검색 속도를 제공합니다.</p>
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
    </button></h2><p>IVF_SQ8 인덱스는 다음 두 가지 핵심 구성 요소를 기반으로 합니다.</p>
<ul>
<li><p><strong>인버티드 파일(IVF)</strong>: 데이터를 클러스터로 구성하여, 검색 알고리즘이 가장 관련성이 높은 벡터 하위 집합에만 집중할 수 있도록 합니다.</p></li>
<li><p><strong>스칼라 양자화(SQ8)</strong>: 벡터를 더 간결한 형태로 압축하여, 빠른 유사도 계산을 위한 충분한 정밀도를 유지하면서도 메모리 사용량을 대폭 줄입니다.</p></li>
</ul>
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
    </button></h3><p>IVF는 마치 책에 색인을 만드는 것과 같습니다. 모든 페이지(이 경우 모든 벡터)를 일일이 훑어보는 대신, 색인에서 특정 키워드(클러스터)를 찾아 관련 페이지(벡터)를 빠르게 찾을 수 있습니다. 이 시나리오에서 벡터는 클러스터로 그룹화되며, 알고리즘은 쿼리 벡터와 가까운 몇 개의 클러스터 내에서 검색을 수행합니다.</p>
<p>작동 방식은 다음과 같습니다:</p>
<ol>
<li><p><strong>클러스터링:</strong> k-means와 같은 클러스터링 알고리즘을 사용하여 벡터 데이터셋을 지정된 수의 클러스터로 나눕니다. 각 클러스터에는 중심점(클러스터를 대표하는 벡터)이 있습니다.</p></li>
<li><p><strong>할당:</strong> 각 벡터는 자신과 가장 가까운 중심점을 가진 클러스터에 할당됩니다.</p></li>
<li><p><strong>역색인:</strong> 각 클러스터의 중심점을 해당 클러스터에 할당된 벡터 목록에 매핑하는 색인이 생성됩니다.</p></li>
<li><p><strong>검색:</strong> 가장 가까운 이웃을 검색할 때, 검색 알고리즘은 쿼리 벡터를 클러스터 중심점과 비교하여 가장 유력한 클러스터를 하나 또는 여러 개 선택합니다. 그런 다음 검색 범위는 선택된 클러스터 내의 벡터들로 좁혀집니다.</p></li>
</ol>
<p>기술적 세부 사항에 대해 더 자세히 알아보려면 <a href="/docs/ko/ivf-flat.md">IVF_FLAT</a>을 참조하십시오.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>스칼라 양자화(SQ)는 고차원 벡터의 값을 더 작고 간결한 표현으로 대체하여 벡터의 크기를 줄이는 데 사용되는 기술입니다. <strong>SQ8</strong> 변형은 벡터의 각 차원 값을 저장할 때 일반적인 32비트 부동 소수점 숫자 대신 8비트 정수를 사용합니다. 이를 통해 데이터 저장에 필요한 메모리 양이 크게 줄어듭니다.</p>
<p>Milvus는 기본적으로 8비트 변형을 적용합니다. 메모리가 매우 부족한 경우, 인덱스 구축 매개변수( <code translate="no">sq_type</code> )를 사용하여 정확도에서 약간의 손실을 감수하고 더 가벼운 <code translate="no">SQ6</code> 또는 <code translate="no">SQ4</code> 변형으로 전환할 수도 있습니다. 자세한 내용은 <a href="/docs/ko/ivf-sq8.md#Index-building-params">인덱스 구축 매개변수(Index building params</a>)를 참조하십시오.</p>
<p>SQ8의 작동 방식은 다음과 같습니다:</p>
<ol>
<li><p><strong>범위 식별:</strong> 먼저 벡터 내의 최소값과 최대값을 식별합니다. 이 범위는 양자화의 경계를 정의합니다.</p></li>
<li><p><strong>정규화:</strong> 다음 공식을 사용하여 벡터 값을 0과 1 사이의 범위로 정규화합니다:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>이를 통해 모든 값이 표준화된 범위 내에서 비례적으로 매핑되어 압축을 위한 준비가 완료됩니다.</p></li>
<li><p><strong>8비트 압축:</strong> 정규화된 값에 255(8비트 정수의 최대값)를 곱한 후, 그 결과를 가장 가까운 정수로 반올림합니다. 이를 통해 각 값을 8비트 표현으로 효과적으로 압축합니다.</p></li>
</ol>
<p>차원 값이 1.2이고, 최소값이 -1.7, 최대값이 2.3인 경우를 가정해 봅시다. 다음 그림은 SQ8을 적용하여 float32 값을 int8 정수로 변환하는 과정을 보여줍니다.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_SQ8 인덱스는 IVF와 SQ8을 결합하여 유사도 검색을 효율적으로 수행합니다.</p>
<ol>
<li><p><strong>IVF는 검색 범위를 좁힙니다</strong>: 데이터셋은 클러스터로 나뉘며, 쿼리가 발행되면 IVF는 먼저 쿼리를 클러스터 중심점과 비교하여 가장 관련성이 높은 클러스터를 선택합니다.</p></li>
<li><p><strong>SQ8은 거리 계산을 가속화합니다</strong>: 선택된 클러스터 내에서 SQ8은 벡터를 8비트 정수로 압축하여 메모리 사용량을 줄이고 거리 계산을 가속화합니다.</p></li>
</ol>
<p>IVF를 사용하여 검색 범위를 좁히고 SQ8을 사용하여 계산 속도를 높임으로써, IVF_SQ8은 빠른 검색 시간과 메모리 효율성을 모두 달성합니다.</p>
<h2 id="Build-index" class="common-anchor-header">인덱스 구축<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus에서 벡터 필드에 대해 <code translate="no">IVF_SQ8</code> 인덱스를 생성하려면, <code translate="no">add_index()</code> 메서드를 사용하여 <code translate="no">index_type</code>, <code translate="no">metric_type</code> 및 인덱스에 대한 추가 매개변수를 지정하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서:</p>
<ul>
<li><p><code translate="no">index_type</code>: 생성할 인덱스의 유형입니다. 이 예제에서는 값을 <code translate="no">IVF_SQ8</code> 로 설정합니다.</p></li>
<li><p><code translate="no">metric_type</code>: 벡터 간의 거리를 계산하는 데 사용되는 방법입니다. 지원되는 값으로는 <code translate="no">COSINE</code>, <code translate="no">L2</code> 및 <code translate="no">IP</code> 이 있습니다. 자세한 내용은 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하십시오.</p></li>
<li><p><code translate="no">params</code>: 인덱스 구축을 위한 추가 구성 옵션입니다.</p>
<ul>
<li><code translate="no">nlist</code>: 인덱스 구축 시 k-means 알고리즘을 사용하여 생성할 클러스터 수입니다.</li>
</ul>
<p><code translate="no">IVF_SQ8</code> 인덱스에 사용할 수 있는 인덱스 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-sq8.md#Index-building-params">‘인덱스 생성 매개변수’를</a> 참조하십시오.</p></li>
</ul>
<p>인덱스 매개변수가 구성되면, ` <code translate="no">create_index()</code> ` 메서드를 직접 사용하거나 ` <code translate="no">create_collection</code> ` 메서드에 인덱스 매개변수를 전달하여 인덱스를 생성할 수 있습니다. 자세한 내용은 <a href="/docs/ko/create-collection.md">‘컬렉션 생성’을</a> 참조하십시오.</p>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서는:</p>
<ul>
<li><p><code translate="no">params</code>: 인덱스 검색을 위한 추가 구성 옵션.</p>
<ul>
<li><code translate="no">nprobe</code>: 후보를 검색할 클러스터 수.</li>
</ul>
<p><code translate="no">IVF_SQ8</code> 인덱스에서 사용할 수 있는 검색 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-sq8.md#Index-specific-search-params">‘인덱스별 검색 매개변수’를</a> 참조하십시오.</p></li>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-sq8.md#Build-index">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개 변수가 나열되어 있습니다.</p>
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
     <td><p><strong>유형</strong>: 정수
 <strong>범위</strong>: [1, 65536]</p>
<p><strong>기본값</strong>: <code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> 값을 크게 설정하면 더 정교한 클러스터를 생성하여 리콜을 향상시키지만, 인덱스 생성 시간이 증가합니다. 데이터 세트 크기와 사용 가능한 리소스를 고려하여 최적화하십시오.
대부분의 경우, [32, 4096] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>벡터를 압축하는 데 사용되는 스칼라 양자화 방식입니다. <code translate="no">SQ8</code> 는 각 차원의 값을 8비트 정수로 저장하며, <code translate="no">SQ6</code> 및 <code translate="no">SQ4</code> 는 정확도를 약간 희생하는 대신 메모리 사용량을 줄이기 위해 각각 6비트 및 4비트 코드를 저장합니다.</p></td>
     <td><p><strong>유형</strong>: 문자열
 <strong>범위</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>기본값</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>기본값인 <code translate="no">SQ8</code> 는 메모리 사용량과 정확도 간의 균형을 제공합니다.
메모리 부하가 심하고 약간의 정확도 손실이 허용될 때만 <code translate="no">SQ6</code> 또는 <code translate="no">SQ4</code> 를 선택하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>검색 중에 정밀화 단계가 적용될지 여부를 제어하는 부울 플래그입니다. 정밀화란 쿼리 벡터와 후보 간의 정확한 거리를 계산하여 초기 결과의 순위를 재조정하는 과정을 말합니다.</p></td>
     <td><p><strong>유형</strong>: 부울
 <strong>범위</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>기본값</strong>: <code translate="no">false</code></p></td>
     <td><p>높은 정확도가 필수적이며 검색 시간이 약간 느려지는 것은 감수할 수 있는 경우 <code translate="no">true</code> 로 설정하십시오. 속도가 우선이며 정확도에서 약간의 타협이 허용되는 경우 <code translate="no">false</code> 를 사용하십시오.</p>
<p><code translate="no">refine</code> 가 <code translate="no">true</code> 로 설정된 경우, <code translate="no">refine_type</code> 도 반드시 설정해야 합니다. 그렇지 않으면 정밀화 처리가 수행되지 않습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>정제 과정에서 사용되는 데이터의 정밀도를 결정합니다. 이 정밀도는 압축된 벡터( <code translate="no">sq_type</code> 매개변수로 설정된 값)의 정밀도보다 높아야 합니다. <code translate="no">refine</code> 가 <code translate="no">true</code> 로 설정된 경우 필수입니다.</p></td>
     <td><p><strong>유형</strong>: 문자열
 <strong>범위</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>기본값</strong>: 없음</p></td>
     <td><p>더 높은 메모리 비용을 감수하고 최대 정밀도를 얻으려면 <code translate="no">FP32</code> 또는 <code translate="no">FLAT</code> 을, 더 나은 압축률을 원한다면 <code translate="no">SQ6</code>/<code translate="no">SQ8</code> 을 사용하십시오. <code translate="no">BF16</code> 및 <code translate="no">FP16</code> 은 균형 잡힌 대안을 제공합니다.</p></td>
   </tr>
</table>
<p>기본적으로 IVF_SQ8은 최적화된 k-means 구현체인 <strong>SuperKMeans</strong>(<code translate="no">use_super_kmeans</code> 의 기본값은 <code translate="no">true</code>)를 사용하여 <code translate="no">nlist</code> 파티션을 생성하는 k-means 클러스터링을 훈련합니다. 벡터 차원이 32 미만일 경우, 인덱스 구축은 자동으로 표준 k-means 클러스터링으로 전환됩니다. SuperKMeans를 비활성화하려면 인덱스 생성 설정( <code translate="no">params</code>)에서 ` <code translate="no">use_super_kmeans</code> `을 ` <code translate="no">false</code> `으로 설정하십시오.</p>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-sq8.md#Search-on-index">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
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
     <td><p>후보군을 검색할 클러스터 수.</p></td>
     <td><p><strong>유형</strong>: 정수
 <strong>범위</strong>: [1, <em>nlist</em>]</p>
<p><strong>기본값</strong>: <code translate="no">8</code></p></td>
     <td><p>값이 높을수록 더 많은 클러스터를 검색할 수 있어 검색 범위를 확장함으로써 리콜률을 향상시키지만, 쿼리 지연 시간이 증가하는 단점이 있습니다.
속도와 정확도의 균형을 맞추려면 <code translate="no">nprobe</code> 를 <code translate="no">nlist</code> 에 비례하여 설정하십시오.</p>
<p>대부분의 경우, [1, nlist] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>요청된 상위 K개 결과에 비해, 정제(재순위 지정) 단계에서 추가로 검토할 후보의 수를 제어하는 확대 계수입니다. 인덱스를 생성할 때 ` <code translate="no">refine</code> `를 ` <code translate="no">true</code>`로 설정한 경우에만 적용됩니다.</p></td>
     <td><p><strong>유형</strong>: 부동 소수점
 <strong>범위</strong>: [1, <em>float_max</em>)</p>
<p><strong>기본값</strong>: <code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> 의 값을 높이면 재현율과 정확도를 향상시킬 수 있지만, 검색 시간과 리소스 사용량도 증가합니다. 값이 1인 경우, 정제 과정에서는 초기 상위 K개 결과만 고려합니다.</p></td>
   </tr>
</table>
