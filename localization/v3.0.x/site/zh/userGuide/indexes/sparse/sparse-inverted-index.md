---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  SPARSE_INVERTED_INDEX 索引是一种由 Milvus
  用于高效存储和搜索稀疏向量的索引类型。该索引类型利用了反向索引原理，为稀疏数据构建了一种高效的搜索结构。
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
    </button></h1><p><code translate="no">SPARSE_INVERTED_INDEX</code> 索引是Milvus用于高效存储和搜索稀疏向量的一种索引类型。它根据稀疏向量中的非零维度构建倒排结构。您可以使用此索引进行BM25全文搜索，以及基于内积的稀疏嵌入搜索。</p>
<p>有关稀疏向量字段、度量类型和全文搜索的更多信息，请参阅《<a href="/docs/zh/sparse_vector.md">稀疏向量</a>、<a href="/docs/zh/metric.md">度量类型</a>和<a href="/docs/zh/full-text-search.md">全文搜索</a>》。</p>
<h2 id="Build-index" class="common-anchor-header">构建索引<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>要在 Milvus 中针对稀疏向量字段构建<code translate="no">SPARSE_INVERTED_INDEX</code> 索引，请使用<code translate="no">add_index()</code> 方法，并指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 和index参数。</p>
<p>对于 BM25 全文搜索，需在由 BM25 函数生成的稀疏向量字段上构建索引。将 `<code translate="no">metric_type</code> ` 设置为 `<code translate="no">BM25</code>`。</p>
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
<p>对于稀疏嵌入搜索，需在存储外部生成的稀疏向量的稀疏向量场上构建索引。将 `<code translate="no">metric_type</code> ` 设置为 `<code translate="no">IP</code>`。</p>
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
<p>在上述配置中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要构建的索引类型。将此值设置为<code translate="no">SPARSE_INVERTED_INDEX</code> 。</p></li>
<li><p><code translate="no">metric_type</code>: 用于计算稀疏向量之间相似度的度量。有效值：</p>
<ul>
<li><p><code translate="no">BM25</code>: 针对全文检索使用 BM25 相关性评分。</p></li>
<li><p><code translate="no">IP</code> （内积）：使用点积衡量稀疏向量的相似度。</p></li>
</ul>
<p>详情请参阅<a href="/docs/zh/metric.md">“度量类型</a>”和<a href="/docs/zh/full-text-search.md">“全文搜索</a>”。</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: 用于构建和查询索引的算法。有效值：</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>：逐文档MaxScore查询处理。这是<code translate="no">BM25</code> 的默认设置。有关背景信息，请参阅《<a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">查询评估：策略与优化</a>》。</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>：逐文档（Document-at-a-Time）WAND查询处理。该算法适用于较小的topK值或较短的查询。有关背景信息，请参阅《<a href="https://dl.acm.org/doi/10.1145/956863.956944">使用两级检索过程进行高效查询评估</a>》。</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: 基本“逐词”查询处理。将此选项用作基准，或在需要评分动态适应全局 Collection 统计信息（如平均文档长度）时使用。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: 采用块级最高得分元数据的 MaxScore 查询处理。有关背景信息，请参阅《<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">使用块级最高得分索引实现更快的 Top-k 文档检索</a>》。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: 采用块级最大得分元数据的 WAND 查询处理。有关背景信息，请参阅《<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">使用块最大索引实现更快的 Top-k 文档检索</a>》。</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: 基于固定文档 ID 窗口的稀疏倒排索引，搜索过程采用 SIMD 加速。这是 `<code translate="no">IP</code>` 的默认设置。详情请参阅<a href="https://arxiv.org/abs/2509.08395">SINDI 论文</a>。</p></li>
</ul>
<p>如果您未指定<code translate="no">inverted_index_algo</code> ，Milvus将根据<code translate="no">metric_type</code> 选择默认算法：对于<code translate="no">BM25</code> ，使用<code translate="no">DAAT_MAXSCORE</code> ；对于<code translate="no">IP</code> ，使用<code translate="no">SINDI</code> 。</p>
<p>要了解有关<code translate="no">SPARSE_INVERTED_INDEX</code> 索引的更多构建参数，请参阅“<a href="/docs/zh/sparse-inverted-index.md#Index-building-params">索引构建参数</a>”。</p></li>
</ul>
<p>配置好索引参数后，您可以直接使用<code translate="no">create_index()</code> 方法创建索引，或在<code translate="no">create_collection</code> 方法中传入索引参数。详情请参阅《<a href="/docs/zh/create-collection.md">创建 Collection</a>》。</p>
<h2 id="Search-on-index" class="common-anchor-header">在索引上进行搜索<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>索引构建完成且实体插入后，即可在索引上执行相似度搜索。</p>
<p>对于 BM25 全文搜索，请使用原始文本作为查询。Milvus 会通过 BM25 函数将查询文本转换为稀疏向量。</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>对于稀疏嵌入搜索，请使用稀疏向量字典作为查询向量。</p>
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
<p>默认情况下，Milvus 使用为该索引配置的搜索算法。</p>
<p>要了解<code translate="no">SPARSE_INVERTED_INDEX</code> 索引可用的更多搜索参数，请参阅“<a href="/docs/zh/sparse-inverted-index.md#Index-specific-search-params">索引特定的搜索参数”</a>。</p>
<h2 id="Index-params" class="common-anchor-header">索引参数<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>本节概述了用于构建索引以及在索引上执行搜索的参数。</p>
<h3 id="Index-building-params" class="common-anchor-header">索引构建参数<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh/sparse-inverted-index.md#Build-index">构建索引</a>时可配置的参数。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>用于构建和查询索引的算法。它决定了索引如何处理查询。</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>,<code translate="no">"DAAT_WAND"</code>,<code translate="no">"TAAT_NAIVE"</code>,<code translate="no">"BLOCK_MAX_MAXSCORE"</code>,<code translate="no">"BLOCK_MAX_WAND"</code>,<code translate="no">"SINDI"</code></p><p>默认值：对于<code translate="no">BM25</code> ，为<code translate="no">"DAAT_MAXSCORE"</code> ；对于<code translate="no">IP</code> ，为<code translate="no">"SINDI"</code> 。</p></td>
     <td><p>对于具有较高 k 值的 BM25 全文搜索工作负载或包含大量术语的查询，请使用<code translate="no">"DAAT_MAXSCORE"</code> 。</p><p>对于 k 值较小或查询词较少的 BM25 工作负载，请使用<code translate="no">"DAAT_WAND"</code> 。</p><p>将<code translate="no">"TAAT_NAIVE"</code> 用作基准，或在需要评分动态适应全局 Collection 统计信息（如平均文档长度）时使用。</p><p>使用<code translate="no">"BLOCK_MAX_MAXSCORE"</code> 或<code translate="no">"BLOCK_MAX_WAND"</code> ，以利用块级最高得分元数据进行查询剪枝。</p><p>在与<code translate="no">IP</code> 配合使用时，使用<code translate="no">"SINDI"</code> 进行稀疏嵌入搜索。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>控制索引中帖子列表值的存储精度。精度较低的类型可减少内存占用并加快搜索速度，但可能会以召回率为代价。所选类型将保存在索引中，并在加载时自动恢复。</p></td>
     <td><p>对于 `<code translate="no">IP</code>`：<code translate="no">fp16</code> （默认），<code translate="no">fp32</code> ，<code translate="no">e5m7</code></p><p>对于<code translate="no">BM25</code> ：<code translate="no">u16</code> （默认）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code> 、<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> ，<code translate="no">auto</code></p><p><code translate="no">u4_lut</code> 是<code translate="no">u4_lut_u12</code> 的别名。详情请参阅 [量化说明](#Quantization-quant_type)。</p></td>
     <td><p>除非需要调整内存与精度的权衡，否则请使用默认设置。</p><p>对于<code translate="no">IP</code> ，请使用<code translate="no">fp32</code> 恢复全精度评分，或使用<code translate="no">e5m7</code> 以获得最小的内存占用（需要使用<code translate="no">sindi_window_size</code> 4096 的 SINDI、索引引擎版本 11 或更高版本，且不使用块编码器）。</p><p>对于<code translate="no">BM25</code> ，<code translate="no">u8</code> 需要密封的 SINDI 索引（索引引擎版本 11 或更高）；<code translate="no">auto</code> 会根据<code translate="no">bm25_u8_max_overflow_ratio</code> 为密封的 SINDI 索引选择<code translate="no">u8</code> 或<code translate="no">u16</code> ，而对于其他索引则选择<code translate="no">u16</code> 。</p><p>U4 LUT 类型需要一个未进行细化且未使用块编解码器的密封 SINDI BM25 索引（<code translate="no">u4_lut_u12</code> 将<code translate="no">sindi_window_size</code> 限制为 4096；<code translate="no">u4_lut_u16</code> 允许最大值为 65535）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>用于压缩非SINDI算法中发布列表的编解码器。SINDI索引则使用其专有的基于窗口的编码，且<code translate="no">quant_type</code> 中的<code translate="no">e5m7</code> 和U4 LUT值明确要求此参数保持未设置状态。</p></td>
     <td><p><code translate="no">block_streamvbyte</code>,<code translate="no">block_maskedvbyte</code>,<code translate="no">block_adaptive</code></p><p>默认值：在索引引擎版本 11 或更高版本中为<code translate="no">block_adaptive</code> ；在较旧的引擎中为<code translate="no">block_streamvbyte</code> 。</p></td>
     <td><p>除非需要特定的编解码器，否则请保持未设置。<code translate="no">block_adaptive</code> 通常能提供最佳的压缩与速度平衡。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>块最大算法<code translate="no">BLOCK_MAX_MAXSCORE</code> 和<code translate="no">BLOCK_MAX_WAND</code> 所使用的块大小。仅当<code translate="no">inverted_index_algo</code> 为以下两个值之一时才生效。</p></td>
     <td><p>范围：[1, 2147483647]</p><p>默认值：128</p></td>
     <td><p>较小的块可实现更精细的查询剪枝，但会以索引体积增大为代价。除非针对您的工作负载进行的基准测试表明需要调整，否则请保留默认值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>SINDI 算法所使用的文档 ID 窗口大小。仅当<code translate="no">inverted_index_algo</code> 设置为<code translate="no">SINDI</code> 时生效。</p></td>
     <td><p>范围：[1024, 65535]</p><p>默认值：4096</p></td>
     <td><p>较小的窗口可提高剪枝粒度和搜索速度，但会增加索引大小；较大的窗口则效果相反。除非基准测试表明需要调整，否则请保留默认值。<code translate="no">e5m7</code> 要求此值为 4096。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>构建一个支持完整查询细化的 SINDI IP 索引，这使得在搜索时能够通过 `<code translate="no">refine_k</code> ` 和 `<code translate="no">refine_query_mass_percentage</code>` 对粗略候选结果进行精确的重新排序。仅适用于基于 `<code translate="no">IP</code> ` 字段且采用 `<code translate="no">fp16</code> ` 或 `<code translate="no">e5m7</code> ` 量化的 SINDI 索引。需要索引引擎版本 11 或更高。从 Milvus 3.0.5 开始可用。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>默认值：<code translate="no">false</code></p></td>
     <td><p>当 IP 稀疏搜索需要更高的召回率，且您能够承受额外的构建时间和内存消耗时，请将其设置为<code translate="no">true</code> 。对精化索引的搜索无法设置<code translate="no">drop_ratio_search</code> ；请调整<code translate="no">refine_k</code> 和<code translate="no">refine_query_mass_percentage</code> 来控制精化程度。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>对密封的SINDI索引中的文档进行重新排序，以提升数据局部性和查询剪枝效率。搜索结果保留原始行ID。仅适用于密封的SINDI索引（在数据仍在增长期间将被忽略）。需要索引引擎版本11或更高。自Milvus 3.0.7起可用。</p></td>
     <td><p><code translate="no">none</code> (默认)，<code translate="no">bp_kmeans</code> （采用 BP 和 k-means 算法的递归二分法）</p></td>
     <td><p>对于规模较大且主要为静态的数据 Collection，且 SINDI 搜索速度至关重要时，请使用<code translate="no">bp_kmeans</code> 。这会增加构建时间。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>实验性功能。</b>为密封的 SINDI 索引启用窗口局部得分边界；这些边界会在加载时使用当前的评分器重新推导。 适用于采用<code translate="no">IP</code> （<code translate="no">fp16</code> ）或<code translate="no">BM25</code> （<code translate="no">u8</code> 、<code translate="no">u16</code> 、<code translate="no">auto</code> ）量化的密封 SINDI 索引。要求索引引擎版本为 10 或更高。自 Milvus 3.0.8 起可用。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>默认值：<code translate="no">false</code></p></td>
     <td><p>保留<code translate="no">false</code> 。此选项处于实验阶段：仅当基准测试或支持指南表明对您的工作负载有益时才启用。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>当 BM25<code translate="no">quant_type</code> 设置为<code translate="no">auto</code> 时，表示索引在溢出条目比例超过该阈值时，会选择<code translate="no">u16</code> 而不是<code translate="no">u8</code> 。仅适用于将<code translate="no">quant_type</code> 设置为<code translate="no">auto</code> 的 BM25 索引。自 Milvus 3.0.3 起可用。</p></td>
     <td><p>取值范围：[0, 1]</p><p>默认值：0.0001（0.01%）</p></td>
     <td><p>提高此值可更频繁地采用“<code translate="no">u16</code> ”（评分更稳健，但占用更多内存）；降低此值则更倾向于“<code translate="no">u8</code> ”。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>控制 BM25 评分中的词频饱和度。此参数仅在<code translate="no">metric_type</code> 为<code translate="no">BM25</code> 时生效。</p></td>
     <td><p>推荐范围：[1.2, 2.0]</p><p>默认值：1.2</p></td>
     <td><p>增加此值可提高术语频率在文档排序中的权重。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>控制 BM25 评分中文档长度归一化的强度。此参数仅在<code translate="no">metric_type</code> 为<code translate="no">BM25</code> 时适用。</p></td>
     <td><p>范围：[0, 1]</p><p>默认值：0.75</p></td>
     <td><p>使用较高的值可进行更强度的长度归一化。使用较低的值可降低文档长度对排名的影响。</p></td>
   </tr>
</table>
<p><strong>已弃用的参数</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>：已弃用。Milvus 出于向后兼容性仍接受此参数，但它不再对稀疏索引的构建方式产生任何影响。请使用<code translate="no">drop_ratio_search</code> 来减少查询时的噪声。</p></li>
<li><p><code translate="no">refine_factor</code>: 为兼容起见保留的旧版整数乘数。当前的稀疏搜索不再使用此参数；SINDI 精化由<code translate="no">refine_k</code> 控制。</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">量化（<code translate="no">quant_type</code> ）<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 以可配置的精度存储稀疏索引的索引列表值。较低精度的类型可减少内存占用并提高搜索速度，但可能会以召回率为代价：</p>
<ul>
<li><p><strong>IP 字段</strong>：<code translate="no">fp16</code> （默认）、<code translate="no">fp32</code> 以及<code translate="no">e5m7</code> 。当需要全精度内积评分时，请使用<code translate="no">fp32</code> ；若内存是主要考虑因素，则使用<code translate="no">e5m7</code> 。<code translate="no">e5m7</code> 需要使用 SINDI 算法，且<code translate="no">sindi_window_size</code> 需为 4096，索引引擎版本需为 11 或更高，且不使用块编码器。</p></li>
<li><p><strong>BM25 字段</strong>：<code translate="no">u16</code> （默认）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> 以及<code translate="no">auto</code> 。<code translate="no">u8</code> 和 U4 LUT 类型需要基于索引引擎 11 或更高版本的密封 SINDI 索引；对于密封 SINDI 索引（基于<code translate="no">bm25_u8_max_overflow_ratio</code> ），<code translate="no">auto</code> 将解析为<code translate="no">u8</code> 或<code translate="no">u16</code> ；对于其他索引，则解析为<code translate="no">u16</code> 。</p></li>
</ul>
<p>具体的量化类型会保存在索引中，并在加载索引时自动恢复，因此您无需在加载时重复指定。</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">分页列表压缩（<code translate="no">inverted_index_codec</code> ）<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>对于非 SINDI 算法，分页列表使用块编码器进行压缩：<code translate="no">block_streamvbyte</code> 、<code translate="no">block_maskedvbyte</code> 或<code translate="no">block_adaptive</code> 。在索引引擎 11 版及更高版本中，默认值为<code translate="no">block_adaptive</code> ；较旧的引擎默认值为<code translate="no">block_streamvbyte</code> 。SINDI 索引使用其自身的基于窗口的编码，而<code translate="no">e5m7</code> 和 U4 LUT 量化类型明确要求此参数保持未设置状态。 在大多数情况下，您无需设置此参数。</p>
<h3 id="SINDI-tuning" class="common-anchor-header">SINDI 调优<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> （<code translate="no">IP</code> 的默认算法）将文档 ID 分组到固定大小的窗口中，从而支持 SIMD 加速的评分和窗口级剪枝。您最可能需要调整的参数包括：</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: 控制剪枝粒度（较小的窗口）与索引大小（较大的窗口）之间的权衡。默认值 4096 适用于大多数工作负载。</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>：对密封的SINDI索引中的文档进行重新排序，以提升局部性并优化剪枝效果。建议在规模较大且内容基本静态的Collection上使用<code translate="no">bp_kmeans</code> 。</p></li>
<li><p><code translate="no">refine</code>：为 SINDI IP 索引启用全查询细化。构建时将 `<code translate="no">refine</code> ` 设置为 `<code translate="no">true</code> `，并在搜索时调整 `<code translate="no">refine_k</code> ` 和 `<code translate="no">refine_query_mass_percentage</code> ` 以提高召回率。</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> 以及<code translate="no">sindi_bm25_filter_threshold</code> ：对 SINDI 预过滤中窗口局部通过率的搜索时上限。除非基准测试表明需要调整，否则请保留默认值。</p></li>
</ul>
<p><code translate="no">sindi_h2</code> 这是一个针对密封 SINDI 索引的实验性构建时选项，默认处于禁用状态。</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">索引特定搜索参数<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>下表列出了<a href="/docs/zh/sparse-inverted-index.md#Search-on-index">在该索引上进行搜索</a>时，可在<code translate="no">search_params.params</code> 中配置的参数。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>搜索时要忽略的最小值所占的比例，有助于减少噪声。</p></td>
     <td><p>范围：[0.0, 1.0)（例如，0.2 将忽略最小值的 20%）</p></td>
     <td><p>请根据查询向量的稀疏性和噪声水平调整此参数。</p><p>此参数控制搜索过程中被剔除的低幅度值的比例。增加此值（例如，设置为<code translate="no">0.2</code> ）可以减少噪声，并将搜索重点放在更重要的组件上，从而可能提高精确度和效率。但是，剔除更多值也会因排除潜在的相关信号而降低召回率。请根据您的工作负载，选择一个能在召回率和精确度之间取得平衡的值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>覆盖搜索时使用的查询处理算法。默认情况下，搜索会继承索引构建时使用的算法。</p></td>
     <td><p><code translate="no">INHERIT</code> (默认)，<code translate="no">DAAT_MAXSCORE</code> ，<code translate="no">DAAT_WAND</code> ，<code translate="no">TAAT_NAIVE</code> ，<code translate="no">BLOCK_MAX_MAXSCORE</code> ，<code translate="no">BLOCK_MAX_WAND</code> ，<code translate="no">SINDI</code></p></td>
     <td><p>在大多数情况下请勿设置。SINDI 索引仅支持<code translate="no">SINDI</code> 或<code translate="no">INHERIT</code> ；其他索引在搜索时无法使用<code translate="no">SINDI</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>对索引中缓存的各维度最大分数进行缩放，从而控制查询处理算法对候选结果的剪枝力度。</p></td>
     <td><p>取值范围：[0.5, 1.3]</p><p>默认值：1.05</p></td>
     <td><p>大于 1.0 的值会进行较温和的剪枝（更安全的召回率，较低的速度）；小于 1.0 的值会进行更激进的剪枝。除非基准测试表明需要调整，否则请保留默认值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>使用批量窗口 MaxScore 评分路径时，非零查询条目（NNZ）的最小有效数量。从 Milvus 3.0.3 开始可用。</p></td>
     <td><p>范围：[0, 2147483647]</p><p>默认值：20</p></td>
     <td><p>请保留默认值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>SINDI IP 发布预过滤的最大窗口局部通过率。将此值设置为<code translate="no">0</code> 将禁用预过滤。仅当索引使用带<code translate="no">IP</code> 的SINDI时才适用。自 Milvus 3.0.5 起可用。</p></td>
     <td><p>范围：[0, 1]</p><p>默认值：1/512 (≈ 0.002)</p></td>
     <td><p>请保留默认值。数值越小，预过滤越激进，以速度为代价牺牲召回率。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>SINDI BM25 发布预过滤的最大窗口局部通过率。将此参数设置为<code translate="no">0</code> 将禁用预过滤。仅当索引使用带<code translate="no">BM25</code> 的 SINDI 时生效。自 Milvus 3.0.5 起可用。</p></td>
     <td><p>范围：[0, 1]</p><p>默认值：1/64 (≈ 0.0156)</p></td>
     <td><p>请保留默认值。数值越小，预过滤越激进，以速度为代价牺牲召回率。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>SINDI 精化所用粗略候选项池的倍数：候选项池大小为<code translate="no">ceil(k × refine_k)</code> 。仅对将<code translate="no">refine</code> 设置为<code translate="no">true</code> 构建的索引生效；在此类索引上进行搜索时无法设置<code translate="no">drop_ratio_search</code> 。仅支持 top-k 搜索（范围搜索和迭代器需要使用默认值）。自 Milvus 3.0.5 起可用。</p></td>
     <td><p>范围：[1.0, +∞)</p><p>默认值：1.0</p></td>
     <td><p>增加该值（例如，2.0–5.0）可在牺牲搜索延迟的前提下，提升精细化索引的召回率。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>在SINDI细化过程的粗略阶段保留的查询权重比例，适用于已索引的维度。仅对将<code translate="no">refine</code> 设置为<code translate="no">true</code> 构建的索引有效。仅支持Top-k搜索（范围搜索和迭代器需要使用默认值）。自Milvus 3.0.5起可用。</p></td>
     <td><p>取值范围：(0, 1]</p><p>默认值：1.0</p></td>
     <td><p>若在处理非常长的查询时希望降低粗略阶段的计算开销，请将该值设为小于 1.0；除非召回率损失在可接受范围内，否则请保持 1.0。</p></td>
   </tr>
</table>
