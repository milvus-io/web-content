---
id: ivf-sq8.md
title: IVF_SQ8
summary: IVF_SQ8 索引是一种基于量化的索引算法，旨在解决大规模相似性搜索的挑战。与穷举搜索方法相比，该索引类型不仅能实现更快的搜索速度，而且内存占用也小得多。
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
    </button></h1><p><strong>IVF_SQ8</strong>索引是一种<strong>基于量化的</strong>索引算法，旨在解决大规模相似性搜索的挑战。与穷举搜索方法相比，该索引类型在显著降低内存占用量的同时，实现了更快的搜索速度。</p>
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
    </button></h2><p>IVF_SQ8 索引基于两个关键组件：</p>
<ul>
<li><p><strong>倒排文件 (IVF)</strong>：将数据组织成簇，使搜索算法能够仅关注相关性最高的向量集。</p></li>
<li><p><strong>标量量化（SQ8）</strong>：将向量压缩为更紧凑的形式，在保持足够精度以进行快速相似度计算的同时，大幅降低内存占用。</p></li>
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
    </button></h3><p>IVF 就像在书中创建索引一样。无需扫描每一页（或者在我们的情况下，每一向量），而是通过在索引中查找特定关键词（簇）来快速找到相关的页面（向量）。 在我们的场景中，向量被分组为簇，算法将在与查询向量相近的几个簇内进行搜索。</p>
<p>其工作原理如下：</p>
<ol>
<li><p><strong>聚类：</strong>使用 k-means 等聚类算法，将向量数据集划分为指定数量的聚类。每个聚类都有一个质心（即该聚类的代表向量）。</p></li>
<li><p><strong>分配：</strong>每个向量被分配到其质心距离最近的簇中。</p></li>
<li><p><strong>倒排索引：</strong>创建一个索引，将每个聚类质心映射到该聚类所分配的向量列表。</p></li>
<li><p><strong>搜索：</strong>当您搜索最近邻时，搜索算法会将查询向量与各聚类质心进行比较，并选出最可能匹配的聚类。随后，搜索范围将缩小至这些选定聚类中的向量。</p></li>
</ol>
<p>如需了解其技术细节，请参阅<a href="/docs/zh/ivf-flat.md">IVF_FLAT</a>。</p>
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
    </button></h3><p>标量量化（SQ）是一种通过将高维向量的值替换为更小、更紧凑的表示形式来减小其大小的技术。<strong>SQ8</strong>变体使用 8 位整数代替通常的 32 位浮点数来存储向量的每个维度值。这大大减少了存储数据所需的内存量。</p>
<p>Milvus 默认应用 8 位变体。如果内存极其紧张，<code translate="no">sq_type</code> 索引构建参数还允许您切换到更轻量级的<code translate="no">SQ6</code> 或<code translate="no">SQ4</code> 变体，但会以一定的精度为代价。有关详细信息，请参阅<a href="/docs/zh/ivf-sq8.md#Index-building-params">索引构建参数</a>。</p>
<p>SQ8 的工作原理如下：</p>
<ol>
<li><p><strong>范围识别：</strong>首先，识别向量内的最小值和最大值。该范围定义了量化的边界。</p></li>
<li><p><strong>归一化：</strong>使用以下公式将向量值归一化到 0 到 1 之间的范围：</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>这确保所有值都在标准化范围内按比例映射，为后续压缩做好准备。</p></li>
<li><p><strong>8 位压缩：</strong>将归一化值乘以 255（8 位整数的最大值），并将结果四舍五入为最接近的整数。这有效地将每个值压缩为 8 位表示形式。</p></li>
</ol>
<p>假设某个维度的值为 1.2，其最小值为 -1.7，最大值为 2.3。下图展示了如何应用 SQ8 将 float32 值转换为 int8 整数。</p>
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
    </button></h3><p>IVF_SQ8 索引结合了 IVF 和 SQ8，可高效执行相似度搜索：</p>
<ol>
<li><p><strong>IVF 缩小搜索范围</strong>：将数据集划分为簇，当发出查询时，IVF 首先将查询与簇的质心进行比较，从而筛选出最相关的簇。</p></li>
<li><p><strong>SQ8 加速了距离计算</strong>：在选定的聚类内，SQ8 将向量压缩为 8 位整数，从而减少内存占用并加速距离计算。</p></li>
</ol>
<p>通过利用 IVF 聚焦搜索范围，并借助 SQ8 加速计算，IVF_SQ8 既实现了快速的搜索速度，又保证了内存利用率。</p>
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
    </button></h2><p>要在 Milvus 中针对向量字段构建<code translate="no">IVF_SQ8</code> 索引，请使用<code translate="no">add_index()</code> 方法，并指定<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 以及索引的其他参数。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">index_type</code>: 要构建的索引类型。在此示例中，将值设置为<code translate="no">IVF_SQ8</code> 。</p></li>
<li><p><code translate="no">metric_type</code>: 用于计算向量之间距离的方法。支持的值包括<code translate="no">COSINE</code> 、<code translate="no">L2</code> 和<code translate="no">IP</code> 。详情请参阅<a href="/docs/zh/metric.md">“度量类型”</a>。</p></li>
<li><p><code translate="no">params</code>: 用于构建索引的其他配置选项。</p>
<ul>
<li><code translate="no">nlist</code>: 在构建索引时，使用 k-means 算法创建的聚类数量。</li>
</ul>
<p>要了解<code translate="no">IVF_SQ8</code> 索引可用的更多构建参数，请参阅“<a href="/docs/zh/ivf-sq8.md#Index-building-params">索引构建参数</a>”。</p></li>
</ul>
<p>配置好索引参数后，您可以直接使用<code translate="no">create_index()</code> 方法创建索引，或在<code translate="no">create_collection</code> 方法中传入索引参数。有关详细信息，请参阅<a href="/docs/zh/create-collection.md">“创建Collection”</a>。</p>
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
<p>在此配置中：</p>
<ul>
<li><p><code translate="no">params</code>：针对索引搜索的附加配置选项。</p>
<ul>
<li><code translate="no">nprobe</code>: 用于搜索候选项的聚类数量。</li>
</ul>
<p>要了解<code translate="no">IVF_SQ8</code> 索引可用的更多搜索参数，请参阅<a href="/docs/zh/ivf-sq8.md#Index-specific-search-params">“索引特定搜索参数</a>”。</p></li>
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
    </button></h3><p>下表列出了在<code translate="no">params</code> 中<a href="/docs/zh/ivf-sq8.md#Build-index">构建索引</a>时可配置的参数。</p>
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
     <td><p>在构建索引时，使用k-means算法创建的聚类数量。</p></td>
     <td><p><strong>类型</strong>：整数
<strong>范围</strong>：[1, 65536]</p>
<p><strong>默认值</strong>：<code translate="no">128</code></p></td>
     <td><p>较大的<code translate="no">nlist</code> 值可通过创建更精细的聚类来提高召回率，但会增加索引构建时间。请根据数据集大小和可用资源进行优化。
在大多数情况下，建议将该值设置在此范围内：[32, 4096]。</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>用于压缩向量的标量量化变体。<code translate="no">SQ8</code> 将每个维度值存储为 8 位整数；<code translate="no">SQ6</code> 和<code translate="no">SQ4</code> 分别存储 6 位和 4 位编码，以牺牲精度为代价换取更小的内存占用。</p></td>
     <td><p><strong>类型</strong>：字符串
<strong>范围</strong>：[<code translate="no">SQ4</code>,<code translate="no">SQ6</code>,<code translate="no">SQ8</code>]</p>
<p><strong>默认值</strong>：<code translate="no">SQ8</code></p></td>
     <td><p>默认的<code translate="no">SQ8</code> 在内存占用和精度之间取得了平衡。
仅当内存压力极大且可接受轻微精度损失时，才选择<code translate="no">SQ6</code> 或<code translate="no">SQ4</code> 。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>一个布尔标志，用于控制搜索过程中是否应用精化步骤。精化涉及通过计算查询向量与候选向量之间的精确距离，对初始结果进行重新排序。</p></td>
     <td><p><strong>类型</strong>：布尔型
<strong>范围</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]</p>
<p><strong>默认值</strong>：<code translate="no">false</code></p></td>
     <td><p>若高精度至关重要且可容忍搜索速度略有下降，请设置为<code translate="no">true</code> 。若速度是优先考虑因素且可接受精度的小幅妥协，请使用<code translate="no">false</code> 。</p>
<p>当<code translate="no">refine</code> 设置为<code translate="no">true</code> 时，必须同时设置<code translate="no">refine_type</code> ；否则将不执行精化操作。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>确定在精化过程中所用数据的精度。该精度必须高于压缩向量的精度（由<code translate="no">sq_type</code> 参数设定）。当<code translate="no">refine</code> 设置为<code translate="no">true</code> 时，此参数为必填项。</p></td>
     <td><p><strong>类型</strong>：字符串
<strong>取值范围</strong>：[<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p>
<p><strong>默认值</strong>：无</p></td>
     <td><p>若需最高精度（但会消耗更多内存），请使用<code translate="no">FP32</code> 或<code translate="no">FLAT</code> ；若需更好的压缩效果，请使用<code translate="no">SQ6</code>/<code translate="no">SQ8</code> 。<code translate="no">BF16</code> 和<code translate="no">FP16</code> 则提供了折中方案。</p></td>
   </tr>
</table>
<p>默认情况下，IVF_SQ8 会使用<strong>SuperKMeans</strong>（一种优化的 k-means 实现，<code translate="no">use_super_kmeans</code> 默认值为<code translate="no">true</code> ）来训练 k-means 聚类，从而生成<code translate="no">nlist</code> 分区。当向量维度小于 32 时，索引构建会自动回退到标准 k-means 聚类。 若要禁用 SuperKMeans，请在索引构建配置文件<code translate="no">params</code> 中将<code translate="no">use_super_kmeans</code> 设置为<code translate="no">false</code> 。</p>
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
    </button></h3><p>下表列出了在<code translate="no">search_params.params</code> 中<a href="/docs/zh/ivf-sq8.md#Search-on-index">针对该索引进行搜索</a>时可配置的参数。</p>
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
     <td><p><strong>类型</strong>：整数
<strong>范围</strong>：[1,<em>nlist</em>]</p>
<p><strong>默认值</strong>：<code translate="no">8</code></p></td>
     <td><p>较大的数值允许搜索更多的聚类，通过扩大搜索范围来提高召回率，但会以增加查询延迟为代价。
请将<code translate="no">nprobe</code> 的值与<code translate="no">nlist</code> 成比例设置，以平衡速度和准确性。</p>
<p>在大多数情况下，建议将该值设置在此范围内：[1, nlist]。</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>该放大因子控制在细化（重新排序）阶段，相对于请求的前 K 个结果，将额外检查多少个候选项。仅当索引构建时将 `<code translate="no">refine</code> ` 设置为 `<code translate="no">true</code>` 时才生效。</p></td>
     <td><p><strong>类型</strong>：浮点数
<strong>范围</strong>：[1,<em>float_max</em>)</p>
<p><strong>默认值</strong>：<code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> 的数值越高，召回率和准确率越高，但搜索时间和资源消耗也会相应增加。数值为 1 时，细化过程仅考虑最初的 K 个结果。</p></td>
   </tr>
</table>
