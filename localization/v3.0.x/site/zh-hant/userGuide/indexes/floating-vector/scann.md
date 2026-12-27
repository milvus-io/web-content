---
id: scann.md
title: SCANN
summary: >-
  Milvus 中的 SCANN 索引採用 Google 的 ScaNN
  函式庫作為技術基礎，旨在解決向量相似度搜尋的擴展性挑戰，即使面對傳統上會讓多數搜尋演算法難以應對的大型資料集，仍能兼顧速度與準確性之間的平衡。
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus 中的<code translate="no">SCANN</code> 索引採用 Google 的<a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a>函式庫驅動，旨在解決向量相似度搜尋的擴展性挑戰，即使面對傳統上會讓多數搜尋演算法難以應付的大型資料集，仍能兼顧速度與準確性之間的平衡。</p>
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
    </button></h2><p>ScaNN 的開發旨在解決向量搜尋中最大的挑戰之一：即使在資料集日益龐大且複雜的情況下，仍能高效地於高維空間中找出最相關的向量。其架構將向量搜尋過程分解為以下明確的階段：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>分區</strong>：將資料集劃分為簇群。此方法透過僅聚焦於相關資料子集（而非掃描整個資料集）來縮小搜尋空間，從而節省時間與處理資源。ScaNN 通常採用<a href="https://zilliz.com/blog/k-means-clustering">k-means</a> 等聚類演算法來識別簇群，藉此更高效地執行相似度搜尋。</p></li>
<li><p><strong>量化</strong>：ScaNN 在分區後會應用一種稱為「<a href="https://arxiv.org/abs/1908.10396">各向異性向量量化</a>」的量化過程。傳統量化著重於將原始向量與壓縮向量之間的整體距離最小化，但對於<a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">「最大內積搜尋」（MIPS）</a>這類任務而言，此方法並不理想，因為此類任務的相似性是由向量的內積決定，而非直接距離。 相較之下，各向異性量化則優先保留向量間的平行分量，也就是計算精確內積時最關鍵的部分。此方法讓 ScaNN 能透過將壓縮向量與查詢向量精確對齊，維持高精度的 MIPS 準確度，從而實現更快、更精確的相似度搜尋。</p></li>
<li><p><strong>重新排序</strong>：重新排序階段是最後一步，ScaNN 會在此階段針對分區與量化階段產生的搜尋結果進行微調。此重新排序過程會對頂尖候選向量進行精確的內積計算，確保最終結果具備高度準確性。 在高速推薦引擎或圖像搜尋應用中，重新排序至關重要——初始篩選與聚類僅作為粗略篩選層，而最後階段則確保僅將最相關的結果回傳給使用者。</p></li>
</ol>
<p><code translate="no">SCANN</code> 的效能由兩個關鍵參數控制，讓您能夠微調速度與精確度之間的平衡：</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: 控制是否在量化表示旁儲存原始向量資料。啟用此參數可提升重新排序時的準確度，但會增加儲存需求。</p></li>
<li><p><code translate="no">reorder_k</code>：決定在最終重新排序階段中，將候選結果精簡至多少個。較高的數值可提升準確度，但會增加搜尋延遲。</p></li>
</ul>
<p>有關針對特定使用情境優化這些參數的詳細指引，請參閱「<a href="/docs/zh-hant/scann.md#Index-params">索引參數</a>」。</p>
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
    </button></h2><p>若要在 Milvus 的向量場上建立<code translate="no">SCANN</code> 索引，請使用 `<code translate="no">add_index()</code> ` 方法，並指定 `<code translate="no">index_type</code>`、`<code translate="no">metric_type</code>` 以及索引的其他參數。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要建立的索引類型。在此範例中，將值設定為 `<code translate="no">SCANN</code>`。</p></li>
<li><p><code translate="no">metric_type</code>: 用於計算向量之間距離的方法。支援的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 以及<code translate="no">IP</code> 。詳細資訊請參閱「<a href="/docs/zh-hant/metric.md">度量類型</a>」。</p></li>
<li><p><code translate="no">params</code>: 建立索引時的其他設定選項。</p>
<ul>
<li><code translate="no">with_raw_data</code>: 是否在量化表示形式旁儲存原始向量資料。</li>
</ul>
<p>如需進一步了解<code translate="no">SCANN</code> 索引可用的建立參數，請參閱「<a href="/docs/zh-hant/scann.md#Index-building-params">索引建立參數</a>」。</p></li>
</ul>
<p>配置完索引參數後，您可以直接使用 `<code translate="no">create_index()</code> ` 方法建立索引，或將索引參數傳入 `<code translate="no">create_collection</code> ` 方法中。詳細資訊請參閱「<a href="/docs/zh-hant/create-collection.md">建立集合</a>」。</p>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">params</code>：針對索引搜尋的額外設定選項。</p>
<ul>
<li><code translate="no">reorder_k</code>: 在重新排序階段中需進行篩選的候選項目數量。</li>
<li><code translate="no">nprobe</code>: 待搜尋的叢集數量。</li>
</ul>
<p>若要進一步了解<code translate="no">SCANN</code> 索引可用的搜尋參數，請參閱「<a href="/docs/zh-hant/scann.md#Index-specific-search-params">索引專用搜尋參數</a>」。</p></li>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh-hant/scann.md#Build-index">建立索引</a>時可配置的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>叢集單元數</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>較高的<em>nlist</em>值可提高修剪效率，並通常能加速粗略搜尋，但分區可能會變得過小，從而降低召回率；較低的<em>nlist</em>值則會掃描較大的叢集，雖能提升召回率，但會減慢搜尋速度。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>是否使用 SuperKMeans（一種優化的 k-means 實作）來訓練基於 IVF 的粗略量化器，該量化器會在建立索引時產生<code translate="no">nlist</code> 區分。</p></td>
     <td><p><strong>類型</strong>：布林值</p><p><strong>範圍</strong>：<code translate="no">true</code> ，<code translate="no">false</code></p><p><strong>預設值</strong>：<code translate="no">true</code></p></td>
     <td><p>在大多數情況下，請保留預設值<code translate="no">true</code> 。當向量維度低於 32 時，無論此設定為何，索引建置都會自動回退至標準 k-means 聚類。</p><p>僅當您需要重現早期 Milvus 版本的訓練行為，或發現預設設定存在訓練問題時，才應將其設定為<code translate="no">false</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>是否在儲存量化表示的同時，一併儲存原始向量資料。啟用此選項後，在重新排序階段將使用原始向量而非量化近似值，從而實現更精確的相似度計算。</p></td>
     <td><p><strong>類型</strong>：布林值</p><p><strong>範圍</strong>：<code translate="no">true</code> ，<code translate="no">false</code></p><p><strong>預設值</strong>：<code translate="no">true</code></p></td>
     <td><p>若<strong>搜尋準確度為首要考量</strong>且儲存空間非主要顧慮時，請設定為 `<code translate="no">true</code> `。原始向量資料可讓重新排序階段進行更精確的相似度計算。</p><p>設定為「<code translate="no">false</code> 」可<strong>降低儲存開銷</strong>與記憶體使用量，特別適用於大型資料集。然而，由於重新排序階段將使用量化向量，這可能會導致搜尋準確度略微降低。</p><p><strong>建議</strong>：在準確度至關重要的生產環境中，請使用 `<code translate="no">true</code> `。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>量化階段中每個子空間的維度。子量化器的數量等於向量維度除以 `<code translate="no">sub_dim</code>`。向量維度 (<em>dim</em>) 必須是 `<code translate="no">sub_dim</code>` 的倍數；否則索引建置將失敗。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1, 65536]</p><p><strong>預設值</strong>：<code translate="no">2</code></p></td>
     <td><p>在大多數情況下，請保留預設值<code translate="no">2</code> 。較大的<code translate="no">sub_dim</code> 會產生較少的子量化器，從而減少索引大小並降低搜尋精度；較小的<code translate="no">sub_dim</code> 則能提升量化細緻度，但代價是索引會變大且搜尋速度變慢。</p><p>請確保向量維數是<code translate="no">sub_dim</code> 的倍數。</p></td>
   </tr>
</table>
<p>預設情況下，SCANN 會訓練基於 IVF 的粗略量化器，該量化器使用<strong>SuperKMeans</strong>（一種優化的 k-means 實作，<code translate="no">use_super_kmeans</code> 預設值為<code translate="no">true</code> ）來建立<code translate="no">nlist</code> 個分區。當向量維度低於 32 時，索引建置會自動回退至標準的 k-means 聚類。 若要停用 SuperKMeans，請在建立索引的<code translate="no">params</code> 中，將<code translate="no">use_super_kmeans</code> 設定為<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh-hant/scann.md#Search-on-index">針對該索引進行搜尋</a>時可配置的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>控制在重新排序階段中進行精細化的候選向量數量。此參數決定從初始分區和量化階段中，有多少個頂尖候選項會使用更精確的相似度計算進行重新評估。若未設定，<code translate="no">reorder_k</code> 預設會<em>限制</em>為 (所請求的 TopK 結果數量)。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1,<em>int_max</em>]</p><p><strong>預設值</strong>：<em>limit</em></p></td>
     <td><p>較大的<code translate="no">reorder_k</code> 通常會<strong>提高搜尋準確度，因為</strong>在最終精細化階段會納入更多候選向量進行評估。然而，這也會因額外的運算而<strong>增加搜尋時間</strong>。</p><p>其值必須大於或等於<em>limit</em>；否則搜尋會返回錯誤。</p><p>當達成高召回率至關重要，且搜尋速度並非首要考量時，可考慮增加 `<code translate="no">reorder_k</code> ` 的數值。一個不錯的起點是將其設定為目標 `<code translate="no">limit</code> `（要回傳的 TopK 結果）的 2 至 5 倍。</p><p>若需優先確保搜尋速度，特別是當可接受準確度略微降低時，請考慮降低 `<code translate="no">reorder_k</code> ` 的數值。</p><p>在大多數情況下，我們建議您將數值設定在此範圍內：[<em>limit</em>,<em>limit</em>* 5]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>用於搜尋候選項的叢集數量。</p></td>
     <td><p><strong>類型</strong>：整數</p><p><strong>範圍</strong>：[1,<em>nlist</em>]</p><p><strong>預設值</strong>：<code translate="no">8</code></p></td>
     <td><p>較高的數值可讓系統搜尋更多叢集，透過擴大搜尋範圍來提升召回率，但代價是會增加查詢延遲。</p><p>請將 `<code translate="no">nprobe</code> ` 設定為與 `<code translate="no">nlist</code> ` 成比例的數值，以平衡速度與準確度。</p><p>在大多數情況下，我們建議您將數值設定在此範圍內：[1, nlist]。</p></td>
   </tr>
</table>
