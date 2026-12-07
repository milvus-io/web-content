---
id: manage-snapshots.md
title: Gestionar instantáneasCompatible with Milvus 3.0.x
summary: >-
  Aprende a crear, enumerar, describir, fijar, restaurar y eliminar
  instantáneas, así como a supervisar las tareas de restauración.
beta: Milvus 3.0.x
---
<h1 id="Manage-Snapshots" class="common-anchor-header">Gestionar instantáneas<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Manage-Snapshots" class="anchor-icon" translate="no">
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
    </button></h1><p>En esta guía, aprenderás a crear y gestionar instantáneas, incluyendo</p>
<ul>
<li><p><a href="#Create-snapshot">Crear una instantánea</a>,</p></li>
<li><p><a href="#List-snapshots">enumerar instantáneas</a>,</p></li>
<li><p><a href="#Describe-snapshot">Describir una instantánea</a>,</p></li>
<li><p><a href="#Pinunpin-snapshot-data">Anclar o desanclar datos de una instantánea</a>,</p></li>
<li><p><a href="#Restore-snapshot">Restaurar una instantánea</a>,</p></li>
<li><p><a href="#Drop-snapshot">Eliminar una instantánea</a>,</p></li>
<li><p><a href="#Export-a-snapshot">Exportar una instantánea</a>,</p></li>
<li><p><a href="#Monitor-export-jobs">Supervisar tareas de exportación</a>,</p></li>
<li><p><a href="#Restore-an-external-snapshot">Restaurar una instantánea externa</a>,</p></li>
<li><p><a href="#List-restoration-jobs">Mostrar una lista de tareas de restauración</a> y</p></li>
<li><p><a href="#Get-restoration-state">Obtener el estado de la restauración</a>.</p></li>
</ul>
<h2 id="Create-snapshot" class="common-anchor-header">Crear una instantánea<button data-href="#Create-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de crear una instantánea, se recomienda dejar de escribir datos en la colección de destino y llamar a ` <code translate="no">flush()</code> ` para evitar una posible pérdida de datos.</p>
<div class="alert note">
<p>La llamada a ` <code translate="no">flush()</code> ` no es obligatoria, pero se recomienda encarecidamente para evitar la pérdida de datos. Si se omite este paso, la instantánea solo contendrá los datos que ya se hayan vaciado.</p>
</div>
<p>Al nombrar una instantánea, utiliza nombres claros y descriptivos, como « <code translate="no">&quot;daily_backup_20240101&quot;</code> » o « <code translate="no">&quot;v2.1_production_release&quot;</code> », y evita términos genéricos, como « <code translate="no">&quot;backup1&quot;</code> » y « <code translate="no">&quot;test&quot;</code> ». Utiliza los nombres de las instantáneas con criterio para distinguirlas entre versiones, entornos y etapas.</p>
<p>También puede especificar un valor opcional para « <code translate="no">compactionProtectionSeconds</code> »: durante ese número de segundos tras la creación, los segmentos a los que hace referencia la instantánea quedan protegidos frente a la compactación, de modo que los archivos que respaldan la instantánea no se fusionan mediante la compactación en segundo plano (lo cual resulta útil, por ejemplo, antes de exportar la instantánea). El valor predeterminado « <code translate="no">0</code> » desactiva la protección.</p>
<p>Los ejemplos de código que se muestran a continuación dan por hecho que ya dispones de una colección denominada <code translate="no">my_collection</code>.</p>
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
<h2 id="List-snapshots" class="common-anchor-header">Listar instantáneas<button data-href="#List-snapshots" class="anchor-icon" translate="no">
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
    </button></h2><p>Puede obtener una lista de los nombres de las instantáneas de una colección.</p>
<p>Los nombres de las instantáneas son únicos dentro de sus respectivas colecciones, y varias colecciones pueden utilizar el mismo nombre de instantánea, por lo que siempre es necesario indicar el nombre de la colección, tanto en las llamadas al SDK como en las solicitudes a la API RESTful.</p>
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
<p>En las respuestas de la API RESTful, el punto final de la lista también devuelve una matriz de « <code translate="no">snapshotSummaries</code> » junto con los nombres de las instantáneas. Cada resumen incluye el « <code translate="no">name</code> », el « <code translate="no">description</code> », el « <code translate="no">createTs</code> » (una marca de tiempo híbrida) y el « <code translate="no">createUtcTs</code> » (milisegundos Unix) de la instantánea, ordenados de más reciente a más antiguo, lo que permite examinar los metadatos de las instantáneas sin necesidad de describir cada una de ellas individualmente.</p>
<h2 id="Describe-snapshot" class="common-anchor-header">Describir una instantánea<button data-href="#Describe-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Puedes obtener información detallada sobre una instantánea concreta.</p>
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
<p>Los detalles de la instantánea incluyen las particiones que abarca y, una vez exportada la instantánea, la ubicación en el almacenamiento de objetos de los metadatos de la instantánea (que se devuelven como « <code translate="no">s3Location</code> » en la respuesta de la API RESTful).</p>
<h2 id="Pinunpin-snapshot-data" class="common-anchor-header">Fijar/desfijar datos de una instantánea<button data-href="#Pinunpin-snapshot-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Durante la restauración, puedes fijar una instantánea para proteger temporalmente sus datos subyacentes de la recolección de basura, y desmarcarla para liberar los datos.</p>
<p>También puede establecer un tiempo de vida (TTL) para la operación de fijación, de modo que los datos fijados se liberen cuando expire dicho tiempo.</p>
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
<h2 id="Restore-snapshot" class="common-anchor-header">Restaurar una instantánea<button data-href="#Restore-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Se puede restaurar una instantánea en una nueva colección. Esta operación es asíncrona y devuelve un ID de trabajo para realizar el seguimiento del progreso de la restauración.</p>
<p>La restauración utiliza un mecanismo <strong>de copia de segmentos</strong> en lugar de la importación de datos, lo cual resulta más eficiente porque</p>
<ul>
<li>copia directamente los archivos de segmentos (binlogs, deltalogs, archivos de índice) desde el almacenamiento de instantáneas</li>
<li>conserva los ID de campo y los ID de índice para garantizar la compatibilidad con los archivos de datos existentes</li>
<li>evita la reescritura de datos y la reconstrucción de índices, lo que se traduce en tiempos de restauración significativamente más rápidos, y</li>
<li>garantiza un aumento del rendimiento de entre 10 y 100 veces en comparación con los métodos tradicionales de copia de seguridad y restauración</li>
</ul>
<p>Para restaurar una instantánea, haz lo siguiente:</p>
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
<p>Para obtener más información sobre cómo supervisar el progreso de una tarea de restauración, consulta <a href="#Get-restoration-state">Obtener el estado de la restauración</a>.</p>
<h2 id="Drop-snapshot" class="common-anchor-header">Eliminar una instantánea<button data-href="#Drop-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Puede eliminar una instantánea si ya no la necesita. Se recomienda eliminar las instantáneas antiguas con regularidad para ahorrar espacio de almacenamiento.</p>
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
<h2 id="Export-a-snapshot" class="common-anchor-header">Exportar una instantánea<button data-href="#Export-a-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>El manifiesto de una instantánea se almacena en el mismo almacenamiento de objetos que la colección de origen y se elimina junto con esta mediante el recolector de basura. Para conservar los datos de la instantánea más allá de ese momento, puede exportar una instantánea, junto con todos los archivos de datos a los que hace referencia, como un paquete autónomo a una ruta de almacenamiento de objetos. El paquete exportado</p>
<ul>
<li>es portátil: puede restaurarlo más tarde en el mismo clúster, o transferir el almacenamiento a otro clúster y restaurarlo allí, y</li>
<li>permanece intacto aunque se elimine la instantánea o la colección de origen.</li>
</ul>
<p>La exportación se ejecuta como un trabajo asíncrono y devuelve un ID de trabajo. Ten en cuenta que las instantáneas de colecciones externas no se pueden exportar.</p>
<table>
<thead>
<tr><th>Parámetro</th><th>Descripción</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">collectionName</code></td><td>Nombre de la colección que contiene la instantánea.</td></tr>
<tr><td><code translate="no">snapshotName</code></td><td>Nombre de la instantánea que se va a exportar.</td></tr>
<tr><td><code translate="no">targetS3Path</code></td><td>Ruta de destino del paquete exportado, relativa al depósito de destino, como <code translate="no">&quot;exported/my_collection/&quot;</code>. También se acepta una URI completa, como <code translate="no">&quot;s3://&lt;bucket&gt;/&lt;path&gt;/&quot;</code>, siempre que el depósito coincida con la configuración de almacenamiento de destino.</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>Opcional. Una cadena JSON con la configuración de <code translate="no">extfs</code> (proveedor de nube, región, credenciales) para un almacenamiento de destino distinto del propio de la instancia. Omítela para exportar al almacenamiento de objetos de la propia instancia.</td></tr>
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
<p>Para obtener más información sobre cómo realizar un seguimiento del progreso de la exportación, consulta <a href="#Monitor-export-jobs">«Supervisar trabajos de exportación</a>».</p>
<h2 id="Monitor-export-jobs" class="common-anchor-header">Supervisar trabajos de exportación<button data-href="#Monitor-export-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Una vez que disponga de un ID de tarea de exportación, puede utilizarlo para consultar el progreso y el resultado de la exportación.</p>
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
<p>El estado de la exportación pasa por « <code translate="no">ExportSnapshotPending</code> », « <code translate="no">ExportSnapshotExecuting</code> » y « <code translate="no">ExportSnapshotCompleted</code> », o bien finaliza con « <code translate="no">ExportSnapshotFailed</code> » y un motivo de error. Una vez completada, la respuesta también incluye el número de archivos copiados (<code translate="no">copiedFiles</code>/<code translate="no">totalFiles</code>), los bytes referenciados (<code translate="no">totalBytes</code>) y, lo más importante, la URL <code translate="no">snapshotMetadataURI</code> del archivo de metadatos de la instantánea exportada, que necesitarás para restaurar el paquete más adelante.</p>
<h2 id="Restore-an-external-snapshot" class="common-anchor-header">Restaurar una instantánea externa<button data-href="#Restore-an-external-snapshot" class="anchor-icon" translate="no">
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
    </button></h2><p>Puede restaurar una instantánea desde un paquete exportado a una nueva colección. Indique el <code translate="no">snapshotMetadataURI</code> que se muestra al finalizar el trabajo de exportación (véase <a href="#Monitor-export-jobs">«Supervisar trabajos de exportación»</a>). Esta operación es asíncrona y devuelve un ID de trabajo que puede rastrear mediante las mismas API de estado de restauración que se utilizan para las restauraciones habituales.</p>
<p>Dado que un paquete exportado es portátil, esta es también la vía para la recuperación entre clústeres: exporta la instantánea en el clúster de origen, haz que el almacenamiento exportado sea accesible desde el clúster de destino y restaura la instantánea allí.</p>
<ul>
<li>Si el URI de metadatos apunta al almacenamiento de objetos de la instancia actual (mismo bucket y mismo punto final), puede omitir ` <code translate="no">externalSpec</code>`.</li>
<li>De lo contrario, se debe pasar <code translate="no">externalSpec</code>, una cadena JSON con la configuración de <code translate="no">extfs</code> (proveedor de nube, región, credenciales) que describe el almacenamiento externo que contiene el paquete.</li>
</ul>
<table>
<thead>
<tr><th>Parámetro</th><th>Descripción</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">targetCollectionName</code></td><td>Nombre de la nueva colección en la que se va a restaurar. No debe existir.</td></tr>
<tr><td><code translate="no">snapshotMetadataURI</code></td><td>URI del archivo de metadatos de la instantánea exportada, procedente del trabajo de exportación completado.</td></tr>
<tr><td><code translate="no">externalSpec</code></td><td>Opcional. Una cadena JSON con la configuración de <code translate="no">extfs</code> para el almacenamiento externo que contiene el paquete. Omítela cuando la URI se encuentre en el propio almacenamiento de la instancia.</td></tr>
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
<p>Para obtener más información sobre cómo supervisar el progreso del trabajo de restauración, consulta <a href="#Get-restoration-state">Obtener el estado de la restauración</a>.</p>
<h2 id="List-restoration-jobs" class="common-anchor-header">Listar tareas de restauración<button data-href="#List-restoration-jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Puede utilizar esta API para obtener una lista de trabajos de restauración de instantáneas, incluidas tanto las restauraciones de instantáneas normales como las externas. Al pasar un nombre de colección, solo se devuelven los trabajos cuyo destino sea esa colección; de lo contrario, se enumeran todos los trabajos de restauración.</p>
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
<h2 id="Get-restoration-state" class="common-anchor-header">Obtener el estado de la restauración<button data-href="#Get-restoration-state" class="anchor-icon" translate="no">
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
    </button></h2><p>Una vez que disponga del ID de un trabajo de restauración, puede utilizarlo para consultar el progreso de la restauración.</p>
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
