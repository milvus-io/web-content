---
id: scann.md
title: SCANN
summary: >-
  Google의 ScaNN 라이브러리를 기반으로 하는 Milvus의 SCANN 인덱스는 벡터 유사도 검색의 확장성 문제를 해결하기 위해
  설계되었으며, 기존에는 대부분의 검색 알고리즘에 어려움을 주던 대규모 데이터셋에서도 속도와 정확성 사이의 균형을 잘 맞추고 있습니다.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Google의 <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> 라이브러리를 기반으로 하는 Milvus의 <code translate="no">SCANN</code> 인덱스는 벡터 유사도 검색의 확장성 문제를 해결하기 위해 설계되었으며, 기존 대부분의 검색 알고리즘에 있어 난제로 여겨지던 대규모 데이터셋에서도 속도와 정확성 간의 균형을 유지합니다.</p>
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
    </button></h2><p>ScaNN은 벡터 검색의 가장 큰 과제 중 하나인, 데이터셋이 점점 더 커지고 복잡해지더라도 고차원 공간에서 가장 관련성이 높은 벡터를 효율적으로 찾아내는 문제를 해결하기 위해 개발되었습니다. 이 아키텍처는 벡터 검색 과정을 다음과 같은 별개의 단계로 나눕니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>파티셔닝</strong>(<strong>Partitioning</strong>): 데이터셋을 클러스터로 나눕니다. 이 방법은 전체 데이터셋을 스캔하는 대신 관련 데이터 하위 집합에만 집중함으로써 검색 공간을 좁혀, 시간과 처리 자원을 절약합니다. ScaNN은 클러스터를 식별하기 위해 <a href="https://zilliz.com/blog/k-means-clustering">k-means와</a> 같은 클러스터링 알고리즘을 자주 사용하며, 이를 통해 유사도 검색을 더 효율적으로 수행할 수 있습니다.</p></li>
<li><p><strong>양자화</strong>: ScaNN은 분할 후 <a href="https://arxiv.org/abs/1908.10396">이방성 벡터 양자화(anisotropic vector quantization</a> )로 알려진 양자화 과정을 적용합니다. 기존의 양자화는 원본 벡터와 압축된 벡터 간의 전체 거리를 최소화하는 데 중점을 두는데, 이는 유사성이 직접적인 거리가 아닌 벡터들의 내적에 의해 결정되는 <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">최대 내적 검색(MIPS)</a>과 같은 작업에는 적합하지 않습니다. 반면 이방성 양자화는 벡터 간의 평행 성분, 즉 정확한 내적을 계산하는 데 가장 중요한 부분을 보존하는 데 우선순위를 둡니다. 이러한 접근 방식을 통해 ScaNN은 압축된 벡터를 쿼리와 정밀하게 정렬함으로써 높은 MIPS 정확도를 유지하며, 더 빠르고 정밀한 유사도 검색을 가능하게 합니다.</p></li>
<li><p><strong>재순위 지정</strong>: 재순위 지정 단계는 마지막 단계로, ScaNN이 분할 및 양자화 단계에서 얻은 검색 결과를 미세 조정합니다. 이 재순위 지정 단계에서는 상위 후보 벡터에 정밀한 내적 계산을 적용하여 최종 결과가 높은 정확도를 갖도록 보장합니다. 재순위는 초기 필터링과 클러스터링이 대략적인 단계 역할을 하고, 최종 단계에서 사용자에게 가장 관련성 높은 결과만 반환되도록 보장하는 고속 추천 엔진이나 이미지 검색 애플리케이션에서 매우 중요합니다.</p></li>
</ol>
<p><code translate="no">SCANN</code> 의 성능은 속도와 정확도 간의 균형을 미세 조정할 수 있는 두 가지 주요 매개변수에 의해 제어됩니다:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: 원본 벡터 데이터를 양자화된 표현과 함께 저장할지 여부를 제어합니다. 이 매개변수를 활성화하면 재순위 지정 시 정확도가 향상되지만, 저장 공간 요구량이 증가합니다.</p></li>
<li><p><code translate="no">reorder_k</code>: 최종 재순위 지정 단계에서 후보의 수를 얼마나 정제할지 결정합니다. 값이 높을수록 정확도는 향상되지만 검색 지연 시간이 증가합니다.</p></li>
</ul>
<p>특정 사용 사례에 맞춰 이러한 매개변수를 최적화하는 방법에 대한 자세한 지침은 <a href="/docs/ko/scann.md#Index-params">‘인덱스 매개변수’를</a> 참조하십시오.</p>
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
    </button></h2><p>Milvus의 벡터 필드에 <code translate="no">SCANN</code> 인덱스를 생성하려면, ` <code translate="no">add_index()</code> ` 메서드를 사용하여 ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` 및 인덱스에 대한 추가 매개변수를 지정하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서:</p>
<ul>
<li><p><code translate="no">index_type</code>: 생성할 인덱스의 유형입니다. 이 예제에서는 값을 <code translate="no">SCANN</code> 로 설정합니다.</p></li>
<li><p><code translate="no">metric_type</code>: 벡터 간의 거리를 계산하는 데 사용되는 방법입니다. 지원되는 값으로는 <code translate="no">COSINE</code>, <code translate="no">L2</code> 및 <code translate="no">IP</code> 이 있습니다. 자세한 내용은 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하십시오.</p></li>
<li><p><code translate="no">params</code>: 인덱스 생성을 위한 추가 구성 옵션입니다.</p>
<ul>
<li><code translate="no">with_raw_data</code>: 양자화된 표현과 함께 원본 벡터 데이터를 저장할지 여부.</li>
</ul>
<p><code translate="no">SCANN</code> 인덱스에 사용할 수 있는 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/scann.md#Index-building-params">‘인덱스 생성 매개변수’를</a> 참조하십시오.</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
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
<li><code translate="no">reorder_k</code>: 재순위 지정 단계에서 후보를 좁힐 개수.</li>
<li><code translate="no">nprobe</code>: 검색할 클러스터 수.</li>
</ul>
<p><code translate="no">SCANN</code> 인덱스에서 사용할 수 있는 검색 매개변수에 대한 자세한 내용은 <a href="/docs/ko/scann.md#Index-specific-search-params">‘인덱스별 검색 매개변수’를</a> 참조하십시오.</p></li>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/scann.md#Build-index">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개 변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>클러스터 유닛 수</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p><em>nlist</em> 값이 높을수록 프루닝 효율이 증가하고 대개 거친 검색 속도가 빨라지지만, 파티션이 너무 작아져 리콜이 감소할 수 있습니다. <em>nlist</em> 값이 낮을수록 더 큰 클러스터를 스캔하므로 리콜은 향상되지만 검색 속도는 느려집니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>인덱스 구축 시 <code translate="no">nlist</code> 파티션을 생성하는 IVF 기반 거친 양자화기를 훈련하기 위해, 최적화된 k-means 구현체인 SuperKMeans를 사용할지 여부.</p></td>
     <td><p><strong>유형</strong>: 부울</p><p><strong>범위</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>기본값</strong>: <code translate="no">true</code></p></td>
     <td><p>대부분의 경우 기본값인 ` <code translate="no">true</code>`을 유지하십시오. 벡터 차원이 32 미만인 경우, 이 설정과 관계없이 인덱스 구축 시 자동으로 표준 k-means 클러스터링으로 전환됩니다.</p><p>이전 Milvus 버전의 훈련 동작을 재현해야 하거나 기본 설정에서 훈련 문제가 발생하는 경우에만 <code translate="no">false</code> 로 설정하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>원본 벡터 데이터를 양자화된 표현과 함께 저장할지 여부입니다. 이 옵션을 활성화하면 양자화된 근사값 대신 원본 벡터를 사용하여 재순위 지정 단계에서 더 정확한 유사도 계산을 수행할 수 있습니다.</p></td>
     <td><p><strong>유형</strong>: 부울</p><p><strong>범위</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>기본값</strong>: <code translate="no">true</code></p></td>
     <td><p><strong>검색 정확도를 높이고</strong> 저장 공간이 주요 고려 사항이 아닐 경우 <code translate="no">true</code> 로 설정하십시오. 원본 벡터 데이터를 사용하면 재순위 지정 단계에서 더 정밀한 유사도 계산을 수행할 수 있습니다.</p><p>특히 대용량 데이터 세트의 경우, <strong>저장 공간 오버헤드와 메모리</strong> 사용량을 <strong>줄이려면</strong> ` <code translate="no">false</code> `로 설정하십시오. 단, 재순위 지정 단계에서 양자화된 벡터가 사용되므로 검색 정확도가 약간 낮아질 수 있습니다.</p><p><strong>권장 사항</strong>: 정확도가 매우 중요한 프로덕션 애플리케이션에서는 ` <code translate="no">true</code> `를 사용하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>양자화 단계에서 각 부분 공간의 차원입니다. 부분 양자화기의 수는 벡터 차원을 <code translate="no">sub_dim</code> 로 나눈 값과 같습니다. 벡터 차원(<em>dim</em>)은 <code translate="no">sub_dim</code> 의 배수여야 하며, 그렇지 않으면 인덱스 생성이 실패합니다.</p></td>
     <td><p><strong>형식</strong>: 정수</p><p><strong>범위</strong>: [1, 65536]</p><p><strong>기본값</strong>: <code translate="no">2</code></p></td>
     <td><p>대부분의 경우 기본값인 <code translate="no">2</code> 을 유지하십시오. <code translate="no">sub_dim</code> 값이 클수록 서브양자화기의 수가 줄어들어 인덱스 크기와 검색 정확도가 감소합니다. 반대로 <code translate="no">sub_dim</code> 값이 작을수록 양자화 세분성이 향상되지만, 인덱스 크기가 커지고 검색 속도가 느려집니다.</p><p>벡터의 차원이 <code translate="no">sub_dim</code> 의 배수인지 확인하십시오.</p></td>
   </tr>
</table>
<p>기본적으로 SCANN은 최적화된 k-means 구현체인 <strong>SuperKMeans</strong>(<code translate="no">use_super_kmeans</code> 의 기본값은 <code translate="no">true</code> 입니다)를 사용하여 <code translate="no">nlist</code> 개의 파티션을 생성하는 IVF 기반 거친 양자화기를 훈련합니다. 벡터 차원이 32 미만일 경우, 인덱스 구축은 자동으로 표준 k-means 클러스터링으로 전환됩니다. SuperKMeans를 비활성화하려면, 인덱스 생성 설정 파일( <code translate="no">params</code>)에서 ` <code translate="no">use_super_kmeans</code> `을 ` <code translate="no">false</code> `으로 설정하십시오.</p>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/scann.md#Search-on-index">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>재순위 지정 단계에서 정제되는 후보 벡터의 수를 제어합니다. 이 매개변수는 초기 분할 및 양자화 단계에서 선별된 상위 후보 중 몇 개를 더 정밀한 유사도 계산을 통해 재평가할지 결정합니다. 설정하지 않으면 <code translate="no">reorder_k</code> 는 기본적으로 <em>limit</em> (요청된 TopK 결과의 수)을 사용합니다.</p></td>
     <td><p><strong>유형</strong>: 정수</p><p><strong>범위</strong>: [1, <em>int_max</em>]</p><p><strong>기본값</strong>: <em>limit</em></p></td>
     <td><p><code translate="no">reorder_k</code> 값이 클수록 최종 정제 단계에서 더 많은 후보가 고려되므로 일반적으로 <strong>검색 정확도가 높아집니다</strong>. 그러나 이로 인해 추가적인 계산이 발생하여 <strong>검색 시간이 늘어납니다</strong>.</p><p>이 값은 <em>limit보다</em> 크거나 같아야 하며, 그렇지 않으면 검색에서 오류가 반환됩니다.</p><p>높은 리콜(recall)을 달성하는 것이 중요하고 검색 속도는 그다지 중요하지 않은 경우, <code translate="no">reorder_k</code> 값을 늘리는 것을 고려해 보십시오. 좋은 시작점은 원하는 TopK 결과 수( <code translate="no">limit</code> )의 2~5배입니다.</p><p>특히 정확도가 약간 떨어지는 것이 허용되는 시나리오에서는 더 빠른 검색을 우선시하기 위해 ` <code translate="no">reorder_k</code> ` 값을 줄이는 것을 고려해 보십시오.</p><p>대부분의 경우, [<em>limit</em>, <em>limit</em> * 5] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>후보를 검색할 클러스터 수입니다.</p></td>
     <td><p><strong>유형</strong>: 정수</p><p><strong>범위</strong>: [1, <em>nlist</em>]</p><p><strong>기본값</strong>: <code translate="no">8</code></p></td>
     <td><p>값이 높을수록 더 많은 클러스터를 검색할 수 있어 검색 범위를 확장함으로써 리콜을 향상시키지만, 쿼리 지연 시간이 증가하는 대가를 치르게 됩니다.</p><p>속도와 정확도의 균형을 맞추려면 ` <code translate="no">nprobe</code> `를 ` <code translate="no">nlist</code> `에 비례하여 설정하십시오.</p><p>대부분의 경우, [1, nlist] 범위 내의 값을 설정하는 것을 권장합니다.</p></td>
   </tr>
</table>
