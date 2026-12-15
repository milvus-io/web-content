---
id: operational_faq.md
summary: 查找有关 Milvus 操作的常见问题解答。
title: 操作常见问题解答
---
<h1 id="Operational-FAQ" class="common-anchor-header">操作常见问题解答<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">什么是 QueryNode 委托者，其职责是什么？</h4><p>当 Collection 加载时，QueryNode 会订阅 DML 频道，以接收来自消息队列的插入和删除消息。订阅这些频道的 QueryNode（称为委托者）负责：</p>
<ul>
<li>管理因持续插入操作而需要额外内存的增长段。</li>
<li>接收删除消息，并将其转发给持有相关分区的其他 QueryNode。</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">如何识别Collection的委托节点？</h4><p>使用 Birdwatcher。</p>
<p>按照<a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">此处</a>说明安装 Birdwatcher，然后运行以下命令：</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">如果查询节点的内存使用情况不均衡，可以调整哪些参数？</h4><p>有时，查询节点的内存使用情况会有所不同，因为其中一些节点作为委托节点运行，会占用更多内存。如果某个委托节点的内存占用过高，请调整 queryCoord.delegatorMemoryOverloadFactor 参数，将已密封的分段卸载到其他节点，从而降低内存占用。</p>
<ul>
<li>默认值为 0.1。</li>
<li>增加此值（例如设为 0.3 或更高）将导致系统从负载过重的委托节点向其他查询节点卸载更多密封分段，从而帮助平衡内存使用。您还可以尝试将该值提高到 1，这意味着委托节点将不再加载任何密封分段。</li>
</ul>
<p>如果您不想重启集群，可以使用 Birdwatcher 修改 milvus 配置：</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">如何为Collection设置 shard_num？</h4><p>最佳实践是：对于包含 768 维向量的 Collection，建议每约 1 亿个向量使用至少 1 个分片。对于写入量较大的用例，建议每约 1 亿个向量使用 4 个分片。</p>
<p>例如：若拥有 1 亿个向量，请使用 1–4 个分片；若拥有 5 亿个向量，请使用 5–10 个分片。</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">如果无法从 Docker Hub 拉取 Milvus Docker 镜像怎么办？</h4><p>如果无法从 Docker Hub 拉取 Milvus Docker 镜像，请尝试添加其他镜像库镜像源。</p>
<p>中国大陆的用户可以在<strong>/etc.docker/daemon.json</strong> 文件中的 registry-mirrors 数组中添加 URL “https://registry.docker-cn.com”。</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Docker 是安装和运行 Milvus 的唯一方式吗？</h4><p>Docker 是部署 Milvus 的高效方式，但并非唯一方式。您也可以通过源代码部署 Milvus。这需要 Ubuntu（18.04 或更高版本）或 CentOS（7 或更高版本）。更多信息请参阅<a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">《从源代码构建 Milvus》</a>。</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">影响召回率的主要因素有哪些？</h4><p>召回率主要受索引类型和搜索参数的影响。</p>
<p>对于 FLAT 索引，Milvus 会在 Collection 内进行穷举扫描，返回率为 100%。</p>
<p>对于 IVF 索引，nprobe 参数决定了在 Collection 内搜索的范围。增加 nprobe 值会提高被搜索向量的比例和召回率，但会降低查询性能。</p>
<p>对于 HNSW 索引，ef 参数决定图搜索的广度。增加 ef 值会增加图上被搜索的点数并提高召回率，但会降低查询性能。</p>
<p>有关更多信息，请参阅《<a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">向量索引》</a>。</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">为什么我对配置文件的修改没有生效？</h4><p>Milvus 不支持在运行时修改配置文件。您必须重启 Milvus Docker，配置文件的更改才会生效。</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">如何判断 Milvus 是否已成功启动？</h4><p>如果使用 Docker Compose 启动 Milvus，请运行 `<code translate="no">docker ps</code> ` 来查看正在运行的 Docker 容器数量，并检查 Milvus 服务是否已正确启动。</p>
<p>对于 Milvus Standalone 部署，您应能观察到至少三个正在运行的 Docker 容器，其中一个是 Milvus 服务，其他两个分别是 etcd 管理服务和存储服务。有关更多信息，请参阅《<a href="/docs/zh/v2.6.x/install_standalone-docker.md">安装 Milvus Standalone》</a>。</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">为什么日志文件中的时间与系统时间不同？</h4><p>时间差异通常是由于主机未使用协调世界时（UTC）所致。</p>
<p>Docker 镜像内的日志文件默认使用 UTC。如果您的主机未使用 UTC，则可能会出现此问题。</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">如何判断我的 CPU 是否支持 Milvus？</h4><p>Milvus 的计算操作依赖于 CPU 对 SIMD（单指令多数据）扩展指令集的支持。您的 CPU 是否支持 SIMD 扩展指令集，对 Milvus 中的索引构建和向量相似度搜索至关重要。请确保您的 CPU 至少支持以下其中一种 SIMD 指令集：</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>运行 lscpu 命令以检查您的 CPU 是否支持上述 SIMD 指令集：</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">为什么 Milvus 在启动时返回<code translate="no">illegal instruction</code> ？</h4><p>Milvus 要求您的 CPU 支持某种 SIMD 指令集：SSE4.2、AVX、AVX2 或 AVX512。CPU 必须至少支持其中一种，才能确保 Milvus 正常运行。启动时返回的<code translate="no">illegal instruction</code> 错误表明您的 CPU 不支持上述四种指令集中的任何一种。</p>
<p>请参阅<a href="/docs/zh/v2.6.x/prerequisite-docker.md">CPU 对 SIMD 指令集的支持情况</a>。</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">我可以在 Windows 上安装 Milvus 吗？</h4><p>可以。您可以通过编译源代码或安装二进制包的方式在 Windows 上安装 Milvus。</p>
<p>请参阅《<a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">在 Windows 上运行 Milvus</a>》以了解如何在 Windows 上安装 Milvus。</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">在 Windows 上安装 pymilvus 时遇到错误，该怎么办？</h4><p>请尝试使用以下命令将 pymilvus 更新至最新版本。</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">断开互联网连接时可以部署 Milvus 吗？</h4><p>可以。您可以在离线环境中安装 Milvus。有关更多信息，请参阅《<a href="/docs/zh/v2.6.x/install_offline-helm.md">离线安装 Milvus</a>》。</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Milvus 生成的日志在哪里可以找到？</h4><p>默认情况下，Milvus 日志会输出到 stout（标准输出）和 stderr（标准错误），但在生产环境中，我们强烈建议将日志重定向到持久化卷。要实现这一点，请在<strong>milvus.yaml</strong> 文件中更新 `<code translate="no">log.file.rootPath</code> `。此外，如果您使用<code translate="no">milvus-helm</code> 图表部署 Milvus，还需先通过 `<code translate="no">--set log.persistence.enabled=true</code>` 启用日志持久化。</p>
<p>如果您未更改配置，使用 `kubectl logs<pod-name> ` 或 `docker logs CONTAINER` 也能帮助您查找日志。</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">在向分段插入数据之前，我可以为其创建索引吗？</h4><p>可以。但我们建议在为每个分段建立索引之前，分批插入数据，每批数据大小不应超过 256 MB。</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">我可以将一个 etcd 实例共享给多个 Milvus 实例吗？</h4><p>可以，您可以让多个 Milvus 实例共享一个 etcd 实例。要实现这一点，您需要在启动每个 Milvus 实例之前，将其配置文件中的<code translate="no">etcd.rootPath</code> 字段设置为各自独立的值。</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">是否可以在多个 Milvus 实例之间共享一个 Pulsar 实例？</h4><p>可以，多个 Milvus 实例可以共享一个 Pulsar 实例。要实现这一点，您可以</p>
<ul>
<li>如果您的 Pulsar 实例已启用多租户功能，请考虑为每个 Milvus 实例分配一个独立的租户或命名空间。为此，您需要在启动 Milvus 实例之前，将其配置文件中的<code translate="no">pulsar.tenant</code> 或<code translate="no">pulsar.namespace</code> 修改为各自唯一的值。</li>
<li>如果您不打算在 Pulsar 实例上启用多租户功能，请考虑在启动 Milvus 实例之前，将 Milvus 实例配置文件中的<code translate="no">msgChannel.chanNamePrefix.cluster</code> 设置为各自唯一的值。</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">是否可以在多个 Milvus 实例之间共享一个 MinIO 实例？</h4><p>可以，您可以让多个 Milvus 实例共享一个 MinIO 实例。为此，您需要在启动每个 Milvus 实例之前，将其配置文件中的 `<code translate="no">minio.rootPath</code> ` 设置为各自唯一的值。</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">如何处理错误信息“<code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> ”？</h4><p>错误信息“<code translate="no">Illegal uri [example.db]</code> ”表明您正在尝试使用较早版本的 PyMilvus 连接 Milvus Lite，而该版本不支持此类连接。要解决此问题，请将 PyMilvus 升级至 2.4.2 及以上版本，该版本已支持连接 Milvus Lite。</p>
<p>您可以使用以下命令升级 PyMilvus：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">为什么我得到的结果数量少于我在搜索/查询中设置的<code translate="no">limit</code> ？</h4><p>出现结果数量少于您指定的<code translate="no">limit</code> 值可能有以下几种原因：</p>
<ul>
<li><p><strong>数据有限</strong>：该Collection中的实体数量可能不足以满足您请求的限制。如果Collection中的实体总数少于限制值，您自然会收到较少的结果。</p></li>
<li><p><strong>主键重复</strong>：当多个实体共享同一主键时，搜索或查询结果中包含的唯一主键数量可能会少于请求数量。请参阅《<a href="#how-do-i-identify-entities-with-duplicate-primary-keys">如何识别主键重复的实体？</a>》。</p></li>
<li><p><strong>匹配结果不足</strong>：您的搜索过滤条件可能过于严格，导致满足相似度阈值的实体数量减少。如果设置的搜索条件过于苛刻，则匹配的实体数量不足，从而导致结果少于预期。</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">如何识别具有重复主键的实体？</h4><p>查询和向量搜索结果可能会遗漏共享主键的实体。即使增加搜索限制或使用查询迭代器分页浏览查询结果，仍可能遗漏重复记录。</p>
<p>若需对整个 Collection 进行审计，请使用兼容的<a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus Spark 连接器</a>。首先，使用相同的 Milvus 版本、连接器版本和存储配置测试扫描操作。插入两行具有相同主键但在其他字段上不同的数据，并检查扫描是否返回了这两行。</p>
<p>将目标 Collection 扫描到 Spark DataFrame 中。按主键对行进行分组，保留计数大于一的主键，并将这些主键重新连接回同一 DataFrame 以检索匹配的行。如果无法验证扫描是否涵盖了您想要审计的记录，请将结果视为部分清单。</p>
<p>有关集成示例，请参阅《<a href="/docs/zh/v2.6.x/integrate_with_spark.md">在 Milvus 中使用 Apache Spark</a>》。</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. 导致此问题的原因是什么？如何解决？</h4><p>当您尝试在 Windows 平台上使用 Milvus Lite 时，会出现此错误。Milvus Lite 主要设计用于 Linux 环境，可能不原生支持 Windows。</p>
<p>解决方法是使用 Linux 环境：</p>
<ul>
<li>使用基于 Linux 的操作系统或虚拟机来运行 Milvus Lite。</li>
<li>此方法可确保与该库的依赖项和功能兼容。</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Milvus 中的“长度超过最大长度”错误是什么？如何理解并解决这些问题？</h4><p>当数据元素的大小超过 Collection 或字段的最大允许大小时，Milvus 中会出现“长度超过最大长度”错误。以下是一些示例及说明：</p>
<ul>
<li><p>JSON 字段错误：<code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>字符串长度错误：<code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>VarChar 字段错误：<code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>要理解并解决这些错误：</p>
<ul>
<li>请注意，Python 中的<code translate="no">len(str)</code> 表示字符数，而非字节大小。</li>
<li>对于 VARCHAR 和 JSON 等基于字符串的数据类型，请使用 `<code translate="no">len(bytes(str, encoding='utf-8'))</code> ` 来确定实际的字节大小，这也是 Milvus 用于计算“最大长度”的依据。</li>
</ul>
<p>Python示例：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. 导致此问题的原因是什么？如何解决？</h4><p>此错误表明您正在尝试使用不支持 Milvus Lite 的旧版 pymilvus 连接到 Milvus Lite。要解决此问题，请将 pymilvus 升级至 2.4.2 及以上版本。该版本支持连接到 Milvus Lite。升级时请使用以下命令：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">还有疑问吗？</h4><p>您可以：</p>
<ul>
<li>访问 GitHub 上的<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>项目。欢迎提问、分享想法并帮助其他人。</li>
<li>加入我们的<a href="https://discuss.milvus.io/">Milvus 论坛</a>或<a href="https://discord.com/invite/8uyFbECzPX">Discord 频道</a>，获取支持并参与我们的开源社区。</li>
</ul>
