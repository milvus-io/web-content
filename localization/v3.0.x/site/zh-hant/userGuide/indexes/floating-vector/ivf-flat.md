---
id: ivf-flat.md
title: IVF_FLAT
summary: IVF_FLAT 索引是一種索引演算法，可提升浮點數向量的搜尋效能。
---
<h1 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_FLAT</strong>索引是一種可提升浮點數向量搜尋效能的索引演算法。</p>
<p>此索引類型非常適合需要快速查詢回應與高精度的龐大数据集，特別是在對數據集進行聚類能縮小搜尋空間，且有足夠記憶體可用來儲存聚類資料的情況下。</p>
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
    </button></h2><p>「<strong>IVF_FLAT</strong>」一詞代表「<strong>反向檔案平鋪」（Inverted File Flat</strong>），其涵蓋了針對浮點向量進行索引與搜尋的雙層式方法：</p>
<ul>
<li><p><strong>反向檔案 (IVF)：</strong>指利用<a href="https://en.wikipedia.org/wiki/K-means_clustering">k-means 聚類法</a>，將向量空間聚類為可管理的區域。每個聚類由一個<strong>聚類中心</strong>代表，作為其中向量的參考點。</p></li>
<li><p><strong>Flat：</strong>表示在每個叢集內，向量均以原始形式（扁平結構）儲存，不進行任何壓縮或量化，以確保精確的距離計算。</p></li>
</ul>
<p>下圖展示其運作原理：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow.png" alt="IVF FLAT Workflow" class="doc-image" id="ivf-flat-workflow" /> 
   <span>IVF FLAT 工作流程</span>
  
 </span></p>
<p>此索引方法雖能加速搜尋過程，但存在潛在缺點：被判定為與查詢嵌入向量最接近的候選向量，未必是精確的最近向量。若查詢嵌入向量的最近嵌入向量位於與根據最近質心所選簇不同的簇中，便可能發生此情況（參見下方視覺化圖示）。</p>
<p>為解決此問題，<strong>IVF_FLAT</strong>提供了兩個可調的超參數：</p>
<ul>
<li><p><code translate="no">nlist</code>：指定使用 k-means 演算法所建立的分區數量。</p></li>
<li><p><code translate="no">nprobe</code>：指定在搜尋候選項時需納入考量的分區數量。</p></li>
</ul>
<p>現在，若將 `<code translate="no">nprobe</code> ` 從 1 改為 3，我們會得到以下結果：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow-2.png" alt="IVF FLAT Workflow 2" class="doc-image" id="ivf-flat-workflow-2" /> 
   <span>IVF FLAT 工作流程 2</span>
  
 </span></p>
<p>透過增加 `<code translate="no">nprobe</code> ` 的數值，您可以將更多分區納入搜尋範圍，這有助於確保不會遺漏與查詢最接近的嵌入向量，即使該向量位於不同的分區中。然而，由於需要評估更多的候選向量，此舉將導致搜尋時間增加。有關索引參數調校的更多資訊，請參閱<a href="/docs/zh-hant/ivf-flat.md#Index-params">「索引參數」</a>。</p>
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
    </button></h2><p>若要在 Milvus 的向量場上建立<code translate="no">IVF_FLAT</code> 索引，請使用 `<code translate="no">add_index()</code> ` 方法，並指定 `<code translate="no">index_type</code>`、`<code translate="no">metric_type</code>` 以及索引的其他參數。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_FLAT&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters for the index</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 待建立的索引類型。在此範例中，將值設定為 `<code translate="no">IVF_FLAT</code>`。</p></li>
<li><p><code translate="no">metric_type</code>: 用於計算向量之間距離的方法。支援的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 以及<code translate="no">IP</code> 。詳細資訊請參閱「<a href="/docs/zh-hant/metric.md">度量類型</a>」。</p></li>
<li><p><code translate="no">params</code>: 建立索引的額外設定選項。</p>
<ul>
<li><code translate="no">nlist</code>: 將資料集劃分為多少個叢集。</li>
</ul>
<p>如需進一步了解<code translate="no">IVF_FLAT</code> 索引可用的建置參數，請參閱「<a href="/docs/zh-hant/ivf-flat.md#Index-building-params">索引建置參數</a>」。</p></li>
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
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>,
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
<p>如需瞭解<code translate="no">IVF_FLAT</code> 索引可用的更多搜尋參數，請參閱「<a href="/docs/zh-hant/ivf-flat.md#Index-specific-search-params">索引專用搜尋參數</a>」。</p></li>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh-hant/ivf-flat.md#Build-index">建立索引</a>時可配置的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>在建立索引時，使用 k-means 演算法所建立的聚類數。每個聚類由一個聚類中心代表，並儲存一組向量清單。增加此參數會減少每個聚類中的向量數量，從而建立更小、更精準的分區。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1, 65536]</p><p><strong>預設值</strong>：<code translate="no">128</code></p></td>
     <td><p>較大的 `<code translate="no">nlist</code> ` 值可透過建立更精細的聚類來提升召回率，但會增加索引建置時間。請根據資料集大小與可用資源進行優化。在大多數情況下，我們建議您將值設定在此範圍內：[32, 4096]。</p></td>
   </tr>
</table>
<p>預設情況下，IVF_FLAT 會透過<strong>SuperKMeans</strong>（一種優化的 k-means 實作，<code translate="no">use_super_kmeans</code> 預設為<code translate="no">true</code> ）來訓練 k-means 聚類，藉此建立<code translate="no">nlist</code> 個分區。當向量維度低於 32 時，索引建置會自動回退至標準的 k-means 聚類。 若要停用 SuperKMeans，請在建立索引的<code translate="no">params</code> 中，將<code translate="no">use_super_kmeans</code> 設定為<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh-hant/ivf-flat.md#Search-on-index">針對該索引進行搜尋</a>時可配置的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調優建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>用於搜尋候選項的叢集數量。較高的數值可讓系統搜尋更多叢集，透過擴大搜尋範圍來提升召回率，但代價是會增加查詢延遲。</p></td>
     <td><p><strong>類型</strong>：整數<strong>範圍</strong>：[1,<em>nlist</em>]</p><p><strong>預設值</strong>：<code translate="no">8</code></p></td>
     <td><p>增加此數值可提升召回率，但可能會減慢搜尋速度。請將 `<code translate="no">nprobe</code> ` 設定為與 `<code translate="no">nlist</code> ` 成比例的數值，以平衡速度與準確性。</p><p>在大多數情況下，我們建議您將此值設定在此範圍內：[1, nlist]。</p></td>
   </tr>
</table>
