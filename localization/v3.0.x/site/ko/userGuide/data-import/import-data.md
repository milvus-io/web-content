---
id: import-data.md
order: 1
title: 데이터 가져오기
summary: 이 페이지에서는 준비된 데이터를 가져오는 절차를 설명합니다.
---
<h1 id="Import-data" class="common-anchor-header">데이터 가져오기<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>이 페이지에서는 준비된 데이터를 가져오는 절차를 설명합니다.</p>
<h2 id="Before-you-start" class="common-anchor-header">시작하기 전에<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>이미 데이터를 준비하고 다음 방법 중 하나를 통해 Milvus에서 사용할 수 있도록 설정하셨을 것입니다:</p>
<ul>
<li><p>Milvus 버킷에 데이터를 저장했습니다.</p>
<p>아직 준비하지 않았다면, 먼저 <strong>RemoteBulkWriter를</strong> 사용하여 데이터를 준비해야 하며, 준비된 데이터가 Milvus 인스턴스와 함께 시작된 MinIO 인스턴스의 Milvus 버킷으로 이미 전송되었는지 확인해야 합니다. 자세한 내용은 <a href="/docs/ko/prepare-source-data.md">‘소스 데이터 준비’를</a> 참조하십시오.</p></li>
<li><p>S3 호환 외부 버킷에 데이터를 보관하고, 가져오기 작업이 해당 데이터를 직접 읽도록 합니다.</p>
<p>일반 대량 가져오기 작업은 요청별 <code translate="no">storage.*</code> 가져오기 옵션을 사용하여 파일을 Milvus 버킷으로 먼저 복사하지 않고도 외부 S3 호환 버킷에서 JSON, JSONL, CSV, Parquet 및 NumPy 파일을 직접 읽을 수 있습니다. 자세한 내용은 <a href="#Import-from-an-external-S3-compatible-bucket">‘외부 S3 호환 버킷에서 가져오기’를</a> 참조하십시오.</p></li>
</ul></li>
<li><p>데이터 준비에 사용하는 스키마를 가진 컬렉션을 이미 생성하셨을 것입니다. 아직 생성하지 않으셨다면 <a href="/docs/ko/manage-collections.md">‘컬렉션 관리’를</a> 참조하십시오.</p></li>
</ul>
<div class="language-python">
<p>다음 코드 스니펫은 주어진 스키마를 사용하여 간단한 컬렉션을 생성합니다. 매개변수에 대한 자세한 내용은 <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> 및 <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> SDK 참조 문서를 참조하십시오.</p>
</div>
<div class="language-java">
<p>다음 코드 스니펫은 지정된 스키마를 사용하여 간단한 컬렉션을 생성합니다. 매개변수에 대한 자세한 내용은 <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> SDK 참조 문서를 참조하십시오.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">데이터 가져오기<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>파이프라인에서 실패했거나 시간 초과된 가져오기 요청을 재시도할 수 있는 경우, 작업에 이멱포텐시 키를 태그로 지정하십시오. <a href="/docs/ko/idempotent-import.md">‘이멱포텐트 대량 가져오기’를</a> 참조하십시오.</p>
<p>준비된 데이터를 가져오려면 다음과 같이 가져오기 작업을 생성해야 합니다.</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>요청 본문에는 다음 두 필드가 포함됩니다:</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>대상 컬렉션의 이름.</p></li>
<li><p><code translate="no">files</code></p>
<p>Milvus 인스턴스와 함께 시작된 MinIO 인스턴스 상의 Milvus 버킷 루트 경로를 기준으로 한 파일 경로 목록의 리스트입니다. 가능한 하위 리스트는 다음과 같습니다:</p>
<ul>
<li><p><strong>JSON 파일</strong></p>
<p>준비된 파일이 JSON 형식인 경우, <strong>각 하위 목록에는 하나의 준비된 JSON 파일 경로가 포함되어야 합니다</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Parquet 파일</strong></p>
<p>준비된 파일이 Parquet 형식인 경우, <strong>각 하위 목록에는 준비된 단일 Parquet 파일의 경로가 포함되어야 합니다</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>반환될 수 있는 결과는 다음과 같습니다:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">외부 S3 호환 버킷에서 가져오기<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>파일을 Milvus 버킷으로 복사하는 대신, 요청 본문의 ` <code translate="no">options</code> ` 맵에 ` <code translate="no">storage.*</code> ` 옵션을 전달하여 가져오기 작업을 외부 S3 호환 버킷으로 직접 지정할 수 있습니다. 이 경우 가져오기 작업은 전용 소스 연결을 보유하게 됩니다. 즉, 모든 데이터 파일은 지정한 소스 버킷에서 읽히지만, 세그먼트, 인덱스, 중간 파일 및 가져오기 결과는 여전히 클러스터 자체의 구성된 스토리지에 기록됩니다.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>옵션</th><th>필수 조건/기본값</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>선택 사항입니다. <code translate="no">remote</code> 만 지원되며, 이것이 기본값입니다.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>필수. 스키마, 자격 증명, 경로, 쿼리 또는 조각이 포함되지 않은 호스트 또는 <code translate="no">host:port</code>(예: <code translate="no">s3.us-east-1.amazonaws.com</code>).</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>필수. 유효한 S3 버킷 이름입니다.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>필수. 소스 버킷의 정적 액세스 키.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>필수. 액세스 키와 일치하는 정적 시크릿 키.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>선택적 부울 값이며, 기본값은 <code translate="no">true</code> 입니다.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>선택 사항. 생략할 경우, 스토리지 SDK를 통한 리전 검색이 적용됩니다.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>선택적 부울 값이며, 기본값은 ` <code translate="no">false</code> `입니다.</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>옵션 이름은 대소문자를 구분합니다. <code translate="no">storage.*</code> 옵션을 지정하려면 완전하고 독립적인 소스 구성이 필요합니다. 소스는 클러스터의 자격 증명, IAM 설정, 버킷 또는 루트 경로를 절대 상속받지 않습니다. 누락되거나, 중복되거나, 알 수 없거나, 형식이 잘못된 옵션이 있는 경우, 작업이 예약되기 전에 요청이 실패합니다.</li>
<li><code translate="no">files</code> <code translate="no">exports/part-000.parquet</code> 와 같이 <strong>소스 버킷을 기준으로 한</strong> 완전한 객체 키여야 합니다. 앞부분에 및 URI 스키마( , )가 포함된 경우 거부되며, 키는 소스 버킷으로 있는 그대로 전달됩니다. 즉, 루트 경로가 앞에 추가되지 않으며, 점(.) 구성 요소나 반복된 구분 기호는 정규화되지 않습니다. 콜론(:)이 포함된 키는 유효합니다. <code translate="no">/</code><code translate="no">s3://</code> <code translate="no">https://</code></li>
<li><code translate="no">storage.region</code> 가 제공된 경우 객체 읽기 권한(GET/HEAD)만으로도 충분합니다. region이 생략된 경우 버킷 위치를 검색해야 할 수 있습니다. 가져오기 작업은 소스 버킷에서만 데이터를 읽으며, 소스 오류가 발생하더라도 Milvus 버킷에서 데이터를 읽는 방식으로 대체되지 않습니다.</li>
<li><code translate="no">storage.*</code> 자격 증명을 포함한 값은 로그에서 가려지며, 가져오기 작업이 종료 상태에 도달하면 해당 작업에서 제거됩니다.</li>
</ul>
</div>
<p><strong>외부 버킷 가져오기의 제한 사항</strong></p>
<ul>
<li><code translate="no">storage.*</code> 옵션은 일반 파일 가져오기(JSON, JSONL, CSV, Parquet, NumPy)에서만 지원됩니다. 백업 복원, 스냅샷 기반 가져오기 또는 삭제 전용 세그먼트 가져오기와는 결합할 수 없습니다.</li>
<li>복제(CDC) 토폴로지를 사용하는 클러스터에서는, 복제 클러스터에서 수동 커밋을 통해 일반 가져오기가 활성화된 경우라도 외부 버킷 가져오기가 거부됩니다.</li>
<li>이 옵션을 사용하려면 클러스터 내의 모든 프록시, 코디네이터 및 가져오기 워커를 해당 옵션을 지원하는 버전으로 업그레이드해야 합니다. 구버전 워커는 알 수 없는 옵션을 아무런 오류 메시지 없이 무시하고 대신 클러스터 스토리지에서 데이터를 읽습니다.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> 매개변수<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> 는 ` <code translate="no">POST /v2/vectordb/jobs/import/create</code>`을 감싸는 얇은 래퍼입니다.
위의 예제 외에도, 다음 매개변수들을 노출합니다(PyMilvus 2.6 이상).</p>
<table>
<thead>
<tr><th>매개변수</th><th>유형</th><th>설명</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>서버 주소(예: <code translate="no">http://127.0.0.1:19530</code> 또는 <code translate="no">https://api.cloud.zilliz.com</code>).</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>대상 컬렉션.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>대상 데이터베이스. RBAC용 <code translate="no">DB-Name</code> 헤더로 전송됩니다.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>MinIO 등에 저장되어 Milvus 인스턴스에서 이미 사용할 수 있는 파일입니다. 이는 <strong>객체 URL이 아닌 서버 측 경로입니다</strong>. 각 하위 목록은 하나의 JSON 또는 Parquet 파일, 혹은 하나의 NumPy 파일 세트입니다. <code translate="no">options</code> 에 <code translate="no">storage.*</code> 소스 설정이 포함된 경우, 각 항목은 외부 소스 버킷을 기준으로 한 객체 키가 됩니다. <a href="#Import-from-an-external-S3-compatible-bucket">‘외부 S3 호환 버킷에서 가져오기’를</a> 참조하십시오.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>대상 파티션. 선언된 매개변수가 아닌 추가 키워드 인자로 전달되므로 시그니처에서 간과하기 쉽습니다. 파티션 키를 사용하는 컬렉션의 경우 비워 둡니다.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>클라우드 객체 스토리지의 단일 객체 URL. <code translate="no">object_urls</code> 로 대체되었습니다.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>클라우드 객체 스토리지의 객체 URL(예: <code translate="no">s3://bucket/prefix/1.parquet</code>). 각 하위 목록은 하나의 객체이거나 <code translate="no">/</code> 로 끝나는 하나의 접두사입니다. <code translate="no">files</code><strong>대신</strong> 이 <strong>매개변수를</strong> 사용하십시오. 이 두 가지는 동의어가 아닌 서로 다른 전송 방식입니다.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>Zilliz Cloud 클러스터 ID.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>프로젝트 데이터베이스용 Zilliz Cloud 프로젝트 ID.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>프로젝트 데이터베이스의 리전.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>API 키, 또는 자체 호스팅 인스턴스의 경우 <code translate="no">username:password</code>.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td><code translate="no">object_urls</code> 용 오브젝트 스토리지 자격 증명.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>단기 오브젝트 스토리지 자격 증명을 위한 세션 토큰.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>가져올 Zilliz Cloud 볼륨. <code translate="no">data_paths</code> 가 필요합니다.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td><code translate="no">volume_name</code> 내의 경로. 각 하위 목록은 하나의 파일 또는 <code translate="no">/</code> 로 끝나는 하나의 접두사입니다.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> 또는 <code translate="no">str</code></td><td>서버 TLS 인증서를 확인합니다. 기본값은 <code translate="no">True</code> 입니다. 문자열은 CA 번들 경로로 간주됩니다.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> 또는 <code translate="no">tuple</code></td><td>상호 TLS용 클라이언트 인증서: 파일 경로 또는 <code translate="no">('cert', 'key')</code> 쌍.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>요청에 병합되는 추가 HTTP 헤더; 호출자 값이 우선합니다. 예를 들어 <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code> 와 같은 이멧포텐시 키를 전송하는 데 사용하십시오; <a href="/docs/ko/idempotent-import.md">이멧포텐트 대량 가져오기를</a> 참조하십시오.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td><code translate="no">auto_commit</code> 이나, 외부 S3 호환 버킷에서 소스 파일을 읽는 <code translate="no">storage.*</code> 키와 같은 추가 가져오기 옵션은 요청 본문을 통해 서버로 전달됩니다. <a href="#Import-from-an-external-S3-compatible-bucket">‘외부 S3 호환 버킷에서 가져오기’를</a> 참조하십시오.</td></tr>
</tbody>
</table>
<p>나머지 키워드 인수는 <code translate="no">requests.post</code> 로 전달되므로, <code translate="no">timeout</code> 및 <code translate="no">proxies</code>
도 해당 위치에서와 동일하게 작동합니다. 래퍼는 기본적으로 20초의 타임아웃을 설정합니다.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">CDC 복제에서의 스냅샷 가져오기<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>스냅샷 기반 가져오기는 소스 클러스터의 채널별 플러시 지점에서 스냅샷의 끝부분을 잘라내어 CDC 재생을 통해 중복되지 않도록 하는 추가 옵션을 지원합니다. 기존 컬렉션으로의 스냅샷 기반 가져오기는 일반적인 가져오기 흐름이 아닌 백업 및 복원 도구의 일부입니다. 자세한 내용은 <a href="/docs/ko/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">Milvus CDC 문서를</a> 참조하십시오.</p>
<h2 id="Check-import-progress" class="common-anchor-header">가져오기 진행 상황 확인<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>가져오기 작업 ID를 확인한 후에는 다음과 같이 가져오기 진행 상황을 확인할 수 있습니다:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>반환될 수 있는 응답은 다음과 같습니다:</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">가져오기 작업 나열<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>다음과 같이 특정 컬렉션과 관련된 모든 가져오기 작업을 나열할 수 있습니다:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>사용 가능한 값은 다음과 같습니다:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Limitations" class="common-anchor-header">제한 사항<button data-href="#Limitations" class="anchor-icon" translate="no">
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
<li><p>각 가져오기 파일의 크기는 <strong>16GB를</strong> 초과해서는 안 됩니다.</p></li>
<li><p>임포트 요청당 최대 파일 수는 <strong>1024개를</strong> 초과할 수 없습니다. 각 임포트 요청은 파일당 최대 16GB * 1024개 파일 = 16TB의 데이터를 처리할 수 있습니다.</p></li>
<li><p>동시에 처리할 수 있는 가져오기 요청의 최대 개수는 <strong>1024개로</strong> 제한됩니다.</p></li>
</ul>
<ul>
<li><p>가져오기 요청에서는 하나의 파티션 이름만 지정할 수 있습니다. 파티션 이름이 지정되지 않은 경우, 데이터는 기본 파티션에 삽입됩니다. 또한, 대상 컬렉션에서 파티션 키를 설정한 경우 가져오기 요청에서 파티션 이름을 설정할 수 없습니다.</p></li>
<li><p>외부 버킷에서 소스 파일을 읽는 ‘ <code translate="no">storage.*</code> ’ 옵션은 일반 파일 가져오기에서만 적용됩니다. 이 옵션은 백업 복원, 스냅샷 기반 가져오기, 삭제 전용 세그먼트 가져오기 또는 복제(CDC) 토폴로지와 함께 사용할 수 없습니다. 자세한 내용은 <a href="#Import-from-an-external-S3-compatible-bucket">‘외부 S3 호환 버킷에서 가져오기’를</a> 참조하십시오.</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">제약 사항<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>데이터를 가져오기 전에 다음 Milvus 동작과 관련된 제약 사항을 숙지했는지 확인하십시오:</p>
<ul>
<li><p>로드 동작과 관련된 제약 사항:</p>
<ul>
<li>가져오기 전에 컬렉션이 이미 로드된 경우, ` <code translate="no">refresh_load</code> ` 함수를 사용하여 가져오기가 완료된 후 새로 가져온 데이터를 로드할 수 있습니다.</li>
</ul></li>
<li><p>쿼리 및 검색 동작에 관한 제약 조건:</p>
<ul>
<li><p>가져오기 작업 상태가 <strong>‘완료(Completed)’가</strong> 되기 전까지는 새로 가져온 데이터가 쿼리 및 검색에서 표시되지 않습니다.</p></li>
<li><p>작업 상태가 <strong>‘완료(Completed)</strong>’로 변경되면,</p>
<ul>
<li><p>컬렉션이 로드되지 않은 경우, ` <code translate="no">load</code> ` 함수를 사용하여 새로 가져온 데이터를 로드할 수 있습니다.</p></li>
<li><p>컬렉션이 이미 로드된 경우, ` <code translate="no">load(is_refresh=True)</code> `를 호출하여 가져온 데이터를 로드할 수 있습니다.</p></li>
</ul></li>
</ul></li>
<li><p>삭제 동작에 관한 제약 사항:</p>
<ul>
<li><p>가져오기 작업 상태가 <strong>‘완료(Completed</strong>)’가 되기 전에는 삭제가 보장되지 않으며, 성공할 수도 있고 실패할 수도 있습니다.</p></li>
<li><p>작업 상태가 <strong>‘완료’가</strong> 된 후의 삭제는 성공이 보장됩니다.</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">권장 사항<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>단일 요청으로 여러 파일을 업로드할 수 있는 다중 파일 가져오기 기능을 적극 활용하시기 바랍니다. 이 방법은 가져오기 과정을 간소화할 뿐만 아니라 가져오기 성능을 크게 향상시킵니다. 또한, 업로드를 통합함으로써 데이터 관리에 소요되는 시간을 줄이고 워크플로우를 더욱 효율적으로 만들 수 있습니다.</p>
