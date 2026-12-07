---
id: diskann.md
title: DISKANN
summary: >-
  在大规模场景中，数据集可能包含数十亿甚至数万亿个向量，由于内存限制，标准的内存内索引方法（例如 HNSW、IVF_FLAT）往往难以跟上处理速度。
  DISKANN 提供了一种基于磁盘的方法，当数据集规模超过可用 RAM 时，该方法仍能保持较高的搜索准确率和速度，从而解决了这些挑战。
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>在大型应用场景中，数据集可能包含数十亿甚至数万亿个向量，标准的内存索引方法（例如<a href="/docs/zh/hnsw.md">HNSW</a>、<a href="/docs/zh/ivf-flat.md">IVF_FLAT</a>）往往因内存限制而难以跟上需求。<strong>DISKANN</strong>提供了一种基于磁盘的方法，当数据集规模超过可用 RAM 时，该方法仍能保持较高的搜索准确率和速度，从而解决了这些挑战。</p>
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
    </button></h2><p><strong>DISKANN</strong>结合了两种用于高效向量搜索的关键技术：</p>
<ul>
<li><p><strong>Vamana Graph——</strong>一种<strong>基于磁盘和</strong> <strong>图结构的</strong>索引，通过连接数据点（或向量）来实现搜索过程中的高效导航。</p></li>
<li><p><strong>产品量化（PQ）</strong>——一种<strong>内存内</strong>压缩方法，可缩小向量大小，从而实现向量间快速的近似距离计算。</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">索引构建<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Vamana 图</h4><p>Vamana 图是 DISKANN 基于磁盘策略的核心。由于其在构建过程中或构建后无需完全驻留于内存中，因此能够处理非常庞大的数据集。</p>
<p>下图展示了 Vamana 图的构建过程。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>初始随机连接：</strong>每个数据点（向量）在图中以节点的形式表示。这些节点最初以随机方式相互连接，形成一个稠密网络。通常，每个节点初始拥有约 500 条边（或连接），以确保广泛的连通性。</p></li>
<li><p><strong>为提高效率而进行优化：</strong>初始随机图会经过优化过程，以提高其搜索效率。这包括两个关键步骤：</p>
<ul>
<li><p><strong>修剪冗余边：</strong>算法根据节点间的距离剔除不必要的连接。此步骤优先保留质量更高的边。</p>
<p><code translate="no">max_degree</code> 参数限制了每个节点的最大边数。<code translate="no">max_degree</code> 值越高，图的密度越大，虽然可能找到更多相关的邻居（召回率更高），但也会增加内存占用和搜索时间。</p></li>
<li><p><strong>添加战略性捷径：</strong>Vamana 引入了长程边，连接向量空间中相距较远的数据点。这些捷径使搜索能够快速跨越图，绕过中间节点，从而显著加快导航速度。</p>
<p><code translate="no">search_list_size</code> 参数决定了图精化过程的广度。较高的<code translate="no">search_list_size</code> 值会在构建过程中扩展邻居搜索范围，从而提高最终准确率，但会增加索引构建时间。</p></li>
</ul></li>
</ol>
<p>如需进一步了解参数调整，请参阅<a href="/docs/zh/diskann.md#DISKANN-params">DISKANN 参数说明</a>。</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN 使用<strong>PQ</strong>将高维向量压缩为更小的表示形式（<strong>PQ 码</strong>），这些表示形式存储在内存中，用于快速进行近似距离计算。</p>
<p><code translate="no">pq_code_budget_gb_ratio</code> 参数用于管理专门用于存储这些PQ码的内存占用量。它表示向量总大小（以千兆字节为单位）与存储PQ码所分配空间之间的比例。您可以使用以下公式计算实际的PQ码预算（以千兆字节为单位）：</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>其中：</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> 是向量总大小（单位：千兆字节）。</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> 是用户定义的比率，表示为PQ码预留的总数据大小的比例。该参数可在搜索精度与内存资源之间实现权衡。有关参数调优的更多信息，请参阅<a href="/docs/zh/diskann.md#Configure-DISKANN">DISKANN配置</a>。</p></li>
</ul>
<p>有关底层 PQ 方法的技术细节，请参阅<a href="/docs/zh/ivf-pq.md#PQ">IVF_PQ</a>。</p>
<h3 id="Search-process" class="common-anchor-header">搜索过程<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>一旦索引（磁盘上的 Vamana 图和内存中的 PQ 码）构建完成，DISKANN 将按以下方式执行 ANN 搜索：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>查询与入口点：</strong>提供一个查询向量以定位其最近邻。DISKANN 从 Vamana 图中的选定入口点开始，通常是数据集全局质心的附近节点。全局质心代表所有向量的平均值，这有助于最小化遍历图以查找所需邻居的距离。</p></li>
<li><p><strong>邻域探索：</strong>该算法利用内存中的 PQ 编码，从当前节点的边上收集潜在的邻居候选项（图中红色圆圈），以近似计算这些候选项与查询向量之间的距离。这些潜在的邻居候选项是通过 Vamana 图中的边与选定的入口点直接相连的节点。</p></li>
<li><p><strong>选择节点进行精确距离计算：</strong>从近似结果中，选取最具潜力的邻居子集（图中绿色圆圈），利用其原始未压缩向量进行精确距离评估。这需要从磁盘读取数据，可能耗时较长。DISKANN 使用两个参数来控制精度与速度之间的微妙平衡：</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>：一个控制搜索广度的比率，用于确定并行选取多少个候选邻居以探索其邻居。更大的<code translate="no">beam_width_ratio</code> 会导致更广泛的探索，可能带来更高的精度，但也会增加计算成本和磁盘I/O。光束宽度（即选取的节点数）通过以下公式确定：<code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code> 。</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: 用于缓存频繁访问的磁盘数据的内存分配比例。这种缓存有助于最大限度地减少磁盘I/O，由于数据已驻留内存中，因此可加快重复搜索的速度。</p></li>
</ul>
<p>要了解有关参数调优的更多信息，请参阅<a href="/docs/zh/diskann.md#Configure-DISKANN">DISKANN 配置</a>。</p></li>
<li><p><strong>迭代探索：</strong>搜索通过迭代方式逐步优化候选集，反复执行近似评估（使用 PQ），随后进行精确检查（使用来自磁盘的原始向量），直到找到足够数量的邻居为止。</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">在 Milvus 中启用 DISKANN<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>默认情况下，Milvus 中禁用了<strong>DISKANN，</strong>以优先保证能够轻松容纳在 RAM 中的数据集的内存索引速度。但是，如果您正在处理海量数据集，或者希望利用<strong>DISKANN 的</strong>可扩展性和 SSD 优化功能，可以轻松启用它。</p>
<p>以下是在 Milvus 中启用 DISKANN 的方法：</p>
<ol>
<li><p><strong>更新 Milvus 配置文件</strong></p>
<ol>
<li><p>定位您的 Milvus 配置文件<strong>。</strong>（有关查找此文件的详细信息，请参阅 Milvus 文档中的“配置”部分。）</p></li>
<li><p>找到<code translate="no">queryNode.enableDisk</code> 参数，并将该参数的值设置为<code translate="no">true</code> ：</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>为 DISKANN 优化存储</strong></p></li>
</ol>
<p>为确保 DISKANN 发挥最佳性能，建议将 Milvus 数据存储在高速 NVMe SSD 上。以下是针对 Milvus Standalone 部署和集群部署的操作方法：</p>
<ul>
<li><p><strong>Milvus Standalone</strong></p>
<ul>
<li><p>在 Milvus 容器内将 Milvus 数据目录挂载到 NVMe SSD 上。您可以在 `<code translate="no">docker-compose.yml</code> ` 文件中进行设置，或使用其他容器管理工具。</p></li>
<li><p>例如，如果您的 NVMe SSD 挂载在 `<code translate="no">/mnt/nvme</code>` 路径下，则需按如下方式更新 `<code translate="no">docker-compose.yml</code> ` 文件中的 `<code translate="no">volumes</code>` 部分：</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Milvus 集群</strong></p>
<ul>
<li><p>在 QueryNode 和 IndexNode 容器中，将 Milvus 数据目录挂载到 NVMe SSD 上。您可以通过容器编排配置来实现这一点。</p></li>
<li><p>通过在两种节点类型中均将数据挂载到 NVMe SSD 上，可确保搜索和索引操作均具备快速的读写速度。</p></li>
</ul></li>
</ul>
<p>完成这些更改后，请重启 Milvus 实例以使设置生效。现在，Milvus 将利用 DISKANN 的功能来处理大型数据集，提供高效且可扩展的向量搜索。</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">配置 DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>与 DISKANN 相关的参数只能通过 Milvus 配置文件（<code translate="no">milvus.yaml</code> ）进行配置：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>有关参数说明的详细信息，请参阅<a href="/docs/zh/diskann.md#DISKANN-params">DISKANN 参数</a>文档。</p>
<h2 id="DISKANN-params" class="common-anchor-header">DISKANN 参数<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>通过微调 DISKANN 的参数，您可以根据具体的数据集和搜索工作负载定制其行为，从而在速度、准确性和内存使用之间取得最佳平衡。</p>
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
    </button></h3><p>这些参数会影响 DISKANN 索引的构建方式。调整这些参数可能会影响索引大小、构建时间以及搜索质量。</p>
<div class="alert note">
<p>以下列表中的所有索引构建参数只能通过您的 Milvus 配置文件（<code translate="no">milvus.yaml</code> ）进行配置</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>取值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>控制每个数据点在 Vamana 图中可拥有的最大连接数（边数）。</p></td>
     <td><p><strong>类型</strong>：整数
<strong>范围</strong>：[1, 512]</p>
<p><strong>默认值</strong>：<code translate="no">56</code></p></td>
     <td><p>较大的数值会生成更密集的图，这可能提高召回率（找到更多相关结果），但也会增加内存占用和构建时间。
在大多数情况下，建议将该值设置在此范围内：[10, 100]。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>在索引构建过程中，此参数定义了为每个节点搜索最近邻时所使用的候选池大小。对于添加到图中的每个节点，算法都会维护一个列表，其中包含迄今为止找到的<code translate="no">search_list_size</code> 个最佳候选节点。 当该列表无法进一步优化时，邻居搜索即告终止。从这个最终候选池中，将选取排名前<code translate="no">max_degree</code> 的节点来形成最终的边。</p></td>
     <td><p><strong>类型</strong>：整数
<strong>范围</strong>：[1,<em>int_max</em>]</p>
<p><strong>默认值</strong>：<code translate="no">100</code></p></td>
     <td><p>更大的<code translate="no">search_list_size</code> 值会提高为每个节点找到真实最近邻的可能性，从而可能带来更高质量的图和更好的搜索性能（召回率）。然而，这会以索引构建时间显著延长为代价。该值应始终设置为大于或等于<code translate="no">max_degree</code> 的数值。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>控制在索引构建过程中为缓存图中频繁访问的部分所分配的内存量。</p></td>
     <td><p><strong>类型</strong>：浮点数
<strong>范围</strong>：[0.0, 0.3)</p>
<p><strong>默认值</strong>：<code translate="no">0.10</code></p></td>
     <td><p>数值越高，分配给缓存的内存越多，这会显著减少磁盘 I/O，但会消耗更多系统内存。数值越低，用于缓存的内存越少，可能增加对磁盘访问的需求。
在大多数情况下，建议将该值设置在此范围内：[0.0, 0.3)。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>控制 PQ 码（数据点的压缩表示形式）相对于未压缩数据的大小。</p></td>
     <td><p><strong>类型</strong>：浮点数
<strong>范围</strong>：(0.0, 0.25]</p>
<p><strong>默认值</strong>：<code translate="no">0.125</code></p></td>
     <td><p>较高的比率会为 PQ 码分配更大的内存比例，从而存储更多关于原始向量的信息，进而获得更准确的搜索结果。但这需要更多的内存，从而限制了处理大型数据集的能力。
 较低的比率可减少内存占用，但可能会牺牲精度，因为较小的 PQ 码保留的信息较少。这种方法适用于内存受限的场景，可能支持对更大规模的数据集进行索引。</p>
<p>在大多数情况下，建议您将该值设置在此范围内：(0.0625, 0.25]</p></td>
   </tr>
</table>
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
    </button></h3><p>这些参数会影响 DISKANN 的搜索行为。调整这些参数可能会影响搜索速度、延迟和资源使用情况。</p>
<div class="alert note">
<p>下列列表中的<code translate="no">BeamWidthRatio</code> 参数只能通过您的Milvus配置文件（<code translate="no">milvus.yaml</code> ）进行配置</p>
<p>下列列表中的<code translate="no">search_list</code> 参数只能在 SDK 的搜索参数中进行配置。</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>取值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>通过根据可用 CPU 核心数确定并行磁盘 I/O 请求的最大数量，来控制搜索过程中的并行度。</p></td>
     <td><p><strong>类型</strong>：浮点数
<strong>范围</strong>：[1, max(128 / CPU 核心数, 16)]</p>
<p><strong>默认值</strong>：<code translate="no">4.0</code></p></td>
     <td><p>较高的值会增加并行度，这可以在配备强大 CPU 和 SSD 的系统上加快搜索速度。但是，设置过高可能会导致过度的资源争用。
在大多数情况下，我们建议您将值设置在此范围内：[1.0, 4.0]。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>在搜索操作期间，该参数决定了算法在遍历图时维护的候选池大小。较大的值会增加找到真实最近邻的可能性（更高召回率），但也会增加搜索延迟。</p></td>
     <td><p><strong>类型</strong>：整数
<strong>范围</strong>：[1,<em>int_max</em>]</p>
<p><strong>默认值</strong>：<code translate="no">100</code></p></td>
     <td><p>为了在性能和准确性之间取得良好平衡，建议将此值设置为等于或略大于您希望检索的结果数量（top_k）。</p></td>
   </tr>
</table>
