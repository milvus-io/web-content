---
id: knowhere.md
summary: 在《Milvus》中了解「Knowhere」。
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>本主題將介紹 Knowhere，即 Milvus 的核心向量執行引擎。</p>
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
    </button></h2><p>Knowhere 是 Milvus 的核心向量執行引擎，整合了多個向量相似度搜尋函式庫，包括<a href="https://github.com/facebookresearch/faiss">Faiss</a>、<a href="https://github.com/nmslib/hnswlib">Hnswlib</a>及<a href="https://github.com/spotify/annoy">Annoy</a>。 Knowhere 亦專為支援異質運算而設計。它能控制應在何種硬體（CPU 或 GPU）上執行索引建置與搜尋請求。這正是 Knowhere 名稱的由來——「知曉」該在何處執行運算。未來版本將支援更多類型的硬體，包括 DPU 和 TPU。</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere 在 Milvus 架構中的定位<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>下圖說明了 Knowhere 在 Milvus 架構中的位置。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>最底層是系統硬體。其上為第三方索引函式庫。在最上層，Knowhere 透過 CGO 與索引節點及查詢節點進行互動，CGO 允許 Go 套件呼叫 C 程式碼。</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Knowhere 的優勢<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>以下是 Knowhere 相較於 Faiss 的優勢。</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">支援 BitsetView</h4><p>Milvus 引入了位元集機制來實現「軟刪除」。被軟刪除的向量仍存在於資料庫中，但在向量相似度搜尋或查詢過程中將不會被納入計算。</p>
<p>位元集中的每個位元皆對應一個已建立索引的向量。若某向量在位元集中被標記為「1」，即表示該向量已進行軟刪除，且不會參與向量搜尋。此位元集參數適用於 Knowhere 中所有公開的 Faiss 索引查詢 API，包含 CPU 與 GPU 索引。</p>
<p>有關位元集機制的更多資訊，請參閱<a href="/docs/zh-hant/bitset.md">bitset</a>。</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">支援多種二進位向量索引相似度指標</h4><p>Knowhere 支援<a href="/docs/zh-hant/metric.md#HAMMING-distance">漢明（Hamming</a>）、<a href="/docs/zh-hant/metric.md#JACCARD-distance">雅卡德（Jaccard）</a>、田野（Tanimoto）、超結構（Superstructure）及子結構（Substructure）等相似度指標。雅卡德與田野指標可用於衡量兩個樣本集之間的相似度，而超結構與子結構指標則可用於衡量化學結構的相似度。</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">支援 AVX512 指令集</h4><p>除了 Faiss 已支援的<a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>、<a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a>和<a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a> 指令集外，Knowhere 亦支援<a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>，相較於 AVX2，此功能可<a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">將索引建置與查詢的效能提升 20% 至 30%</a>。</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">自動 SIMD 指令選取</h4><p>Knowhere 支援在任何 CPU 處理器（包括本地端與雲端平台）上自動調用合適的 SIMD 指令（例如 SIMD SSE、AVX、 AVX2 及 AVX512）於任何 CPU 處理器（無論是本地端或雲端平台）上自動執行，因此使用者無需在編譯時手動指定 SIMD 標誌（例如「-msse4」）。</p>
<p>Knowhere 是透過重構 Faiss 的程式碼庫所建構而成。依賴 SIMD 加速的常用函式（例如相似度計算）已被抽離出來。 接著針對每個函式，實作四種版本（即 SSE、AVX、AVX2、AVX512），並將每種版本置於獨立的原始碼檔案中。隨後，這些原始碼檔案會分別以對應的 SIMD 標誌進行編譯。 因此，在執行階段，Knowhere 能根據當前的 CPU 標誌自動選擇最適合的 SIMD 指令，並透過掛鉤機制連結正確的功能指標。</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">其他效能優化</h4><p>請閱讀<a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">《Milvus：專為向量資料管理而設計的系統》</a>，以進一步了解 Knowhere 的效能優化。</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Knowhere 程式碼結構<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 中的運算主要涉及向量與標量運算。Knowhere 僅處理向量索引相關的運算。</p>
<p>索引是一種獨立於原始向量資料的資料結構。一般而言，建立索引需要四個步驟：建立索引、訓練資料、插入資料以及建構索引。在某些 AI 應用中，資料集的訓練與向量搜尋是分開進行的。 資料集中的資料會先經過訓練，再插入至 Milvus 等向量資料庫中以進行相似度搜尋。例如，開放資料集 sift1M 和 sift1B 會將訓練資料與測試資料區分開來。</p>
<p>然而，在 Knowhere 中，訓練資料與搜尋資料是相同的。Knowhere 會先<a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">對區段</a>中的所有資料進行訓練，接著將所有已訓練的資料插入，並為其建立索引。</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: 基類</h4><p><code translate="no">DataObj</code> 是 Knowhere 中所有資料結構的基類。<code translate="no">Size()</code> 是<code translate="no">DataObj</code> 中的唯一虛擬方法。Index 類別繼承自<code translate="no">DataObj</code> ，並具有一個名為「size_」的欄位。Index 類別還擁有兩個虛擬方法——<code translate="no">Serialize()</code> 和<code translate="no">Load()</code> 。從<code translate="no">Index</code> 衍生的<code translate="no">VecIndex</code> 類別是所有向量索引的虛擬基類。<code translate="no">VecIndex</code> 提供的方法包括<code translate="no">Train()</code> 、<code translate="no">Query()</code> 、<code translate="no">GetStatistics()</code> 以及<code translate="no">ClearStatistics()</code> 。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>基類</span>
  
 </span></p>
<p>上圖右側列出了其他一些索引類型。</p>
<ul>
<li><p>Faiss 索引有兩個基類：<code translate="no">FaissBaseIndex</code> 適用於所有浮點向量索引，<code translate="no">FaissBaseBinaryIndex</code> 則適用於所有二進位向量索引。</p></li>
<li><p><code translate="no">GPUIndex</code> 是所有 Faiss GPU 索引的基類。</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> 是所有自開發索引的基類。鑑於索引檔案中僅儲存向量 ID，128 維向量的檔案大小可減少兩個數量級。</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>：暴力搜尋</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>從技術上來說，<code translate="no">IDMAP</code> 並非索引，而是用於暴力搜尋。當向量插入資料庫時，無需進行資料訓練或索引建置。搜尋將直接在已插入的向量資料上進行。</p>
<p>然而，為了保持程式碼的一致性，<code translate="no">IDMAP</code> 仍繼承自 `<code translate="no">VecIndex</code> ` 類別，並包含其所有虛擬介面。<code translate="no">IDMAP</code> 的使用方式與其他索引相同。</p>
<h4 id="IVF-indices" class="common-anchor-header">IVF 索引</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>IVF（反向檔案）索引是最常被使用的類型。<code translate="no">IVF</code> 類別繼承自<code translate="no">VecIndex</code> 與<code translate="no">FaissBaseIndex</code> ，並進一步擴展至<code translate="no">IVFSQ</code> 與<code translate="no">IVFPQ</code> 。<code translate="no">GPUIVF</code> 則繼承自<code translate="no">GPUIndex</code> 與<code translate="no">IVF</code> 。接著，<code translate="no">GPUIVF</code> 進一步擴展至<code translate="no">GPUIVFSQ</code> 與<code translate="no">GPUIVFPQ</code> 。</p>
<p><code translate="no">IVFSQHybrid</code> 是一種自行開發的混合型索引。粗略量化器在 GPU 上執行，而桶內搜尋則在 CPU 上進行。此類索引能透過利用 GPU 的運算能力，減少 CPU 與 GPU 之間的記憶體複製次數。<code translate="no">IVFSQHybrid</code> 與<code translate="no">GPUIVFSQ</code> 具有相同的召回率，但效能更佳。</p>
<p>二進位索引的基類結構相對簡單。<code translate="no">BinaryIDMAP</code> 與<code translate="no">BinaryIVF</code> 分別繼承自<code translate="no">FaissBaseBinaryIndex</code> 與<code translate="no">VecIndex</code> 。</p>
<h4 id="Third-party-indices" class="common-anchor-header">第三方索引</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>第三方索引</span>
  
 </span></p>
<p>目前，除了 Faiss 之外，僅支援兩種類型的第三方索引：基於樹的索引<code translate="no">Annoy</code> 以及基於圖的索引<code translate="no">HNSW</code> 。這兩種常見且經常使用的第三方索引均繼承自<code translate="no">VecIndex</code> 。</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">向 Knowhere 新增索引<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>若要為 Knowhere 新增索引，首先可參考現有的索引：</p>
<ul>
<li><p>若要新增基於量化的索引，請參閱<code translate="no">IVF_FLAT</code> 。</p></li>
<li><p>若要新增基於圖的索引，請參閱<code translate="no">HNSW</code> 。</p></li>
<li><p>若要新增基於樹結構的索引，請參閱<code translate="no">Annoy</code> 。</p></li>
</ul>
<p>參考完現有索引後，您可以依照以下步驟將新索引新增至 Knowhere。</p>
<ol>
<li><p>在<code translate="no">IndexEnum</code> 中新增新索引的名稱。資料類型為字串。</p></li>
<li><p>在檔案<code translate="no">ConfAdapter.cpp</code> 中，針對新索引新增資料驗證檢查。此驗證檢查主要用於驗證資料訓練與查詢的參數。</p></li>
<li><p>為新索引建立一個新檔案。新索引的基類應包含 `<code translate="no">VecIndex</code>`，並實現 `<code translate="no">VecIndex</code>` 的必要虛擬介面。</p></li>
<li><p>在<code translate="no">VecIndexFactory::CreateVecIndex()</code> 中新增該索引的建置邏輯。</p></li>
<li><p>在<code translate="no">unittest</code> 目錄下新增單元測試。</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">接下來要做什麼<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>在了解 Knowhere 在 Milvus 中的運作方式後，您可能還想：</p>
<ul>
<li><p>了解<a href="/docs/zh-hant/index.md">Milvus 支援的各種索引類型</a>。</p></li>
<li><p>瞭解位元集（<a href="/docs/zh-hant/bitset.md">bitset）機制</a>。</p></li>
<li><p>了解 Milvus 中<a href="/docs/zh-hant/data_processing.md">資料的處理方式</a>。</p></li>
</ul>
