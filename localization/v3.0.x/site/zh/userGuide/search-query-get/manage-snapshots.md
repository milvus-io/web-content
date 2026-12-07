---
id: manage-snapshots.md
title: 管理快照Compatible with Milvus 3.0.x
summary: 了解如何创建、列出、描述、固定、还原和删除快照，以及如何监控还原任务。
beta: Milvus 3.0.x
---
<h1 id="Manage-Snapshots" class="common-anchor-header">管理快照<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Manage-Snapshots" class="anchor-icon" translate="no">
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
    </button></h1><p>在本指南中，您将学习如何创建和管理快照，包括</p>
<ul>
<li><p><a href="#Create-snapshot">创建快照</a>、</p></li>
<li><p><a href="#List-snapshots">列出快照</a>，</p></li>
<li><p><a href="#Describe-snapshot">描述快照</a>，</p></li>
<li><p><a href="#Pinunpin-snapshot-data">固定/取消固定快照数据</a>，</p></li>
<li><p><a href="#Restore-snapshot">还原快照</a>，</p></li>
<li><p><a href="#Drop-snapshot">删除快照</a>，</p></li>
<li><p><a href="#Export-a-snapshot">导出快照</a>，</p></li>
<li><p><a href="#Monitor-export-jobs">监控导出任务</a>，</p></li>
<li><p><a href="#Restore-an-external-snapshot">还原外部快照</a>，</p></li>
<li><p><a href="#List-restoration-jobs">列出还原任务</a>，以及</p></li>
<li><p><a href="#Get-restoration-state">获取还原状态</a>。</p></li>
</ul>
<h2 id="Create-snapshot" class="common-anchor-header">创建快照<button data-href="#Create-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>在创建快照之前，建议您停止向目标 Collection 写入数据，并调用 `<code translate="no">flush()</code> ` 方法，以避免可能的数据丢失。</p>
<div class="alert note">
<p>调用 `<code translate="no">flush()</code> ` 并非强制要求，但强烈建议执行此操作以避免数据丢失。若跳过此步骤，快照将仅包含已刷新完成的数据。</p>
</div>
<p>为快照命名时，请使用清晰、描述性强的名称，例如<code translate="no">&quot;daily_backup_20240101&quot;</code> 或<code translate="no">&quot;v2.1_production_release&quot;</code> ，并避免使用通用术语，例如<code translate="no">&quot;backup1&quot;</code> 和<code translate="no">&quot;test&quot;</code> 。请明智地使用快照名称，以区分不同版本、环境和阶段的快照。</p>
<p>您还可以传入一个可选的<code translate="no">compactionProtectionSeconds</code> 值：在创建后该数值所对应的秒数内，快照引用的分段将受到保护，不会被压缩操作处理，因此快照所依托的文件不会被后台压缩操作合并掉（例如，在导出快照之前，此功能非常有用）。默认值<code translate="no">0</code> 将禁用此保护机制。</p>
<p>下面的代码示例假设您已经有一个名为<code translate="no">my_collection</code> 的 Collection。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
)

<span class="hljs-comment"># Recommended: Flush data before creating snapshot to ensure all data is included</span>
client.flush(collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>)

<span class="hljs-comment"># Create snapshot for entire collection</span>
client.create_snapshot(
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>,
    snapshot_name=<span class="hljs-string">&quot;backup_20240101&quot;</span>,
    description=<span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.FlushReq;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.CreateSnapshotReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.ListSnapshotsReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.DescribeSnapshotReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.PinSnapshotDataReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.UnpinSnapshotDataReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.RestoreSnapshotReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.DropSnapshotReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.ListRestoreSnapshotJobsReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.snapshot.request.GetRestoreSnapshotStateReq;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">config</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(config);

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
client.flush(FlushReq.builder()
        .collectionNames(Collections.singletonList(<span class="hljs-string">&quot;my_collection&quot;</span>))
        .build());

<span class="hljs-comment">// Create snapshot for entire collection</span>
client.createSnapshot(CreateSnapshotReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .snapshotName(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .description(<span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>
)

client, err := milvusclient.New(context.Background(), &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;root:Milvus&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">defer</span> client.Close(context.Background())

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
_, err = client.Flush(context.Background(), milvusclient.NewFlushOption(<span class="hljs-string">&quot;my_collection&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

<span class="hljs-comment">// Create snapshot</span>
createOpt := milvusclient.NewCreateSnapshotOption(<span class="hljs-string">&quot;backup_20240101&quot;</span>, <span class="hljs-string">&quot;my_collection&quot;</span>).
    WithDescription(<span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>)

err = client.CreateSnapshot(context.Background(), createOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::error::<span class="hljs-type">Result</span>;
<span class="hljs-keyword">use</span> milvus::v2::prelude::*;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>).<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
client.<span class="hljs-title function_ invoke__">flush</span>(
    FlushRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_names</span>([<span class="hljs-string">&quot;my_collection&quot;</span>])
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;

<span class="hljs-comment">// Create snapshot for entire collection</span>
client.<span class="hljs-title function_ invoke__">create_snapshot</span>(
    CreateSnapshotRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">snapshot_name</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .<span class="hljs-title function_ invoke__">description</span>(<span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;memory&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
milvus::ConnectParam connect_param{<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-string">&quot;root:Milvus&quot;</span>};
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(connect_param);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
status = client-&gt;<span class="hljs-built_in">Flush</span>(milvus::<span class="hljs-built_in">FlushRequest</span>().<span class="hljs-built_in">WithCollectionNames</span>({<span class="hljs-string">&quot;my_collection&quot;</span>}));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-comment">// Create snapshot for entire collection</span>
status = client-&gt;<span class="hljs-built_in">CreateSnapshot</span>(milvus::<span class="hljs-built_in">CreateSnapshotRequest</span>()
                                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
                                    .<span class="hljs-built_in">WithSnapshotName</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
                                    .<span class="hljs-built_in">WithDescription</span>(<span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@zilliz/milvus2-sdk-node&#x27;</span>;

<span class="hljs-comment">// node.js</span>

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({
  <span class="hljs-attr">address</span>: <span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>,
  <span class="hljs-attr">token</span>: <span class="hljs-string">&#x27;root:Milvus&#x27;</span>
});

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">flush</span>({ <span class="hljs-attr">collection_names</span>: [<span class="hljs-string">&#x27;my_collection&#x27;</span>] });

<span class="hljs-comment">// Create snapshot for entire collection</span>
<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createSnapshot</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>,
  <span class="hljs-attr">snapshot_name</span>: <span class="hljs-string">&#x27;backup_20240101&#x27;</span>,
  <span class="hljs-attr">description</span>: <span class="hljs-string">&#x27;Daily backup for January 1st, 2024&#x27;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Snapshot;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Utility;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;

<span class="hljs-keyword">var</span> config = <span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    Username = <span class="hljs-string">&quot;root&quot;</span>,
    Password = <span class="hljs-string">&quot;Milvus&quot;</span>
};
<span class="hljs-keyword">using</span> <span class="hljs-keyword">var</span> client = <span class="hljs-keyword">new</span> MilvusClientV2(config);
<span class="hljs-keyword">await</span> client.ConnectAsync();

<span class="hljs-comment">// Recommended: Flush data before creating snapshot to ensure all data is included</span>
<span class="hljs-keyword">await</span> client.FlushAsync(<span class="hljs-keyword">new</span> FlushReq { CollectionNames = [<span class="hljs-string">&quot;my_collection&quot;</span>] });

<span class="hljs-comment">// Create snapshot for entire collection</span>
<span class="hljs-keyword">await</span> client.CreateSnapshotAsync(<span class="hljs-keyword">new</span> CreateSnapshotReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>,
    SnapshotName = <span class="hljs-string">&quot;backup_20240101&quot;</span>,
    Description = <span class="hljs-string">&quot;Daily backup for January 1st, 2024&quot;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/flush&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;
  }&#x27;</span>

curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/create&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;,
    &quot;description&quot;: &quot;Daily backup for January 1st, 2024&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-snapshots" class="common-anchor-header">列出快照<button data-href="#List-snapshots" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以列出某个Collection中快照的名称。</p>
<p>快照名称在所属 Collections 内是唯一的，且多个 Collections 可能使用相同的快照名称，因此无论在 SDK 调用还是 RESTful API 请求中，都必须指定 Collection 名称。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># List all snapshots for a collection</span>
snapshots = client.list_snapshots(
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// List all snapshots for a collection</span>
client.listSnapshots(ListSnapshotsReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// List snapshots for collection</span>
listOpt := milvusclient.NewListSnapshotsOption(<span class="hljs-string">&quot;my_collection&quot;</span>)

snapshots, err := client.ListSnapshots(context.Background(), listOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// List all snapshots for a collection</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">snapshots</span> = client.<span class="hljs-title function_ invoke__">list_snapshots</span>(
    ListSnapshotsRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, snapshots);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// List snapshots for collection</span>
milvus::ListSnapshotsResponse snapshots;
status = client-&gt;<span class="hljs-built_in">ListSnapshots</span>(milvus::<span class="hljs-built_in">ListSnapshotsRequest</span>()
                                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>),
                               snapshots);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// List all snapshots for a collection</span>
<span class="hljs-keyword">const</span> snapshots = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">listSnapshots</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>
});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(snapshots);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// List all snapshots for a collection</span>
ListSnapshotsResp snapshots = <span class="hljs-keyword">await</span> client.ListSnapshotsAsync(<span class="hljs-keyword">new</span> ListSnapshotsReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>
});
<span class="hljs-keyword">foreach</span> (<span class="hljs-built_in">string</span> name <span class="hljs-keyword">in</span> snapshots.Snapshots)
{
    Console.WriteLine(name);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/list&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>在 RESTful API 响应中，列出端点除了返回快照名称外，还会返回一个 `<code translate="no">snapshotSummaries</code> ` 数组。每个摘要包含快照的 `<code translate="no">name</code>`、`<code translate="no">description</code>`、`<code translate="no">createTs</code> `（混合时间戳）以及 `<code translate="no">createUtcTs</code> `（Unix 毫秒），按最新到最旧的顺序排列，因此您无需逐个描述每个快照即可查看快照元数据。</p>
<h2 id="Describe-snapshot" class="common-anchor-header">描述快照<button data-href="#Describe-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以获取特定快照的详细信息。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">snapshot_info = client.describe_snapshot(
    snapshot_name=<span class="hljs-string">&quot;backup_20240101&quot;</span>,
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>,
)

<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Snapshot name: <span class="hljs-subst">{snapshot_info.name}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Collection: <span class="hljs-subst">{snapshot_info.collection_name}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Created: <span class="hljs-subst">{snapshot_info.create_ts}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Description: <span class="hljs-subst">{snapshot_info.description}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Describe a snapshot</span>
client.describeSnapshot(DescribeSnapshotReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .snapshotName(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">describeOpt := milvusclient.NewDescribeSnapshotOption(<span class="hljs-string">&quot;backup_20240101&quot;</span>, <span class="hljs-string">&quot;my_collection&quot;</span>)

resp, err := client.DescribeSnapshot(context.Background(), describeOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

fmt.Printf(<span class="hljs-string">&quot;Snapshot ID: %s\n&quot;</span>, resp.GetName())
fmt.Printf(<span class="hljs-string">&quot;Collection: %s\n&quot;</span>, resp.GetCollectionName())
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Describe a snapshot</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">snapshot_info</span> = client.<span class="hljs-title function_ invoke__">describe_snapshot</span>(
    DescribeSnapshotRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">snapshot_name</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, snapshot_info);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Describe a snapshot</span>
milvus::DescribeSnapshotResponse snapshot_info;
status = client-&gt;<span class="hljs-built_in">DescribeSnapshot</span>(milvus::<span class="hljs-built_in">DescribeSnapshotRequest</span>()
                                      .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
                                      .<span class="hljs-built_in">WithSnapshotName</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>),
                                  snapshot_info);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// Describe a snapshot</span>
<span class="hljs-keyword">const</span> snapshot_info = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">describeSnapshot</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>,
  <span class="hljs-attr">snapshot_name</span>: <span class="hljs-string">&#x27;backup_20240101&#x27;</span>
});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(snapshot_info);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Describe a snapshot</span>
DescribeSnapshotResp snapshotInfo = <span class="hljs-keyword">await</span> client.DescribeSnapshotAsync(<span class="hljs-keyword">new</span> DescribeSnapshotReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>,
    SnapshotName = <span class="hljs-string">&quot;backup_20240101&quot;</span>
});
Console.WriteLine(<span class="hljs-string">$&quot;Snapshot name: <span class="hljs-subst">{snapshotInfo.Name}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Collection: <span class="hljs-subst">{snapshotInfo.CollectionName}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Created: <span class="hljs-subst">{snapshotInfo.CreateTs}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Description: <span class="hljs-subst">{snapshotInfo.Description}</span>&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/describe&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>快照详细信息包括该快照所涵盖的分区，以及快照导出后的快照元数据在对象存储中的位置（在 RESTful API 响应中以<code translate="no">s3Location</code> 的形式返回）。</p>
<h2 id="Pinunpin-snapshot-data" class="common-anchor-header">固定/解除固定快照数据<button data-href="#Pinunpin-snapshot-data" class="anchor-icon" translate="no">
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
    </button></h2><p>在恢复过程中，您可以固定快照以暂时保护其底层数据免受垃圾回收的影响，也可以解除固定以释放数据。</p>
<p>您还可以为锁定操作设置生存时间 (TTL)，以便在该时间到期时释放被锁定的数据。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">pin_id = client.pin_snapshot_data(
    snapshot_name=<span class="hljs-string">&quot;backup_20240101&quot;</span>,
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>,
    ttl_seconds=<span class="hljs-number">3600</span>,
)

client.unpin_snapshot_data(
    pin_id=pin_id
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">Long</span> <span class="hljs-variable">pinId</span> <span class="hljs-operator">=</span> client.pinSnapshotData(PinSnapshotDataReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .snapshotName(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .ttlSeconds(<span class="hljs-number">3600L</span>)
        .build()).getPinId();

client.unpinSnapshotData(UnpinSnapshotDataReq.builder()
        .pinId(pinId)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">pinID, err := client.PinSnapshotData(
    context.Background(),
    milvusclient.NewPinSnapshotDataOption(<span class="hljs-string">&quot;backup_20240101&quot;</span>, <span class="hljs-string">&quot;my_collection&quot;</span>).WithTTL(<span class="hljs-number">3600</span>),
)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
    _ = client.UnpinSnapshotData(context.Background(), milvusclient.NewUnpinSnapshotDataOption(pinID))
}()

<span class="hljs-comment">// do work with pinned snapshot data</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Pin snapshot data</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">pin_id</span> = client.<span class="hljs-title function_ invoke__">pin_snapshot_data</span>(
    PinSnapshotDataRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">snapshot_name</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .<span class="hljs-title function_ invoke__">ttl_seconds</span>(<span class="hljs-number">3600</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?.<span class="hljs-title function_ invoke__">pin_id</span>();

<span class="hljs-comment">// Unpin snapshot data</span>
client.<span class="hljs-title function_ invoke__">unpin_snapshot_data</span>(
    UnpinSnapshotDataRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">pin_id</span>(pin_id)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Pin snapshot data</span>
milvus::PinSnapshotDataResponse pin_resp;
status = client-&gt;<span class="hljs-built_in">PinSnapshotData</span>(milvus::<span class="hljs-built_in">PinSnapshotDataRequest</span>()
                                     .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
                                     .<span class="hljs-built_in">WithSnapshotName</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
                                     .<span class="hljs-built_in">WithTtlSeconds</span>(<span class="hljs-number">3600</span>),
                                 pin_resp);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-comment">// Unpin snapshot data</span>
status = client-&gt;<span class="hljs-built_in">UnpinSnapshotData</span>(milvus::<span class="hljs-built_in">UnpinSnapshotDataRequest</span>()
                                        .<span class="hljs-built_in">WithPinID</span>(pin_resp.<span class="hljs-built_in">PinID</span>()));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// Pin snapshot data</span>
<span class="hljs-keyword">const</span> pin_resp = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">pinSnapshotData</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>,
  <span class="hljs-attr">snapshot_name</span>: <span class="hljs-string">&#x27;backup_20240101&#x27;</span>,
  <span class="hljs-attr">ttl_seconds</span>: <span class="hljs-number">3600</span>
});

<span class="hljs-comment">// Unpin snapshot data</span>
<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">unpinSnapshotData</span>({
  <span class="hljs-attr">pin_id</span>: pin_resp.<span class="hljs-property">pin_id</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Pin snapshot data</span>
<span class="hljs-built_in">long</span> pinId = (<span class="hljs-keyword">await</span> client.PinSnapshotDataAsync(<span class="hljs-keyword">new</span> PinSnapshotDataReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>,
    SnapshotName = <span class="hljs-string">&quot;backup_20240101&quot;</span>,
    TtlSeconds = <span class="hljs-number">3600</span>
})).PinId;

<span class="hljs-comment">// Unpin snapshot data</span>
<span class="hljs-keyword">await</span> client.UnpinSnapshotDataAsync(<span class="hljs-keyword">new</span> UnpinSnapshotDataReq
{
    PinId = pinId
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/pin&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;,
    &quot;ttlSeconds&quot;: 3600
  }&#x27;</span>

curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/unpin&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;pinId&quot;: &quot;446393534224220348&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Restore-snapshot" class="common-anchor-header">还原快照<button data-href="#Restore-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以将快照恢复到新的 Collection 中。此操作为异步操作，并返回一个作业 ID 用于跟踪恢复进度。</p>
<p>恢复操作采用<strong>分段复制</strong>机制而非数据导入，这种方式更为高效，因为它</p>
<ul>
<li>它会直接从快照存储中复制分段文件（二进制日志、增量日志、索引文件）</li>
<li>保留字段 ID 和索引 ID，以确保与现有数据文件的兼容性</li>
<li>避免了数据重写和索引重建，从而显著缩短了恢复时间，并且</li>
<li>与传统的备份和恢复方法相比，性能提升可达 10 到 100 倍</li>
</ul>
<p>要还原快照，请按以下步骤操作：</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Restore snapshot to new collection</span>
job_id = client.restore_snapshot(
    snapshot_name=<span class="hljs-string">&quot;backup_20240101&quot;</span>,
    source_collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>,
    target_collection_name=<span class="hljs-string">&quot;restored_collection&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Restore snapshot to new collection</span>
client.restoreSnapshot(RestoreSnapshotReq.builder()
        .sourceCollectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .targetCollectionName(<span class="hljs-string">&quot;restored_collection&quot;</span>)
        .snapshotName(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">restoreOpt := milvusclient.NewRestoreSnapshotOption(
    <span class="hljs-string">&quot;backup_20240101&quot;</span>,
    <span class="hljs-string">&quot;my_collection&quot;</span>,
    <span class="hljs-string">&quot;restored_collection&quot;</span>,
)

jobID, err := client.RestoreSnapshot(context.Background(), restoreOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Restore snapshot to new collection</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">job_id</span> = client.<span class="hljs-title function_ invoke__">restore_snapshot</span>(
    RestoreSnapshotRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">snapshot_name</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .<span class="hljs-title function_ invoke__">source_collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">target_collection_name</span>(<span class="hljs-string">&quot;restored_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?.<span class="hljs-title function_ invoke__">job_id</span>();
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;job id: {}&quot;</span>, job_id);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Restore snapshot to new collection</span>
milvus::RestoreSnapshotResponse restore_resp;
status = client-&gt;<span class="hljs-built_in">RestoreSnapshot</span>(milvus::<span class="hljs-built_in">RestoreSnapshotRequest</span>()
                                      .<span class="hljs-built_in">WithSourceCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
                                      .<span class="hljs-built_in">WithSnapshotName</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
                                      .<span class="hljs-built_in">WithTargetCollectionName</span>(<span class="hljs-string">&quot;restored_collection&quot;</span>),
                                  restore_resp);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// Restore snapshot to new collection</span>
<span class="hljs-keyword">const</span> restore_resp = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">restoreSnapshot</span>({
  <span class="hljs-attr">source_collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>,
  <span class="hljs-attr">target_collection_name</span>: <span class="hljs-string">&#x27;restored_collection&#x27;</span>,
  <span class="hljs-attr">snapshot_name</span>: <span class="hljs-string">&#x27;backup_20240101&#x27;</span>
});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(restore_resp);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Restore snapshot to new collection</span>
<span class="hljs-built_in">long</span> jobId = (<span class="hljs-keyword">await</span> client.RestoreSnapshotAsync(<span class="hljs-keyword">new</span> RestoreSnapshotReq
{
    SnapshotName = <span class="hljs-string">&quot;backup_20240101&quot;</span>,
    SourceCollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>,
    TargetCollectionName = <span class="hljs-string">&quot;restored_collection&quot;</span>
})).JobId;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/restore&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;sourceCollectionName&quot;: &quot;my_collection&quot;,
    &quot;targetCollectionName&quot;: &quot;restored_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>有关监控恢复作业进度的详细信息，请参阅<a href="#Get-restoration-state">“获取恢复状态”</a>。</p>
<h2 id="Drop-snapshot" class="common-anchor-header">删除快照<button data-href="#Drop-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>如果不再需要某个快照，您可以将其删除。建议您定期删除旧快照以节省存储空间。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">client.drop_snapshot(
    snapshot_name=<span class="hljs-string">&quot;backup_20240101&quot;</span>,
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">client.dropSnapshot(DropSnapshotReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .snapshotName(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">dropOpt := milvusclient.NewDropSnapshotOption(<span class="hljs-string">&quot;backup_20240101&quot;</span>, <span class="hljs-string">&quot;my_collection&quot;</span>)

err := client.DropSnapshot(context.Background(), dropOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">drop_snapshot</span>(
    DropSnapshotRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">snapshot_name</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">status = client-&gt;<span class="hljs-built_in">DropSnapshot</span>(milvus::<span class="hljs-built_in">DropSnapshotRequest</span>()
                                     .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
                                     .<span class="hljs-built_in">WithSnapshotName</span>(<span class="hljs-string">&quot;backup_20240101&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">dropSnapshot</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>,
  <span class="hljs-attr">snapshot_name</span>: <span class="hljs-string">&#x27;backup_20240101&#x27;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">await</span> client.DropSnapshotAsync(<span class="hljs-keyword">new</span> DropSnapshotReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>,
    SnapshotName = <span class="hljs-string">&quot;backup_20240101&quot;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/snapshots/drop&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Export-a-snapshot" class="common-anchor-header">导出快照<button data-href="#Export-a-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Snapshot清单与源Collection存储在同一对象存储中，并将随该Collection一起被垃圾回收。若需长期保留快照数据，您可以将快照及其引用的所有数据文件作为自包含的打包文件导出到对象存储路径。导出的打包文件</p>
<ul>
<li>具有可移植性：您可以在稍后将其恢复到同一集群，或将存储迁移到另一个集群并在那里恢复，且</li>
<li>即使源快照或 Collection 被删除，该打包文件仍能保留。</li>
</ul>
<p>导出操作作为异步作业运行，并返回一个作业 ID。请注意，外部 Collections 的快照无法导出。</p>
<table>
<thead>
<tr><th>参数</th><th>描述</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">collectionName</code></td><td>保存快照的Collection名称。</td></tr>
<tr><td><code translate="no">snapshotName</code></td><td>要导出的快照的名称。</td></tr>
<tr><td><code translate="no">targetS3Path</code></td><td>导出包的目标路径，相对于目标存储桶，例如<code translate="no">&quot;exported/my_collection/&quot;</code> 。也接受完整的 URI（如<code translate="no">&quot;s3://&lt;bucket&gt;/&lt;path&gt;/&quot;</code> ），前提是该存储桶与目标存储配置相匹配。</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>可选。包含<code translate="no">extfs</code> 设置（云提供商、区域、凭据）的 JSON 字符串，用于指定其他目标存储。若省略此参数，则将导出至实例的对象存储中。</td></tr>
</tbody>
</table>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Note: pymilvus does not expose snapshot export yet.</span>
<span class="hljs-comment"># Use the RESTful API or the Go SDK.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// java</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">exportOpt := milvusclient.NewExportSnapshotOption(
    <span class="hljs-string">&quot;backup_20240101&quot;</span>,           <span class="hljs-comment">// snapshot name</span>
    <span class="hljs-string">&quot;my_collection&quot;</span>,             <span class="hljs-comment">// source collection holding the snapshot</span>
    <span class="hljs-string">&quot;exported/my_collection/&quot;</span>,   <span class="hljs-comment">// target path for the exported bundle</span>
)

jobID, err := client.ExportSnapshot(context.Background(), exportOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-built_in">panic</span>(err)
}

fmt.Println(jobID)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/snapshot/export&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;,
    &quot;snapshotName&quot;: &quot;backup_20240101&quot;,
    &quot;targetS3Path&quot;: &quot;exported/my_collection/&quot;
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>有关跟踪导出进度的详细信息，请参阅《<a href="#Monitor-export-jobs">监控导出任务</a>》。</p>
<h2 id="Monitor-export-jobs" class="common-anchor-header">监控导出任务<button data-href="#Monitor-export-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>获得导出作业 ID 后，您可以使用它来检索导出进度和结果。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Note: pymilvus does not expose export job monitoring yet.</span>
<span class="hljs-comment"># Use the RESTful API or the Go SDK.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// java</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">stateOpt := milvusclient.NewGetExportSnapshotStateOption(jobID)
state, err := client.GetExportSnapshotState(context.Background(), stateOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-built_in">panic</span>(err)
}

fmt.Printf(<span class="hljs-string">&quot;State: %s, Progress: %d%%\n&quot;</span>, state.GetState().String(), state.GetProgress())
<span class="hljs-keyword">if</span> state.GetState().String() == <span class="hljs-string">&quot;ExportSnapshotCompleted&quot;</span> {
    fmt.Printf(<span class="hljs-string">&quot;Metadata URI: %s\n&quot;</span>, state.GetSnapshotMetadataUri())
    fmt.Printf(<span class="hljs-string">&quot;Files copied: %d/%d, Bytes: %d\n&quot;</span>,
        state.GetCopiedFiles(), state.GetTotalFiles(), state.GetTotalBytes())
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/snapshot/export/describe&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;jobId&quot;: &quot;12345&quot;
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>导出状态会依次经历<code translate="no">ExportSnapshotPending</code> 、<code translate="no">ExportSnapshotExecuting</code> 和<code translate="no">ExportSnapshotCompleted</code> ，或最终显示<code translate="no">ExportSnapshotFailed</code> 并附带失败原因。完成后，响应中还会包含已复制文件的数量（<code translate="no">copiedFiles</code>/<code translate="no">totalFiles</code> ）、引用字节数（<code translate="no">totalBytes</code> ），以及最重要的——导出快照元数据文件的<code translate="no">snapshotMetadataURI</code> ，您后续需要该文件来恢复该数据包。</p>
<h2 id="Restore-an-external-snapshot" class="common-anchor-header">还原外部快照<button data-href="#Restore-an-external-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以将导出包中的快照还原到新的 Collection 中。请传入已完成的导出作业报告的<code translate="no">snapshotMetadataURI</code> （参见<a href="#Monitor-export-jobs">“监控导出作业”</a>）。此操作为异步操作，并将返回一个作业 ID，您可以使用与普通还原操作相同的 restoration-state API 来跟踪该 ID。</p>
<p>由于导出的包具有可移植性，这也是跨集群恢复的途径：在源集群上导出快照，确保目标集群可访问该导出存储，然后在目标集群上进行恢复。</p>
<ul>
<li>如果元数据 URI 指向当前实例的对象存储（同一存储桶和端点），则可以省略 `<code translate="no">externalSpec</code>`。</li>
<li>否则，请传递<code translate="no">externalSpec</code> —— 这是一个包含<code translate="no">extfs</code> 设置（云提供商、区域、凭据）的 JSON 字符串，用于描述存储该包的外部存储。</li>
</ul>
<table>
<thead>
<tr><th>参数</th><th>描述</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">targetCollectionName</code></td><td>要还原到的新Collection的名称。该Collection必须不存在。</td></tr>
<tr><td><code translate="no">snapshotMetadataURI</code></td><td>已完成的导出作业中，导出快照元数据文件的 URI。</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>可选。包含用于存储该软件包的外部存储的<code translate="no">extfs</code> 设置的 JSON 字符串。当 URI 位于实例自身的存储中时，请省略此参数。</td></tr>
</tbody>
</table>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Note: pymilvus does not expose external snapshot restoration yet.</span>
<span class="hljs-comment"># Use the RESTful API or the Go SDK.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// java</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">restoreOpt := milvusclient.NewRestoreExternalSnapshotOption(
    <span class="hljs-string">&quot;restored_collection&quot;</span>,                     <span class="hljs-comment">// target collection (must not exist)</span>
    snapshotMetadataURI,                       <span class="hljs-comment">// from the completed export job</span>
)

jobID, err := client.RestoreExternalSnapshot(context.Background(), restoreOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-built_in">panic</span>(err)
}

fmt.Println(jobID)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/snapshot/restore_external&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;targetCollectionName&quot;: &quot;restored_collection&quot;,
    &quot;snapshotMetadataURI&quot;: &quot;&lt;snapshot_metadata_uri&gt;&quot;
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>有关监控恢复任务进度的详细信息，请参阅<a href="#Get-restoration-state">“获取恢复状态”</a>。</p>
<h2 id="List-restoration-jobs" class="common-anchor-header">列出恢复任务<button data-href="#List-restoration-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>您可以使用此 API 获取快照恢复作业列表，其中包括普通快照恢复和外部快照恢复。当您传入 Collection 名称时，仅返回目标为该 Collection 的作业；否则将列出所有恢复作业。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># List all restore jobs</span>
jobs = client.list_restore_snapshot_jobs()

<span class="hljs-keyword">for</span> job <span class="hljs-keyword">in</span> jobs:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Job <span class="hljs-subst">{job.job_id}</span>: <span class="hljs-subst">{job.snapshot_name}</span> -&gt; Collection <span class="hljs-subst">{job.collection_name}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  State: <span class="hljs-subst">{job.state}</span>, Progress: <span class="hljs-subst">{job.progress}</span>%&quot;</span>)

<span class="hljs-comment"># List restore jobs for a specific collection</span>
jobs = client.list_restore_snapshot_jobs(collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// List all restore jobs</span>
client.listRestoreSnapshotJobs(ListRestoreSnapshotJobsReq.builder()
        .collectionName(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">jobs, err := client.ListRestoreSnapshotJobs(context.Background(), milvusclient.NewListRestoreSnapshotJobsOption().WithCollectionName(<span class="hljs-string">&quot;my_collection&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

<span class="hljs-keyword">for</span> _, job := <span class="hljs-keyword">range</span> jobs {
    fmt.Printf(<span class="hljs-string">&quot;Job %d: %s -&gt; Collection %s\n&quot;</span>,
        job.GetJobId(), job.GetSnapshotName(), job.GetCollectionName())
    fmt.Printf(<span class="hljs-string">&quot;  State: %s, Progress: %d%%\n&quot;</span>,
        job.GetState().String(), job.GetProgress())
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// List all restore jobs</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">jobs</span> = client.<span class="hljs-title function_ invoke__">list_restore_snapshot_jobs</span>(
    ListRestoreSnapshotJobsRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;my_collection&quot;</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<span class="hljs-keyword">for</span> <span class="hljs-variable">job</span> <span class="hljs-keyword">in</span> jobs.<span class="hljs-title function_ invoke__">jobs</span>() {
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Job {}: {} -&gt; Collection {}&quot;</span>, job.<span class="hljs-title function_ invoke__">get_job_id</span>(), job.<span class="hljs-title function_ invoke__">get_snapshot_name</span>(), job.<span class="hljs-title function_ invoke__">get_collection_name</span>());
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  State: {:?}, Progress: {}%&quot;</span>, job.<span class="hljs-title function_ invoke__">get_state</span>(), job.<span class="hljs-title function_ invoke__">get_progress</span>());
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// List all restore jobs</span>
milvus::ListRestoreSnapshotJobsResponse jobs;
status = client-&gt;<span class="hljs-built_in">ListRestoreSnapshotJobs</span>(milvus::<span class="hljs-built_in">ListRestoreSnapshotJobsRequest</span>()
                                             .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;my_collection&quot;</span>),
                                         jobs);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// List all restore jobs</span>
<span class="hljs-keyword">const</span> jobs = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">listRestoreSnapshotJobs</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;my_collection&#x27;</span>
});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(jobs);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// List all restore jobs</span>
ListRestoreSnapshotJobsResp jobs = <span class="hljs-keyword">await</span> client.ListRestoreSnapshotJobsAsync(<span class="hljs-keyword">new</span> ListRestoreSnapshotJobsReq
{
    CollectionName = <span class="hljs-string">&quot;my_collection&quot;</span>
});
<span class="hljs-keyword">foreach</span> (RestoreSnapshotJobInfo job <span class="hljs-keyword">in</span> jobs.Jobs)
{
    Console.WriteLine(<span class="hljs-string">$&quot;Job <span class="hljs-subst">{job.JobId}</span>: <span class="hljs-subst">{job.SnapshotName}</span> -&gt; Collection <span class="hljs-subst">{job.CollectionName}</span>&quot;</span>);
    Console.WriteLine(<span class="hljs-string">$&quot;  State: <span class="hljs-subst">{job.State}</span>, Progress: <span class="hljs-subst">{job.Progress}</span>%&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/snapshot/list&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;my_collection&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Get-restoration-state" class="common-anchor-header">获取恢复状态<button data-href="#Get-restoration-state" class="anchor-icon" translate="no">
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
    </button></h2><p>获得恢复任务 ID 后，即可使用该 ID 查询恢复进度。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">state = client.get_restore_snapshot_state(job_id=<span class="hljs-number">12345</span>)

<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Job ID: <span class="hljs-subst">{state.job_id}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Snapshot Name: <span class="hljs-subst">{state.snapshot_name}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Collection: <span class="hljs-subst">{state.collection_name}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;State: <span class="hljs-subst">{state.state}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Progress: <span class="hljs-subst">{state.progress}</span>%&quot;</span>)
<span class="hljs-keyword">if</span> state.state == <span class="hljs-string">&quot;RestoreSnapshotFailed&quot;</span>:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Failure Reason: <span class="hljs-subst">{state.reason}</span>&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Time Cost: <span class="hljs-subst">{state.time_cost}</span>ms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Get restoration state</span>
client.getRestoreSnapshotState(GetRestoreSnapshotStateReq.builder()
        .jobId(<span class="hljs-number">12345L</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">stateOpt := milvusclient.NewGetRestoreSnapshotStateOption(<span class="hljs-number">12345</span>)

state, err := client.GetRestoreSnapshotState(context.Background(), stateOpt)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

fmt.Printf(<span class="hljs-string">&quot;Job ID: %d\n&quot;</span>, state.GetJobId())
fmt.Printf(<span class="hljs-string">&quot;Snapshot Name: %s\n&quot;</span>, state.GetSnapshotName())
fmt.Printf(<span class="hljs-string">&quot;Collection: %s\n&quot;</span>, state.GetCollectionName())
fmt.Printf(<span class="hljs-string">&quot;State: %s\n&quot;</span>, state.GetState().String())
fmt.Printf(<span class="hljs-string">&quot;Progress: %d%%\n&quot;</span>, state.GetProgress())
fmt.Printf(<span class="hljs-string">&quot;Time Cost: %dms\n&quot;</span>, state.GetTimeCost())
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Get restoration state</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">state</span> = client.<span class="hljs-title function_ invoke__">get_restore_snapshot_state</span>(
    GetRestoreSnapshotStateRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">job_id</span>(<span class="hljs-number">12345</span>)
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Job ID: {}&quot;</span>, state.<span class="hljs-title function_ invoke__">job_info</span>().<span class="hljs-title function_ invoke__">get_job_id</span>());
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Snapshot Name: {}&quot;</span>, state.<span class="hljs-title function_ invoke__">job_info</span>().<span class="hljs-title function_ invoke__">get_snapshot_name</span>());
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;State: {:?}&quot;</span>, state.<span class="hljs-title function_ invoke__">job_info</span>().<span class="hljs-title function_ invoke__">get_state</span>());
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Progress: {}%&quot;</span>, state.<span class="hljs-title function_ invoke__">job_info</span>().<span class="hljs-title function_ invoke__">get_progress</span>());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Get restoration state</span>
milvus::GetRestoreSnapshotStateResponse state;
status = client-&gt;<span class="hljs-built_in">GetRestoreSnapshotState</span>(milvus::<span class="hljs-built_in">GetRestoreSnapshotStateRequest</span>()
                                              .<span class="hljs-built_in">WithJobID</span>(<span class="hljs-number">12345</span>),
                                          state);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// node.js</span>
<span class="hljs-comment">// Get restoration state</span>
<span class="hljs-keyword">const</span> state = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">getRestoreSnapshotState</span>({
  <span class="hljs-attr">job_id</span>: <span class="hljs-number">12345</span>
});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(state);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Get restoration state</span>
GetRestoreSnapshotStateResp state = <span class="hljs-keyword">await</span> client.GetRestoreSnapshotStateAsync(<span class="hljs-keyword">new</span> GetRestoreSnapshotStateReq
{
    JobId = <span class="hljs-number">12345</span>
});
RestoreSnapshotJobInfo jobInfo = state.JobInfo;
Console.WriteLine(<span class="hljs-string">$&quot;Job ID: <span class="hljs-subst">{jobInfo.JobId}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Snapshot Name: <span class="hljs-subst">{jobInfo.SnapshotName}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Collection: <span class="hljs-subst">{jobInfo.CollectionName}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;State: <span class="hljs-subst">{jobInfo.State}</span>&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Progress: <span class="hljs-subst">{jobInfo.Progress}</span>%&quot;</span>);
Console.WriteLine(<span class="hljs-string">$&quot;Time Cost: <span class="hljs-subst">{jobInfo.TimeCost}</span>ms&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># restful</span>
curl --request POST \
  --url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/snapshot/describe&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  -d <span class="hljs-string">&#x27;{
    &quot;jobId&quot;: &quot;12345&quot;
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
