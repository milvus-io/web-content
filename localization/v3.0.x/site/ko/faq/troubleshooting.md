---
id: troubleshooting.md
summary: >-
  Milvus 3.0의 일반적인 부팅 오류, Woodpecker WAL, StreamingNode, 메모리/mmap, RBAC, etcd,
  MinIO 및 API 오류를 진단하고 해결합니다.
title: 문제 해결
---
<h1 id="Troubleshooting" class="common-anchor-header">문제 해결<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>이 페이지에는 Milvus를 배포하고 운영할 때 발생하는 일반적인 문제와 진단 명령어, 검증된 구성 키, 오류 코드 참조 정보가 나열되어 있습니다. 이 페이지에 소개된 문제는 다음과 같은 범주로 분류됩니다:</p>
<ul>
<li><a href="#boot-issues">부팅 문제</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Woodpecker WAL 및 StreamingNode 문제</a></li>
<li><a href="#memory-oom-and-mmap-tuning">메모리, OOM 및 mmap 조정</a></li>
<li><a href="#authentication-and-rbac-issues">인증 및 RBAC 문제</a></li>
<li><a href="#runtime-issues">런타임 문제</a></li>
<li><a href="#api-issues">API 문제</a></li>
<li><a href="#etcd-crash-issues">etcd 충돌 문제</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO 및 객체 스토리지 연결</a></li>
<li><a href="#common-error-codes">일반적인 오류 코드</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">부팅 문제<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>부팅 오류는 대개 치명적이며, 초기화 과정에서 Milvus 컨테이너나 포드가 종료되게 합니다. 먼저 시작 로그를 확인하십시오:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">비루트(non-root) 컨테이너 볼륨 권한<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 컨테이너 이미지는 비루트 <code translate="no">milvus:milvus</code> 사용자로 실행되며, 로컬 상태를 <code translate="no">/var/lib/milvus</code> ( <code translate="no">localStorage.path</code> 포함, 기본값은 <code translate="no">/var/lib/milvus/data/</code>)에 기록합니다. 바인드 마운트된 호스트 디렉터리나 PersistentVol의 소유자가 <code translate="no">root</code> 이며 컨테이너 사용자에게 쓰기 권한이 없는 경우, <code translate="no">permission denied</code> 오류로 인해 시작이 실패합니다.</p>
<p>볼륨 권한 오류를 해결하려면:</p>
<ol>
<li><p>Docker 바인드 마운트의 경우, Milvus를 시작하기 전에 호스트 데이터 디렉터리에 대한 소유권 또는 쓰기 권한을 부여하십시오:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Kubernetes Helm 배포의 경우, <code translate="no">values.yaml</code> 에서 <code translate="no">securityContext.fsGroup</code> (클러스터 정책에 따라 필요한 경우 <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code> 도 포함)을 설정하여 마운트된 PersistentVolume에 <code translate="no">milvus</code> 프로세스가 쓰기 권한을 가질 수 있도록 하십시오.</p></li>
<li><p><code translate="no">localStorage.path</code> 가 <strong>절대</strong> 파일 시스템 경로인지 확인하십시오( <a href="/docs/ko/configure_localstorage.md">localStorage 관련 구성</a> 참조). <code translate="no">localStorage.path</code> 가 비어 있거나 상대 경로인 경우 Milvus는 시작을 거부합니다.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">시작 시 etcd 인증 불일치<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0에서 <code translate="no">etcd.auth.enabled</code> 의 기본값은 <code translate="no">true</code> 이며, <code translate="no">etcd.auth.userName</code> 및 <code translate="no">etcd.auth.password</code> 의 기본값은 <code translate="no">etcdadmin</code> 입니다( <a href="/docs/ko/configure_etcd.md">etcd 관련 구성</a> 참조). 인증이 활성화되지 않은 외부 etcd 클러스터에서 Milvus를 실행하거나, <code translate="no">etcd.auth.enabled</code> 가 <code translate="no">true</code> 로 유지된 상태에서 자격 증명을 지우면 시작에 실패하거나 다음 오류와 함께 패닉 상태가 발생합니다:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>이 문제를 해결하려면:</p>
<ul>
<li>외부 etcd 클러스터에서 인증을 강제하지 않는 경우, <code translate="no">user.yaml</code> 또는 <code translate="no">milvus.yaml</code> 에서 <code translate="no">etcd.auth.enabled: false</code> 를 설정하십시오.</li>
<li>외부 etcd 클러스터에서 인증을 적용하는 경우, <code translate="no">etcd.auth.userName</code> 및 <code translate="no">etcd.auth.password</code> 값(또는 환경 변수 <code translate="no">etcd_auth_userName</code> 및 <code translate="no">etcd_auth_password</code>)을 일치하도록 구성하십시오.</li>
<li>내장형 etcd(<code translate="no">etcd.use.embed: true</code>)는 인증을 지원하지 않습니다. 내장형 etcd가 활성화된 경우 Milvus는 경고 로그를 기록하며 <code translate="no">etcd.auth.enabled</code> 를 자동으로 비활성화합니다.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Woodpecker WAL 및 StreamingNode 관련 문제<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x는 <a href="/docs/ko/woodpecker.md">Woodpecker를</a> 기본 클라우드 네이티브 WAL(Write-Ahead Log)로 사용하고, <code translate="no">streamingNode</code> 를 통해 추가 및 테일 읽기 기능을 제공합니다. 아키텍처 및 매개변수 세부 정보는 <a href="/docs/ko/mqtype-overview.md">메시지 큐 개요와</a> <a href="/docs/ko/configure_streamingnode.md">streamingNode 관련 구성을</a> 참조하십시오.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">클러스터 모드에서 Woodpecker 로컬 스토리지 거부<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>분산(클러스터) 배포 환경에서는 노드 간에 로컬 파일 시스템을 공유할 수 없습니다. <code translate="no">woodpecker.storage.type: local</code> 를 사용하여 클러스터 배포를 시작하면 시작 시 다음과 같은 오류로 인해 시스템이 중단됩니다:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>이 오류를 해결하려면:</p>
<ul>
<li>분산 배포의 경우 <code translate="no">woodpecker.storage.type: minio</code> (기본값, S3/MinIO 객체 스토리지 기반) 또는 <code translate="no">woodpecker.storage.type: service</code> (전용 Woodpecker 로그 스토어 포드)를 설정하십시오.</li>
<li><code translate="no">woodpecker.storage.type: local</code> 을 사용하는 독립형 배포의 경우, <code translate="no">woodpecker.storage.rootPath: default</code> ( <code translate="no">&lt;localStorage.path&gt;/wp</code> 로 연결됨)을 그대로 두거나 시작 전에 사용자 지정 디렉터리를 미리 생성하십시오.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpecker 쓰기 타임아웃 및 메시지 크기 제한<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>WAL 추가 중 쓰기 작업이 타임아웃되거나 실패하는 경우:</p>
<ul>
<li>클라이언트 측 그룹 커밋 제한을 확인하십시오: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (기본값 <code translate="no">2000000</code> 바이트 / 2 MB)는 병합된 단일 WAL 추가 배치의 총 페이로드 크기를 제한하며, <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (기본값 <code translate="no">1000</code>)는 해당 배치에 포함될 수 있는 추가 횟수를 제한합니다. 두 제한 중 하나에 도달하면 배치는 하나의 요청으로 플러시됩니다.</li>
<li>서비스 모드에서는 Woodpecker 로그스토어 포드의 상태, etcd 연결 가능성(<code translate="no">woodpecker.meta.type: etcd</code>), 클라이언트 타임아웃 설정(<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, 기본값 <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, 기본값 <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, 기본값 <code translate="no">3</code>)을 확인하십시오.</li>
<li>저장소 용량이 증가하거나 압축이 실패할 경우 로그스토어 압축 부하를 확인하십시오(<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, 기본값 <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, 기본값 <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">StreamingNode 연결 및 타임틱 정지<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">11</code> (<code translate="no">time tick long delay</code>) 또는 <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>)와 같은 오류는 <code translate="no">streamingNode</code> 가 WAL에 데이터를 추가하거나 채널 타임스탬프를 진전시킬 수 없음을 나타냅니다:</p>
<ol>
<li><code translate="no">streamingNode</code> 포드 로그를 확인하고, Proxy 및 QueryNode 포드에서 <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) 포트에 접속할 수 있는지 확인하십시오.</li>
<li>gRPC 메시지 제한(<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> 및 <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, 둘 다 기본값은 <code translate="no">268435456</code> 바이트 / 256 MiB)이 워크로드 및 Proxy 설정과 일치하는지 확인하십시오.</li>
<li>로그에서 WAL 밸런서의 상태를 확인하고 <code translate="no">streaming.walBalancer.*</code> 매개변수를 검토하십시오( <a href="/docs/ko/configure_streaming.md">스트리밍 관련 구성</a> 참조).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">메모리, OOM 및 mmap 튜닝<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>메모리 부족으로 인한 종료(Kubernetes의<code translate="no">OOMKilled</code> ), 오류 코드 <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) 또는 오류 코드 <code translate="no">605</code> (<code translate="no">segment request resource failed</code>)는 로드된 컬렉션이 사용 가능한 QueryNode 또는 DataNode RAM을 초과할 때 발생합니다.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">메모리 매핑(mmap) 활성화<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0에서 <code translate="no">queryNode.mmap.vectorField</code> 및 <code translate="no">queryNode.mmap.jsonShredding</code> 의 기본값은 <code translate="no">true</code> 이며, <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code> 및 <code translate="no">queryNode.mmap.growingMmapEnabled</code> 의 기본값은 <code translate="no">false</code> 입니다( <a href="/docs/ko/configure_querynode.md">queryNode 관련 구성</a> 및 <a href="/docs/ko/mmap.md">mmap 사용</a> 참조).</p>
<p>QueryNode의 RAM 사용량을 줄이려면:</p>
<ul>
<li><code translate="no">milvus.yaml</code> 에서 추가 데이터 유형에 대해 mmap을 활성화하거나(또는 컬렉션 속성을 통해 컬렉션/필드별로 활성화):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (미봉인된 데이터에 대한 쿼리 지연 시간이 증가하는 대가로 성장 세그먼트의 RAM 사용량을 줄입니다)</li>
</ul></li>
<li>mmap이 활성화된 경우 쿼리 노드의 로컬 디스크 용량을 모니터링하십시오: <code translate="no">queryNode.maxDiskUsagePercentage</code> 의 기본값은 <code translate="no">95</code> 이며, <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> 의 기본값은 <code translate="no">50</code> 입니다.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">할당량 및 메모리 보호로 인한 거부<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0에서 <code translate="no">quotaAndLimits.enabled</code> 및 <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> 의 기본값은 <code translate="no">true</code> 입니다( <a href="/docs/ko/configure_quotaandlimits.md">quotaAndLimits 관련 구성</a> 참조):</p>
<ul>
<li>DataNode 또는 QueryNode의 메모리 사용량이 <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>)을 초과하면 쓰기 작업이 제한되며, <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>)을 초과할 경우 <code translate="no">3</code> 또는 <code translate="no">9</code> 오류 코드와 함께 거부됩니다.</li>
<li><code translate="no">quotaAndLimits.limits.maxInsertSize</code> (기본값 <code translate="no">-1</code>, 즉 크기 제한 없음; <a href="/docs/ko/configure_quotaandlimits.md">quotaAndLimits 관련 구성</a> 참조) 또는 <code translate="no">proxy.grpc.serverMaxRecvSize</code> (기본값 <code translate="no">134217728</code> 바이트 / 128 MiB; <a href="/docs/ko/configure_proxy.md">프록시 관련 구성</a> 참조)보다 큰 단일 삽입 또는 업서트 요청은 거부됩니다. 기본 Milvus 3.0 배포 환경에서는 <code translate="no">proxy.grpc.serverMaxRecvSize</code> 가 요청당 유효한 상한값입니다. 대용량 업로드는 더 작은 배치로 나누거나 대량 가져오기 기능을 사용하십시오.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">인증 및 RBAC 문제<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>설정 세부 정보는 <a href="/docs/ko/authenticate.md">‘사용자 액세스 인증’</a> 및 <a href="/docs/ko/rbac.md">‘RBAC 활성화</a> ’를 참조하십시오.</p>
<ul>
<li><strong>클라이언트 요청이 코드 <code translate="no">1400</code> (<code translate="no">not authenticated</code>) 또는 <code translate="no">1800</code> (<code translate="no">user hasn't authenticated</code>)로 실패하는 경우:</strong> <code translate="no">common.security.authorizationEnabled</code> 가 <code translate="no">true</code> (기본값 <code translate="no">false</code>; <a href="/docs/ko/configure_common.md">‘common’ 관련 구성</a> 참조)인 경우, <code translate="no">MilvusClient</code> 를 초기화할 때 유효한 <code translate="no">token</code> (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>)를 제공하십시오. 내장된 루트 비밀번호는 변경될 때까지 기본적으로 <code translate="no">common.security.defaultRootPassword</code> (<code translate="no">Milvus</code>)로 설정되어 있습니다.</li>
<li><strong>클라이언트 요청이 코드 <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>)로 실패합니다:</strong> 사용자에게 필요한 클러스터, 데이터베이스 또는 컬렉션 권한이 부여된 역할이 할당되어 있는지 확인하십시오. 공개 역할 부여 권한에 의존하는 경우 <code translate="no">common.security.enablePublicPrivilege</code> (기본값 <code translate="no">true</code>)를 확인하십시오.</li>
<li><strong> <code translate="no">9091</code> 포트의 관리 엔드포인트에서 <code translate="no">401</code> 또는 <code translate="no">403</code> 를 반환하는 경우:</strong> <code translate="no">common.security.adminAuthEnabled</code> 가 <code translate="no">true</code> (기본값 <code translate="no">false</code>)인 경우, <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> 및 웹 콘솔은 <code translate="no">root</code> 형식의 HTTP 기본 인증을 요구하며, <code translate="no">Origin</code> 또는 Fetch Metadata 헤더가 포함되지 않은 요청에는 <code translate="no">X-Milvus-Admin-Request: true</code> 가 포함되어야 합니다.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">런타임 문제<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>런타임 중에 발생하는 오류는 쿼리 성능 저하 또는 서비스 중단을 초래할 수 있습니다. 클러스터를 변경하기 전에:</p>
<ol>
<li>Milvus 서버와 SDK 클라이언트 간의 버전 호환성을 확인하십시오.</li>
<li><a href="/docs/ko/milvus-webui.md">Milvus WebUI</a> 또는 <a href="/docs/ko/birdwatcher_overview.md">Birdwatcher를</a> 사용하여 클러스터 및 구성 요소 상태를 확인하십시오.</li>
<li>코디네이터 및 워커 로그를 검토하여 노드 오프라인(<code translate="no">902</code>), 채널 사용 불가(<code translate="no">503</code>) 또는 디스크 제한(<code translate="no">7</code>) 오류가 있는지 확인하십시오.</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API 문제<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API 오류는 클라이언트와 Milvus 프록시 간의 RPC 또는 RESTful 호출 중에 발생하며, 동기 또는 비동기 방식으로 반환됩니다.</p>
<p><code translate="no">pymilvus</code> 에서 <code translate="no">MilvusException</code> 는 서버 <code translate="no">Status</code> 에서 직접 세 가지 필드를 노출합니다:</p>
<ul>
<li><code translate="no">e.code</code>: 숫자형 Milvus 오류 코드( <a href="#common-error-codes">일반적인 오류 코드</a> 참조).</li>
<li><code translate="no">e.is_input_error</code>: 서버가 오류를 '유효하지 않은 호출자 입력'으로 분류한 경우 <code translate="no">True</code> (재시도하기보다는 요청을 수정하십시오).</li>
<li><code translate="no">e.retriable</code>: 백오프(backoff)를 적용하여 동일한 요청을 재시도하면 성공할 수 있는 경우( <code translate="no">True</code> ).</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">etcd 충돌 문제<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd 포드 대기 중<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>etcd 클러스터는 기본적으로 PVC를 사용합니다. Kubernetes 클러스터에 유효한 <code translate="no">StorageClass</code> 가 미리 구성되어 있고, 볼륨을 바인딩할 수 있는지 확인하십시오.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd 포드 크래시<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> 오류와 함께 etcd 포드가 중단된 경우, 해당 포드에 로그인하여 <code translate="no">/bitnami/etcd/data/member_id</code> 파일을 삭제하십시오.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. <code translate="no">etcd-0</code> 가 정상적으로 실행 중임에도 여러 포드가 계속 중단되는 경우<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">etcd-0</code> 가 정상 상태를 유지하는 동안 여러 etcd 포드가 계속 중단되는 경우 다음 명령어를 실행하십시오:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. 모든 포드가 중단되는 경우<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>모든 etcd 포드가 중단된 경우, <code translate="no">/bitnami/etcd/data/member/snap/db</code> 파일을 복사한 후 <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> 를 사용하여 데이터베이스를 확인하고 백업하십시오.</p>
<p>모든 Milvus 메타데이터는 <code translate="no">key</code> 버킷에 저장됩니다. 이 버킷의 데이터를 백업하고( <code translate="no">by-dev/meta/session</code> 접두사가 붙은 키는 백업할 필요가 없음) StatefulSet을 재설정하십시오:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO 및 오브젝트 스토리지 연결<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>객체 스토리지 오류는 일반적으로 <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) 또는 <code translate="no">1007</code> (<code translate="no">invalid credentials</code>) 코드로 나타납니다. <code translate="no">milvus.yaml</code> 에서 다음 설정을 확인하십시오( <a href="/docs/ko/configure_minio.md">minio 관련 구성</a> 참조):</p>
<ul>
<li><strong><code translate="no">minio.address</code> 그리고 <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> 의 기본값은 <code translate="no">localhost:9000</code> 이며( <code translate="no">MINIO_ADDRESS</code> 환경 변수에 의해 재정의됨), 모든 DataNode, QueryNode 및 StreamingNode 파드에서 DNS 확인 및 포트 접근성을 확인하십시오.</li>
<li><strong>인증 정보 및 IAM:</strong> <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (또는 <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>)을 확인하거나, <code translate="no">minio.useIAM: true</code> 을 <code translate="no">minio.cloudProvider</code> (<code translate="no">aws</code>, <code translate="no">gcp</code> 또는 <code translate="no">aliyun</code>)과 일치하도록 설정하십시오.</li>
<li><strong>TLS 및 버킷:</strong> <code translate="no">minio.useSSL</code> (기본값 <code translate="no">false</code>) 및 <code translate="no">minio.ssl.tlsCACert</code> 가 오브젝트 스토어 엔드포인트와 일치하는지 확인하고, <code translate="no">minio.bucketName</code> (기본값 <code translate="no">a-bucket</code>)가 존재하며 구성된 자격 증명으로 쓰기 권한이 있는지 확인하십시오.</li>
<li><strong>타임아웃:</strong> 높은 지연 시간으로 인해 대용량 세그먼트 업로드나 <code translate="no">ListObjects</code> 호출이 타임아웃되는 경우, <code translate="no">minio.requestTimeoutMs</code> (기본값 <code translate="no">10000</code> ms)를 확인하십시오.</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">일반적인 오류 코드<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>아래 표에는 <code translate="no">pkg/util/merr/errors.go</code> 에서 확인된 Milvus 3.0 서버의 빈번한 오류 코드가 나열되어 있습니다. <code translate="no">retriable</code> 및 <code translate="no">is_input_error</code> 를 참조하여 백오프(backoff)를 적용하여 재시도할지, 아니면 요청/구성을 수정할지 결정하십시오:</p>
<table>
<thead>
<tr><th style="text-align:right">코드</th><th>오류 이름</th><th style="text-align:center">재시도 가능</th><th>원인 및 권장 조치</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">아니요</td><td>작업이 성공적으로 완료되었습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">예</td><td>서비스가 아직 초기화 중입니다. 준비 상태 확인을 기다린 후 다시 시도하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">예</td><td>대상 컴포넌트에 일시적으로 연결할 수 없습니다. 포드 상태를 확인하고 다시 시도하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">아니요</td><td>DataNode 또는 QueryNode에서 메모리 한도를 초과했습니다. mmap을 활성화하거나, 사용되지 않는 컬렉션을 해제하거나, 메모리 용량을 확장하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">예</td><td>동시 요청 대기열이 가득 찼습니다. 클라이언트 백오프를 적용하거나 Proxy/QueryNode 복제본의 수를 조정하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">아니요</td><td>디스크 할당량 또는 로컬 디스크 제한을 초과했습니다. <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> 및 로컬 볼륨 공간을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">예</td><td>할당량/속도 제한기에 의해 요청이 제한되었습니다. 백오프하고 <code translate="no">quotaAndLimits.*</code> 설정을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">아니요</td><td>하드 할당량 또는 강제 거부 제한에 도달했습니다(예: 메모리 상한선 또는 디스크 할당량). <code translate="no">quotaAndLimits.*</code> 를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">아니요</td><td>WAL 타임틱 지연 시간이 <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> 을 초과했습니다(기본값: <code translate="no">1200</code> 초). Woodpecker/MQ 및 StreamingNode의 상태를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">예</td><td>요청된 작업을 수행하기에 클러스터 리소스가 부족합니다. 워커 노드를 확장하거나 부하가 감소한 후 다시 시도하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">아니요</td><td>선택한 데이터베이스에 컬렉션이 존재하지 않습니다. 컬렉션 및 데이터베이스 이름을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">아니요</td><td>컬렉션이 메모리에 로드되지 않았습니다. 검색하거나 쿼리를 실행하기 전에 ` <code translate="no">load_collection()</code> `를 호출하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">아니요</td><td>컬렉션 수 제한을 초과했습니다. 사용하지 않는 컬렉션을 삭제하거나 제한을 조정하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">예</td><td>컬렉션 로드가 아직 진행 중이거나 부분적으로 성능이 저하된 상태입니다. 로드가 완료될 때까지 기다린 후 다시 시도하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">아니요</td><td>유효하지 않은 스키마 정의입니다(예: <code translate="no">proxy.maxFieldNum</code> 의 기본값 <code translate="no">256</code> 또는 <code translate="no">proxy.maxVectorFieldNum</code> 의 기본값 <code translate="no">10</code> 을 초과함).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">아니요</td><td>입력 데이터가 컬렉션 스키마와 일치하지 않습니다. 필드 이름, 유형 및 차원을 일치시키십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">아니요</td><td>컬렉션에 파티션이 존재하지 않습니다. 파티션 이름을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">아니요</td><td>지정된 리소스 그룹이 존재하지 않습니다. 리소스 그룹을 생성하거나 이름을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">아니요</td><td>StreamingNode/QueryNode에서 채널을 사용할 수 없습니다. StreamingNode 및 WAL 상태를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">예</td><td><code translate="no">tSafe</code> 의 채널 진행이 중지되었습니다. StreamingNode 및 WAL 소비 지연을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">아니요</td><td>QueryNode에서 세그먼트를 로드하지 못했습니다. QueryNode 로그를 확인하여 오브젝트 스토리지 또는 인덱스 손상 오류가 있는지 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">아니요</td><td>QueryNode에 세그먼트를 로드할 메모리, 디스크 또는 GPU 리소스가 부족합니다. mmap을 활성화하거나 용량을 추가하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">아니요</td><td>요청된 인덱스가 존재하지 않습니다. 인덱스를 로드하거나 설명하기 전에 인덱스를 생성하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">아니요</td><td>대상 데이터베이스가 존재하지 않습니다. <code translate="no">db_name</code> 를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">아니요요청된 인덱스가 존재하지 않습니다. 인덱스를 로드하거나 설명하기 전에</td><td>워커 노드가 오프라인 상태가 되었습니다. 포드 재시작, OOM 이벤트 및 etcd 세션 상태를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">아니요</td><td>오브젝트 스토리지 I/O 오류가 발생했습니다. MinIO/S3 연결 상태와 <code translate="no">minio.*</code> 구성을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">아니요</td><td>오브젝트 스토리지에서 액세스가 거부되었습니다. 버킷 정책, IAM 역할 또는 자격 증명을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">아니요</td><td>구성된 <code translate="no">minio.bucketName</code> 가 존재하지 않습니다. 버킷을 생성하거나 <code translate="no">minio.bucketName</code> 를 수정하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">아니요</td><td>오브젝트 스토리지가 자격 증명을 거부했습니다. <code translate="no">minio.accessKeyID</code> 및 <code translate="no">minio.secretAccessKey</code> 을 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">아니요</td><td>단일 페이로드가 스토리지/요청 제한을 초과했습니다. 배치 크기를 줄이십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">아니요</td><td>하나 이상의 요청 매개변수가 유효하지 않습니다. 오류 메시지에서 문제가 있는 필드를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">아니요단일 페이로드가 스토리지/요청 한도를 초과했습니다. 배치 크기를 줄이십시오.</td><td>필수 요청 매개변수가 누락되었습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">아니요</td><td>요청 또는 배치의 크기가 크기 제한을 초과했습니다(예: <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, 제한이 없는 경우 기본값 <code translate="no">-1</code>, 또는 <code translate="no">proxy.grpc.serverMaxRecvSize</code>, 기본값 128 MiB). 요청을 더 작은 배치로 분할하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">아니요</td><td>클라이언트가 인증되지 않았습니다. 유효한 <code translate="no">token</code> 자격 증명을 제공하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">아니요클라이언트가 인증되지 않았습니다. 유효한 xml-ph-0000@deepl.internal 자격 증명을 제공하십시오.</td><td>인증된 사용자에게 이 작업에 필요한 RBAC 권한이 없습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">아니요클라이언트가 인증되지 않았습니다. 유효한 xml-ph-0000@deepl.internal 자격 증명을 제공하십시오.</td><td>참조된 필드가 컬렉션 스키마에 존재하지 않습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">아니요</td><td>RESTful API 요청에 유효한 인증 정보가 누락되었습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">아니요</td><td>입력 파일 형식이 잘못되었거나 스키마가 일치하지 않아 대량 가져오기에 실패했습니다. 가져오기 작업 세부 정보를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">아니요</td><td>서버 측 대량 가져오기 오케스트레이션 또는 스토리지 오류가 발생했습니다. DataCoord/DataNode 로그와 오브젝트 스토리지 상태를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">아니요</td><td>내장 또는 외부 함수 실행기(BM25, 임베딩, 재순위 지정, 분석기 또는 PyUDF)에서 오류가 발생했습니다. 함수 제공자의 인증 정보와 로그를 확인하십시오.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">아니요</td><td>클라이언트 또는 업스트림 프록시에 의해 요청 컨텍스트가 취소되었습니다.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">아니요</td><td>요청이 마감 시간(<code translate="no">context.DeadlineExceeded</code>)을 초과했습니다. 재시도하기 전에 클라이언트 타임아웃을 늘리거나 서버 지연 시간을 확인하십시오.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">추가 도움말 받기<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>문제를 해결하는 데 여전히 도움이 필요하신 경우:</p>
<ul>
<li><a href="https://discord.com/invite/8uyFbECzPX">Milvus Discord 채널</a> 에 가입하여 커뮤니티 및 Milvus 팀에 문의하십시오.</li>
<li>GitHub에 Milvus 버전, 배포 모드, 오류 코드 및 관련 로그를 포함하여<a href="https://github.com/milvus-io/milvus/issues/new/choose">이슈를 등록해 주세요</a>.</li>
</ul>
