---
id: manage-file-resources.md
title: 파일 리소스 관리
summary: Milvus 텍스트 분석기가 실행 시점에 불러올 수 있는 외부 사전 파일을 등록하고 관리합니다.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">파일 리소스 관리<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>파일 리소스는</strong> 텍스트 분석기가 실행 시에 사용하는 외부 사전 파일에 대한 서버 등록 참조입니다. Milvus 3.0에서는 다음 네 가지 분석기 구성 요소가 인라인 배열 대신 파일 리소스에서 사전을 불러올 수 있습니다:</p>
<table>
   <tr>
     <th><p><strong>분석기 구성 요소</strong></p></th>
     <th><p><strong>파일 리소스를 받는 매개변수</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/ko/jieba-tokenizer.md">Jieba 토큰화기</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ko/stop-filter.md">스톱 필터</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ko/decompounder-filter.md">복합어 분해 필터</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ko/synonym-filter.md">동의어 필터</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>파일 리소스는 인라인 사전 배열과 관련된 두 가지 실질적인 문제를 해결합니다:</p>
<ul>
<li><p>실제 사전은 규모가 큽니다. 중국어 Jieba 어휘집은 수만 줄에 달할 수 있으며, 동의어 테이블은 대개 수천 개의 규칙으로 구성됩니다. 이를 분석기 구성에 인라인으로 포함시키는 것은 비실용적입니다.</p></li>
<li><p>동일한 사전은 대개 여러 컬렉션에서 공유됩니다. 사전을 한 번 등록한 후 이름으로 참조하면 스키마 크기를 작게 유지할 수 있으며, 사전 업데이트를 단일 작업으로 처리할 수 있습니다.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">파일 리소스 유형<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus는 관리 역할이 서로 다른 두 가지 파일 리소스 유형을 지원합니다:</p>
<table>
   <tr>
     <th><p><strong>유형</strong></p></th>
     <th><p><strong>파일 저장 위치</strong></p></th>
     <th><p><strong>파일 관리 주체</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>원격</strong></p></td>
     <td><p>Milvus 클러스터가 이미 사용하도록 구성된 오브젝트 스토어(MinIO / S3 / GCS / Azure) 내</p></td>
     <td><p>Milvus는 <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> 클라이언트 API를 통해</p></td>
     <td><p>대부분의 배포 환경에서 권장됩니다.</p></td>
   </tr>
   <tr>
     <td><p><strong>로컬</strong></p></td>
     <td><p>모든 Milvus 구성 요소(DataNode, QueryNode, StreamingNode)의 로컬 파일 시스템에서 동일한 절대 경로</p></td>
     <td><p>사용자 — 예를 들어 Kubernetes 볼륨을 통해 파일을 직접 마운트합니다.</p></td>
     <td><p>Milvus 외부에서 사전 파일을 관리하기를 선호하는 오픈 소스/자체 호스팅 시나리오.</p></td>
   </tr>
</table>
<p>이 페이지의 나머지 부분에서는 더 일반적인 원격 유형부터 시작하여 두 가지 유형을 모두 살펴보겠습니다.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">허용되는 디렉터리 및 크기 제한<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8에서는 <strong>새로 생성된</strong> 리소스 및 분석기 사전(dictionary)에 적용되는 승인 제한이 도입되었습니다:</p>
<table>
   <tr>
     <th><p><strong>저장 위치</strong></p></th>
     <th><p><strong>기본적으로 저장되어야 하는 위치</strong></p></th>
     <th><p><strong>설정 방법</strong></p></th>
   </tr>
   <tr>
     <td><p>원격 파일 리소스(등록된 객체)</p></td>
     <td><p><code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> 로 시작하는 객체 키 — 예: <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (전체 객체 키 접두사; 비워두면 스토리지 루트에 <code translate="no">file_resource</code> 가 추가됨; 재시작 필요)</p></td>
   </tr>
   <tr>
     <td><p>로컬 디스크 배포 환경의 파일 리소스</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/file_resource</code> 아래의 절대 경로(기본값: <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (절대 디렉터리; 로컬 요청 경로는 이를 기준으로 상대 경로일 수 있음)</p></td>
   </tr>
   <tr>
     <td><p>로컬 분석기 사전 (<code translate="no">"type": "local"</code>)</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/analyzer</code> 아래의 경로 (기본값: <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (절대 디렉터리; 상대적인 사전 경로는 이 경로에 접합됨; 재시작 필요)</p></td>
   </tr>
</table>
<p>크기 제한(둘 다 기본값은 <strong>64 MiB</strong>):</p>
<ul>
<li>등록된 파일 리소스: <code translate="no">common.fileResource.maxFileSize</code> (기본값 <code translate="no">64m</code>). Milvus는 <code translate="no">add_file_resource</code> 과정에서 해당 객체를 읽으며, 이보다 큰 파일은 거부합니다.</li>
<li>분석기 사전: <code translate="no">function.analyzer.max_dict_size</code> (기본값 <code translate="no">67108864</code> 바이트), 새 분석기나 변경된 분석기가 사전을 불러올 때 적용됩니다.</li>
</ul>
<p>호환성 규칙: <strong>기존 등록 항목과 기존 스키마는 재검증되지 않습니다.</strong> 경계 설정 이전에 등록된 리소스는 계속 작동하며, 스키마 생성 시점에 확인된 사전 경로는 유지되므로, 나중에 기본 디렉터리를 변경하더라도 이전에 생성된 스키마는 재타겟팅되지 않습니다. <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> 및 <code translate="no">function.analyzer.max_dict_size</code> 의 변경 사항이 적용되려면 재시작이 필요합니다.</p>
<h2 id="Prerequisites" class="common-anchor-header">필수 조건<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p><strong>원격</strong> 파일 리소스의 경우, Milvus 배포 환경에 오브젝트 스토어가 구성되어 있어야 합니다. 대부분의 배포 환경은 이미 구성되어 있습니다. <code translate="no">milvus.yaml</code> 의 <code translate="no">minio:</code> 섹션(또는 이에 상응하는 Helm 차트 값)을 확인하십시오. <code translate="no">bucketName</code> 및 <code translate="no">rootPath</code> 값을 확인하십시오. 파일 리소스를 등록할 때 이 값들이 필요합니다. 새로 등록하는 리소스는 허용된 객체 키 접두사 아래에 객체를 배치해야 합니다. 기본값은 스토리지 루트에 <code translate="no">file_resource/</code> 를 추가한 형태입니다( <a href="#allowed-directories-and-size-limits">허용된 디렉터리 및 크기 제한</a> 참조).</p></li>
<li><p><strong>로컬</strong> 파일 리소스의 경우, 모든 Milvus 포드/컨테이너에 파일을 동일한 절대 경로에 배치할 수 있어야 합니다. 이를 구현하는 방법은 배포 방식(바인드 마운트, ConfigMap 기반 볼륨, init 컨테이너 등)에 따라 다릅니다.</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">원격 파일 리소스 등록<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>원격 파일 리소스를 등록하는 과정은 세 단계로 이루어집니다: 파일을 오브젝트 스토리지에 <strong>업로드하고</strong>, 선택한 이름으로 Milvus에 <strong>등록한</strong> 다음, 해당 파일이 필요한 분석기에서 <strong>참조하면 됩니다</strong>.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">1단계. 사전 파일을 오브젝트 스토리지에 업로드<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>사용자 고유의 도구(<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> 또는 S3 호환 클라이언트)를 사용하여 Milvus가 사용하도록 구성된 버킷에 파일을 저장합니다.</p>
<p>예를 들어, <code translate="no">milvus.yaml</code> 파일에 다음 내용이 포함되어 있다면:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>기본 <code translate="no">file_resource</code> 하위 디렉터리 아래에 <code translate="no">chinese_terms.txt</code> 라는 이름의 파일을 업로드하면, 해당 오브젝트는 <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code> 에 저장됩니다.</p>
<p>2단계에서 <code translate="no">add_file_resource</code> 에 전달할 <code translate="no">path</code> 인수는 <strong>rootPath 접두사와 <code translate="no">file_resource</code> 디렉터리를 포함한 전체 오브젝트 키입니다</strong>. 위 예시의 경우 <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code> 입니다. 접두사 아래에 중첩된 하위 디렉터리는 허용되며, 예를 들어 <code translate="no">file/file_resource/dicts/chinese_terms.txt</code> 과 같습니다. 예상되는 두 가지 오류:</p>
<ul>
<li>허용된 접두사 범위를 벗어난 키(예: 단순히 <code translate="no">&quot;file/chinese_terms.txt&quot;</code> 또는 <code translate="no">&quot;chinese_terms.txt&quot;</code>)는 <code translate="no">file resource path is outside the configured directory</code> 오류와 함께 거부됩니다.</li>
<li>접두사 아래에 있는 키의 객체가 존재하지 않는 경우, <code translate="no">file resource path not exist</code> 오류가 발생하며, 파일을 먼저 업로드한 후 다시 시도해야 합니다.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">2단계. 파일을 <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> 동기식으로 유효성을 검사합니다: Milvus가 구성된 오브젝트 스토어의 <code translate="no">path</code> 에 오브젝트가 <strong>존재하고</strong> 그 크기가 제한을 초과하지 않음을 확인한 후에만 호출이 반환됩니다(Milvus는 등록 시점에 오브젝트를 읽으며, <code translate="no">common.fileResource.maxFileSize</code> 를 통해 설정된 기본 제한은 64 MiB입니다). 객체가 없는 경우, 호출은 ` <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code>` 예외를 발생시킵니다. 크기가 너무 큰 경우, 호출은 ` <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> ` 오류로 실패합니다. 재시도하기 전에 파일 크기를 줄이거나 제한을 늘리십시오.</p>
<p>이 호출은 변경되지 않은 등록에 대해 항등성을 가집니다. 즉, 동일한 <code translate="no">name</code> 및 <code translate="no">path</code> 을 사용하여 <code translate="no">add_file_resource</code> 를 두 번 호출해도 중복이 생성되지 않으며, 변경되지 않은 등록은 재검증되지 않습니다. 동일한 <code translate="no">name</code> 을 다른 <code translate="no">path</code> 으로 등록하면 <code translate="no">file resource &lt;name&gt; already exists</code> 오류가 발생합니다. 이름을 다른 파일로 지정해야 하는 경우 먼저 해당 리소스를 제거하십시오.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">3단계. 분석기에서 파일 리소스 참조하기<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>분석기 매개변수가 파일 참조를 허용하는 곳(<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>)에서는 표준 원격 형식을 사용하십시오:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>네 가지 분석기 매개변수 모두 동일한 형식을 사용하며, 주변의 분석기 키만 다릅니다. 분석기별 구체적인 예시는 Jieba 토큰화기, Stop 필터, Decompounder 필터 및 동의어 필터를 참조하십시오.</p>
<p>매개변수 이름은 <code translate="no">resource_name</code> 및 <code translate="no">file_name</code> 이며, <code translate="no">name</code> 및 <code translate="no">file</code> 이 아닙니다. <code translate="no">name</code> / <code translate="no">file</code> (또는 <code translate="no">&quot;type&quot;: &quot;remote&quot;</code> 대신 <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> )을 사용하면 분석기 생성 시점에 <code translate="no">MilvusException</code> 예외가 발생하며, 다음과 같은 메시지가 표시됩니다: <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">파일 리소스 나열<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> <code translate="no">FileResourceInfo</code> 객체 목록을 반환하며, 각 객체는 및 속성을 가집니다. 빈 클러스터는 를 반환합니다. 리소스별 는 없으며, 가 유일한 읽기 API입니다. <code translate="no">.name</code> <code translate="no">.path</code> <code translate="no">[]</code> <code translate="no">get</code> <code translate="no">list_file_resources</code> </p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">파일 리소스 제거<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> 는 항등성(idempotent)을 갖습니다. 존재하지 않는 이름에 대해 이 메서드를 호출하면 예외를 발생시키지 않고 <code translate="no">None</code> 를 반환합니다.</p>
<p>파일 리소스를 제거하기 전에, 해당 리소스를 참조하는 분석기 구성이 있는 모든 컬렉션을 삭제하거나 수정하십시오. 어떤 컬렉션도 해당 리소스에 의존하지 않게 될 때까지 파일 리소스를 유지하면, 리소스가 사라진 후 분석기 조회 실패의 위험을 피할 수 있습니다.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">로컬 파일 리소스 사용<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>로컬</strong> 파일 리소스는 각 Milvus 구성 요소의 로컬 파일 시스템 내 경로를 직접 가리킵니다. <code translate="no">add_file_resource</code> 호출은 없습니다. Milvus는 로컬 리소스를 추적하지 않기 때문입니다. 사용자는 관련 있는 모든 포드 또는 컨테이너에 파일을 동일한 경로에 직접 배치한 다음, 경로를 통해 참조해야 합니다:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>로컬 사전 경로는 분석기 사전 디렉터리( <code translate="no">function.analyzer.local_resource_path</code>, 기본값 <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, 즉 <code translate="no">/var/lib/milvus/data/analyzer</code>)를 기준으로 해결됩니다. <strong>상대 경로</strong> ( <code translate="no">path</code> )는 해당 디렉터리에 결합되며, 해결된 절대 경로는 스키마와 함께 영구 저장되므로, 나중에 기본 디렉터리가 변경되더라도 이미 존재하는 스키마의 대상이 다시 지정되지 않습니다. <strong>절대</strong> 경로는 해당 디렉터리 아래에 위치해야 하며, 그 외부의 경로나 심볼릭 링크(<code translate="no">file path is outside the configured directory or contains a symbolic link</code>)를 포함하는 경로는 거부됩니다. 파일 자체는 일반 파일이어야 하며, 새 분석기나 변경된 분석기가 파일을 불러올 때 파일 크기는 <code translate="no">function.analyzer.max_dict_size</code> (기본값 64 MiB)로 제한됩니다.</p>
<p>디렉터리 구분을 유의하십시오. 로컬 분석기 사전은 <code translate="no">&lt;localStorage.path&gt;/analyzer</code> 하위에 위치하는 반면, <a href="#allowed-directories-and-size-limits">‘허용되는 디렉터리 및 크기 제한’에서</a> 설명된 <code translate="no">&lt;localStorage.path&gt;/file_resource</code> 디렉터리는 로컬 디스크 배포 환경에서 <code translate="no">add_file_resource</code> 를 통해 관리되는 리소스에 적용됩니다.</p>
<p>로컬 파일 리소스는 DataNode, QueryNode 및 StreamingNode의 파일 시스템을 직접 제어할 수 있는 배포 환경에서만 유효합니다. 일반적으로 베어메탈에서 자체 호스팅되는 Milvus나, 볼륨 마운트를 추가할 수 있는 Kubernetes 클러스터가 이에 해당합니다. 파일은 모든 구성 요소에서 정확히 동일한 절대 경로에 존재해야 합니다. 그렇지 않으면 일부 노드에서 분석기를 로드할 때 오류가 발생합니다.</p>
<p>파일은 분석기가 처음 생성될 때 열립니다. 이때 해당 경로가 존재하지 않으면, 분석기 생성이 ‘ <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ’ 오류와 함께 실패합니다.</p>
<h2 id="Considerations" class="common-anchor-header">고려 사항<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>클러스터 전체에 대한 가용성은 즉시 확보되지 않습니다.</strong> ` <code translate="no">add_file_resource</code> `가 반환된 후, Milvus는 해당 파일이 필요한 모든 컴포넌트에 파일을 동기화합니다. 이 짧은 기간 동안, 해당 리소스를 참조하는 컬렉션은 아직 동기화가 완료되지 않은 노드에서 생성에 실패할 수 있습니다. 일반적인 해결 방법은 몇 초 후에 생성 호출을 다시 시도하는 것입니다.</p></li>
<li><p><strong>해당 리소스에 의존하는 컬렉션이 없을 때만 제거하십시오.</strong> <code translate="no">remove_file_resource</code> 를 호출하기 전에, 분석기 구성이 해당 리소스를 참조하는 모든 컬렉션을 삭제하거나 수정하여, 파일을 찾지 못해 실패하는 분석기 조회 작업을 방지하십시오.</p></li>
<li><p><strong>메타데이터 전용입니다.</strong> ` <code translate="no">list_file_resources()</code> `는 ` <code translate="no">name</code> ` 및 ` <code translate="no">path</code> `만 반환하며, 크기, 체크섬, 업로드 시간 또는 기타 메타데이터는 제공되지 않습니다. 필요한 경우 자체 명명 규칙을 사용하여 사전 버전을 추적하십시오.</p></li>
</ul>
