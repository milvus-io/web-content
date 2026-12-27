---
id: manage-file-resources.md
title: 管理檔案資源
summary: 註冊並管理 Milvus 文字分析器可在執行時載入的外部字典檔案。
---
<h1 id="Manage-File-Resources" class="common-anchor-header">管理檔案資源<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>檔案資源</strong>是伺服器註冊的外部辭典檔案參考，文字分析器會在執行時使用該檔案。在 Milvus 3.0 中，有四個分析器元件可從檔案資源載入其辭典，而非從內嵌陣列載入：</p>
<table>
   <tr>
     <th><p><strong>分析器元件</strong></p></th>
     <th><p><strong>可接受檔案資源的參數</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/zh-hant/jieba-tokenizer.md">Jieba 分詞器</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh-hant/stop-filter.md">停用詞過濾器</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh-hant/decompounder-filter.md">拆詞器濾波器</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh-hant/synonym-filter.md">同義詞過濾器</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>檔案資源可解決內嵌字典陣列的兩個實際問題：</p>
<ul>
<li><p>真實的字典通常體積龐大。一個中文 Jieba 詞彙表可能包含數萬行；同義詞表通常包含數千條規則。將它們內嵌到分析器配置中並不切實際。</p></li>
<li><p>同一個字典通常會被多個集合共用。只需註冊一次，之後透過名稱引用，既能保持模式檔案的精簡，也能讓字典更新僅需一次操作。</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">檔案資源類型<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 支援兩種管理職責不同的檔案資源類型：</p>
<table>
   <tr>
     <th><p><strong>類型</strong></p></th>
     <th><p><strong>檔案存放位置</strong></p></th>
     <th><p><strong>由誰管理該檔案</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>遠端</strong></p></td>
     <td><p>位於您的 Milvus 叢集已設定為使用的物件儲存庫（MinIO / S3 / GCS / Azure）中</p></td>
     <td><p>Milvus 透過<code translate="no">add_file_resource</code> /<code translate="no">remove_file_resource</code> /<code translate="no">list_file_resources</code> 客戶端 API</p></td>
     <td><p>建議用於大多數部署情境。</p></td>
   </tr>
   <tr>
     <td><p><strong>本機</strong></p></td>
     <td><p>位於每個 Milvus 元件（DataNode、QueryNode、StreamingNode）本機檔案系統上的相同絕對路徑</p></td>
     <td><p>您需自行掛載該檔案，例如透過 Kubernetes 卷宗</p></td>
     <td><p>適用於您希望在 Milvus 外部管理字典檔案的開源／自行託管情境。</p></td>
   </tr>
</table>
<p>本頁其餘內容將逐步說明這兩種類型，並從較常見的「遠端」類型開始介紹。</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">允許的目錄與大小限制<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 引入了適用於<strong>新建立</strong>資源及分析器字典的准入限制：</p>
<table>
   <tr>
     <th><p><strong>您放置的內容</strong></p></th>
     <th><p><strong>預設存放位置</strong></p></th>
     <th><p><strong>由以下項目設定</strong></p></th>
   </tr>
   <tr>
     <td><p>遠端檔案資源（已註冊物件）</p></td>
     <td><p>以<code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> 開頭的物件金鑰 — 例如<code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> （完整的物件金鑰前綴；若為空，則使用儲存根目錄加上<code translate="no">file_resource</code> ；需重新啟動）</p></td>
   </tr>
   <tr>
     <td><p>本機磁碟部署中的檔案資源</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/file_resource</code> 下的絕對路徑（預設為<code translate="no">/var/lib/milvus/data/file_resource</code> ）</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> （絕對目錄；本機請求路徑可以此為基準）</p></td>
   </tr>
   <tr>
     <td><p>本機分析器字典（<code translate="no">"type": "local"</code> ）</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/analyzer</code> 下的路徑（預設為<code translate="no">/var/lib/milvus/data/analyzer</code> ）</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> （絕對目錄；相對字典路徑會以此為基準進行拼接；需重新啟動）</p></td>
   </tr>
</table>
<p>大小限制，兩者預設值皆為<strong>64 MiB</strong>：</p>
<ul>
<li>已註冊的檔案資源：<code translate="no">common.fileResource.maxFileSize</code> （預設為<code translate="no">64m</code> ）。Milvus 會在執行<code translate="no">add_file_resource</code> 時讀取該物件，並拒絕大於此限制的檔案。</li>
<li>分析器字典：<code translate="no">function.analyzer.max_dict_size</code> （預設值為<code translate="no">67108864</code> 位元組），當新分析器或已變更的分析器載入其字典時會套用此限制。</li>
</ul>
<p>相容性規則：<strong>現有的註冊項目與現有模式不會重新檢查。</strong>在分界點之前已註冊的資源仍會繼續運作，且在建立模式時解析的字典路徑會被保留，因此若您日後變更基礎目錄，先前建立的模式也不會被重新定位。對<code translate="no">common.fileResource.allowedPath</code> 、<code translate="no">function.analyzer.local_resource_path</code> 及<code translate="no">function.analyzer.max_dict_size</code> 的變更需重新啟動服務。</p>
<h2 id="Prerequisites" class="common-anchor-header">先決條件<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p><strong>對於遠端</strong>檔案資源，您的 Milvus 部署必須已配置物件儲存庫。大多數部署已預先配置好 — 請檢查您的<code translate="no">milvus.yaml</code> 中的<code translate="no">minio:</code> 部分（或等效的 Helm 圖表值）。請注意<code translate="no">bucketName</code> 和<code translate="no">rootPath</code> 的值；您在註冊檔案資源時將需要這些值。 新註冊的資源必須將物件放置於允許的物件金鑰前綴之下 — 預設為儲存根目錄加上<code translate="no">file_resource/</code> （請參閱「<a href="#allowed-directories-and-size-limits">允許的目錄與大小限制</a>」）。</p></li>
<li><p><strong>對於本機</strong>檔案資源，您必須能夠將檔案放置於每個 Milvus Pod／容器中的相同絕對路徑下。具體實現方式取決於您的部署方式（綁定掛載、由 ConfigMap 支援的卷、初始化容器等）。</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">註冊遠端檔案資源<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>註冊遠端檔案資源是一個三步驟的工作流程：<strong>將</strong>檔案<strong>上傳</strong>至物件儲存、以選定的名稱向 Milvus<strong>註冊</strong>該檔案，然後從任何需要該檔案的分析器中<strong>引用</strong>它。</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">步驟 1. 將字典檔案上傳至物件儲存<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>請使用您自有的工具（<code translate="no">mc</code> 、<code translate="no">aws s3 cp</code> 、<code translate="no">boto3</code> 或任何相容於 S3 的客戶端），將檔案上傳至 Milvus 已設定使用的儲存桶中。</p>
<p>例如，若<code translate="no">milvus.yaml</code> 包含：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>將名為<code translate="no">chinese_terms.txt</code> 的檔案上傳至預設的<code translate="no">file_resource</code> 子目錄下，該物件將存放於<code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code> 。</p>
<p>您將在步驟 2 中傳遞給<code translate="no">add_file_resource</code> 的<code translate="no">path</code> 參數<strong>，</strong>即是<strong>完整的物件金鑰，包含 rootPath 前綴與<code translate="no">file_resource</code> 目錄</strong>— 以上例而言，即為<code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code> 。前綴下的嵌套子目錄是被允許的，例如<code translate="no">file/file_resource/dicts/chinese_terms.txt</code> 。以下兩種情況可能會導致失敗：</p>
<ul>
<li>若鍵值位於允許的前綴範圍之外（例如僅為<code translate="no">&quot;file/chinese_terms.txt&quot;</code> 或<code translate="no">&quot;chinese_terms.txt&quot;</code> ），系統將以錯誤訊息<code translate="no">file resource path is outside the configured directory</code> 拒絕該請求。</li>
<li>若前綴下的鍵所對應的物件不存在，則會被拒絕並顯示錯誤訊息<code translate="no">file resource path not exist</code> — 請先上傳檔案，然後重試。</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">步驟 2. 透過<code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
<p><code translate="no">add_file_resource</code> 會同步進行驗證：該呼叫僅在 Milvus 確認物件確實存在於<code translate="no">path</code> （位於已設定的物件儲存庫中<strong>），且</strong>其大小未超過限制後才會返回（Milvus 會在註冊時讀取該物件；預設上限為 64 MiB，可透過<code translate="no">common.fileResource.maxFileSize</code> 設定）。 若物件不存在，呼叫會拋出<code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> ；若物件過大，呼叫將因<code translate="no">size ... exceeds common.fileResource.maxFileSize</code> 錯誤而失敗——請縮小檔案或提高限制後再嘗試。</p>
<p>對於未變更的註冊，此呼叫具有幂等性：若使用相同的<code translate="no">name</code> 和<code translate="no">path</code> 兩次呼叫<code translate="no">add_file_resource</code> ，不會產生重複項目，且未變更的註冊也不會被重新檢查。若使用不同的<code translate="no">path</code> 註冊相同的<code translate="no">name</code> ，將因<code translate="no">file resource &lt;name&gt; already exists</code> 而失敗 — 若需將名稱指向另一個檔案，請先移除該資源。</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">步驟 3. 從分析器引用檔案資源<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>凡是分析器參數接受檔案引用（<code translate="no">extra_dict_file</code> 、<code translate="no">stop_words_file</code> 、<code translate="no">word_list_file</code> 、<code translate="no">synonyms_file</code> ）之處，請使用標準的遠端形式：</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>這四個分析器參數的結構完全相同；僅外圍的分析器鍵（key）有所不同。關於各分析器的具體範例，請參閱 Jieba 詞元化器、停用詞過濾器、複詞拆分過濾器以及同義詞過濾器。</p>
<p>參數名稱應為<code translate="no">resource_name</code> 和<code translate="no">file_name</code> —— 而非<code translate="no">name</code> 和<code translate="no">file</code> 。若使用<code translate="no">name</code> /<code translate="no">file</code> （或<code translate="no">&quot;type&quot;: &quot;resource&quot;</code> 代替<code translate="no">&quot;type&quot;: &quot;remote&quot;</code> ），將在分析器建立時觸發<code translate="no">MilvusException</code> 錯誤，並顯示類似<code translate="no">resource name of remote file ... must be set</code> 的訊息。</p>
<h2 id="List-file-resources" class="common-anchor-header">列出檔案資源<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
<p><code translate="no">list_file_resources()</code> 會傳回一組<code translate="no">FileResourceInfo</code> 物件的清單，每個物件皆具備<code translate="no">.name</code> 與<code translate="no">.path</code> 屬性。若叢集為空，則會傳回<code translate="no">[]</code> 。此處不提供針對個別資源的<code translate="no">get</code> 操作；<code translate="no">list_file_resources</code> 是唯一的讀取 API。</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">移除檔案資源<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
<p><code translate="no">remove_file_resource</code> 具有幂等性：若對不存在的名稱呼叫此方法，將傳回<code translate="no">None</code> 而不觸發任何錯誤。</p>
<p>在移除檔案資源之前，請先刪除或修改任何其分析器設定中引用該資源的集合。將檔案資源保留至沒有任何集合依賴它為止，可避免資源移除後分析器查詢失敗的風險。</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">使用本機檔案資源<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>本地</strong>檔案資源直接指向每個 Milvus 元件本地檔案系統上的路徑。此處不會呼叫<code translate="no">add_file_resource</code> —— Milvus 不會追蹤本地資源。您需自行將檔案放置於每個相關 Pod 或容器的相同路徑下，然後透過路徑進行引用：</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>本機字典路徑會根據分析器字典目錄（<code translate="no">function.analyzer.local_resource_path</code> ，預設為<code translate="no">&lt;localStorage.path&gt;/analyzer</code> ，即<code translate="no">/var/lib/milvus/data/analyzer</code> ）進行解析。<strong>相對路徑</strong> <code translate="no">path</code> 會與該目錄結合，而解析後的絕對路徑會與模式一併儲存，因此日後對基礎目錄的變更不會影響現有模式的目標路徑。<strong>絕對</strong>路徑必須位於該目錄之下；位於該目錄之外的路徑將被拒絕，包含符號連結（<code translate="no">file path is outside the configured directory or contains a symbolic link</code> ）的路徑亦同。檔案本身必須是常規檔案，且當新分析器或已變更的分析器載入該檔案時，其大小受<code translate="no">function.analyzer.max_dict_size</code> （預設 64 MiB）限制。</p>
<p>請注意目錄的區別：本地分析器字典位於<code translate="no">&lt;localStorage.path&gt;/analyzer</code> 之下，而「<a href="#allowed-directories-and-size-limits">允許的目錄與大小限制</a>」中所述的<code translate="no">&lt;localStorage.path&gt;/file_resource</code> 目錄，則適用於透過<code translate="no">add_file_resource</code> 管理、且部署於本地磁碟上的資源。</p>
<p>本機檔案資源僅在您能控制 DataNodes、QueryNodes 和 StreamingNodes 檔案系統的部署環境中有效——通常是部署於裸機上的自託管 Milvus，或可在其中新增卷掛載的 Kubernetes 叢集。 該檔案必須在每個元件上位於完全相同的絕對路徑；否則，某些節點在載入分析器時會失敗。</p>
<p>該檔案會在分析器首次建立時被開啟。若此時路徑不存在，分析器建立將因「<code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> 」而失敗。</p>
<h2 id="Considerations" class="common-anchor-header">注意事項<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>全叢集範圍的可用性並非即時生效。</strong>在 `<code translate="no">add_file_resource</code> ` 返回後，Milvus 會將該檔案同步至每個需要它的元件。在此短暫期間內，若某些節點尚未完成同步，引用該資源的集合可能無法成功建立。通常的解決方法是在幾秒鐘後重新嘗試建立呼叫。</p></li>
<li><p><strong>僅在沒有任何集合依賴該資源時才進行移除。</strong>在呼叫<code translate="no">remove_file_resource</code> 之前，請先刪除或修改任何分析器配置中引用該資源的集合，以避免分析器查詢時因找不到檔案而失敗。</p></li>
<li><p><strong>僅限元資料。</strong> <code translate="no">list_file_resources()</code> 會傳回<code translate="no">name</code> 和<code translate="no">path</code> —— 其中不包含大小、校驗和、上傳時間或其他元資料。如有需要，請使用您自己的命名規範來追蹤字典版本。</p></li>
</ul>
