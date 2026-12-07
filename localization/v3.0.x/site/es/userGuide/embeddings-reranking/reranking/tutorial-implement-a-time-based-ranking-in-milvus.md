---
id: tutorial-implement-a-time-based-ranking-in-milvus.md
title: 'Tutorial: Implement Time-based Ranking in MilvusCompatible with Milvus 2.6.x'
summary: >-
  En muchas aplicaciones de búsqueda, la actualidad del contenido es tan
  importante como su relevancia. Los artículos de noticias, los listados de
  productos, las publicaciones en redes sociales y los artículos de
  investigación se benefician de sistemas de clasificación que equilibran la
  relevancia semántica con la actualidad. Este tutorial muestra cómo implementar
  una clasificación basada en el tiempo en Milvus utilizando clasificadores de
  decaimiento.
beta: Milvus 2.6.x
---
<h1 id="Tutorial-Implement-Time-based-Ranking-in-Milvus" class="common-anchor-header">Tutorial: Implement Time-based Ranking in Milvus<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.x</span><button data-href="#Tutorial-Implement-Time-based-Ranking-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h1><p>In many search applications, the freshness of content is just as important as its relevance. News articles, product listings, social media posts, and research papers all benefit from ranking systems that balance semantic relevance with recency. This tutorial demonstrates how to implement time-based ranking in Milvus using decay rankers.</p>
<h2 id="Understand-decay-rankers-in-Milvus" class="common-anchor-header">Understand decay rankers in Milvus<button data-href="#Understand-decay-rankers-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Decay rankers allow you to boost or penalize documents based on numeric values (like timestamps) relative to a reference point. For time-based ranking, this means newer documents can receive higher scores than older ones, even when their semantic relevance is similar.</p>
<p>Milvus supports three types of decay rankers:</p>
<ul>
<li><p><strong>Gaussian</strong> (<code translate="no">gauss</code>): A bell-shaped curve providing smooth, gradual decay</p></li>
<li><p><strong>Exponential</strong> (<code translate="no">exp</code>): Creates a sharper initial drop-off for strongly emphasizing recent content</p></li>
<li><p><strong>Linear</strong> (<code translate="no">linear</code>): A straight-line decay that is predictable and easy to understand</p></li>
</ul>
<p>Each ranker has different characteristics that make them suitable for various use cases. For more information, refer to <a href="/docs/es/decay-ranker-overview.md">Decay Ranker Overview</a>.</p>
<h2 id="Build-a-time-aware-search-system" class="common-anchor-header">Build a time-aware search system<button data-href="#Build-a-time-aware-search-system" class="anchor-icon" translate="no">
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
    </button></h2><p>We’ll create a news article search system that demonstrates how to effectively rank content based on both relevance and time. Let’s start with the implementation:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> datetime
<span class="hljs-keyword">import</span> matplotlib.pyplot <span class="hljs-keyword">as</span> plt
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> (
    MilvusClient,
    DataType,
    Function,
    FunctionType,
    AnnSearchRequest,
)

<span class="hljs-comment"># Create connection to the Milvus server</span>
client = MilvusClient(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Define collection name</span>
collection_name = <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>

<span class="hljs-comment"># Clean up any existing collection with the same name</span>
client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> io.milvus.common.clientenum.FunctionType;
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.ConsistencyLevel;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.DropCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.AnnSearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.FunctionScore;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.HybridSearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.InsertReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.SearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.data.EmbeddedText;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.ranker.DecayRanker;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.response.SearchResp;
<span class="hljs-keyword">import</span> java.text.SimpleDateFormat;
<span class="hljs-keyword">import</span> java.util.ArrayList;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> java.util.Date;
<span class="hljs-keyword">import</span> java.util.HashMap;
<span class="hljs-keyword">import</span> java.util.List;

<span class="hljs-type">String</span> <span class="hljs-variable">collectionName</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>;
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build());
client.dropCollection(DropCollectionReq.builder().collectionName(collectionName).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>
    <span class="hljs-string">&quot;math&quot;</span>
    <span class="hljs-string">&quot;time&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()
client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;root:Milvus&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}

collectionName := <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>
_ = client.DropCollection(ctx, milvusclient.NewDropCollectionOption(collectionName))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> chrono::{DateTime, Utc};
<span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;
<span class="hljs-keyword">use</span> std::collections::HashMap;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">collection_name</span> = <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>;
client.<span class="hljs-title function_ invoke__">drop_collection</span>(DropCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>().<span class="hljs-title function_ invoke__">collection_name</span>(collection_name).<span class="hljs-title function_ invoke__">build</span>()?).<span class="hljs-keyword">await</span>.<span class="hljs-title function_ invoke__">ok</span>();
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;cmath&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;ctime&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iomanip&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;memory&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;string&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;vector&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
milvus::ConnectParam connect_param{<span class="hljs-string">&quot;http://localhost:19530&quot;</span>};
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(connect_param);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

std::string collection_name = <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>;
status = client-&gt;<span class="hljs-built_in">DropCollection</span>(milvus::<span class="hljs-built_in">DropCollectionRequest</span>().<span class="hljs-built_in">WithCollectionName</span>(collection_name));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">DataType</span>, <span class="hljs-title class_">FunctionType</span>, <span class="hljs-title class_">IndexType</span>, <span class="hljs-title class_">MetricType</span>, <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-attr">token</span>: <span class="hljs-string">&quot;root:Milvus&quot;</span> });
<span class="hljs-keyword">const</span> collection_name = <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>;

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">dropCollection</span>({ collection_name });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Collection;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dml;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Responses.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;
<span class="hljs-keyword">using</span> System.Collections.Generic;

<span class="hljs-keyword">using</span> <span class="hljs-keyword">var</span> client = <span class="hljs-keyword">new</span> MilvusClientV2(<span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    ApiKey = <span class="hljs-string">&quot;root:Milvus&quot;</span>
});
<span class="hljs-keyword">await</span> client.ConnectAsync();

<span class="hljs-comment">// Define collection name</span>
<span class="hljs-keyword">const</span> <span class="hljs-built_in">string</span> collectionName = <span class="hljs-string">&quot;news_articles_tutorial&quot;</span>;

<span class="hljs-comment">// Clean up any existing collection with the same name</span>
<span class="hljs-keyword">await</span> client.DropCollectionAsync(<span class="hljs-keyword">new</span> DropCollectionReq { CollectionName = collectionName });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/drop&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{&quot;collectionName&quot;: &quot;news_articles_tutorial&quot;}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-1-Design-the-schema" class="common-anchor-header">Step 1: Design the schema<button data-href="#Step-1-Design-the-schema" class="anchor-icon" translate="no">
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
    </button></h2><p>For time-based search, we need to store the publication timestamp along with the content:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Create schema with fields for content and temporal information</span>
schema = client.create_schema(enable_dynamic_field=<span class="hljs-literal">False</span>, auto_id=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;headline&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">200</span>, enable_analyzer=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;content&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">2000</span>, enable_analyzer=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;dense&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">1024</span>)  <span class="hljs-comment"># For dense embeddings</span>
schema.add_field(<span class="hljs-string">&quot;sparse_vector&quot;</span>, DataType.SPARSE_FLOAT_VECTOR)  <span class="hljs-comment"># For sparse (BM25) search</span>
schema.add_field(<span class="hljs-string">&quot;publish_date&quot;</span>, DataType.INT64)  <span class="hljs-comment"># Timestamp for decay ranking</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder().build();
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;id&quot;</span>).dataType(DataType.Int64).isPrimaryKey(<span class="hljs-literal">true</span>).autoID(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;headline&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">200</span>).enableAnalyzer(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;content&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">2000</span>).enableAnalyzer(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;dense&quot;</span>).dataType(DataType.FloatVector).dimension(<span class="hljs-number">1024</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;sparse_vector&quot;</span>).dataType(DataType.SparseFloatVector).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;publish_date&quot;</span>).dataType(DataType.Int64).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">schema := entity.NewSchema().
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;id&quot;</span>).WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(<span class="hljs-literal">true</span>).WithIsAutoID(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;headline&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">200</span>).WithEnableAnalyzer(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;content&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">2000</span>).WithEnableAnalyzer(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;dense&quot;</span>).WithDataType(entity.FieldTypeFloatVector).WithDim(<span class="hljs-number">1024</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;sparse_vector&quot;</span>).WithDataType(entity.FieldTypeSparseVector)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;publish_date&quot;</span>).WithDataType(entity.FieldTypeInt64))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = CollectionSchema::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;id&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64).<span class="hljs-title function_ invoke__">primary_key</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_ invoke__">auto_id</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;headline&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">200</span>).<span class="hljs-title function_ invoke__">enable_analyzer</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;content&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">2000</span>).<span class="hljs-title function_ invoke__">enable_analyzer</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;dense&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::FloatVector).<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">1024</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::SparseFloatVector))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;publish_date&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">auto</span> schema = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;();
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;id&quot;</span>, milvus::DataType::INT64).<span class="hljs-built_in">WithPrimaryKey</span>(<span class="hljs-literal">true</span>).<span class="hljs-built_in">WithAutoID</span>(<span class="hljs-literal">true</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;headline&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">200</span>).<span class="hljs-built_in">EnableAnalyzer</span>(<span class="hljs-literal">true</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;content&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">2000</span>).<span class="hljs-built_in">EnableAnalyzer</span>(<span class="hljs-literal">true</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;dense&quot;</span>, milvus::DataType::FLOAT_VECTOR).<span class="hljs-built_in">WithDimension</span>(<span class="hljs-number">1024</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>, milvus::DataType::SPARSE_FLOAT_VECTOR));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;publish_date&quot;</span>, milvus::DataType::INT64));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> fields = [
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span>, <span class="hljs-attr">is_primary_key</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">autoID</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">200</span>, <span class="hljs-attr">enable_analyzer</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">2000</span>, <span class="hljs-attr">enable_analyzer</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">FloatVector</span>, <span class="hljs-attr">dim</span>: <span class="hljs-number">1024</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">SparseFloatVector</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;publish_date&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Create schema with fields for content and temporal information</span>
<span class="hljs-keyword">var</span> schema = <span class="hljs-keyword">new</span> CollectionSchema
{
    Fields =
    {
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;id&quot;</span>, DataType.Int64, isPrimaryKey: <span class="hljs-literal">true</span>, autoId: <span class="hljs-literal">true</span>),
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;headline&quot;</span>, maxLength: <span class="hljs-number">200</span>, enableAnalyzer: <span class="hljs-literal">true</span>),
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;content&quot;</span>, maxLength: <span class="hljs-number">2000</span>, enableAnalyzer: <span class="hljs-literal">true</span>),
        FieldSchema.CreateFloatVector(<span class="hljs-string">&quot;dense&quot;</span>, dimension: <span class="hljs-number">1024</span>), <span class="hljs-comment">// For dense embeddings</span>
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;sparse_vector&quot;</span>, DataType.SparseFloatVector), <span class="hljs-comment">// For sparse (BM25) search</span>
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;publish_date&quot;</span>, DataType.Int64) <span class="hljs-comment">// Timestamp for decay ranking</span>
    }
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">fields=<span class="hljs-string">&#x27;[
  {&quot;fieldName&quot;: &quot;id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
  {&quot;fieldName&quot;: &quot;headline&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: 200, &quot;enable_analyzer&quot;: true}},
  {&quot;fieldName&quot;: &quot;content&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: 2000, &quot;enable_analyzer&quot;: true}},
  {&quot;fieldName&quot;: &quot;dense&quot;, &quot;dataType&quot;: &quot;FloatVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: 1024}},
  {&quot;fieldName&quot;: &quot;sparse_vector&quot;, &quot;dataType&quot;: &quot;SparseFloatVector&quot;},
  {&quot;fieldName&quot;: &quot;publish_date&quot;, &quot;dataType&quot;: &quot;Int64&quot;}
]&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-2-Set-up-embedding-functions" class="common-anchor-header">Step 2: Set up embedding functions<button data-href="#Step-2-Set-up-embedding-functions" class="anchor-icon" translate="no">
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
    </button></h2><p>We’ll configure both dense (semantic) and sparse (keyword) embedding functions:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Create embedding function for semantic search</span>
text_embedding_function = Function(
    name=<span class="hljs-string">&quot;siliconflow_embedding&quot;</span>,
    function_type=FunctionType.TEXTEMBEDDING,
    input_field_names=[<span class="hljs-string">&quot;content&quot;</span>],
    output_field_names=[<span class="hljs-string">&quot;dense&quot;</span>],
    params={
        <span class="hljs-string">&quot;provider&quot;</span>: <span class="hljs-string">&quot;siliconflow&quot;</span>,
        <span class="hljs-string">&quot;model_name&quot;</span>: <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>,
        <span class="hljs-string">&quot;credential&quot;</span>: <span class="hljs-string">&quot;your-api-key&quot;</span>
    }
)
schema.add_function(text_embedding_function)

<span class="hljs-comment"># Create BM25 function for keyword search</span>
bm25_function = Function(
    name=<span class="hljs-string">&quot;bm25&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;content&quot;</span>],
    output_field_names=[<span class="hljs-string">&quot;sparse_vector&quot;</span>],
    function_type=FunctionType.BM25,
)
schema.add_function(bm25_function)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">schema.addFunction(CreateCollectionReq.Function.builder()
        .name(<span class="hljs-string">&quot;siliconflow_embedding&quot;</span>)
        .functionType(FunctionType.TEXTEMBEDDING)
        .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;content&quot;</span>))
        .outputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;dense&quot;</span>))
        .param(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;siliconflow&quot;</span>)
        .param(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>)
        .param(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;your-api-key&quot;</span>)
        .build());

schema.addFunction(CreateCollectionReq.Function.builder()
        .name(<span class="hljs-string">&quot;bm25&quot;</span>)
        .functionType(FunctionType.BM25)
        .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;content&quot;</span>))
        .outputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;sparse_vector&quot;</span>))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">textEmbeddingFunction := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;siliconflow_embedding&quot;</span>).
    WithType(entity.FunctionTypeTextEmbedding).
    WithInputFields(<span class="hljs-string">&quot;content&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;dense&quot;</span>).
    WithParam(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;siliconflow&quot;</span>).
    WithParam(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>).
    WithParam(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;your-api-key&quot;</span>)

schema = schema.WithFunction(textEmbeddingFunction)

bm25Function := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;bm25&quot;</span>).
    WithType(entity.FunctionTypeBM25).
    WithInputFields(<span class="hljs-string">&quot;content&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;sparse_vector&quot;</span>)

schema = schema.WithFunction(bm25Function)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = schema.<span class="hljs-title function_ invoke__">add_function</span>(
    Function::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;siliconflow_embedding&quot;</span>)
        .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::TextEmbedding)
        .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;content&quot;</span>])
        .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;dense&quot;</span>])
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;siliconflow&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;your-api-key&quot;</span>),
);

<span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = schema.<span class="hljs-title function_ invoke__">add_function</span>(
    Function::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;bm25&quot;</span>)
        .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Bm25)
        .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;content&quot;</span>])
        .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;sparse_vector&quot;</span>]),
);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">auto</span> embedding_function = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::Function&gt;(<span class="hljs-string">&quot;siliconflow_embedding&quot;</span>, milvus::FunctionType::TEXTEMBEDDING);
embedding_function-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;content&quot;</span>);
embedding_function-&gt;<span class="hljs-built_in">AddOutputFieldName</span>(<span class="hljs-string">&quot;dense&quot;</span>);
embedding_function-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;siliconflow&quot;</span>);
embedding_function-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>);
embedding_function-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;your-api-key&quot;</span>);
schema-&gt;<span class="hljs-built_in">AddFunction</span>(embedding_function);

<span class="hljs-keyword">auto</span> bm25_function = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::Function&gt;(<span class="hljs-string">&quot;bm25&quot;</span>, milvus::FunctionType::BM25);
bm25_function-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;content&quot;</span>);
bm25_function-&gt;<span class="hljs-built_in">AddOutputFieldName</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>);
schema-&gt;<span class="hljs-built_in">AddFunction</span>(bm25_function);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> functions = [
  {
    <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;siliconflow_embedding&quot;</span>,
    <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">TEXTEMBEDDING</span>,
    <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;content&quot;</span>],
    <span class="hljs-attr">output_field_names</span>: [<span class="hljs-string">&quot;dense&quot;</span>],
    <span class="hljs-attr">params</span>: { <span class="hljs-attr">provider</span>: <span class="hljs-string">&quot;siliconflow&quot;</span>, <span class="hljs-attr">model_name</span>: <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>, <span class="hljs-attr">credential</span>: <span class="hljs-string">&quot;your-api-key&quot;</span> },
  },
  {
    <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;bm25&quot;</span>,
    <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">BM25</span>,
    <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;content&quot;</span>],
    <span class="hljs-attr">output_field_names</span>: [<span class="hljs-string">&quot;sparse_vector&quot;</span>],
    <span class="hljs-attr">params</span>: {},
  },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Create embedding function for semantic search</span>
<span class="hljs-keyword">var</span> textEmbeddingFunction = <span class="hljs-keyword">new</span> Function(
    <span class="hljs-string">&quot;siliconflow_embedding&quot;</span>,
    FunctionType.TextEmbedding,
    inputFieldNames: <span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;content&quot;</span> },
    outputFieldNames: <span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;dense&quot;</span> })
{
    Params = <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">string</span>&gt;
    {
        [<span class="hljs-string">&quot;provider&quot;</span>] = <span class="hljs-string">&quot;siliconflow&quot;</span>,
        [<span class="hljs-string">&quot;model_name&quot;</span>] = <span class="hljs-string">&quot;BAAI/bge-large-en-v1.5&quot;</span>,
        [<span class="hljs-string">&quot;credential&quot;</span>] = <span class="hljs-string">&quot;your-api-key&quot;</span>
    }
};
schema.Functions.Add(textEmbeddingFunction);

<span class="hljs-comment">// Create BM25 function for keyword search</span>
schema.Functions.Add(<span class="hljs-keyword">new</span> Function(
    <span class="hljs-string">&quot;bm25&quot;</span>,
    FunctionType.Bm25,
    inputFieldNames: <span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;content&quot;</span> },
    outputFieldNames: <span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;sparse_vector&quot;</span> }));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">functions</span>=<span class="hljs-string">&#x27;[
  {
    &quot;name&quot;: &quot;siliconflow_embedding&quot;,
    &quot;type&quot;: &quot;TextEmbedding&quot;,
    &quot;inputFieldNames&quot;: [&quot;content&quot;],
    &quot;outputFieldNames&quot;: [&quot;dense&quot;],
    &quot;params&quot;: {&quot;provider&quot;: &quot;siliconflow&quot;, &quot;model_name&quot;: &quot;BAAI/bge-large-en-v1.5&quot;, &quot;credential&quot;: &quot;your-api-key&quot;}
  },
  {
    &quot;name&quot;: &quot;bm25&quot;,
    &quot;type&quot;: &quot;BM25&quot;,
    &quot;inputFieldNames&quot;: [&quot;content&quot;],
    &quot;outputFieldNames&quot;: [&quot;sparse_vector&quot;]
  }
]&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>For details on how to use Milvus embedding functions, refer to <a href="/docs/es/embedding-function-overview.md">Embedding Function Overview</a>.</p>
<h2 id="Step-3-Configure-index-parameters" class="common-anchor-header">Step 3: Configure index parameters<button data-href="#Step-3-Configure-index-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>Let’s set up the appropriate index parameters for fast vector search:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Set up indexes for fast search</span>
index_params = client.prepare_index_params()

<span class="hljs-comment"># Dense vector index</span>
index_params.add_index(field_name=<span class="hljs-string">&quot;dense&quot;</span>, index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>, metric_type=<span class="hljs-string">&quot;L2&quot;</span>)

<span class="hljs-comment"># Sparse vector index</span>
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    index_name=<span class="hljs-string">&quot;sparse_inverted_index&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>,
)

<span class="hljs-comment"># Create the collection with our schema and indexes</span>
client.create_collection(
    collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">denseIndex</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;dense&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.L2)
        .build();

<span class="hljs-type">IndexParam</span> <span class="hljs-variable">sparseIndex</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;sparse_vector&quot;</span>)
        .indexName(<span class="hljs-string">&quot;sparse_inverted_index&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.BM25)
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(Arrays.asList(denseIndex, sparseIndex))
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">denseIndex := milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;dense&quot;</span>, index.NewAutoIndex(entity.L2)).
    WithIndexName(<span class="hljs-string">&quot;dense&quot;</span>)

sparseIndex := milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;sparse_vector&quot;</span>, index.NewAutoIndex(entity.BM25)).
    WithIndexName(<span class="hljs-string">&quot;sparse_inverted_index&quot;</span>)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(collectionName, schema).
    WithIndexOptions(denseIndex, sparseIndex).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">index_params</span> = <span class="hljs-built_in">vec!</span>[
    IndexParam::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;dense&quot;</span>).<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex).<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::L2),
    IndexParam::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>).<span class="hljs-title function_ invoke__">index_name</span>(<span class="hljs-string">&quot;sparse_inverted_index&quot;</span>).<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex).<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::Bm25),
];

client.<span class="hljs-title function_ invoke__">create_collection</span>(CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
    .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
    .<span class="hljs-title function_ invoke__">schema</span>(schema)
    .<span class="hljs-title function_ invoke__">index_params</span>(index_params)
    .<span class="hljs-title function_ invoke__">consistency_level</span>(ConsistencyLevel::Strong)
    .<span class="hljs-title function_ invoke__">build</span>()?)
.<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-function">milvus::IndexDesc <span class="hljs-title">dense_index</span><span class="hljs-params">(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-string">&quot;dense&quot;</span>, milvus::IndexType::AUTOINDEX, milvus::MetricType::L2)</span></span>;
<span class="hljs-function">milvus::IndexDesc <span class="hljs-title">sparse_index</span><span class="hljs-params">(<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-string">&quot;sparse_inverted_index&quot;</span>, milvus::IndexType::AUTOINDEX, milvus::MetricType::BM25)</span></span>;

status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
                                     .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                     .<span class="hljs-built_in">WithCollectionSchema</span>(schema)
                                     .<span class="hljs-built_in">WithConsistencyLevel</span>(milvus::ConsistencyLevel::STRONG));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }

status = client-&gt;<span class="hljs-built_in">CreateIndex</span>(milvus::<span class="hljs-built_in">CreateIndexRequest</span>()
                                 .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                 .<span class="hljs-built_in">AddIndex</span>(std::<span class="hljs-built_in">move</span>(dense_index))
                                 .<span class="hljs-built_in">AddIndex</span>(std::<span class="hljs-built_in">move</span>(sparse_index)));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> denseIndex = {
  <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;dense&quot;</span>,
  <span class="hljs-attr">index_type</span>: <span class="hljs-title class_">IndexType</span>.<span class="hljs-property">AUTOINDEX</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-title class_">MetricType</span>.<span class="hljs-property">L2</span>,
};

<span class="hljs-keyword">const</span> sparseIndex = {
  <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;sparse_vector&quot;</span>,
  <span class="hljs-attr">index_name</span>: <span class="hljs-string">&quot;sparse_inverted_index&quot;</span>,
  <span class="hljs-attr">index_type</span>: <span class="hljs-title class_">IndexType</span>.<span class="hljs-property">AUTOINDEX</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-title class_">MetricType</span>.<span class="hljs-property">BM25</span>,
};

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
  collection_name,
  fields,
  functions,
  <span class="hljs-attr">index_params</span>: [denseIndex, sparseIndex],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Set up indexes for fast search and create the collection</span>
<span class="hljs-keyword">await</span> client.CreateCollectionAsync(<span class="hljs-keyword">new</span> CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    ConsistencyLevel = ConsistencyLevel.Strong,
    Indexes = <span class="hljs-keyword">new</span>[]
    {
        <span class="hljs-comment">// Dense vector index</span>
        <span class="hljs-keyword">new</span> IndexParam(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-string">&quot;dense&quot;</span>, IndexType.AutoIndex, MetricType.L2),
        <span class="hljs-comment">// Sparse vector index</span>
        <span class="hljs-keyword">new</span> IndexParam(<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-string">&quot;sparse_inverted_index&quot;</span>, IndexType.AutoIndex, MetricType.Bm25)
    }
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;news_articles_tutorial&quot;,
    &quot;schema&quot;: {
        &quot;fields&quot;: [
            {&quot;fieldName&quot;: &quot;id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
            {&quot;fieldName&quot;: &quot;headline&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: 200, &quot;enable_analyzer&quot;: true}},
            {&quot;fieldName&quot;: &quot;content&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: 2000, &quot;enable_analyzer&quot;: true}},
            {&quot;fieldName&quot;: &quot;dense&quot;, &quot;dataType&quot;: &quot;FloatVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: 1024}},
            {&quot;fieldName&quot;: &quot;sparse_vector&quot;, &quot;dataType&quot;: &quot;SparseFloatVector&quot;},
            {&quot;fieldName&quot;: &quot;publish_date&quot;, &quot;dataType&quot;: &quot;Int64&quot;}
        ],
        &quot;functions&quot;: [
            {&quot;name&quot;: &quot;siliconflow_embedding&quot;, &quot;type&quot;: &quot;TextEmbedding&quot;, &quot;inputFieldNames&quot;: [&quot;content&quot;], &quot;outputFieldNames&quot;: [&quot;dense&quot;], &quot;params&quot;: {&quot;provider&quot;: &quot;siliconflow&quot;, &quot;model_name&quot;: &quot;BAAI/bge-large-en-v1.5&quot;, &quot;credential&quot;: &quot;your-api-key&quot;}},
            {&quot;name&quot;: &quot;bm25&quot;, &quot;type&quot;: &quot;BM25&quot;, &quot;inputFieldNames&quot;: [&quot;content&quot;], &quot;outputFieldNames&quot;: [&quot;sparse_vector&quot;]}
        ],
        &quot;autoID&quot;: true
    },
    &quot;indexParams&quot;: [
        {&quot;fieldName&quot;: &quot;dense&quot;, &quot;indexType&quot;: &quot;AUTOINDEX&quot;, &quot;metricType&quot;: &quot;L2&quot;},
        {&quot;fieldName&quot;: &quot;sparse_vector&quot;, &quot;indexName&quot;: &quot;sparse_inverted_index&quot;, &quot;indexType&quot;: &quot;AUTOINDEX&quot;, &quot;metricType&quot;: &quot;BM25&quot;}
    ],
    &quot;consistencyLevel&quot;: &quot;Strong&quot;
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-4-Prepare-sample-data" class="common-anchor-header">Step 4: Prepare sample data<button data-href="#Step-4-Prepare-sample-data" class="anchor-icon" translate="no">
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
    </button></h2><p>For this tutorial, we’ll create a set of news articles with different publication dates. Notice how we’ve included pairs of articles with nearly identical content but different dates to clearly demonstrate the decay ranking effect:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Get current time</span>
current_time = <span class="hljs-built_in">int</span>(datetime.datetime.now().timestamp())
current_date = datetime.datetime.fromtimestamp(current_time)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Current time: <span class="hljs-subst">{current_date.strftime(<span class="hljs-string">&#x27;%Y-%m-%d %H:%M:%S&#x27;</span>)}</span>&quot;</span>)

<span class="hljs-comment"># Sample news articles spanning different dates</span>
articles = [
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">120</span>)).timestamp())  <span class="hljs-comment"># ~4 months ago</span>
    },
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;Tech Giants Compete in New AI Race&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">60</span>)).timestamp())  <span class="hljs-comment"># ~2 months ago</span>
    },
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;AI Ethics Guidelines Released by International Body&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">30</span>)).timestamp())  <span class="hljs-comment"># 1 month ago</span>
    },
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;Latest Deep Learning Models Show Remarkable Progress&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">15</span>)).timestamp())  <span class="hljs-comment"># 15 days ago</span>
    },
    <span class="hljs-comment"># Articles with identical content but different dates</span>
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;AI Research Advancements Published in January&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">90</span>)).timestamp())  <span class="hljs-comment"># ~3 months ago</span>
    },
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;New AI Research Results Released This Week&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">5</span>)).timestamp())  <span class="hljs-comment"># Very recent - 5 days ago</span>
    },
    {
        <span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;AI Development Updates Released Yesterday&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Recent developments in artificial intelligence research are showing promising results across various applications.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: <span class="hljs-built_in">int</span>((current_date - datetime.timedelta(days=<span class="hljs-number">1</span>)).timestamp())  <span class="hljs-comment"># Just yesterday</span>
    },
]

<span class="hljs-comment"># Insert articles into the collection</span>
client.insert(collection_name, articles)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Inserted <span class="hljs-subst">{<span class="hljs-built_in">len</span>(articles)}</span> articles into the collection&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">long</span> <span class="hljs-variable">currentTime</span> <span class="hljs-operator">=</span> System.currentTimeMillis() / <span class="hljs-number">1000</span>;

List&lt;JsonObject&gt; data = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
<span class="hljs-type">JsonObject</span> <span class="hljs-variable">a1</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
a1.addProperty(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>);
a1.addProperty(<span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>);
a1.addProperty(<span class="hljs-string">&quot;publish_date&quot;</span>, currentTime - <span class="hljs-number">120L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
data.add(a1);
<span class="hljs-comment">// ... add the other sample articles the same way</span>

client.insert(InsertReq.builder()
        .collectionName(collectionName)
        .data(data)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">currentTime := time.Now().Unix()

articles := []any{
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">120</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// ~4 months ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;Tech Giants Compete in New AI Race&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">60</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// ~2 months ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;AI Ethics Guidelines Released by International Body&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">30</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// 1 month ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;Latest Deep Learning Models Show Remarkable Progress&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">15</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// 15 days ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;AI Research Advancements Published in January&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">90</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// ~3 months ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;New AI Research Results Released This Week&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">5</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// Very recent - 5 days ago</span>
    },
    <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]any{
        <span class="hljs-string">&quot;headline&quot;</span>:     <span class="hljs-string">&quot;AI Development Updates Released Yesterday&quot;</span>,
        <span class="hljs-string">&quot;content&quot;</span>:      <span class="hljs-string">&quot;Recent developments in artificial intelligence research are showing promising results across various applications.&quot;</span>,
        <span class="hljs-string">&quot;publish_date&quot;</span>: currentTime - <span class="hljs-number">1</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>, <span class="hljs-comment">// Just yesterday</span>
    },
}

_, err = client.Insert(ctx, milvusclient.NewRowBasedInsertOption(collectionName, articles...))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">current_time</span> = Utc::<span class="hljs-title function_ invoke__">now</span>().<span class="hljs-title function_ invoke__">timestamp</span>();

<span class="hljs-keyword">let</span> <span class="hljs-variable">articles</span> = <span class="hljs-built_in">vec!</span>[
    json!({<span class="hljs-string">&quot;headline&quot;</span>: <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>: <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>: current_time - <span class="hljs-number">120</span>*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>}),
    <span class="hljs-comment">// ... add the other sample articles the same way</span>
];

<span class="hljs-keyword">let</span> <span class="hljs-variable">insert_req</span> = InsertRequest::<span class="hljs-title function_ invoke__">builder</span>()
    .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
    .<span class="hljs-title function_ invoke__">rows</span>(articles)
    .<span class="hljs-title function_ invoke__">build</span>()?;
client.<span class="hljs-title function_ invoke__">insert</span>(insert_req).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">auto</span> current_time = std::<span class="hljs-built_in">time</span>(<span class="hljs-literal">nullptr</span>);

milvus::EntityRows rows;
milvus::EntityRow a1{
    {<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>},
    {<span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>},
    {<span class="hljs-string">&quot;publish_date&quot;</span>, (<span class="hljs-type">int64_t</span>)current_time - <span class="hljs-number">120</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>},
};
rows.<span class="hljs-built_in">emplace_back</span>(std::<span class="hljs-built_in">move</span>(a1));
<span class="hljs-comment">// ... add the other sample articles the same way</span>

milvus::InsertResponse ir;
status = client-&gt;<span class="hljs-built_in">Insert</span>(milvus::<span class="hljs-built_in">InsertRequest</span>().<span class="hljs-built_in">WithCollectionName</span>(collection_name).<span class="hljs-built_in">WithRowsData</span>(std::<span class="hljs-built_in">move</span>(rows)), ir);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> current_time = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>(<span class="hljs-title class_">Date</span>.<span class="hljs-title function_">now</span>() / <span class="hljs-number">1000</span>);

<span class="hljs-keyword">const</span> data = [
  {
    <span class="hljs-attr">headline</span>: <span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>,
    <span class="hljs-attr">content</span>: <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>,
    <span class="hljs-attr">publish_date</span>: current_time - <span class="hljs-number">120</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,
  },
  <span class="hljs-comment">// ... add the other sample articles the same way</span>
];

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">insert</span>({ collection_name, data });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Get current time</span>
<span class="hljs-built_in">long</span> currentTime = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
DateTimeOffset currentDate = DateTimeOffset.FromUnixTimeSeconds(currentTime);
Console.WriteLine(<span class="hljs-string">$&quot;Current time: <span class="hljs-subst">{currentDate:yyyy-MM-dd HH:mm:ss}</span>&quot;</span>);

<span class="hljs-comment">// Sample news articles spanning different dates</span>
<span class="hljs-keyword">var</span> articles = <span class="hljs-keyword">new</span> List&lt;IDictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt;&gt;();
<span class="hljs-built_in">string</span>[][] articleData =
[
    [<span class="hljs-string">&quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;</span>, <span class="hljs-string">&quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;</span>, <span class="hljs-string">&quot;120&quot;</span>],
    [<span class="hljs-string">&quot;Tech Giants Compete in New AI Race&quot;</span>, <span class="hljs-string">&quot;Major technology companies are investing billions in a new race to develop the most advanced artificial intelligence systems.&quot;</span>, <span class="hljs-string">&quot;60&quot;</span>],
    [<span class="hljs-string">&quot;AI Ethics Guidelines Released by International Body&quot;</span>, <span class="hljs-string">&quot;A consortium of international organizations has released new guidelines addressing ethical concerns in artificial intelligence development and deployment.&quot;</span>, <span class="hljs-string">&quot;30&quot;</span>],
    [<span class="hljs-string">&quot;Latest Deep Learning Models Show Remarkable Progress&quot;</span>, <span class="hljs-string">&quot;The newest generation of deep learning models demonstrates unprecedented capabilities in language understanding and generation.&quot;</span>, <span class="hljs-string">&quot;15&quot;</span>],
    [<span class="hljs-string">&quot;AI Research Advancements Published in January&quot;</span>, <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>, <span class="hljs-string">&quot;90&quot;</span>],
    [<span class="hljs-string">&quot;New AI Research Results Released This Week&quot;</span>, <span class="hljs-string">&quot;Breakthrough research in artificial intelligence shows remarkable advancements in multiple domains.&quot;</span>, <span class="hljs-string">&quot;5&quot;</span>],
    [<span class="hljs-string">&quot;AI Development Updates Released Yesterday&quot;</span>, <span class="hljs-string">&quot;Recent developments in artificial intelligence research are showing promising results across various applications.&quot;</span>, <span class="hljs-string">&quot;1&quot;</span>]
];
<span class="hljs-keyword">foreach</span> (<span class="hljs-keyword">var</span> row <span class="hljs-keyword">in</span> articleData)
{
    articles.Add(<span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt;
    {
        [<span class="hljs-string">&quot;headline&quot;</span>] = row[<span class="hljs-number">0</span>],
        [<span class="hljs-string">&quot;content&quot;</span>] = row[<span class="hljs-number">1</span>],
        [<span class="hljs-string">&quot;publish_date&quot;</span>] = currentTime - <span class="hljs-built_in">long</span>.Parse(row[<span class="hljs-number">2</span>]) * <span class="hljs-number">24L</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>
    });
}

<span class="hljs-comment">// Insert articles into the collection</span>
<span class="hljs-keyword">await</span> client.InsertAsync(<span class="hljs-keyword">new</span> InsertReq { CollectionName = collectionName, RowsData = articles });
Console.WriteLine(<span class="hljs-string">$&quot;Inserted <span class="hljs-subst">{articles.Count}</span> articles into the collection&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/insert&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;news_articles_tutorial&quot;,
    &quot;data&quot;: [
        {&quot;headline&quot;: &quot;AI Breakthrough Enables Medical Diagnosis Advancement&quot;, &quot;content&quot;: &quot;Researchers announced a major breakthrough in AI-based medical diagnostics, enabling faster and more accurate detection of rare diseases.&quot;, &quot;publish_date&quot;: &quot;&lt;unix timestamp of ~120 days ago&gt;&quot;}
    ]
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-5-Configure-different-decay-rankers" class="common-anchor-header">Step 5: Configure different decay rankers<button data-href="#Step-5-Configure-different-decay-rankers" class="anchor-icon" translate="no">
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
    </button></h2><p>Now let’s create three different decay rankers, each with distinct parameters to highlight their differences:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Use current time as reference point</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Using current time as reference point&quot;</span>)

<span class="hljs-comment"># Create a Gaussian decay ranker</span>
gaussian_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;publish_date&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;gauss&quot;</span>,           <span class="hljs-comment"># Gaussian/bell curve decay</span>
        <span class="hljs-string">&quot;origin&quot;</span>: current_time,        <span class="hljs-comment"># Current time as reference point</span>
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,    <span class="hljs-comment"># One week (full relevance)</span>
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,                  <span class="hljs-comment"># Articles from two weeks ago have half relevance</span>
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>     <span class="hljs-comment"># Two weeks scale parameter</span>
    }
)

<span class="hljs-comment"># Create an exponential decay ranker with different parameters</span>
exponential_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay_exponential&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;publish_date&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;exp&quot;</span>,             <span class="hljs-comment"># Exponential decay</span>
        <span class="hljs-string">&quot;origin&quot;</span>: current_time,        <span class="hljs-comment"># Current time as reference point</span>
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">3</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,    <span class="hljs-comment"># Shorter offset (3 days vs 7 days)</span>
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.3</span>,                  <span class="hljs-comment"># Steeper decay (0.3 vs 0.5)</span>
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">10</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>     <span class="hljs-comment"># Different scale (10 days vs 14 days)</span>
    }
)

<span class="hljs-comment"># Create a linear decay ranker</span>
linear_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay_linear&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;publish_date&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;linear&quot;</span>,          <span class="hljs-comment"># Linear decay</span>
        <span class="hljs-string">&quot;origin&quot;</span>: current_time,        <span class="hljs-comment"># Current time as reference point</span>
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,    <span class="hljs-comment"># One week (full relevance)</span>
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,                  <span class="hljs-comment"># Articles from two weeks ago have half relevance</span>
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>     <span class="hljs-comment"># Two weeks scale parameter</span>
    }
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">long</span> <span class="hljs-variable">currentTime</span> <span class="hljs-operator">=</span> System.currentTimeMillis() / <span class="hljs-number">1000</span>;

<span class="hljs-type">DecayRanker</span> <span class="hljs-variable">gaussianRanker</span> <span class="hljs-operator">=</span> DecayRanker.builder()
        .name(<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>)
        .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;publish_date&quot;</span>))
        .function(<span class="hljs-string">&quot;gauss&quot;</span>)
        .origin(currentTime)
        .offset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .decay(<span class="hljs-number">0.5</span>)
        .scale(<span class="hljs-number">14L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .build();

<span class="hljs-type">DecayRanker</span> <span class="hljs-variable">exponentialRanker</span> <span class="hljs-operator">=</span> DecayRanker.builder()
        .name(<span class="hljs-string">&quot;time_decay_exponential&quot;</span>)
        .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;publish_date&quot;</span>))
        .function(<span class="hljs-string">&quot;exp&quot;</span>)
        .origin(currentTime)
        .offset(<span class="hljs-number">3L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .decay(<span class="hljs-number">0.3</span>)
        .scale(<span class="hljs-number">10L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .build();

<span class="hljs-type">DecayRanker</span> <span class="hljs-variable">linearRanker</span> <span class="hljs-operator">=</span> DecayRanker.builder()
        .name(<span class="hljs-string">&quot;time_decay_linear&quot;</span>)
        .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;publish_date&quot;</span>))
        .function(<span class="hljs-string">&quot;linear&quot;</span>)
        .origin(currentTime)
        .offset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .decay(<span class="hljs-number">0.5</span>)
        .scale(<span class="hljs-number">14L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
        .build();
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">gaussianRanker := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>).
    WithType(entity.FunctionTypeRerank).
    WithInputFields(<span class="hljs-string">&quot;publish_date&quot;</span>).
    WithParam(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>).
    WithParam(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;gauss&quot;</span>).
    WithParam(<span class="hljs-string">&quot;origin&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%d&quot;</span>, currentTime)).
    WithParam(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>).
    WithParam(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>).
    WithParam(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;1209600&quot;</span>)

exponentialRanker := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;time_decay_exponential&quot;</span>).
    WithType(entity.FunctionTypeRerank).
    WithInputFields(<span class="hljs-string">&quot;publish_date&quot;</span>).
    WithParam(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>).
    WithParam(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;exp&quot;</span>).
    WithParam(<span class="hljs-string">&quot;origin&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%d&quot;</span>, currentTime)).
    WithParam(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;259200&quot;</span>).
    WithParam(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.3&quot;</span>).
    WithParam(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;864000&quot;</span>)

linearRanker := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;time_decay_linear&quot;</span>).
    WithType(entity.FunctionTypeRerank).
    WithInputFields(<span class="hljs-string">&quot;publish_date&quot;</span>).
    WithParam(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>).
    WithParam(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;linear&quot;</span>).
    WithParam(<span class="hljs-string">&quot;origin&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%d&quot;</span>, currentTime)).
    WithParam(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>).
    WithParam(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>).
    WithParam(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;1209600&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">current_time</span> = Utc::<span class="hljs-title function_ invoke__">now</span>().<span class="hljs-title function_ invoke__">timestamp</span>();

<span class="hljs-keyword">let</span> <span class="hljs-variable">gaussian_ranker</span> = Function::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>)
    .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Rerank)
    .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;gauss&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;origin&quot;</span>, current_time.<span class="hljs-title function_ invoke__">to_string</span>())
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;1209600&quot;</span>);

<span class="hljs-keyword">let</span> <span class="hljs-variable">exponential_ranker</span> = Function::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;time_decay_exponential&quot;</span>)
    .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Rerank)
    .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;exp&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;origin&quot;</span>, current_time.<span class="hljs-title function_ invoke__">to_string</span>())
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;259200&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.3&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;864000&quot;</span>);

<span class="hljs-keyword">let</span> <span class="hljs-variable">linear_ranker</span> = Function::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;time_decay_linear&quot;</span>)
    .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Rerank)
    .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;linear&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;origin&quot;</span>, current_time.<span class="hljs-title function_ invoke__">to_string</span>())
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;scale&quot;</span>, <span class="hljs-string">&quot;1209600&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">auto</span> current_time = std::<span class="hljs-built_in">time</span>(<span class="hljs-literal">nullptr</span>);

<span class="hljs-keyword">auto</span> gaussian_ranker = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::DecayRerank&gt;(<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>);
gaussian_ranker-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;publish_date&quot;</span>);
gaussian_ranker-&gt;<span class="hljs-built_in">SetFunction</span>(<span class="hljs-string">&quot;gauss&quot;</span>);
gaussian_ranker-&gt;<span class="hljs-built_in">SetOrigin</span>(current_time);
gaussian_ranker-&gt;<span class="hljs-built_in">SetOffset</span>(<span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
gaussian_ranker-&gt;<span class="hljs-built_in">SetDecay</span>(<span class="hljs-number">0.5</span>);
gaussian_ranker-&gt;<span class="hljs-built_in">SetScale</span>(<span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);

<span class="hljs-keyword">auto</span> exponential_ranker = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::DecayRerank&gt;(<span class="hljs-string">&quot;time_decay_exponential&quot;</span>);
exponential_ranker-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;publish_date&quot;</span>);
exponential_ranker-&gt;<span class="hljs-built_in">SetFunction</span>(<span class="hljs-string">&quot;exp&quot;</span>);
exponential_ranker-&gt;<span class="hljs-built_in">SetOrigin</span>(current_time);
exponential_ranker-&gt;<span class="hljs-built_in">SetOffset</span>(<span class="hljs-number">3</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
exponential_ranker-&gt;<span class="hljs-built_in">SetDecay</span>(<span class="hljs-number">0.3</span>);
exponential_ranker-&gt;<span class="hljs-built_in">SetScale</span>(<span class="hljs-number">10</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);

<span class="hljs-keyword">auto</span> linear_ranker = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::DecayRerank&gt;(<span class="hljs-string">&quot;time_decay_linear&quot;</span>);
linear_ranker-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;publish_date&quot;</span>);
linear_ranker-&gt;<span class="hljs-built_in">SetFunction</span>(<span class="hljs-string">&quot;linear&quot;</span>);
linear_ranker-&gt;<span class="hljs-built_in">SetOrigin</span>(current_time);
linear_ranker-&gt;<span class="hljs-built_in">SetOffset</span>(<span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
linear_ranker-&gt;<span class="hljs-built_in">SetDecay</span>(<span class="hljs-number">0.5</span>);
linear_ranker-&gt;<span class="hljs-built_in">SetScale</span>(<span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> current_time = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>(<span class="hljs-title class_">Date</span>.<span class="hljs-title function_">now</span>() / <span class="hljs-number">1000</span>);

<span class="hljs-keyword">const</span> gaussian_ranker = {
  <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;time_decay_gaussian&quot;</span>,
  <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;publish_date&quot;</span>],
  <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">RERANK</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">reranker</span>: <span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-attr">function</span>: <span class="hljs-string">&quot;gauss&quot;</span>, <span class="hljs-attr">origin</span>: current_time,
    <span class="hljs-attr">offset</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>, <span class="hljs-attr">decay</span>: <span class="hljs-number">0.5</span>, <span class="hljs-attr">scale</span>: <span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,
  },
};

<span class="hljs-keyword">const</span> exponential_ranker = {
  <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;time_decay_exponential&quot;</span>,
  <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;publish_date&quot;</span>],
  <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">RERANK</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">reranker</span>: <span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-attr">function</span>: <span class="hljs-string">&quot;exp&quot;</span>, <span class="hljs-attr">origin</span>: current_time,
    <span class="hljs-attr">offset</span>: <span class="hljs-number">3</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>, <span class="hljs-attr">decay</span>: <span class="hljs-number">0.3</span>, <span class="hljs-attr">scale</span>: <span class="hljs-number">10</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,
  },
};

<span class="hljs-keyword">const</span> linear_ranker = {
  <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;time_decay_linear&quot;</span>,
  <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;publish_date&quot;</span>],
  <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">RERANK</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">reranker</span>: <span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-attr">function</span>: <span class="hljs-string">&quot;linear&quot;</span>, <span class="hljs-attr">origin</span>: current_time,
    <span class="hljs-attr">offset</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>, <span class="hljs-attr">decay</span>: <span class="hljs-number">0.5</span>, <span class="hljs-attr">scale</span>: <span class="hljs-number">14</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,
  },
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Use current time as reference point</span>
Console.WriteLine(<span class="hljs-string">&quot;Using current time as reference point&quot;</span>);

<span class="hljs-comment">// Create a Gaussian decay ranker</span>
<span class="hljs-keyword">var</span> gaussianRanker = <span class="hljs-keyword">new</span> DecayRerank(<span class="hljs-string">&quot;time_decay_gaussian&quot;</span>)
    .WithInputField(<span class="hljs-string">&quot;publish_date&quot;</span>)
    .WithFunction(<span class="hljs-string">&quot;gauss&quot;</span>)           <span class="hljs-comment">// Gaussian/bell curve decay</span>
    .WithOrigin(currentTime)         <span class="hljs-comment">// Current time as reference point</span>
    .WithOffset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)   <span class="hljs-comment">// One week (full relevance)</span>
    .WithDecay(<span class="hljs-number">0.5f</span>)                 <span class="hljs-comment">// Articles from two weeks ago have half relevance</span>
    .WithScale(<span class="hljs-number">14L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);  <span class="hljs-comment">// Two weeks scale parameter</span>

<span class="hljs-comment">// Create an exponential decay ranker with different parameters</span>
<span class="hljs-keyword">var</span> exponentialRanker = <span class="hljs-keyword">new</span> DecayRerank(<span class="hljs-string">&quot;time_decay_exponential&quot;</span>)
    .WithInputField(<span class="hljs-string">&quot;publish_date&quot;</span>)
    .WithFunction(<span class="hljs-string">&quot;exp&quot;</span>)             <span class="hljs-comment">// Exponential decay</span>
    .WithOrigin(currentTime)         <span class="hljs-comment">// Current time as reference point</span>
    .WithOffset(<span class="hljs-number">3L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)   <span class="hljs-comment">// Shorter offset (3 days vs 7 days)</span>
    .WithDecay(<span class="hljs-number">0.3f</span>)                 <span class="hljs-comment">// Steeper decay (0.3 vs 0.5)</span>
    .WithScale(<span class="hljs-number">10L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);  <span class="hljs-comment">// Different scale (10 days vs 14 days)</span>

<span class="hljs-comment">// Create a linear decay ranker</span>
<span class="hljs-keyword">var</span> linearRanker = <span class="hljs-keyword">new</span> DecayRerank(<span class="hljs-string">&quot;time_decay_linear&quot;</span>)
    .WithInputField(<span class="hljs-string">&quot;publish_date&quot;</span>)
    .WithFunction(<span class="hljs-string">&quot;linear&quot;</span>)          <span class="hljs-comment">// Linear decay</span>
    .WithOrigin(currentTime)         <span class="hljs-comment">// Current time as reference point</span>
    .WithOffset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)   <span class="hljs-comment">// One week (full relevance)</span>
    .WithDecay(<span class="hljs-number">0.5f</span>)                 <span class="hljs-comment">// Articles from two weeks ago have half relevance</span>
    .WithScale(<span class="hljs-number">14L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);  <span class="hljs-comment">// Two weeks scale parameter</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: REST API run_analyzer / search rankers use the &quot;type&quot;: &quot;Rerank&quot; function object.</span>
gaussian_ranker=<span class="hljs-string">&#x27;{
  &quot;name&quot;: &quot;time_decay_gaussian&quot;,
  &quot;type&quot;: &quot;Rerank&quot;,
  &quot;inputFieldNames&quot;: [&quot;publish_date&quot;],
  &quot;params&quot;: {&quot;reranker&quot;: &quot;decay&quot;, &quot;function&quot;: &quot;gauss&quot;, &quot;origin&quot;: &quot;&lt;current unix timestamp&gt;&quot;, &quot;offset&quot;: 604800, &quot;decay&quot;: 0.5, &quot;scale&quot;: 1209600}
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>In the preceding code:</p>
<ul>
<li><p><code translate="no">reranker</code>: Set to <code translate="no">decay</code> for time-based decay functions</p></li>
<li><p><code translate="no">function</code>: The type of decay function (gauss, exp, or linear)</p></li>
<li><p><code translate="no">origin</code>: The reference point (usually current time)</p></li>
<li><p><code translate="no">offset</code>: The period during which documents maintain full relevance</p></li>
<li><p><code translate="no">scale</code>: Controls how quickly relevance decreases beyond the offset</p></li>
<li><p><code translate="no">decay</code>: The decay factor at offset+scale (e.g., 0.5 means half relevance)</p></li>
</ul>
<p>Notice that we’ve configured the exponential ranker with different parameters to demonstrate how you can tune these functions for different behaviors.</p>
<h2 id="Step-6-Visualize-the-decay-rankers" class="common-anchor-header">Step 6: Visualize the decay rankers<button data-href="#Step-6-Visualize-the-decay-rankers" class="anchor-icon" translate="no">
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
    </button></h2><p>Before performing searches, let’s create a visual comparison of how these differently configured decay rankers behave:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Visualize the decay functions with different parameters</span>
days = np.linspace(<span class="hljs-number">0</span>, <span class="hljs-number">90</span>, <span class="hljs-number">100</span>)
<span class="hljs-comment"># Gaussian: offset=7, scale=14, decay=0.5</span>
gaussian_values = [<span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> d &lt;= <span class="hljs-number">7</span> <span class="hljs-keyword">else</span> (<span class="hljs-number">0.5</span> ** ((d - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>)) <span class="hljs-keyword">for</span> d <span class="hljs-keyword">in</span> days]
<span class="hljs-comment"># Exponential: offset=3, scale=10, decay=0.3</span>
exponential_values = [<span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> d &lt;= <span class="hljs-number">3</span> <span class="hljs-keyword">else</span> (<span class="hljs-number">0.3</span> ** ((d - <span class="hljs-number">3</span>) / <span class="hljs-number">10</span>)) <span class="hljs-keyword">for</span> d <span class="hljs-keyword">in</span> days]
<span class="hljs-comment"># Linear: offset=7, scale=14, decay=0.5</span>
linear_values = [<span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> d &lt;= <span class="hljs-number">7</span> <span class="hljs-keyword">else</span> <span class="hljs-built_in">max</span>(<span class="hljs-number">0</span>, <span class="hljs-number">1.0</span> - ((d - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>) * <span class="hljs-number">0.5</span>) <span class="hljs-keyword">for</span> d <span class="hljs-keyword">in</span> days]

plt.figure(figsize=(<span class="hljs-number">10</span>, <span class="hljs-number">6</span>))
plt.plot(days, gaussian_values, label=<span class="hljs-string">&#x27;Gaussian (offset=7, scale=14, decay=0.5)&#x27;</span>)
plt.plot(days, exponential_values, label=<span class="hljs-string">&#x27;Exponential (offset=3, scale=10, decay=0.3)&#x27;</span>)
plt.plot(days, linear_values, label=<span class="hljs-string">&#x27;Linear (offset=7, scale=14, decay=0.5)&#x27;</span>)
plt.axhline(y=<span class="hljs-number">0.5</span>, color=<span class="hljs-string">&#x27;gray&#x27;</span>, linestyle=<span class="hljs-string">&#x27;--&#x27;</span>, alpha=<span class="hljs-number">0.5</span>, label=<span class="hljs-string">&#x27;Half relevance&#x27;</span>)
plt.xlabel(<span class="hljs-string">&#x27;Days ago&#x27;</span>)
plt.ylabel(<span class="hljs-string">&#x27;Relevance factor&#x27;</span>)
plt.title(<span class="hljs-string">&#x27;Decay Functions Comparison&#x27;</span>)
plt.legend()
plt.grid(<span class="hljs-literal">True</span>)
plt.savefig(<span class="hljs-string">&#x27;decay_functions.png&#x27;</span>)
plt.close()

<span class="hljs-comment"># Print numerical representation</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;\n=== TIME DECAY EFFECT VISUALIZATION ===&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Days ago | Gaussian | Exponential | Linear&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;-----------------------------------------&quot;</span>)
<span class="hljs-keyword">for</span> days <span class="hljs-keyword">in</span> [<span class="hljs-number">0</span>, <span class="hljs-number">3</span>, <span class="hljs-number">7</span>, <span class="hljs-number">10</span>, <span class="hljs-number">14</span>, <span class="hljs-number">21</span>, <span class="hljs-number">30</span>, <span class="hljs-number">60</span>, <span class="hljs-number">90</span>]:
    <span class="hljs-comment"># Calculate decay factors based on the parameters in our rankers</span>
    gaussian_decay = <span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> days &lt;= <span class="hljs-number">7</span> <span class="hljs-keyword">else</span> (<span class="hljs-number">0.5</span> ** ((days - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>))
    exponential_decay = <span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> days &lt;= <span class="hljs-number">3</span> <span class="hljs-keyword">else</span> (<span class="hljs-number">0.3</span> ** ((days - <span class="hljs-number">3</span>) / <span class="hljs-number">10</span>))
    linear_decay = <span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> days &lt;= <span class="hljs-number">7</span> <span class="hljs-keyword">else</span> <span class="hljs-built_in">max</span>(<span class="hljs-number">0</span>, <span class="hljs-number">1.0</span> - ((days - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>) * <span class="hljs-number">0.5</span>)

    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{days:2d}</span> days | <span class="hljs-subst">{gaussian_decay:<span class="hljs-number">.4</span>f}</span>   | <span class="hljs-subst">{exponential_decay:<span class="hljs-number">.4</span>f}</span>     | <span class="hljs-subst">{linear_decay:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-java.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to the Go SDK.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-rust.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-cpp.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to the Node.js SDK.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: This visualization step uses Python matplotlib and is not applicable to milvus-sdk-csharp.</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: This visualization step uses Python matplotlib and is not applicable to the REST API.</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== TIME DECAY EFFECT VISUALIZATION ===
Days ago | Gaussian | Exponential | Linear
-----------------------------------------
 <span class="hljs-number">0</span> days | <span class="hljs-number">1.0000</span>   | <span class="hljs-number">1.0000</span>     | <span class="hljs-number">1.0000</span>
 <span class="hljs-number">3</span> days | <span class="hljs-number">1.0000</span>   | <span class="hljs-number">1.0000</span>     | <span class="hljs-number">1.0000</span>
 <span class="hljs-number">7</span> days | <span class="hljs-number">1.0000</span>   | <span class="hljs-number">0.6178</span>     | <span class="hljs-number">1.0000</span>
<span class="hljs-number">10</span> days | <span class="hljs-number">0.8620</span>   | <span class="hljs-number">0.4305</span>     | <span class="hljs-number">0.8929</span>
<span class="hljs-number">14</span> days | <span class="hljs-number">0.7071</span>   | <span class="hljs-number">0.2660</span>     | <span class="hljs-number">0.7500</span>
<span class="hljs-number">21</span> days | <span class="hljs-number">0.5000</span>   | <span class="hljs-number">0.1145</span>     | <span class="hljs-number">0.5000</span>
<span class="hljs-number">30</span> days | <span class="hljs-number">0.3202</span>   | <span class="hljs-number">0.0387</span>     | <span class="hljs-number">0.1786</span>
<span class="hljs-number">60</span> days | <span class="hljs-number">0.0725</span>   | <span class="hljs-number">0.0010</span>     | <span class="hljs-number">0.0000</span>
<span class="hljs-number">90</span> days | <span class="hljs-number">0.0164</span>   | <span class="hljs-number">0.0000</span>     | <span class="hljs-number">0.0000</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-7-Helper-function-for-results-display" class="common-anchor-header">Step 7: Helper function for results display<button data-href="#Step-7-Helper-function-for-results-display" class="anchor-icon" translate="no">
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
    </button></h2><div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Helper function to format search results with dates and scores</span>
<span class="hljs-keyword">def</span> <span class="hljs-title function_">print_search_results</span>(<span class="hljs-params">results, title</span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;\n=== <span class="hljs-subst">{title}</span> ===&quot;</span>)
    <span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(results[<span class="hljs-number">0</span>]):
        publish_date = datetime.datetime.fromtimestamp(hit.get(<span class="hljs-string">&#x27;publish_date&#x27;</span>))
        days_from_now = (current_time - hit.get(<span class="hljs-string">&#x27;publish_date&#x27;</span>)) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)

        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. <span class="hljs-subst">{hit.get(<span class="hljs-string">&#x27;headline&#x27;</span>)}</span>&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;   Published: <span class="hljs-subst">{publish_date.strftime(<span class="hljs-string">&#x27;%Y-%m-%d&#x27;</span>)}</span> (<span class="hljs-subst">{<span class="hljs-built_in">int</span>(days_from_now)}</span> days ago)&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;   Score: <span class="hljs-subst">{hit.score:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
        <span class="hljs-built_in">print</span>()
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">printSearchResults</span><span class="hljs-params">(SearchResp resp, String title)</span> {
    System.out.println(<span class="hljs-string">&quot;\n=== &quot;</span> + title + <span class="hljs-string">&quot; ===&quot;</span>);
    <span class="hljs-type">long</span> <span class="hljs-variable">currentTime</span> <span class="hljs-operator">=</span> System.currentTimeMillis() / <span class="hljs-number">1000</span>;
    <span class="hljs-type">SimpleDateFormat</span> <span class="hljs-variable">sdf</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">SimpleDateFormat</span>(<span class="hljs-string">&quot;yyyy-MM-dd&quot;</span>);
    <span class="hljs-type">int</span> <span class="hljs-variable">rank</span> <span class="hljs-operator">=</span> <span class="hljs-number">1</span>;
    <span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : resp.getSearchResults().get(<span class="hljs-number">0</span>)) {
        <span class="hljs-type">long</span> <span class="hljs-variable">publishDate</span> <span class="hljs-operator">=</span> ((Number) hit.getEntity().get(<span class="hljs-string">&quot;publish_date&quot;</span>)).longValue();
        <span class="hljs-type">long</span> <span class="hljs-variable">daysFromNow</span> <span class="hljs-operator">=</span> (currentTime - publishDate) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
        System.out.println((rank++) + <span class="hljs-string">&quot;. &quot;</span> + hit.getEntity().get(<span class="hljs-string">&quot;headline&quot;</span>));
        System.out.println(<span class="hljs-string">&quot;   Published: &quot;</span> + sdf.format(<span class="hljs-keyword">new</span> <span class="hljs-title class_">Date</span>(publishDate * <span class="hljs-number">1000</span>)) + <span class="hljs-string">&quot; (&quot;</span> + daysFromNow + <span class="hljs-string">&quot; days ago)&quot;</span>);
        System.out.printf(<span class="hljs-string">&quot;   Score: %.4f%n&quot;</span>, hit.getScore());
        System.out.println();
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">printSearchResults</span><span class="hljs-params">(results []milvusclient.ResultSet, title <span class="hljs-type">string</span>)</span></span> {
    fmt.Printf(<span class="hljs-string">&quot;\n=== %s ===\n&quot;</span>, title)
    currentTime := time.Now().Unix()
    <span class="hljs-keyword">for</span> _, rs := <span class="hljs-keyword">range</span> results {
        <span class="hljs-keyword">for</span> j := <span class="hljs-number">0</span>; j &lt; rs.ResultCount; j++ {
            headline, _ := rs.GetColumn(<span class="hljs-string">&quot;headline&quot;</span>).GetAsString(j)
            publishDate, _ := rs.GetColumn(<span class="hljs-string">&quot;publish_date&quot;</span>).GetAsInt64(j)
            daysFromNow := (currentTime - publishDate) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)

            fmt.Printf(<span class="hljs-string">&quot;%d. %s\n&quot;</span>, j+<span class="hljs-number">1</span>, headline)
            fmt.Printf(<span class="hljs-string">&quot;   Published: %s (%d days ago)\n&quot;</span>, time.Unix(publishDate, <span class="hljs-number">0</span>).Format(<span class="hljs-string">&quot;2006-01-02&quot;</span>), daysFromNow)
            fmt.Printf(<span class="hljs-string">&quot;   Score: %.4f\n&quot;</span>, rs.Scores[j])
        }
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">fn</span> <span class="hljs-title function_">print_search_results</span>(results: &amp;[SingleResult], title: &amp;<span class="hljs-type">str</span>) {
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;\n=== {} ===&quot;</span>, title);
    <span class="hljs-keyword">let</span> <span class="hljs-variable">current_time</span> = Utc::<span class="hljs-title function_ invoke__">now</span>().<span class="hljs-title function_ invoke__">timestamp</span>();
    <span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> results {
        <span class="hljs-keyword">for</span> (i, row) <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>().<span class="hljs-title function_ invoke__">unwrap</span>().<span class="hljs-title function_ invoke__">enumerate</span>() {
            <span class="hljs-keyword">let</span> <span class="hljs-variable">headline</span> = row.<span class="hljs-title function_ invoke__">get_str</span>(<span class="hljs-string">&quot;headline&quot;</span>).<span class="hljs-title function_ invoke__">unwrap</span>();
            <span class="hljs-keyword">let</span> <span class="hljs-variable">publish_date</span> = row.<span class="hljs-title function_ invoke__">get_i64</span>(<span class="hljs-string">&quot;publish_date&quot;</span>).<span class="hljs-title function_ invoke__">unwrap</span>();
            <span class="hljs-keyword">let</span> <span class="hljs-variable">days_from_now</span> = (current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);

            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{}. {}&quot;</span>, i + <span class="hljs-number">1</span>, headline);
            <span class="hljs-built_in">println!</span>(
                <span class="hljs-string">&quot;   Published: {} ({} days ago)&quot;</span>,
                DateTime::<span class="hljs-title function_ invoke__">from_timestamp</span>(publish_date, <span class="hljs-number">0</span>)
                    .<span class="hljs-title function_ invoke__">unwrap</span>()
                    .format(<span class="hljs-string">&quot;%Y-%m-%d&quot;</span>),
                days_from_now
            );
            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;   Score: {:.4}&quot;</span>, result.<span class="hljs-title function_ invoke__">get_scores</span>()[i]);
        }
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-function"><span class="hljs-type">void</span> <span class="hljs-title">PrintSearchResults</span><span class="hljs-params">(<span class="hljs-type">const</span> milvus::SearchResponse&amp; resp, <span class="hljs-type">const</span> std::string&amp; title)</span> </span>{
    std::cout &lt;&lt; <span class="hljs-string">&quot;\n=== &quot;</span> &lt;&lt; title &lt;&lt; <span class="hljs-string">&quot; ===\n&quot;</span>;
    std::<span class="hljs-type">time_t</span> current_time = std::<span class="hljs-built_in">time</span>(<span class="hljs-literal">nullptr</span>);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; result : resp.<span class="hljs-built_in">Results</span>().<span class="hljs-built_in">Results</span>()) {
        <span class="hljs-keyword">auto</span> headlines = result.<span class="hljs-built_in">OutputField</span>&lt;milvus::VarCharFieldData&gt;(<span class="hljs-string">&quot;headline&quot;</span>);
        <span class="hljs-keyword">auto</span> publish_dates = result.<span class="hljs-built_in">OutputField</span>&lt;milvus::Int64FieldData&gt;(<span class="hljs-string">&quot;publish_date&quot;</span>);
        <span class="hljs-keyword">for</span> (<span class="hljs-type">size_t</span> i = <span class="hljs-number">0</span>; i &lt; result.<span class="hljs-built_in">GetRowCount</span>(); ++i) {
            std::<span class="hljs-type">time_t</span> ts = publish_dates-&gt;<span class="hljs-built_in">Data</span>()[i];
            <span class="hljs-type">long</span> days_from_now = (current_time - ts) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
            std::tm tmv = *std::<span class="hljs-built_in">localtime</span>(&amp;ts);
            <span class="hljs-type">char</span> buf[<span class="hljs-number">11</span>];
            std::<span class="hljs-built_in">strftime</span>(buf, <span class="hljs-built_in">sizeof</span>(buf), <span class="hljs-string">&quot;%Y-%m-%d&quot;</span>, &amp;tmv);
            std::cout &lt;&lt; i + <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-string">&quot;. &quot;</span> &lt;&lt; headlines-&gt;<span class="hljs-built_in">Data</span>()[i] &lt;&lt; std::endl;
            std::cout &lt;&lt; <span class="hljs-string">&quot;   Published: &quot;</span> &lt;&lt; buf &lt;&lt; <span class="hljs-string">&quot; (&quot;</span> &lt;&lt; days_from_now &lt;&lt; <span class="hljs-string">&quot; days ago)&quot;</span> &lt;&lt; std::endl;
            std::cout &lt;&lt; <span class="hljs-string">&quot;   Score: &quot;</span> &lt;&lt; std::fixed &lt;&lt; std::<span class="hljs-built_in">setprecision</span>(<span class="hljs-number">4</span>) &lt;&lt; result.<span class="hljs-built_in">Scores</span>()[i] &lt;&lt; std::endl;
            std::cout &lt;&lt; std::endl;
        }
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">function</span> <span class="hljs-title function_">printSearchResults</span>(<span class="hljs-params">results, title</span>) {
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`
=== <span class="hljs-subst">${title}</span> ===`</span>);
  <span class="hljs-keyword">const</span> current_time = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>(<span class="hljs-title class_">Date</span>.<span class="hljs-title function_">now</span>() / <span class="hljs-number">1000</span>);
  results.<span class="hljs-title function_">forEach</span>(<span class="hljs-function">(<span class="hljs-params">hit, i</span>) =&gt;</span> {
    <span class="hljs-keyword">const</span> publish_date = <span class="hljs-title class_">Number</span>(hit.<span class="hljs-property">publish_date</span>);
    <span class="hljs-keyword">const</span> days_from_now = <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">floor</span>((current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>));
    <span class="hljs-keyword">const</span> d = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Date</span>(publish_date * <span class="hljs-number">1000</span>);
    <span class="hljs-keyword">const</span> publish_str = <span class="hljs-string">`<span class="hljs-subst">${d.getFullYear()}</span>-<span class="hljs-subst">${<span class="hljs-built_in">String</span>(d.getMonth() + <span class="hljs-number">1</span>).padStart(<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;0&#x27;</span>)}</span>-<span class="hljs-subst">${<span class="hljs-built_in">String</span>(d.getDate()).padStart(<span class="hljs-number">2</span>, <span class="hljs-string">&#x27;0&#x27;</span>)}</span>`</span>;
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`<span class="hljs-subst">${i + <span class="hljs-number">1</span>}</span>. <span class="hljs-subst">${hit.headline}</span>`</span>);
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`   Published: <span class="hljs-subst">${publish_str}</span> (<span class="hljs-subst">${days_from_now}</span> days ago)`</span>);
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`   Score: <span class="hljs-subst">${<span class="hljs-built_in">Number</span>(hit.score).toFixed(<span class="hljs-number">4</span>)}</span>`</span>);
  });
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Helper function to format search results with dates and scores</span>
<span class="hljs-function"><span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title">PrintSearchResults</span>(<span class="hljs-params">SearchResp results, <span class="hljs-built_in">string</span> title</span>)</span>
{
    Console.WriteLine(<span class="hljs-string">$&quot;\n=== <span class="hljs-subst">{title}</span> ===&quot;</span>);
    <span class="hljs-built_in">long</span> currentTime = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    SingleResult? single = results.SingleResults?.FirstOrDefault();
    <span class="hljs-keyword">if</span> (single <span class="hljs-keyword">is</span> <span class="hljs-literal">null</span>)
    {
        <span class="hljs-keyword">return</span>;
    }
    <span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; single.Scores.Count; i++)
    {
        IReadOnlyDictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; row = single.GetRow(i);
        <span class="hljs-built_in">long</span> publishDate = Convert.ToInt64(row[<span class="hljs-string">&quot;publish_date&quot;</span>]);
        <span class="hljs-built_in">long</span> daysFromNow = (currentTime - publishDate) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
        DateTimeOffset date = DateTimeOffset.FromUnixTimeSeconds(publishDate);
        Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. <span class="hljs-subst">{row[<span class="hljs-string">&quot;headline&quot;</span>]}</span>&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;   Published: <span class="hljs-subst">{date:yyyy-MM-dd}</span> (<span class="hljs-subst">{daysFromNow}</span> days ago)&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;   Score: <span class="hljs-subst">{single.Scores[i]:F4}</span>&quot;</span>);
        Console.WriteLine();
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-function"><span class="hljs-title">print_search_results</span></span>() {
    <span class="hljs-built_in">local</span> title=<span class="hljs-string">&quot;<span class="hljs-variable">$1</span>&quot;</span>
    <span class="hljs-built_in">local</span> json=<span class="hljs-string">&quot;<span class="hljs-variable">$2</span>&quot;</span>
    <span class="hljs-built_in">local</span> current_time=$(<span class="hljs-built_in">date</span> +%s)
    <span class="hljs-built_in">local</span> rank=1

    <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;&quot;</span>
    <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;=== <span class="hljs-variable">$title</span> ===&quot;</span>
    <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;<span class="hljs-variable">$json</span>&quot;</span> | jq -r <span class="hljs-string">&#x27;.data[] | [.headline, .publish_date, .distance] | @tsv&#x27;</span> |
    <span class="hljs-keyword">while</span> IFS=$<span class="hljs-string">&#x27;\t&#x27;</span> <span class="hljs-built_in">read</span> -r headline publish_date distance; <span class="hljs-keyword">do</span>
        <span class="hljs-built_in">local</span> days=$(( (current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>) ))
        <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;<span class="hljs-variable">$rank</span>. <span class="hljs-variable">$headline</span>&quot;</span>
        <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;   Published: <span class="hljs-subst">$(date -d <span class="hljs-string">&quot;@<span class="hljs-variable">$publish_date</span>&quot;</span> +%Y-%m-%d)</span> (<span class="hljs-variable">$days</span> days ago)&quot;</span>
        <span class="hljs-built_in">printf</span> <span class="hljs-string">&quot;   Score: %.4f\n&quot;</span> <span class="hljs-string">&quot;<span class="hljs-variable">$distance</span>&quot;</span>
        <span class="hljs-built_in">echo</span> <span class="hljs-string">&quot;&quot;</span>
        ((rank++))
    <span class="hljs-keyword">done</span>
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-8-Compare-standard-vs-decay-based-search" class="common-anchor-header">Step 8: Compare standard vs. decay-based search<button data-href="#Step-8-Compare-standard-vs-decay-based-search" class="anchor-icon" translate="no">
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
    </button></h2><p>Now let’s run a search query and compare the results with and without decay ranking:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Define our search query</span>
query = <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>

<span class="hljs-comment"># 1. Search without decay ranking (purely based on semantic relevance)</span>
standard_results = client.search(
    collection_name,
    data=[query],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
    limit=<span class="hljs-number">7</span>,  <span class="hljs-comment"># Get all our articles</span>
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)
print_search_results(standard_results, <span class="hljs-string">&quot;SEARCH RESULTS WITHOUT DECAY RANKING&quot;</span>)

<span class="hljs-comment"># Store original scores for later comparison</span>
original_scores = {}
<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> standard_results[<span class="hljs-number">0</span>]:
    original_scores[hit.get(<span class="hljs-string">&#x27;headline&#x27;</span>)] = hit.score

<span class="hljs-comment"># 2. Search with each decay function</span>
<span class="hljs-comment"># Gaussian decay</span>
gaussian_results = client.search(
    collection_name,
    data=[query],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
    limit=<span class="hljs-number">7</span>,
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
    ranker=gaussian_ranker,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)
print_search_results(gaussian_results, <span class="hljs-string">&quot;SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>)

<span class="hljs-comment"># Exponential decay</span>
exponential_results = client.search(
    collection_name,
    data=[query],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
    limit=<span class="hljs-number">7</span>,
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
    ranker=exponential_ranker,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)
print_search_results(exponential_results, <span class="hljs-string">&quot;SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>)

<span class="hljs-comment"># Linear decay</span>
linear_results = client.search(
    collection_name,
    data=[query],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
    limit=<span class="hljs-number">7</span>,
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
    ranker=linear_ranker,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)
print_search_results(linear_results, <span class="hljs-string">&quot;SEARCH RESULTS WITH LINEAR DECAY RANKING&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">String</span> <span class="hljs-variable">query</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>;

<span class="hljs-comment">// 1. Search without decay ranking</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">standard</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query)))
        .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
        .limit(<span class="hljs-number">7</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

<span class="hljs-comment">// 2. Search with Gaussian decay</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">gaussian</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query)))
        .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
        .limit(<span class="hljs-number">7</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

<span class="hljs-comment">// 3. Search with exponential decay</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">exponential</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query)))
        .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
        .limit(<span class="hljs-number">7</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .functionScore(FunctionScore.builder().addFunction(exponentialRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());

<span class="hljs-comment">// 4. Search with linear decay</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">linear</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query)))
        .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
        .limit(<span class="hljs-number">7</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .functionScore(FunctionScore.builder().addFunction(linearRanker).build())
        .consistencyLevel(ConsistencyLevel.STRONG)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">query := <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>

<span class="hljs-comment">// 1. Search without decay ranking</span>
standard, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">7</span>, []entity.Vector{entity.Text(query)}).
    WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(standard, <span class="hljs-string">&quot;SEARCH RESULTS WITHOUT DECAY RANKING&quot;</span>)

<span class="hljs-comment">// 2. Search with Gaussian decay</span>
gaussian, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">7</span>, []entity.Vector{entity.Text(query)}).
    WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithFunctionReranker(gaussianRanker).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(gaussian, <span class="hljs-string">&quot;SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>)

<span class="hljs-comment">// 3. Search with exponential decay</span>
exponential, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">7</span>, []entity.Vector{entity.Text(query)}).
    WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithFunctionReranker(exponentialRanker).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(exponential, <span class="hljs-string">&quot;SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>)

<span class="hljs-comment">// 4. Search with linear decay</span>
linear, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">7</span>, []entity.Vector{entity.Text(query)}).
    WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithFunctionReranker(linearRanker).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(linear, <span class="hljs-string">&quot;SEARCH RESULTS WITH LINEAR DECAY RANKING&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">query</span> = <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>;

<span class="hljs-keyword">let</span> <span class="hljs-variable">search_req</span> = |ranker: Function| {
    SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
        .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
        .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
        .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
        .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
        .<span class="hljs-title function_ invoke__">rerank</span>(FunctionScore::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">add_function</span>(ranker))
        .<span class="hljs-title function_ invoke__">consistency_level</span>(ConsistencyLevel::Strong)
        .<span class="hljs-title function_ invoke__">build</span>()
};

<span class="hljs-keyword">let</span> <span class="hljs-variable">standard</span> = client.<span class="hljs-title function_ invoke__">search</span>(SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
    .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
    .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
    .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
    .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
    .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">consistency_level</span>(ConsistencyLevel::Strong)
    .<span class="hljs-title function_ invoke__">build</span>()?)
.<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">gaussian</span> = client.<span class="hljs-title function_ invoke__">search</span>(<span class="hljs-title function_ invoke__">search_req</span>(gaussian_ranker.<span class="hljs-title function_ invoke__">clone</span>())?).<span class="hljs-keyword">await</span>?;
<span class="hljs-keyword">let</span> <span class="hljs-variable">exponential</span> = client.<span class="hljs-title function_ invoke__">search</span>(<span class="hljs-title function_ invoke__">search_req</span>(exponential_ranker.<span class="hljs-title function_ invoke__">clone</span>())?).<span class="hljs-keyword">await</span>?;
<span class="hljs-keyword">let</span> <span class="hljs-variable">linear</span> = client.<span class="hljs-title function_ invoke__">search</span>(<span class="hljs-title function_ invoke__">search_req</span>(linear_ranker.<span class="hljs-title function_ invoke__">clone</span>())?).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">std::string query = <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>;

<span class="hljs-keyword">auto</span> build_req = [&amp;](<span class="hljs-type">const</span> milvus::FunctionPtr&amp; ranker) {
    <span class="hljs-keyword">return</span> milvus::<span class="hljs-built_in">SearchRequest</span>()
        .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
        .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;dense&quot;</span>)
        .<span class="hljs-built_in">AddEmbeddedText</span>(query)
        .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>)
        .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;headline&quot;</span>)
        .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;content&quot;</span>)
        .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;publish_date&quot;</span>)
        .<span class="hljs-built_in">WithConsistencyLevel</span>(milvus::ConsistencyLevel::STRONG)
        .<span class="hljs-built_in">WithRerank</span>(std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;());
};

milvus::SearchResponse standard, gaussian, exponential, linear;
status = client-&gt;<span class="hljs-built_in">Search</span>(<span class="hljs-built_in">build_req</span>(<span class="hljs-literal">nullptr</span>), standard);
milvus::SearchResponse g_resp, e_resp, l_resp;
status = client-&gt;<span class="hljs-built_in">Search</span>(<span class="hljs-built_in">build_req</span>(gaussian_ranker).<span class="hljs-built_in">WithRerank</span>(<span class="hljs-built_in">MakeFunctionScore</span>(gaussian_ranker)), g_resp);
status = client-&gt;<span class="hljs-built_in">Search</span>(<span class="hljs-built_in">build_req</span>(exponential_ranker).<span class="hljs-built_in">WithRerank</span>(<span class="hljs-built_in">MakeFunctionScore</span>(exponential_ranker)), e_resp);
status = client-&gt;<span class="hljs-built_in">Search</span>(<span class="hljs-built_in">build_req</span>(linear_ranker).<span class="hljs-built_in">WithRerank</span>(<span class="hljs-built_in">MakeFunctionScore</span>(linear_ranker)), l_resp);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> query = <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>;

<span class="hljs-comment">// 1. Search without decay ranking</span>
<span class="hljs-keyword">const</span> standard = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
});

<span class="hljs-comment">// 2. Search with Gaussian decay</span>
<span class="hljs-keyword">const</span> gaussian = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">rerank</span>: gaussian_ranker, <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
});

<span class="hljs-comment">// 3. Search with exponential decay</span>
<span class="hljs-keyword">const</span> exponential = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">rerank</span>: exponential_ranker, <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
});

<span class="hljs-comment">// 4. Search with linear decay</span>
<span class="hljs-keyword">const</span> linear = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">rerank</span>: linear_ranker, <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Define our search query</span>
<span class="hljs-built_in">string</span> query = <span class="hljs-string">&quot;artificial intelligence advancements&quot;</span>;

<span class="hljs-comment">// 1. Search without decay ranking (purely based on semantic relevance)</span>
SearchResp standardResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>, <span class="hljs-comment">// Get all our articles</span>
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(standardResults, <span class="hljs-string">&quot;SEARCH RESULTS WITHOUT DECAY RANKING&quot;</span>);

<span class="hljs-comment">// Store original scores for later comparison</span>
<span class="hljs-keyword">var</span> originalScores = <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">float</span>&gt;();
SingleResult? standardSingle = standardResults.SingleResults?.FirstOrDefault();
<span class="hljs-keyword">if</span> (standardSingle <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">null</span>)
{
    <span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; standardSingle.Scores.Count; i++)
    {
        <span class="hljs-built_in">string</span> headline = Convert.ToString(standardSingle.GetRow(i)[<span class="hljs-string">&quot;headline&quot;</span>]) ?? <span class="hljs-string">&quot;&quot;</span>;
        originalScores[headline] = standardSingle.Scores[i];
    }
}

<span class="hljs-comment">// 2. Search with each decay function</span>
<span class="hljs-comment">// Gaussian decay</span>
SearchResp gaussianResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
        FunctionScoreReranker = gaussianRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(gaussianResults, <span class="hljs-string">&quot;SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>);

<span class="hljs-comment">// Exponential decay</span>
SearchResp exponentialResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
        FunctionScoreReranker = exponentialRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(exponentialResults, <span class="hljs-string">&quot;SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>);

<span class="hljs-comment">// Linear decay</span>
SearchResp linearResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = collectionName,
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
        FunctionScoreReranker = linearRanker,
        ConsistencyLevel = ConsistencyLevel.Strong
    }
});
PrintSearchResults(linearResults, <span class="hljs-string">&quot;SEARCH RESULTS WITH LINEAR DECAY RANKING&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

<span class="hljs-comment"># 1. Search without decay ranking</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;news_articles_tutorial&quot;,
    &quot;annsField&quot;: &quot;dense&quot;,
    &quot;data&quot;: [&quot;artificial intelligence advancements&quot;],
    &quot;limit&quot;: 7,
    &quot;outputFields&quot;: [&quot;headline&quot;, &quot;content&quot;, &quot;publish_date&quot;],
    &quot;consistencyLevel&quot;: &quot;Strong&quot;
}&#x27;</span>

<span class="hljs-comment"># 2. Search with Gaussian decay (add &quot;functionScore&quot; with a Rerank function as shown in Step 5)</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== SEARCH RESULTS WITHOUT DECAY RANKING ===
<span class="hljs-number">1.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">2.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.4315</span>

<span class="hljs-number">3.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">4.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.6671</span>

<span class="hljs-number">5.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.6674</span>

<span class="hljs-number">6.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.7279</span>

<span class="hljs-number">7.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.7661</span>

=== SEARCH RESULTS WITH GAUSSIAN DECAY RANKING ===
<span class="hljs-number">1.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.5322</span>

<span class="hljs-number">2.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">3.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.1180</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING ===
<span class="hljs-number">1.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">2.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.3392</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.1574</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.0297</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0007</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== SEARCH RESULTS WITH LINEAR DECAY RANKING ===
<span class="hljs-number">1.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.4767</span>

<span class="hljs-number">2.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">3.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.3831</span>

<span class="hljs-number">4.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">5.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.3640</span>

<span class="hljs-number">6.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.3335</span>

<span class="hljs-number">7.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.2158</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-9-Understand-score-calculation" class="common-anchor-header">Step 9: Understand score calculation<button data-href="#Step-9-Understand-score-calculation" class="anchor-icon" translate="no">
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
    </button></h2><p>Let’s break down how final scores are calculated by combining original relevance with decay factors:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Add a detailed breakdown for the first 3 results from Gaussian decay</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===&quot;</span>)
<span class="hljs-keyword">for</span> item <span class="hljs-keyword">in</span> gaussian_results[<span class="hljs-number">0</span>][:<span class="hljs-number">3</span>]:
    headline = item.get(<span class="hljs-string">&#x27;headline&#x27;</span>)
    publish_date = datetime.datetime.fromtimestamp(item.get(<span class="hljs-string">&#x27;publish_date&#x27;</span>))
    days_ago = (current_time - item.get(<span class="hljs-string">&#x27;publish_date&#x27;</span>)) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)

    <span class="hljs-comment"># Get the original score</span>
    original_score = original_scores.get(headline, <span class="hljs-number">0</span>)

    <span class="hljs-comment"># Calculate decay factor</span>
    decay_factor = <span class="hljs-number">1.0</span> <span class="hljs-keyword">if</span> days_ago &lt;= <span class="hljs-number">7</span> <span class="hljs-keyword">else</span> (<span class="hljs-number">0.5</span> ** ((days_ago - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>))

    <span class="hljs-comment"># Show breakdown</span>
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Item: <span class="hljs-subst">{headline}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Published: <span class="hljs-subst">{publish_date.strftime(<span class="hljs-string">&#x27;%Y-%m-%d&#x27;</span>)}</span> (<span class="hljs-subst">{<span class="hljs-built_in">int</span>(days_ago)}</span> days ago)&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Original relevance score: <span class="hljs-subst">{original_score:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Decay factor (Gaussian): <span class="hljs-subst">{decay_factor:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Expected final score = Original × Decay: <span class="hljs-subst">{original_score * decay_factor:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Actual final score: <span class="hljs-subst">{item.score:<span class="hljs-number">.4</span>f}</span>&quot;</span>)
    <span class="hljs-built_in">print</span>()
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Decay factor calculation (Gaussian): 1.0 within offset, then 0.5^((days-offset)/scale)</span>
<span class="hljs-type">long</span> <span class="hljs-variable">daysAgo</span> <span class="hljs-operator">=</span> (currentTime - publishDate) / (<span class="hljs-number">24L</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
<span class="hljs-type">double</span> <span class="hljs-variable">decayFactor</span> <span class="hljs-operator">=</span> daysAgo &lt;= <span class="hljs-number">7</span> ? <span class="hljs-number">1.0</span> : Math.pow(<span class="hljs-number">0.5</span>, (daysAgo - <span class="hljs-number">7</span>) / <span class="hljs-number">14.0</span>);
<span class="hljs-type">double</span> <span class="hljs-variable">expectedScore</span> <span class="hljs-operator">=</span> originalScore * decayFactor;
System.out.println(<span class="hljs-string">&quot;Expected final score = Original x Decay: &quot;</span> + expectedScore);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Collect the original relevance scores from the standard search results</span>
originalScores := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">float32</span>)
<span class="hljs-keyword">for</span> _, rs := <span class="hljs-keyword">range</span> standard {
    <span class="hljs-keyword">for</span> j := <span class="hljs-number">0</span>; j &lt; rs.ResultCount; j++ {
        headline, _ := rs.GetColumn(<span class="hljs-string">&quot;headline&quot;</span>).GetAsString(j)
        originalScores[headline] = rs.Scores[j]
    }
}

<span class="hljs-comment">// Add a detailed breakdown for the first 3 results from Gaussian decay</span>
fmt.Println(<span class="hljs-string">&quot;\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===&quot;</span>)
<span class="hljs-keyword">for</span> _, rs := <span class="hljs-keyword">range</span> gaussian[:<span class="hljs-number">1</span>] {
    <span class="hljs-keyword">for</span> j := <span class="hljs-number">0</span>; j &lt; rs.ResultCount &amp;&amp; j &lt; <span class="hljs-number">3</span>; j++ {
        headline, _ := rs.GetColumn(<span class="hljs-string">&quot;headline&quot;</span>).GetAsString(j)
        publishDate, _ := rs.GetColumn(<span class="hljs-string">&quot;publish_date&quot;</span>).GetAsInt64(j)
        daysAgo := (currentTime - publishDate) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)

        originalScore := <span class="hljs-type">float64</span>(originalScores[headline])

        decayFactor := <span class="hljs-number">1.0</span>
        <span class="hljs-keyword">if</span> daysAgo &gt; <span class="hljs-number">7</span> {
            decayFactor = math.Pow(<span class="hljs-number">0.5</span>, <span class="hljs-type">float64</span>(daysAgo<span class="hljs-number">-7</span>)/<span class="hljs-number">14.0</span>)
        }

        fmt.Printf(<span class="hljs-string">&quot;Item: %s\n&quot;</span>, headline)
        fmt.Printf(<span class="hljs-string">&quot;  Published: %s (%d days ago)\n&quot;</span>, time.Unix(publishDate, <span class="hljs-number">0</span>).Format(<span class="hljs-string">&quot;2006-01-02&quot;</span>), daysAgo)
        fmt.Printf(<span class="hljs-string">&quot;  Original relevance score: %.4f\n&quot;</span>, originalScore)
        fmt.Printf(<span class="hljs-string">&quot;  Decay factor (Gaussian): %.4f\n&quot;</span>, decayFactor)
        fmt.Printf(<span class="hljs-string">&quot;  Expected final score = Original x Decay: %.4f\n&quot;</span>, originalScore*decayFactor)
        fmt.Printf(<span class="hljs-string">&quot;  Actual final score: %.4f\n&quot;</span>, rs.Scores[j])
        fmt.Println()
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">days_ago</span> = (current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">decay_factor</span> = <span class="hljs-keyword">if</span> days_ago &lt;= <span class="hljs-number">7</span> { <span class="hljs-number">1.0</span> } <span class="hljs-keyword">else</span> { <span class="hljs-number">0.5f64</span>.<span class="hljs-title function_ invoke__">powf</span>((days_ago - <span class="hljs-number">7</span>) <span class="hljs-keyword">as</span> <span class="hljs-type">f64</span> / <span class="hljs-number">14.0</span>) };
<span class="hljs-keyword">let</span> <span class="hljs-variable">expected_score</span> = original_score * decay_factor;
<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;Expected final score = Original x Decay: {:.4}&quot;</span>, expected_score);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-type">int64_t</span> days_ago = (current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
<span class="hljs-type">double</span> decay_factor = days_ago &lt;= <span class="hljs-number">7</span> ? <span class="hljs-number">1.0</span> : std::<span class="hljs-built_in">pow</span>(<span class="hljs-number">0.5</span>, (days_ago - <span class="hljs-number">7</span>) / <span class="hljs-number">14.0</span>);
<span class="hljs-type">double</span> expected_score = original_score * decay_factor;
std::cout &lt;&lt; <span class="hljs-string">&quot;Expected final score = Original x Decay: &quot;</span> &lt;&lt; expected_score &lt;&lt; std::endl;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> days_ago = (current_time - publish_date) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
<span class="hljs-keyword">const</span> decay_factor = days_ago &lt;= <span class="hljs-number">7</span> ? <span class="hljs-number">1.0</span> : <span class="hljs-title class_">Math</span>.<span class="hljs-title function_">pow</span>(<span class="hljs-number">0.5</span>, (days_ago - <span class="hljs-number">7</span>) / <span class="hljs-number">14</span>);
<span class="hljs-keyword">const</span> expected_score = original_score * decay_factor;
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Expected final score = Original x Decay: <span class="hljs-subst">${expected_score.toFixed(<span class="hljs-number">4</span>)}</span>`</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Add a detailed breakdown for the first 3 results from Gaussian decay</span>
Console.WriteLine(<span class="hljs-string">&quot;\n=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===&quot;</span>);
SingleResult? gaussSingle = gaussianResults.SingleResults?.FirstOrDefault();
<span class="hljs-keyword">if</span> (gaussSingle <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">null</span>)
{
    <span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; Math.Min(<span class="hljs-number">3</span>, gaussSingle.Scores.Count); i++)
    {
        IReadOnlyDictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; row = gaussSingle.GetRow(i);
        <span class="hljs-built_in">string</span> headline = Convert.ToString(row[<span class="hljs-string">&quot;headline&quot;</span>]) ?? <span class="hljs-string">&quot;&quot;</span>;
        <span class="hljs-built_in">long</span> publishDate = Convert.ToInt64(row[<span class="hljs-string">&quot;publish_date&quot;</span>]);
        <span class="hljs-built_in">long</span> daysAgo = (currentTime - publishDate) / (<span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
        DateTimeOffset date = DateTimeOffset.FromUnixTimeSeconds(publishDate);
        <span class="hljs-comment">// Get the original score</span>
        <span class="hljs-built_in">float</span> originalScore = originalScores.TryGetValue(headline, <span class="hljs-keyword">out</span> <span class="hljs-built_in">float</span> os) ? os : <span class="hljs-number">0</span>;
        <span class="hljs-comment">// Calculate decay factor (Gaussian): 1.0 within offset, then 0.5^((days-offset)/scale)</span>
        <span class="hljs-built_in">double</span> decayFactor = daysAgo &lt;= <span class="hljs-number">7</span> ? <span class="hljs-number">1.0</span> : Math.Pow(<span class="hljs-number">0.5</span>, (daysAgo - <span class="hljs-number">7</span>) / <span class="hljs-number">14.0</span>);
        <span class="hljs-comment">// Show breakdown</span>
        Console.WriteLine(<span class="hljs-string">$&quot;Item: <span class="hljs-subst">{headline}</span>&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;  Published: <span class="hljs-subst">{date:yyyy-MM-dd}</span> (<span class="hljs-subst">{daysAgo}</span> days ago)&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;  Original relevance score: <span class="hljs-subst">{originalScore:F4}</span>&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;  Decay factor (Gaussian): <span class="hljs-subst">{decayFactor:F4}</span>&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;  Expected final score = Original x Decay: <span class="hljs-subst">{originalScore * decayFactor:F4}</span>&quot;</span>);
        Console.WriteLine(<span class="hljs-string">$&quot;  Actual final score: <span class="hljs-subst">{gaussSingle.Scores[i]:F4}</span>&quot;</span>);
        Console.WriteLine();
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: score-calculation breakdown is shown directly in the response; see the decay formula in the doc.</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== SCORE CALCULATION BREAKDOWN (GAUSSIAN DECAY) ===
Item: Latest Deep Learning Models Show Remarkable Progress
  Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
  Original relevance score: <span class="hljs-number">0.6674</span>
  Decay factor (Gaussian): <span class="hljs-number">0.6730</span>
  Expected final score = Original × Decay: <span class="hljs-number">0.4491</span>
  Actual final score: <span class="hljs-number">0.5322</span>

Item: New AI Research Results Released This Week
  Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
  Original relevance score: <span class="hljs-number">0.4316</span>
  Decay factor (Gaussian): <span class="hljs-number">1.0000</span>
  Expected final score = Original × Decay: <span class="hljs-number">0.4316</span>
  Actual final score: <span class="hljs-number">0.4316</span>

Item: AI Development Updates Released Yesterday
  Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
  Original relevance score: <span class="hljs-number">0.3670</span>
  Decay factor (Gaussian): <span class="hljs-number">1.0000</span>
  Expected final score = Original × Decay: <span class="hljs-number">0.3670</span>
  Actual final score: <span class="hljs-number">0.3670</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-10-Hybrid-search-with-time-decay" class="common-anchor-header">Step 10: Hybrid search with time decay<button data-href="#Step-10-Hybrid-search-with-time-decay" class="anchor-icon" translate="no">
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
    </button></h2><p>For more complex scenarios, we can combine dense (semantic) and sparse (keyword) vectors using hybrid search:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Set up hybrid search (combining dense and sparse vectors)</span>
dense_search = AnnSearchRequest(
    data=[query],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,  <span class="hljs-comment"># Search dense vectors</span>
    param={},
    limit=<span class="hljs-number">7</span>
)

sparse_search = AnnSearchRequest(
    data=[query],
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,  <span class="hljs-comment"># Search sparse vectors (BM25)</span>
    param={},
    limit=<span class="hljs-number">7</span>
)

<span class="hljs-comment"># Execute hybrid search with each decay function</span>
<span class="hljs-comment"># Gaussian decay</span>
hybrid_gaussian_results = client.hybrid_search(
    collection_name,
    [dense_search, sparse_search],
    ranker=gaussian_ranker,
    limit=<span class="hljs-number">7</span>,
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>]
)
print_search_results(hybrid_gaussian_results, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>)

<span class="hljs-comment"># Exponential decay</span>
hybrid_exponential_results = client.hybrid_search(
    collection_name,
    [dense_search, sparse_search],
    ranker=exponential_ranker,
    limit=<span class="hljs-number">7</span>,
    output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>]
)
print_search_results(hybrid_exponential_results, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">HybridSearchReq</span> <span class="hljs-variable">hybridReq</span> <span class="hljs-operator">=</span> HybridSearchReq.builder()
        .collectionName(collectionName)
        .searchRequests(Arrays.asList(
                AnnSearchReq.builder().vectorFieldName(<span class="hljs-string">&quot;dense&quot;</span>).limit(<span class="hljs-number">7</span>)
                        .vectors(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query))).build(),
                AnnSearchReq.builder().vectorFieldName(<span class="hljs-string">&quot;sparse_vector&quot;</span>).limit(<span class="hljs-number">7</span>)
                        .vectors(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query))).build()))
        .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
        .limit(<span class="hljs-number">7</span>)
        .outFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .build();
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">hybridResp</span> <span class="hljs-operator">=</span> client.hybridSearch(hybridReq);

<span class="hljs-type">HybridSearchReq</span> <span class="hljs-variable">hybridExpReq</span> <span class="hljs-operator">=</span> HybridSearchReq.builder()
        .collectionName(collectionName)
        .searchRequests(Arrays.asList(
                AnnSearchReq.builder().vectorFieldName(<span class="hljs-string">&quot;dense&quot;</span>).limit(<span class="hljs-number">7</span>)
                        .vectors(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query))).build(),
                AnnSearchReq.builder().vectorFieldName(<span class="hljs-string">&quot;sparse_vector&quot;</span>).limit(<span class="hljs-number">7</span>)
                        .vectors(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query))).build()))
        .functionScore(FunctionScore.builder().addFunction(exponentialRanker).build())
        .limit(<span class="hljs-number">7</span>)
        .outFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
        .build();
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">hybridExpResp</span> <span class="hljs-operator">=</span> client.hybridSearch(hybridExpReq);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Set up hybrid search (combining dense and sparse vectors)</span>
hybridGaussian, err := client.HybridSearch(ctx, milvusclient.NewHybridSearchOption(
    collectionName, <span class="hljs-number">7</span>,
    milvusclient.NewAnnRequest(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-number">7</span>, entity.Text(query)),
    milvusclient.NewAnnRequest(<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-number">7</span>, entity.Text(query)),
).WithFunctionRerankers(gaussianRanker).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(hybridGaussian, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>)

<span class="hljs-comment">// Exponential decay</span>
hybridExponential, err := client.HybridSearch(ctx, milvusclient.NewHybridSearchOption(
    collectionName, <span class="hljs-number">7</span>,
    milvusclient.NewAnnRequest(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-number">7</span>, entity.Text(query)),
    milvusclient.NewAnnRequest(<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-number">7</span>, entity.Text(query)),
).WithFunctionRerankers(exponentialRanker).
    WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
    WithConsistencyLevel(entity.ClStrong))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
printSearchResults(hybridExponential, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">hybrid_req</span> = HybridSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
    .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
    .<span class="hljs-title function_ invoke__">sub_requests</span>(<span class="hljs-built_in">vec!</span>[
        SubSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
        SubSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    ])
    .<span class="hljs-title function_ invoke__">rerank</span>(gaussian_ranker.<span class="hljs-title function_ invoke__">clone</span>())
    .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
    .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">build</span>()?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">hybrid</span> = client.<span class="hljs-title function_ invoke__">hybrid_search</span>(hybrid_req).<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">hybrid_exp_req</span> = HybridSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
    .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
    .<span class="hljs-title function_ invoke__">sub_requests</span>(<span class="hljs-built_in">vec!</span>[
        SubSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
        SubSearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    ])
    .<span class="hljs-title function_ invoke__">rerank</span>(exponential_ranker.<span class="hljs-title function_ invoke__">clone</span>())
    .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
    .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
    .<span class="hljs-title function_ invoke__">build</span>()?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">hybrid_exp</span> = client.<span class="hljs-title function_ invoke__">hybrid_search</span>(hybrid_exp_req).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">auto</span> function_score = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;();
function_score-&gt;<span class="hljs-built_in">AddFunction</span>(gaussian_ranker);
milvus::SearchResponse response;
status = client-&gt;<span class="hljs-built_in">HybridSearch</span>(milvus::<span class="hljs-built_in">HybridSearchRequest</span>()
                                  .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                  .<span class="hljs-built_in">AddSubRequest</span>(milvus::<span class="hljs-built_in">SubSearchRequest</span>()
                                                     .<span class="hljs-built_in">WithVectorFieldName</span>(<span class="hljs-string">&quot;dense&quot;</span>)
                                                     .<span class="hljs-built_in">AddEmbeddedText</span>(query)
                                                     .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>))
                                  .<span class="hljs-built_in">AddSubRequest</span>(milvus::<span class="hljs-built_in">SubSearchRequest</span>()
                                                     .<span class="hljs-built_in">WithVectorFieldName</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>)
                                                     .<span class="hljs-built_in">AddEmbeddedText</span>(query)
                                                     .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>))
                                  .<span class="hljs-built_in">WithRerank</span>(function_score)
                                  .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;headline&quot;</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;content&quot;</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;publish_date&quot;</span>),
                              response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }

<span class="hljs-keyword">auto</span> function_score_exp = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;();
function_score_exp-&gt;<span class="hljs-built_in">AddFunction</span>(exponential_ranker);

status = client-&gt;<span class="hljs-built_in">HybridSearch</span>(milvus::<span class="hljs-built_in">HybridSearchRequest</span>()
                                  .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                  .<span class="hljs-built_in">AddSubRequest</span>(milvus::<span class="hljs-built_in">SubSearchRequest</span>()
                                                     .<span class="hljs-built_in">WithVectorFieldName</span>(<span class="hljs-string">&quot;dense&quot;</span>)
                                                     .<span class="hljs-built_in">AddEmbeddedText</span>(query)
                                                     .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>))
                                  .<span class="hljs-built_in">AddSubRequest</span>(milvus::<span class="hljs-built_in">SubSearchRequest</span>()
                                                     .<span class="hljs-built_in">WithVectorFieldName</span>(<span class="hljs-string">&quot;sparse_vector&quot;</span>)
                                                     .<span class="hljs-built_in">AddEmbeddedText</span>(query)
                                                     .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>))
                                  .<span class="hljs-built_in">WithRerank</span>(function_score_exp)
                                  .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;headline&quot;</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;content&quot;</span>)
                                  .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;publish_date&quot;</span>),
                              response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> hybrid = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">hybridSearch</span>({
  collection_name,
  <span class="hljs-attr">data</span>: [
    { <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span> },
    { <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span> },
  ],
  <span class="hljs-attr">rerank</span>: gaussian_ranker,
  <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
});

<span class="hljs-keyword">const</span> hybrid_exp = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">hybridSearch</span>({
  collection_name,
  <span class="hljs-attr">data</span>: [
    { <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span> },
    { <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span> },
  ],
  <span class="hljs-attr">rerank</span>: exponential_ranker,
  <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Set up hybrid search (combining dense and sparse vectors)</span>
<span class="hljs-keyword">var</span> denseSearch = <span class="hljs-keyword">new</span> AnnSearchReq
{
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-comment">// Search dense vectors</span>
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>
};

<span class="hljs-keyword">var</span> sparseSearch = <span class="hljs-keyword">new</span> AnnSearchReq
{
    VectorFieldName = <span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment">// Search sparse vectors (BM25)</span>
    Texts = <span class="hljs-keyword">new</span>[] { query },
    Limit = <span class="hljs-number">7</span>
};

<span class="hljs-comment">// Execute hybrid search with each decay function</span>
<span class="hljs-comment">// Gaussian decay</span>
SearchResp hybridGaussianResults = <span class="hljs-keyword">await</span> client.HybridSearchAsync(<span class="hljs-keyword">new</span> HybridSearchReq
{
    CollectionName = collectionName,
    SearchRequests = <span class="hljs-keyword">new</span>[] { denseSearch, sparseSearch },
    Reranker = gaussianRanker,
    Limit = <span class="hljs-number">7</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters { OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> } }
});
PrintSearchResults(hybridGaussianResults, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING&quot;</span>);

<span class="hljs-comment">// Exponential decay</span>
SearchResp hybridExponentialResults = <span class="hljs-keyword">await</span> client.HybridSearchAsync(<span class="hljs-keyword">new</span> HybridSearchReq
{
    CollectionName = collectionName,
    SearchRequests = <span class="hljs-keyword">new</span>[] { denseSearch, sparseSearch },
    Reranker = exponentialRanker,
    Limit = <span class="hljs-number">7</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters { OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> } }
});
PrintSearchResults(hybridExponentialResults, <span class="hljs-string">&quot;HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/advanced_search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;news_articles_tutorial&quot;,
    &quot;data&quot;: [
        {&quot;annsField&quot;: &quot;dense&quot;, &quot;data&quot;: [&quot;artificial intelligence advancements&quot;], &quot;limit&quot;: 7},
        {&quot;annsField&quot;: &quot;sparse_vector&quot;, &quot;data&quot;: [&quot;artificial intelligence advancements&quot;], &quot;limit&quot;: 7}
    ],
    &quot;limit&quot;: 7,
    &quot;outputFields&quot;: [&quot;headline&quot;, &quot;content&quot;, &quot;publish_date&quot;],
    &quot;functionScore&quot;: {
        &quot;functions&quot;: [
            {&quot;name&quot;: &quot;time_decay_gaussian&quot;, &quot;type&quot;: &quot;Rerank&quot;, &quot;inputFieldNames&quot;: [&quot;publish_date&quot;], &quot;params&quot;: {&quot;reranker&quot;: &quot;decay&quot;, &quot;function&quot;: &quot;gauss&quot;, &quot;origin&quot;: &quot;&lt;current unix timestamp&gt;&quot;, &quot;offset&quot;: 604800, &quot;decay&quot;: 0.5, &quot;scale&quot;: 1209600}}
        ]
    }
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== HYBRID SEARCH RESULTS WITH GAUSSIAN DECAY RANKING ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">2.1467</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.7926</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.5322</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.1180</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== HYBRID SEARCH RESULTS WITH EXPONENTIAL DECAY RANKING ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">1.6873</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.7926</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.1574</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.0297</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0007</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0001</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-11-Experiment-with-different-parameter-values" class="common-anchor-header">Step 11: Experiment with different parameter values<button data-href="#Step-11-Experiment-with-different-parameter-values" class="anchor-icon" translate="no">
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
    </button></h2><p>Let’s see how adjusting the scale parameter affects the Gaussian decay function:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Create variations of the Gaussian decay function with different scale parameters</span>
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;\n=== PARAMETER VARIATION EXPERIMENT: SCALE ===&quot;</span>)
<span class="hljs-keyword">for</span> scale_days <span class="hljs-keyword">in</span> [<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>]:
    scaled_ranker = Function(
        name=<span class="hljs-string">f&quot;time_decay_gaussian_<span class="hljs-subst">{scale_days}</span>&quot;</span>,
        input_field_names=[<span class="hljs-string">&quot;publish_date&quot;</span>],
        function_type=FunctionType.RERANK,
        params={
            <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
            <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;gauss&quot;</span>,
            <span class="hljs-string">&quot;origin&quot;</span>: current_time,
            <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,  <span class="hljs-comment"># Fixed offset of 7 days</span>
            <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,                <span class="hljs-comment"># Fixed decay of 0.5</span>
            <span class="hljs-string">&quot;scale&quot;</span>: scale_days * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>  <span class="hljs-comment"># Variable scale</span>
        }
    )

    <span class="hljs-comment"># Get results</span>
    scale_results = client.search(
        collection_name,
        data=[query],
        anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
        limit=<span class="hljs-number">7</span>,
        output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
        ranker=scaled_ranker,
        consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
    )

    print_search_results(scale_results, <span class="hljs-string">f&quot;SEARCH WITH GAUSSIAN DECAY (SCALE = <span class="hljs-subst">{scale_days}</span> DAYS)&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> scaleDays : <span class="hljs-keyword">new</span> <span class="hljs-title class_">int</span>[]{<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>}) {
    <span class="hljs-type">DecayRanker</span> <span class="hljs-variable">scaledRanker</span> <span class="hljs-operator">=</span> DecayRanker.builder()
            .name(<span class="hljs-string">&quot;time_decay_gaussian_&quot;</span> + scaleDays)
            .inputFieldNames(Collections.singletonList(<span class="hljs-string">&quot;publish_date&quot;</span>))
            .function(<span class="hljs-string">&quot;gauss&quot;</span>)
            .origin(currentTime)
            .offset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
            .decay(<span class="hljs-number">0.5</span>)
            .scale(scaleDays * <span class="hljs-number">24L</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>)
            .build();
    <span class="hljs-type">SearchResp</span> <span class="hljs-variable">resp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
            .collectionName(collectionName)
            .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(query)))
            .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
            .limit(<span class="hljs-number">7</span>)
            .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
            .functionScore(FunctionScore.builder().addFunction(scaledRanker).build())
            .consistencyLevel(ConsistencyLevel.STRONG)
            .build());
    System.out.println(<span class="hljs-string">&quot;scale = &quot;</span> + scaleDays + <span class="hljs-string">&quot; days, hits = &quot;</span> + resp.getSearchResults().get(<span class="hljs-number">0</span>).size());
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">for</span> _, scaleDays := <span class="hljs-keyword">range</span> []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>} {
    scaledRanker := entity.NewFunction().
        WithName(fmt.Sprintf(<span class="hljs-string">&quot;time_decay_gaussian_%d&quot;</span>, scaleDays)).
        WithType(entity.FunctionTypeRerank).
        WithInputFields(<span class="hljs-string">&quot;publish_date&quot;</span>).
        WithParam(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>).
        WithParam(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;gauss&quot;</span>).
        WithParam(<span class="hljs-string">&quot;origin&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%d&quot;</span>, currentTime)).
        WithParam(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>).
        WithParam(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>).
        WithParam(<span class="hljs-string">&quot;scale&quot;</span>, fmt.Sprintf(<span class="hljs-string">&quot;%d&quot;</span>, scaleDays*<span class="hljs-number">24</span>*<span class="hljs-number">60</span>*<span class="hljs-number">60</span>))

    results, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">7</span>, []entity.Vector{entity.Text(query)}).
        WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
        WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
        WithFunctionReranker(scaledRanker).
        WithConsistencyLevel(entity.ClStrong))
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
    fmt.Printf(<span class="hljs-string">&quot;scale = %d days, hits = %d\n&quot;</span>, scaleDays, results[<span class="hljs-number">0</span>].ResultCount)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">for</span> <span class="hljs-variable">scale_days</span> <span class="hljs-keyword">in</span> [<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>] {
    <span class="hljs-keyword">let</span> <span class="hljs-variable">scaled_ranker</span> = Function::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-built_in">format!</span>(<span class="hljs-string">&quot;time_decay_gaussian_{}&quot;</span>, scale_days))
        .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Rerank)
        .<span class="hljs-title function_ invoke__">input_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;publish_date&quot;</span>])
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;decay&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;function&quot;</span>, <span class="hljs-string">&quot;gauss&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;origin&quot;</span>, current_time.<span class="hljs-title function_ invoke__">to_string</span>())
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;offset&quot;</span>, <span class="hljs-string">&quot;604800&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-string">&quot;0.5&quot;</span>)
        .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;scale&quot;</span>, (scale_days * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>).<span class="hljs-title function_ invoke__">to_string</span>());

    <span class="hljs-keyword">let</span> <span class="hljs-variable">res</span> = client.<span class="hljs-title function_ invoke__">search</span>(SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
        .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
        .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[query.<span class="hljs-title function_ invoke__">to_string</span>()]))
        .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">7</span>)
        .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
        .<span class="hljs-title function_ invoke__">rerank</span>(FunctionScore::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">add_function</span>(scaled_ranker))
        .<span class="hljs-title function_ invoke__">consistency_level</span>(ConsistencyLevel::Strong)
        .<span class="hljs-title function_ invoke__">build</span>()?)
    .<span class="hljs-keyword">await</span>?;
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;scale = {} days, hits = {:?}&quot;</span>, scale_days, res.<span class="hljs-title function_ invoke__">results</span>());
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> scale_days : {<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>}) {
    <span class="hljs-keyword">auto</span> scaled_ranker = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::DecayRerank&gt;(<span class="hljs-string">&quot;time_decay_gaussian_&quot;</span> + std::<span class="hljs-built_in">to_string</span>(scale_days));
    scaled_ranker-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;publish_date&quot;</span>);
    scaled_ranker-&gt;<span class="hljs-built_in">SetFunction</span>(<span class="hljs-string">&quot;gauss&quot;</span>);
    scaled_ranker-&gt;<span class="hljs-built_in">SetOrigin</span>(current_time);
    scaled_ranker-&gt;<span class="hljs-built_in">SetOffset</span>(<span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);
    scaled_ranker-&gt;<span class="hljs-built_in">SetDecay</span>(<span class="hljs-number">0.5</span>);
    scaled_ranker-&gt;<span class="hljs-built_in">SetScale</span>(scale_days * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>);

    <span class="hljs-keyword">auto</span> fs = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;();
    fs-&gt;<span class="hljs-built_in">AddFunction</span>(scaled_ranker);
    milvus::SearchResponse response;
    status = client-&gt;<span class="hljs-built_in">Search</span>(milvus::<span class="hljs-built_in">SearchRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;dense&quot;</span>)
                                .<span class="hljs-built_in">AddEmbeddedText</span>(query)
                                .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">7</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;headline&quot;</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;content&quot;</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;publish_date&quot;</span>)
                                .<span class="hljs-built_in">WithRerank</span>(fs)
                                .<span class="hljs-built_in">WithConsistencyLevel</span>(milvus::ConsistencyLevel::STRONG),
                            response);
    <span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> scale_days <span class="hljs-keyword">of</span> [<span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span>]) {
  <span class="hljs-keyword">const</span> scaled_ranker = {
    <span class="hljs-attr">name</span>: <span class="hljs-string">`time_decay_gaussian_<span class="hljs-subst">${scale_days}</span>`</span>,
    <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;publish_date&quot;</span>],
    <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">RERANK</span>,
    <span class="hljs-attr">params</span>: {
      <span class="hljs-attr">reranker</span>: <span class="hljs-string">&quot;decay&quot;</span>, <span class="hljs-attr">function</span>: <span class="hljs-string">&quot;gauss&quot;</span>, <span class="hljs-attr">origin</span>: current_time,
      <span class="hljs-attr">offset</span>: <span class="hljs-number">7</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>, <span class="hljs-attr">decay</span>: <span class="hljs-number">0.5</span>, <span class="hljs-attr">scale</span>: scale_days * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>,
    },
  };
  <span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
    collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [query], <span class="hljs-attr">limit</span>: <span class="hljs-number">7</span>,
    <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">rerank</span>: scaled_ranker,
    <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
  });
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`scale = <span class="hljs-subst">${scale_days}</span> days, hits: <span class="hljs-subst">${res.results.length}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Create variations of the Gaussian decay function with different scale parameters</span>
Console.WriteLine(<span class="hljs-string">&quot;\n=== PARAMETER VARIATION EXPERIMENT: SCALE ===&quot;</span>);
<span class="hljs-keyword">foreach</span> (<span class="hljs-built_in">int</span> scaleDays <span class="hljs-keyword">in</span> <span class="hljs-keyword">new</span>[] { <span class="hljs-number">7</span>, <span class="hljs-number">14</span>, <span class="hljs-number">30</span> })
{
    <span class="hljs-keyword">var</span> scaledRanker = <span class="hljs-keyword">new</span> DecayRerank(<span class="hljs-string">$&quot;time_decay_gaussian_<span class="hljs-subst">{scaleDays}</span>&quot;</span>)
        .WithInputField(<span class="hljs-string">&quot;publish_date&quot;</span>)
        .WithFunction(<span class="hljs-string">&quot;gauss&quot;</span>)
        .WithOrigin(currentTime)
        .WithOffset(<span class="hljs-number">7L</span> * <span class="hljs-number">24</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>) <span class="hljs-comment">// Fixed offset of 7 days</span>
        .WithDecay(<span class="hljs-number">0.5f</span>)               <span class="hljs-comment">// Fixed decay of 0.5</span>
        .WithScale(scaleDays * <span class="hljs-number">24L</span> * <span class="hljs-number">60</span> * <span class="hljs-number">60</span>); <span class="hljs-comment">// Variable scale</span>
    <span class="hljs-comment">// Get results</span>
    SearchResp scaleResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
    {
        CollectionName = collectionName,
        VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
        Texts = <span class="hljs-keyword">new</span>[] { query },
        Limit = <span class="hljs-number">7</span>,
        Parameters = <span class="hljs-keyword">new</span> SearchParameters
        {
            OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
            FunctionScoreReranker = scaledRanker,
            ConsistencyLevel = ConsistencyLevel.Strong
        }
    });
    Console.WriteLine(<span class="hljs-string">$&quot;scale = <span class="hljs-subst">{scaleDays}</span> days, hits = <span class="hljs-subst">{scaleResults.SingleResults?.FirstOrDefault()?.Scores.Count ?? <span class="hljs-number">0</span>}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: run the Step 5 search curl with different &quot;scale&quot; values in the Rerank params.</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== PARAMETER VARIATION EXPERIMENT: SCALE ===

=== SEARCH WITH GAUSSIAN DECAY (SCALE = <span class="hljs-number">7</span> DAYS) ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.2699</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.0004</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== SEARCH WITH GAUSSIAN DECAY (SCALE = <span class="hljs-number">14</span> DAYS) ===
<span class="hljs-number">1.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.5322</span>

<span class="hljs-number">2.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">3.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">4.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.1180</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== SEARCH WITH GAUSSIAN DECAY (SCALE = <span class="hljs-number">30</span> DAYS) ===
<span class="hljs-number">1.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.6353</span>

<span class="hljs-number">2.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.5097</span>

<span class="hljs-number">3.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.4316</span>

<span class="hljs-number">4.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.3670</span>

<span class="hljs-number">5.</span> Tech Giants Compete <span class="hljs-keyword">in</span> New AI Race
   Published: <span class="hljs-number">2025</span>-03-<span class="hljs-number">16</span> (<span class="hljs-number">60</span> days ago)
   Score: <span class="hljs-number">0.0767</span>

<span class="hljs-number">6.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0021</span>

<span class="hljs-number">7.</span> AI Breakthrough Enables Medical Diagnosis Advancement
   Published: <span class="hljs-number">2025</span>-01-<span class="hljs-number">15</span> (<span class="hljs-number">120</span> days ago)
   Score: <span class="hljs-number">0.0000</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-12-Testing-with-different-queries" class="common-anchor-header">Step 12: Testing with different queries<button data-href="#Step-12-Testing-with-different-queries" class="anchor-icon" translate="no">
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
    </button></h2><p>Let’s see how decay ranking performs with different search queries:</p>
<div class="multipleCode">
    <a href="#python">Python</a>
    <a href="#java">Java</a>
    <a href="#go">Go</a>
    <a href="#rust">Rust</a>
    <a href="#cpp">C++</a>
    <a href="#javascript">NodeJS</a>
    <a href="#csharp">C#</a>
    <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Try different queries with Gaussian decay</span>
<span class="hljs-keyword">for</span> test_query <span class="hljs-keyword">in</span> [<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>]:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;\n=== TESTING QUERY: &#x27;<span class="hljs-subst">{test_query}</span>&#x27; WITH GAUSSIAN DECAY ===&quot;</span>)
    test_results = client.search(
        collection_name,
        data=[test_query],
        anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
        limit=<span class="hljs-number">4</span>,
        output_fields=[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>],
        ranker=gaussian_ranker,
        consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
    )
    print_search_results(test_results, <span class="hljs-string">f&quot;TOP 4 RESULTS FOR &#x27;<span class="hljs-subst">{test_query}</span>&#x27;&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">for</span> (String testQuery : Arrays.asList(<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>)) {
    <span class="hljs-type">SearchResp</span> <span class="hljs-variable">resp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
            .collectionName(collectionName)
            .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">EmbeddedText</span>(testQuery)))
            .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
            .limit(<span class="hljs-number">4</span>)
            .outputFields(Arrays.asList(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>))
            .functionScore(FunctionScore.builder().addFunction(gaussianRanker).build())
            .consistencyLevel(ConsistencyLevel.STRONG)
            .build());
    System.out.println(<span class="hljs-string">&quot;TOP 4 RESULTS FOR &#x27;&quot;</span> + testQuery + <span class="hljs-string">&quot;&#x27;&quot;</span>);
    <span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : resp.getSearchResults().get(<span class="hljs-number">0</span>)) {
        System.out.println(hit.getEntity().get(<span class="hljs-string">&quot;headline&quot;</span>) + <span class="hljs-string">&quot; (score=&quot;</span> + hit.getScore() + <span class="hljs-string">&quot;)&quot;</span>);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">for</span> _, testQuery := <span class="hljs-keyword">range</span> []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>} {
    results, err := client.Search(ctx, milvusclient.NewSearchOption(collectionName, <span class="hljs-number">4</span>, []entity.Vector{entity.Text(testQuery)}).
        WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
        WithOutputFields(<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>).
        WithFunctionReranker(gaussianRanker).
        WithConsistencyLevel(entity.ClStrong))
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { log.Fatal(err) }
    fmt.Printf(<span class="hljs-string">&quot;TOP 4 RESULTS FOR &#x27;%s&#x27;\n&quot;</span>, testQuery)
    <span class="hljs-keyword">for</span> _, rs := <span class="hljs-keyword">range</span> results {
        fmt.Printf(<span class="hljs-string">&quot;hits=%d\n&quot;</span>, rs.ResultCount)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">for</span> <span class="hljs-variable">test_query</span> <span class="hljs-keyword">in</span> [<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>] {
    <span class="hljs-keyword">let</span> <span class="hljs-variable">res</span> = client.<span class="hljs-title function_ invoke__">search</span>(SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(collection_name)
        .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
        .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">EmbeddedText</span>(<span class="hljs-built_in">vec!</span>[test_query.<span class="hljs-title function_ invoke__">to_string</span>()]))
        .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">4</span>)
        .<span class="hljs-title function_ invoke__">output_fields</span>(<span class="hljs-built_in">vec!</span>[<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>])
        .<span class="hljs-title function_ invoke__">rerank</span>(FunctionScore::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">add_function</span>(gaussian_ranker.<span class="hljs-title function_ invoke__">clone</span>()))
        .<span class="hljs-title function_ invoke__">consistency_level</span>(ConsistencyLevel::Strong)
        .<span class="hljs-title function_ invoke__">build</span>()?)
    .<span class="hljs-keyword">await</span>?;
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;TOP 4 RESULTS FOR &#x27;{}&#x27;: {:?}&quot;</span>, test_query, res.<span class="hljs-title function_ invoke__">results</span>());
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> std::string&amp; test_query : {<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>}) {
    <span class="hljs-keyword">auto</span> fs = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;();
    fs-&gt;<span class="hljs-built_in">AddFunction</span>(gaussian_ranker);
    milvus::SearchResponse response;
    status = client-&gt;<span class="hljs-built_in">Search</span>(milvus::<span class="hljs-built_in">SearchRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(collection_name)
                                .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;dense&quot;</span>)
                                .<span class="hljs-built_in">AddEmbeddedText</span>(test_query)
                                .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">4</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;headline&quot;</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;content&quot;</span>)
                                .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;publish_date&quot;</span>)
                                .<span class="hljs-built_in">WithRerank</span>(fs)
                                .<span class="hljs-built_in">WithConsistencyLevel</span>(milvus::ConsistencyLevel::STRONG),
                            response);
    <span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) { std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl; }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> test_query <span class="hljs-keyword">of</span> [<span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span>]) {
  <span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
    collection_name, <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data</span>: [test_query], <span class="hljs-attr">limit</span>: <span class="hljs-number">4</span>,
    <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span>], <span class="hljs-attr">rerank</span>: gaussian_ranker,
    <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&quot;Strong&quot;</span>,
  });
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`TOP 4 RESULTS FOR &#x27;<span class="hljs-subst">${test_query}</span>&#x27;:`</span>, res.<span class="hljs-property">results</span>.<span class="hljs-property">length</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Try different queries with Gaussian decay</span>
<span class="hljs-keyword">foreach</span> (<span class="hljs-built_in">string</span> testQuery <span class="hljs-keyword">in</span> <span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;machine learning&quot;</span>, <span class="hljs-string">&quot;neural networks&quot;</span>, <span class="hljs-string">&quot;ethics in AI&quot;</span> })
{
    Console.WriteLine(<span class="hljs-string">$&quot;\n=== TESTING QUERY: &#x27;<span class="hljs-subst">{testQuery}</span>&#x27; WITH GAUSSIAN DECAY ===&quot;</span>);
    SearchResp testResults = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
    {
        CollectionName = collectionName,
        VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
        Texts = <span class="hljs-keyword">new</span>[] { testQuery },
        Limit = <span class="hljs-number">4</span>,
        Parameters = <span class="hljs-keyword">new</span> SearchParameters
        {
            OutputFields = { <span class="hljs-string">&quot;headline&quot;</span>, <span class="hljs-string">&quot;content&quot;</span>, <span class="hljs-string">&quot;publish_date&quot;</span> },
            FunctionScoreReranker = gaussianRanker,
            ConsistencyLevel = ConsistencyLevel.Strong
        }
    });
    Console.WriteLine(<span class="hljs-string">$&quot;TOP 4 RESULTS FOR &#x27;<span class="hljs-subst">{testQuery}</span>&#x27;&quot;</span>);
    SingleResult? testSingle = testResults.SingleResults?.FirstOrDefault();
    <span class="hljs-keyword">if</span> (testSingle <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">null</span>)
    {
        <span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; testSingle.Scores.Count; i++)
        {
            Console.WriteLine(<span class="hljs-string">$&quot;  <span class="hljs-subst">{testSingle.GetRow(i)[<span class="hljs-string">&quot;headline&quot;</span>]}</span> (score=<span class="hljs-subst">{testSingle.Scores[i]:F4}</span>)&quot;</span>);
        }
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: run the Step 5 search curl with different &quot;data&quot; query texts.</span>
<button class="copy-code-btn"></button></code></pre>
<p>Expected output:</p>
<pre><code translate="no" class="language-python">=== TESTING QUERY: <span class="hljs-string">&#x27;machine learning&#x27;</span> WITH GAUSSIAN DECAY ===

=== TOP <span class="hljs-number">4</span> RESULTS FOR <span class="hljs-string">&#x27;machine learning&#x27;</span> ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.8208</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.7287</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.6633</span>

<span class="hljs-number">4.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== TESTING QUERY: <span class="hljs-string">&#x27;neural networks&#x27;</span> WITH GAUSSIAN DECAY ===

=== TOP <span class="hljs-number">4</span> RESULTS FOR <span class="hljs-string">&#x27;neural networks&#x27;</span> ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.8509</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.7574</span>

<span class="hljs-number">3.</span> Latest Deep Learning Models Show Remarkable Progress
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">30</span> (<span class="hljs-number">15</span> days ago)
   Score: <span class="hljs-number">0.6364</span>

<span class="hljs-number">4.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>

=== TESTING QUERY: <span class="hljs-string">&#x27;ethics in AI&#x27;</span> WITH GAUSSIAN DECAY ===

=== TOP <span class="hljs-number">4</span> RESULTS FOR <span class="hljs-string">&#x27;ethics in AI&#x27;</span> ===
<span class="hljs-number">1.</span> New AI Research Results Released This Week
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">10</span> (<span class="hljs-number">5</span> days ago)
   Score: <span class="hljs-number">0.7977</span>

<span class="hljs-number">2.</span> AI Development Updates Released Yesterday
   Published: <span class="hljs-number">2025</span>-05-<span class="hljs-number">14</span> (<span class="hljs-number">1</span> days ago)
   Score: <span class="hljs-number">0.7322</span>

<span class="hljs-number">3.</span> AI Ethics Guidelines Released by International Body
   Published: <span class="hljs-number">2025</span>-04-<span class="hljs-number">15</span> (<span class="hljs-number">30</span> days ago)
   Score: <span class="hljs-number">0.0814</span>

<span class="hljs-number">4.</span> AI Research Advancements Published <span class="hljs-keyword">in</span> January
   Published: <span class="hljs-number">2025</span>-02-<span class="hljs-number">14</span> (<span class="hljs-number">90</span> days ago)
   Score: <span class="hljs-number">0.0000</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Conclusion" class="common-anchor-header">Conclusion<button data-href="#Conclusion" class="anchor-icon" translate="no">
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
    </button></h2><p>Time-based ranking using decay functions in Milvus provides a powerful way to balance semantic relevance with recency. By configuring the appropriate decay function and parameters, you can create search experiences that highlight fresh content while still respecting semantic relevance.</p>
<p>This approach is particularly valuable for:</p>
<ul>
<li><p>News and media platforms</p></li>
<li><p>E-commerce product listings</p></li>
<li><p>Social media content feeds</p></li>
<li><p>Knowledge bases and documentation systems</p></li>
<li><p>Research paper repositories</p></li>
</ul>
<p>By understanding the math behind decay functions and experimenting with different parameters, you can fine-tune your search system to provide the optimal balance between relevance and freshness for your specific use case.</p>
