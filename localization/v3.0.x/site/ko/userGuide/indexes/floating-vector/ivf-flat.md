---
id: ivf-flat.md
title: IVF_FLAT
summary: IVF_FLAT 인덱스는 부동소수점 벡터에 대한 검색 성능을 향상시킬 수 있는 인덱싱 알고리즘입니다.
---
<h1 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_FLAT</strong> 인덱스는 부동소수점 벡터에 대한 검색 성능을 향상시킬 수 있는 인덱싱 알고리즘입니다.</p>
<p>이 인덱스 유형은 빠른 쿼리 응답과 높은 정확도가 필요한 대규모 데이터셋에 이상적이며, 특히 데이터셋을 클러스터링하여 검색 범위를 줄일 수 있고 클러스터 데이터를 저장할 충분한 메모리가 확보된 경우에 적합합니다.</p>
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
    </button></h2><p><strong>IVF_FLAT이라는</strong> 용어는 <strong>Inverted File Flat을</strong> 의미하며, 부동 소수점 벡터의 인덱싱 및 검색에 대한 이중 계층적 접근 방식을 담고 있습니다.</p>
<ul>
<li><p><strong>Inverted File (IVF):</strong> <a href="https://en.wikipedia.org/wiki/K-means_clustering">k-means 클러스터링을</a> 사용하여 벡터 공간을 관리 가능한 영역으로 클러스터링하는 것을 의미합니다. 각 클러스터는 <strong>중심점</strong>( <strong>centroid</strong>)으로 표현되며, 이는 해당 클러스터 내 벡터들의 기준점이 됩니다.</p></li>
<li><p><strong>Flat:</strong> 각 클러스터 내에서 벡터가 정확한 거리 계산을 위해 압축이나 양자화 없이 원래 형태(플랫 구조)로 저장됨을 나타냅니다.</p></li>
</ul>
<p>다음 그림은 그 작동 방식을 보여줍니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow.png" alt="IVF FLAT Workflow" class="doc-image" id="ivf-flat-workflow" /> 
   <span>IVF FLAT 워크플로우</span>
  
 </span></p>
<p>이 인덱싱 방법은 검색 속도를 높여주지만, 잠재적인 단점이 있습니다. 쿼리 임베딩에 가장 가까운 것으로 찾아진 후보가 반드시 정확한 최단 거리 후보일 수는 없다는 점입니다. 이는 쿼리 임베딩에 가장 가까운 임베딩이, 가장 가까운 중심점을 기준으로 선택된 클러스터와 다른 클러스터에 위치할 경우 발생할 수 있습니다(아래 시각화 참조).</p>
<p>이 문제를 해결하기 위해 <strong>IVF_FLAT은</strong> 다음과 같이 조정할 수 있는 두 가지 하이퍼파라미터를 제공합니다:</p>
<ul>
<li><p><code translate="no">nlist</code>: k-means 알고리즘을 사용하여 생성할 파티션의 수를 지정합니다.</p></li>
<li><p><code translate="no">nprobe</code>: 후보를 검색하는 동안 고려할 파티션 수를 지정합니다.</p></li>
</ul>
<p>이제 ` <code translate="no">nprobe</code> `을 1 대신 3으로 설정하면 다음과 같은 결과를 얻습니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow-2.png" alt="IVF FLAT Workflow 2" class="doc-image" id="ivf-flat-workflow-2" /> 
   <span>IVF FLAT 워크플로우 2</span>
  
 </span></p>
<p><code translate="no">nprobe</code> 값을 늘리면 검색에 더 많은 파티션을 포함할 수 있으며, 이는 쿼리와 가장 가까운 임베딩이 다른 파티션에 속해 있더라도 놓치지 않도록 하는 데 도움이 됩니다. 그러나 평가해야 할 후보의 수가 늘어나기 때문에 검색 시간이 증가한다는 단점이 있습니다. 인덱스 매개변수 조정에 대한 자세한 내용은 <a href="/docs/ko/ivf-flat.md#Index-params">‘Index params’를</a> 참조하십시오.</p>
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
    </button></h2><p>Milvus의 벡터 필드에 <code translate="no">IVF_FLAT</code> 인덱스를 생성하려면 ` <code translate="no">add_index()</code> ` 메서드를 사용하여 ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` 및 인덱스에 대한 추가 매개변수를 지정하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_FLAT&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters for the index</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>이 구성에서:</p>
<ul>
<li><p><code translate="no">index_type</code>: 생성할 인덱스의 유형입니다. 이 예제에서는 값을 <code translate="no">IVF_FLAT</code> 로 설정합니다.</p></li>
<li><p><code translate="no">metric_type</code>: 벡터 간의 거리를 계산하는 데 사용되는 방법입니다. 지원되는 값으로는 <code translate="no">COSINE</code>, <code translate="no">L2</code> 및 <code translate="no">IP</code> 이 있습니다. 자세한 내용은 <a href="/docs/ko/metric.md">‘메트릭 유형’을</a> 참조하십시오.</p></li>
<li><p><code translate="no">params</code>: 인덱스 생성을 위한 추가 구성 옵션입니다.</p>
<ul>
<li><code translate="no">nlist</code>: 데이터셋을 분할할 클러스터 수입니다.</li>
</ul>
<p><code translate="no">IVF_FLAT</code> 인덱스에 사용할 수 있는 인덱스 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-flat.md#Index-building-params">‘인덱스 생성 매개변수’를</a> 참조하십시오.</p></li>
</ul>
<p>인덱스 매개변수가 구성되면, ` <code translate="no">create_index()</code> ` 메서드를 직접 사용하거나 ` <code translate="no">create_collection</code> ` 메서드에 인덱스 매개변수를 전달하여 인덱스를 생성할 수 있습니다. 자세한 내용은 <a href="/docs/ko/create-collection.md">컬렉션 생성을</a> 참조하십시오.</p>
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
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>,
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
<p><code translate="no">IVF_FLAT</code> 인덱스에서 사용할 수 있는 검색 매개변수에 대한 자세한 내용은 <a href="/docs/ko/ivf-flat.md#Index-specific-search-params">‘인덱스별 검색 매개변수’를</a> 참조하십시오.</p></li>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-flat.md#Build-index">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개 변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개 변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>인덱스 생성 시 k-means 알고리즘을 사용하여 생성할 클러스터의 수입니다. 중심점(centroid)으로 표현되는 각 클러스터는 벡터 목록을 저장합니다. 이 매개변수의 값을 늘리면 각 클러스터에 포함된 벡터의 수가 줄어들어, 더 작고 집중된 파티션이 생성됩니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, 65536]</p><p><strong>기본값</strong>: <code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> 값을 크게 설정하면 더 정교한 클러스터가 생성되어 리콜이 향상되지만, 인덱스 구축 시간이 늘어납니다. 데이터셋 크기와 사용 가능한 리소스를 고려하여 최적화하십시오. 대부분의 경우 [32, 4096] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
</table>
<p>기본적으로 IVF_FLAT은 최적화된 k-means 구현체인 <strong>SuperKMeans</strong>(<code translate="no">use_super_kmeans</code>, 기본값: <code translate="no">true</code>)를 사용하여 <code translate="no">nlist</code> 파티션을 생성하는 k-means 클러스터링을 훈련합니다. 벡터 차원이 32 미만인 경우, 인덱스 생성은 자동으로 표준 k-means 클러스터링으로 전환됩니다. SuperKMeans를 비활성화하려면 인덱스 생성 설정( <code translate="no">params</code>)에서 ` <code translate="no">use_super_kmeans</code> `을 ` <code translate="no">false</code> `으로 설정하십시오.</p>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/ivf-flat.md#Search-on-index">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>후보 검색에 사용할 클러스터 수입니다. 값이 높을수록 더 많은 클러스터를 검색할 수 있어 검색 범위를 확장함으로써 리콜을 향상시키지만, 쿼리 지연 시간이 증가합니다.</p></td>
     <td><p><strong>유형</strong>: 정수 <strong>범위</strong>: [1, <em>nlist</em>]</p><p><strong>기본값</strong>: <code translate="no">8</code></p></td>
     <td><p>이 값을 높이면 재현율이 향상되지만 검색 속도가 느려질 수 있습니다. 속도와 정확도의 균형을 맞추려면 ` <code translate="no">nprobe</code> `을 ` <code translate="no">nlist</code> `에 비례하여 설정하십시오.</p><p>대부분의 경우, [1, nlist] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
</table>
