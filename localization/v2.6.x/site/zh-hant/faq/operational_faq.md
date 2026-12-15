---
id: operational_faq.md
summary: 查閱有關 Milvus 運作的常見問題解答。
title: 運作常見問題
---
<h1 id="Operational-FAQ" class="common-anchor-header">運作常見問題<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">什麼是 QueryNode 委派者，其職責為何？</h4><p>當集合載入時，QueryNode 會訂閱 DML 頻道，以接收來自訊息佇列的插入與刪除訊息。訂閱這些頻道的 QueryNode（稱為「委派者」）負責：</p>
<ul>
<li>管理因持續插入操作而需要額外記憶體的增長區段。</li>
<li>接收刪除訊息，並將其轉發給持有相關區段的其他 QueryNode。</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">如何識別集合的委派節點？</h4><p>使用 Birdwatcher。</p>
<p>請依照<a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">此處說明</a>安裝 Birdwatcher，然後執行以下指令：</p>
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
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">若查詢節點的記憶體使用量不均衡，可調整哪些參數？</h4><p>有時，查詢節點的記憶體使用量會有所差異，因為部分節點會擔任委派節點而消耗更多 RAM。若某個委派節點的記憶體使用量過高，請調整 queryCoord.delegatorMemoryOverloadFactor 參數，將已封存的區段轉移至其他節點，以減少 RAM 使用量。</p>
<ul>
<li>預設值為 0.1。</li>
<li>提高此數值（例如設為 0.3 或更高），將促使系統從過載的委派節點將更多密封區段卸載至其他查詢節點，有助於平衡記憶體使用量。您亦可嘗試將數值提高至 1，這表示委派節點將不會載入任何密封區段。</li>
</ul>
<p>若您不想重新啟動叢集，可透過 birdwatcher 修改 milvus 設定：</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">如何為集合設定 shard_num？</h4><p>根據最佳實務，對於包含 768 維向量的集合，建議每約 1 億個向量至少使用 1 個分片。若為高寫入負載的使用情境，則建議每約 1 億個向量使用 4 個分片。</p>
<p>例如：若您有 1 億個向量，請使用 1 至 4 個分片；若您有 5 億個向量，請使用 5 至 10 個分片。</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">如果無法從 Docker Hub 拉取 Milvus Docker 映像檔該怎麼辦？</h4><p>若您無法從 Docker Hub 拉取 Milvus Docker 映像檔，請嘗試新增其他註冊表鏡像。</p>
<p>中國大陸的用戶可將網址「https://registry.docker-cn.com」新增至<strong>/etc.docker/daemon.json</strong> 中的 registry-mirrors 陣列中。</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Docker 是安裝和執行 Milvus 的唯一方式嗎？</h4><p>Docker 雖是部署 Milvus 的高效方式，但並非唯一途徑。您亦可透過原始碼部署 Milvus，此方式需使用 Ubuntu（18.04 或更高版本）或 CentOS（7 或更高版本）。更多資訊請參閱<a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">《從原始碼建置 Milvus》</a>。</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">哪些主要因素會影響召回率？</h4><p>召回率主要受索引類型和搜尋參數的影響。</p>
<p>對於 FLAT 索引，Milvus 會在集合內進行窮舉掃描，回傳率為 100%。</p>
<p>對於 IVF 索引，nprobe 參數決定了在集合內搜尋的範圍。增加 nprobe 會提高被搜尋向量的比例及召回率，但會降低查詢效能。</p>
<p>對於 HNSW 索引，ef 參數決定圖搜尋的廣度。增加 ef 會增加圖上搜尋的點數及召回率，但會降低查詢效能。</p>
<p>如需更多資訊，請參閱《<a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">向量索引》</a>。</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">為何我對配置檔案所做的變更未生效？</h4><p>Milvus 不支援在執行期間修改設定檔。您必須重新啟動 Milvus Docker，設定檔的變更才會生效。</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">如何確認 Milvus 是否已成功啟動？</h4><p>若使用 Docker Compose 啟動 Milvus，請執行 `<code translate="no">docker ps</code> ` 以查看有多少個 Docker 容器正在運行，並檢查 Milvus 服務是否已正確啟動。</p>
<p>對於 Milvus 獨立執行模式，您應能觀察到至少三個正在運行的 Docker 容器，其中一個是 Milvus 服務，另外兩個分別是 etcd 管理服務和儲存服務。如需更多資訊，請參閱《<a href="/docs/zh-hant/v2.6.x/install_standalone-docker.md">安裝 Milvus 獨立執行版</a>》。</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">為何日誌檔案中的時間與系統時間不同？</h4><p>時間差異通常是因為主機未採用協調世界時（UTC）所致。</p>
<p>Docker 映像中的日誌檔案預設使用 UTC。若您的主機未採用 UTC，便可能發生此問題。</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">如何確認我的 CPU 是否支援 Milvus？</h4><p>Milvus 的運算操作取決於 CPU 是否支援 SIMD（單一指令、多重資料）擴充指令集。您的 CPU 是否支援 SIMD 擴充指令集，對於 Milvus 內的索引建置與向量相似度搜尋至關重要。請確保您的 CPU 至少支援以下其中一種 SIMD 指令集：</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>請執行 lscpu 指令，以檢查您的 CPU 是否支援上述 SIMD 指令集：</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">為何 Milvus 在啟動時會回傳「<code translate="no">illegal instruction</code> 」？</h4><p>Milvus 要求您的 CPU 必須支援某種 SIMD 指令集：SSE4.2、AVX、AVX2 或 AVX512。CPU 必須至少支援其中一種，才能確保 Milvus 正常運作。若在啟動時出現「<code translate="no">illegal instruction</code> 」錯誤，表示您的 CPU 並不支援上述四種指令集中的任何一種。</p>
<p>請參閱<a href="/docs/zh-hant/v2.6.x/prerequisite-docker.md">CPU 對 SIMD 指令集的支援情況</a>。</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">我可以在 Windows 上安裝 Milvus 嗎？</h4><p>可以。您可以透過編譯原始碼或安裝二進位套件，在 Windows 上安裝 Milvus。</p>
<p>請參閱《<a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">在 Windows 上執行 Milvus</a>》以了解如何在 Windows 上安裝 Milvus。</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">我在 Windows 上安裝 pymilvus 時遇到錯誤，該怎麼辦？</h4><p>請嘗試使用以下指令將 pymilvus 更新至最新版本。</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">在斷開網路連線的情況下，我可以部署 Milvus 嗎？</h4><p>可以。您可以在離線環境中安裝 Milvus。請參閱《<a href="/docs/zh-hant/v2.6.x/install_offline-helm.md">離線安裝 Milvus</a>》以獲取更多資訊。</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Milvus 產生的日誌該去哪裡找？</h4><p>Milvus 的日誌預設會輸出至 stderr（標準錯誤輸出）和 stout（標準輸出），但我們強烈建議您在生產環境中將日誌重定向至持久化卷。要執行此操作，請更新<strong>milvus.yaml</strong> 中的<code translate="no">log.file.rootPath</code> 。此外，若您是透過<code translate="no">milvus-helm</code> 圖表部署 Milvus，還需先透過<code translate="no">--set log.persistence.enabled=true</code> 啟用日誌持久化功能。</p>
<p>若您未變更設定，亦可透過 `kubectl logs<pod-name> ` 或 `docker logs CONTAINER` 來查找日誌。</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">在將資料插入分段之前，我可以為該分段建立索引嗎？</h4><p>可以。但我們建議在為每個區段建立索引之前，先分批插入資料，每批資料不應超過 256 MB。</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">我可以在多個 Milvus 實例之間共用同一個 etcd 實例嗎？</h4><p>可以，您可以讓多個 Milvus 實例共用同一個 etcd 實例。要做到這一點，您需要在啟動每個 Milvus 實例之前，於其配置檔案中將<code translate="no">etcd.rootPath</code> 設定為各自不同的值。</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">我能否讓多個 Milvus 實例共用同一個 Pulsar 實例？</h4><p>可以，您可以讓多個 Milvus 實例共用同一個 Pulsar 實例。要做到這一點，您可以</p>
<ul>
<li>若您的 Pulsar 實例已啟用多租戶功能，請考慮為每個 Milvus 實例分配獨立的租戶或命名空間。為此，您需要在啟動各 Milvus 實例之前，將其配置檔案中的<code translate="no">pulsar.tenant</code> 或<code translate="no">pulsar.namespace</code> 設定為各自獨一無二的值。</li>
<li>若您不打算在 Pulsar 實例上啟用多租戶功能，請考慮在啟動 Milvus 實例之前，將各實例的配置檔案中<code translate="no">msgChannel.chanNamePrefix.cluster</code> 設定為各自唯一的值。</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">我能否讓多個 Milvus 實例共用同一個 MinIO 實例？</h4><p>是的，您可以讓多個 Milvus 實例共用同一個 MinIO 實例。要做到這一點，您需要在啟動每個 Milvus 實例之前，將其配置檔案中的 `<code translate="no">minio.rootPath</code> ` 設定為該實例專屬的唯一值。</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">如何處理錯誤訊息「<code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> 」？</h4><p>錯誤訊息「<code translate="no">Illegal uri [example.db]</code> 」表示您正嘗試使用較舊版本的 PyMilvus 連線至 Milvus Lite，而該版本不支援此類連線方式。要解決此問題，請將您的 PyMilvus 升級至至少 2.4.2 版本，該版本已包含對連線至 Milvus Lite 的支援。</p>
<p>您可以使用以下指令升級 PyMilvus：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">為何我獲得的結果數量少於我在搜尋／查詢中設定的<code translate="no">limit</code> ？</h4><p>您獲得的結果數量少於指定的<code translate="no">limit</code> ，可能有以下幾種原因：</p>
<ul>
<li><p><strong>資料有限</strong>：該集合中的實體數量可能不足以滿足您所要求的上限。若集合中的實體總數少於上限，您自然會收到較少的結果。</p></li>
<li><p><strong>主鍵重複</strong>：當多個實體共用同一主鍵時，搜尋或查詢結果中包含的獨特主鍵數量可能會少於請求數量。請參閱《<a href="#how-do-i-identify-entities-with-duplicate-primary-keys">如何識別具有重複主鍵的實體？</a>》。</p></li>
<li><p><strong>匹配結果不足</strong>：您的搜尋篩選條件可能過於嚴格，導致符合相似度閾值的實體數量減少。若搜尋條件設定過於嚴格，將導致匹配的實體數量不足，進而使結果數量少於預期。</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">如何識別具有重複主鍵的實體？</h4><p>查詢和向量搜尋結果可能會遺漏主鍵相同的實體。即使增加搜尋限制或使用查詢迭代器分頁瀏覽查詢結果，仍可能遺漏重複的記錄。</p>
<p>若要進行全集合範圍的稽核，請使用相容的<a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus Spark 連接器</a>。首先，使用相同的 Milvus 版本、連接器版本及儲存配置來測試掃描。插入兩筆具有相同主鍵但其他欄位不同的資料列，並確認掃描結果能返回這兩筆資料列。</p>
<p>將目標集合掃描至 Spark DataFrame 中。依主鍵對資料列進行分組，保留出現次數大於一的主鍵，並將這些主鍵重新加入同一個 DataFrame 中，以擷取相符的資料列。若無法驗證掃描範圍是否涵蓋您欲稽核的記錄，請將結果視為部分清單。</p>
<p>有關整合範例，請參閱《<a href="/docs/zh-hant/v2.6.x/integrate_with_spark.md">使用 Apache Spark 與 Milvus</a>》。</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. 造成此問題的原因為何？該如何解決？</h4><p>此錯誤發生於您嘗試在 Windows 平台上使用 Milvus Lite 時。Milvus Lite 主要設計用於 Linux 環境，可能不支援 Windows 的原生運作。</p>
<p>解決方案是使用 Linux 環境：</p>
<ul>
<li>使用基於 Linux 的作業系統或虛擬機器來執行 Milvus Lite。</li>
<li>此方法可確保與該函式庫的依賴項及功能相容。</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Milvus 中的「長度超過最大長度」錯誤是什麼？該如何理解並處理？</h4><p>當資料元素的大小超過集合或欄位的最大允許大小時，Milvus 便會出現「長度超過最大長度」的錯誤。以下是一些範例與說明：</p>
<ul>
<li><p>JSON 欄位錯誤：<code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>字串長度錯誤：<code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>VarChar 欄位錯誤：<code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>要理解並解決這些錯誤：</p>
<ul>
<li>請注意，Python 中的 `<code translate="no">len(str)</code> ` 表示字元數，而非位元組大小。</li>
<li>對於 VARCHAR 和 JSON 等基於字串的資料類型，請使用 `<code translate="no">len(bytes(str, encoding='utf-8'))</code> ` 來確定實際的位元組大小，這正是 Milvus 用於「最大長度」的參數。</li>
</ul>
<p>Python 範例：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. 造成此錯誤的原因為何？該如何解決？</h4><p>此錯誤表示您正嘗試使用較舊版本的 pymilvus 連線至 Milvus Lite，而該版本並不支援此功能。要解決此問題，請將您的 pymilvus 升級至至少 2.4.2 版。此版本支援連線至 Milvus Lite。升級時，請使用以下指令：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">還有疑問嗎？</h4><p>您可以：</p>
<ul>
<li>前往 GitHub 瀏覽<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>專案。歡迎提出問題、分享想法，並協助他人。</li>
<li>加入我們的<a href="https://discuss.milvus.io/">Milvus 論壇</a>或<a href="https://discord.com/invite/8uyFbECzPX">Discord 頻道</a>，以獲得支援並參與我們的開源社群。</li>
</ul>
