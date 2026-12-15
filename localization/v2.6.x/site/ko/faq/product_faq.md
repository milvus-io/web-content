---
id: product_faq.md
summary: 세계에서 가장 진보된 벡터 데이터베이스에 관한 자주 묻는 질문에 대한 답변을 확인해 보세요.
title: 제품 FAQ
---
<h1 id="Product-FAQ" class="common-anchor-header">제품 FAQ<button data-href="#Product-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="How-much-does-Milvus-cost" class="common-anchor-header">Milvus는 얼마인가요?</h4><p>Milvus는 100% 무료 오픈소스 프로젝트입니다.</p>
<p>Milvus를 실제 운영 또는 배포 목적으로 사용할 때는 <a href="http://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a> 을 준수해 주시기 바랍니다.</p>
<p>Milvus를 개발한 회사인 Zilliz는 자체 분산 인스턴스를 구축하고 유지 관리하기를 원하지 않는 사용자를 위해 완전 관리형 클라우드 버전도 제공합니다. <a href="https://zilliz.com/cloud">Zilliz Cloud는</a> 데이터의 안정성을 자동으로 유지하며, 사용자는 실제 사용한 만큼만 비용을 지불하면 됩니다.</p>
<h4 id="Does-Milvus-support-non-x86-architectures" class="common-anchor-header">Milvus는 x86 이외의 아키텍처를 지원하나요?</h4><p>네, Milvus는 x86 및 ARM 아키텍처를 모두 지원합니다. ARM64 지원은 Docker 이미지, RPM/DEB 패키지, Milvus Lite 등 다양한 배포 옵션을 통해 이용할 수 있습니다.</p>
<p>x86 플랫폼의 경우, 최적의 성능을 얻으려면 CPU가 SSE4.2, AVX, AVX2, AVX512 중 하나의 명령어 세트를 지원해야 합니다. ARM 플랫폼의 경우, Milvus는 Apple M1/M2 칩을 비롯한 ARM64 기반 프로세서 및 기타 ARM64 시스템에서 실행될 수 있습니다.</p>
<h4 id="Where-does-Milvus-store-data" class="common-anchor-header">Milvus는 데이터를 어디에 저장하나요?</h4><p>Milvus는 삽입된 데이터와 메타데이터, 두 가지 유형의 데이터를 처리합니다.</p>
<p>벡터 데이터, 스칼라 데이터 및 컬렉션별 스키마를 포함한 삽입된 데이터는 증분 로그 형태로 영구 저장소에 저장됩니다. Milvus는 <a href="https://min.io/">MinIO</a>, <a href="https://aws.amazon.com/s3/?nc1=h_ls">AWS S3</a>, <a href="https://cloud.google.com/storage?hl=en#object-storage-for-companies-of-all-sizes">Google Cloud Storage</a> (GCS), <a href="https://azure.microsoft.com/en-us/products/storage/blobs">Azure Blob Storage</a>, <a href="https://www.alibabacloud.com/product/object-storage-service">Alibaba Cloud OSS</a> 및 <a href="https://www.tencentcloud.com/products/cos">Tencent Cloud Object Storage</a> (COS)를 포함한 여러 오브젝트 스토리지 백엔드를 지원합니다.</p>
<p>메타데이터는 Milvus 내에서 생성됩니다. 각 Milvus 모듈은 etcd에 저장되는 고유한 메타데이터를 가지고 있습니다.</p>
<h4 id="Why-is-there-no-vector-data-in-etcd" class="common-anchor-header">etcd에는 왜 벡터 데이터가 없나요?</h4><p>etcd는 Milvus 모듈의 메타데이터를 저장하고, MinIO는 엔티티를 저장합니다.</p>
<h4 id="Does-Milvus-support-inserting-and-searching-data-simultaneously" class="common-anchor-header">Milvus는 데이터 삽입과 검색을 동시에 지원합니까?</h4><p>네. 삽입 작업과 쿼리 작업은 서로 독립적인 두 개의 별도 모듈에서 처리됩니다. 클라이언트 관점에서 삽입 작업은 삽입된 데이터가 메시지 큐에 진입하면 완료된 것으로 간주됩니다. 그러나 삽입된 데이터는 쿼리 노드에 로드될 때까지 검색할 수 없습니다. 증분 데이터가 포함된 성장 중인 세그먼트의 경우, Milvus는 세그먼트 크기가 ` <code translate="no">dataCoord.segment.maxSize</code> × <code translate="no">dataCoord.segment.sealProportion</code>`로 계산된 인덱스 생성 임계값에 도달하지 않더라도 효율적인 검색 성능을 보장하기 위해 임시 인덱스를 자동으로 생성합니다. 이 동작은 <a href="https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml#L440">Milvus 구성 파일의</a> ` <code translate="no">queryNode.segcore.interimIndex.enableIndex</code> ` 구성 매개변수를 통해 제어할 수 있습니다. 이 값을 ` <code translate="no">true</code> `로 설정하면 임시 인덱싱이 활성화되고(기본값), ` <code translate="no">false</code> `로 설정하면 비활성화됩니다.</p>
<h4 id="Can-vectors-with-duplicate-primary-keys-be-inserted-into-Milvus" class="common-anchor-header">중복된 기본 키를 가진 벡터를 Milvus에 삽입할 수 있습니까?</h4><p>네. 표준 <a href="/docs/ko/v2.6.x/insert-update-delete.md">삽입</a> 작업은 기본 키가 이미 존재하는지 확인하지 않습니다. 기존 키를 가진 엔티티를 삽입하면 동일한 키를 가진 또 다른 엔티티가 생성될 수 있습니다.</p>
<h4 id="When-vectors-with-duplicate-primary-keys-are-inserted-does-Milvus-treat-it-as-an-update-operation" class="common-anchor-header">중복된 기본 키를 가진 벡터가 삽입될 때, Milvus는 이를 업데이트 작업으로 처리합니까?</h4><p>표준 삽입(insert)은 새로운 엔티티를 추가합니다. 기본 키를 사용하여 기존 엔티티를 업데이트하려면 <a href="/docs/ko/v2.6.x/upsert-entities.md">upsert를</a> 사용하십시오.</p>
<p>컬렉션에 이미 존재하는 중복 키를 확인하려면 <a href="/docs/ko/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">‘중복 기본 키를 가진 엔티티를 식별하는 방법’을</a> 참조하십시오 <a href="/docs/ko/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">.</a></p>
<h4 id="What-is-the-maximum-length-of-self-defined-entity-primary-keys" class="common-anchor-header">사용자 정의 엔티티 기본 키의 최대 길이는 얼마입니까?</h4><p>엔티티 기본 키는 0 이상인 64비트 정수여야 합니다.</p>
<h4 id="What-is-the-maximum-amount-of-data-that-can-be-added-per-insert-operation" class="common-anchor-header">삽입 작업당 추가할 수 있는 데이터의 최대 용량은 얼마입니까?</h4><p>삽입 작업의 크기는 1,024 MB를 초과해서는 안 됩니다. 이는 gRPC에서 부과하는 제한입니다.</p>
<h4 id="Does-collection-size-impact-query-performance-when-searching-in-a-specific-partition" class="common-anchor-header">특정 파티션에서 검색할 때 컬렉션 크기가 쿼리 성능에 영향을 미치나요?</h4><p>아니요. 검색 시 파티션을 지정하면 Milvus는 지정된 파티션만 검색합니다.</p>
<h4 id="Does-Milvus-need-to-load-the-entire-collection-when-partitions-are-specified-for-a-search" class="common-anchor-header">검색 시 파티션을 지정하면 Milvus가 컬렉션 전체를 로드해야 합니까?</h4><p>검색에 필요한 데이터에 따라 다릅니다. 검색 결과에 포함될 가능성이 있는 모든 파티션은 검색 전에 로드되어야 합니다.</p>
<ul>
<li>예를 들어, 특정 파티션만 검색하려는 경우 전체를 로드할 필요는 없습니다. ` <code translate="no">load_partition()</code> `를 호출하여 대상 파티션을 로드한 <em>다음</em>, ` <code translate="no">search()</code> ` 메서드 호출 시 해당 파티션을 지정하십시오.</li>
<li>모든 파티션을 검색하려는 경우, ` <code translate="no">load_collection()</code> `를 호출하여 모든 파티션을 포함한 전체 컬렉션을 로드하십시오.</li>
<li>검색 전에 컬렉션이나 특정 파티션을 불러오는 데 실패하면 Milvus는 오류를 반환합니다.</li>
</ul>
<h4 id="Can-indexes-be-created-after-inserting-vectors" class="common-anchor-header">벡터를 삽입한 후에도 인덱스를 생성할 수 있습니까?</h4><p>예. 이전에 <code translate="no">create_index()</code> 를 통해 컬렉션에 대한 인덱스가 구축된 경우, Milvus는 이후에 삽입되는 벡터에 대해 자동으로 인덱스를 구축합니다. 그러나 Milvus는 새로 삽입된 벡터가 전체 세그먼트를 채울 때까지 인덱스를 구축하지 않으며, 새로 생성된 인덱스 파일은 이전 파일과 별도로 관리됩니다.</p>
<h4 id="How-are-the-FLAT-and-IVFFLAT-indexes-different" class="common-anchor-header">FLAT 인덱스와 IVF_FLAT 인덱스는 어떻게 다른가요?</h4><p>IVF_FLAT 인덱스는 벡터 공간을 리스트 클러스터로 나눕니다. 기본 리스트 값인 16,384를 사용할 경우, Milvus는 대상 벡터와 16,384개 클러스터의 중심점 간의 거리를 비교하여 가장 가까운 클러스터를 반환합니다. 그런 다음 Milvus는 대상 벡터와 선택된 클러스터 내 벡터들 간의 거리를 비교하여 가장 가까운 벡터들을 구합니다. IVF_FLAT과 달리, FLAT은 대상 벡터와 다른 모든 벡터 간의 거리를 직접 비교합니다.</p>
<p>벡터의 총 개수가 nlist와 대략 같을 때는 계산 요구 사항 및 검색 성능 측면에서 IVF_FLAT과 FLAT 간의 차이가 거의 없습니다. 그러나 벡터의 개수가 nlist의 2배 이상으로 증가하면 IVF_FLAT이 성능 면에서 우위를 보이기 시작합니다.</p>
<p>자세한 내용은 <a href="/docs/ko/v2.6.x/index.md">벡터 인덱스를</a> 참조하십시오.</p>
<h4 id="How-does-Milvus-flush-data" class="common-anchor-header">Milvus는 데이터를 어떻게 플러시합니까?</h4><p>Milvus는 삽입된 데이터가 메시지 큐에 수집되면 성공을 반환합니다. 그러나 데이터는 아직 디스크에 플러시되지 않은 상태입니다. 그 후 Milvus의 데이터 노드는 메시지 큐에 있는 데이터를 증분 로그 형태로 영구 저장소에 기록합니다. ` <code translate="no">flush()</code> `가 호출되면, 데이터 노드는 메시지 큐에 있는 모든 데이터를 즉시 영구 저장소에 기록하도록 강제됩니다.</p>
<h4 id="What-is-normalization-Why-is-normalization-needed" class="common-anchor-header">정규화란 무엇입니까? 정규화가 필요한 이유는 무엇입니까?</h4><p>정규화란 벡터의 노름이 1이 되도록 변환하는 과정을 말합니다. 내적을 사용하여 벡터 유사도를 계산하려면 벡터를 정규화해야 합니다. 정규화 후, 내적은 코사인 유사도와 동일해집니다.</p>
<p>자세한 내용은 <a href="https://en.wikipedia.org/wiki/Unit_vector">위키백과를</a> 참조하십시오.</p>
<h4 id="Why-do-Euclidean-distance-L2-and-inner-product-IP-return-different-results" class="common-anchor-header">유클리드 거리(L2)와 내적(IP)이 서로 다른 결과를 반환하는 이유는 무엇인가요?</h4><p>정규화된 벡터의 경우, 유클리드 거리(L2)는 수학적으로 내적(IP)과 동등합니다. 이러한 유사도 측정 기준이 서로 다른 결과를 반환한다면, 벡터가 정규화되었는지 확인해 보십시오.</p>
<h4 id="Is-there-a-limit-to-the-total-number-of-collections-and-partitions-in-Milvus" class="common-anchor-header">Milvus에서 컬렉션과 파티션의 총 개수에 제한이 있나요?</h4><p>네. Milvus 인스턴스당 최대 65,535개의 컬렉션을 생성할 수 있습니다. 기존 컬렉션 수를 계산할 때 Milvus는 샤드와 파티션이 포함된 모든 컬렉션을 집계합니다.</p>
<p>예를 들어, 이미 100개의 컬렉션을 생성했다고 가정해 봅시다. 이 중 60개 컬렉션에는 2개의 샤드와 4개의 파티션이 있고, 나머지 40개 컬렉션에는 1개의 샤드와 12개의 파티션이 있다고 가정합니다. 현재 컬렉션 수는 다음과 같이 계산할 수 있습니다:</p>
<pre><code translate="no">60 * 2 * 4 + 40 * 1 * 12 = 960
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-do-I-get-fewer-than-k-vectors-when-searching-for-topk-vectors" class="common-anchor-header"><code translate="no">topk</code> 벡터를 검색할 때 k개보다 적은 수의 벡터가 반환되는 이유는 무엇입니까?</h4><p>Milvus가 지원하는 인덱스 중 IVF_FLAT과 IVF_SQ8은 k-means 클러스터링 방법을 구현합니다. 데이터 공간은 <code translate="no">nlist</code> 개의 클러스터로 나뉘며, 삽입된 벡터들은 이 클러스터들에 분산됩니다. 그런 다음 Milvus는 <code translate="no">nprobe</code> 개 가장 가까운 클러스터를 선택하고, 대상 벡터와 선택된 클러스터 내 모든 벡터 간의 거리를 비교하여 최종 결과를 반환합니다.</p>
<p><code translate="no">nlist</code> 와 <code translate="no">topk</code> 가 크고 nprobe가 작을 경우, nprobe 클러스터에 포함된 벡터의 수가 <code translate="no">k</code> 보다 적을 수 있습니다. 따라서 <code translate="no">topk</code> 개의 가장 가까운 벡터를 검색할 때 반환되는 벡터의 수는 <code translate="no">k</code> 보다 적습니다.</p>
<p>이를 방지하려면 <code translate="no">nprobe</code> 값을 더 크게 설정하고, <code translate="no">nlist</code> 및 <code translate="no">k</code> 값을 더 작게 설정해 보십시오.</p>
<p>자세한 내용은 <a href="/docs/ko/v2.6.x/index.md">벡터 인덱스</a> ( <a href="/docs/ko/v2.6.x/index.md">Vector Index</a> )를 참조하십시오.</p>
<h4 id="What-is-the-maximum-vector-dimension-supported-in-Milvus" class="common-anchor-header">Milvus에서 지원하는 최대 벡터 차원은 얼마입니까?</h4><p>Milvus는 기본적으로 최대 32,768차원의 벡터를 처리할 수 있습니다. <code translate="no">Proxy.maxDimension</code> 의 값을 늘리면 더 큰 차원의 벡터를 처리할 수 있습니다.</p>
<h4 id="Does-Milvus-support-Apple-M1-CPU" class="common-anchor-header">Milvus는 Apple M1 CPU를 지원하나요?</h4><p>예, Milvus는 Apple M1/M2 CPU 및 기타 Apple Silicon 프로세서를 지원합니다. Docker 이미지, RPM/DEB 패키지 및 Milvus Lite를 통해 ARM64를 지원하므로 M1, M2 및 최신 프로세서를 포함한 Apple Silicon 칩과 호환됩니다.</p>
<h4 id="What-data-types-does-Milvus-support-on-the-primary-key-field" class="common-anchor-header">Milvus는 기본 키 필드에서 어떤 데이터 유형을 지원하나요?</h4><p>현재 릴리스에서 Milvus는 INT64와 문자열을 모두 지원합니다.</p>
<h4 id="Is-Milvus-scalable" class="common-anchor-header">Milvus는 확장성이 있나요?</h4><p>네. Kubernetes의 Helm 차트를 통해 여러 노드로 구성된 Milvus 클러스터를 배포할 수 있습니다. 자세한 내용은 <a href="/docs/ko/v2.6.x/scaleout.md">확장 가이드를</a> 참조하십시오.</p>
<h4 id="What-are-growing-segment-and-sealed-segment" class="common-anchor-header">'성장 세그먼트(growing segment)'와 '봉인된 세그먼트(sealed segment)'란 무엇인가요?</h4><p>검색 요청이 들어오면 Milvus는 증분 데이터와 과거 데이터를 모두 검색합니다. 증분 데이터는 최근 업데이트된 데이터로, 그로잉 세그먼트에 저장됩니다. 이 데이터는 임계값에 도달하여 오브젝트 스토리지에 영구 저장되기 전까지 메모리에 버퍼링되며, 이를 위해 더 효율적인 인덱스가 구축됩니다. 반면, 히스토리 데이터는 한동안 지난 업데이트된 데이터입니다. 이 데이터는 오브젝트 스토리지에 영구 저장된 씰드 세그먼트에 있습니다. 증분 데이터와 이력 데이터는 함께 검색을 위한 전체 데이터 세트를 구성합니다. 이러한 설계 덕분에 Milvus로 수집된 모든 데이터는 즉시 검색이 가능합니다. Milvus Distributed의 경우, 방금 수집된 레코드가 검색 결과에 언제 표시될지 결정하는 더 복잡한 요소들이 있습니다. 이에 대한 자세한 <a href="https://milvus.io/docs/tune_consistency.md">내용은 일관성 수준에서</a> 확인하십시오.</p>
<h4 id="Is-Milvus-available-for-concurrent-search" class="common-anchor-header">Milvus에서 동시 검색이 가능한가요?</h4><p>네. 동일한 컬렉션에 대한 쿼리의 경우, Milvus는 증분 데이터와 이력 데이터를 동시에 검색합니다. 그러나 서로 다른 컬렉션에 대한 쿼리는 순차적으로 수행됩니다. 이력 데이터는 데이터셋의 규모가 매우 방대할 수 있으므로, 이력 데이터에 대한 검색은 상대적으로 더 많은 시간이 소요되며 본질적으로 순차적으로 수행됩니다.</p>
<h4 id="Why-does-the-data-in-MinIO-remain-after-the-corresponding-collection-is-dropped" class="common-anchor-header">해당 컬렉션이 삭제된 후에도 MinIO의 데이터가 남아 있는 이유는 무엇입니까?</h4><p>MinIO의 데이터는 데이터 롤백의 편의를 위해 일정 기간 동안 유지되도록 설계되었습니다.</p>
<h4 id="Does-Milvus-support-message-engines-other-than-Pulsar" class="common-anchor-header">Milvus는 Pulsar 이외의 메시지 엔진도 지원하나요?</h4><p>네. Milvus 2.1.0에서는 Kafka를 지원합니다.</p>
<h4 id="Whats-the-difference-between-a-search-and-a-query" class="common-anchor-header">검색과 쿼리의 차이점은 무엇입니까?</h4><p>Milvus에서 벡터 유사도 검색은 유사도 계산과 벡터 인덱스 가속화를 기반으로 벡터를 검색합니다. 벡터 유사도 검색과 달리, 벡터 쿼리는 부울 표현식을 기반으로 한 스칼라 필터링을 통해 벡터를 검색합니다. 부울 표현식은 스칼라 필드나 기본 키 필드를 기준으로 필터링하며, 필터 조건에 맞는 모든 결과를 반환합니다. 쿼리에서는 유사도 메트릭이나 벡터 인덱스가 사용되지 않습니다.</p>
<h4 id="Why-does-a-float-vector-value-have-a-precision-of-7-decimal-digits-in-Milvus" class="common-anchor-header">Milvus에서 부동소수점 벡터 값의 정밀도가 소수점 이하 7자리인 이유는 무엇인가요?</h4><p>Milvus는 벡터를 Float32 배열로 저장하는 것을 지원합니다. Float32 값의 정밀도는 소수점 이하 7자리입니다. 1.3476964684980388과 같은 Float64 값의 경우에도 Milvus는 이를 1.347696으로 저장합니다. 따라서 Milvus에서 이러한 벡터를 검색할 때, Float64 값의 정밀도는 손실됩니다.</p>
<h4 id="How-does-Milvus-handle-vector-data-types-and-precision" class="common-anchor-header">Milvus는 벡터 데이터 유형과 정밀도를 어떻게 처리하나요?</h4><p>Milvus는 Binary, Float32, Float16 및 BFloat16 벡터 유형을 지원합니다.</p>
<ul>
<li>Binary 벡터: 이진 데이터를 0과 1의 시퀀스로 저장하며, 이미지 처리 및 정보 검색에 사용됩니다.</li>
<li>Float32 벡터: 소수점 이하 약 7자리의 정밀도를 갖는 기본 저장 방식입니다. Float64 값도 Float32 정밀도로 저장되므로, 검색 시 정밀도 손실이 발생할 수 있습니다.</li>
<li>Float16 및 BFloat16 벡터: 정밀도와 메모리 사용량을 줄여줍니다. Float16은 대역폭과 저장 용량이 제한된 애플리케이션에 적합하며, BFloat16은 범위와 효율성의 균형을 맞추어 정확도에 큰 영향을 주지 않으면서 계산 요구 사항을 줄이기 위해 딥 러닝에서 흔히 사용됩니다.</li>
</ul>
<h4 id="Does-Milvus-support-specifying-default-values-for-scalar-or-vector-fields" class="common-anchor-header">Milvus는 스칼라 또는 벡터 필드에 대한 기본값 지정을 지원합니까?</h4><p>현재 Milvus 2.4.x는 스칼라 또는 벡터 필드에 대한 기본값 지정을 지원하지 않습니다. 이 기능은 향후 릴리스에서 제공될 예정입니다.</p>
<h4 id="Is-storage-space-released-right-after-data-deletion-in-Milvus" class="common-anchor-header">Milvus에서 데이터를 삭제하면 저장 공간이 즉시 해제되나요?</h4><p>아니요, Milvus에서 데이터를 삭제하더라도 저장 공간이 즉시 해제되지는 않습니다. 데이터를 삭제하면 엔티티가 “논리적으로 삭제됨”으로 표시되지만, 실제 공간이 즉시 확보되지는 않을 수 있습니다. 그 이유는 다음과 같습니다.</p>
<ul>
<li><strong>압축</strong>(<strong>Compaction</strong>): Milvus는 백그라운드에서 자동으로 데이터를 압축합니다. 이 프로세스는 작은 데이터 세그먼트를 더 큰 세그먼트로 병합하고, 논리적으로 삭제된 데이터(삭제 대상으로 표시된 엔티티)나 유효 기간(TTL)이 만료된 데이터를 제거합니다. 그러나 압축 과정에서는 새로운 세그먼트를 생성하는 동시에 기존 세그먼트를 “Dropped” 상태로 표시합니다.</li>
<li><strong>가비지 컬렉션</strong>: 가비지 컬렉션(GC)이라고 하는 별도의 프로세스가 주기적으로 이러한 “Dropped” 세그먼트를 제거하여, 해당 세그먼트가 차지하던 저장 공간을 확보합니다. 이는 저장 공간을 효율적으로 사용하도록 보장하지만, 삭제와 공간 회수 사이에 약간의 지연이 발생할 수 있습니다.</li>
</ul>
<h4 id="Can-I-see-inserted-deleted-or-upserted-data-immediately-after-the-operation-without-waiting-for-a-flush" class="common-anchor-header">플러시 작업을 기다리지 않고도 작업 직후 삽입, 삭제 또는 업서트된 데이터를 즉시 확인할 수 있습니까?</h4><p>네, Milvus에서는 스토리지-컴퓨팅 분리 아키텍처 덕분에 데이터 가시성이 플러시 작업과 직접적으로 연동되지 않습니다. 일관성 수준을 사용하여 데이터 가독성을 관리할 수 있습니다.</p>
<p>일관성 수준을 선택할 때는 일관성과 성능 간의 상충 관계를 고려해야 합니다. 즉각적인 가시성이 필요한 작업의 경우 “Strong” 일관성 수준을 사용하십시오. 더 빠른 쓰기 성능을 원한다면 일관성 수준을 낮추는 것을 우선시하십시오(데이터가 즉시 표시되지 않을 수 있음). 자세한 내용은 <a href="/docs/ko/v2.6.x/tune_consistency.md">일관성</a>( <a href="/docs/ko/v2.6.x/tune_consistency.md">Consistency</a>)을 참조하십시오.</p>
<h4 id="After-enabling-the-partition-key-feature-what-is-the-default-value-of-numpartitions-in-Milvus-and-why" class="common-anchor-header">파티션 키 기능을 활성화한 후, Milvus에서 ` <code translate="no">num_partitions</code> `의 기본값은 무엇이며, 그 이유는 무엇인가요?</h4><p>파티션 키 기능이 활성화되면 Milvus에서 ` <code translate="no">num_partitions</code> `의 기본값은 ` <code translate="no">16</code>`로 설정됩니다. 이 기본값은 안정성과 성능을 고려하여 선택되었습니다. 필요에 따라 ` <code translate="no">create_collection</code> ` 함수에서 ` <code translate="no">num_partitions</code> ` 값을 지정하여 조정할 수 있습니다.</p>
<h4 id="Is-there-a-maximum-length-limit-for-scalar-filtering-expressions" class="common-anchor-header">스칼라 필터링 표현식에는 최대 길이 제한이 있습니까?</h4><p>예, 스칼라 필터링 표현식의 최대 길이는 <code translate="no">milvus.yaml</code> 구성 파일에 정의된 RPC 전송 제한에 의해 제한됩니다. 구체적으로, 이 제한은 proxy 섹션의 <code translate="no">serverMaxRecvSize</code> 매개변수로 설정됩니다:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>기본적으로 각 RPC 요청의 최대 크기는 64MB입니다. 따라서 처리가 성공적으로 이루어지려면 필터링 표현식의 길이가 이 제한보다 짧아야 합니다.</p>
<h4 id="When-performing-a-bulk-vector-search-how-many-vectors-can-be-specified-at-once-Is-there-a-limit" class="common-anchor-header">대량 벡터 검색을 수행할 때 한 번에 몇 개의 벡터를 지정할 수 있습니까? 제한이 있습니까?</h4><p>예, 대량 벡터 검색에서 지정할 수 있는 벡터의 수는 <code translate="no">milvus.yaml</code> 구성 파일에 정의된 RPC 전송 크기에 의해 제한됩니다. 이 제한은 proxy 섹션의 <code translate="no">serverMaxRecvSize</code> 매개변수에 의해 결정됩니다:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>기본적으로 각 RPC 요청의 최대 크기는 64MB입니다. 따라서 성공적인 실행을 보장하려면 차원 데이터 및 메타데이터를 포함한 입력 벡터의 총 크기가 이 제한보다 작아야 합니다.</p>
<h4 id="How-can-I-get-all-the-unique-value-of-a-given-scalar-field-from-a-collection" class="common-anchor-header">컬렉션에서 주어진 스칼라 필드의 모든 고유 값을 어떻게 얻을 수 있나요?</h4><p>현재 이를 달성할 수 있는 직접적인 방법은 없습니다. 해결책으로, query_iterator를 사용하여 특정 필드의 모든 값을 가져온 다음, 수동으로 중복 제거를 수행하는 것을 권장합니다. Milvus 2.6에서는 이 기능에 대한 직접적인 지원을 추가할 계획입니다. query_iterator 사용 예시:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># set up iterator</span>
iterator = client.query_iterator(
    collection_name=<span class="hljs-string">&quot;demo_collection&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;target&quot;</span>]
)
<span class="hljs-comment"># do iteration and store target values into value_set </span>
value_set = <span class="hljs-built_in">set</span>()
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    res = iterator.<span class="hljs-built_in">next</span>()
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(res) == <span class="hljs-number">0</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;query iteration finished, close&quot;</span>)
        iterator.close()
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(res)):
        value_set.add(res[i][<span class="hljs-string">&quot;target&quot;</span>])

<span class="hljs-comment"># value_set will contain unique values for target column    </span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-are-the-limitations-of-using-dynamic-fields-For-example-are-there-size-limits-modification-methods-or-indexing-restrictions" class="common-anchor-header">동적 필드 사용 시 어떤 제한 사항이 있나요? 예를 들어, 크기 제한, 수정 방법 또는 인덱싱 제한이 있나요?</h4><p>동적 필드는 내부적으로 JSON 필드로 표현되며, 크기 제한은 65,536바이트입니다. 업서트(upsert) 수정 기능을 지원하므로 필드를 추가하거나 업데이트할 수 있습니다. 그러나 Milvus 2.5.1 기준, 동적 필드는 인덱싱을 지원하지 않습니다. JSON에 대한 인덱스 추가 기능은 향후 릴리스에서 도입될 예정입니다.</p>
<h4 id="Does-Milvus-support-schema-changes" class="common-anchor-header">Milvus는 스키마 변경을 지원하나요?</h4><p>Milvus 2.5.0 버전 기준, 스키마 변경은 ` <code translate="no">mmap</code> ` 매개변수와 같은 속성 조정과 같은 특정 수정으로 제한됩니다. 또한 사용자는 `varchar` 필드의 ` <code translate="no">max_length</code> ` 및 `array` 필드의 ` <code translate="no">max_capacity</code> `을 수정할 수 있습니다. 그러나 향후 릴리스에서는 스키마 내 필드 추가 또는 제거 기능이 도입될 예정이며, 이를 통해 Milvus 내 스키마 관리의 유연성이 향상될 것입니다.</p>
<h4 id="Does-modifying-maxlength-for-VarChar-require-data-reorganization" class="common-anchor-header">VarChar의 max_length를 수정할 때 데이터 재구성이 필요한가요?</h4><p>아니요, VarChar 필드의 ` <code translate="no">max_length</code> `을 수정한다고 해서 압축(compaction)이나 재구성(reorganization)과 같은 데이터 재구성이 반드시 필요한 것은 아닙니다. 이 조정은 주로 해당 필드에 삽입되는 새로운 데이터에 대한 유효성 검사 기준을 업데이트할 뿐, 기존 데이터에는 영향을 미치지 않습니다. 따라서 이 변경 사항은 경량 작업으로 간주되며 시스템에 상당한 오버헤드를 유발하지 않습니다.</p>
<h4 id="Still-have-questions" class="common-anchor-header">아직도 궁금한 점이 있으신가요?</h4><p>다음과 같은 방법을 이용하실 수 있습니다:</p>
<ul>
<li>GitHub에서 <a href="https://github.com/milvus-io/milvus/issues">Milvus를</a> 확인해 보세요. 질문을 올리거나, 아이디어를 공유하고, 다른 분들을 도와주실 수 있습니다.</li>
<li><a href="https://discord.com/invite/8uyFbECzPX">Discord 채널에</a> 가입하여 지원을 받고 오픈소스 커뮤니티와 소통해 보세요.</li>
</ul>
