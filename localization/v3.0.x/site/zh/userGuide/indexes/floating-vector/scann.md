---
id: scann.md
title: SCANN
summary: >-
  Milvus 中的 SCANN 索引基于 Google 的 ScaNN
  库构建，旨在解决向量相似性搜索的扩展性难题，即使在传统上对大多数搜索算法都构成挑战的大型数据集上，也能在速度与准确性之间取得平衡。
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
    </button></h1><p>Milvus 中的<code translate="no">SCANN</code> 索引基于 Google 的<a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a>库构建，旨在解决向量相似度搜索的可扩展性难题，即使面对传统搜索算法难以处理的大型数据集，也能在速度与准确性之间取得平衡。</p>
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
    </button></h2><p>ScaNN旨在解决向量搜索中最大的挑战之一：即使在数据集规模不断扩大、复杂度不断提升的情况下，也能在高维空间中高效地找到最相关的向量。其架构将向量搜索过程分解为几个明确的阶段：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>分区</strong>：将数据集划分为簇。该方法通过仅关注相关数据子集而非扫描整个数据集，从而缩小搜索空间，节省时间和处理资源。ScaNN通常<a href="https://zilliz.com/blog/k-means-clustering">使用k-means等</a>聚类算法来识别簇，从而更高效地执行相似度搜索。</p></li>
<li><p><strong>量化</strong>：分区完成后，ScaNN 应用一种称为<a href="https://arxiv.org/abs/1908.10396">各向异性向量量化的</a>过程。传统量化侧重于最小化原始向量与压缩向量之间的总体距离，但这对于<a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">最大内积搜索（MIPS）</a>等任务并不理想——在这些任务中，相似性由向量的内积决定，而非直接距离。 而各向异性量化则优先保留向量之间的平行分量，即对计算精确内积至关重要的部分。这种方法使 ScaNN 能够通过将压缩向量与查询向量精确对齐，从而保持较高的 MIPS 准确率，实现更快、更精确的相似性搜索。</p></li>
<li><p><strong>重新排序</strong>：重新排序阶段是最后一步，ScaNN 会在此阶段对分区和量化阶段得到的搜索结果进行微调。该重新排序过程会对排名前列的候选向量应用精确的内积计算，确保最终结果具有极高的准确性。 在高速推荐引擎或图像搜索应用中，重新排序至关重要——初始过滤和聚类作为粗略筛选层，而最后阶段则确保仅将最相关的结果返回给用户。</p></li>
</ol>
<p><code translate="no">SCANN</code> 的性能由两个关键参数控制，这些参数可让您在速度与准确性之间进行精细调整：</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: 控制是否在量化表示旁存储原始向量数据。启用此参数可在重新排序过程中提高准确性，但会增加存储需求。</p></li>
<li><p><code translate="no">reorder_k</code>: 决定在最终重新排序阶段将候选结果精简为多少个。数值越高，准确性越高，但搜索延迟也会增加。</p></li>
</ul>
<p>有关针对具体用例优化这些参数的详细指南，请参阅<a href="/docs/zh/scann.md#Index-params">索引参数</a>。</p>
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
    </button></h2><p>要在 Milvus 的向量字段上构建<code translate="no">SCANN</code> 索引，请使用<code translate="no">add_index()</code> 方法，并指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 以及索引的其他参数。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要构建的索引类型。在此示例中，将值设置为<code translate="no">SCANN</code> 。</p></li>
<li><p><code translate="no">metric_type</code>: 用于计算向量之间距离的方法。支持的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 和<code translate="no">IP</code> 。详情请参阅<a href="/docs/zh/metric.md">“度量类型”</a>。</p></li>
<li><p><code translate="no">params</code>: 构建索引的其他配置选项。</p>
<ul>
<li><code translate="no">with_raw_data</code>: 是否在存储量化表示的同时也存储原始向量数据。</li>
</ul>
<p>要了解<code translate="no">SCANN</code> 索引可用的更多构建参数，请参阅“<a href="/docs/zh/scann.md#Index-building-params">索引构建参数</a>”。</p></li>
</ul>
<p>配置好索引参数后，您可以直接使用<code translate="no">create_index()</code> 方法创建索引，或在<code translate="no">create_collection</code> 方法中传入索引参数。有关详细信息，请参阅<a href="/docs/zh/create-collection.md">“创建 Collection”</a>。</p>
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
    </button></h2><p>索引构建完成且实体插入后，即可对索引执行相似度搜索。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">params</code>：针对索引搜索的附加配置选项。</p>
<ul>
<li><code translate="no">reorder_k</code>: 在重新排序阶段用于进一步筛选的候选项数量。</li>
<li><code translate="no">nprobe</code>: 要搜索的聚类数量。</li>
</ul>
<p>如需了解<code translate="no">SCANN</code> 索引支持的更多搜索参数，请参阅<a href="/docs/zh/scann.md#Index-specific-search-params">“索引特定搜索参数</a>”。</p></li>
</ul>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh/scann.md#Build-index">构建索引</a>时可配置的参数。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>集群单元数</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>较大的<em>nlist</em>值可提高剪枝效率，通常能加快粗略搜索的速度，但分区可能变得过小，从而降低召回率；较小的<em>nlist</em>值会扫描更大的聚类，虽然能提高召回率，但会减慢搜索速度。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>是否使用 SuperKMeans（一种优化的 k-means 实现）来训练基于 IVF 的粗略量化器，该量化器在索引构建过程中生成<code translate="no">nlist</code> 分区。</p></td>
     <td><p><strong>类型</strong>：布尔型</p><p><strong>范围</strong>：<code translate="no">true</code> ，<code translate="no">false</code></p><p><strong>默认值</strong>：<code translate="no">true</code></p></td>
     <td><p>在大多数情况下，请保留默认值<code translate="no">true</code> 。当向量维度小于32时，无论此设置如何，索引构建都会自动回退到标准k-means聚类。</p><p>仅当您需要复现早期 Milvus 版本的训练行为，或在默认设置下观察到训练问题时，才将其设置为<code translate="no">false</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>是否在量化表示旁存储原始向量数据。启用此选项后，在重新排序阶段将使用原始向量而非量化近似值，从而实现更精确的相似度计算。</p></td>
     <td><p><strong>类型</strong>：布尔值</p><p><strong>范围</strong>：<code translate="no">true</code> ，<code translate="no">false</code></p><p><strong>默认值</strong>：<code translate="no">true</code></p></td>
     <td><p>若<strong>搜索精度要求较高</strong>且存储空间不是主要考虑因素，请设置为<code translate="no">true</code> 。原始向量数据可在重新排序阶段实现更精确的相似度计算。</p><p>设置为<code translate="no">false</code> 可<strong>降低存储开销</strong>和内存占用，尤其适用于大型数据集。但这可能会导致搜索精度略有降低，因为重新排序阶段将使用量化向量。</p><p><strong>推荐</strong>：在精度至关重要的生产环境中，请使用<code translate="no">true</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>量化阶段中每个子空间的维度。子量化器的数量等于向量维度除以<code translate="no">sub_dim</code> 。向量维度（<em>dim</em>）必须是<code translate="no">sub_dim</code> 的倍数；否则索引构建将失败。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1, 65536]</p><p><strong>默认值</strong>：<code translate="no">2</code></p></td>
     <td><p>在大多数情况下，请保留默认值<code translate="no">2</code> 。较大的<code translate="no">sub_dim</code> 会减少子量化器的数量，从而降低索引大小和搜索精度；较小的<code translate="no">sub_dim</code> 可提高量化粒度，但会以索引变大、搜索变慢为代价。</p><p>确保向量维度是<code translate="no">sub_dim</code> 的倍数。</p></td>
   </tr>
</table>
<p>默认情况下，SCANN 会训练基于 IVF 的粗量化器，该量化器使用<strong>SuperKMeans</strong>（一种优化的 k-means 实现，<code translate="no">use_super_kmeans</code> 的默认值为<code translate="no">true</code> ）来创建<code translate="no">nlist</code> 个分区。当向量维度小于 32 时，索引构建会自动回退到标准的 k-means 聚类。 若要禁用 SuperKMeans，请在索引构建配置文件<code translate="no">params</code> 中将<code translate="no">use_super_kmeans</code> 设置为<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh/scann.md#Search-on-index">针对该索引进行搜索</a>时可配置的参数。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>控制在重新排序阶段进行细化的候选向量数量。该参数决定了从初始分区和量化阶段中，有多少个顶级候选项将使用更精确的相似度计算进行重新评估。如果未设置，<code translate="no">reorder_k</code> 将默认使用<em>limit</em>（请求的 TopK 结果数量）。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1,<em>int_max</em>]</p><p><strong>默认值</strong>：<em>limit</em></p></td>
     <td><p>通常，较大的<code translate="no">reorder_k</code> 值会<strong>提高搜索精度</strong>，因为在最终优化阶段会考虑更多的候选向量。但是，由于计算量增加，这也会<strong>延长搜索时间</strong>。</p><p>其值必须大于或等于<em>limit</em>；否则搜索将返回错误。</p><p>当实现高召回率至关重要，而搜索速度并非首要考虑因素时，可考虑增加<code translate="no">reorder_k</code> 的值。一个不错的起始点是目标<code translate="no">limit</code> （要返回的TopK结果）的2-5倍。</p><p>若需优先保证搜索速度，特别是当允许精度略有降低时，请考虑降低<code translate="no">reorder_k</code> 。</p><p>在大多数情况下，我们建议您将该值设置在此范围内：[<em>limit</em>,<em>limit</em>* 5]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>用于搜索候选人的聚类数量。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1,<em>nlist</em>]</p><p><strong>默认值</strong>：<code translate="no">8</code></p></td>
     <td><p>较大的数值允许搜索更多的聚类，通过扩大搜索范围来提高召回率，但会以增加查询延迟为代价。</p><p>请将<code translate="no">nprobe</code> 的值与<code translate="no">nlist</code> 成比例设置，以平衡速度与准确性。</p><p>在大多数情况下，建议您将该值设置在此范围内：[1, nlist]。</p></td>
   </tr>
</table>
