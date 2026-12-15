---
id: product_faq.md
summary: 查閱有關全球最先進向量資料庫的常見問題解答。
title: 產品常見問題
---
<h1 id="Product-FAQ" class="common-anchor-header">產品常見問題<button data-href="#Product-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="How-much-does-Milvus-cost" class="common-anchor-header">Milvus 的價格是多少？</h4><p>Milvus 是一個 100% 免費的開源專案。</p>
<p>若將 Milvus 用於生產環境或分發用途，請遵守<a href="http://www.apache.org/licenses/LICENSE-2.0">Apache 授權條款 2.0</a>。</p>
<p>Milvus 的開發公司 Zilliz 亦為不希望自行建置與維護分散式實例的用戶，提供該平台的完全託管雲端版本。<a href="https://zilliz.com/cloud">Zilliz Cloud</a>會自動維護資料可靠性，並讓用戶僅需按實際使用量付費。</p>
<h4 id="Does-Milvus-support-non-x86-architectures" class="common-anchor-header">Milvus 是否支援非 x86 架構？</h4><p>是的，Milvus 同時支援 x86 與 ARM 架構。透過多種部署選項（包括 Docker 映像檔、RPM/DEB 套件以及 Milvus Lite），皆可獲得 ARM64 支援。</p>
<p>針對 x86 平台，為獲得最佳效能，您的 CPU 應支援以下任一指令集：SSE4.2、AVX、AVX2 或 AVX512。至於 ARM 平台，Milvus 可運行於基於 ARM64 的處理器上，包括 Apple M1/M2 晶片及其他 ARM64 系統。</p>
<h4 id="Where-does-Milvus-store-data" class="common-anchor-header">Milvus 將資料儲存於何處？</h4><p>Milvus 處理兩種類型的資料：插入資料與元資料。</p>
<p>插入資料（包括向量資料、標量資料及集合專屬的資料結構）會以增量日誌的形式儲存於持久性儲存裝置中。 Milvus 支援多種物件儲存後端，包括<a href="https://min.io/">MinIO</a>、<a href="https://aws.amazon.com/s3/?nc1=h_ls">AWS S3</a>、<a href="https://cloud.google.com/storage?hl=en#object-storage-for-companies-of-all-sizes">Google Cloud Storage</a>(GCS)、<a href="https://azure.microsoft.com/en-us/products/storage/blobs">Azure Blob Storage</a>、<a href="https://www.alibabacloud.com/product/object-storage-service">阿里雲 OSS</a> 以及<a href="https://www.tencentcloud.com/products/cos">騰訊雲物件儲存</a>(COS)。</p>
<p>元資料是在 Milvus 內部生成的。每個 Milvus 模組都有其專屬的元資料，並儲存於 etcd 中。</p>
<h4 id="Why-is-there-no-vector-data-in-etcd" class="common-anchor-header">為何 etcd 中沒有向量資料？</h4><p>etcd 負責儲存 Milvus 模組的元資料；MinIO 則負責儲存實體資料。</p>
<h4 id="Does-Milvus-support-inserting-and-searching-data-simultaneously" class="common-anchor-header">Milvus 是否支援同時插入與搜尋資料？</h4><p>是的。插入操作與查詢操作由兩個相互獨立的模組分別處理。從客戶端的角度來看，當插入的資料進入訊息佇列時，插入操作即告完成。然而，在插入的資料載入至查詢節點之前，是無法進行搜尋的。 對於包含增量資料且持續增長的分段，即使分段大小未達到索引建立閾值（計算公式為<code translate="no">dataCoord.segment.maxSize</code> ×<code translate="no">dataCoord.segment.sealProportion</code> ），Milvus 仍會自動建立臨時索引以確保高效的搜尋效能。您可以透過<a href="https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml#L440">Milvus 配置檔案</a>中的<code translate="no">queryNode.segcore.interimIndex.enableIndex</code> 配置參數來控制此行為——將其設定為<code translate="no">true</code> 可啟用臨時索引（預設值），而設定為<code translate="no">false</code> 則會停用此功能。</p>
<h4 id="Can-vectors-with-duplicate-primary-keys-be-inserted-into-Milvus" class="common-anchor-header">是否可以將具有重複主鍵的向量插入 Milvus？</h4><p>可以。標準的<a href="/docs/zh-hant/v2.6.x/insert-update-delete.md">插入操作</a>不會檢查主鍵是否已存在。若插入的主鍵與現有主鍵相同，系統會建立另一個具有相同主鍵的實體。</p>
<h4 id="When-vectors-with-duplicate-primary-keys-are-inserted-does-Milvus-treat-it-as-an-update-operation" class="common-anchor-header">當插入主鍵重複的向量時，Milvus 會將其視為更新操作嗎？</h4><p>標準的插入操作會新增一個實體。若要根據主鍵更新現有實體，請使用<a href="/docs/zh-hant/v2.6.x/upsert-entities.md">upsert 操作</a>。</p>
<p>若要調查集合中已存在的重複鍵，請參閱《<a href="/docs/zh-hant/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">如何識別具有重複主鍵的實體？</a>》。</p>
<h4 id="What-is-the-maximum-length-of-self-defined-entity-primary-keys" class="common-anchor-header">自定義實體主鍵的最大長度是多少？</h4><p>實體主鍵必須為非負的 64 位元整數。</p>
<h4 id="What-is-the-maximum-amount-of-data-that-can-be-added-per-insert-operation" class="common-anchor-header">每次插入操作最多可新增多少資料？</h4><p>單次插入操作的資料大小不得超過 1,024 MB。此為 gRPC 所設定的限制。</p>
<h4 id="Does-collection-size-impact-query-performance-when-searching-in-a-specific-partition" class="common-anchor-header">在特定分區中進行搜尋時，集合大小會影響查詢效能嗎？</h4><p>不會。若已指定搜尋的分區，Milvus 僅會搜尋指定的分區。</p>
<h4 id="Does-Milvus-need-to-load-the-entire-collection-when-partitions-are-specified-for-a-search" class="common-anchor-header">當為搜尋指定分區時，Milvus 是否需要載入整個集合？</h4><p>這取決於搜尋所需的数据。所有可能出現在搜尋結果中的分區，都必須在搜尋前載入。</p>
<ul>
<li>例如，若您僅需搜尋特定分區，則無需載入所有分區。請先呼叫 `<code translate="no">load_partition()</code> ` 載入目標分區<em>，然後</em>在 `<code translate="no">search()</code> ` 方法呼叫中指定分區。</li>
<li>若要搜尋所有分區，請呼叫 `<code translate="no">load_collection()</code> ` 來載入包含所有分區的完整集合。</li>
<li>若在搜尋前未能成功載入集合或特定分區，Milvus 將回傳錯誤。</li>
</ul>
<h4 id="Can-indexes-be-created-after-inserting-vectors" class="common-anchor-header">在插入向量後是否可以建立索引？</h4><p>可以。若先前已透過<code translate="no">create_index()</code> 為某個集合建立索引，Milvus 會自動為後續插入的向量建立索引。然而，Milvus 不會立即建立索引，直到新插入的向量填滿整個分段，且新建立的索引檔案與先前的那個分開為止。</p>
<h4 id="How-are-the-FLAT-and-IVFFLAT-indexes-different" class="common-anchor-header">FLAT 與 IVF_FLAT 索引有何不同？</h4><p>IVF_FLAT 索引會將向量空間劃分為列表簇。在預設的列表值 16,384 下，Milvus 會比較目標向量與所有 16,384 個簇的質心之間的距離，以返回最接近的簇。 接著，Milvus 會比較目標向量與選定簇中向量之間的距離，以取得最近的向量。與 IVF_FLAT 不同，FLAT 會直接比較目標向量與每個其他向量之間的距離。</p>
<p>當向量總數大致等於 nlist 時，就計算需求與搜尋效能而言，IVF_FLAT 與 FLAT 之間的差異微乎其微。然而，當向量數量超過 nlist 的兩倍或更多時，IVF_FLAT 便開始展現效能優勢。</p>
<p>更多資訊請參閱「<a href="/docs/zh-hant/v2.6.x/index.md">向量索引</a>」。</p>
<h4 id="How-does-Milvus-flush-data" class="common-anchor-header">Milvus 如何將資料寫入磁碟？</h4><p>當插入的資料被送入訊息佇列時，Milvus 會返回成功結果。然而，此時資料尚未寫入磁碟。隨後，Milvus 的資料節點會將訊息佇列中的資料以增量日誌的形式寫入持久化儲存裝置。若呼叫 `<code translate="no">flush()</code> `，資料節點將被迫立即將訊息佇列中的所有資料寫入持久化儲存裝置。</p>
<h4 id="What-is-normalization-Why-is-normalization-needed" class="common-anchor-header">何謂正規化？為何需要進行正規化？</h4><p>正規化是指將向量轉換為其範數等於 1 的過程。若使用內積來計算向量相似度，則必須對向量進行正規化。正規化後，內積即等於餘弦相似度。</p>
<p>更多資訊請參閱<a href="https://en.wikipedia.org/wiki/Unit_vector">維基百科</a>。</p>
<h4 id="Why-do-Euclidean-distance-L2-and-inner-product-IP-return-different-results" class="common-anchor-header">為何歐幾里得距離 (L2) 與內積 (IP) 會產生不同的結果？</h4><p>對於歸一化向量而言，歐幾里得距離 (L2) 在數學上等同於內積 (IP)。若這些相似度指標返回不同的結果，請檢查您的向量是否已進行歸一化</p>
<h4 id="Is-there-a-limit-to-the-total-number-of-collections-and-partitions-in-Milvus" class="common-anchor-header">Milvus 中集合（collection）和分區（partition）的總數是否有上限？</h4><p>有。您可以在一個 Milvus 實例中最多建立 65,535 個集合。在計算現有集合的數量時，Milvus 會將所有包含分片和分區的集合都計入其中。</p>
<p>舉例來說，假設您已建立 100 個集合，其中 60 個集合各有 2 個分片和 4 個分區，其餘 40 個集合則各有 1 個分片和 12 個分區。當前集合的數量可計算如下：</p>
<pre><code translate="no">60 * 2 * 4 + 40 * 1 * 12 = 960
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-do-I-get-fewer-than-k-vectors-when-searching-for-topk-vectors" class="common-anchor-header">為何在搜尋<code translate="no">topk</code> 向量時，得到的結果少於 k 個向量？</h4><p>在 Milvus 支援的索引中，IVF_FLAT 和 IVF_SQ8 實作了 k-means 聚類演算法。資料空間會被劃分為<code translate="no">nlist</code> 個聚類，而插入的向量則會分配至這些聚類中。 接著，Milvus 會選取<code translate="no">nprobe</code> 個最近的聚類，並比較目標向量與選取聚類中所有向量之間的距離，以返回最終結果。</p>
<p>若<code translate="no">nlist</code> 和<code translate="no">topk</code> 較大，而 nprobe 較小，則 nprobe 個聚類中的向量數量可能少於<code translate="no">k</code> 。因此，當您搜尋<code translate="no">topk</code> 個最近向量時，回傳的向量數量將少於<code translate="no">k</code> 。</p>
<p>為避免此情況，請嘗試將<code translate="no">nprobe</code> 設為較大值，並將<code translate="no">nlist</code> 和<code translate="no">k</code> 設為較小值。</p>
<p>請參閱「<a href="/docs/zh-hant/v2.6.x/index.md">向量索引</a>」以獲取更多資訊。</p>
<h4 id="What-is-the-maximum-vector-dimension-supported-in-Milvus" class="common-anchor-header">Milvus 支援的最大向量維度是多少？</h4><p>Milvus 預設可處理最高 32,768 維度的向量。您可以增加<code translate="no">Proxy.maxDimension</code> 的數值，以支援更高維度的向量。</p>
<h4 id="Does-Milvus-support-Apple-M1-CPU" class="common-anchor-header">Milvus 是否支援 Apple M1 CPU？</h4><p>是的，Milvus 支援 Apple M1/M2 CPU 及其他 Apple Silicon 處理器。透過 Docker 映像檔、RPM/DEB 套件以及 Milvus Lite，皆可獲得 ARM64 支援，使其相容於包括 M1、M2 及更新處理器在內的 Apple Silicon 晶片。</p>
<h4 id="What-data-types-does-Milvus-support-on-the-primary-key-field" class="common-anchor-header">Milvus 在主鍵欄位上支援哪些資料類型？</h4><p>在當前版本中，Milvus 同時支援 INT64 和字串。</p>
<h4 id="Is-Milvus-scalable" class="common-anchor-header">Milvus 是否具備可擴展性？</h4><p>是的。您可以透過 Kubernetes 上的 Helm Chart 部署包含多個節點的 Milvus 叢集。請參閱《<a href="/docs/zh-hant/v2.6.x/scaleout.md">擴展指南</a>》以獲取更多說明。</p>
<h4 id="What-are-growing-segment-and-sealed-segment" class="common-anchor-header">何謂「增長區段」與「封存區段」？</h4><p>當收到搜尋請求時，Milvus 會同時搜尋增量資料與歷史資料。 增量資料是指最近的更新，它們儲存於「增長區段」中；這些資料在達到閾值並持久化至物件儲存之前，會先緩存於記憶體中，並為其建立更高效的索引；而歷史資料則是較早前的更新，它們位於「封存區段」中，並已持久化至物件儲存。 增量資料與歷史資料共同構成完整的搜尋資料集。此設計使任何導入 Milvus 的資料皆可立即進行搜尋。對於 Milvus Distributed，則有更複雜的因素決定剛導入的記錄何時會出現在搜尋結果中。有關此方面的更多細節，請參閱「<a href="https://milvus.io/docs/tune_consistency.md">一致性層級</a>」。</p>
<h4 id="Is-Milvus-available-for-concurrent-search" class="common-anchor-header">Milvus 是否支援並行搜尋？</h4><p>是的。針對同一集合的查詢，Milvus 會同時搜尋增量資料與歷史資料。然而，針對不同集合的查詢則會依序進行。由於歷史資料可能是一個極其龐大的資料集，因此對歷史資料的搜尋相對耗時，且基本上會依序執行。</p>
<h4 id="Why-does-the-data-in-MinIO-remain-after-the-corresponding-collection-is-dropped" class="common-anchor-header">為何在刪除對應的集合後，MinIO 中的資料仍會保留？</h4><p>MinIO 中的資料設計上會保留一段時間，以便進行資料回滾。</p>
<h4 id="Does-Milvus-support-message-engines-other-than-Pulsar" class="common-anchor-header">Milvus 是否支援 Pulsar 以外的訊息引擎？</h4><p>是的。Milvus 2.1.0 支援 Kafka。</p>
<h4 id="Whats-the-difference-between-a-search-and-a-query" class="common-anchor-header">搜尋與查詢有何區別？</h4><p>在 Milvus 中，向量相似度搜尋是基於相似度計算和向量索引加速來檢索向量。與向量相似度搜尋不同，向量查詢是透過基於布林運算式的標量篩選來檢索向量。 布林表達式會根據標量欄位或主鍵欄位進行篩選，並檢索所有符合篩選條件的結果。在查詢過程中，既不涉及相似度指標，也不涉及向量索引。</p>
<h4 id="Why-does-a-float-vector-value-have-a-precision-of-7-decimal-digits-in-Milvus" class="common-anchor-header">為何在 Milvus 中，浮點向量值的精度為 7 位小數？</h4><p>Milvus 支援將向量儲存為 Float32 陣列。Float32 值的精度為 7 位小數。即使是 Float64 值（例如 1.3476964684980388），Milvus 也會將其儲存為 1.347696。 因此，當您從 Milvus 擷取此類向量時，Float64 數值的精度便會遺失。</p>
<h4 id="How-does-Milvus-handle-vector-data-types-and-precision" class="common-anchor-header">Milvus 如何處理向量資料型別與精確度？</h4><p>Milvus 支援 Binary、Float32、Float16 及 BFloat16 向量類型。</p>
<ul>
<li>二進位向量：將二進位資料儲存為 0 和 1 的序列，用於影像處理和資訊檢索。</li>
<li>Float32 向量：預設儲存方式，精確度約為 7 位小數。即使是 Float64 值，也會以 Float32 的精確度儲存，導致在擷取時可能產生精確度損失。</li>
<li>Float16 和 BFloat16 向量：提供較低的精度與記憶體使用量。Float16 適用於頻寬和儲存空間受限的應用場景，而 BFloat16 則在範圍與效率之間取得平衡，常見於深度學習中，用以降低運算需求，同時不會顯著影響準確性。</li>
</ul>
<h4 id="Does-Milvus-support-specifying-default-values-for-scalar-or-vector-fields" class="common-anchor-header">Milvus 是否支援為標量或向量場指定預設值？</h4><p>目前，Milvus 2.4.x 尚不支援為標量或向量欄位指定預設值。此功能預計將於未來版本中推出。</p>
<h4 id="Is-storage-space-released-right-after-data-deletion-in-Milvus" class="common-anchor-header">在 Milvus 中刪除資料後，儲存空間會立即釋放嗎？</h4><p>不會，在 Milvus 中刪除資料後，儲存空間並不會立即釋放。雖然刪除資料會將實體標記為「邏輯上已刪除」，但實際空間可能不會立即釋放。原因如下：</p>
<ul>
<li><strong>壓縮</strong>：Milvus 會自動在背景執行資料壓縮。此過程會將較小的資料區段合併為較大的區段，並移除「邏輯上已刪除」的資料（已標記待刪除的實體）或已超過存活時間 (TTL) 的資料。然而，壓縮過程會在建立新區段的同時，將舊區段標記為「已刪除」。</li>
<li><strong>垃圾回收</strong>：一個稱為「垃圾回收」（GC）的獨立程序會定期移除這些「已刪除」的區段，釋放其佔用的儲存空間。此機制可確保儲存空間的有效利用，但可能會在刪除操作與空間回收之間產生些微延遲。</li>
</ul>
<h4 id="Can-I-see-inserted-deleted-or-upserted-data-immediately-after-the-operation-without-waiting-for-a-flush" class="common-anchor-header">操作完成後，是否能在不等待寫入確認的情況下，立即查看已插入、已刪除或已更新（upsert）的資料？</h4><p>可以。在 Milvus 中，由於其採用儲存與運算解耦的架構，資料可見性並未直接與寫入確認操作綁定。您可以透過一致性等級來管理資料的可讀性。</p>
<p>選擇一致性等級時，請權衡一致性與效能之間的取捨。對於需要立即可見性的操作，請使用「強一致性」等級；若需更快的寫入速度，則應優先選擇較弱的一致性等級（資料可能無法立即可見）。如需更多資訊，請參閱《<a href="/docs/zh-hant/v2.6.x/tune_consistency.md">一致性</a>》。</p>
<h4 id="After-enabling-the-partition-key-feature-what-is-the-default-value-of-numpartitions-in-Milvus-and-why" class="common-anchor-header">啟用分區鍵功能後，Milvus 中 `<code translate="no">num_partitions</code> ` 的預設值為何？原因為何？</h4><p>當啟用分區鍵功能時，Milvus 中 `<code translate="no">num_partitions</code> ` 的預設值設定為 `<code translate="no">16</code>`。此預設值是基於穩定性和效能考量而設定的。您可以透過在 `<code translate="no">create_collection</code> ` 函式中指定值，依需求調整 `<code translate="no">num_partitions</code> ` 的數值。</p>
<h4 id="Is-there-a-maximum-length-limit-for-scalar-filtering-expressions" class="common-anchor-header">標量過濾表達式是否有最大長度限制？</h4><p>是的，標量篩選表達式的最大長度受 RPC 傳輸限制所約束，該限制定義於<code translate="no">milvus.yaml</code> 配置檔案中。具體而言，此限制由 proxy 區段下的<code translate="no">serverMaxRecvSize</code> 參數設定：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>預設情況下，每個 RPC 請求的最大大小為 64MB。因此，為確保處理成功，篩選表達式的長度必須小於此限制。</p>
<h4 id="When-performing-a-bulk-vector-search-how-many-vectors-can-be-specified-at-once-Is-there-a-limit" class="common-anchor-header">執行批量向量搜尋時，一次最多可指定多少個向量？是否有上限？</h4><p>是的，批次向量搜尋中可指定的向量數量受 RPC 傳輸大小限制，該大小由<code translate="no">milvus.yaml</code> 配置檔案中定義。此限制由 proxy 區段下的<code translate="no">serverMaxRecvSize</code> 參數決定：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>預設情況下，每個 RPC 請求的最大大小為 64MB。因此，輸入向量的總大小（包含其維度資料與元資料）必須小於此限制，才能確保執行成功。</p>
<h4 id="How-can-I-get-all-the-unique-value-of-a-given-scalar-field-from-a-collection" class="common-anchor-header">如何從集合中取得特定標量欄位的全部唯一值？</h4><p>目前尚無直接方法可達成此目標。作為替代方案，我們建議使用 query_iterator 擷取特定欄位的全部值，然後手動進行去重。我們計畫在 Milvus  2.6 中直接支援此功能。query_iterator 的使用範例：</p>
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
<h4 id="What-are-the-limitations-of-using-dynamic-fields-For-example-are-there-size-limits-modification-methods-or-indexing-restrictions" class="common-anchor-header">使用動態欄位有哪些限制？例如，是否有大小限制、修改方式或索引限制？</h4><p>動態欄位在內部以 JSON 欄位表示，大小上限為 65,536 位元組。它們支援 upsert 修改，允許您新增或更新欄位。然而，截至 Milvus  2.5.1 版本，動態欄位尚不支援建立索引。未來版本將引入對 JSON 建立索引的支援。</p>
<h4 id="Does-Milvus-support-schema-changes" class="common-anchor-header">Milvus 是否支援模式變更？</h4><p>截至 Milvus 2.5.0 版本，模式變更僅限於特定修改，例如調整<code translate="no">mmap</code> 等參數。使用者亦可修改 varchar 欄位的<code translate="no">max_length</code> ，以及陣列欄位的<code translate="no">max_capacity</code> 。不過，未來版本計畫新增在模式中新增或移除欄位的功能，以提升 Milvus 內模式管理的靈活性。</p>
<h4 id="Does-modifying-maxlength-for-VarChar-require-data-reorganization" class="common-anchor-header">修改 VarChar 的 max_length 是否需要進行資料重組？</h4><p>不會，修改 VarChar 欄位的<code translate="no">max_length</code> 並不需要進行資料重組（例如壓縮或重組）。此調整主要更新插入該欄位之新資料的驗證標準，現有資料則不受影響。因此，此變更被視為輕量級操作，不會對系統造成顯著的開銷。</p>
<h4 id="Still-have-questions" class="common-anchor-header">還有疑問嗎？</h4><p>您可以：</p>
<ul>
<li>前往 GitHub 瀏覽<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>。歡迎您提出問題、分享想法，並協助他人。</li>
<li>加入我們的<a href="https://discord.com/invite/8uyFbECzPX">Discord 頻道</a>，以獲得支援並參與我們的開源社群。</li>
</ul>
