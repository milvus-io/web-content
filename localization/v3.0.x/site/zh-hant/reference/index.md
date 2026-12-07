---
id: index.md
related_key: index
summary: Milvus 中的索引機制。
title: 記憶體內索引
---
<h1 id="In-memory-Index" class="common-anchor-header">記憶體內索引<button data-href="#In-memory-Index" class="anchor-icon" translate="no">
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
    </button></h1><div class="alert warning">
<p>此頁面已廢棄。如需最新內容，請參閱《<a href="/docs/zh-hant/index-explained.md">索引詳解</a>》。</p>
</div>
<p>本主題列出了 Milvus 支援的各種內存索引類型、各索引最適合的應用情境，以及使用者可配置的參數以提升搜尋效能。關於磁碟索引，請參閱<strong><a href="/docs/zh-hant/disk_index.md">《磁碟索引》</a></strong>。</p>
<p>索引是高效組織資料的過程，它在使相似度搜尋發揮實用價值方面扮演著重要角色，能大幅加速針對大型資料集所進行的耗時查詢。</p>
<p>為提升查詢效能，您可以為每個向量欄位<a href="/docs/zh-hant/index-vector-fields.md">指定索引類型</a>。</p>
<div class="alert note">
目前，每個向量欄位僅支援一種索引類型。當切換索引類型時，Milvus 會自動刪除舊的索引。
</div>
<h2 id="ANNS-vector-indexes" class="common-anchor-header">ANNS 向量索引<button data-href="#ANNS-vector-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 支援的大多數向量索引類型皆採用近似最近鄰搜索（ANNS）演算法。 相較於通常非常耗時的精確檢索，ANNS 的核心理念不再侷限於返回最精確的結果，而是僅搜尋目標的鄰近項。ANNS 透過在可接受的範圍內犧牲精確度來提升檢索效率。</p>
<p>根據實作方式，ANNS 向量索引可分為四種類型：基於樹、基於圖、基於雜湊以及基於量化。</p>
<h2 id="Indexes-supported-in-Milvus" class="common-anchor-header">Milvus 支援的索引類型<button data-href="#Indexes-supported-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 支援多種索引類型，這些類型依據其處理的向量嵌入類型進行分類：<strong>浮點數嵌入</strong>（亦稱為浮點向量或密集向量）、<strong>二進位嵌入</strong>（亦稱為二進位向量）以及<strong>稀疏嵌入</strong>（亦稱為稀疏向量）。</p>
<div class="filter">
 <a href="#floating">浮點數嵌入</a>
 <a href="#binary"> 二進位嵌入</a>
 <a href="#sparse"> 稀疏嵌入</a>
</div>
<div class="filter-floating">
<h3 id="Indexes-for-floating-point-embeddings" class="common-anchor-header">浮點數嵌入的索引<button data-href="#Indexes-for-floating-point-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>對於 128 維的浮點數嵌入（向量），其佔用的儲存空間為 128 × 浮點數大小 = 512 位元組。而用於浮點數嵌入的<a href="/docs/zh-hant/metric.md">距離度量</a>包括歐幾里得距離（<code translate="no">L2</code> ）與內積（<code translate="no">IP</code> ）。</p>
<p>此類索引包含<code translate="no">FLAT</code> 、<code translate="no">IVF_FLAT</code> 、<code translate="no">IVF_PQ</code> 、<code translate="no">IVF_SQ8</code> 、<code translate="no">HNSW</code> 、<code translate="no">HNSW_SQ</code> 、<code translate="no">HNSW_PQ</code> 、<code translate="no">HNSW_PRQ</code> 以及<code translate="no">SCANN</code> ，適用於基於 CPU 的人工神經網路（ANN）搜尋。</p>
</div>
<div class="filter-binary">
<h3 id="Indexes-for-binary-embeddings" class="common-anchor-header">二進位嵌入的索引<button data-href="#Indexes-for-binary-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>對於 128 維的二進位嵌入，其佔用的儲存空間為 128 / 8 = 16 位元組。而用於二進位嵌入的距離度量包括<code translate="no">JACCARD</code> 及<code translate="no">HAMMING</code> 。</p>
<p>此類索引包含<code translate="no">BIN_FLAT</code> 和<code translate="no">BIN_IVF_FLAT</code> 。</p>
</div>
<div class="filter-sparse">
<h3 id="Indexes-for-sparse-embeddings" class="common-anchor-header">稀疏嵌入的索引<button data-href="#Indexes-for-sparse-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>稀疏嵌入的索引僅支援<code translate="no">IP</code> 和<code translate="no">BM25</code> （適用於全文檢索）這兩種度量。</p>
<p>稀疏嵌入所支援的索引類型：<code translate="no">SPARSE_INVERTED_INDEX</code> 。</p>
<div class="alert note">
<p>自 Milvus  2.5.4 起，<code translate="no">SPARSE_WAND</code> 已被標記為過時。建議改用<code translate="no">&quot;inverted_index_algo&quot;: &quot;DAAT_WAND&quot;</code> 以維持等效性並確保相容性。如需更多資訊，請參閱《<a href="/docs/zh-hant/sparse_vector.md#Set-Index-Parameters">稀疏向量</a>》。</p>
</div>
</div>
<div class="filter-floating table-wrapper">
<table id="floating">
<thead>
  <tr>
    <th>支援的索引</th>
    <th>分類</th>
    <th>應用情境</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>FLAT</td>
    <td>不適用</td>
    <td>
      <ul>
        <li>相對較小的資料集</li>
        <li>需要 100% 的召回率</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_FLAT</td>
    <td>不適用</td>
    <td>
      <ul>
        <li>高速查詢</li>
        <li>需盡可能高的召回率</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_SQ8</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>極高速查詢</li>
        <li>記憶體資源有限</li>
        <li>可接受召回率上的輕微妥協</li>
      </ul>
    </td>
  </tr>  
  <tr>
    <td>IVF_PQ</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>高速查詢</li>
        <li>記憶體資源有限</li>
        <li>可接受召回率上的輕微妥協</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW</td>
    <td>基於圖的索引</td>
    <td>
      <ul>
        <li>極高速查詢</li>
        <li>需要盡可能高的召回率</li>
        <li>大量記憶體資源</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW_SQ</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>極高速查詢</li>
        <li>記憶體資源有限</li>
        <li>可接受召回率上的輕微妥協</li>
      </ul>
    </td>
  </tr>
    <tr>
    <td>HNSW_PQ</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>中等速度的查詢</li>
        <li>記憶體資源極為有限</li>
        <li>可接受召回率上的輕微妥協</li>
      </ul>
    </td>
  </tr>
    </tr>
    <tr>
    <td>HNSW_PRQ</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>中等速度的查詢</li>
        <li>記憶體資源極為有限</li>
        <li>可接受召回率上的輕微妥協</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>SCANN</td>
    <td>基於量化的索引</td>
    <td>
      <ul>
        <li>極高速查詢</li>
        <li>需要盡可能高的檢索率</li>
        <li>大量記憶體資源</li>
      </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-binary table-wrapper">
<table id="binary">
<thead>
  <tr>
    <th>支援的索引類型</th>
    <th>分類</th>
    <th>應用情境</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>BIN_FLAT</td>
    <td>基於量化的索引</td>
    <td><ul>
      <li>適用於相對較小的資料集。</li>
      <li>需要完美的準確度。</li>
      <li>不進行壓縮。</li>
      <li>保證精確的搜尋結果。</li>
    </ul></td>
  </tr>
  <tr>
    <td>BIN_IVF_FLAT</td>
    <td>基於量化的索引</td>
    <td><ul>
      <li>高速查詢</li>
      <li>需要盡可能高的召回率</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-sparse table-wrapper">
<table id="sparse">
<thead>
  <tr>
    <th>支援的索引</th>
    <th>分類</th>
    <th>應用情境</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>SPARSE_INVERTED_INDEX</td>
    <td>反向索引</td>
    <td><ul>
      <li>適用於相對較小的資料集。</li>
      <li>要求 100% 的召回率。</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-floating">
<h3 id="FLAT" class="common-anchor-header">FLAT<button data-href="#FLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>對於需要完美準確度且依賴相對較小（百萬級）資料集的向量相似度搜尋應用，FLAT 索引是個不錯的選擇。FLAT 不會壓縮向量，且是唯一能保證搜尋結果完全精確的索引。 FLAT 的搜尋結果亦可作為比較基準，用以評估回溯率低於 100% 的其他索引所產生的結果。</p>
<p>FLAT 之所以精準，是因為它採用窮舉式搜尋方法，這意味著對於每個查詢，系統都會將目標輸入與資料集中的每組向量進行比對。這使得 FLAT 成為我們清單中最慢的索引，且不適合查詢龐大的向量資料。 在 Milvus 中，FLAT 索引無需任何參數，且使用時無需額外的索引建置程序。</p>
<ul>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[可選] 選定的距離度量。</td><td>請參閱「<a href="/docs/zh-hant/metric.md">受支援的度量標準</a>」。</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT 會將向量資料劃分為<code translate="no">nlist</code> 個聚類單位，然後比較目標輸入向量與各聚類中心之間的距離。 根據系統設定的叢集查詢數量（<code translate="no">nprobe</code> ），相似度搜尋結果僅基於目標輸入與最相似叢集（們）中的向量之間的比較而返回——這大幅縮短了查詢時間。</p>
<p>透過調整<code translate="no">nprobe</code> ，可針對特定情境找到準確度與速度之間的理想平衡點。<a href="https://zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">IVF_FLAT 效能測試結果</a>顯示，隨著目標輸入向量數量（<code translate="no">nq</code> ）與要搜尋的叢集數量（<code translate="no">nprobe</code> ）增加，查詢時間會急遽上升。</p>
<p>IVF_FLAT 是最基本的 IVF 索引，且儲存於每個單元中的編碼資料與原始資料一致。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>叢集單元數</td><td>[1, 65536]</td><td>128</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<ul>
<li><p>常用搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>要查詢的單位數量</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範圍搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>不會返回任何搜尋結果的桶數上限。<br/>這是個範圍搜尋參數，當連續出現的空桶數達到指定值時，會終止搜尋過程。<br/>增加此值可提升召回率，但會以增加搜尋時間為代價。</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT 不會進行任何壓縮，因此其產生的索引檔案大小與原始、未經索引的向量資料大致相同。例如，若原始的 1B SIFT 資料集為 476 GB，其 IVF_FLAT 索引檔案的大小將略小一些（約 470 GB）。 將所有索引檔案載入記憶體將佔用 470 GB 的儲存空間。</p>
<p>當磁碟、CPU 或 GPU 記憶體資源受限時，IVF_SQ8 比 IVF_FLAT 更為合適。此索引類型可透過執行標量量化（SQ），將每個 FLOAT（4 位元組）轉換為 UINT8（1 位元組）。 這可將磁碟、CPU 和 GPU 記憶體的消耗減少 70–75%。以 1B SIFT 資料集為例，IVF_SQ8 索引檔案僅需 140 GB 的儲存空間。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>叢集單元數</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<ul>
<li><p>常用搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>要查詢的單位數量</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範圍搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>不會返回任何搜尋結果的桶數上限。<br/>這是個範圍搜尋參數，當連續空桶的數量達到指定值時，會終止搜尋過程。<br/>增加此值可提升召回率，但會以增加搜尋時間為代價。</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">PQ</code> （乘積量化）將原始的高維向量空間均勻分解為<code translate="no">m</code> 個低維向量空間的笛卡爾積，然後對分解後的低維向量空間進行量化。 與其計算目標向量與所有單元中心之間的距離，積量化可改為計算目標向量與每個低維空間的聚類中心之間的距離，從而大幅降低演算法的時間複雜度與空間複雜度。</p>
<p>IVF_PQ 在對向量積進行量化之前，會先執行 IVF 索引聚類。其索引檔案甚至比 IVF_SQ8 更小，但在搜尋向量時也會導致精確度損失。</p>
<div class="alert note">
<p>索引建構參數與搜尋參數會因 Milvus 發行版而異。請先選擇您的 Milvus 發行版。</p>
</div>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>叢集單元數</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">m</code></td><td>乘積量化的因子數</td><td><code translate="no">dim mod m == 0</code></td></tr>
<tr><td><code translate="no">nbits</code></td><td>[可選] 每個低維向量所佔的位元數。</td><td>[1, 24]（預設為 8）</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<ul>
<li><p>一般搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>要查詢的單位數量</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範圍搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>不會返回任何搜尋結果的桶數上限。<br/>這是個範圍搜尋參數，當連續出現的空桶數達到指定值時，會終止搜尋過程。<br/>增加此值可提升召回率，但會以增加搜尋時間為代價。</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h3><p>ScaNN（可擴展最近鄰）在向量聚類和乘積量化方面與 IVF_PQ 相似。兩者的差異在於乘積量化的實作細節，以及運用 SIMD（單指令多資料）進行高效運算。</p>
<ul>
<li><p>索引建構參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>叢集單元數量</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">with_raw_data</code></td><td>是否將原始資料納入索引</td><td><code translate="no">True</code> 或<code translate="no">False</code> 。預設值為<code translate="no">True</code> 。</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>與 IVF_PQ 不同，為優化效能，預設值同時適用於<code translate="no">m</code> 與<code translate="no">nbits</code> 。</p>
  </div>
</li>
<li><p>搜尋參數</p>
<ul>
<li><p>常用搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>要查詢的單位數量</td><td>[1, nlist]</td><td></td></tr>
<tr><td><code translate="no">reorder_k</code></td><td>待查詢的候選單位數量</td><td>[<code translate="no">top_k</code>, ∞]</td><td><code translate="no">top_k</code></td></tr>
</tbody>
</table>
</li>
<li><p>範圍搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>不會返回任何搜尋結果的桶數上限。<br/>這是個範圍搜尋參數，當連續出現的空桶數達到指定值時，會終止搜尋過程。<br/>增加此值可提升召回率，但會以增加搜尋時間為代價。</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="HNSW" class="common-anchor-header">HNSW<button data-href="#HNSW" class="anchor-icon" translate="no">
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
    </button></h3><p>HNSW（階層式可導航小世界圖）是一種基於圖的索引演算法。它會根據特定規則，為影像建立多層導航結構。在此結構中，上層較為稀疏且節點間距較遠；下層則較為密集且節點間距較近。 搜尋從最上層開始，找出該層中離目標最近的節點，然後進入下一層開始新一輪搜尋。經過多次迭代後，即可快速接近目標位置。</p>
<p>為了提升效能，HNSW 將圖中各層節點的最大度數限制為<code translate="no">M</code> 。此外，您可以使用<code translate="no">efConstruction</code> （建立索引時）或<code translate="no">ef</code> （搜尋目標時）來指定搜尋範圍。</p>
<ul>
<li><p>索引建立參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M 定義圖中出站連線的最大數量。在 ef 和 efConstruction 固定不變的情況下，M 值越高，準確度與執行時間會隨之增加。</td><td>[2, 2048]</td><td>無</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction 控制索引搜尋速度與建構速度之間的權衡。增加 efConstruction 參數值雖可提升索引品質，但往往也會延長索引建置時間。</td><td>[1, int_max]</td><td>無</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>此參數用於控制查詢時間與精確度的權衡。<code translate="no">ef</code> 值越高，搜尋結果越精確，但速度會越慢。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>無</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWSQ" class="common-anchor-header">HNSW_SQ<button data-href="#HNSWSQ" class="anchor-icon" translate="no">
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
    </button></h3><p>標量量化（SQ）是一種根據浮點數的絕對值，將其離散化為有限值集的技術。例如，<strong>SQ6</strong>表示將浮點數量化為 (2^6 = 64) 個離散值，其中每個浮點數使用 6 位元進行編碼。 同樣<strong>地，SQ8</strong>將資料量化為 (2^8 = 256) 個離散值，每個浮點數由 8 位元表示。此量化方式在保留資料基本結構以利高效處理的同時，亦能減少記憶體佔用量。</p>
<p>結合 SQ 功能，HNSW_SQ 能在索引大小與精確度之間提供可控的權衡，同時維持高每秒查詢次數 (QPS) 的效能。相較於標準 HNSW，其索引建置時間僅會略微增加。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M 定義圖中出站連線的最大數量。在 ef 和 efConstruction 固定不變的情況下，M 值越高，準確度與執行時間會隨之增加。</td><td>[2, 2048]</td><td>無</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction 控制索引搜尋速度與建構速度之間的權衡。增加 efConstruction 參數值雖可提升索引品質，但往往也會延長索引建置時間。</td><td>[1, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">sq_type</code></td><td>標量量化器類型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code></td><td><code translate="no">SQ8</code></td></tr>
<tr><td><code translate="no">refine</code></td><td>是否在建立索引時保留精細化資料。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>精細化索引的資料類型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>無</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>此參數用於控制查詢時間與精確度的權衡。<code translate="no">ef</code> 值越高，搜尋結果越精確，但速度會越慢。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>相對於<em>k</em> 的 refine 放大倍率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPQ" class="common-anchor-header">HNSW_PQ<button data-href="#HNSWPQ" class="anchor-icon" translate="no">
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
    </button></h3><p>PQ 的基本概念是將向量拆分為<code translate="no">m</code> 個子向量，每個子向量將基於 k-means 演算法找出 2^{<em>nbits</em>} 個聚類中心，並選取最鄰的聚類中心作為其近似子向量。 接著我們記錄所有聚類中心，因此每個子向量可編碼為<code translate="no">nbits</code> ，而長度為<code translate="no">dim</code> 的浮點向量可編碼為<em>m ⋅ nbits位元</em>。</p>
<p>結合 PQ 技術後，HNSW_PQ 能在索引大小與準確度之間提供可控的權衡，但在相同的壓縮率下，其 QPS 值低於 HNSW_SQ，召回率則高於 HNSW_SQ。與 HNSW_SQ 相比，其建立索引所需的時間較長。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M 定義圖中出站連線的最大數量。在 ef 和 efConstruction 固定不變的情況下，M 值越高，準確度與執行時間會隨之增加。</td><td>[2, 2048]</td><td>無</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction 控制索引搜尋速度與建構速度之間的權衡。增加 efConstruction 參數值雖可提升索引品質，但通常也會延長索引建置時間。</td><td>[1, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">m</code></td><td>將向量拆分為子向量群的數量。</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>每個子向量群被量化為的位元數。</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">refine</code></td><td>在建立索引時是否保留精細化資料。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>精細化索引的資料類型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>無</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>此參數用於控制查詢時間與精確度的權衡。<code translate="no">ef</code> 值越高，搜尋結果越精確，但速度會越慢。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>相對於<em>k</em> 的 refine 放大倍率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPRQ" class="common-anchor-header">HNSW_PRQ<button data-href="#HNSWPRQ" class="anchor-icon" translate="no">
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
    </button></h3><p>PRQ 與 PQ 類似，同樣將向量劃分為<code translate="no">m</code> 個群組。每個子向量將被編碼為<code translate="no">nbits</code> 。完成一次 pq 量化後，它會計算向量與 pq 量化後向量之間的殘差，並對殘差向量應用 pq 量化。 總共將執行<code translate="no">nrq</code> 次完整的 pq 量化，因此長度為<code translate="no">dim</code> 的浮點向量將被編碼為<em>m ⋅ nbits ⋅ nrq</em>位元。</p>
<p>結合產品殘差量化器（PRQ），HNSW_PRQ 在索引大小與精確度之間提供了更高且可控的權衡。在相同的壓縮率下，其 QPS 值幾乎與 HNSW_PQ 相當，且召回率更高。 與 HNSW_PQ 相比，建立索引所需的時間可能會增加數倍。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M 定義圖中出站連線的最大數量。在 ef 和 efConstruction 固定不變的情況下，M 值越高，準確度與執行時間會隨之增加。</td><td>[2, 2048]</td><td>無</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction 控制索引搜尋速度與建構速度之間的權衡。增加 efConstruction 參數值雖可提升索引品質，但往往也會延長索引建置時間。</td><td>[1, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">m</code></td><td>將向量拆分為子向量群的數量。</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>每個子向量群被量化為的位元數。</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">nrq</code></td><td>殘餘子量化器的數量。</td><td>[1, 16]</td><td>2</td></tr>
<tr><td><code translate="no">refine</code></td><td>在建立索引時是否保留精細化資料。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>精細化索引的資料類型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>無</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>此參數用於控制查詢時間與精確度的權衡。<code translate="no">ef</code> 值越高，搜尋結果越精確，但速度會越慢。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>無</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>相對於<em>k</em> 的 refine 放大倍率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<div class="filter-binary">
<h3 id="BINFLAT" class="common-anchor-header">BIN_FLAT<button data-href="#BINFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>此索引與 FLAT 完全相同，惟僅適用於二進位嵌入。</p>
<p>對於需要完美準確度且依賴相對較小（百萬級）資料集的向量相似度搜尋應用，BIN_FLAT 索引是一個不錯的選擇。BIN_FLAT 不會壓縮向量，且是唯一能保證搜尋結果完全精確的索引。 BIN_FLAT 的結果也可作為比較基準，用以評估其他召回率低於 100% 的索引所產生的結果。</p>
<p>BIN_FLAT 之所以精準，是因為它採用窮舉式搜尋方法，這意味著對於每個查詢，系統都會將目標輸入與資料集中的向量進行比對。這使得 BIN_FLAT 成為我們清單中最慢的索引，且不適合用於查詢龐大的向量資料。 Milvus 中 BIN_FLAT 索引沒有任何參數，且使用時無需進行資料訓練或額外儲存空間。</p>
<ul>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[可選] 選定的距離度量。</td><td>請參閱「<a href="/docs/zh-hant/metric.md">受支援的度量標準</a>」。</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="BINIVFFLAT" class="common-anchor-header">BIN_IVF_FLAT<button data-href="#BINIVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>此索引與 IVF_FLAT 完全相同，惟僅適用於二進位嵌入。</p>
<p>BIN_IVF_FLAT 會將向量資料劃分為<code translate="no">nlist</code> 個叢集單位，然後比較目標輸入向量與各叢集中心之間的距離。 根據系統設定的查詢叢集數（<code translate="no">nprobe</code> ），相似度搜尋結果僅基於目標輸入與最相似叢集中的向量之間的比較而返回——這大幅縮短了查詢時間。</p>
<p>透過調整<code translate="no">nprobe</code> ，可針對特定情境找到準確度與速度之間的理想平衡點。隨著目標輸入向量數量（<code translate="no">nq</code> ）以及要搜尋的叢集數量（<code translate="no">nprobe</code> ）增加，查詢時間會急遽上升。</p>
<p>BIN_IVF_FLAT 是最基本的 BIN_IVF 索引，且儲存於每個單元中的編碼資料與原始資料一致。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>叢集單元數</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>搜尋參數</p>
<ul>
<li><p>常用搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>要查詢的單位數量</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範圍搜尋</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th><th>預設值</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>不會返回任何搜尋結果的桶數上限。<br/>這是個範圍搜尋參數，當連續出現的空桶數達到指定值時，會終止搜尋過程。<br/>增加此值可提升召回率，但會以增加搜尋時間為代價。</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
</div>
<div class="filter-sparse">
<h3 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h3><p>每個維度都會維護一份在該維度上具有非零值的向量清單。在搜尋過程中，Milvus 會遍歷查詢向量的每個維度，並針對在這些維度上具有非零值的向量計算分數。</p>
<ul>
<li><p>索引建置參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">inverted_index_algo</code></td><td>用於建立和查詢索引的演算法。詳細資訊請參閱「<a href="/docs/zh-hant/sparse_vector.md#Set-Index-Parameters">稀疏向量</a>」。</td><td><code translate="no">DAAT_MAXSCORE</code> (預設值)、<code translate="no">DAAT_WAND</code> 、<code translate="no">TAAT_NAIVE</code></td></tr>
<tr><td><code translate="no">bm25_k1</code></td><td>控制詞頻飽和度。數值越高，詞頻在文件排序中的權重就越大。</td><td>[1.2, 2.0]</td></tr>
<tr><td><code translate="no">bm25_b</code></td><td>控制文件長度正規化的程度。預設值為 0.75。</td><td>[0, 1]</td></tr>
</tbody>
</table>
  <div class="alert note">
<p><code translate="no">drop_ratio_build</code> 參數自 Milvus v2.5.4 起已廢棄，在建立索引時仍可接受該參數，但將不再對索引產生實際影響。</p>
  </div>
</li>
<li><p>搜尋參數</p>
<table>
<thead>
<tr><th>參數</th><th>說明</th><th>範圍</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">drop_ratio_search</code></td><td>搜尋過程中被排除的小向量值的比例。此選項可透過指定要忽略的查詢向量中最小值的比率，來微調搜尋過程。這有助於平衡搜尋的準確度與效能。<code translate="no">drop_ratio_search</code> 設定的數值越小，這些小數值對最終分數的影響就越小。透過忽略部分小數值，可在對準確度造成最小影響的情況下，提升搜尋效能。</td><td>[0, 1]</td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<h2 id="FAQ" class="common-anchor-header">常見問題<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><p><details>
<summary><font color="#4fc4f9">FLAT 索引與 IVF_FLAT 索引有何區別？</font></summary></p>
<p>IVF_FLAT 索引會將向量空間劃分為<code translate="no">nlist</code> 個聚類。若您將預設值<code translate="no">nlist</code> 維持為 16384，Milvus 會比較目標向量與所有 16384 個聚類中心之間的距離，以取得<code translate="no">nprobe</code> 個最近的聚類。 接著，Milvus 會比較目標向量與所選聚類中向量之間的距離，以找出 個最近的聚類。與 IVF_FLAT 不同，FLAT 會直接比較目標向量與每個向量之間的距離。
</p>
<p>
因此，當向量總數約等於<code translate="no">nlist</code> 時，IVF_FLAT 與 FLAT 在所需計算方式及搜尋效能方面差異甚微。但當向量數量增長至<code translate="no">nlist</code> 的兩倍、三倍或 n 倍時，IVF_FLAT 索引便開始展現出日益顯著的優勢。
</p>
<p>
如需更多資訊，請參閱<a href="https://medium.com/unstructured-data-service/how-to-choose-an-index-in-milvus-4f3d15259212">《如何在 Milvus 中選擇索引》</a>。
</p>
</details>
<h2 id="Whats-next" class="common-anchor-header">下一步<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>進一步了解 Milvus 所支援的<a href="/docs/zh-hant/metric.md">相似度指標</a>。</li>
</ul>
