---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  IVF_PQ 索引是一种基于量化的索引算法，用于高维空间中的近似最近邻搜索。虽然其运行速度不如某些基于图的方法，但 IVF_PQ
  通常所需的内存要少得多，因此对于大型数据集而言，它是一个实用的选择。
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
    </button></h1><p><strong>IVF_PQ</strong>索引是一种<strong>基于量化的</strong>索引算法，用于高维空间中的近似最近邻搜索。虽然其速度不如某些基于图的方法，但<strong>IVF_PQ</strong>通常所需内存显著更少，因此对于大型数据集而言，它是一个实用的选择。</p>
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
    </button></h2><p><strong>IVF_PQ</strong>代表<strong>“带乘积量化的倒排文件”</strong>（<strong>Inverted File with Product Quantization</strong>），这是一种将索引与压缩相结合的混合方法，用于高效向量搜索和检索。它利用了两个核心组件：<strong>倒排文件（IVF）</strong> <strong>和乘积量化（PQ）</strong>。</p>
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
    </button></h3><p>IVF 就像在书中创建索引一样。无需扫描每一页（或者在我们的情况下，每一向量），而是通过在索引中查找特定关键词（聚类）来快速定位相关页面（向量）。 在我们的场景中，向量被分组为簇，算法将在与查询向量相近的几个簇内进行搜索。</p>
<p>其工作原理如下：</p>
<ol>
<li><p><strong>聚类：</strong>使用 k-means 等聚类算法，将向量数据集划分为指定数量的簇。每个簇都有一个质心（即该簇的代表向量）。</p></li>
<li><p><strong>分配：</strong>每个向量被分配到其质心距离最近的簇中。</p></li>
<li><p><strong>倒排索引：</strong>创建一个索引，将每个聚类质心映射到该聚类所分配的向量列表。</p></li>
<li><p><strong>搜索：</strong>当您搜索最近邻时，搜索算法会将查询向量与各聚类质心进行比较，并选出最可能匹配的聚类。随后，搜索范围将缩小至这些选定聚类中的向量。</p></li>
</ol>
<p>如需了解其技术细节，请参阅<a href="/docs/zh/ivf-flat.md">IVF_FLAT</a>。</p>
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
    </button></h3><p><strong>产品量化（PQ）</strong>是一种用于高维向量的压缩方法，它可以在显著降低存储需求的同时，实现快速的相似度搜索操作。</p>
<p>PQ 过程包括以下关键阶段：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>维度分解</strong>：算法首先将每个高维向量分解为<code translate="no">m</code> 个等长子向量。这种分解将原始的D维空间转换为<code translate="no">m</code> 个互不相交的子空间，其中每个子空间包含<em>D/m维</em>。参数<code translate="no">m</code> 控制着分解的粒度，并直接影响压缩比。</p></li>
<li><p><strong>子空间码本生成</strong>：在每个子空间内，算法应用<a href="https://en.wikipedia.org/wiki/K-means_clustering">k均值聚类</a>来学习一组代表向量（质心）。这些质心共同构成了该子空间的码本。 每个码本中的聚类中心数量由参数<code translate="no">nbits</code> 决定，其中每个码本包含<sup>2nbits个</sup>聚类中心。例如，若<code translate="no">nbits = 8</code> ，则每个码本将包含256个聚类中心。每个聚类中心被分配一个由<code translate="no">nbits</code> 位组成的唯一索引。</p></li>
<li><p><strong>向量</strong> <strong>量化</strong>：对于原始向量中的每个子向量，PQ 会使用特定的度量类型，在相应的子空间内确定其最近的质心。该过程将每个子向量有效地映射到码本中与其最接近的代表向量。系统不会存储完整的子向量坐标，而是仅保留匹配质心的索引。</p></li>
<li><p><strong>压缩表示</strong>：最终的压缩表示由<code translate="no">m</code> 个索引组成，每个子空间各取一个，统称为<strong>PQ码</strong>。这种编码将存储需求<em>从D × 32位</em>（假设为32位浮点数）减少到<em>m</em>×<em>n位</em>，在保持向量距离近似能力的同时实现了显著的压缩。</p></li>
</ol>
<p>有关参数调整和优化的更多详细信息，请参阅<a href="/docs/zh/ivf-pq.md#Index-params">“索引参数</a>”。</p>
<div class="alert note">
<p>考虑一个维度为<em>D = 128</em>、采用 32 位浮点数的向量。当 PQ 参数<em>m = 64</em>（子向量）且<em>nbits = 8</em>（因此<em>k =</em><sup>2⁸</sup> <em>= 256</em>，即每个子空间有<em> 256</em>个质心）时，我们可以比较其存储需求：</p>
<ul>
<li><p>原始向量：128 维 × 32 位 = 4,096 位</p></li>
<li><p>PQ 压缩向量：64 个子向量 × 8 位 = 512 位</p></li>
</ul>
<p>这意味着存储需求减少了8倍。</p>
</div>
<p><strong>使用 PQ 进行距离计算</strong></p>
<p>在使用查询向量进行相似性搜索时，PQ 通过以下步骤实现高效的距离计算：</p>
<ol>
<li><p><strong>查询预处理</strong></p>
<ul>
<li><p>将查询向量分解为<code translate="no">m</code> 个子向量，与原始的PQ分解结构相匹配。</p></li>
<li><p>对于每个查询子向量及其对应的码本（包含<sup>2n 位</sup>质心），计算并存储到所有质心的距离。</p></li>
<li><p>这将生成<code translate="no">m</code> 个查找表，每个表包含<sup>2nbits的</sup>距离数据。</p></li>
</ul></li>
<li><p><strong>距离近似</strong></p>
<p>对于任何由 PQ 码表示的数据库向量，其与查询向量的近似距离计算如下：</p>
<ul>
<li><p>对于每个<code translate="no">m</code> 子向量，使用存储的质心索引从相应的查找表中检索预先计算的距离。</p></li>
<li><p>将这些<code translate="no">m</code> 距离相加，即可根据特定的度量类型（例如欧几里得距离）获得近似距离。</p></li>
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
    </button></h3><p><strong>IVF_PQ索引</strong>结合了<strong>IVF</strong> <strong>和PQ</strong>的优势，以加速搜索。该过程分为两个步骤：</p>
<ol>
<li><p><strong>使用 IVF 进行粗略过滤</strong>：IVF 将向量空间划分为簇，从而缩小搜索范围。该算法不再评估整个数据集，而是仅关注最接近查询向量的簇。</p></li>
<li><p><strong>使用 PQ 进行精细比较</strong>：在选定的簇内，PQ 利用压缩和量化的向量表示快速计算近似距离。</p></li>
</ol>
<p><strong>IVF_PQ</strong>索引的性能在很大程度上受控制 IVF 和 PQ 算法的参数影响。针对特定数据集和应用场景，调整这些参数对于获得最佳结果至关重要。有关这些参数及其调整方法的更多详细信息，请参阅<a href="/docs/zh/ivf-pq.md#Index-params">“索引参数”</a>。</p>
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
    </button></h2><p>要在 Milvus 的向量字段上构建<code translate="no">IVF_PQ</code> 索引，请使用<code translate="no">add_index()</code> 方法，并指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 以及索引的其他参数。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要构建的索引类型。在此示例中，将值设置为<code translate="no">IVF_PQ</code> 。</p></li>
<li><p><code translate="no">metric_type</code>: 用于计算向量之间距离的方法。支持的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 和<code translate="no">IP</code> 。详情请参阅<a href="/docs/zh/metric.md">“度量类型”</a>。</p></li>
<li><p><code translate="no">params</code>: 用于构建索引的其他配置选项。</p>
<ul>
<li><code translate="no">m</code>: 将向量拆分为子向量的数量。</li>
</ul>
<p>要了解<code translate="no">IVF_PQ</code> 索引可用的更多构建参数，请参阅《<a href="/docs/zh/ivf-pq.md#Index-building-params">索引构建参数</a>》。</p></li>
</ul>
<p>配置好索引参数后，您可以直接使用<code translate="no">create_index()</code> 方法创建索引，或在<code translate="no">create_collection</code> 方法中传入索引参数。详情请参阅<a href="/docs/zh/create-collection.md">“创建Collection”</a>。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">params</code>：针对索引搜索的附加配置选项。</p>
<ul>
<li><code translate="no">nprobe</code>: 要搜索的聚类数量。</li>
</ul>
<p>如需了解<code translate="no">IVF_PQ</code> 索引支持的更多搜索参数，请参阅<a href="/docs/zh/ivf-pq.md#Index-specific-search-params">“索引特定搜索参数</a>”。</p></li>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh/ivf-pq.md#Build-index">构建索引</a>时可配置的参数。</p>
<table>
   <tr>
     <th></th>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>在构建索引时，使用 k-means 算法创建的聚类数量。</p></td>
     <td><p><strong>类型</strong>：整数<strong>范围</strong>：[1, 65536]</p><p><strong>默认值</strong>：<code translate="no">128</code></p></td>
     <td><p>较大的<code translate="no">nlist</code> 值可通过创建更精细的聚类来提高召回率，但会增加索引构建时间。请根据数据集大小和可用资源进行优化。在大多数情况下，建议将该值设置在[32, 4096]范围内。</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>量化过程中，将每个高维向量划分为子向量的数量（用于量化）。</p></td>
     <td><p><strong>类型</strong>：整数<strong>范围</strong>：[1, 65536]</p><p><strong>默认值</strong>：无</p></td>
     <td><p>较大的<code translate="no">m</code> 值可以提高准确率，但也会增加计算复杂度和内存占用。为确保正确分解，<code translate="no">m</code> 必须是向量维度（<em>D</em>）的因数。通常推荐的值为<em>m = D/2</em>。</p><p>在大多数情况下，建议将该值设置在 [D/8, D] 范围内。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>用于在压缩形式中表示每个子向量质心索引的位数。它直接决定了每个码本的大小。 每个码本将包含<sup>2n 位</sup>聚类中心。例如，如果将<code translate="no">nbits</code> 设置为 8，则每个子向量将由一个 8 位的聚类中心索引表示。这意味着该子向量在码本中可能有<sup>2⁸</sup>（即 256）个聚类中心。</p></td>
     <td><p><strong>类型</strong>：整数<strong>范围</strong>：[1, 24]</p><p><strong>默认值</strong>：<code translate="no">8</code></p></td>
     <td><p><code translate="no">nbits</code> 值越高，编码本的规模越大，可能对原始向量的表示越精确。但这也意味着需要使用更多位来存储每个索引，从而导致压缩率降低。在大多数情况下，建议将该值设置在 [1, 16] 范围内。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>一个布尔标志，用于控制搜索过程中是否应用精化步骤。精化是指通过计算查询向量与候选向量之间的精确距离，对初始结果进行重新排序。</p></td>
     <td><p><strong>类型</strong>：布尔型<strong>范围</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]</p><p><strong>默认值</strong>：<code translate="no">false</code></p></td>
     <td><p>若高精度至关重要且可容忍搜索速度略有降低，请设置为<code translate="no">true</code> 。若速度是首要考虑因素且可接受精度上的轻微妥协，请使用<code translate="no">false</code> 。</p><p>当<code translate="no">refine</code> 设置为<code translate="no">true</code> 时，必须同时设置<code translate="no">refine_type</code> ；否则不会执行精化操作。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>确定在优化过程中所用数据的精度。该精度必须高于压缩向量的精度（由<code translate="no">m</code> 和<code translate="no">nbits</code> 参数设定）。当<code translate="no">refine</code> 设置为<code translate="no">true</code> 时，此参数为必填项。</p></td>
     <td><p><strong>类型</strong>：字符串<strong>取值范围</strong>：[<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p><p><strong>默认值</strong>：无</p></td>
     <td><p>若需最高精度（但内存消耗较高），请使用<code translate="no">FP32</code> 或<code translate="no">FLAT</code> ；若需更佳压缩效果，请使用<code translate="no">SQ6</code>/<code translate="no">SQ8</code> 。<code translate="no">BF16</code> 和<code translate="no">FP16</code> 则提供了折中方案。</p></td>
   </tr>
</table>
<p>默认情况下，IVF_PQ 会使用<strong>SuperKMeans</strong>（一种优化的 k-means 实现，<code translate="no">use_super_kmeans</code> 默认值为<code translate="no">true</code> ）来训练 k-means 聚类，从而生成<code translate="no">nlist</code> 分区。当向量维度小于 32 时，索引构建会自动回退到标准 k-means 聚类。 若要禁用 SuperKMeans，请在索引构建配置文件<code translate="no">params</code> 中将<code translate="no">use_super_kmeans</code> 设置为<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh/ivf-pq.md#Search-on-index">针对该索引进行搜索</a>时可配置的参数。</p>
<table>
   <tr>
     <th></th>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>用于搜索候选聚类的聚类数量。</p></td>
     <td><p><strong>类型</strong>：整数<strong>范围</strong>：[1,<em>nlist</em>]</p><p><strong>默认值</strong>：<code translate="no">8</code></p></td>
     <td><p>较大的数值允许搜索更多的聚类，通过扩大搜索范围来提高召回率，但会以增加查询延迟为代价。请将<code translate="no">nprobe</code> 与<code translate="no">nlist</code> 成比例地设置，以平衡速度和准确性。</p><p>在大多数情况下，建议将该值设置在此范围内：[1, nlist]。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>该放大因子控制在精化（重新排序）阶段，相对于请求的前 K 个结果，将额外检查多少个候选项。仅当索引构建时将 `<code translate="no">refine</code> ` 设置为 `<code translate="no">true</code>` 时才生效。</p></td>
     <td><p><strong>类型</strong>：浮点数<strong>范围</strong>：[1,<em>float_max</em>)</p><p><strong>默认值</strong>：<code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> 的较大值可以提高召回率和准确率，但也会增加搜索时间和资源消耗。值为 1 表示细化过程仅考虑最初的前 K 个结果。</p></td>
   </tr>
</table>
