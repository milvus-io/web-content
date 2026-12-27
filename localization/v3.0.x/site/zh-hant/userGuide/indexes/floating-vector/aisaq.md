---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ 是一種基於磁碟的向量索引，它在 DISKANN 的基礎上進行擴展，能夠處理十億級的資料集，同時不會超過 RAM
  的容量限制。與將壓縮向量儲存在記憶體中的 DISKANN 不同，AISAQ 將所有資料儲存在磁碟上，並提供兩種模式來平衡效能與儲存成本。
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ 是一種基於磁碟的向量索引，它擴展了<a href="/docs/zh-hant/diskann.md">DISKANN</a>的功能，能夠以最小的 DRAM 佔用空間處理十億級的資料集。</p>
<p>與將壓縮向量儲存在記憶體中的 DISKANN 不同，AISAQ 採用「近零 DRAM 架構」設計，意即所有資料結構皆儲存於 SSD 上。</p>
<p>AISAQ 使標準伺服器能夠運行超大規模資料庫，同時提供多種運作模式以平衡效能與儲存成本。</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">AISAQ 的運作原理<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>上圖比較了<strong>DISKANN</strong>、<strong>AISAQ-Performance</strong> 及<strong>AISAQ-Scale</strong> 的儲存佈局，展示資料（原始向量、邊列表及 PQ 碼）如何在 RAM 與磁碟之間進行分配。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ 與 DISKANN</span> </span>之比較<span class="img-wrapper">
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">基礎：DISKANN 回顧<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>在 DISKANN 中，原始向量和邊列表儲存於磁碟上，而 PQ 壓縮向量則保存在記憶體（DRAM）中。</p>
<p>當 DISKANN 遍歷至某個節點（例如<em>向量 0</em>）時：</p>
<ul>
<li><p>它會從磁碟載入原始向量（<strong>raw_vector_0</strong>）及其邊列表（<strong>edgelist_0</strong>）。</p></li>
<li><p>邊列表會標示接下來要造訪的鄰接節點（本例中為節點 2、3 和 5）。</p></li>
<li><p>原始向量用於計算與查詢向量的精確距離，以進行排序。</p></li>
<li><p>記憶體中的 PQ 資料用於近似距離篩選，以引導下一次遍歷。</p></li>
</ul>
<p>由於 PQ 資料已緩存於 DRAM 中，每次造訪節點僅需一次磁碟 I/O，從而以適中的記憶體使用量實現高速查詢。</p>
<p>有關這些元件和參數的詳細說明，請參閱<a href="/docs/zh-hant/diskann.md">DISKANN</a>。</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">AISAQ 運作模式<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ 提供兩種運作模式，以因應兩種截然不同的使用情境：</p>
<p>效能模式：針對需要大規模低延遲與高吞吐量的應用進行優化，例如線上語義搜尋。</p>
<p>規模模式：針對延遲限制較為寬鬆的應用程式進行優化，例如 RAG 和離線語義搜尋，同時能以經濟高效的方式將資料集擴展至超大規模。</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">AISAQ-效能模式</h4><p><strong>AISAQ-性能模式透過</strong>將 PQ 資料從記憶體移至磁碟，同時藉由資料共置與冗餘機制維持低 IOPS，從而實現「近乎零 DRAM 佔用」。</p>
<ul>
<li><p>每個節點的原始向量、邊列表及其鄰居的 PQ 資料皆共同儲存於磁碟上。</p></li>
<li><p>此佈局確保存取某個節點（例如向量 0）時，仍僅需單次磁碟 I/O。</p></li>
<li><p>由於 PQ 資料以冗餘方式儲存於多個節點附近，索引檔案大小會顯著增加，佔用更多磁碟空間。</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">AISAQ 規模模式</h4><p><strong>AISAQ-scale</strong>著重於在滿足目標應用程式的效能需求之同時，減少磁碟空間的使用量。</p>
<p>在此模式下：</p>
<ul>
<li><p>PQ 資料會以非冗餘方式獨立儲存於磁碟上。</p></li>
<li><p>此設計雖能將索引大小降至最低，但會導致在圖遍歷過程中產生更多的 I/O 操作。</p></li>
<li><p>為減輕 IOPS 的開銷，AISAQ 引入了兩項優化措施：</p>
<ul>
<li><p>一種重新排列演算法，可依優先級對 PQ 向量進行排序，以提升資料局部性。</p></li>
<li><p>位於 DRAM 中的 PQ 快取（pq_read_page_cache_size），用於快取頻繁存取的 PQ 資料。</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">配置範例<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">AISAQ 參數<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ 繼承了 DISKANN 的一些參數——<code translate="no">max_degree</code> 、<code translate="no">search_list_size</code> 以及<code translate="no">pq_code_budget_gb_ratio</code> 。</p>
<p>與 DiskANN 不同，AISAQ 僅支援 PQ 導航，而不支援 DiskANN 所提供的 RABITQ 導航編解碼器。</p>
<h3 id="Index-building-params" class="common-anchor-header">索引建置參數<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>這些參數會影響 AISAQ 索引的建構方式。調整這些參數可能會影響索引大小、建構時間以及搜尋品質。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>數值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>控制每個資料點在 Vamana 圖中可擁有的最大連接數（邊）。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1, 512]</p><p><strong>預設值</strong>：<code translate="no">56</code></p></td>
     <td><p>較高的數值會產生更密集的圖，雖可能提高召回率（找出更多相關結果），但也會增加記憶體使用量及建構時間。在大多數情況下，我們建議您將數值設定在此範圍內：[10, 100]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>在建立索引時，此參數定義了用於搜尋每個節點最近鄰時所使用的候選池大小。對於每個新增至圖中的節點，演算法會維護一份包含目前為止找到的 search_list_size 個最佳候選節點的清單。 當此清單無法再優化時，鄰居搜尋即告終止。從這個最終候選池中，會選取 top max_degree 個節點來形成最終的邊。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1, 512]</p><p><strong>預設值</strong>：<code translate="no">100</code></p></td>
     <td><p>較大的 search_list_size 會提高找到每個節點真正最近鄰節點的機率，這可能帶來更高品質的圖及更佳的搜尋效能（召回率）。然而，這會以索引建置時間顯著延長為代價。此參數應始終設定為大於或等於 max_degree 的值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>每個索引節點內聯儲存的 PQ 向量數量（在存取節點時讀取，以減少 I/O）</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[0,<em>max_degree</em>]</p><p><strong>預設值</strong>：<code translate="no">-1</code></p></td>
     <td><p><code translate="no">inline_pq</code> 的數值越高，效能越佳，但會佔用更多磁碟空間。</p><p>若 AISAQ 處於擴展模式，請將<code translate="no">inline_pq</code> 設為 0。</p><p>若要進一步優化 AISAQ 在縮放模式下的效能，請將 `<code translate="no">inline_pq</code>` 設為 -1，以自動將索引中未使用的空間填滿 PQ 向量。</p><p>若 AISAQ 處於效能模式，請將<code translate="no">inline_pq</code> 設為<em>max_degree</em>。</p><p><code translate="no">inline_pq</code> 介於 0 和<em>max_degree</em>之間的設定，可在效能與磁碟空間佔用之間取得可調整的平衡。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>重新排列 PQ 向量資料結構，以改善資料局部性並減少搜尋過程中的磁碟存取次數（在效能模式下將被忽略）。</p></td>
     <td><p><strong>類型</strong>：布林值</p><p><strong>範圍</strong>：[true, false]</p><p><strong>預設值</strong>：<code translate="no">true</code></p></td>
     <td><p>當設定為 true 時，可在僅微幅增加記憶體使用量與索引建置時間的情況下，減少搜尋過程中的 I/O 次數。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>用於優化搜尋起點選擇的候選起點數量。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[0, 1000]</p><p><strong>預設值</strong>：<code translate="no">100</code></p></td>
     <td><p>較高的數值可透過從更接近的切入點開始搜尋，從而縮短搜尋時間。</p><p>對於大型區段，請設定較高的數值（例如：針對 1000 萬維向量及以上，請使用數值 1000）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>控制 PQ 碼（資料點的壓縮表示形式）的大小，相對於未壓縮資料的大小。</p></td>
     <td><p><strong>類型</strong>：浮點數</p><p><strong>範圍</strong>：(0.0, 0.25]</p><p><strong>預設值</strong>：<code translate="no">0.125</code></p></td>
     <td><p>比率越高，搜尋結果越精確，能更有效地儲存原始向量的資訊，但會增加搜尋過程中的運算複雜度。</p><p>在大多數情況下，建議您將值設定在此範圍內：(0.0417, 0.25]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>控制索引中儲存的高精度向量（用於重新排序）之 PQ 碼大小，相對於未壓縮資料的大小。</p></td>
     <td><p><strong>類型</strong>：浮點數</p><p><strong>範圍</strong>：[0, 0.25]</p><p><strong>預設值</strong>：<code translate="no">0.25</code></p></td>
     <td><p>當預設值為 0.25 時，向量將被量化為原始大小的 25%（4 倍壓縮），在精確度影響相對較小的情況下，減少磁碟佔用空間。</p><p>若設定為 0，則會在磁碟索引中儲存全精度的向量以供重新排序。較大的數值可提供更高的召回率，但會增加磁碟使用量。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>DRAM 中 PQ 向量快取的大小（以位元組為單位）。PQ 向量快取會在建立索引時載入，並於搜尋時使用以減少 I/O 操作（在效能模式下將被忽略）。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[0, 1073741824]</p><p><strong>預設值</strong>：<code translate="no">0</code></p></td>
     <td><p>較大的快取可提升查詢效能，但會增加 DRAM 佔用量。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>用於從磁碟讀取 PQ 向量的 I/O 引擎。此設定於載入索引時生效。</p></td>
     <td><p><strong>類型</strong>：字串</p><p><strong>選項</strong>：<code translate="no">aio</code> ，<code translate="no">uring</code></p><p><strong>預設值</strong>：<code translate="no">aio</code></p></td>
     <td><p>保留預設值（<code translate="no">aio</code> ）。目前僅啟用預設的<code translate="no">aio</code> 引擎；<code translate="no">uring</code> 保留供未來使用。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>控制用於快取頻繁存取的索引節點所需的 DRAM 容量</p><p>此快取會在建立索引時載入，並於搜尋過程中使用以減少 I/O 操作。</p></td>
     <td><p><strong>類型</strong>：浮點數</p><p><strong>範圍</strong>：[0.0, 0.3)</p><p><strong>預設值</strong>：<code translate="no">0</code></p></td>
     <td><p>數值越高，分配給快取的記憶體越多，雖可減少磁碟 I/O，但會消耗更多系統記憶體。數值越低，用於快取的記憶體越少，可能增加對磁碟存取的需求。</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">索引搜尋參數<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>這些參數會影響 AISAQ 的搜尋方式。調整這些參數可能會影響搜尋速度、延遲以及資源使用量。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>數值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>在搜尋操作期間，此參數決定演算法在遍歷圖時所維護的候選集合大小。較大的數值會提高找到真正最近鄰的機率（更高召回率），但也會增加搜尋延遲。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[topk, int32_max]</p><p><strong>預設值</strong>：<code translate="no">16</code></p></td>
     <td><p>為了在效能與準確度之間取得良好平衡，建議將此值設定為等於或略大於您想要擷取的結果數量（top_k）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>透過設定讀取索引節點的平行磁碟 I/O 請求最大數量，來控制搜尋過程中的平行化程度。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1, 16]</p><p><strong>預設值</strong>：<code translate="no">2</code></p></td>
     <td><p>較高的數值會增加並行度，這能在配備強大 CPU 和 SSD 的系統上加速搜尋。然而，若設定過高，可能會導致過度的資源爭用。</p><p>在大多數情況下，建議您將此參數設定為 2。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>透過設定讀取相鄰 PQ 向量群組時，最多可並行執行的磁碟 I/O 請求數，來控制搜尋過程中的並行度（在效能模式下將被忽略）。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1, 4] 且必須 &lt;=<em>beamwidth</em></p><p><strong>預設值</strong>：<code translate="no">1</code></p></td>
     <td><p>較高的數值會增加並行度，這可在配備強大 CPU 和 SSD 的系統上加速搜尋。然而，若設定過高，可能會導致過度的資源爭用，因為每個相鄰的 PQ 向量群組最多可能包含 max_degree 個向量。</p><p>在大多數情況下，建議將此值設定為 1。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>每個搜尋執行緒在 DRAM 中的 PQ 讀取快取大小（位元組）。它會快取包含 PQ 向量的頻繁存取資料頁（在效能模式下被忽略，且僅在 rearrange 為 true 時適用）。</p><p>PQ 讀取快取記憶體會在所有 AISAQ 區段間重複使用。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[0, 33554432]</p><p><strong>預設值</strong>：<code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>較大的快取可提升查詢效能，但會增加 DRAM 的使用量。</p><p>建議值範圍為：小型區段（100 萬個向量）為 2 MiB、中型區段（5,000 萬個向量）為 5 MiB，以及大型區段（2.5 億個向量）為 10 MiB。</p></td>
   </tr>
</table>
