---
id: diskann.md
title: DISKANN
summary: >-
  데이터셋에 수십억 개, 심지어 수조 개의 벡터가 포함될 수 있는 대규모 시나리오에서는, 표준 인메모리 인덱싱 방법(예: HNSW,
  IVF_FLAT)이 메모리 한계로 인해 종종 처리 속도를 따라가지 못합니다. DISKANN은 데이터셋 크기가 사용 가능한 RAM 용량을
  초과할 때에도 높은 검색 정확도와 속도를 유지함으로써 이러한 과제를 해결하는 디스크 기반 접근 방식을 제공합니다.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>데이터셋에 수십억 개, 심지어 수조 개의 벡터가 포함될 수 있는 대규모 시나리오에서는, 표준 인메모리 인덱싱 방법(예: <a href="/docs/ko/hnsw.md">HNSW</a>, <a href="/docs/ko/ivf-flat.md">IVF_FLAT</a>)이 메모리 한계로 인해 종종 처리 속도를 따라가지 못합니다. <strong>DISKANN은</strong> 데이터셋 크기가 사용 가능한 RAM 용량을 초과할 때에도 높은 검색 정확도와 속도를 유지함으로써 이러한 문제를 해결하는 디스크 기반 접근 방식을 제공합니다.</p>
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
    </button></h2><p><strong>DISKANN은</strong> 효율적인 벡터 검색을 위해 다음 두 가지 핵심 기술을 결합합니다.</p>
<ul>
<li><p><strong>Vamana Graph</strong> – 검색 중 효율적인 탐색을 위해 데이터 포인트(또는 벡터)를 연결하는 <strong>디스크 기반의</strong> <strong>그래프 기반</strong> 인덱스입니다.</p></li>
<li><p><strong>Product Quantization (PQ)</strong> – 벡터의 크기를 줄여 벡터 간의 근사 거리를 신속하게 계산할 수 있게 해주는 <strong>메모리 내</strong> 압축 방법입니다.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">인덱스 구축<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">바마나 그래프</h4><p>Vamana 그래프는 DISKANN의 디스크 기반 전략에서 핵심적인 역할을 합니다. 이 그래프는 구축 중이나 구축 후에도 메모리에 완전히 상주할 필요가 없기 때문에 매우 방대한 데이터셋을 처리할 수 있습니다.</p>
<p>다음 그림은 바마나 그래프가 어떻게 구축되는지를 보여줍니다.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>초기 무작위 연결:</strong> 각 데이터 포인트(벡터)는 그래프 내의 노드로 표현됩니다. 이 노드들은 초기에는 무작위로 연결되어 밀집된 네트워크를 형성합니다. 일반적으로 노드는 광범위한 연결성을 확보하기 위해 약 500개의 에지(또는 연결)로 시작합니다.</p></li>
<li><p><strong>효율성 향상을 위한 정제:</strong> 초기 무작위 그래프는 검색 효율을 높이기 위해 최적화 과정을 거칩니다. 여기에는 두 가지 주요 단계가 포함됩니다:</p>
<ul>
<li><p><strong>중복 에지 제거:</strong> 알고리즘은 노드 간의 거리를 기반으로 불필요한 연결을 제거합니다. 이 단계에서는 품질이 더 높은 에지를 우선적으로 유지합니다.</p>
<p><code translate="no">max_degree</code> 매개변수는 노드당 최대 가장자리 수를 제한합니다. <code translate="no">max_degree</code> 값이 높을수록 그래프가 더 조밀해져 더 관련성 높은 이웃을 찾을 가능성이 높아지지만(리콜률 향상), 동시에 메모리 사용량과 검색 시간도 증가합니다.</p></li>
<li><p><strong>전략적 지름길 추가:</strong> Vamana는 벡터 공간에서 멀리 떨어져 있는 데이터 포인트를 연결하는 장거리 에지를 도입합니다. 이러한 지름길을 통해 검색이 그래프 전체를 빠르게 가로질러 중간 노드를 우회함으로써 탐색 속도를 크게 높일 수 있습니다.</p>
<p><code translate="no">search_list_size</code> 매개변수는 그래프 정제 과정의 폭을 결정합니다. <code translate="no">search_list_size</code> 값이 높을수록 그래프 구축 과정에서 이웃 노드에 대한 검색 범위가 확장되어 최종 정확도를 향상시킬 수 있지만, 인덱스 구축 시간이 증가합니다.</p></li>
</ul></li>
</ol>
<p>매개변수 조정에 대한 자세한 내용은 <a href="/docs/ko/diskann.md#DISKANN-params">DISKANN 매개변수</a> 문서를 참조하십시오.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN은 <strong>PQ를</strong> 사용하여 고차원 벡터를 더 작은 표현(<strong>PQ 코드</strong>)으로 압축하며, 이 코드들은 빠른 근사 거리 계산을 위해 메모리에 저장됩니다.</p>
<p><code translate="no">pq_code_budget_gb_ratio</code> 매개변수는 이러한 PQ 코드를 저장하는 데 할당된 메모리 사용량을 관리합니다. 이는 벡터의 총 크기(기가바이트 단위)와 PQ 코드 저장을 위해 할당된 공간 간의 비율을 나타냅니다. 다음 공식을 사용하여 실제 PQ 코드 할당량(기가바이트 단위)을 계산할 수 있습니다:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>여기서:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> 는 벡터의 총 크기(기가바이트 단위)입니다.</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> 는 사용자 정의 비율로, 전체 데이터 크기 중 PQ 코드 저장을 위해 할당된 비율을 나타냅니다. 이 매개변수를 통해 검색 정확도와 메모리 리소스 간의 균형을 조정할 수 있습니다. 매개변수 튜닝에 대한 자세한 내용은 <a href="/docs/ko/diskann.md#Configure-DISKANN">DISKANN 구성 설정을</a> 참조하십시오.</p></li>
</ul>
<p>기본이 되는 PQ 방법에 대한 기술적 세부 사항은 <a href="/docs/ko/ivf-pq.md#PQ">IVF_PQ를</a> 참조하십시오.</p>
<h3 id="Search-process" class="common-anchor-header">검색 과정<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>인덱스(디스크상의 Vamana 그래프 및 메모리 내 PQ 코드)가 구축되면, DISKANN은 다음과 같이 ANN 검색을 수행합니다:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>쿼리 및 진입점:</strong> 가장 가까운 이웃을 찾기 위해 쿼리 벡터가 제공됩니다. DISKANN은 Vamana 그래프에서 선택된 진입점(대개 데이터셋의 전역 중심점 근처에 있는 노드)에서 시작합니다. 전역 중심점은 모든 벡터의 평균을 나타내며, 이는 원하는 이웃을 찾기 위해 그래프를 탐색하는 거리를 최소화하는 데 도움이 됩니다.</p></li>
<li><p><strong>이웃 탐색:</strong> 알고리즘은 현재 노드의 에지에서 잠재적 이웃 후보(그림의 빨간색 원)를 수집하며, 메모리 내 PQ 코드를 활용하여 이러한 후보들과 쿼리 벡터 간의 거리를 근사적으로 계산합니다. 이러한 잠재적 이웃 후보들은 바마나 그래프의 에지를 통해 선택된 진입점과 직접 연결된 노드들입니다.</p></li>
<li><p><strong>정확한 거리 계산을 위한 노드 선택:</strong> 근사 결과 중에서 가장 유망한 이웃 노드들(그림의 녹색 원)을 하위 집합으로 선정하여, 원본의 압축되지 않은 벡터를 사용하여 정확한 거리 평가를 수행합니다. 이를 위해서는 디스크에서 데이터를 읽어야 하므로 시간이 많이 소요될 수 있습니다. DISKANN은 정확도와 속도 사이의 이 미묘한 균형을 조절하기 위해 두 가지 매개변수를 사용합니다:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: 검색 범위를 제어하는 비율로, 이웃 노드를 탐색하기 위해 병렬로 선택되는 후보 이웃의 수를 결정합니다. 빔 폭( <code translate="no">beam_width_ratio</code> )이 클수록 탐색 범위가 넓어져 정확도는 높아질 수 있지만, 계산 비용과 디스크 I/O도 증가합니다. 빔 폭, 즉 선택되는 노드 수는 다음 공식을 사용하여 결정됩니다: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: 자주 액세스되는 디스크 데이터를 캐싱하기 위해 할당되는 메모리의 비율입니다. 이 캐싱은 디스크 I/O를 최소화하여, 데이터가 이미 메모리에 존재하므로 반복적인 검색 속도를 높여줍니다.</p></li>
</ul>
<p>매개변수 튜닝에 대한 자세한 내용은 <a href="/docs/ko/diskann.md#Configure-DISKANN">DISKANN 구성을</a> 참조하십시오.</p></li>
<li><p><strong>반복 탐색:</strong> 이 검색은 후보 집합을 반복적으로 정제하며, 충분한 수의 인접 노드가 발견될 때까지 근사 평가(PQ 사용)를 수행한 후 정밀 확인(디스크의 원본 벡터 사용)을 반복합니다.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Milvus에서 DISKANN 활성화<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>기본적으로 Milvus에서는 RAM에 충분히 들어오는 데이터셋의 경우 메모리 내 인덱스 속도를 우선시하기 위해 <strong>DISKANN이</strong> 비활성화되어 있습니다. 하지만 대용량 데이터셋을 다루거나 <strong>DISKANN의</strong> 확장성과 SSD 최적화 기능을 활용하고자 하는 경우, 쉽게 활성화할 수 있습니다.</p>
<p>Milvus에서 DISKANN을 활성화하는 방법은 다음과 같습니다:</p>
<ol>
<li><p><strong>Milvus 구성 파일 업데이트</strong></p>
<ol>
<li><p>Milvus 구성 파일을 찾습니다<strong>.</strong> (이 파일을 찾는 방법에 대한 자세한 내용은 Milvus 문서의 ‘구성’ 섹션을 참조하십시오.)</p></li>
<li><p><code translate="no">queryNode.enableDisk</code> 매개변수를 찾아 값을 <code translate="no">true</code> 로 설정합니다:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>DISKANN용 스토리지 최적화</strong></p></li>
</ol>
<p>DISKANN에서 최상의 성능을 보장하려면 Milvus 데이터를 고속 NVMe SSD에 저장하는 것이 좋습니다. Milvus 독립형 및 클러스터 배포 환경 모두에서 이를 설정하는 방법은 다음과 같습니다:</p>
<ul>
<li><p><strong>Milvus 독립 실행형</strong></p>
<ul>
<li><p>Milvus 컨테이너 내의 NVMe SSD에 Milvus 데이터 디렉터리를 마운트하십시오. 이는 ` <code translate="no">docker-compose.yml</code> ` 파일에서 직접 설정하거나 다른 컨테이너 관리 도구를 사용하여 수행할 수 있습니다.</p></li>
<li><p>예를 들어, NVMe SSD가 ` <code translate="no">/mnt/nvme</code>`에 마운트된 경우, ` <code translate="no">docker-compose.yml</code> ` 파일의 ` <code translate="no">volumes</code>` 섹션을 다음과 같이 업데이트하면 됩니다:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Milvus 클러스터</strong></p>
<ul>
<li><p>QueryNode 및 IndexNode 컨테이너 모두에서 Milvus 데이터 디렉터리를 NVMe SSD에 마운트하십시오. 이는 컨테이너 오케스트레이션 설정을 통해 구현할 수 있습니다.</p></li>
<li><p>두 노드 유형 모두에서 데이터를 NVMe SSD에 마운트하면 검색 및 인덱싱 작업 모두에 대해 빠른 읽기 및 쓰기 속도를 보장할 수 있습니다.</p></li>
</ul></li>
</ul>
<p>이러한 변경 사항을 적용한 후 Milvus 인스턴스를 재시작하여 설정이 적용되도록 하십시오. 이제 Milvus는 DISKANN의 기능을 활용하여 대규모 데이터 세트를 처리함으로써 효율적이고 확장 가능한 벡터 검색을 제공할 것입니다.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">DISKANN 구성<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>DISKANN 관련 매개변수는 Milvus 구성 파일(<code translate="no">milvus.yaml</code>)을 통해서만 구성할 수 있습니다:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>매개변수 설명에 대한 자세한 내용은 <a href="/docs/ko/diskann.md#DISKANN-params">DISKANN 매개변수를</a> 참조하십시오.</p>
<h2 id="DISKANN-params" class="common-anchor-header">DISKANN 매개변수<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>DISKANN 매개변수를 미세 조정하면 특정 데이터셋과 검색 워크로드에 맞게 동작을 맞춤 설정하여 속도, 정확도, 메모리 사용량 간의 적절한 균형을 맞출 수 있습니다.</p>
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
    </button></h3><p>이 매개변수들은 DISKANN 인덱스가 구축되는 방식에 영향을 미칩니다. 이를 조정하면 인덱스 크기, 구축 시간 및 검색 품질에 영향을 줄 수 있습니다.</p>
<div class="alert note">
<p>아래 목록에 있는 모든 인덱스 구축 매개변수는 Milvus 구성 파일(<code translate="no">milvus.yaml</code>)을 통해서만 설정할 수 있습니다.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Vamana 그래프에서 각 데이터 포인트가 가질 수 있는 최대 연결 수(에지)를 제어합니다.</p></td>
     <td><p><strong>유형</strong>: 정수
 <strong>범위</strong>: [1, 512]</p>
<p><strong>기본값</strong>: <code translate="no">56</code></p></td>
     <td><p>값이 높을수록 그래프의 밀도가 높아져 리콜률(더 관련성 높은 결과 찾기)이 향상될 수 있지만, 메모리 사용량과 구축 시간도 증가합니다. 
대부분의 경우, [10, 100] 범위 내의 값을 설정하는 것을 권장합니다.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>인덱스 구축 과정에서 이 매개변수는 각 노드의 가장 가까운 이웃을 검색할 때 사용되는 후보 풀의 크기를 정의합니다. 그래프에 추가되는 모든 노드에 대해, 알고리즘은 지금까지 발견된 최상의 후보 목록( <code translate="no">search_list_size</code> )을 유지합니다. 이 목록을 더 이상 개선할 수 없게 되면 이웃 검색이 중단됩니다. 이 최종 후보 풀에서 상위 <code translate="no">max_degree</code> 노드가 선택되어 최종 에지를 형성합니다.</p></td>
     <td><p><strong>유형</strong>: 정수
 <strong>범위</strong>: [1, <em>int_max</em>]</p>
<p><strong>기본값</strong>: <code translate="no">100</code></p></td>
     <td><p><code translate="no">search_list_size</code> 값이 클수록 각 노드에 대한 진정한 가장 가까운 이웃을 찾을 가능성이 높아지며, 이는 더 높은 품질의 그래프와 더 나은 검색 성능(리콜)으로 이어질 수 있습니다. 그러나 이는 인덱스 구축 시간이 상당히 길어지는 대가를 치르게 됩니다. 이 값은 항상 <code translate="no">max_degree</code> 이상으로 설정해야 합니다.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>인덱스 생성 중에 그래프에서 자주 액세스되는 부분에 대해 캐싱하기 위해 할당되는 메모리 양을 제어합니다.</p></td>
     <td><p><strong>유형</strong>: Float
 <strong>범위</strong>: [0.0, 0.3)</p>
<p><strong>기본값</strong>: <code translate="no">0.10</code></p></td>
     <td><p>값이 높을수록 캐싱에 더 많은 메모리가 할당되어 디스크 I/O는 크게 줄어들지만 시스템 메모리 소비량은 증가합니다. 값이 낮을수록 캐싱에 사용되는 메모리가 적어지므로 디스크 액세스 필요성이 증가할 수 있습니다.
대부분의 경우, [0.0, 0.3) 범위 내의 값으로 설정하는 것을 권장합니다.</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>압축되지 않은 데이터의 크기에 비해 PQ 코드(데이터 포인트의 압축된 표현)의 크기를 제어합니다.</p></td>
     <td><p><strong>유형</strong>: 부동 소수점
 <strong>범위</strong>: (0.0, 0.25]</p>
<p><strong>기본값</strong>: <code translate="no">0.125</code></p></td>
     <td><p>비율이 높을수록 PQ 코드에 할당되는 메모리 비율이 커져 원본 벡터에 대한 더 많은 정보를 효과적으로 저장함으로써 더 정확한 검색 결과를 얻을 수 있습니다. 그러나 이 경우 더 많은 메모리가 필요하므로 대규모 데이터셋을 처리하는 데 제약이 따릅니다.
 비율을 낮추면 메모리 사용량은 줄어들지만, 더 작은 PQ 코드는 정보를 덜 저장하므로 정확도가 떨어질 수 있습니다. 이 방법은 메모리 제약이 우려되는 시나리오에 적합하며, 더 큰 데이터셋의 인덱싱을 가능하게 할 수 있습니다.</p>
<p>대부분의 경우, 다음 범위 내의 값을 설정하는 것을 권장합니다: (0.0625, 0.25]</p></td>
   </tr>
</table>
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
    </button></h3><p>이 매개변수들은 DISKANN의 검색 수행 방식에 영향을 미칩니다. 이를 조정하면 검색 속도, 지연 시간 및 리소스 사용량에 영향을 줄 수 있습니다.</p>
<div class="alert note">
<p>아래 목록에 있는 ‘ <code translate="no">BeamWidthRatio</code> ’는 Milvus 구성 파일(<code translate="no">milvus.yaml</code>)을 통해서만 설정할 수 있습니다.</p>
<p>아래 목록에 있는 <code translate="no">search_list</code> 는 SDK의 검색 매개변수에서만 구성할 수 있습니다.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>매개변수</p></th>
     <th><p>설명</p></th>
     <th><p>값 범위</p></th>
     <th><p>조정 권장 사항</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>사용 가능한 CPU 코어 수에 비례하여 병렬 디스크 I/O 요청의 최대 개수를 결정함으로써 검색 중 병렬 처리 정도를 제어합니다.</p></td>
     <td><p><strong>유형</strong>: 부동 소수점
 <strong>범위</strong>: [1, max(128 / CPU 수, 16)]</p>
<p><strong>기본값</strong>: <code translate="no">4.0</code></p></td>
     <td><p>값을 높이면 병렬도가 증가하여, 고성능 CPU와 SSD를 갖춘 시스템에서 검색 속도가 빨라질 수 있습니다. 그러나 값을 너무 높게 설정하면 과도한 리소스 경합이 발생할 수 있습니다.
대부분의 경우, [1.0, 4.0] 범위 내의 값을 설정하는 것이 좋습니다.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>검색 작업 중 이 매개변수는 알고리즘이 그래프를 탐색할 때 유지하는 후보 풀의 크기를 결정합니다. 값이 클수록 실제 가장 가까운 이웃을 찾을 확률(리콜률)은 높아지지만, 검색 지연 시간도 증가합니다.</p></td>
     <td><p><strong>유형</strong>: 정수
 <strong>범위</strong>: [1, <em>int_max</em>]</p>
<p><strong>기본값</strong>: <code translate="no">100</code></p></td>
     <td><p>성능과 정확도 간의 적절한 균형을 맞추기 위해, 이 값을 검색하려는 결과 수(top_k)와 같거나 약간 더 크게 설정하는 것이 좋습니다.</p></td>
   </tr>
</table>
