---
id: manage-snapshots.md
title: Mengelola SnapshotCompatible with Milvus 3.0.x
summary: >-
  Pelajari cara membuat, mencantumkan, mendeskripsikan, menandai, memulihkan,
  dan menghapus snapshot, serta memantau tugas pemulihan.
beta: Milvus 3.0.x
---
<h1 id="Manage-Snapshots" class="common-anchor-header">Mengelola Snapshot<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Manage-Snapshots" class="anchor-icon" translate="no">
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
    </button></h1><p>Dalam panduan ini, Anda akan mempelajari cara membuat dan mengelola snapshot, termasuk</p>
<ul>
<li><p><a href="#Create-snapshot">Membuat snapshot</a>,</p></li>
<li><p><a href="#List-snapshots">Menampilkan daftar snapshot</a>,</p></li>
<li><p><a href="#Describe-snapshot">Menjelaskan snapshot</a>,</p></li>
<li><p><a href="#Pinunpin-snapshot-data">Menandai/menghapus penandaan data snapshot</a>,</p></li>
<li><p><a href="#Restore-snapshot">Memulihkan snapshot</a>,</p></li>
<li><p><a href="#Drop-snapshot">Hapus snapshot</a>,</p></li>
<li><p><a href="#Export-a-snapshot">Ekspor snapshot</a>,</p></li>
<li><p><a href="#Monitor-export-jobs">Memantau pekerjaan ekspor</a>,</p></li>
<li><p><a href="#Restore-an-external-snapshot">Memulihkan snapshot eksternal</a>,</p></li>
<li><p><a href="#List-restoration-jobs">Tampilkan daftar tugas pemulihan</a>, dan</p></li>
<li><p><a href="#Get-restoration-state">Lihat status pemulihan</a>.</p></li>
</ul>
<h2 id="Create-snapshot" class="common-anchor-header">Buat snapshot<button data-href="#Create-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Sebelum membuat snapshot, Anda disarankan untuk menghentikan penulisan data ke koleksi tujuan dan memanggil ` <code translate="no">flush()</code> ` untuk menghindari kemungkinan kehilangan data.</p>
<div class="alert note">
<p>Memanggil ` <code translate="no">flush()</code> ` tidak wajib, tetapi sangat disarankan untuk menghindari kehilangan data. Jika Anda melewati langkah ini, snapshot hanya akan berisi data yang telah di-flush.</p>
</div>
<p>Saat memberi nama snapshot, gunakan nama yang jelas dan deskriptif, seperti <code translate="no">&quot;daily_backup_20240101&quot;</code> atau <code translate="no">&quot;v2.1_production_release&quot;</code>, serta hindari istilah umum seperti <code translate="no">&quot;backup1&quot;</code> dan <code translate="no">&quot;test&quot;</code>. Gunakan nama snapshot dengan bijak untuk membedakan snapshot di berbagai versi, lingkungan, dan tahap.</p>
<p>Anda juga dapat menentukan nilai opsional ` <code translate="no">compactionProtectionSeconds</code> `: selama sekian detik setelah pembuatan, segmen yang dirujuk oleh snapshot tersebut dilindungi dari proses pemadatan, sehingga berkas-berkas yang mendasari snapshot tidak digabungkan oleh pemadatan latar belakang (berguna, misalnya, sebelum mengekspor snapshot). Nilai default ` <code translate="no">0</code> ` menonaktifkan perlindungan tersebut.</p>
<p>Contoh kode di bawah ini mengasumsikan bahwa Anda sudah memiliki koleksi bernama <code translate="no">my_collection</code>.</p>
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
<h2 id="List-snapshots" class="common-anchor-header">Mendaftar snapshot<button data-href="#List-snapshots" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat menampilkan daftar nama-nama snapshot dari suatu koleksi.</p>
<p>Nama snapshot bersifat unik di dalam koleksinya masing-masing, dan beberapa koleksi mungkin menggunakan nama snapshot yang sama, sehingga nama koleksi selalu diperlukan, baik dalam panggilan SDK maupun permintaan RESTful API.</p>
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
<p>Dalam respons API RESTful, titik akhir daftar juga mengembalikan array ` <code translate="no">snapshotSummaries</code> ` bersama dengan nama-nama snapshot. Setiap ringkasan berisi ` <code translate="no">name</code>`, ` <code translate="no">description</code>`, ` <code translate="no">createTs</code> ` (cap waktu hibrida), dan ` <code translate="no">createUtcTs</code> ` (milidetik Unix), diurutkan dari yang terbaru ke yang terlama, sehingga Anda dapat memeriksa metadata snapshot tanpa perlu mendeskripsikan setiap snapshot secara terpisah.</p>
<h2 id="Describe-snapshot" class="common-anchor-header">Menjelaskan snapshot<button data-href="#Describe-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat memperoleh informasi terperinci mengenai snapshot tertentu.</p>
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
<p>Rincian snapshot mencakup partisi yang dicakup oleh snapshot dan, setelah snapshot diekspor, lokasi penyimpanan objek dari metadata snapshot (dikembalikan sebagai <code translate="no">s3Location</code> dalam respons API RESTful).</p>
<h2 id="Pinunpin-snapshot-data" class="common-anchor-header">Menandai/membatalkan penandaan data snapshot<button data-href="#Pinunpin-snapshot-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Selama pemulihan, Anda dapat mengunci snapshot untuk sementara melindungi data dasarnya dari pengumpulan sampah, dan membatalkan pengunciannya untuk melepaskan data tersebut.</p>
<p>Anda juga dapat menetapkan durasi time-to-live (TTL) untuk operasi penandaan tersebut sehingga data yang ditandai akan dilepaskan saat durasi tersebut berakhir.</p>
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
<h2 id="Restore-snapshot" class="common-anchor-header">Memulihkan snapshot<button data-href="#Restore-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat memulihkan snapshot ke koleksi baru. Operasi ini bersifat asinkron dan mengembalikan ID pekerjaan untuk melacak kemajuan pemulihan.</p>
<p>Pemulihan ini menggunakan mekanisme <strong>penyalinan segmen</strong> alih-alih impor data, yang lebih efisien karena</p>
<ul>
<li>menyalin file segmen (binlog, deltalog, file indeks) secara langsung dari penyimpanan snapshot</li>
<li>mempertahankan ID bidang dan ID indeks untuk memastikan kompatibilitas dengan berkas data yang sudah ada</li>
<li>menghindari penulisan ulang data dan pembuatan ulang indeks, sehingga waktu pemulihan menjadi jauh lebih cepat, dan</li>
<li>memastikan peningkatan kinerja 10 hingga 100 kali lipat dibandingkan dengan metode pencadangan dan pemulihan tradisional</li>
</ul>
<p>Untuk memulihkan snapshot, lakukan langkah-langkah berikut:</p>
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
<p>Untuk detail mengenai pemantauan kemajuan pekerjaan pemulihan, lihat <a href="#Get-restoration-state">Dapatkan status pemulihan</a>.</p>
<h2 id="Drop-snapshot" class="common-anchor-header">Hapus snapshot<button data-href="#Drop-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat menghapus snapshot jika sudah tidak diperlukan lagi. Disarankan untuk menghapus snapshot lama secara berkala guna menghemat ruang penyimpanan.</p>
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
<h2 id="Export-a-snapshot" class="common-anchor-header">Ekspor snapshot<button data-href="#Export-a-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Manifest snapshot berada di penyimpanan objek yang sama dengan koleksi sumber dan dihapus bersama dengan koleksi tersebut melalui proses garbage collection. Untuk menyimpan data snapshot lebih lama, Anda dapat mengekspor snapshot, beserta setiap file data yang dirujuknya, sebagai bundel mandiri ke jalur penyimpanan objek. Bundel yang diekspor</p>
<ul>
<li>bersifat portabel: Anda dapat memulihkannya di klaster yang sama nanti, atau memindahkan penyimpanan ke klaster lain dan memulihkannya di sana, dan</li>
<li>tetap utuh meskipun snapshot atau koleksi sumber dihapus.</li>
</ul>
<p>Proses ekspor berjalan sebagai pekerjaan asinkron dan mengembalikan ID pekerjaan. Perhatikan bahwa snapshot dari koleksi eksternal tidak dapat diekspor.</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">collectionName</code></td><td>Nama koleksi yang menyimpan snapshot.</td></tr>
<tr><td><code translate="no">snapshotName</code></td><td>Nama snapshot yang akan diekspor.</td></tr>
<tr><td><code translate="no">targetS3Path</code></td><td>Jalur tujuan untuk bundel yang diekspor, relatif terhadap bucket tujuan, seperti <code translate="no">&quot;exported/my_collection/&quot;</code>. URI lengkap seperti <code translate="no">&quot;s3://&lt;bucket&gt;/&lt;path&gt;/&quot;</code> juga diterima, asalkan bucket tersebut sesuai dengan konfigurasi penyimpanan tujuan.</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>Opsional. String JSON yang berisi pengaturan <code translate="no">extfs</code> (penyedia cloud, wilayah, kredensial) untuk penyimpanan tujuan selain penyimpanan objek instance itu sendiri. Lewati parameter ini untuk mengekspor ke dalam penyimpanan objek instance.</td></tr>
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
<p>Untuk detail mengenai cara melacak kemajuan ekspor, lihat <a href="#Monitor-export-jobs">Memantau pekerjaan ekspor</a>.</p>
<h2 id="Monitor-export-jobs" class="common-anchor-header">Memantau pekerjaan ekspor<button data-href="#Monitor-export-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Setelah Anda memiliki ID pekerjaan ekspor, Anda dapat menggunakannya untuk mengambil kemajuan dan hasil ekspor.</p>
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
<p>Status ekspor akan berubah dari " <code translate="no">ExportSnapshotPending</code>", " <code translate="no">ExportSnapshotExecuting</code>", dan " <code translate="no">ExportSnapshotCompleted</code>", atau berakhir dengan " <code translate="no">ExportSnapshotFailed</code> " beserta alasan kegagalan. Setelah selesai, respons juga mencakup jumlah file yang disalin (<code translate="no">copiedFiles</code>/<code translate="no">totalFiles</code>), jumlah byte yang direferensikan (<code translate="no">totalBytes</code>), dan yang paling penting, <code translate="no">snapshotMetadataURI</code> dari file metadata snapshot yang diekspor, yang Anda perlukan untuk memulihkan bundel tersebut nanti.</p>
<h2 id="Restore-an-external-snapshot" class="common-anchor-header">Memulihkan snapshot eksternal<button data-href="#Restore-an-external-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat memulihkan snapshot dari bundel yang diekspor ke koleksi baru. Masukkan <code translate="no">snapshotMetadataURI</code> yang dilaporkan oleh pekerjaan ekspor yang telah selesai (lihat <a href="#Monitor-export-jobs">Memantau pekerjaan ekspor</a>). Operasi ini bersifat asinkron dan mengembalikan ID pekerjaan yang dapat Anda lacak menggunakan API status pemulihan yang sama seperti yang digunakan untuk pemulihan biasa.</p>
<p>Karena bundel yang diekspor bersifat portabel, ini juga merupakan cara untuk pemulihan lintas kluster: ekspor snapshot di kluster sumber, pastikan penyimpanan yang diekspor dapat diakses dari kluster tujuan, dan pulihkan di sana.</p>
<ul>
<li>Jika URI metadata mengarah ke penyimpanan objek dari instance saat ini (bucket dan endpoint yang sama), Anda dapat mengabaikan ` <code translate="no">externalSpec</code>`.</li>
<li>Jika tidak, masukkan <code translate="no">externalSpec</code> — string JSON dengan pengaturan <code translate="no">extfs</code> (penyedia cloud, wilayah, kredensial) yang menjelaskan penyimpanan eksternal yang menyimpan bundel tersebut.</li>
</ul>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">targetCollectionName</code></td><td>Nama koleksi baru tempat pemulihan akan dilakukan. Koleksi tersebut belum boleh ada.</td></tr>
<tr><td><code translate="no">snapshotMetadataURI</code></td><td>URI berkas metadata snapshot yang diekspor, dari tugas ekspor yang telah selesai.</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>Opsional. String JSON yang berisi pengaturan <code translate="no">extfs</code> untuk penyimpanan eksternal yang menyimpan bundel tersebut. Abaikan parameter ini jika URI berada di penyimpanan instance itu sendiri.</td></tr>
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
<p>Untuk detail mengenai pemantauan kemajuan pekerjaan pemulihan, lihat <a href="#Get-restoration-state">Dapatkan status pemulihan</a>.</p>
<h2 id="List-restoration-jobs" class="common-anchor-header">Daftar pekerjaan pemulihan<button data-href="#List-restoration-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat menggunakan API ini untuk mendapatkan daftar pekerjaan pemulihan snapshot, termasuk pemulihan snapshot biasa dan eksternal. Saat Anda memasukkan nama koleksi, hanya pekerjaan yang menargetkan koleksi tersebut yang akan ditampilkan; sebaliknya, semua pekerjaan pemulihan akan ditampilkan.</p>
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
<h2 id="Get-restoration-state" class="common-anchor-header">Mendapatkan status pemulihan<button data-href="#Get-restoration-state" class="anchor-icon" translate="no">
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
    </button></h2><p>Setelah Anda memiliki ID pekerjaan pemulihan, Anda dapat menggunakannya untuk mengambil informasi kemajuan pemulihan.</p>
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
