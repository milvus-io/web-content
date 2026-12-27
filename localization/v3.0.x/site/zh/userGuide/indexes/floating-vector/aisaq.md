---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ 是一种基于磁盘的向量索引，它在 DISKANN 的基础上进行了扩展，能够处理规模达数十亿的数据集，且不会超过内存限制。与将压缩向量保存在内存中的
  DISKANN 不同，AISAQ 将所有数据存储在磁盘上，并提供两种模式来平衡性能与存储成本。
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ 是一种基于磁盘的向量索引，它在<a href="/docs/zh/diskann.md">DISKANN 的</a>基础上进行了扩展，能够以最小的 DRAM 占用量处理数十亿级的数据集。</p>
<p>与将压缩向量保存在内存中的 DISKANN 不同，AISAQ 采用“近零 DRAM 架构”设计，这意味着所有数据结构都存储在 SSD 上。</p>
<p>AISAQ 支持使用标准服务器运行超大规模数据库，同时提供多种运行模式以平衡性能与存储成本。</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">AISAQ 的工作原理<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>上图对比了<strong>DISKANN</strong>、<strong>AISAQ-Performance</strong> 和<strong>AISAQ-Scale</strong> 的存储布局，展示了数据（原始向量、边列表和 PQ 码）在 RAM 和磁盘之间的分布情况。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ 与 DISKANN</span> </span>对比<span class="img-wrapper">
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">基础知识：DISKANN 回顾<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>在 DISKANN 中，原始向量和边列表存储在磁盘上，而 PQ 压缩向量则保存在内存（DRAM）中。</p>
<p>当 DISKANN 遍历到某个节点（例如<em>向量 0</em>）时：</p>
<ul>
<li><p>它会从磁盘加载原始向量（<strong>raw_vector_0</strong>）及其边列表（<strong>edgelist_0</strong>）。</p></li>
<li><p>边列表指示接下来要访问哪些邻居（本例中为节点 2、3 和 5）。</p></li>
<li><p>原始向量用于计算与查询向量的精确距离，以进行排序。</p></li>
<li><p>内存中的 PQ 数据用于近似距离过滤，以指导下一次遍历。</p></li>
</ul>
<p>由于 PQ 数据已缓存于 DRAM 中，每次访问节点仅需一次磁盘 I/O，从而在适度的内存占用下实现了较高的查询速度。</p>
<p>有关这些组件和参数的详细说明，请参阅<a href="/docs/zh/diskann.md">DISKANN</a>。</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">AISAQ 工作模式<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ 提供两种操作模式，以满足两种不同的用例：</p>
<p>性能模式：针对需要大规模低延迟和高吞吐量的应用进行了优化，例如在线语义搜索。</p>
<p>规模模式：针对延迟限制较宽松的应用程序（如 RAG 和离线语义搜索）进行了优化，同时支持以经济高效的方式将数据集扩展至超大规模。</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">AISAQ-性能模式</h4><p><strong>AISAQ-性能模式通过</strong>将 PQ 数据从内存迁移至磁盘，同时借助数据共置和冗余机制保持较低的 IOPS，从而实现“近零 DRAM 占用”。</p>
<ul>
<li><p>每个节点的原始向量、边列表及其邻居的 PQ 数据都共同存储在磁盘上。</p></li>
<li><p>这种布局确保访问一个节点（例如向量 0）仍只需一次磁盘 I/O。</p></li>
<li><p>由于 PQ 数据以冗余方式存储在多个节点附近，索引文件大小会显著增加，从而占用更多的磁盘空间。</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">AISAQ-scale 模式</h4><p><strong>AISAQ-scale</strong>专注于在满足目标应用程序性能要求的同时，减少磁盘空间的使用。</p>
<p>在此模式下：</p>
<ul>
<li><p>PQ 数据单独存储在磁盘上，且不进行冗余存储。</p></li>
<li><p>这种设计虽能最大限度地减小索引大小，但会导致在图遍历过程中产生更多的 I/O 操作。</p></li>
<li><p>为缓解 IOPS 开销，AISAQ 引入了两项优化：</p>
<ul>
<li><p>一种重排算法，该算法按优先级对 PQ 向量进行排序，以提升数据局部性。</p></li>
<li><p>位于 DRAM 中的 PQ 缓存（pq_read_page_cache_size），用于缓存频繁访问的 PQ 数据。</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">配置示例<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">AISAQ 参数<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ 继承了 DISKANN 的一些参数——<code translate="no">max_degree</code> 、<code translate="no">search_list_size</code> 和<code translate="no">pq_code_budget_gb_ratio</code> 。</p>
<p>与 DiskANN 不同，AISAQ 仅支持 PQ 导航，而不支持 DiskANN 提供的 RABITQ 导航编解码器。</p>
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
    </button></h3><p>这些参数会影响 AISAQ 索引的构建方式。调整这些参数可能会影响索引大小、构建时间以及搜索质量。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>控制每个数据点在 Vamana 图中可拥有的最大连接数（边数）。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1, 512]</p><p><strong>默认值</strong>：<code translate="no">56</code></p></td>
     <td><p>较大的数值会生成更密集的图，这可能提高召回率（找到更多相关结果），但也会增加内存占用和构建时间。在大多数情况下，建议将该值设置在 [10, 100] 范围内。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>在索引构建过程中，此参数定义了为每个节点搜索最近邻时所使用的候选池大小。对于添加到图中的每个节点，算法都会维护一个包含 search_list_size 个迄今为止找到的最佳候选节点的列表。 当该列表无法进一步优化时，邻居搜索即告终止。从这个最终候选池中，将选取度数最高的 max_degree 个节点来形成最终的边。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1, 512]</p><p><strong>默认值</strong>：<code translate="no">100</code></p></td>
     <td><p>较大的 search_list_size 值会提高找到每个节点真实最近邻的可能性，从而可能带来更高质量的图和更好的搜索性能（召回率）。但这会以索引构建时间显著延长为代价。该参数应始终设置为大于或等于 max_degree 的值。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>每个索引节点内联存储的 PQ 向量数量（在访问节点时读取，以减少 I/O）</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[0,<em>max_degree</em>]</p><p><strong>默认值</strong>：<code translate="no">-1</code></p></td>
     <td><p><code translate="no">inline_pq</code> 的数值越高，性能越好，但占用的磁盘空间也越大。</p><p>对于处于扩展模式的 AISAQ，请将<code translate="no">inline_pq</code> 设置为 0。</p><p>将<code translate="no">inline_pq</code> 设为-1，可自动用PQ向量填充索引中任何未使用的空间，从而进一步优化AISAQ在缩放模式下的性能。</p><p>对于处于性能模式的 AISAQ，请将<code translate="no">inline_pq</code> 设置为<em>max_degree</em>。</p><p><code translate="no">inline_pq</code> 0 到<em>max_degree</em>之间的设置可在性能和磁盘空间消耗之间实现可调节的平衡。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>重新排列 PQ 向量数据结构，以提高数据局部性并减少搜索过程中的磁盘访问（在性能模式下被忽略）。</p></td>
     <td><p><strong>类型</strong>：布尔值</p><p><strong>范围</strong>：[true, false]</p><p><strong>默认值</strong>：<code translate="no">true</code></p></td>
     <td><p>当值为 true 时，可在仅轻微增加内存占用和索引构建时间的情况下，减少搜索过程中的 I/O 操作。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>用于优化搜索入口点选择的候选入口点数量。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[0, 1000]</p><p><strong>默认值</strong>：<code translate="no">100</code></p></td>
     <td><p>较高的数值可通过从更接近的入口点开始搜索来缩短搜索时间。</p><p>对于大型数据段，请设置较高的数值（例如，对于 1000 万向量及以上的向量，请使用 1000）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>控制 PQ 码（数据点的压缩表示形式）相对于未压缩数据的大小。</p></td>
     <td><p><strong>类型</strong>：浮点数</p><p><strong>范围</strong>：(0.0, 0.25]</p><p><strong>默认值</strong>：<code translate="no">0.125</code></p></td>
     <td><p>比率越高，搜索结果越准确，能更有效地存储原始向量的信息，但会增加搜索过程中的计算复杂度。</p><p>在大多数情况下，建议将该值设置在此范围内：(0.0417, 0.25]。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>控制索引中存储的高精度向量（用于重新排序）的PQ码大小，相对于未压缩数据的大小。</p></td>
     <td><p><strong>类型</strong>：浮点数</p><p><strong>范围</strong>：[0, 0.25]</p><p><strong>默认值</strong>：<code translate="no">0.25</code></p></td>
     <td><p>默认值为 0.25 时，向量将被量化为原始大小的 25%（4 倍压缩），在精度影响相对较小的情况下减少了磁盘占用空间。</p><p>将值设为 0，可在磁盘索引中存储全精度向量以供重新排序。较大的值可提供更高的召回率，但会增加磁盘占用空间。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>DRAM 中 PQ 向量缓存的大小（以字节为单位）。PQ 向量缓存会在索引加载期间加载，并在搜索过程中用于减少 I/O 操作（在性能模式下被忽略）。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[0, 1073741824]</p><p><strong>默认值</strong>：<code translate="no">0</code></p></td>
     <td><p>更大的缓存可提升查询性能，但会增加 DRAM 占用。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>用于从磁盘读取 PQ 向量的 I/O 引擎。该设置在加载索引时生效。</p></td>
     <td><p><strong>类型</strong>：字符串</p><p><strong>选项</strong>：<code translate="no">aio</code> ，<code translate="no">uring</code></p><p><strong>默认值</strong>：<code translate="no">aio</code></p></td>
     <td><p>保留默认值（<code translate="no">aio</code> ）。目前仅默认的<code translate="no">aio</code> 引擎处于活动状态；<code translate="no">uring</code> 保留供将来使用。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>控制用于缓存频繁访问的索引节点的DRAM容量</p><p>该缓存会在索引加载期间加载，并在搜索过程中使用以减少 I/O 操作。</p></td>
     <td><p><strong>类型</strong>：浮点数</p><p><strong>范围</strong>：[0.0, 0.3)</p><p><strong>默认值</strong>：<code translate="no">0</code></p></td>
     <td><p>数值越高，分配给缓存的内存越多，虽然能减少磁盘 I/O，但会消耗更多系统内存。数值越低，用于缓存的内存越少，可能增加对磁盘访问的需求。</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">索引搜索参数<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>这些参数会影响 AISAQ 的搜索方式。调整这些参数可能会影响搜索速度、延迟和资源使用情况。</p>
<table>
   <tr>
     <th><p>参数</p></th>
     <th><p>描述</p></th>
     <th><p>取值范围</p></th>
     <th><p>调优建议</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>在搜索操作期间，该参数决定了算法在遍历图时所维护的候选集大小。较大的数值会提高找到真实最近邻的概率（召回率更高），但也会增加搜索延迟。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[topk, int32_max]</p><p><strong>默认值</strong>：<code translate="no">16</code></p></td>
     <td><p>为了在性能和准确性之间取得良好平衡，建议将此值设置为等于或略大于您希望检索的结果数（top_k）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>通过确定读取索引节点的最大并行磁盘 I/O 请求数，来控制搜索过程中的并行度。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1, 16]</p><p><strong>默认值</strong>：<code translate="no">2</code></p></td>
     <td><p>较高的数值会提高并行度，这可以在配备强大 CPU 和 SSD 的系统上加快搜索速度。但是，如果设置过高，可能会导致过度的资源争用。</p><p>在大多数情况下，建议将该值设置为 2。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>通过确定读取相邻 PQ 向量组时并行磁盘 I/O 请求的最大数量，来控制搜索过程中的并行度（在性能模式下被忽略）。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[1, 4]，且必须小于等于<em>beamwidth</em></p><p><strong>默认值</strong>：<code translate="no">1</code></p></td>
     <td><p>较高的数值会提高并行度，这可以在配备强大 CPU 和 SSD 的系统上加快搜索速度。但是，如果设置过高，可能会导致过度的资源争用，因为每个相邻的 PQ 向量组最多可能包含 max_degree 个向量。</p><p>在大多数情况下，建议将该值设为 1。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>每个搜索线程在DRAM中的PQ读取缓存大小（字节）。它缓存包含PQ向量的频繁访问数据页（在性能模式下被忽略，且仅当rearrange为true时适用）。</p><p>PQ 读取缓存内存可在所有 AISAQ 段之间复用。</p></td>
     <td><p><strong>类型</strong>：整数</p><p><strong>范围</strong>：[0, 33554432]</p><p><strong>默认值</strong>：<code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>更大的缓存可提高查询性能，但会增加 DRAM 占用量。</p><p>建议值范围为：小型分段（100 万个向量）为 2 MiB，中型分段（5000 万个向量）为 5 MiB，大型分段（2.5 亿个向量）为 10 MiB。</p></td>
   </tr>
</table>
