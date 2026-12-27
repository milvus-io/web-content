---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  IVF_PQ 索引是一種基於量化的索引演算法，用於高維空間中的近似最近鄰搜尋。雖然其執行速度不如某些基於圖的演算法，但 IVF_PQ
  通常所需的記憶體顯著較少，因此對於大型資料集而言，這是一個實用的選擇。
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_PQ</strong>索引是一種<strong>基於量化的</strong>索引演算法，用於高維空間中的近似最近鄰搜尋。雖然其執行速度不如某些基於圖的演算法，但<strong>IVF_PQ</strong>通常所需的記憶體顯著較少，因此對於大型資料集而言，這是一個實用的選擇。</p>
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
    </button></h2><p><strong>IVF_PQ</strong>代表「<strong>帶有乘積量化的倒排檔</strong>」（<strong>Inverted File with Product Quantization</strong>），這是一種結合索引與壓縮技術的混合方法，旨在實現高效的向量搜尋與檢索。它運用了兩個核心組件：<strong>倒排檔（IVF）</strong> <strong>與乘積量化（PQ）</strong>。</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF 就像在書中建立索引一樣。無需掃描每一頁（或在本案例中，每個向量），而是透過在索引中查詢特定關鍵字（聚類），以快速找到相關頁面（向量）。 在我們的場景中，向量會被分組為簇，而演算法將在幾個與查詢向量相近的簇內進行搜尋。</p>
<p>運作原理如下：</p>
<ol>
<li><p><strong>聚類：</strong>使用 k-means 等聚類演算法，將您的向量資料集劃分為指定數量的聚類。每個聚類都有一個聚類中心（代表該聚類的向量）。</p></li>
<li><p><strong>分配：</strong>每個向量會被分配至其質心距離最接近的聚類中。</p></li>
<li><p><strong>倒排索引：</strong>建立一個索引，將每個聚類的聚類中心映射至該聚類所屬向量清單。</p></li>
<li><p><strong>搜尋：</strong>當您搜尋最近鄰時，搜尋演算法會將查詢向量與各聚類的聚類中心進行比對，並選取最符合條件的聚類。隨後，搜尋範圍將縮小至這些選定聚類內的向量。</p></li>
</ol>
<p>如欲進一步了解其技術細節，請參閱<a href="/docs/zh-hant/ivf-flat.md">IVF_FLAT</a>。</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>產品量化（PQ）</strong>是一種高維向量的壓縮方法，它能顯著降低儲存需求，同時實現快速的相似度搜尋操作。</p>
<p>PQ 流程包含以下關鍵階段：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>維度分解</strong>：演算法首先將每個高維向量分解為<code translate="no">m</code> 個等長子向量。此分解將原始的 D 維空間轉換為<code translate="no">m</code> 個互不相交的子空間，其中每個子空間包含<em>D/m</em>個維度。參數<code translate="no">m</code> 控制分解的粒度，並直接影響壓縮比。</p></li>
<li><p><strong>子空間編碼本生成</strong>：在每個子空間內，演算法會應用<a href="https://en.wikipedia.org/wiki/K-means_clustering">k-means 聚類</a>來學習一組代表向量（質心）。這些質心共同構成該子空間的編碼本。 每個編碼本中的聚類中心數量由參數<code translate="no">nbits</code> 決定，其中每個編碼本包含<sup>2n 位元的聚</sup>類中心。例如，若<code translate="no">nbits = 8</code> ，則每個編碼本將包含 256 個聚類中心。每個聚類中心皆被賦予一個由<code translate="no">nbits</code> 位元組成的唯一索引。</p></li>
<li><p><strong>向量</strong> <strong>量化</strong>：對於原始向量中的每個子向量，PQ 會使用特定的度量類型，在對應的子空間內識別其最近的中心點。此過程能有效地將每個子向量映射至編碼本中最近的代表向量。與其儲存完整的子向量座標，系統僅保留匹配中心點的索引。</p></li>
<li><p><strong>壓縮表示</strong>：最終的壓縮表示由<code translate="no">m</code> 個索引組成，每個子空間各取一個，統稱為<strong>PQ 碼</strong>。此編碼將儲存需求從<em>D × 32</em>位元（假設為 32 位元浮點數）減少至<em>m</em>×<em>n</em>位元，在保留向量距離近似能力的同时，實現了顯著的壓縮效果。</p></li>
</ol>
<p>有關參數調整與優化的更多詳細資訊，請參閱「<a href="/docs/zh-hant/ivf-pq.md#Index-params">索引參數</a>」。</p>
<div class="alert note">
<p>假設有一個維度為<em>D = 128</em>且使用 32 位元浮點數的向量。當 PQ 參數<em>m = 64</em>（子向量）且<em>nbits = 8</em>（因此<em>k =</em><sup>2⁸</sup> <em>= 256</em>，即每個子空間有<em> 256 個</em>質心）時，我們可以比較儲存需求：</p>
<ul>
<li><p>原始向量：128 維 × 32 位元 = 4,096 位元</p></li>
<li><p>PQ 壓縮向量：64 個子向量 × 8 位元 = 512 位元</p></li>
</ul>
<p>這代表儲存需求減少了 8 倍。</p>
</div>
<p><strong>使用 PQ 進行距離計算</strong></p>
<p>當使用查詢向量進行相似性搜尋時，PQ 可透過以下步驟實現高效的距離計算：</p>
<ol>
<li><p><strong>查詢預處理</strong></p>
<ul>
<li><p>將查詢向量分解為<code translate="no">m</code> 個子向量，與原始的 PQ 分解結構相符。</p></li>
<li><p>針對每個查詢子向量及其對應的編碼本（包含<sup>2n 位元組的</sup>中心點），計算並儲存與所有中心點之間的距離。</p></li>
<li><p>這將產生<code translate="no">m</code> 個查表，每個查表包含<sup>2nbits</sup>的距離值。</p></li>
</ul></li>
<li><p><strong>距離近似</strong></p>
<p>對於任何由 PQ 碼表示的資料庫向量，其與查詢向量的近似距離計算方式如下：</p>
<ul>
<li><p>針對每個<code translate="no">m</code> 子向量，使用儲存的中心點索引從對應的查表中檢索預先計算好的距離。</p></li>
<li><p>將這些<code translate="no">m</code> 距離相加，即可根據特定度量類型（例如歐幾里得距離）獲得近似距離。</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>IVF_PQ</strong>索引結合了<strong>IVF</strong>與<strong>PQ</strong>的優勢，以加速搜尋。此過程分為兩個步驟：</p>
<ol>
<li><p><strong>使用 IVF 進行粗略篩選</strong>：IVF 將向量空間劃分為簇，從而縮小搜尋範圍。該演算法無需評估整個資料集，而是僅聚焦於最接近查詢向量的簇。</p></li>
<li><p><strong>使用 PQ 進行細粒度比對</strong>：在選定的簇內，PQ 利用壓縮且量化的向量表示來快速計算近似距離。</p></li>
</ol>
<p><strong>IVF_PQ</strong>索引的效能會受到控制 IVF 與 PQ 演算法的參數顯著影響。針對特定資料集與應用情境，微調這些參數對於取得最佳結果至關重要。有關這些參數及其調整方式的詳細資訊，請參閱「<a href="/docs/zh-hant/ivf-pq.md#Index-params">索引參數</a>」。</p>
<h2 id="Build-index" class="common-anchor-header">建立索引<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>若要在 Milvus 的向量場上建立<code translate="no">IVF_PQ</code> 索引，請使用 `<code translate="no">add_index()</code> ` 方法，並指定 `<code translate="no">index_type</code>`、`<code translate="no">metric_type</code>` 以及索引的其他參數。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 待建立的索引類型。在此範例中，將值設定為 `<code translate="no">IVF_PQ</code>`。</p></li>
<li><p><code translate="no">metric_type</code>: 用於計算向量之間距離的方法。支援的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 以及<code translate="no">IP</code> 。詳細資訊請參閱「<a href="/docs/zh-hant/metric.md">度量類型</a>」。</p></li>
<li><p><code translate="no">params</code>: 建立索引的額外設定選項。</p>
<ul>
<li><code translate="no">m</code>: 將向量拆分為子向量的數量。</li>
</ul>
<p>如需進一步了解<code translate="no">IVF_PQ</code> 索引可用的建置參數，請參閱「<a href="/docs/zh-hant/ivf-pq.md#Index-building-params">索引建置參數</a>」。</p></li>
</ul>
<p>配置完索引參數後，您可以直接使用 `<code translate="no">create_index()</code> ` 方法建立索引，或透過 `<code translate="no">create_collection</code> ` 方法傳入索引參數來建立索引。詳細資訊請參閱「<a href="/docs/zh-hant/create-collection.md">建立集合</a>」。</p>
<h2 id="Search-on-index" class="common-anchor-header">在索引上進行搜尋<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>建立索引並插入實體後，即可對該索引執行相似度搜尋。</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">params</code>：針對索引搜尋的額外設定選項。</p>
<ul>
<li><code translate="no">nprobe</code>: 要搜尋的叢集數量。</li>
</ul>
<p>如需瞭解<code translate="no">IVF_PQ</code> 索引可用的更多搜尋參數，請參閱「<a href="/docs/zh-hant/ivf-pq.md#Index-specific-search-params">索引專用搜尋參數</a>」。</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">索引參數<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>本節概述用於建立索引及在索引上執行搜尋的參數。</p>
<h3 id="Index-building-params" class="common-anchor-header">建立索引參數<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh-hant/ivf-pq.md#Build-index">建立索引</a>時可配置的參數。</p>
<table>
   <tr>
     <th></th>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>在建立索引時，使用 k-means 演算法所建立的聚類數。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1, 65536]</p><p><strong>預設值</strong>：<code translate="no">128</code></p></td>
     <td><p>較大的<code translate="no">nlist</code> 值可透過建立更精細的聚類來提升召回率，但會增加建立索引的時間。請根據資料集大小及可用資源進行優化。在大多數情況下，我們建議您將值設定在此範圍內：[32, 4096]。</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>在量化過程中，將每個高維向量劃分為若干子向量（用於量化）的數量。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1, 65536]</p><p><strong>預設值</strong>：無</p></td>
     <td><p><code translate="no">m</code> 較高的<code translate="no">m</code> 值可提升準確度，但也會增加運算複雜度與記憶體使用量。為確保正確分解， 必須是向量維度 (<em>D</em>) 的因數。一般建議的值為<em>m = D/2</em>。</p><p>在大多數情況下，建議您將此值設定在此範圍內：[D/8, D]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>用於在壓縮形式中表示每個子向量質心索引的位元數。此數值直接決定每個編碼本的大小。 每個編碼本將包含<sup>2n 位元的</sup>質心。例如，若將 `<code translate="no">nbits</code> ` 設定為 8，則每個子向量將由一個 8 位元的質心索引來表示。這使得該子向量的編碼本中可容納<sup>2⁸</sup>（256）個可能的質心。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1, 24]</p><p><strong>預設值</strong>：<code translate="no">8</code></p></td>
     <td><p>較高的<code translate="no">nbits</code> 值可容納更大的編碼本， potentially 使原始向量的表示更為精確。然而，這也意味著需使用更多位元來儲存每個索引，導致壓縮率降低。在大多數情況下，我們建議您將值設定在此範圍內：[1, 16]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>一個布林標誌，用於控制搜尋過程中是否套用精細化步驟。精細化是指透過計算查詢向量與候選向量之間的精確距離，來重新排序初始結果。</p></td>
     <td><p><strong>類型</strong>：布林值<strong>範圍</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]</p><p><strong>預設值</strong>：<code translate="no">false</code></p></td>
     <td><p>若高準確度至關重要，且您能容忍搜尋時間略微延長，請設定為<code translate="no">true</code> 。若速度是優先考量，且可接受準確度稍有妥協，請使用<code translate="no">false</code> 。</p><p>當<code translate="no">refine</code> 設定為<code translate="no">true</code> 時，必須同時設定<code translate="no">refine_type</code> ；否則將不會執行精細化處理。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>決定在精細化過程中所用資料的精確度。此精確度必須高於壓縮向量的精確度（由<code translate="no">m</code> 和<code translate="no">nbits</code> 參數設定）。當<code translate="no">refine</code> 設定為<code translate="no">true</code> 時，此參數為必填。</p></td>
     <td><p><strong>類型</strong>：字串<strong>範圍</strong>：[<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p><p><strong>預設值</strong>：無</p></td>
     <td><p>若需最高精度（但會消耗較多記憶體），請使用<code translate="no">FP32</code> 或<code translate="no">FLAT</code> ；若需更佳的壓縮效果，請使用<code translate="no">SQ6</code>/<code translate="no">SQ8</code> 。<code translate="no">BF16</code> 和<code translate="no">FP16</code> 則提供一種平衡的替代方案。</p></td>
   </tr>
</table>
<p>預設情況下，IVF_PQ 會使用<strong>SuperKMeans</strong>（一種優化的 k-means 實作，<code translate="no">use_super_kmeans</code> 預設為<code translate="no">true</code> ）來訓練 k-means 聚類，藉此建立<code translate="no">nlist</code> 區隔。當向量維度低於 32 時，索引建構會自動回退至標準 k-means 聚類。 若要停用 SuperKMeans，請在建立索引的<code translate="no">params</code> 中，將<code translate="no">use_super_kmeans</code> 設定為<code translate="no">false</code> 。</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">索引專屬的搜尋參數<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh-hant/ivf-pq.md#Search-on-index">針對該索引進行搜尋</a>時可配置的參數。</p>
<table>
   <tr>
     <th></th>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調優建議</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>用於搜尋候選項的叢集數量。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1,<em>nlist</em>]</p><p><strong>預設值</strong>：<code translate="no">8</code></p></td>
     <td><p>較高的數值可讓系統搜尋更多叢集，透過擴大搜尋範圍來提升召回率，但會以增加查詢延遲為代價。請將 `<code translate="no">nprobe</code> ` 設定為與 `<code translate="no">nlist</code> ` 成比例的數值，以平衡速度與準確度。</p><p>在大多數情況下，建議您將此參數設定在 [1, nlist] 範圍內。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>此為放大係數，用於控制在精細化（重新排序）階段中，相對於請求的前 K 個結果，將額外檢視多少候選結果。僅當索引建置時將 `<code translate="no">refine</code> ` 設定為 `<code translate="no">true</code>` 時才適用。</p></td>
     <td><p><strong>類型</strong>：浮點數<strong>範圍</strong>：[1,<em>float_max</em>)</p><p><strong>預設值</strong>：<code translate="no">1</code></p></td>
     <td><p>較高的 `<code translate="no">refine_k</code> ` 值可提升召回率與準確度，但也會增加搜尋時間及資源消耗。值為 1 表示精細化過程僅考慮最初的前 K 個結果。</p></td>
   </tr>
</table>
