---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  SPARSE_INVERTED_INDEX 索引是一種由 Milvus
  用於高效儲存和搜尋稀疏向量的索引類型。此索引類型運用反向索引的原理，為稀疏資料建立一種高效能的搜尋結構。
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p><code translate="no">SPARSE_INVERTED_INDEX</code> 索引是 Milvus 用於高效儲存和搜尋稀疏向量的索引類型。它會根據稀疏向量中的非零維度建構一個反向結構。您可以使用此索引進行 BM25 全文檢索，以及基於內積的稀疏嵌入檢索。</p>
<p>有關稀疏向量場、度量類型及全文檢索的更多資訊，請參閱《<a href="/docs/zh-hant/sparse_vector.md">稀疏向量</a>》、《<a href="/docs/zh-hant/metric.md">度量類型</a>》及《<a href="/docs/zh-hant/full-text-search.md">全文檢索</a>》。</p>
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
    </button></h2><p>若要在 Milvus 中針對稀疏向量欄位建立<code translate="no">SPARSE_INVERTED_INDEX</code> 索引，請使用<code translate="no">add_index()</code> 方法，並指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 以及 index 參數。</p>
<p>若要進行 BM25 全文檢索，請針對由 BM25 函式所產生的稀疏向量場建立索引。將 `<code translate="no">metric_type</code> ` 設定為 `<code translate="no">BM25</code>`。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>對於稀疏嵌入搜尋，請在儲存外部產生之稀疏向量的稀疏向量場上建立索引。將 `<code translate="no">metric_type</code> ` 設定為 `<code translate="no">IP</code>`。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>在上述設定中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要建立的索引類型。請將此值設定為<code translate="no">SPARSE_INVERTED_INDEX</code> 。</p></li>
<li><p><code translate="no">metric_type</code>: 用於計算稀疏向量之間相似度的度量標準。有效值：</p>
<ul>
<li><p><code translate="no">BM25</code>: 針對全文檢索使用 BM25 相關性評分。</p></li>
<li><p><code translate="no">IP</code> (內積)：使用點積來衡量稀疏向量的相似度。</p></li>
</ul>
<p>詳細資訊請參閱《<a href="/docs/zh-hant/metric.md">度量類型</a>》與《<a href="/docs/zh-hant/full-text-search.md">全文檢索</a>》。</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: 用於建立和查詢索引的演算法。有效值：</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: 逐份文件 MaxScore 查詢處理。此為<code translate="no">BM25</code> 的預設設定。有關背景資訊，請參閱《<a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">查詢評估：策略與最佳化》</a>。</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>：逐份文件 WAND 查詢處理。此演算法適用於較小的 topK 值或較短的查詢。有關背景資訊，請參閱《<a href="https://dl.acm.org/doi/10.1145/956863.956944">使用兩級檢索流程進行高效查詢評估</a>》。</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: 基本「逐詞」查詢處理。請將此選項用作基準，或當您需要評分機制能動態適應整體資料集統計資料（例如平均文件長度）時使用。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: 採用區塊層級最高分元資料的 MaxScore 查詢處理。有關背景資訊，請參閱《<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">使用區塊最高分索引加速 Top-k 文件檢索</a>》。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: 採用區塊級最高分數元資料的 WAND 查詢處理。相關背景請參閱《<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">使用區塊最大索引加速 Top-k 文件檢索</a>》。</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: 基於固定文件 ID 視窗的稀疏倒排索引，並採用 SIMD 加速進行搜尋。此為 `<code translate="no">IP</code>` 的預設設定。詳情請參閱<a href="https://arxiv.org/abs/2509.08395">SINDI 論文</a>。</p></li>
</ul>
<p>若未指定<code translate="no">inverted_index_algo</code> ，Milvus 將根據<code translate="no">metric_type</code> 選取預設演算法：<code translate="no">BM25</code> 採用<code translate="no">DAAT_MAXSCORE</code> ，而<code translate="no">IP</code> 則採用<code translate="no">SINDI</code> 。</p>
<p>若要進一步了解<code translate="no">SPARSE_INVERTED_INDEX</code> 索引可用的建置參數，請參閱「<a href="/docs/zh-hant/sparse-inverted-index.md#Index-building-params">索引建置參數</a>」。</p></li>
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
<p>對於 BM25 全文搜尋，請使用原始文字作為查詢。Milvus 會透過 BM25 函式將查詢文字轉換為稀疏向量。</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>對於稀疏嵌入搜尋，請使用稀疏向量字典作為查詢向量。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>預設情況下，Milvus 會使用為該索引所配置的搜尋演算法。</p>
<p>如需瞭解<code translate="no">SPARSE_INVERTED_INDEX</code> 索引可用的更多搜尋參數，請參閱「<a href="/docs/zh-hant/sparse-inverted-index.md#Index-specific-search-params">索引專用搜尋參數</a>」。</p>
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
<h3 id="Index-building-params" class="common-anchor-header">索引建立參數<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh-hant/sparse-inverted-index.md#Build-index">建立索引</a>時可配置的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>用於建立和查詢索引的演算法。它決定索引如何處理查詢。</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>,<code translate="no">"DAAT_WAND"</code>,<code translate="no">"TAAT_NAIVE"</code>,<code translate="no">"BLOCK_MAX_MAXSCORE"</code>,<code translate="no">"BLOCK_MAX_WAND"</code>,<code translate="no">"SINDI"</code></p><p>預設值：對於<code translate="no">BM25</code> 為<code translate="no">"DAAT_MAXSCORE"</code> ；對於<code translate="no">IP</code> 為<code translate="no">"SINDI"</code> 。</p></td>
     <td><p>對於具有高 k 值或包含大量查詢詞彙的 BM25 全文搜尋工作負載，請使用<code translate="no">"DAAT_MAXSCORE"</code> 。</p><p>對於 k 值較小或查詢詞彙較少的 BM25 工作負載，請使用<code translate="no">"DAAT_WAND"</code> 。</p><p>請將<code translate="no">"TAAT_NAIVE"</code> 作為基準，或在需要讓評分動態適應全集統計資料（例如平均文件長度）時使用。</p><p>若要使用區塊層級的最高分數元資料進行查詢修剪，請使用<code translate="no">"BLOCK_MAX_MAXSCORE"</code> 或<code translate="no">"BLOCK_MAX_WAND"</code> 。</p><p>若要搭配<code translate="no">IP</code> 進行稀疏嵌入搜尋，請使用<code translate="no">"SINDI"</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>控制索引中分項清單值的儲存精度。較低精度的資料型別可減少記憶體使用量並加快搜尋速度，但可能會以召回率為代價。所選的資料型別會儲存於索引中，並在載入時自動還原。</p></td>
     <td><p>針對<code translate="no">IP</code> ：<code translate="no">fp16</code> （預設值）、<code translate="no">fp32</code> ，<code translate="no">e5m7</code></p><p>針對 `<code translate="no">BM25</code>`：<code translate="no">u16</code> （預設）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code> 、<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> ，<code translate="no">auto</code></p><p><code translate="no">u4_lut</code> 是<code translate="no">u4_lut_u12</code> 的別名。詳情請參閱 [量化說明](#Quantization-quant_type)。</p></td>
     <td><p>除非您需要調整記憶體與精確度的權衡，否則請使用預設值。</p><p>對於<code translate="no">IP</code> ，請使用<code translate="no">fp32</code> 來恢復全精度評分，或使用<code translate="no">e5m7</code> 以獲得最小的資源佔用（需搭配 SINDI 且<code translate="no">sindi_window_size</code> 設為 4096，索引引擎版本 11 或更新，且不使用區塊編解碼器）。</p><p>針對<code translate="no">BM25</code> ，<code translate="no">u8</code> 需要封裝的 SINDI 索引（索引引擎版本 11 或更高）；<code translate="no">auto</code> 會根據<code translate="no">bm25_u8_max_overflow_ratio</code> 為封裝的 SINDI 索引選擇<code translate="no">u8</code> 或<code translate="no">u16</code> ，並為其他索引選擇<code translate="no">u16</code> 。</p><p>U4 LUT 類型需要一個未經細化且未使用區塊編解碼器的封裝 SINDI BM25 索引（<code translate="no">u4_lut_u12</code> 將<code translate="no">sindi_window_size</code> 限制為 4096；<code translate="no">u4_lut_u16</code> 則允許最多 65535）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>用於壓縮非 SINDI 演算法之發佈清單的編解碼器。SINDI 索引則採用其專屬的基於視窗的編碼，且<code translate="no">quant_type</code> 中的<code translate="no">e5m7</code> 及 U4 LUT 明確要求此參數必須保持未設定狀態。</p></td>
     <td><p><code translate="no">block_streamvbyte</code>,<code translate="no">block_maskedvbyte</code>,<code translate="no">block_adaptive</code></p><p>預設值：在索引引擎版本 11 或更新版本中為<code translate="no">block_adaptive</code> ；在較舊的引擎中為<code translate="no">block_streamvbyte</code> 。</p></td>
     <td><p>除非您需要特定的編解碼器，否則請保持未設定。<code translate="no">block_adaptive</code> 通常能提供最佳的壓縮與速度平衡。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>由 block-max 演算法<code translate="no">BLOCK_MAX_MAXSCORE</code> 和<code translate="no">BLOCK_MAX_WAND</code> 所使用的區塊大小。僅在<code translate="no">inverted_index_algo</code> 設定為這兩個值之一時才生效。</p></td>
     <td><p>範圍：[1, 2147483647]</p><p>預設值：128</p></td>
     <td><p>較小的區塊可實現更細粒度的查詢修剪，但代價是索引會變大。除非根據您的工作負載進行基準測試後有其他建議，否則請維持預設值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>SINDI 演算法所使用的 document-id 視窗大小。僅在<code translate="no">inverted_index_algo</code> 設定為<code translate="no">SINDI</code> 時適用。</p></td>
     <td><p>範圍：[1024, 65535]</p><p>預設值：4096</p></td>
     <td><p>較小的視窗可提升修剪的細緻度與搜尋速度，但會增加索引大小；較大的視窗則會產生相反的效果。除非基準測試結果顯示需要調整，否則請保留預設值。<code translate="no">e5m7</code> 要求此值必須為 4096。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>建立一個支援完整查詢精細化的 SINDI IP 索引，這使得在搜尋時能透過 `<code translate="no">refine_k</code> ` 和 `<code translate="no">refine_query_mass_percentage</code>` 對粗略候選項進行精確的重新排序。僅適用於採用 `<code translate="no">fp16</code> ` 或 `<code translate="no">e5m7</code> ` 量化方式的<code translate="no">IP</code> 欄位上的 SINDI 索引。需要索引引擎版本 11 或更高版本。自 Milvus 3.0.5 起提供。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>預設值：<code translate="no">false</code></p></td>
     <td><p>當 IP 稀疏搜尋需要更高召回率，且您能負擔額外的建置時間與記憶體時，請將此參數設為<code translate="no">true</code> 。針對精細化索引的搜尋無法設定<code translate="no">drop_ratio_search</code> ；請調整<code translate="no">refine_k</code> 和<code translate="no">refine_query_mass_percentage</code> 來控制精細化程度。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>重新排列密封 SINDI 索引內的文件，以提升資料局部性與查詢修剪效率。搜尋結果將保留原始的列 ID。僅適用於密封的 SINDI 索引（當資料仍在增長時，此設定將被忽略）。需使用索引引擎版本 11 或更高版本。自 Milvus 3.0.7 起提供此功能。</p></td>
     <td><p><code translate="no">none</code> (預設)，<code translate="no">bp_kmeans</code> （採用 BP 和 k-means 演算法的遞迴二分法）</p></td>
     <td><p>針對規模龐大且多為靜態的資料集，且 SINDI 搜尋速度至關重要時，請使用<code translate="no">bp_kmeans</code> 。此設定會增加建置時間。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>實驗性功能。</b>為密封的 SINDI 索引啟用視窗局部分數範圍；這些範圍會在載入時，根據當前使用的評分器重新推導。 適用於採用<code translate="no">IP</code> （<code translate="no">fp16</code> ）或<code translate="no">BM25</code> （<code translate="no">u8</code> 、<code translate="no">u16</code> 、<code translate="no">auto</code> ）量化方式的封閉式 SINDI 索引。需使用索引引擎版本 10 或更高版本。自 Milvus 3.0.8 起提供此功能。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>預設值：<code translate="no">false</code></p></td>
     <td><p>保留「<code translate="no">false</code> 」。此選項屬實驗性質：僅當基準測試或技術支援指引顯示對您的工作負載有幫助時，才應啟用。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>當 BM25<code translate="no">quant_type</code> 設定為<code translate="no">auto</code> 時，此參數代表溢出條目的最大比例；若超過此比例，索引將選擇<code translate="no">u16</code> 而非<code translate="no">u8</code> 。僅適用於<code translate="no">quant_type</code> 設定為<code translate="no">auto</code> 的 BM25 索引。自 Milvus 3.0.3 起提供。</p></td>
     <td><p>範圍：[0, 1]</p><p>預設值：0.0001 (0.01%)</p></td>
     <td><p>提高此值可更頻繁地採用「<code translate="no">u16</code> 」（評分更安全，但需更多記憶體）；降低此值則會優先採用「<code translate="no">u8</code> 」。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>控制 BM25 評分中的詞頻飽和度。此參數僅在<code translate="no">metric_type</code> 設定為<code translate="no">BM25</code> 時生效。</p></td>
     <td><p>建議範圍：[1.2, 2.0]</p><p>預設值：1.2</p></td>
     <td><p>提高此值可讓詞頻在文件排序中佔有更大權重。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>控制 BM25 評分中文件長度正規化的強度。此參數僅在<code translate="no">metric_type</code> 設定為<code translate="no">BM25</code> 時適用。</p></td>
     <td><p>範圍：[0, 1]</p><p>預設值：0.75</p></td>
     <td><p>使用較高的數值可進行更強的長度正規化；使用較低的數值則可降低文件長度對排名的影響。</p></td>
   </tr>
</table>
<p><strong>已廢棄的參數</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>：已廢棄。Milvus 為維持向後相容性而接受此參數，但它已不再對稀疏索引的建構方式產生任何影響。請使用<code translate="no">drop_ratio_search</code> 來降低查詢時的雜訊。</p></li>
<li><p><code translate="no">refine_factor</code>：為維持相容性而保留的舊版整數乘數。當前的稀疏搜尋不再使用此參數；SINDI 精細化由<code translate="no">refine_k</code> 控制。</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">量化 (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 會以可配置的精確度儲存稀疏索引的貼文清單值。較低精確度的資料型別可減少記憶體使用量並提升搜尋速度，但可能會以召回率為代價：</p>
<ul>
<li><p><strong>IP 欄位</strong>：<code translate="no">fp16</code> （預設）、<code translate="no">fp32</code> 及<code translate="no">e5m7</code> 。若需全精度的內積評分，請使用<code translate="no">fp32</code> ；若記憶體是主要考量，則請使用<code translate="no">e5m7</code> 。<code translate="no">e5m7</code> 需搭配 SINDI 演算法（<code translate="no">sindi_window_size</code> 4096）、索引引擎版本 11 或更新，且不得使用區塊編解碼器。</p></li>
<li><p><strong>BM25 欄位</strong>：<code translate="no">u16</code> （預設）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> 以及<code translate="no">auto</code> 。<code translate="no">u8</code> 和 U4 LUT 類型需要基於索引引擎版本 11 或更高版本的封裝 SINDI 索引；<code translate="no">auto</code> 對於封裝 SINDI 索引（基於<code translate="no">bm25_u8_max_overflow_ratio</code> ）會解析為<code translate="no">u8</code> 或<code translate="no">u16</code> ，對於其他索引則會解析為<code translate="no">u16</code> 。</p></li>
</ul>
<p>具體的量化類型會儲存於索引中，並在載入索引時自動還原，因此您無需在載入時重複此步驟。</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">分組清單壓縮（<code translate="no">inverted_index_codec</code> ）<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>對於非 SINDI 演算法，分組清單會使用區塊編碼器進行壓縮：<code translate="no">block_streamvbyte</code> 、<code translate="no">block_maskedvbyte</code> 或<code translate="no">block_adaptive</code> 。在索引引擎版本 11 或更新版本中，預設值為<code translate="no">block_adaptive</code> ；較舊的引擎預設值為<code translate="no">block_streamvbyte</code> 。SINDI 索引使用其專屬的基於視窗的編碼，而<code translate="no">e5m7</code> 和 U4 LUT 量化類型明確要求此參數保持未設定。 在大多數情況下，您無需設定此參數。</p>
<h3 id="SINDI-tuning" class="common-anchor-header">SINDI 調校<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> （<code translate="no">IP</code> 的預設演算法）會將文件 ID 分組至固定大小的視窗中，這能實現 SIMD 加速的評分與視窗層級的修剪。您最可能需要調整的參數包括：</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: 控制修剪粒度（較小的視窗）與索引大小（較大的視窗）之間的權衡。預設值 4096 適用於大多數工作負載。</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>：重新排序封裝式 SINDI 索引內的文件，以提升局部性並優化修剪效果。請在大型且多為靜態的資料集上使用<code translate="no">bp_kmeans</code> 。</p></li>
<li><p><code translate="no">refine</code>：啟用 SINDI IP 索引的完整查詢精細化。建置時請將 `<code translate="no">refine</code> ` 設定為 `<code translate="no">true</code> `，並在搜尋時調整 `<code translate="no">refine_k</code> ` 和 `<code translate="no">refine_query_mass_percentage</code> ` 以提升召回率。</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> 以及<code translate="no">sindi_bm25_filter_threshold</code> ：對 SINDI 預分頁篩選中「視窗本位」通過比例設定搜尋時上限。除非基準測試顯示需調整，否則請保留預設值。</p></li>
</ul>
<p><code translate="no">sindi_h2</code> 這是一項針對封閉式 SINDI 索引的實驗性建置時選項，預設為停用。</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">索引專用的搜尋參數<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了<a href="/docs/zh-hant/sparse-inverted-index.md#Search-on-index">在該索引上進行搜尋</a>時，可於<code translate="no">search_params.params</code> 中設定的參數。</p>
<table>
   <tr>
     <th><p>參數</p></th>
     <th><p>說明</p></th>
     <th><p>值範圍</p></th>
     <th><p>調校建議</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>搜尋時應忽略的最小值比例，有助於降低雜訊。</p></td>
     <td><p>範圍：[0.0, 1.0) （例如，0.2 會忽略最小值中的 20%）</p></td>
     <td><p>請根據查詢向量的稀疏程度和雜訊水準來調整此參數。</p><p>此參數控制搜尋過程中捨棄低幅度值的比例。增加此數值（例如設為<code translate="no">0.2</code> ）可降低雜訊，並將搜尋重點放在更重要的成分上，這可能提升精確度與效率。然而，捨棄更多值也可能因排除潛在相關訊號而降低召回率。請根據您的工作負載，選擇能平衡召回率與精確度的數值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>覆寫搜尋時所使用的查詢處理演算法。預設情況下，搜尋會繼承建立索引時所使用的演算法。</p></td>
     <td><p><code translate="no">INHERIT</code> (預設)、<code translate="no">DAAT_MAXSCORE</code> 、<code translate="no">DAAT_WAND</code> 、<code translate="no">TAAT_NAIVE</code> 、<code translate="no">BLOCK_MAX_MAXSCORE</code> 、<code translate="no">BLOCK_MAX_WAND</code> 、<code translate="no">SINDI</code></p></td>
     <td><p>在大多數情況下請勿設定。SINDI 索引僅支援<code translate="no">SINDI</code> 或<code translate="no">INHERIT</code> ；其他索引在搜尋時無法使用<code translate="no">SINDI</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>調整索引中快取的各維度最高分數，藉此控制查詢處理演算法修剪候選項的積極程度。</p></td>
     <td><p>範圍：[0.5, 1.3]</p><p>預設值：1.05</p></td>
     <td><p>大於 1.0 的數值會較不激進地進行修剪（更安全的召回率，較低的速度）；小於 1.0 的數值則會更激進地進行修剪。除非基準測試顯示有其他建議，否則請保留預設值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>使用批量視窗 MaxScore 評分路徑時，非零查詢條目的最低有效數量 (NNZ)。自 Milvus 3.0.3 起提供。</p></td>
     <td><p>範圍：[0, 2147483647]</p><p>預設值：20</p></td>
     <td><p>請保留預設值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>SINDI IP 發佈預過濾的視窗局部通過比例上限。將此參數設定為 `<code translate="no">0</code> ` 將停用預過濾。僅在索引使用 SINDI 且啟用 `<code translate="no">IP</code>` 時生效。自 Milvus  3.0.5 起提供。</p></td>
     <td><p>範圍：[0, 1]</p><p>預設值：1/512 (≈ 0.002)</p></td>
     <td><p>請保留預設值。較低的數值會使預篩選更為激進，以速度為代價換取更高召回率。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>SINDI BM25 發佈式預篩選的最大視窗局部通過率。將此參數設定為<code translate="no">0</code> 將停用預篩選。僅適用於索引使用 SINDI 且搭配<code translate="no">BM25</code> 的情況。自 Milvus 3.0.5 起提供。</p></td>
     <td><p>範圍：[0, 1]</p><p>預設值：1/64 (≈ 0.0156)</p></td>
     <td><p>請保留預設值。較低的數值會使預篩選更為激進，以速度為代價換取更高召回率。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>SINDI 精細化所用粗略候選集的倍數：候選集大小為<code translate="no">ceil(k × refine_k)</code> 。僅對將<code translate="no">refine</code> 設定為<code translate="no">true</code> 所建立的索引生效；在此類索引上進行搜尋時無法設定<code translate="no">drop_ratio_search</code> 。僅支援 top-k 搜尋（範圍搜尋和迭代器需使用預設值）。自 Milvus 3.0.5 起提供。</p></td>
     <td><p>範圍：[1.0, +∞)</p><p>預設值：1.0</p></td>
     <td><p>將數值調高（例如 2.0–5.0）可提升精細化索引的召回率，但會增加搜尋延遲。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>在 SINDI 精細化過程的粗略階段中，保留的查詢權重比例，適用於已建立索引的維度。僅對將 `<code translate="no">refine</code> ` 設定為 `<code translate="no">true</code>` 所建立的索引生效。僅支援 top-k 搜尋（範圍搜尋和迭代器需使用預設值）。自 Milvus 3.0.5 起提供。</p></td>
     <td><p>範圍：(0, 1]</p><p>預設值：1.0</p></td>
     <td><p>若要降低非常長查詢的粗略階段運算成本，請將此值設為低於 1.0；除非召回率損失在可接受範圍內，否則請維持 1.0。</p></td>
   </tr>
</table>
