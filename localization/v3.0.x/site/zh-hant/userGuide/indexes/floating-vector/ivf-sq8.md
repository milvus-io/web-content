---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  IVF_SQ8
  索引是一種基於量化的索引演算法，旨在解決大規模相似性搜尋的挑戰。相較於窮舉搜尋方法，此類索引不僅能實現更快的搜尋速度，且所需記憶體佔用量也大幅減少。
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_SQ8</strong>索引是一種<strong>基於量化技術的</strong>索引演算法，旨在解決大規模相似性搜尋的挑戰。相較於窮舉搜尋方法，此類索引不僅能實現更快的搜尋速度，且所需記憶體佔用量也大幅降低。</p>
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
    </button></h2><p>IVF_SQ8 索引建構於兩個關鍵組件之上：</p>
<ul>
<li><p><strong>倒排檔 (IVF)</strong>：將資料組織成簇，使搜尋演算法能專注於最相關的向量子集。</p></li>
<li><p><strong>標量量化 (SQ8)</strong>：將向量壓縮為更緊湊的形式，在維持足夠精度以進行快速相似度計算的同時，大幅降低記憶體使用量。</p></li>
</ul>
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
    </button></h3><p>IVF 就像在書中建立索引一樣。無需掃描每一頁（或以我們的情況來說，每個向量），而是透過索引查閱特定關鍵字（簇），以快速找到相關的頁面（向量）。 在我們的場景中，向量被分組為簇，演算法將在幾個與查詢向量相近的簇內進行搜尋。</p>
<p>其運作原理如下：</p>
<ol>
<li><p><strong>聚類：</strong>使用 k-means 等聚類演算法，將您的向量資料集劃分為指定數量的聚類。每個聚類都有一個聚類中心（代表該聚類的向量）。</p></li>
<li><p><strong>分配：</strong>每個向量會被分配至其質心距離最接近的聚類中。</p></li>
<li><p><strong>倒排索引：</strong>建立一個索引，將每個聚類的聚類中心映射至該聚類所屬向量清單。</p></li>
<li><p><strong>搜尋：</strong>當您搜尋最近鄰時，搜尋演算法會將查詢向量與各聚類的聚類中心進行比對，並選取最符合條件的聚類。隨後，搜尋範圍將縮小至這些選定聚類內的向量。</p></li>
</ol>
<p>如欲進一步了解其技術細節，請參閱<a href="/docs/zh-hant/ivf-flat.md">IVF_FLAT</a>。</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>標量量化（SQ）是一種用於縮小高維向量大小的技術，其原理是將向量的數值替換為更小、更緊湊的表示形式。<strong>SQ8</strong>變體使用 8 位元整數（而非典型的 32 位元浮點數）來儲存向量的每個維度值。這大大減少了儲存資料所需的記憶體量。</p>
<p>Milvus 預設採用 8 位元變體。若記憶體極度緊缺，您亦可透過索引建構參數 `<code translate="no">sq_type</code> `，切換至更輕量化的 `<code translate="no">SQ6</code> ` 或 `<code translate="no">SQ4</code> ` 變體，但會犧牲部分精確度。詳情請參閱《<a href="/docs/zh-hant/ivf-sq8.md#Index-building-params">索引建構參數》</a>。</p>
<p>以下是 SQ8 的運作方式：</p>
<ol>
<li><p><strong>範圍識別：</strong>首先，識別向量內的最小值與最大值。此範圍定義了量化的邊界。</p></li>
<li><p><strong>歸一化：</strong>使用以下公式將向量值歸一化至 0 到 1 之間的範圍：</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>這可確保所有值均按比例映射至標準化範圍內，為後續壓縮做好準備。</p></li>
<li><p><strong>8 位元壓縮：</strong>將歸一化後的值乘以 255（8 位元整數的最大值），並將結果四捨五入至最接近的整數。此操作可有效將每個值壓縮為 8 位元表示形式。</p></li>
</ol>
<p>假設您有一個維度值為 1.2，其最小值為 -1.7，最大值為 2.3。下圖展示了如何應用 SQ8 將 float32 值轉換為 int8 整數。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_SQ8 索引結合了 IVF 與 SQ8，以高效執行相似度搜尋：</p>
<ol>
<li><p><strong>IVF 縮小搜尋範圍</strong>：資料集被劃分為簇，當發出查詢時，IVF 會先將查詢與簇的質心進行比對，並選取最相關的簇。</p></li>
<li><p><strong>SQ8 可加速距離計算</strong>：在選定的聚類內，SQ8 將向量壓縮為 8 位元整數，從而減少記憶體使用量並加速距離計算。</p></li>
</ol>
<p>透過使用 IVF 聚焦搜尋範圍，並運用 SQ8 加速運算，IVF_SQ8 既能實現快速的搜尋速度，又能提升記憶體效率。</p>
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
    </button></h2><p>要在 Milvus 的向量場上建立<code translate="no">IVF_SQ8</code> 索引，請使用<code translate="no">add_index()</code> 方法，並指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 以及索引的其他參數。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>在此設定中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要建立的索引類型。在此範例中，將值設定為 `<code translate="no">IVF_SQ8</code>`。</p></li>
<li><p><code translate="no">metric_type</code>: 用於計算向量之間距離的方法。支援的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 以及<code translate="no">IP</code> 。詳細資訊請參閱「<a href="/docs/zh-hant/metric.md">度量類型</a>」。</p></li>
<li><p><code translate="no">params</code>: 建立索引時的其他設定選項。</p>
<ul>
<li><code translate="no">nlist</code>: 在建立索引時，使用 k-means 演算法要建立的聚類數。</li>
</ul>
<p>如需進一步了解<code translate="no">IVF_SQ8</code> 索引可用的建立參數，請參閱「<a href="/docs/zh-hant/ivf-sq8.md#Index-building-params">索引建立參數</a>」。</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: 用於搜尋候選項的叢集數量。</li>
</ul>
<p>如需瞭解<code translate="no">IVF_SQ8</code> 索引可用的更多搜尋參數，請參閱「<a href="/docs/zh-hant/ivf-sq8.md#Index-specific-search-params">索引專用搜尋參數</a>」。</p></li>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh-hant/ivf-sq8.md#Build-index">建立索引</a>時可配置的參數。</p>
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
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[1, 65536]</p>
<p><strong>預設值</strong>：<code translate="no">128</code></p></td>
     <td><p>較大的<code translate="no">nlist</code> 值可透過建立更精細的聚類來提升召回率，但會增加索引建置時間。請根據資料集大小及可用資源進行優化。
在大多數情況下，我們建議您將值設定在此範圍內：[32, 4096]。</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>用於壓縮向量的標量量化變體。<code translate="no">SQ8</code> 將每個維度值儲存為 8 位元整數；<code translate="no">SQ6</code> 與<code translate="no">SQ4</code> 則分別儲存 6 位元與 4 位元編碼，以犧牲精確度為代價來減少記憶體佔用。</p></td>
     <td><p><strong>類型</strong>：字串
<strong>範圍</strong>：[<code translate="no">SQ4</code>,<code translate="no">SQ6</code>,<code translate="no">SQ8</code>]</p>
<p><strong>預設值</strong>：<code translate="no">SQ8</code></p></td>
     <td><p>預設的<code translate="no">SQ8</code> 在記憶體使用量與精確度之間取得平衡。
 僅在記憶體壓力極大且可接受些微精確度損失時，才選擇<code translate="no">SQ6</code> 或<code translate="no">SQ4</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>一個布林標誌，用於控制搜尋過程中是否套用精細化步驟。精細化涉及透過計算查詢向量與候選項之間的精確距離，來重新排序初始結果。</p></td>
     <td><p><strong>類型</strong>：布林值
<strong>範圍</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]</p>
<p><strong>預設值</strong>：<code translate="no">false</code></p></td>
     <td><p>若需高精準度且能容忍搜尋速度稍慢，請設定為<code translate="no">true</code> 。若優先考量速度且可接受精準度略微妥協，請使用<code translate="no">false</code> 。</p>
<p>當<code translate="no">refine</code> 設定為<code translate="no">true</code> 時，必須同時設定<code translate="no">refine_type</code> ；否則將不會執行精細化處理。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>決定在精細化過程中所使用資料的精確度。此精確度必須高於壓縮向量的精確度（由<code translate="no">sq_type</code> 參數設定）。當<code translate="no">refine</code> 設定為<code translate="no">true</code> 時，此參數為必填。</p></td>
     <td><p><strong>類型</strong>：字串
<strong>範圍</strong>：[<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p>
<p><strong>預設值</strong>：無</p></td>
     <td><p>若需最高精度（但會消耗較多記憶體），請使用<code translate="no">FP32</code> 或<code translate="no">FLAT</code> ；若需更佳的壓縮效果，請使用<code translate="no">SQ6</code>/<code translate="no">SQ8</code> 。<code translate="no">BF16</code> 和<code translate="no">FP16</code> 則提供一種平衡的替代方案。</p></td>
   </tr>
</table>
<p>預設情況下，IVF_SQ8 會使用<strong>SuperKMeans</strong>（一種優化的 k-means 實作，<code translate="no">use_super_kmeans</code> 預設為<code translate="no">true</code> ）來訓練 k-means 聚類，藉此建立<code translate="no">nlist</code> 區隔。當向量維度低於 32 時，索引建置會自動回退至標準 k-means 聚類。 若要停用 SuperKMeans，請在建立索引的<code translate="no">params</code> 中，將<code translate="no">use_super_kmeans</code> 設定為<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh-hant/ivf-sq8.md#Search-on-index">針對該索引進行搜尋</a>時可配置的參數。</p>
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
     <td><p>用於搜尋候選簇的簇數。</p></td>
     <td><p><strong>類型</strong>：整數
<strong>範圍</strong>：[1,<em>nlist</em>]</p>
<p><strong>預設值</strong>：<code translate="no">8</code></p></td>
     <td><p>較高的數值可讓系統搜尋更多叢集，透過擴大搜尋範圍來提升召回率，但會以增加查詢延遲為代價。
請將 `<code translate="no">nprobe</code> ` 設定為與 `<code translate="no">nlist</code> ` 成比例的數值，以平衡速度與準確度。</p>
<p>在大多數情況下，建議您將此參數設定在 [1, nlist] 範圍內。</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>此為放大係數，用於控制在精細化（重新排序）階段中，相對於請求的前 K 個結果，會額外檢視多少候選結果。僅當索引建置時將 `<code translate="no">refine</code> ` 設定為 `<code translate="no">true</code>` 時才適用。</p></td>
     <td><p><strong>類型</strong>：浮點數
<strong>範圍</strong>：[1,<em>float_max</em>)</p>
<p><strong>預設值</strong>：<code translate="no">1</code></p></td>
     <td><p>較高的 `<code translate="no">refine_k</code> ` 值可提升召回率與準確度，但也會增加搜尋時間及資源消耗。值為 1 表示精細化過程僅考慮最初的前 K 個結果。</p></td>
   </tr>
</table>
