---
id: product_faq.md
summary: 了解有关全球最先进的向量数据库的常见问题解答。
title: 产品常见问题
---
<h1 id="Product-FAQ" class="common-anchor-header">产品常见问题<button data-href="#Product-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="How-much-does-Milvus-cost" class="common-anchor-header">Milvus 的价格是多少？</h4><p>Milvus 是一个 100% 免费的开源项目。</p>
<p>若将 Milvus 用于生产环境或分发，请遵守<a href="http://www.apache.org/licenses/LICENSE-2.0">Apache 2.0 许可证</a>。</p>
<p>Milvus 的开发公司 Zilliz 还为那些不想自行构建和维护分布式实例的用户提供该平台的完全托管云版本。<a href="https://zilliz.com/cloud">Zilliz Cloud</a>会自动维护数据可靠性，并允许用户按实际使用量付费。</p>
<h4 id="Does-Milvus-support-non-x86-architectures" class="common-anchor-header">Milvus 是否支持非 x86 架构？</h4><p>是的，Milvus 同时支持 x86 和 ARM 架构。通过 Docker 镜像、RPM/DEB 软件包以及 Milvus Lite 等多种部署选项，均可支持 ARM64 架构。</p>
<p>对于 x86 平台，为获得最佳性能，您的 CPU 应支持以下任一指令集：SSE4.2、AVX、AVX2、AVX512。对于 ARM 平台，Milvus 可在基于 ARM64 的处理器上运行，包括 Apple M1/M2 芯片及其他 ARM64 系统。</p>
<h4 id="Where-does-Milvus-store-data" class="common-anchor-header">Milvus 将数据存储在何处？</h4><p>Milvus 处理两种类型的数据：插入数据和元数据。</p>
<p>插入数据（包括向量数据、标量数据和Collection特定Schema）以增量日志的形式存储在持久化存储中。 Milvus 支持多种对象存储后端，包括<a href="https://min.io/">MinIO</a>、<a href="https://aws.amazon.com/s3/?nc1=h_ls">AWS S3</a>、<a href="https://cloud.google.com/storage?hl=en#object-storage-for-companies-of-all-sizes">Google Cloud Storage</a>(GCS)、<a href="https://azure.microsoft.com/en-us/products/storage/blobs">Azure Blob Storage</a>、<a href="https://www.alibabacloud.com/product/object-storage-service">阿里云 OSS</a> 以及<a href="https://www.tencentcloud.com/products/cos">腾讯云对象存储</a>(COS)。</p>
<p>元数据在 Milvus 内部生成。每个 Milvus 模块都有其自身的元数据，这些元数据存储在 etcd 中。</p>
<h4 id="Why-is-there-no-vector-data-in-etcd" class="common-anchor-header">为什么 etcd 中没有向量数据？</h4><p>etcd 存储 Milvus 模块的元数据；MinIO 存储实体。</p>
<h4 id="Does-Milvus-support-inserting-and-searching-data-simultaneously" class="common-anchor-header">Milvus 是否支持同时插入和搜索数据？</h4><p>是的。插入操作和查询操作由两个相互独立的模块分别处理。从客户端的角度来看，当插入的数据进入消息队列时，插入操作即告完成。但是，在插入的数据加载到查询节点之前，无法进行搜索。 对于包含增量数据的增长型分段，即使分段大小未达到索引构建阈值（计算公式为<code translate="no">dataCoord.segment.maxSize</code> ×<code translate="no">dataCoord.segment.sealProportion</code> ），Milvus 也会自动构建临时索引以确保高效的搜索性能。您可以通过<a href="https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml#L440">Milvus 配置文件中的配置</a>参数<code translate="no">queryNode.segcore.interimIndex.enableIndex</code> 控制此行为——将其设置为<code translate="no">true</code> 可启用临时索引（默认），而设置为<code translate="no">false</code> 则禁用该功能。</p>
<h4 id="Can-vectors-with-duplicate-primary-keys-be-inserted-into-Milvus" class="common-anchor-header">是否可以将主键重复的向量插入到 Milvus 中？</h4><p>可以。标准的<a href="/docs/zh/v2.6.x/insert-update-delete.md">插入操作</a>不会检查主键是否已存在。插入一个主键已存在的实体可能会创建另一个具有相同主键的实体。</p>
<h4 id="When-vectors-with-duplicate-primary-keys-are-inserted-does-Milvus-treat-it-as-an-update-operation" class="common-anchor-header">当插入主键重复的向量时，Milvus 会将其视为更新操作吗？</h4><p>标准插入操作会添加一个新实体。若要根据主键更新现有实体，请使用<a href="/docs/zh/v2.6.x/upsert-entities.md">upsert 操作</a>。</p>
<p>若要排查Collection中已存在的重复键，请参阅《<a href="/docs/zh/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">如何识别主键重复的实体？</a>》。</p>
<h4 id="What-is-the-maximum-length-of-self-defined-entity-primary-keys" class="common-anchor-header">自定义实体主键的最大长度是多少？</h4><p>实体主键必须为非负的 64 位整数。</p>
<h4 id="What-is-the-maximum-amount-of-data-that-can-be-added-per-insert-operation" class="common-anchor-header">每次插入操作最多可添加多少数据？</h4><p>每次插入操作的大小不得超过 1,024 MB。这是 gRPC 设定的限制。</p>
<h4 id="Does-collection-size-impact-query-performance-when-searching-in-a-specific-partition" class="common-anchor-header">在特定分区中搜索时，Collection大小会影响查询性能吗？</h4><p>不会。如果为搜索指定了分区，Milvus 只会搜索指定的分区。</p>
<h4 id="Does-Milvus-need-to-load-the-entire-collection-when-partitions-are-specified-for-a-search" class="common-anchor-header">当为搜索指定分区时，Milvus 是否需要加载整个 Collection？</h4><p>这取决于搜索所需的数据。所有可能出现在搜索结果中的分区都必须在搜索前加载完毕。</p>
<ul>
<li>例如，如果您只想搜索特定的分区，则无需加载所有分区。请调用 `<code translate="no">load_partition()</code> ` 加载目标分区<em>，然后在</em>`<code translate="no">search()</code> ` 方法调用中指定分区。</li>
<li>若要搜索所有分区，请调用 `<code translate="no">load_collection()</code> ` 来加载包含所有分区的整个 Collection。</li>
<li>如果在搜索前未能加载 Collection 或特定分区，Milvus 将返回错误。</li>
</ul>
<h4 id="Can-indexes-be-created-after-inserting-vectors" class="common-anchor-header">在插入向量后可以创建索引吗？</h4><p>可以。如果之前已通过<code translate="no">create_index()</code> 为 Collection 构建过索引，Milvus 会自动为后续插入的向量构建索引。但是，Milvus 只有在新插入的向量填满整个分段后，且新创建的索引文件与之前的索引文件分离时，才会构建索引。</p>
<h4 id="How-are-the-FLAT-and-IVFFLAT-indexes-different" class="common-anchor-header">FLAT 索引和 IVF_FLAT 索引有何区别？</h4><p>IVF_FLAT 索引将向量空间划分为列表聚类。在默认列表值 16,384 的情况下，Milvus 会比较目标向量与所有 16,384 个聚类的质心之间的距离，以返回目标向量最近的聚类。 随后，Milvus 会比较目标向量与所选簇中各向量之间的距离，以获取最近的向量。与 IVF_FLAT 不同，FLAT 会直接比较目标向量与其他其他向量之间的距离。</p>
<p>当向量总数大致等于 nlist 时，IVF_FLAT 与 FLAT 在计算需求和搜索性能方面几乎没有差异。但是，当向量数量超过 nlist 的两倍或更多时，IVF_FLAT 便开始展现出性能优势。</p>
<p>有关更多信息，请参阅<a href="/docs/zh/v2.6.x/index.md">“向量索引”</a>。</p>
<h4 id="How-does-Milvus-flush-data" class="common-anchor-header">Milvus 如何刷新数据？</h4><p>当插入的数据被写入消息队列时，Milvus会返回成功。但此时数据尚未写入磁盘。随后，Milvus的数据节点会将消息队列中的数据作为增量日志写入持久化存储。如果调用<code translate="no">flush()</code> ，则会强制数据节点立即将消息队列中的所有数据写入持久化存储。</p>
<h4 id="What-is-normalization-Why-is-normalization-needed" class="common-anchor-header">什么是归一化？为什么需要归一化？</h4><p>归一化是指将向量转换为范数等于 1 的过程。如果使用内积来计算向量相似度，则必须对向量进行归一化。归一化后，内积即等于余弦相似度。</p>
<p>更多信息请参见<a href="https://en.wikipedia.org/wiki/Unit_vector">维基百科</a>。</p>
<h4 id="Why-do-Euclidean-distance-L2-and-inner-product-IP-return-different-results" class="common-anchor-header">为什么欧几里得距离（L2）和内积（IP）会返回不同的结果？</h4><p>对于归一化向量，欧几里得距离（L2）在数学上等同于内积（IP）。如果这些相似度度量返回的结果不同，请检查您的向量是否已归一化</p>
<h4 id="Is-there-a-limit-to-the-total-number-of-collections-and-partitions-in-Milvus" class="common-anchor-header">Milvus 中 Collections 和分区的总数是否有上限？</h4><p>有。在一个 Milvus 实例中，最多可创建 65,535 个 Collection。在计算现有 Collection 数量时，Milvus 会统计所有包含分片和分区的 Collection。</p>
<p>例如，假设您已经创建了 100 个 Collection，其中 60 个 Collection 包含 2 个分片和 4 个分区，其余 40 个 Collection 包含 1 个分片和 12 个分区。当前 Collection 数量可按以下方式计算：</p>
<pre><code translate="no">60 * 2 * 4 + 40 * 1 * 12 = 960
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-do-I-get-fewer-than-k-vectors-when-searching-for-topk-vectors" class="common-anchor-header">为什么在搜索<code translate="no">topk</code> 向量时，得到的向量数量少于k个？</h4><p>在 Milvus 支持的索引中，IVF_FLAT 和 IVF_SQ8 实现了 k-means 聚类方法。数据空间被划分为<code translate="no">nlist</code> 个聚类，插入的向量会被分配到这些聚类中。 随后，Milvus会选取<code translate="no">nprobe</code> 个最近的聚类，并比较目标向量与所选聚类中所有向量之间的距离，从而返回最终结果。</p>
<p>如果<code translate="no">nlist</code> 和<code translate="no">topk</code> 较大，而 nprobe 较小，则 nprobe 个聚类中的向量数量可能小于<code translate="no">k</code> 。因此，在搜索<code translate="no">topk</code> 个最近向量时，返回的向量数量将小于<code translate="no">k</code> 。</p>
<p>为避免这种情况，请尝试将<code translate="no">nprobe</code> 设得更大，并将<code translate="no">nlist</code> 和<code translate="no">k</code> 设得更小。</p>
<p>有关更多信息，请参阅<a href="/docs/zh/v2.6.x/index.md">“向量索引”</a>。</p>
<h4 id="What-is-the-maximum-vector-dimension-supported-in-Milvus" class="common-anchor-header">Milvus 支持的最大向量维度是多少？</h4><p>默认情况下，Milvus 可以管理最多 32,768 维的向量。您可以增加<code translate="no">Proxy.maxDimension</code> 的值，以支持更高维度的向量。</p>
<h4 id="Does-Milvus-support-Apple-M1-CPU" class="common-anchor-header">Milvus 是否支持 Apple M1 CPU？</h4><p>是的，Milvus 支持 Apple M1/M2 CPU 及其他 Apple Silicon 处理器。通过 Docker 镜像、RPM/DEB 软件包以及 Milvus Lite，可实现对 ARM64 的支持，使其与包括 M1、M2 及更新处理器在内的 Apple Silicon 芯片兼容。</p>
<h4 id="What-data-types-does-Milvus-support-on-the-primary-key-field" class="common-anchor-header">Milvus 在主键字段上支持哪些数据类型？</h4><p>在当前版本中，Milvus 同时支持 INT64 和字符串。</p>
<h4 id="Is-Milvus-scalable" class="common-anchor-header">Milvus 是否具备可扩展性？</h4><p>是的。您可以通过 Kubernetes 上的 Helm Chart 部署包含多个节点的 Milvus 集群。更多操作指南请参阅《<a href="/docs/zh/v2.6.x/scaleout.md">扩展指南》</a>。</p>
<h4 id="What-are-growing-segment-and-sealed-segment" class="common-anchor-header">什么是增长分段和密封分段？</h4><p>当收到搜索请求时，Milvus 会同时搜索增量数据和历史数据。 增量数据是指最近的更新，它们存储在增长分段中。这些数据在达到阈值前会先缓存于内存中，随后才会持久化到对象存储，并为其构建更高效的索引；而历史数据则是较早之前的更新，它们位于已持久化到对象存储的密封分段中。 增量数据和历史数据共同构成了完整的搜索数据集。这种设计使得任何导入 Milvus 的数据都能立即被搜索到。对于 Milvus Distributed，还有更复杂的因素决定刚导入的记录何时会出现在搜索结果中。有关这方面的更多细节，请参阅<a href="https://milvus.io/docs/tune_consistency.md">一致性级别</a>。</p>
<h4 id="Is-Milvus-available-for-concurrent-search" class="common-anchor-header">Milvus 是否支持并发搜索？</h4><p>是的。对于针对同一 Collection 的查询，Milvus 会并行搜索增量数据和历史数据。但针对不同 Collection 的查询则按顺序进行。由于历史数据可能是一个极其庞大的数据集，因此对历史数据的搜索相对耗时，实际上也是按顺序执行的。</p>
<h4 id="Why-does-the-data-in-MinIO-remain-after-the-corresponding-collection-is-dropped" class="common-anchor-header">为什么在删除相应的 Collection 后，MinIO 中的数据仍然保留？</h4><p>MinIO 中的数据设计上会保留一段时间，以便于数据回滚。</p>
<h4 id="Does-Milvus-support-message-engines-other-than-Pulsar" class="common-anchor-header">Milvus 是否支持 Pulsar 以外的其他消息引擎？</h4><p>支持。Milvus 2.1.0 支持 Kafka。</p>
<h4 id="Whats-the-difference-between-a-search-and-a-query" class="common-anchor-header">搜索和查询有什么区别？</h4><p>在 Milvus 中，向量相似度搜索是基于相似度计算和向量索引加速来检索向量的。与向量相似度搜索不同，向量查询是通过基于布尔表达式的标量过滤来检索向量的。 布尔表达式会对标量字段或主键字段进行过滤，并检索所有符合过滤条件的结果。在查询过程中，既不涉及相似度度量，也不涉及向量索引。</p>
<h4 id="Why-does-a-float-vector-value-have-a-precision-of-7-decimal-digits-in-Milvus" class="common-anchor-header">为什么在 Milvus 中，浮点向量值的精度为 7 位小数？</h4><p>Milvus 支持将向量存储为 Float32 数组。Float32 值的精度为 7 位小数。即使是 Float64 值（例如 1.3476964684980388），Milvus 也会将其存储为 1.347696。 因此，当您从 Milvus 中检索此类向量时，Float64 值的精度会丢失。</p>
<h4 id="How-does-Milvus-handle-vector-data-types-and-precision" class="common-anchor-header">Milvus 如何处理向量数据类型和精度？</h4><p>Milvus 支持 Binary、Float32、Float16 和 BFloat16 向量类型。</p>
<ul>
<li>二进制向量：将二进制数据存储为 0 和 1 的序列，用于图像处理和信息检索。</li>
<li>Float32 向量：默认存储方式，精度约为 7 位小数。即使是 Float64 值也会以 Float32 的精度进行存储，这可能导致在检索时出现精度损失。</li>
<li>Float16 和 BFloat16 向量：精度较低，但内存占用更少。Float16 适用于带宽和存储资源受限的应用场景，而 BFloat16 在范围和效率之间取得了平衡，常用于深度学习中，可在不显著影响精度的前提下降低计算需求。</li>
</ul>
<h4 id="Does-Milvus-support-specifying-default-values-for-scalar-or-vector-fields" class="common-anchor-header">Milvus 是否支持为标量或向量字段指定默认值？</h4><p>目前，Milvus 2.4.x 不支持为标量或向量字段指定默认值。该功能计划在未来版本中实现。</p>
<h4 id="Is-storage-space-released-right-after-data-deletion-in-Milvus" class="common-anchor-header">在 Milvus 中删除数据后，存储空间会立即释放吗？</h4><p>不会，在 Milvus 中删除数据后，存储空间不会立即释放。尽管删除数据会将实体标记为“逻辑删除”，但实际空间可能不会立即被释放。原因如下：</p>
<ul>
<li><strong>数据压缩</strong>：Milvus 会在后台自动对数据进行压缩。该过程会将较小的数据段合并为较大的数据段，并移除逻辑上已删除的数据（已标记为待删除的实体）或已超过生存时间 (TTL) 的数据。然而，压缩过程会在生成新数据段的同时，将旧数据段标记为“已丢弃”。</li>
<li><strong>垃圾回收</strong>：一个名为“垃圾回收”（GC）的独立进程会定期移除这些“已丢弃”的数据段，从而释放它们所占用的存储空间。这确保了存储空间的高效利用，但可能会导致删除操作与空间回收之间存在轻微延迟。</li>
</ul>
<h4 id="Can-I-see-inserted-deleted-or-upserted-data-immediately-after-the-operation-without-waiting-for-a-flush" class="common-anchor-header">操作完成后，是否无需等待刷新即可立即查看已插入、已删除或已更新（upsert）的数据？</h4><p>可以。在 Milvus 中，由于其存储与计算解耦的架构，数据可见性并不直接与刷新操作相关联。您可以通过一致性级别来管理数据的可读性。</p>
<p>选择一致性级别时，请权衡一致性与性能之间的取舍。对于需要立即可见的操作，请使用“强”一致性级别；若需更快的写入速度，则优先选择较弱的一致性级别（数据可能无法立即可见）。更多信息请参阅《<a href="/docs/zh/v2.6.x/tune_consistency.md">一致性</a>》。</p>
<h4 id="After-enabling-the-partition-key-feature-what-is-the-default-value-of-numpartitions-in-Milvus-and-why" class="common-anchor-header">启用 Partition Key 功能后，Milvus 中 `<code translate="no">num_partitions</code> ` 的默认值是多少？原因是什么？</h4><p>启用 Partition Key 功能后，Milvus 中 `<code translate="no">num_partitions</code> ` 的默认值设置为 `<code translate="no">16</code>`。选择此默认值是出于稳定性和性能的考虑。您可以通过在 `<code translate="no">create_collection</code> ` 函数中指定该值，根据需要调整 `<code translate="no">num_partitions</code> ` 的数值。</p>
<h4 id="Is-there-a-maximum-length-limit-for-scalar-filtering-expressions" class="common-anchor-header">标量过滤表达式是否有最大长度限制？</h4><p>是的，标量过滤表达式的最大长度受 RPC 传输限制的约束，该限制在<code translate="no">milvus.yaml</code> 配置文件中定义。具体而言，该限制由 proxy 部分下的<code translate="no">serverMaxRecvSize</code> 参数设定：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>默认情况下，每个 RPC 请求的最大大小为 64MB。因此，为了确保处理成功，过滤表达式的长度必须小于此限制。</p>
<h4 id="When-performing-a-bulk-vector-search-how-many-vectors-can-be-specified-at-once-Is-there-a-limit" class="common-anchor-header">进行批量向量搜索时，一次可以指定多少个向量？是否有上限？</h4><p>是的，批量向量搜索中可指定的向量数量受 RPC 传输大小的限制，该大小在<code translate="no">milvus.yaml</code> 配置文件中定义。此限制由 proxy 部分下的<code translate="no">serverMaxRecvSize</code> 参数决定：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>默认情况下，每个 RPC 请求的最大大小为 64MB。因此，输入向量的总大小（包括其维度数据和元数据）必须小于此限制，以确保成功执行。</p>
<h4 id="How-can-I-get-all-the-unique-value-of-a-given-scalar-field-from-a-collection" class="common-anchor-header">如何从Collection中获取给定标量字段的所有唯一值？</h4><p>目前尚无直接方法实现此功能。作为变通方案，我们建议使用 query_iterator 检索特定字段的所有值，然后手动进行去重。我们计划在 Milvus 2.6 中直接支持此功能。query_iterator 的使用示例：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># set up iterator</span>
iterator = client.query_iterator(
    collection_name=<span class="hljs-string">&quot;demo_collection&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;target&quot;</span>]
)
<span class="hljs-comment"># do iteration and store target values into value_set </span>
value_set = <span class="hljs-built_in">set</span>()
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    res = iterator.<span class="hljs-built_in">next</span>()
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(res) == <span class="hljs-number">0</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;query iteration finished, close&quot;</span>)
        iterator.close()
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(res)):
        value_set.add(res[i][<span class="hljs-string">&quot;target&quot;</span>])

<span class="hljs-comment"># value_set will contain unique values for target column    </span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-are-the-limitations-of-using-dynamic-fields-For-example-are-there-size-limits-modification-methods-or-indexing-restrictions" class="common-anchor-header">使用 Dynamic Field 有哪些限制？例如，是否有大小限制、修改方法或索引限制？</h4><p>Dynamic Field 在内部通过 JSON 字段表示，大小上限为 65,536 字节。它们支持 upsert 操作，允许您添加或更新字段。但是，截至 Milvus 2.5.1 版本，Dynamic Field 尚不支持索引。未来版本将引入对 JSON 字段添加索引的支持。</p>
<h4 id="Does-Milvus-support-schema-changes" class="common-anchor-header">Milvus 是否支持 Schema 变更？</h4><p>截至 Milvus 2.5.0 版本，Schema 变更仅限于特定修改，例如调整<code translate="no">mmap</code> 等参数。用户还可以修改 varchar 字段的<code translate="no">max_length</code> 以及数组字段的<code translate="no">max_capacity</code> 。不过，未来版本计划支持在 Schema 中添加或删除字段，从而增强 Milvus 内 Schema 管理的灵活性。</p>
<h4 id="Does-modifying-maxlength-for-VarChar-require-data-reorganization" class="common-anchor-header">修改 VarChar 字段的 max_length 是否需要进行数据重组？</h4><p>不需要，修改 VarChar 字段的<code translate="no">max_length</code> 值无需进行数据重组（如压缩或重组）。此调整主要更新了插入该字段的新数据的验证标准，现有数据不受影响。因此，此更改被视为轻量级操作，不会给系统带来显著的开销。</p>
<h4 id="Still-have-questions" class="common-anchor-header">还有疑问吗？</h4><p>您可以：</p>
<ul>
<li>在 GitHub 上查看<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>。欢迎提出问题、分享想法并帮助其他人。</li>
<li>加入我们的<a href="https://discord.com/invite/8uyFbECzPX">Discord 频道</a>，获取支持并参与我们的开源社区。</li>
</ul>
