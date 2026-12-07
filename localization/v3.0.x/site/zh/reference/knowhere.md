---
id: knowhere.md
summary: 在《Milvus》中了解“诺瓦”。
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>本主题将介绍 Knowhere，即 Milvus 的核心向量执行引擎。</p>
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
    </button></h2><p>Knowhere 是 Milvus 的核心向量执行引擎，集成了多个向量相似度搜索库，包括<a href="https://github.com/facebookresearch/faiss">Faiss</a>、<a href="https://github.com/nmslib/hnswlib">Hnswlib</a>和<a href="https://github.com/spotify/annoy">Annoy</a>。 Knowhere 还专为支持异构计算而设计。它能够控制在何种硬件（CPU 或 GPU）上执行索引构建和搜索请求。这也正是 Knowhere 名称的由来——它“知道”该在何处执行操作。未来的版本将支持更多类型的硬件，包括 DPU 和 TPU。</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Milvus 架构中的 Knowhere<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>下图展示了 Knowhere 在 Milvus 架构中的位置。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>最底层是系统硬件。其上层是第三方索引库。在顶层，Knowhere 通过 CGO 与索引节点和查询节点交互，CGO 允许 Go 包调用 C 代码。</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Knowhere 的优势<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>以下是 Knowhere 相较于 Faiss 的优势。</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">支持 BitsetView</h4><p>Milvus 引入了位集机制来实现“软删除”。被软删除的向量仍存在于数据库中，但在向量相似度搜索或查询过程中不会被纳入计算。</p>
<p>位集中的每个位对应一个已索引的向量。如果某个向量在位集中被标记为“1”，则表示该向量已被软删除，在向量搜索过程中将不会被纳入计算。该位集参数适用于 Knowhere 中所有公开的 Faiss 索引查询 API，包括 CPU 和 GPU 索引。</p>
<p>有关位集机制的更多信息，请参阅<a href="/docs/zh/bitset.md">bitset</a>。</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">支持多种二进制向量索引相似度度量</h4><p>Knowhere 支持<a href="/docs/zh/metric.md#HAMMING-distance">汉明（Hamming</a>）、<a href="/docs/zh/metric.md#JACCARD-distance">雅卡德（Jaccard）</a>、谷本（Tanimoto）、超结构（Superstructure）和子结构（Substructure）等相似度度量。雅卡德和谷本可用于衡量两个样本集之间的相似度，而超结构和子结构则可用于衡量化学结构的相似度。</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">支持 AVX512 指令集</h4><p>除了 Faiss 已支持的<a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>、<a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a>和<a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a> 指令集外，Knowhere 还支持<a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>，与 AVX2 相比，它可<a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">将索引构建和查询的性能提升 20% 至 30%</a>。</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">自动 SIMD 指令选择</h4><p>Knowhere 支持在任何 CPU 处理器（包括本地和云平台）上自动调用合适的 SIMD 指令（例如 SIMD SSE、AVX、 AVX2 和 AVX512）在任何 CPU 处理器（包括本地部署和云平台）上自动调用，因此用户在编译时无需手动指定 SIMD 标志（例如“-msse4”）。</p>
<p>Knowhere 是通过重构 Faiss 的代码库构建而成的。依赖 SIMD 加速的常用函数（例如相似度计算）被提取出来。 随后，针对每个函数，分别实现四个版本（即 SSE、AVX、AVX2、AVX512），并将每个版本放入单独的源文件中。接着，这些源文件会分别使用相应的 SIMD 标志进行单独编译。 因此，在运行时，Knowhere 可以根据当前的 CPU 标志自动选择最合适的 SIMD 指令，然后通过挂钩机制链接正确的函数指针。</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">其他性能优化</h4><p>阅读《<a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">Milvus：一个专为向量数据管理而设计的系统</a>》，以了解更多关于 Knowhere 性能优化的信息。</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Knowhere 代码结构<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 中的计算主要涉及向量和标量运算。Knowhere 仅处理向量索引相关的运算。</p>
<p>索引是一种独立于原始向量数据的数据结构。通常，索引过程需要四个步骤：创建索引、训练数据、插入数据以及构建索引。在某些人工智能应用中，数据集训练与向量搜索是分离的。 数据集中的数据首先经过训练，然后插入到 Milvus 这样的向量数据库中以进行相似度搜索。例如，公开数据集 sift1M 和 sift1B 将训练数据与测试数据区分开来。</p>
<p>然而，在 Knowhere 中，训练数据与搜索数据是相同的。Knowhere 会先对<a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">一个分段</a>中的所有数据进行训练，随后将所有经过训练的数据插入数据库，并为其构建索引。</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: 基类</h4><p><code translate="no">DataObj</code> 是 Knowhere 中所有数据结构的基类。`<code translate="no">Size()</code> ` 是 `<code translate="no">DataObj</code>` 中唯一的虚拟方法。`Index` 类继承自 `<code translate="no">DataObj</code> `，并包含一个名为“size_”的字段。`Index` 类还拥有两个虚拟方法——<code translate="no">Serialize()</code> 和<code translate="no">Load()</code> 。从 `<code translate="no">Index</code> ` 派生的 `<code translate="no">VecIndex</code> ` 类是所有向量索引的虚拟基类。`<code translate="no">VecIndex</code> ` 提供了包括<code translate="no">Train()</code> 、<code translate="no">Query()</code> 、<code translate="no">GetStatistics()</code> 和<code translate="no">ClearStatistics()</code> 在内的方法。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>基类</span>
  
 </span></p>
<p>上图右侧列出了其他一些索引类型。</p>
<ul>
<li><p>Faiss 索引有两个基类：<code translate="no">FaissBaseIndex</code> （用于所有浮点向量索引）和<code translate="no">FaissBaseBinaryIndex</code> （用于所有二进制向量索引）。</p></li>
<li><p><code translate="no">GPUIndex</code> 是所有 Faiss GPU 索引的基类。</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> 是所有自开发索引的基类。鉴于索引文件中仅存储向量 ID，128 维向量的文件大小可减少两个数量级。</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>：穷举搜索</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>从技术上讲，<code translate="no">IDMAP</code> 并非索引，而是用于暴力搜索。当向量插入数据库时，既不需要数据训练，也不需要构建索引。搜索将直接在已插入的向量数据上进行。</p>
<p>不过，为了保持代码的一致性，<code translate="no">IDMAP</code> 也继承了<code translate="no">VecIndex</code> 类及其所有虚拟接口。<code translate="no">IDMAP</code> 的使用方式与其他索引相同。</p>
<h4 id="IVF-indices" class="common-anchor-header">IVF 索引</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>IVF（倒排文件）索引是最常用的索引类型。<code translate="no">IVF</code> 类继承自<code translate="no">VecIndex</code> 和<code translate="no">FaissBaseIndex</code> ，并进一步扩展为<code translate="no">IVFSQ</code> 和<code translate="no">IVFPQ</code> 。<code translate="no">GPUIVF</code> 类继承自<code translate="no">GPUIndex</code> 和<code translate="no">IVF</code> 。随后，<code translate="no">GPUIVF</code> 类进一步扩展为<code translate="no">GPUIVFSQ</code> 和<code translate="no">GPUIVFPQ</code> 。</p>
<p><code translate="no">IVFSQHybrid</code> 是一种自主研发的混合索引。粗略量化器在GPU上运行，而桶内搜索则在CPU上进行。此类索引通过利用GPU的计算能力，可减少CPU与GPU之间的内存复制操作。<code translate="no">IVFSQHybrid</code> 与<code translate="no">GPUIVFSQ</code> 具有相同的召回率，但性能更优。</p>
<p>二进制索引的基类结构相对简单。<code translate="no">BinaryIDMAP</code> 和<code translate="no">BinaryIVF</code> 分别继承自<code translate="no">FaissBaseBinaryIndex</code> 和<code translate="no">VecIndex</code> 。</p>
<h4 id="Third-party-indices" class="common-anchor-header">第三方索引</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>第三方索引</span>
  
 </span></p>
<p>目前，除 Faiss 之外，仅支持两种类型的第三方索引：基于树的索引<code translate="no">Annoy</code> 和基于图的索引<code translate="no">HNSW</code> 。这两种常见且使用频繁的第三方索引均继承自<code translate="no">VecIndex</code> 。</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">向 Knowhere 添加索引<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>若要向 Knowhere 添加新索引，首先可参考现有索引：</p>
<ul>
<li><p>要添加基于量化的索引，请参考<code translate="no">IVF_FLAT</code> 。</p></li>
<li><p>若要添加基于图的索引，请参阅<code translate="no">HNSW</code> 。</p></li>
<li><p>若要添加基于树的索引，请参阅<code translate="no">Annoy</code> 。</p></li>
</ul>
<p>在引用现有索引后，您可以按照以下步骤向 Knowhere 添加新索引。</p>
<ol>
<li><p>在<code translate="no">IndexEnum</code> 中添加新索引的名称。数据类型为字符串。</p></li>
<li><p>在文件<code translate="no">ConfAdapter.cpp</code> 中为新索引添加数据验证检查。验证检查主要是为了验证数据训练和查询的参数。</p></li>
<li><p>为新索引创建一个新文件。新索引的基类应包含 `<code translate="no">VecIndex</code>`，并实现 `<code translate="no">VecIndex</code>` 的必要虚拟接口。</p></li>
<li><p>在<code translate="no">VecIndexFactory::CreateVecIndex()</code> 中添加新索引的构建逻辑。</p></li>
<li><p>在<code translate="no">unittest</code> 目录下添加单元测试。</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">下一步<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>在了解了 Knowhere 在 Milvus 中的工作原理后，您可能还想：</p>
<ul>
<li><p>了解<a href="/docs/zh/index.md">Milvus 支持的各种索引类型</a>。</p></li>
<li><p>了解<a href="/docs/zh/bitset.md">位集机制</a>。</p></li>
<li><p>了解<a href="/docs/zh/data_processing.md">数据</a>在 Milvus 中的<a href="/docs/zh/data_processing.md">处理方式</a>。</p></li>
</ul>
