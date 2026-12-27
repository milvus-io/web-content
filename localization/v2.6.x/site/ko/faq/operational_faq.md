---
id: operational_faq.md
summary: Milvus 운영과 관련하여 자주 묻는 질문에 대한 답변을 확인해 보세요.
title: 운영 관련 자주 묻는 질문
---
<h1 id="Operational-FAQ" class="common-anchor-header">운영 관련 자주 묻는 질문<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">QueryNode 위임자(delegator)란 무엇이며, 그 역할은 무엇입니까?</h4><p>컬렉션이 로드되면, 쿼리노드는 메시지 큐에서 전송되는 삽입 및 삭제 메시지를 수신하기 위해 DML 채널을 구독합니다. 이러한 채널을 구독하는 쿼리노드(위임자라고도 함)는 다음을 담당합니다:</p>
<ul>
<li>지속적인 삽입 작업으로 인해 추가 메모리가 필요한 증가 세그먼트를 관리합니다.</li>
<li>삭제 메시지를 수신하여 관련 세그먼트를 보유한 다른 쿼리 노드(QueryNode)로 전달합니다.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">컬렉션의 델리게이터 노드를 식별하는 방법은 무엇입니까?</h4><p>Birdwatcher를 사용합니다.</p>
<p><a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">이 안내에</a> 따라 Birdwatcher를 설치한 후, 다음 명령을 실행하십시오:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">쿼리 노드의 메모리 사용량이 불균형할 경우 어떤 매개변수를 조정할 수 있습니까?</h4><p>때로는 일부 쿼리 노드가 더 많은 RAM을 사용하는 위임자 역할을 수행하기 때문에 쿼리 노드별 메모리 사용량이 달라질 수 있습니다. 위임자의 메모리 사용량이 높은 경우, queryCoord.delegatorMemoryOverloadFactor를 조정하여 봉인된 세그먼트를 다른 노드로 오프로드하고 RAM 사용량을 줄이십시오.</p>
<ul>
<li>기본값은 0.1입니다.</li>
<li>이 값을 높이면(예: 0.3 이상), 시스템이 과부하 상태인 델리게이터에서 더 많은 씰된 세그먼트를 다른 쿼리 노드로 오프로드하여 메모리 사용량을 균형 있게 분배합니다. 또한 값을 1까지 높여 델리게이터 노드에 씰된 세그먼트가 전혀 로드되지 않도록 할 수도 있습니다.</li>
</ul>
<p>클러스터를 재시작하고 싶지 않다면, birdwatcher를 사용하여 milvus 구성을 수정할 수 있습니다:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">컬렉션의 shard_num은 어떻게 설정하나요?</h4><p>모범 사례로, 차원이 768인 벡터로 구성된 컬렉션의 경우, 약 1억 개의 벡터당 최소 1개의 샤드를 사용하는 것이 권장됩니다. 쓰기 부하가 높은 사용 사례의 경우, 약 1억 개의 벡터당 4개의 샤드를 사용하십시오.</p>
<p>예를 들어, 1억 개의 벡터가 있다면 1~4개의 샤드를 사용하고, 5억 개의 벡터가 있다면 5~10개의 샤드를 사용하십시오.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Docker Hub에서 Milvus Docker 이미지를 가져오는 데 실패했다면 어떻게 해야 하나요?</h4><p>Docker Hub에서 Milvus Docker 이미지를 가져오는 데 실패한 경우, 다른 레지스트리 미러를 추가해 보십시오.</p>
<p>중국 본토에 있는 사용자는 <strong>/etc.docker/daemon.json</strong> 파일의 registry-mirrors 배열에 “https://registry.docker-cn.com” URL을 추가할 수 있습니다.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Milvus를 설치하고 실행하는 방법은 Docker뿐인가요?</h4><p>Docker는 Milvus를 배포하는 효율적인 방법이지만, 유일한 방법은 아닙니다. 소스 코드를 통해 Milvus를 배포할 수도 있습니다. 이를 위해서는 Ubuntu(18.04 이상) 또는 CentOS(7 이상) <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">가</a> 필요합니다. 자세한 내용은 <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">소스 코드에서 Milvus 빌드하기를</a> 참조하십시오.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">리콜(recall)에 영향을 미치는 주요 요인은 무엇입니까?</h4><p>리콜은 주로 인덱스 유형과 검색 매개변수의 영향을 받습니다.</p>
<p>FLAT 인덱스의 경우, Milvus는 컬렉션 내에서 100%의 반환율을 보장하며 철저한 스캔을 수행합니다.</p>
<p>IVF 인덱스의 경우, nprobe 매개변수가 컬렉션 내 검색 범위를 결정합니다. nprobe 값을 높이면 검색되는 벡터의 비율과 리콜이 증가하지만, 쿼리 성능은 저하됩니다.</p>
<p>HNSW 인덱스의 경우, ef 매개변수가 그래프 검색의 폭을 결정합니다. ef 값을 높이면 그래프에서 검색되는 노드 수와 리콜률이 증가하지만, 쿼리 성능은 저하됩니다.</p>
<p>자세한 내용은 <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">벡터 인덱싱을</a> 참조하십시오.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">구성 파일을 변경했는데 왜 적용되지 않았나요?</h4><p>Milvus는 실행 중에 구성 파일을 수정하는 기능을 지원하지 않습니다. 구성 파일 변경 사항이 적용되려면 Milvus Docker를 다시 시작해야 합니다.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Milvus가 성공적으로 시작되었는지 어떻게 알 수 있나요?</h4><p>Docker Compose를 사용하여 Milvus를 시작한 경우, ` <code translate="no">docker ps</code> ` 명령을 실행하여 실행 중인 Docker 컨테이너의 수를 확인하고 Milvus 서비스가 올바르게 시작되었는지 확인하십시오.</p>
<p>Milvus 독립 실행형의 경우, 최소 세 개의 Docker 컨테이너가 실행 중인 것을 확인할 수 있어야 합니다. 그중 하나는 Milvus 서비스이고, 나머지 두 개는 etcd 관리 및 스토리지 서비스입니다. 자세한 내용은 <a href="/docs/ko/v2.6.x/install_standalone-docker.md">‘Milvus 독립 실행형 설치’를</a> 참조하십시오.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">로그 파일의 시간이 시스템 시간과 다른 이유는 무엇입니까?</h4><p>이러한 시간 차이는 일반적으로 호스트 머신이 협정 세계시(UTC)를 사용하지 않기 때문입니다.</p>
<p>Docker 이미지 내부의 로그 파일은 기본적으로 UTC를 사용합니다. 호스트 머신이 UTC를 사용하지 않는 경우 이 문제가 발생할 수 있습니다.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">내 CPU가 Milvus를 지원하는지 어떻게 알 수 있나요?</h4><p>Milvus의 연산 작업은 CPU가 SIMD(Single Instruction, Multiple Data) 확장 명령어 세트를 지원하는지에 따라 달라집니다. CPU가 SIMD 확장 명령어 세트를 지원하는지 여부는 Milvus 내 인덱스 구축 및 벡터 유사도 검색에 매우 중요합니다. 사용 중인 CPU가 다음 SIMD 명령어 세트 중 적어도 하나를 지원하는지 확인하십시오:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>lscpu 명령어를 실행하여 사용 중인 CPU가 위에서 언급한 SIMD 명령어 세트를 지원하는지 확인하십시오:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Milvus가 시작 시 ' <code translate="no">illegal instruction</code> ' 오류를 반환하는 이유는 무엇입니까?</h4><p>Milvus를 사용하려면 CPU가 SSE4.2, AVX, AVX2 또는 AVX512 중 하나의 SIMD 명령어 세트를 지원해야 합니다. Milvus가 정상적으로 작동하려면 CPU가 이 중 적어도 하나를 지원해야 합니다. 시작 시 ' <code translate="no">illegal instruction</code> ' 오류가 반환된다면, 사용 중인 CPU가 위의 네 가지 명령어 세트 중 어느 것도 지원하지 않는다는 의미입니다.</p>
<p><a href="/docs/ko/v2.6.x/prerequisite-docker.md">CPU의 SIMD 명령어 세트 지원 여부를</a> 확인하십시오.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Windows에 Milvus를 설치할 수 있나요?</h4><p>네. 소스 코드를 컴파일하거나 바이너리 패키지를 사용하여 Windows에 Milvus를 설치할 수 있습니다.</p>
<p><a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Windows에서</a> Milvus를 설치하는 방법은 <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">‘Windows에서 Milvus 실행’을</a> 참조하십시오.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Windows에서 pymilvus를 설치할 때 오류가 발생했습니다. 어떻게 해야 하나요?</h4><p>다음 명령어를 사용하여 pymilvus를 최신 버전으로 업데이트해 보십시오.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">인터넷에 연결되지 않은 상태에서도 Milvus를 배포할 수 있나요?</h4><p>네. 오프라인 환경에서도 Milvus를 설치할 수 있습니다. 자세한 내용은 <a href="/docs/ko/v2.6.x/install_offline-helm.md">‘오프라인에서 Milvus 설치’를</a> 참조하십시오.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Milvus에서 생성된 로그는 어디에서 확인할 수 있나요?</h4><p>Milvus 로그는 기본적으로 stout(표준 출력)과 stderr(표준 오류)로 출력되지만, 프로덕션 환경에서는 로그를 영구 저장소에 리디렉션할 것을 강력히 권장합니다. 이를 위해 <strong>milvus.yaml</strong> 파일의 ` <code translate="no">log.file.rootPath</code> ` 항목을 수정하십시오. 또한 <code translate="no">milvus-helm</code> 차트를 사용하여 Milvus를 배포하는 경우, 먼저 <code translate="no">--set log.persistence.enabled=true</code> 를 통해 로그 영구 저장을 활성화해야 합니다.</p>
<p>구성을 변경하지 않은 경우, `kubectl logs <pod-name> ` 또는 `docker logs CONTAINER` 명령을 사용하여 로그를 찾을 수도 있습니다.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">세그먼트에 데이터를 삽입하기 전에 인덱스를 생성할 수 있나요?</h4><p>네, 가능합니다. 하지만 각 세그먼트에 인덱싱을 적용하기 전에, 각 배치의 크기가 256MB를 초과하지 않도록 하여 데이터를 배치 단위로 삽입하는 것을 권장합니다.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">여러 Milvus 인스턴스에서 하나의 etcd 인스턴스를 공유할 수 있나요?</h4><p>네, 여러 Milvus 인스턴스에서 하나의 etcd 인스턴스를 공유할 수 있습니다. 이를 위해서는 각 Milvus 인스턴스를 시작하기 전에 해당 구성 파일에서 <code translate="no">etcd.rootPath</code> 값을 인스턴스별로 서로 다른 값으로 변경해야 합니다.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">여러 Milvus 인스턴스에서 하나의 Pulsar 인스턴스를 공유할 수 있나요?</h4><p>네, 여러 Milvus 인스턴스에서 하나의 Pulsar 인스턴스를 공유할 수 있습니다. 이를 위해서는</p>
<ul>
<li>Pulsar 인스턴스에서 멀티테넌시가 활성화된 경우, 각 Milvus 인스턴스마다 별도의 테넌트 또는 네임스페이스를 할당하는 것을 고려해 보십시오. 이를 위해서는 Milvus 인스턴스를 시작하기 전에 각 인스턴스의 구성 파일에서 ` <code translate="no">pulsar.tenant</code> ` 또는 ` <code translate="no">pulsar.namespace</code> `를 인스턴스마다 고유한 값으로 변경해야 합니다.</li>
<li>Pulsar 인스턴스에서 멀티테넌시를 활성화할 계획이 없다면, Milvus 인스턴스를 시작하기 전에 각 인스턴스의 구성 파일에서 <code translate="no">msgChannel.chanNamePrefix.cluster</code> 을 고유한 값으로 변경하는 것을 고려해 보십시오.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">여러 Milvus 인스턴스에서 하나의 MinIO 인스턴스를 공유할 수 있습니까?</h4><p>예, 여러 Milvus 인스턴스에서 하나의 MinIO 인스턴스를 공유할 수 있습니다. 이를 위해서는 각 Milvus 인스턴스를 시작하기 전에 해당 구성 파일에서 ` <code translate="no">minio.rootPath</code> `를 각 인스턴스마다 고유한 값으로 변경해야 합니다.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> 라는 오류 메시지는 어떻게 처리해야 하나요?</h4><p><code translate="no">Illegal uri [example.db]</code> 오류 메시지는 이 연결 유형을 지원하지 않는 이전 버전의 PyMilvus를 사용하여 Milvus Lite에 연결하려고 시도하고 있음을 나타냅니다. 이 문제를 해결하려면 Milvus Lite 연결을 지원하는 버전 2.4.2 이상으로 PyMilvus를 업그레이드하십시오.</p>
<p>다음 명령어를 사용하여 PyMilvus를 업그레이드할 수 있습니다:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">검색/쿼리에서 지정한 <code translate="no">limit</code> 보다 결과가 적은 이유는 무엇인가요?</h4><p>지정한 <code translate="no">limit</code> 보다 적은 수의 결과가 반환되는 데에는 몇 가지 이유가 있습니다:</p>
<ul>
<li><p><strong>데이터 부족</strong>: 컬렉션에 요청한 제한을 충족할 만큼의 엔티티가 충분하지 않을 수 있습니다. 컬렉션의 총 엔티티 수가 제한보다 적다면, 당연히 더 적은 수의 결과가 반환됩니다.</p></li>
<li><p><strong>중복된 기본 키</strong>: 여러 엔티티가 동일한 키를 공유하는 경우, 검색 또는 쿼리 결과에 요청한 수보다 적은 수의 고유한 기본 키가 포함될 수 있습니다. <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">‘중복된 기본 키를 가진 엔티티를 식별하려면 어떻게 해야 합니까?’를</a> 참조하십시오.</p></li>
<li><p><strong>일치 항목 부족</strong>: 검색 필터링 조건이 너무 엄격하여 유사도 임계값을 충족하는 엔티티 수가 적을 수 있습니다. 검색에 설정된 조건이 지나치게 제한적일 경우, 일치하는 엔티티가 충분하지 않아 예상보다 적은 결과가 반환됩니다.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">중복 기본 키를 가진 엔티티를 식별하려면 어떻게 해야 합니까?</h4><p>쿼리 및 벡터 검색 결과에서는 주 키를 공유하는 엔티티가 제외될 수 있습니다. 검색 한도를 늘리거나 쿼리 이터레이터를 사용하여 쿼리 결과를 페이지 단위로 확인하더라도 중복 레코드를 놓칠 수 있습니다.</p>
<p>컬렉션 전체에 대한 감사를 수행하려면 호환되는 <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus Spark 커넥터를</a> 사용하십시오. 먼저, 동일한 Milvus 버전, 커넥터 버전 및 스토리지 구성으로 스캔을 테스트하십시오. 기본 키는 같지만 다른 필드가 다른 두 행을 삽입하고, 스캔 결과가 두 행 모두를 반환하는지 확인하십시오.</p>
<p>대상 컬렉션을 스캔하여 Spark DataFrame으로 가져옵니다. 행을 기본 키별로 그룹화하고, 개수가 1보다 큰 키만 유지한 다음, 해당 키들을 동일한 DataFrame에 조인하여 일치하는 행을 검색합니다. 스캔 결과가 감사하려는 레코드를 모두 포함하는지 확인할 수 없는 경우, 해당 결과를 부분적인 목록으로 간주하십시오.</p>
<p>통합 예제는 <a href="/docs/ko/v2.6.x/integrate_with_spark.md">‘Apache Spark와 Milvus 함께 사용하기’를</a> 참조하십시오.</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. 이 현상의 원인은 무엇이며 어떻게 해결할 수 있나요?</h4><p>이 오류는 Windows 플랫폼에서 Milvus Lite를 사용하려고 할 때 발생합니다. Milvus Lite는 주로 Linux 환경을 위해 설계되었으며 Windows에 대한 네이티브 지원을 제공하지 않을 수 있습니다.</p>
<p>해결 방법은 Linux 환경을 활용하는 것입니다.</p>
<ul>
<li>Linux 기반 운영 체제나 가상 머신을 사용하여 Milvus Lite를 실행하십시오.</li>
<li>이 방법을 사용하면 라이브러리의 종속성 및 기능과의 호환성을 보장할 수 있습니다.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Milvus에서 발생하는 “길이가 최대 길이를 초과함” 오류란 무엇이며, 이를 어떻게 이해하고 해결할 수 있나요?</h4><p>Milvus에서 “길이가 최대 길이를 초과함” 오류는 데이터 요소의 크기가 컬렉션이나 필드에 허용되는 최대 크기를 초과할 때 발생합니다. 다음은 몇 가지 예시와 설명입니다:</p>
<ul>
<li><p>JSON 필드 오류: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>문자열 길이 오류: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>VarChar 필드 오류: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>이러한 오류를 이해하고 해결하려면:</p>
<ul>
<li>Python에서 ` <code translate="no">len(str)</code> `는 바이트 단위의 크기가 아닌 문자 수를 나타낸다는 점을 이해해야 합니다.</li>
<li>VARCHAR 및 JSON과 같은 문자열 기반 데이터 유형의 경우, <code translate="no">len(bytes(str, encoding='utf-8'))</code> 를 사용하여 실제 바이트 단위의 크기를 확인해야 하며, 이는 Milvus가 "max-length"에 사용하는 값입니다.</li>
</ul>
<p>파이썬 예시:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. 이 오류의 원인은 무엇이며 어떻게 해결할 수 있나요?</h4><p>이 오류는 Milvus Lite를 지원하지 않는 이전 버전의 pymilvus를 사용하여 Milvus Lite에 연결하려고 시도하고 있음을 나타냅니다. 이를 해결하려면 pymilvus를 최소 2.4.2 버전으로 업그레이드하십시오. 이 버전은 Milvus Lite 연결을 지원합니다. 업그레이드하려면 다음 명령어를 사용하십시오:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">여전히 궁금한 점이 있으신가요?</h4><p>다음과 같은 방법을 이용하실 수 있습니다:</p>
<ul>
<li>GitHub에서 <a href="https://github.com/milvus-io/milvus/issues">Milvus를</a> 확인해 보세요. 질문도 자유롭게 하고, 아이디어를 공유하며, 다른 분들을 도와주세요.</li>
<li><a href="https://discuss.milvus.io/">Milvus 포럼</a> 이나 <a href="https://discord.com/invite/8uyFbECzPX">Discord 채널에</a> 참여하여 지원을 받고 오픈소스 커뮤니티와 소통해 보세요.</li>
</ul>
