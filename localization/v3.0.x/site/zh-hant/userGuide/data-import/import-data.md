---
id: import-data.md
order: 1
title: 匯入資料
summary: 本頁面示範了匯入已準備好資料的步驟。
---
<h1 id="Import-data" class="common-anchor-header">匯入資料<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>本頁面將示範匯入已準備好資料的步驟。</p>
<h2 id="Before-you-start" class="common-anchor-header">開始之前<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>您已透過以下任一方式準備好資料，並使其可供 Milvus 使用：</p>
<ul>
<li><p>將資料放置於 Milvus 儲存桶中。</p>
<p>若尚未完成，您應先使用<strong>RemoteBulkWriter</strong>準備資料，並確保已將準備好的資料傳輸至與您的 Milvus 實例一同啟動的 MinIO 實例上的 Milvus 儲存桶中。詳細資訊請參閱《<a href="/docs/zh-hant/prepare-source-data.md">準備來源資料</a>》。</p></li>
<li><p>將資料存放在外部的 S3 相容儲存桶中，並讓匯入工作直接讀取該資料。</p>
<p>一般的批量匯入作業可透過每次請求的 `<code translate="no">storage.*</code> ` 匯入選項，直接從外部 S3 相容儲存桶讀取 JSON、JSONL、CSV、Parquet 及 NumPy 檔案，無需先將檔案複製到 Milvus 儲存桶中。詳細資訊請參閱《<a href="#Import-from-an-external-S3-compatible-bucket">從外部 S3 相容儲存桶匯入</a>》。</p></li>
</ul></li>
<li><p>您已根據用於準備資料的資料結構建立了一個集合。若尚未建立，請參閱《<a href="/docs/zh-hant/manage-collections.md">管理集合</a>》。</p></li>
</ul>
<div class="language-python">
<p>以下程式碼片段會根據指定的資料結構建立一個簡單的集合。有關參數的更多資訊，請參閱 <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> 以及 <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> SDK 參考文件。</p>
</div>
<div class="language-java">
<p>以下程式碼片段會根據指定的資料結構建立一個簡單的集合。有關參數的更多資訊，請參閱 <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> SDK 參考文件中的相關說明。</p>
</div>
<h2 id="Import-data" class="common-anchor-header">匯入資料<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>若您的管線可能會重試失敗或超時的匯入請求，請為該工作標記一個冪等性金鑰；請參閱《<a href="/docs/zh-hant/idempotent-import.md">冪等性批次匯入</a>》。</p>
<p>要匯入已準備好的資料，您必須依照以下方式建立匯入工作：</p>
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
<p>請求正文包含兩個欄位：</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>目標集合的名稱。</p></li>
<li><p><code translate="no">files</code></p>
<p>一組以清單形式表示的檔案路徑，這些路徑皆以您與 Milvus 實例一同啟動的 MinIO 實例上，Milvus 儲存桶的根目錄為基準。可能的子清單如下：</p>
<ul>
<li><p><strong>JSON 檔案</strong></p>
<p>若已準備的檔案為 JSON 格式<strong>，每個子清單應包含單一已準備 JSON 檔案的路徑</strong>。</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Parquet 檔案</strong></p>
<p>若預備的檔案為 Parquet 格式<strong>，每個子清單應包含單一預備 Parquet 檔案的路徑</strong>。</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>可能的回傳結果如下：</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">從外部 S3 相容儲存桶匯入<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>您無需將檔案複製到 Milvus 儲存桶中，而是可透過在請求本體的 `<code translate="no">options</code> ` 映射中傳遞 `<code translate="no">storage.*</code> ` 選項，讓匯入工作直接指向外部的 S3 相容儲存桶。 此時，匯入工作將擁有專屬的來源連線：所有資料檔案皆從您指定的來源儲存桶讀取，而分段、索引、中間檔案及匯入結果仍會寫入叢集自身所配置的儲存空間。</p>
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
<tr><th>選項</th><th>需求／預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>可選。僅支援<code translate="no">remote</code> ，且此為預設值。</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>必填。主機或<code translate="no">host:port</code> ，不包含方案、憑證、路徑、查詢或片段，例如<code translate="no">s3.us-east-1.amazonaws.com</code> 。</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>必填。有效的 S3 儲存桶名稱。</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>必填。來源儲存桶的靜態存取金鑰。</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>必填。與存取金鑰相配的靜態密鑰。</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>可選的布林值，預設為<code translate="no">true</code> 。</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>可選。若省略，則適用透過儲存 SDK 進行的區域偵測。</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>可選布林值，預設為<code translate="no">false</code> 。</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>選項名稱區分大小寫。若提供任何<code translate="no">storage.*</code> 選項，則需提供完整且獨立的來源配置：來源絕不會繼承叢集的憑證、IAM 設定、儲存桶或根路徑。若選項遺漏、重複、未知或格式錯誤，將在工作排程前導致請求失敗。</li>
<li><code translate="no">files</code> 這些是<strong>相對於來源儲存桶的</strong>完整物件金鑰，例如<code translate="no">exports/part-000.parquet</code> 。開頭為<code translate="no">/</code> 及 URI 方案（例如<code translate="no">s3://</code> 、<code translate="no">https://</code> ）的金鑰將被拒絕，且金鑰會原樣傳遞至來源儲存桶：不會在前面加上根路徑，且點分隔符或重複的分隔符號也不會被標準化。包含冒號的金鑰仍然有效。</li>
<li>當提供<code translate="no">storage.region</code> 時，物件讀取權限（GET/HEAD）即已足夠；若省略區域參數，則可能需要進行儲存桶位置的偵測。此匯入作業僅從來源儲存桶讀取資料——即使來源發生錯誤，也絕不會回退至讀取 Milvus 儲存桶。</li>
<li><code translate="no">storage.*</code> 值（包括憑證）會在日誌中被遮蔽，並在匯入工作達到終止狀態後從該工作移除。</li>
</ul>
</div>
<p><strong>外部儲存桶匯入的限制</strong></p>
<ul>
<li><code translate="no">storage.*</code> 選項僅適用於一般檔案匯入（JSON、JSONL、CSV、Parquet、NumPy）。這些選項無法與備份還原、快照式匯入，或僅刪除區段的匯入操作結合使用。</li>
<li>在採用複製（CDC）拓撲的叢集中，外部儲存桶匯入作業將被拒絕，即使在啟用手動提交的複製叢集中，一般匯入作業仍會被允許。</li>
<li>在使用這些選項之前，叢集中的所有代理、協調器及匯入工作節點都必須升級至支援這些選項的版本。舊版工作節點會靜默忽略未知選項，並改為從叢集儲存空間讀取資料。</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> 參數<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> 是對 `<code translate="no">POST /v2/vectordb/jobs/import/create</code>` 的輕量級封裝。除了
上述範例外，它還提供以下參數（PyMilvus 2.6 及後續版本）。</p>
<table>
<thead>
<tr><th>參數</th><th>類型</th><th>說明</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>伺服器位址，例如<code translate="no">http://127.0.0.1:19530</code> 或<code translate="no">https://api.cloud.zilliz.com</code> 。</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>目標集合。</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>目標資料庫。作為 RBAC 的<code translate="no">DB-Name</code> 標頭傳送。</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>Milvus 實例已可存取的檔案，例如位於 MinIO 上的檔案。這些是<strong>伺服器端的路徑，而非物件 URL</strong>。 每個子清單代表一個 JSON 或 Parquet 檔案，或一組 NumPy 檔案。當<code translate="no">options</code> 攜帶<code translate="no">storage.*</code> 來源設定時，每個項目則會轉為相對於外部來源儲存桶的物件金鑰；請參閱「<a href="#Import-from-an-external-S3-compatible-bucket">從外部 S3 相容儲存桶匯入</a>」。</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>目標分區。此參數是透過額外的關鍵字引數傳入，而非宣告的參數，因此很容易在簽名中被忽略。對於使用分區金鑰的集合，請將其留空。</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>雲端物件儲存中的單一物件 URL。已由<code translate="no">object_urls</code> 取代。</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>雲端物件儲存上的物件 URL，例如<code translate="no">s3://bucket/prefix/1.parquet</code> 。每個子清單代表一個物件或一個以<code translate="no">/</code> 結尾的前綴。請使用此選<strong>項取代</strong> <code translate="no">files</code> ；兩者屬於不同的傳輸方式，並非同義詞。</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>Zilliz Cloud 叢集 ID。</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>Zilliz Cloud 專案 ID，用於專案資料庫。</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>專案資料庫的區域。</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>API 金鑰，或針對自架設實例的<code translate="no">username:password</code> 。</td></tr>
<tr><td><code translate="no">access_key</code> /<code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td><code translate="no">object_urls</code> 的物件儲存憑證。</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>用於短期物件儲存憑證的會話代幣。</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>要匯入的 Zilliz Cloud 儲存卷。需具備<code translate="no">data_paths</code> 服務。</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td><code translate="no">volume_name</code> 內的路徑。每個子清單代表一個檔案或以<code translate="no">/</code> 結尾的前綴。</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> 或<code translate="no">str</code></td><td>驗證伺服器 TLS 憑證；預設為<code translate="no">True</code> 。字串將被視為 CA 憑證束路徑。</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> 或<code translate="no">tuple</code></td><td>用於雙向 TLS 的客戶端憑證：一個檔案路徑，或一個<code translate="no">('cert', 'key')</code> 對。</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>併入請求中的額外 HTTP 標頭；若值相同，則以呼叫方設定的值為準。可用於傳送冪等性金鑰，例如<code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code> ；請參閱「<a href="/docs/zh-hant/idempotent-import.md">冪等性批量匯入</a>」。</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>其他匯入選項將透過請求正文轉發至伺服器，例如<code translate="no">auto_commit</code> ，或是用於從外部 S3 相容儲存桶讀取來源檔案的<code translate="no">storage.*</code> 參數；請參閱「<a href="#Import-from-an-external-S3-compatible-bucket">從外部 S3 相容儲存桶匯入</a>」。</td></tr>
</tbody>
</table>
<p>任何剩餘的關鍵字參數都會轉發至<code translate="no">requests.post</code> ，因此<code translate="no">timeout</code> 和<code translate="no">proxies</code>
在此處的運作方式與該處相同。此封裝函式預設會傳送 20 秒的超時設定。</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">CDC 複製中的快照匯入<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>基於快照的匯入支援一項額外選項，可根據來源叢集的各通道刷新點修剪快照尾部，以避免 CDC 重播時產生重複資料。將快照匯入現有集合的流程屬於備份與還原工具的一部分，而非常規匯入流程；詳情請參閱<a href="/docs/zh-hant/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">Milvus CDC 文件</a>。</p>
<h2 id="Check-import-progress" class="common-anchor-header">檢查匯入進度<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>取得匯入工作 ID 後，可透過以下方式檢查匯入進度：</p>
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
<p>可能的回應如下：</p>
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
<h2 id="List-Import-Jobs" class="common-anchor-header">列出匯入工作<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以透過以下方式列出特定集合所對應的所有匯入工作：</p>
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
<p>可能的值如下：</p>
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
<h2 id="Limitations" class="common-anchor-header">限制<button data-href="#Limitations" class="anchor-icon" translate="no">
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
<li><p>每個匯入檔案的大小不得超過<strong>16 GB</strong>。</p></li>
<li><p>每個匯入請求的檔案數量上限不得超過<strong>1024 個</strong>。每個匯入請求的資料量上限為：每檔 16 GB × 1024 檔 = 16 TB。</p></li>
<li><p>同時進行的匯入請求數量上限為<strong>1024</strong> 個。</p></li>
</ul>
<ul>
<li><p>每個匯入請求中僅能指定一個分區名稱。若未指定分區名稱，資料將插入預設分區。此外，若您已在目標集合中設定「分區金鑰」，則無法在匯入請求中設定分區名稱。</p></li>
<li><p>從外部儲存桶讀取來源檔案的 `<code translate="no">storage.*</code> ` 選項僅適用於一般檔案匯入。這些選項無法與備份還原、基於快照的匯入、僅刪除區段的匯入，或複製（CDC）拓撲結構併用。詳細資訊請參閱《<a href="#Import-from-an-external-S3-compatible-bucket">從外部 S3 相容儲存桶匯入</a>》。</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">限制條件<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>在匯入資料之前，請確保您已了解以下 Milvus 行為相關的限制：</p>
<ul>
<li><p>關於「載入」行為的限制：</p>
<ul>
<li>若某個集合在匯入前已載入，您可在匯入完成後使用 `<code translate="no">refresh_load</code> ` 函式來載入新匯入的資料。</li>
</ul></li>
<li><p>關於查詢與搜尋行為的限制：</p>
<ul>
<li><p>在匯入工作狀態顯示為「<strong>已完成</strong>」之前，新匯入的資料在查詢與搜尋中絕對不會被檢索到。</p></li>
<li><p>一旦工作狀態變為「<strong>已完成</strong>」，</p>
<ul>
<li><p>若集合尚未載入，您可以使用 `<code translate="no">load</code> ` 函式來載入新匯入的資料。</p></li>
<li><p>若集合已載入，您可以呼叫 `<code translate="no">load(is_refresh=True)</code> ` 來載入已匯入的資料。</p></li>
</ul></li>
</ul></li>
<li><p>關於刪除行為的限制：</p>
<ul>
<li><p>在匯入工作狀態變為「<strong>已完成</strong>」之前，刪除操作無法保證成功，結果可能成功也可能失敗。</p></li>
<li><p>當工作狀態為「<strong>已完成</strong>」後進行刪除，則保證成功。</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">建議<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>我們強烈建議使用多檔案匯入功能，此功能可讓您在單一請求中上傳多個檔案。此方法不僅能簡化匯入流程，更能顯著提升匯入效能。同時，透過整合上傳作業，您可以減少花在資料管理上的時間，並使工作流程更為高效。</p>
