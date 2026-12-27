---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  SPARSE_INVERTED_INDEX 인덱스는 Milvus에서 스파스 벡터를 효율적으로 저장하고 검색하기 위해 사용하는 인덱스 유형입니다.
  이 인덱스 유형은 역인덱싱의 원리를 활용하여 스파스 데이터를 위한 매우 효율적인 검색 구조를 구축합니다.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p><code translate="no">SPARSE_INVERTED_INDEX</code> 인덱스는 Milvus에서 스파스 벡터를 효율적으로 저장하고 검색하기 위해 사용하는 인덱스 유형입니다. 이 인덱스는 스파스 벡터의 0이 아닌 차원을 기반으로 역색인 구조를 구축합니다. 이 인덱스는 BM25 전체 텍스트 검색 및 내적 기반의 스파스 임베딩 검색에 사용할 수 있습니다.</p>
<p>스파스 벡터 필드, 메트릭 유형 및 전체 텍스트 검색에 대한 자세한 내용은 <a href="/docs/ko/sparse_vector.md">‘스파스 벡터</a>, <a href="/docs/ko/metric.md">메트릭 유형</a> 및 <a href="/docs/ko/full-text-search.md">전체 텍스트 검색’을</a> 참조하십시오.</p>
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
    </button></h2><p>Milvus에서 스파스 벡터 필드에 대해 ‘ <code translate="no">SPARSE_INVERTED_INDEX</code> ’ 인덱스를 생성하려면 ` <code translate="no">add_index()</code> ` 메서드를 사용하고 ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` 및 인덱스 매개변수를 지정하십시오.</p>
<p>BM25 전체 텍스트 검색의 경우, BM25 함수에 의해 생성된 스파스 벡터 필드에 인덱스를 생성합니다. ` <code translate="no">metric_type</code> `을 ` <code translate="no">BM25</code>`으로 설정합니다.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>스파스 임베딩 검색의 경우, 외부에서 생성된 스파스 벡터를 저장하는 스파스 벡터 필드에 대해 인덱스를 생성합니다. <code translate="no">metric_type</code> 를 <code translate="no">IP</code> 로 설정하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>앞서 설명한 구성에서:</p>
<ul>
<li><p><code translate="no">index_type</code>: 생성할 인덱스의 유형입니다. 이 값을 <code translate="no">SPARSE_INVERTED_INDEX</code> 로 설정하십시오.</p></li>
<li><p><code translate="no">metric_type</code>: 스파스 벡터 간의 유사도를 계산하는 데 사용되는 메트릭입니다. 유효한 값:</p>
<ul>
<li><p><code translate="no">BM25</code>: 전체 텍스트 검색에 BM25 관련성 점수 산정 방식을 사용합니다.</p></li>
<li><p><code translate="no">IP</code> (내적): 내적을 사용하여 스파스 벡터의 유사도를 측정합니다.</p></li>
</ul>
<p>자세한 내용은 <a href="/docs/ko/metric.md">‘메트릭 유형’</a> 및 <a href="/docs/ko/full-text-search.md">‘전체 텍스트 검색</a>’을 참조하십시오.</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: 색인 구축 및 쿼리 처리에 사용되는 알고리즘입니다. 유효한 값:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Document-at-a-Time MaxScore 쿼리 처리. 이는 <code translate="no">BM25</code> 의 기본값입니다. 배경 정보는 <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">‘쿼리 평가: 전략 및 최적화’를</a> 참조하십시오.</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Document-at-a-Time WAND 쿼리 처리. 이 알고리즘은 topK 값이 작거나 쿼리 길이가 짧은 경우에 적합합니다. 배경 정보는 <a href="https://dl.acm.org/doi/10.1145/956863.956944">‘2단계 검색 프로세스를 이용한 효율적인 쿼리 평가’를</a> 참조하십시오.</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: 기본 Term-at-a-Time 쿼리 처리. 이 옵션을 기준선으로 사용하거나, 평균 문서 길이 같은 전체 컬렉션 통계에 따라 점수가 동적으로 조정되어야 할 때 사용합니다.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: 블록 수준 최대 점수 메타데이터를 사용하는 MaxScore 쿼리 처리. 배경 정보는 <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">‘Block-Max 인덱스를 사용한 더 빠른 Top-k 문서 검색’을</a> 참조하십시오.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: 블록 수준 최대 점수 메타데이터를 사용하는 WAND 쿼리 처리. 배경 정보는 <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">“Block-Max 인덱스를 사용한 더 빠른 Top-k 문서 검색”을</a> 참조하십시오.</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: 고정된 문서 ID 윈도우를 기반으로 하며, 검색 시 SIMD 가속을 지원하는 스파스 역색인입니다. 이는 ` <code translate="no">IP</code>`의 기본값입니다. 자세한 내용은 <a href="https://arxiv.org/abs/2509.08395">SINDI 논문을</a> 참조하십시오.</p></li>
</ul>
<p><code translate="no">inverted_index_algo</code> 를 지정하지 않으면, Milvus는 <code translate="no">metric_type</code> 에 따라 기본 알고리즘을 선택합니다: <code translate="no">BM25</code> 의 경우 <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">IP</code> 의 경우 <code translate="no">SINDI</code>.</p>
<p><code translate="no">SPARSE_INVERTED_INDEX</code> 인덱스에 사용할 수 있는 인덱스 생성 매개변수에 대한 자세한 내용은 <a href="/docs/ko/sparse-inverted-index.md#Index-building-params">인덱스 생성 매개변수를</a> 참조하십시오.</p></li>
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
    </button></h2><p>인덱스가 구축되고 엔티티가 삽입되면, 인덱스를 대상으로 유사도 검색을 수행할 수 있습니다.</p>
<p>BM25 전체 텍스트 검색의 경우, 쿼리로 원본 텍스트를 사용합니다. Milvus는 BM25 함수를 통해 쿼리 텍스트를 스파스 벡터로 변환합니다.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>스파스 임베딩 검색의 경우, 쿼리 벡터로 스파스 벡터 사전(dictionary)을 사용합니다.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>기본적으로 Milvus는 인덱스에 구성된 검색 알고리즘을 사용합니다.</p>
<p><code translate="no">SPARSE_INVERTED_INDEX</code> 인덱스에서 사용할 수 있는 검색 매개변수에 대한 자세한 내용은 <a href="/docs/ko/sparse-inverted-index.md#Index-specific-search-params">인덱스별 검색 매개변수를</a> 참조하십시오.</p>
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
<h3 id="Index-building-params" class="common-anchor-header">인덱스 구축 매개변수<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/sparse-inverted-index.md#Build-index">인덱스를 생성할</a> 때 <code translate="no">params</code> 에서 구성할 수 있는 매개 변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개 변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>인덱스 생성 및 쿼리 실행에 사용되는 알고리즘입니다. 이 알고리즘은 인덱스가 쿼리를 처리하는 방식을 결정합니다.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>기본값: <code translate="no">BM25</code> 의 경우 <code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">IP</code> 의 경우 <code translate="no">"SINDI"</code>.</p></td>
     <td><p>k 값이 높거나 검색어 수가 많은 쿼리가 포함된 BM25 전체 텍스트 검색 워크로드의 경우 <code translate="no">"DAAT_MAXSCORE"</code> 를 사용하십시오.</p><p>k 값이 작거나 쿼리가 짧은 BM25 워크로드의 경우 <code translate="no">"DAAT_WAND"</code> 를 사용하십시오.</p><p><code translate="no">"TAAT_NAIVE"</code> 을 기준선으로 사용하거나, 평균 문서 길이 등 전체 컬렉션 통계에 따라 점수가 동적으로 조정되어야 하는 경우에 사용하십시오.</p><p><code translate="no">"BLOCK_MAX_MAXSCORE"</code> 또는 <code translate="no">"BLOCK_MAX_WAND"</code> 을 사용하여 쿼리 프루닝에 블록 수준 최대 점수 메타데이터를 활용하십시오.</p><p><code translate="no">IP</code> 와 함께 스파스 임베딩 검색을 수행하려면 <code translate="no">"SINDI"</code> 를 사용하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>인덱스 내 포스팅 리스트 값의 저장 정밀도를 제어합니다. 정밀도가 낮은 유형은 메모리 사용량을 줄이고 검색 속도를 높이지만, 리콜률이 저하될 수 있습니다. 선택한 유형은 인덱스에 영구적으로 저장되며 로드 시 자동으로 복원됩니다.</p></td>
     <td><p><code translate="no">IP</code> 의 경우: <code translate="no">fp16</code> (기본값), <code translate="no">fp32</code>, <code translate="no">e5m7</code></p><p><code translate="no">BM25</code> 의 경우: <code translate="no">u16</code> (기본값), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> 는 <code translate="no">u4_lut_u12</code> 의 별칭입니다. 자세한 내용은 [양자화 참고 사항](#Quantization-quant_type)을 참조하십시오.</p></td>
     <td><p>메모리/정밀도 간의 균형을 조정할 필요가 없는 한 기본값을 사용하십시오.</p><p><code translate="no">IP</code> 의 경우, <code translate="no">fp32</code> 를 사용하여 전체 정밀도 스코어링을 복원하거나, <code translate="no">e5m7</code> 를 사용하여 메모리 사용량을 최소화할 수 있습니다( <code translate="no">sindi_window_size</code> 가 4096인 SINDI, 인덱스 엔진 버전 11 이상, 블록 코덱 미사용이 필요합니다).</p><p><code translate="no">BM25</code> 의 경우, <code translate="no">u8</code> 는 씰된 SINDI 인덱스(인덱스 엔진 버전 11 이상)가 필요합니다. <code translate="no">auto</code> 는 <code translate="no">bm25_u8_max_overflow_ratio</code> 를 기반으로 씰된 SINDI 인덱스의 경우 <code translate="no">u8</code> 또는 <code translate="no">u16</code> 를 선택하고, 다른 인덱스의 경우 <code translate="no">u16</code> 를 선택합니다.</p><p>U4 LUT 유형은 정제(refinement) 및 블록 코덱 없이 구축된 봉인된 SINDI BM25 인덱스를 필요로 합니다(<code translate="no">u4_lut_u12</code> 은 <code translate="no">sindi_window_size</code> 을 4096으로 제한하며, <code translate="no">u4_lut_u16</code> 은 최대 65535까지 허용합니다).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>SINDI가 아닌 알고리즘의 포스팅 리스트를 압축하는 데 사용되는 코덱입니다. SINDI 인덱스는 대신 자체적인 윈도우 기반 인코딩을 사용하며, <code translate="no">quant_type</code> 의 값인 <code translate="no">e5m7</code> 및 U4 LUT는 이 매개변수를 명시적으로 설정하지 않도록 요구합니다.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>기본값: 인덱스 엔진 버전 11 이상에서는 ` <code translate="no">block_adaptive</code> `; 이전 엔진에서는 ` <code translate="no">block_streamvbyte</code> `.</p></td>
     <td><p>특정 코덱이 필요한 경우가 아니면 설정하지 마십시오. <code translate="no">block_adaptive</code> 는 일반적으로 압축률과 속도 면에서 최적의 균형을 제공합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>block-max 알고리즘인 <code translate="no">BLOCK_MAX_MAXSCORE</code> 및 <code translate="no">BLOCK_MAX_WAND</code> 에서 사용하는 블록의 크기입니다. 이 설정은 <code translate="no">inverted_index_algo</code> 가 이 두 값 중 하나일 때만 적용됩니다.</p></td>
     <td><p>범위: [1, 2147483647]</p><p>기본값: 128</p></td>
     <td><p>블록 크기가 작을수록 인덱스 크기가 커지는 대가로 더 세밀한 쿼리 프루닝이 가능합니다. 워크로드에 대한 벤치마킹 결과 달리 권장되지 않는 한 기본값을 유지하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>SINDI 알고리즘에서 사용하는 문서 ID 윈도우의 크기입니다. 이 설정은 <code translate="no">inverted_index_algo</code> 가 <code translate="no">SINDI</code> 일 때만 적용됩니다.</p></td>
     <td><p>범위: [1024, 65535]</p><p>기본값: 4096</p></td>
     <td><p>윈도우 크기가 작을수록 쿼리 정제 세분성과 검색 속도는 향상되지만 인덱스 크기는 증가하며, 윈도우 크기가 클수록 그 반대의 결과가 나타납니다. 벤치마크 결과에서 달리 권장되지 않는 한 기본값을 유지하십시오. ` <code translate="no">e5m7</code> `를 사용하려면 이 값을 4096으로 설정해야 합니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>전체 쿼리 정교화(full-query refinement)를 지원하는 SINDI IP 인덱스를 구축합니다. 이를 통해 검색 시 <code translate="no">refine_k</code> 및 <code translate="no">refine_query_mass_percentage</code> 을 사용하여 대략적인 후보에 대한 정확한 재순위를 지정할 수 있습니다. <code translate="no">fp16</code> 또는 <code translate="no">e5m7</code> 양자화를 사용하는 <code translate="no">IP</code> 필드의 SINDI 인덱스에만 적용됩니다. 인덱스 엔진 버전 11 이상이 필요합니다. Milvus 3.0.5부터 사용할 수 있습니다.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>기본값: <code translate="no">false</code></p></td>
     <td><p>IP 스파스 검색에서 더 높은 리콜이 필요하고, 추가적인 구축 시간 및 메모리 자원을 감당할 수 있는 경우 ` <code translate="no">true</code> `로 설정하십시오. 정제된 인덱스에 대한 검색에서는 ` <code translate="no">drop_ratio_search</code>`을 설정할 수 없습니다. 정제 수준을 제어하려면 ` <code translate="no">refine_k</code> ` 및 ` <code translate="no">refine_query_mass_percentage</code> `을 조정하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>데이터 국소성과 쿼리 프루닝을 개선하기 위해 씰된 SINDI 인덱스 내의 문서 순서를 재정렬합니다. 검색 결과에는 원래의 행 ID가 유지됩니다. 씰된 SINDI 인덱스에만 적용되며(데이터가 계속 증가하는 동안에는 무시됨), 인덱스 엔진 버전 11 이상이 필요합니다. Milvus 3.0.7부터 사용할 수 있습니다.</p></td>
     <td><p><code translate="no">none</code> (기본값), <code translate="no">bp_kmeans</code> (BP 및 k-means를 활용한 재귀적 이분법)</p></td>
     <td><p>SINDI 검색 속도가 중요한, 주로 정적인 대규모 컬렉션의 경우 <code translate="no">bp_kmeans</code> 를 사용하십시오. 이 옵션은 인덱스 생성 시간을 증가시킵니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>실험적 기능입니다.</b> 씰된 SINDI 인덱스에 대해 윈도우 로컬 점수 범위를 활성화하며, 이 범위는 로드 시 사용 중인 스코어러를 사용하여 재파생됩니다. <code translate="no">IP</code> (<code translate="no">fp16</code>) 또는 <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>) 양자화를 적용한 봉인된 SINDI 인덱스에 적용됩니다. 인덱스 엔진 버전 10 이상이 필요합니다. Milvus 3.0.8부터 사용할 수 있습니다.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>기본값: <code translate="no">false</code></p></td>
     <td><p><code translate="no">false</code> 를 그대로 두십시오. 이 옵션은 실험적 기능입니다. 벤치마크 결과나 지원 지침을 통해 해당 워크로드에 이점이 확인된 경우에만 활성화하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>BM25 <code translate="no">quant_type</code> 가 <code translate="no">auto</code> 일 때, 인덱스가 <code translate="no">u8</code> 대신 <code translate="no">u16</code> 를 선택하게 되는 오버플로 포스팅의 최대 비율입니다. <code translate="no">quant_type</code> 가 <code translate="no">auto</code> 로 설정된 BM25 인덱스에만 적용됩니다. Milvus 3.0.3부터 사용할 수 있습니다.</p></td>
     <td><p>범위: [0, 1]</p><p>기본값: 0.0001 (0.01%)</p></td>
     <td><p>이 값을 높이면 <code translate="no">u16</code> 가 더 자주 사용되며(더 안전한 점수 산정, 더 많은 메모리 사용), 낮출수록 <code translate="no">u8</code> 가 더 자주 사용됩니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>BM25 점수 산출 시 용어 빈도 포화도를 제어합니다. 이 매개변수는 <code translate="no">metric_type</code> 가 <code translate="no">BM25</code> 일 때만 적용됩니다.</p></td>
     <td><p>권장 범위: [1.2, 2.0]</p><p>기본값: 1.2</p></td>
     <td><p>문서 순위에서 용어 빈도에 더 큰 가중치를 부여하려면 이 값을 늘리십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>BM25 점수 산출 시 문서 길이 정규화의 강도를 제어합니다. 이 매개 변수는 <code translate="no">metric_type</code> 가 <code translate="no">BM25</code> 인 경우에만 적용됩니다.</p></td>
     <td><p>범위: [0, 1]</p><p>기본값: 0.75</p></td>
     <td><p>더 높은 값을 사용하면 길이 정규화가 더 강력하게 적용됩니다. 더 낮은 값을 사용하면 순위에 미치는 문서 길이의 영향을 줄일 수 있습니다.</p></td>
   </tr>
</table>
<p><strong>사용 중단된 매개변수</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: 더 이상 사용되지 않습니다. Milvus는 하위 호환성을 위해 이 매개변수를 허용하지만, 스파스 인덱스 구축 방식에는 더 이상 영향을 미치지 않습니다. 쿼리 시 노이즈를 줄이려면 <code translate="no">drop_ratio_search</code> 를 사용하십시오.</p></li>
<li><p><code translate="no">refine_factor</code>: 호환성을 위해 유지된 레거시 정수 배율입니다. 현재 스파스 검색은 이 매개변수를 사용하지 않으며, SINDI 정교화는 <code translate="no">refine_k</code> 로 제어됩니다.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">양자화 (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus는 스파스 인덱스의 포스팅 리스트 값을 구성 가능한 정밀도로 저장합니다. 정밀도가 낮은 유형을 사용하면 메모리 사용량을 줄이고 검색 속도를 향상시킬 수 있지만, 리콜률이 저하될 수 있습니다:</p>
<ul>
<li><p><strong>IP 필드</strong>: <code translate="no">fp16</code> (기본값), <code translate="no">fp32</code>, <code translate="no">e5m7</code>. 전체 정밀도의 내적 스코어링이 필요한 경우 <code translate="no">fp32</code> 을 사용하고, 메모리 사용량이 가장 중요한 고려 사항인 경우 <code translate="no">e5m7</code> 을 사용하십시오. <code translate="no">e5m7</code> 을 사용하려면 <code translate="no">sindi_window_size</code> 4096을 사용하는 SINDI 알고리즘, 인덱스 엔진 버전 11 이상, 그리고 블록 코덱이 없어야 합니다.</p></li>
<li><p><strong>BM25 필드</strong>: <code translate="no">u16</code> (기본값), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> 및 <code translate="no">auto</code>. <code translate="no">u8</code> 및 U4 LUT 유형은 인덱스 엔진 버전 11 이상에서 씰된 SINDI 인덱스가 필요합니다. <code translate="no">auto</code> 는 씰된 SINDI 인덱스의 경우 <code translate="no">u8</code> 또는 <code translate="no">u16</code> ( <code translate="no">bm25_u8_max_overflow_ratio</code> 기준)으로, 그 외 인덱스의 경우 <code translate="no">u16</code> 으로 변환됩니다.</p></li>
</ul>
<p>구체적인 양자화 유형은 인덱스에 저장되며 인덱스가 로드될 때 자동으로 복원되므로, 로드 시 이를 반복할 필요가 없습니다.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">포스팅 리스트 압축 (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>SINDI가 아닌 알고리즘의 경우, 포스팅 리스트는 블록 코덱( <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> 또는 <code translate="no">block_adaptive</code>)을 사용하여 압축됩니다. 인덱스 엔진 버전 11 이상에서는 기본값이 <code translate="no">block_adaptive</code> 이며, 이전 엔진에서는 기본값이 <code translate="no">block_streamvbyte</code> 입니다. SINDI 인덱스는 자체적인 창 기반 인코딩을 사용하며, <code translate="no">e5m7</code> 및 U4 LUT 양자화 유형의 경우 이 매개변수를 명시적으로 설정하지 않아야 합니다. 대부분의 경우 이 매개변수를 설정할 필요가 없습니다.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">SINDI 튜닝<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> ( <code translate="no">IP</code> 의 기본 알고리즘)은 문서 ID를 고정 크기의 윈도우로 그룹화하여, SIMD 가속 스코어링 및 윈도우 수준 프루닝을 가능하게 합니다. 가장 자주 조정하게 될 매개변수는 다음과 같습니다:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: 프루닝 세분화 수준(더 작은 윈도우)과 인덱스 크기(더 큰 윈도우) 간의 균형을 조절합니다. 기본값인 4096은 대부분의 워크로드에 적합합니다.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: 더 나은 국소성과 프루닝을 위해 밀봉된 SINDI 인덱스 내의 문서 순서를 재정렬합니다. 주로 정적인 대규모 컬렉션에서는 ` <code translate="no">bp_kmeans</code> `를 사용하십시오.</p></li>
<li><p><code translate="no">refine</code>: SINDI IP 인덱스에 대한 전체 쿼리 정교화를 활성화합니다. ` <code translate="no">refine</code> `을 ` <code translate="no">true</code> `로 설정하여 빌드하고, 검색 시 ` <code translate="no">refine_k</code> ` 및 ` <code translate="no">refine_query_mass_percentage</code> `을 조정하여 리콜을 개선하십시오.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> 그리고 <code translate="no">sindi_bm25_filter_threshold</code>: SINDI 포스팅 사전 필터링의 윈도우 로컬 패스 비율에 대한 검색 시점 상한값입니다. 벤치마킹 결과에서 달리 권장되지 않는 한 기본값을 유지하십시오.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> 이는 밀봉된 SINDI 인덱스를 위한 실험적인 빌드 시 옵션이며, 기본적으로 비활성화되어 있습니다.</p>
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
    </button></h3><p>다음 표에는 <a href="/docs/ko/sparse-inverted-index.md#Search-on-index">인덱스에서 검색할</a> 때 <code translate="no">search_params.params</code> 에서 구성할 수 있는 매개변수가 나열되어 있습니다.</p>
<table>
   <tr>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>검색 시 무시할 가장 작은 값의 비율로, 노이즈를 줄이는 데 도움이 됩니다.</p></td>
     <td><p>범위: [0.0, 1.0) (예: 0.2는 가장 작은 값의 20%를 무시함)</p></td>
     <td><p>쿼리 벡터의 스파스성 및 노이즈 수준에 따라 이 매개변수를 조정하십시오.</p><p>이 매개변수는 검색 중에 제거되는 작은 크기의 값 비율을 제어합니다. 이 값을 높이면(예: <code translate="no">0.2</code>), 노이즈를 줄이고 더 중요한 구성 요소에 검색을 집중시켜 정밀도와 효율성을 향상시킬 수 있습니다. 그러나 더 많은 값을 제거하면 잠재적으로 관련성이 있는 신호를 제외함으로써 재현율도 낮아질 수 있습니다. 워크로드에 맞춰 재현율과 정확도의 균형을 맞출 수 있는 값을 선택하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>검색 시 사용되는 쿼리 처리 알고리즘을 재정의합니다. 기본적으로 검색은 인덱스가 생성될 때 사용된 알고리즘을 상속받습니다.</p></td>
     <td><p><code translate="no">INHERIT</code> (기본값), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>대부분의 경우 설정하지 마십시오. SINDI 인덱스는 <code translate="no">SINDI</code> 또는 <code translate="no">INHERIT</code> 만 지원하며, 다른 인덱스는 검색 시 <code translate="no">SINDI</code> 를 사용할 수 없습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>인덱스에 캐시된 차원별 최대 점수를 조정하여, 쿼리 처리 알고리즘이 후보를 얼마나 적극적으로 제거할지 제어합니다.</p></td>
     <td><p>범위: [0.5, 1.3]</p><p>기본값: 1.05</p></td>
     <td><p>1.0보다 큰 값은 덜 공격적으로 후보를 제거하며(리콜은 더 안전하지만 속도는 느려짐), 1.0보다 작은 값은 더 공격적으로 후보를 제거합니다. 벤치마킹 결과에서 달리 권장되지 않는 한 기본값을 그대로 두십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>대량 윈도우 MaxScore 스코어링 경로가 사용되는 0이 아닌 쿼리 항목의 최소 유효 개수(NNZ). Milvus 3.0.3부터 사용할 수 있습니다.</p></td>
     <td><p>범위: [0, 2147483647]</p><p>기본값: 20</p></td>
     <td><p>기본값을 그대로 유지하십시오.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>SINDI IP 포스팅 사전 필터링에 대한 최대 윈도우 로컬 패스 비율입니다. 이 값을 <code translate="no">0</code> 로 설정하면 사전 필터가 비활성화됩니다. 인덱스가 <code translate="no">IP</code> 와 함께 SINDI를 사용하는 경우에만 적용됩니다. Milvus 3.0.5부터 사용할 수 있습니다.</p></td>
     <td><p>범위: [0, 1]</p><p>기본값: 1/512 (≈ 0.002)</p></td>
     <td><p>기본값을 그대로 두십시오. 값을 낮출수록 사전 필터링이 더 공격적으로 적용되어, 리콜을 희생하고 속도를 높입니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>SINDI BM25 포스팅 사전 필터링에 대한 최대 윈도우 내 통과 비율입니다. 이 값을 <code translate="no">0</code> 로 설정하면 사전 필터가 비활성화됩니다. 인덱스가 <code translate="no">BM25</code> 와 함께 SINDI를 사용하는 경우에만 적용됩니다. Milvus 3.0.5부터 사용할 수 있습니다.</p></td>
     <td><p>범위: [0, 1]</p><p>기본값: 1/64 (≈ 0.0156)</p></td>
     <td><p>기본값을 그대로 두십시오. 값을 낮출수록 사전 필터링이 더 공격적으로 적용되어, 리콜률을 희생하고 속도를 높입니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>SINDI 정제 과정에서 사용되는 대략적인 후보 풀에 대한 배수: 풀 크기는 <code translate="no">ceil(k × refine_k)</code> 입니다. <code translate="no">refine</code> 가 <code translate="no">true</code> 로 설정된 인덱스에서만 유효하며, 이러한 인덱스에 대한 검색에서는 <code translate="no">drop_ratio_search</code> 를 설정할 수 없습니다. top-k 검색만 지원합니다(범위 검색 및 반복기는 기본값이 필요합니다). Milvus 3.0.5부터 사용할 수 있습니다.</p></td>
     <td><p>범위: [1.0, +∞)</p><p>기본값: 1.0</p></td>
     <td><p>검색 지연 시간을 희생하는 대신, 이 값을 늘리면(예: 2.0–5.0) 정제된 인덱스에서 리콜을 향상시킬 수 있습니다.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>SINDI 정제 과정의 거친 단계에서 유지되는 쿼리 가중치 비율로, 인덱싱된 차원에 적용됩니다. ` <code translate="no">refine</code> `가 ` <code translate="no">true</code>`로 설정된 인덱스에서만 유효합니다. top-k 검색만 지원합니다(범위 검색 및 반복기는 기본값이 필요합니다). Milvus 3.0.5부터 사용할 수 있습니다.</p></td>
     <td><p>범위: (0, 1]</p><p>기본값: 1.0</p></td>
     <td><p>매우 긴 쿼리에서 거친 단계의 처리 비용을 줄이려면 이 값을 1.0보다 낮게 설정하십시오. 리콜 손실이 허용 가능한 수준이 아닌 한 1.0을 유지하십시오.</p></td>
   </tr>
</table>
