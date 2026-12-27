---
id: diskann.md
title: DISKANN
summary: >-
  在大規模情境中，當資料集可能包含數十億甚至數兆個向量時，標準的內存索引方法（例如 HNSW、IVF_FLAT）往往因記憶體限制而難以跟上需求。
  DISKANN 提供了一種基於磁碟的方法，當資料集大小超過可用 RAM 時，仍能維持高搜尋準確度與速度，從而解決這些挑戰。
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>在大型應用場景中，當資料集可能包含數十億甚至數兆個向量時，標準的內存索引方法（例如<a href="/docs/zh-hant/hnsw.md">HNSW</a>、<a href="/docs/zh-hant/ivf-flat.md">IVF_FLAT</a>）往往因記憶體限制而難以跟上需求。<strong>DISKANN</strong>提供了一種基於磁碟的方法，當資料集大小超過可用 RAM 時，仍能維持高搜尋準確度與速度，從而解決這些挑戰。</p>
<h2 id="Overview" class="common-anchor-header">概述<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>DISKANN</strong>結合了兩種關鍵技術，以實現高效的向量搜尋：</p>
<ul>
<li><p><strong>Vamana Graph</strong>– 一種<strong>基於磁碟</strong> <strong>與圖結構的</strong>索引，透過連接資料點（或向量）來實現搜尋過程中的高效導航。</p></li>
<li><p><strong>產品量化（PQ）</strong>—— 一種<strong>記憶體內壓縮</strong>方法，可縮小向量大小，從而實現向量間的快速近似距離計算。自 Milvus v3.0.6 起，您亦可選擇 RaBitQ 作為這些記憶體內導航程式碼；請參閱<a href="/docs/zh-hant/diskann.md#RaBitQ-navigation-codes">RaBitQ 導航程式碼</a>。</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">索引建構<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Vamana 圖</h4><p>Vamana 圖是 DISKANN 磁碟型策略的核心。由於其在建構過程中或建構完成後無需完全駐留於記憶體中，因此能夠處理極大規模的資料集。</p>
<p>下圖展示了 Vamana 圖的建構方式。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>初始隨機連接：</strong>每個資料點（向量）在圖中以節點表示。這些節點最初以隨機方式相互連接，形成密集的網路。通常，每個節點初始擁有約 500 條邊（或連接），以確保廣泛的連通性。</p></li>
<li><p><strong>為提升效率而進行精簡：</strong>初始的隨機圖會經過優化過程，以提升搜尋效率。這包含兩個關鍵步驟：</p>
<ul>
<li><p><strong>修剪冗餘邊：</strong>演算法根據節點間的距離，刪除不必要的連接。此步驟會優先保留品質較高的邊。</p>
<p><code translate="no">max_degree</code> 參數限制了每個節點的最大邊數。較高的<code translate="no">max_degree</code> 值會導致圖更為密集，雖可能找到更多相關的鄰居（更高召回率），但也會增加記憶體使用量和搜尋時間。</p></li>
<li><p><strong>新增策略性捷徑：</strong>Vamana 引入長程邊，連接向量空間中相距甚遠的資料點。這些捷徑使搜尋能快速跨越圖，繞過中間節點，並顯著加快導航速度。</p>
<p><code translate="no">search_list_size</code> 參數決定圖精細化過程的廣度。較高的<code translate="no">search_list_size</code> 會在建構過程中擴展鄰居的搜尋範圍，並能提升最終準確度，但會增加索引建構時間。</p></li>
</ul></li>
</ol>
<p>如需進一步了解參數調整，請參閱<a href="/docs/zh-hant/diskann.md#DISKANN-params">DISKANN 參數</a>說明。</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN 運用<strong>PQ</strong>將高維向量壓縮為較小的表示形式（<strong>PQ 碼</strong>），並將其儲存於記憶體中，以進行快速的近似距離計算。</p>
<p><code translate="no">pq_code_budget_gb_ratio</code> 參數用於管理專門用於儲存這些 PQ 碼的記憶體佔用量。它代表向量總大小（以ギガバイト為單位）與儲存 PQ 碼所分配空間之間的比例。您可以透過以下公式計算實際的 PQ 碼預算（以ギガバイト為單位）：</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>其中：</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> 為向量總大小（單位：GB）。</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> 為使用者自定義的比例，代表總資料大小中預留給 PQ 碼的占比。此參數可讓您在搜尋精度與記憶體資源之間取得平衡。有關參數調校的更多資訊，請參閱<a href="/docs/zh-hant/diskann.md#Configure-DISKANN">DISKANN 配置</a>。</p></li>
</ul>
<p>有關底層 PQ 方法的技術細節，請參閱<a href="/docs/zh-hant/ivf-pq.md#PQ">IVF_PQ</a>。</p>
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">RaBitQ 導航編碼</h4><p>自 Milvus v3.0.6 起，DISKANN 可在評估圖形導航的內存代碼中使用 RaBitQ 取代 PQ。請在索引建置參數中將 `<code translate="no">quant_type</code> ` 設定為 `<code translate="no">&quot;RABITQ&quot;</code> `；若省略此參數，DISKANN 將建置 PQ 導航代碼。</p>
<p>導航編碼的配置與儲存於 SSD 上的壓縮向量是分開設定的：</p>
<ul>
<li><code translate="no">quant_type</code> 且<code translate="no">rbq_bits</code> 僅控制在遍歷 Vamana 圖時，用於估算查詢節點與鄰居節點之間距離的記憶體內編碼。<code translate="no">rbq_bits</code> 設定這些 RaBitQ 編碼的每維度位元數（1 至 9，若省略則預設為<code translate="no">1</code> ）。</li>
<li>儲存於 SSD 上的向量不受影響：它們可以保持未壓縮狀態以獲得最高的最終評分準確度，或使用 PQ 進行壓縮以節省磁碟空間。 在搜尋過程中，DISKANN 會使用 RaBitQ 導航碼對候選項進行排序，並重新計算最終結果與從 SSD 讀取的向量之間的距離，因此導航編碼不會影響最終評分精度。</li>
</ul>
<p>例如，若要建立使用 4 位元 RaBitQ 導航碼的 DISKANN 索引：</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>RaBitQ 導航碼需要 FP32 向量（<code translate="no">FLOAT_VECTOR</code> 欄位）。唯一受支援的導航編解碼器為<code translate="no">PQ</code> 和<code translate="no">RABITQ</code> （區分大小寫）。</p>
</div>
<h3 id="Search-process" class="common-anchor-header">搜尋流程<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>一旦建立索引（磁碟上的 Vamana 圖及記憶體中的 PQ 碼）後，DISKANN 將依下列方式執行 ANN 搜尋：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>查詢與起始點：</strong>提供一個查詢向量以定位其最近鄰。DISKANN 從 Vamana 圖中選定的起始點開始，通常是資料集全域質心附近的節點。全域質心代表所有向量的平均值，有助於將遍歷圖中尋找目標最近鄰的距離最小化。</p></li>
<li><p><strong>鄰域探索：</strong>該演算法利用記憶體中的 PQ 碼，從當前節點的邊上收集潛在的鄰居候選者（圖中紅色圓圈），以近似計算這些候選者與查詢向量之間的距離。這些潛在的鄰居候選者，是透過 Vamana 圖中的邊與選定的起始點直接相連的節點。</p></li>
<li><p><strong>選取節點以進行精確距離計算：</strong>從近似結果中，選取最具潛力的鄰居子集（圖中綠色圓圈），並使用其原始未壓縮向量進行精確距離評估。此過程需從磁碟讀取資料，可能耗費較多時間。DISKANN 透過兩個參數來控制精確度與速度之間的微妙平衡：</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>：一個控制搜尋廣度的比率，決定同時選取多少個候選鄰居以探索其鄰居。較大的<code translate="no">beam_width_ratio</code> 會導致更廣泛的探索，雖可能提高準確度，但也會增加運算成本與磁碟 I/O。光束寬度（即選取的節點數）可透過以下公式計算：<code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code> 。</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: 用於快取頻繁存取的磁碟資料所分配的記憶體比例。此快取機制有助於將磁碟 I/O 降至最低，由於資料已存於記憶體中，因此可加快重複搜尋的速度。</p></li>
</ul>
<p>如需進一步了解參數調校，請參閱<a href="/docs/zh-hant/diskann.md#Configure-DISKANN">DISKANN 配置</a>。</p></li>
<li><p><strong>迭代探索：</strong>搜尋過程會迭代地精確化候選集合，反覆執行近似評估（使用 PQ），隨後進行精確檢查（使用來自磁碟的原始向量），直到找到足夠數量的鄰居為止。</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">在 Milvus 中啟用 DISKANN<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>預設情況下，Milvus 會停用<strong>DISKANN</strong>，以優先確保能輕鬆容納於 RAM 中的資料集能享有記憶體內索引的速度優勢。然而，若您正在處理龐大的資料集，或希望利用<strong>DISKANN 的</strong>可擴展性與 SSD 優化功能，您可以輕鬆啟用此功能。</p>
<p>以下是在 Milvus 中啟用 DISKANN 的步驟：</p>
<ol>
<li><p><strong>更新 Milvus 配置檔案</strong></p>
<ol>
<li><p>找到您的 Milvus 配置檔案<strong>。</strong>（有關如何尋找此檔案的詳細資訊，請參閱 Milvus 文件中的「配置」章節。）</p></li>
<li><p>找到 `<code translate="no">queryNode.enableDisk</code> ` 參數，並將其值設定為 `<code translate="no">true</code>`：</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>針對 DISKANN 優化儲存空間</strong></p></li>
</ol>
<p>為確保 DISKANN 發揮最佳效能，建議將 Milvus 資料儲存於高速的 NVMe SSD 上。以下是針對 Milvus 獨立執行及叢集部署的設定方法：</p>
<ul>
<li><p><strong>Milvus 獨立執行</strong></p>
<ul>
<li><p>將 Milvus 資料目錄掛載至 Milvus 容器內的 NVMe SSD 上。您可透過編輯 `<code translate="no">docker-compose.yml</code> ` 檔案，或使用其他容器管理工具來完成此操作。</p></li>
<li><p>例如，若您的 NVMe SSD 掛載於 `<code translate="no">/mnt/nvme</code>`，則需將 `<code translate="no">docker-compose.yml</code> ` 檔案中的 `<code translate="no">volumes</code>` 區段更新如下：</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Milvus 叢集</strong></p>
<ul>
<li><p>請在 QueryNode 和 IndexNode 容器中，將 Milvus 資料目錄掛載至 NVMe SSD。您可以透過容器編排設定來實現此操作。</p></li>
<li><p>透過在兩種節點類型中將資料掛載至 NVMe SSD，可確保搜尋與索引操作皆能享有快速的讀寫速度。</p></li>
</ul></li>
</ul>
<p>完成這些變更後，請重新啟動 Milvus 實例以使設定生效。現在，Milvus 將運用 DISKANN 的功能來處理大型資料集，提供高效且可擴展的向量搜尋。</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">設定 DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>與 DISKANN 相關的參數僅能透過您的 Milvus 配置檔案（<code translate="no">milvus.yaml</code> ）進行設定：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>有關參數說明的詳細資訊，請參閱<a href="/docs/zh-hant/diskann.md#DISKANN-params">DISKANN 參數</a>。</p>
<h2 id="DISKANN-params" class="common-anchor-header">DISKANN 參數<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>透過微調 DISKANN 的參數，您可以根據特定的資料集和搜尋工作負載來調整其行為，在速度、準確度和記憶體使用量之間取得適當的平衡。</p>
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
    </button></h3><p>這些參數會影響 DISKANN 索引的建置方式。調整這些參數可能會影響索引大小、建置時間以及搜尋品質。</p>
<div class="alert note">
<p><code translate="no">MaxDegree</code>下列清單中的 ,<code translate="no">SearchListSize</code>,<code translate="no">PQCodeBudgetGBRatio</code> 以及<code translate="no">SearchCacheBudgetGBRatio</code> 僅能透過您的 Milvus 設定檔 (<code translate="no">milvus.yaml</code>) 進行設定</p>
<p><code translate="no">accelerate_build</code>，<code translate="no">disk_pq_dims</code> ，以及導航參數（<code translate="no">quant_type</code> 和<code translate="no">rbq_bits</code> ）則需在索引建置參數中設定，如<a href="/docs/zh-hant/diskann.md#RaBitQ-navigation-codes">RaBitQ 導航程式碼</a>所示。</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>數值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>控制每個資料點在 Vamana 圖中可擁有的最大連線數（邊）。</p></td>
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[1, 512]</p>
<p><strong>預設值</strong>：<code translate="no">56</code></p></td>
     <td><p>較高的數值會產生更密集的圖，雖可能提高召回率（找出更多相關結果），但也會增加記憶體使用量及建構時間。
在大多數情況下，我們建議您將數值設定在此範圍內：[10, 100]。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>在建立索引期間，此參數定義了用於為每個節點搜尋最近鄰時所使用的候選池大小。對於每個新增至圖中的節點，演算法會維護一份迄今為止找到的<code translate="no">search_list_size</code> 最佳候選節點清單。 當此清單無法再優化時，鄰居搜尋即告終止。從這個最終候選集合中，會選取排名前<code translate="no">max_degree</code> 的節點來形成最終的邊。</p></td>
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[1,<em>int_max</em>]</p>
<p><strong>預設值</strong>：<code translate="no">100</code></p></td>
     <td><p>較大的<code translate="no">search_list_size</code> 值會提高為每個節點找到真正最近鄰節點的機率，從而可能提升圖的品質與搜尋效能（召回率）。然而，這會導致索引建置時間顯著延長。此參數應始終設定為大於或等於<code translate="no">max_degree</code> 的值。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>控制在建立索引期間，為快取圖中經常被存取的部分所分配的記憶體量。</p></td>
     <td><p><strong>類型</strong>：浮點數
<strong>範圍</strong>：[0.0, 0.3)</p>
<p><strong>預設值</strong>：<code translate="no">0.10</code></p></td>
     <td><p>較高的數值會為快取分配更多記憶體，可顯著減少磁碟 I/O，但會消耗更多系統記憶體。較低的數值則會減少快取所需的記憶體，可能增加對磁碟存取的需求。
在大多數情況下，我們建議您將數值設定在此範圍內：[0.0, 0.3)。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>跳過 Vamana 圖建構的第二輪精細化，以加快索引建構速度，但會導致回溯率略微下降（建構速度約提升 30%，回溯率約下降 1%）。</p></td>
     <td><p><strong>類型</strong>：布林值<br><strong>範圍</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]<br><strong>預設值</strong>：<code translate="no">false</code></p></td>
     <td><p>當索引建置時間比回溯率的最後一個百分點更重要時（例如頻繁進行完整重建或建置時限緊迫），請設定為<code translate="no">true</code> 。若要獲得最高回溯率，請維持預設值<code translate="no">false</code> 。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>控制 PQ 碼（資料點的壓縮表示形式）的大小，相對於未壓縮資料的大小。</p></td>
     <td><p><strong>類型</strong>：浮點數
<strong>範圍</strong>：(0.0, 0.25]</p>
<p><strong>預設值</strong>：<code translate="no">0.125</code></p></td>
     <td><p>較高的比率會為 PQ 碼分配更大的記憶體比例，從而儲存更多關於原始向量的資訊，進而產生更精確的搜尋結果。然而，這需要更多的記憶體，會限制處理大型資料集的能力。
 較低的比率可減少記憶體使用量，但可能會犧牲準確性，因為較小的 PQ 碼所保留的資訊較少。此方法適用於需考量記憶體限制的情境，並可能使索引更大規模的資料集成為可能。</p>
<p>在大多數情況下，我們建議您將數值設定在此範圍內：(0.0625, 0.25]</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>用於壓縮儲存於 SSD 上的向量的 PQ 維度數。<code translate="no">0</code> 會將未壓縮的向量儲存於 SSD 上，這使最終的重新評分能達到精確準確度。 正數值會將 PQ 壓縮後的向量儲存於 SSD 上，藉此節省磁碟空間，但會以召回率為代價。啟用壓縮時，請將此數值設定為大於記憶體中 PQ 碼所佔用的位元組數。</p></td>
     <td><p><strong>類型</strong>：整數<br><strong>預設值</strong>：<code translate="no">0</code> （將未壓縮向量儲存於 SSD）</p></td>
     <td><p>為獲得最佳召回率，請保留預設值<code translate="no">0</code> 。僅當 SSD 容量成為限制條件時，才應設定正數；較高的數值雖能保留更高精度，但會消耗更多磁碟空間。</p></td>
   </tr>
   <tr>
     <td><p>導航 (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>用於對圖導航進行評分的內存中編碼所採用的編解碼器。<code translate="no">PQ</code> 會建立 PQ 導航編碼；<code translate="no">RABITQ</code> 會建立 RaBitQ 導航編碼（自 Milvus v3.0.6 起提供，僅限 FP32 向量場）。此設定與儲存於 SSD 上的壓縮向量無關。 適用於索引建置；請在索引建置參數中設定此選項。</p></td>
     <td><p><strong>類型</strong>：字串<br><strong>範圍</strong>：[<code translate="no">PQ</code>,<code translate="no">RABITQ</code>]<br><strong>預設值</strong>：<code translate="no">PQ</code> （若未指定則採用此值）</p></td>
     <td><p>除非您特別需要基於 RaBitQ 的導航評分，否則請保留預設值<code translate="no">PQ</code> 。若設定為<code translate="no">RABITQ</code> ，記憶體中的程式碼大小將與<code translate="no">rbq_bits</code> 呈線性增長，因此預設值<code translate="no">1</code> 可將導航佔用空間降至最低。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>用於編碼 RaBitQ 導航碼的每維度位元數。僅在<code translate="no">quant_type</code> 設定為<code translate="no">RABITQ</code> 時適用。較高的數值可改善導航估計精度，但會增加記憶體儲存空間的使用。此設定適用於索引建置；請在索引建置參數中進行設定。</p></td>
     <td><p><strong>類型</strong>：整數<br><strong>範圍</strong>：[1, 9]<br><strong>預設值</strong>：<code translate="no">1</code> （若未指定則套用此值）</p></td>
     <td><p>當檢索率不足且搜尋延遲允許時，請提高此數值（例如<code translate="no">4</code> ）。查詢端的精度可於搜尋時透過<code translate="no">rbq_bits_query</code> 另行設定。</p></td>
   </tr>
</table>
<h3 id="Index-specific-search-params" class="common-anchor-header">索引專屬搜尋參數<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>這些參數會影響 DISKANN 的搜尋表現。調整這些參數可能會影響搜尋速度、延遲及資源使用量。</p>
<div class="alert note">
<p>下列清單中的 `<code translate="no">BeamWidthRatio</code> ` 僅能透過您的 Milvus 配置檔案（<code translate="no">milvus.yaml</code> ）進行設定</p>
<p>下列清單中的<code translate="no">search_list</code> 僅能透過 SDK 中的搜尋參數進行設定。</p>
<p>下列清單中的「<code translate="no">rbq_bits_query</code> 」僅能透過 SDK 中的搜尋參數進行設定，且僅適用於使用<code translate="no">quant_type="RABITQ"</code> 建立的索引。</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調優建議</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>透過根據可用 CPU 核心數，設定最大並行磁碟 I/O 請求數，來控制搜尋過程中的並行度。</p></td>
     <td><p><strong>類型</strong>：浮點數
<strong>範圍</strong>：[1, max(128 / CPU 核心數, 16)]</p>
<p><strong>預設值</strong>：<code translate="no">4.0</code></p></td>
     <td><p>較高的數值會增加並行度，這能在配備強大 CPU 和 SSD 的系統上加速搜尋。然而，若設定過高，可能會導致過度的資源爭用。
在大多數情況下，我們建議您將數值設定在此範圍內：[1.0, 4.0]。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>在搜尋操作期間，此參數決定演算法在遍歷圖時所維護的候選集合大小。較大的數值會提高找到真正最近鄰的機率（更高召回率），但也會增加搜尋延遲。</p></td>
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[1,<em>int_max</em>]</p>
<p><strong>預設值</strong>：<code translate="no">max(limit, 16)</code> 。顯式設定的數值必須大於或等於<code translate="no">limit</code> 。</p></td>
     <td><p>為了在效能與準確度之間取得良好平衡，建議將此值設定為等於或略大於您想要檢索的結果數量（top_k）。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>此閾值決定何時將篩選搜尋切換為 PQ + Refine 策略，其依據為篩選後剩餘資料集的比例：一旦匹配比例達到此閾值，候選項將使用 PQ 碼進行評分，並針對從 SSD 讀取的向量進行精細篩選。若設定為負值，則閾值將根據<code translate="no">limit</code> 動態決定。</p></td>
     <td><p><strong>類型</strong>：浮點數<br><strong>範圍</strong>：[-1.0, 1.0]<br><strong>預設值</strong>：<code translate="no">-1.0</code> （動態閾值）</p></td>
     <td><p>除非過濾後搜尋的延遲表現不佳，否則請保留預設值<code translate="no">-1.0</code> 。僅在您了解篩選器的選擇性特徵時才進行調整：較低的數值會更早切換至 PQ + Refine 模式，以提升速度；數值越接近<code translate="no">1.0</code> ，則會維持圖遍歷，直到篩選器使大部分資料集保持符合資格為止，以提升準確度。</p></td>
   </tr>
   <tr>
     <td><p>導航 (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>用於對 RaBitQ 導航距離估算的查詢向量進行量化的位元數。僅適用於使用<code translate="no">quant_type="RABITQ"</code> 建立的索引。若將其設定為<code translate="no">0</code> ，則會使用未量化的 (FP32) 查詢。這僅影響導航評分；最終結果的距離仍會根據從 SSD 讀取的向量重新計算。</p></td>
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[0, 8]</p>
<p><strong>預設值</strong>：<code translate="no">4</code></p></td>
     <td><p>預設的<code translate="no">4</code> 值可在導航速度與估算精確度之間取得平衡。當召回率尚有提升空間時，可降低此值以加快圖遍歷速度；當召回率不足且延遲允許時，則將其設定為<code translate="no">0</code> 。</p></td>
   </tr>
</table>
