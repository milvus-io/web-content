---
id: voyage-ai-ranker.md
title: Voyage AI RankerCompatible with Milvus 2.6.x
summary: >-
  O Voyage AI Ranker recorre aos algoritmos de reclassificação especializados da
  Voyage AI para melhorar a relevância das pesquisas através da reclassificação
  semântica. Oferece capacidades de reclassificação de alto desempenho,
  otimizadas para a geração aumentada por recuperação (RAG) e para aplicações de
  pesquisa.
beta: Milvus 2.6.x
---
<h1 id="Voyage-AI-Ranker" class="common-anchor-header">Voyage AI Ranker<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.x</span><button data-href="#Voyage-AI-Ranker" class="anchor-icon" translate="no">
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
    </button></h1><p>O Voyage AI Ranker utiliza os algoritmos de reclassificação especializados <a href="https://www.voyageai.com/">da Voyage AI</a> para melhorar a relevância da pesquisa através da reclassificação semântica. Oferece capacidades de reclassificação de alto desempenho, otimizadas para a geração aumentada por recuperação (RAG) e aplicações de pesquisa.</p>
<p>O Voyage AI Ranker é particularmente valioso para aplicações que requerem:</p>
<ul>
<li><p>Compreensão semântica avançada com modelos especificamente treinados para tarefas de reclassificação</p></li>
<li><p>Processamento de alto desempenho com inferência otimizada para cargas de trabalho de produção</p></li>
<li><p>Controlos flexíveis de truncamento para lidar com documentos de comprimentos variados</p></li>
<li><p>Desempenho ajustado com precisão em diferentes variantes de modelo (rerank-2, rerank-lite, etc.)</p></li>
</ul>
<h2 id="Prerequisites" class="common-anchor-header">Pré-requisitos<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de implementar o Voyage AI Ranker no Milvus, certifique-se de que dispõe de:</p>
<ul>
<li><p>Uma coleção do Milvus com um campo « <code translate="no">VARCHAR</code> » que contenha o texto a ser reclassificado</p></li>
<li><p>Uma chave de API válida do Voyage AI com acesso aos rerankers. Registe-se na <a href="https://www.voyageai.com/">plataforma do Voyage AI</a> para obter as suas credenciais de API. Pode:</p>
<ul>
<li><p>Definir a variável de ambiente <code translate="no">VOYAGE_API_KEY</code>, ou</p></li>
<li><p>Especificar a chave da API diretamente na configuração do reclassificador</p></li>
</ul></li>
</ul>
<h2 id="Use-Voyage-AI-Ranker" class="common-anchor-header">Utilizar o Voyage AI Ranker<button data-href="#Use-Voyage-AI-Ranker" class="anchor-icon" translate="no">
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
    </button></h2><p>Esta secção mostra como aplicar o Voyage AI Ranker durante a pesquisa para reclassificar os resultados obtidos.</p>
<p>A função de reclassificação é definida e aplicada no momento da pesquisa, permitindo-lhe ativar, desativar ou alterar o comportamento de reclassificação consoante cada consulta.</p>
<h3 id="Preparations" class="common-anchor-header">Preparações<button data-href="#Preparations" class="anchor-icon" translate="no">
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
    </button></h3><p>A configuração seguinte prepara uma coleção e dados de amostra para a pesquisa e a reclassificação.</p>
<p><details></p>
<p><summary><strong>Prepare uma coleção com dados de amostra</strong></summary></p>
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
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType, Function, FunctionType

client = MilvusClient(
    uri=<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>,
    token=<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>,
)

collection_name = <span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>

<span class="hljs-comment"># Define collection schema</span>
schema = client.create_schema()
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>, auto_id=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;document&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)
schema.add_field(<span class="hljs-string">&quot;dense&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">4</span>)

<span class="hljs-comment"># Configure index</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;dense&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>
)

<span class="hljs-comment"># Create collection</span>
client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params
)

<span class="hljs-comment"># Insert sample data</span>
data = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">1</span>,
        <span class="hljs-string">&quot;document&quot;</span>: <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>,
        <span class="hljs-string">&quot;dense&quot;</span>: [<span class="hljs-number">0.10</span>, <span class="hljs-number">0.20</span>, <span class="hljs-number">0.30</span>, <span class="hljs-number">0.40</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">2</span>,
        <span class="hljs-string">&quot;document&quot;</span>: <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>,
        <span class="hljs-string">&quot;dense&quot;</span>: [<span class="hljs-number">0.11</span>, <span class="hljs-number">0.19</span>, <span class="hljs-number">0.28</span>, <span class="hljs-number">0.39</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">3</span>,
        <span class="hljs-string">&quot;document&quot;</span>: <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>,
        <span class="hljs-string">&quot;dense&quot;</span>: [<span class="hljs-number">0.90</span>, <span class="hljs-number">0.10</span>, <span class="hljs-number">0.05</span>, <span class="hljs-number">0.02</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">4</span>,
        <span class="hljs-string">&quot;document&quot;</span>: <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>,
        <span class="hljs-string">&quot;dense&quot;</span>: [<span class="hljs-number">0.01</span>, <span class="hljs-number">0.02</span>, <span class="hljs-number">0.03</span>, <span class="hljs-number">0.04</span>],
    },
]

client.insert(collection_name, data)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.common.clientenum.FunctionType;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.InsertReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.SearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.data.FloatVec;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.response.SearchResp;
<span class="hljs-keyword">import</span> com.google.gson.Gson;
<span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> java.util.ArrayList;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> java.util.HashMap;
<span class="hljs-keyword">import</span> java.util.List;
<span class="hljs-keyword">import</span> java.util.Map;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>)
        .token(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);

<span class="hljs-type">String</span> <span class="hljs-variable">collectionName</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>;

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder().build();
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;id&quot;</span>).dataType(DataType.Int64).isPrimaryKey(<span class="hljs-literal">true</span>).autoID(<span class="hljs-literal">false</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;document&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
schema.addField(AddFieldReq.builder().fieldName(<span class="hljs-string">&quot;dense&quot;</span>).dataType(DataType.FloatVector).dimension(<span class="hljs-number">4</span>).build());

List&lt;IndexParam&gt; indexes = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
indexes.add(IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;dense&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build());

client.createCollection(CreateCollectionReq.builder()
        .collectionName(collectionName)
        .collectionSchema(schema)
        .indexParams(indexes)
        .build());

<span class="hljs-type">Gson</span> <span class="hljs-variable">gson</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>();
List&lt;JsonObject&gt; data = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
<span class="hljs-type">int</span>[] ids = {<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>};
String[] documents = {
    <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>,
    <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>,
    <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>,
    <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>
};
<span class="hljs-type">float</span>[][] vectors = {
    {<span class="hljs-number">0.10f</span>, <span class="hljs-number">0.20f</span>, <span class="hljs-number">0.30f</span>, <span class="hljs-number">0.40f</span>},
    {<span class="hljs-number">0.11f</span>, <span class="hljs-number">0.19f</span>, <span class="hljs-number">0.28f</span>, <span class="hljs-number">0.39f</span>},
    {<span class="hljs-number">0.90f</span>, <span class="hljs-number">0.10f</span>, <span class="hljs-number">0.05f</span>, <span class="hljs-number">0.02f</span>},
    {<span class="hljs-number">0.01f</span>, <span class="hljs-number">0.02f</span>, <span class="hljs-number">0.03f</span>, <span class="hljs-number">0.04f</span>}
};
<span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> <span class="hljs-variable">i</span> <span class="hljs-operator">=</span> <span class="hljs-number">0</span>; i &lt; ids.length; i++) {
    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">row</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
    row.addProperty(<span class="hljs-string">&quot;id&quot;</span>, ids[i]);
    row.addProperty(<span class="hljs-string">&quot;document&quot;</span>, documents[i]);
    List&lt;Float&gt; dense = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
    <span class="hljs-keyword">for</span> (<span class="hljs-type">float</span> v : vectors[i]) {
        dense.add(v);
    }
    row.add(<span class="hljs-string">&quot;dense&quot;</span>, gson.toJsonTree(dense));
    data.add(row);
}

client.insert(InsertReq.builder().collectionName(collectionName).data(data).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-comment">// handle err</span>
}
<span class="hljs-keyword">defer</span> client.Close(ctx)

schema := &amp;entity.Schema{}
schema.WithField(entity.NewField().WithName(<span class="hljs-string">&quot;id&quot;</span>).WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(<span class="hljs-literal">true</span>).WithIsAutoID(<span class="hljs-literal">false</span>))
schema.WithField(entity.NewField().WithName(<span class="hljs-string">&quot;document&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>))
schema.WithField(entity.NewField().WithName(<span class="hljs-string">&quot;dense&quot;</span>).WithDataType(entity.FieldTypeFloatVector).WithDim(<span class="hljs-number">4</span>))

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>, schema).WithIndexOptions(
    milvusclient.NewCreateIndexOption(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>, <span class="hljs-string">&quot;dense&quot;</span>, index.NewAutoIndex(entity.COSINE)),
))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-comment">// handle err</span>
}

_, err = client.Insert(ctx, milvusclient.NewColumnBasedInsertOption(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>).
    WithInt64Column(<span class="hljs-string">&quot;id&quot;</span>, []<span class="hljs-type">int64</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>}).
    WithVarcharColumn(<span class="hljs-string">&quot;document&quot;</span>, []<span class="hljs-type">string</span>{
        <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>,
        <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>,
        <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>,
        <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>,
    }).
    WithFloatVectorColumn(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-number">4</span>, [][]<span class="hljs-type">float32</span>{
        {<span class="hljs-number">0.10</span>, <span class="hljs-number">0.20</span>, <span class="hljs-number">0.30</span>, <span class="hljs-number">0.40</span>},
        {<span class="hljs-number">0.11</span>, <span class="hljs-number">0.19</span>, <span class="hljs-number">0.28</span>, <span class="hljs-number">0.39</span>},
        {<span class="hljs-number">0.90</span>, <span class="hljs-number">0.10</span>, <span class="hljs-number">0.05</span>, <span class="hljs-number">0.02</span>},
        {<span class="hljs-number">0.01</span>, <span class="hljs-number">0.02</span>, <span class="hljs-number">0.03</span>, <span class="hljs-number">0.04</span>},
    }))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-comment">// handle err</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>)
    .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = CollectionSchema::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;id&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64).<span class="hljs-title function_ invoke__">primary_key</span>(<span class="hljs-literal">true</span>).<span class="hljs-title function_ invoke__">auto_id</span>(<span class="hljs-literal">false</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;document&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;dense&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::FloatVector).<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">4</span>));

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">index_params</span>(<span class="hljs-built_in">vec!</span>[IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;dense&quot;</span>)
                .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex)
                .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::Cosine)])
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

client
    .<span class="hljs-title function_ invoke__">insert</span>(
        InsertRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">columns</span>(<span class="hljs-built_in">vec!</span>[
                FieldData::<span class="hljs-title function_ invoke__">int64</span>(<span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-built_in">vec!</span>[<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>]),
                FieldData::<span class="hljs-title function_ invoke__">varchar</span>(<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-built_in">vec!</span>[
                    <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(),
                    <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(),
                    <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(),
                    <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(),
                ]),
                FieldData::<span class="hljs-title function_ invoke__">float_vector</span>(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-built_in">vec!</span>[
                    <span class="hljs-built_in">vec!</span>[<span class="hljs-number">0.10</span>, <span class="hljs-number">0.20</span>, <span class="hljs-number">0.30</span>, <span class="hljs-number">0.40</span>],
                    <span class="hljs-built_in">vec!</span>[<span class="hljs-number">0.11</span>, <span class="hljs-number">0.19</span>, <span class="hljs-number">0.28</span>, <span class="hljs-number">0.39</span>],
                    <span class="hljs-built_in">vec!</span>[<span class="hljs-number">0.90</span>, <span class="hljs-number">0.10</span>, <span class="hljs-number">0.05</span>, <span class="hljs-number">0.02</span>],
                    <span class="hljs-built_in">vec!</span>[<span class="hljs-number">0.01</span>, <span class="hljs-number">0.02</span>, <span class="hljs-number">0.03</span>, <span class="hljs-number">0.04</span>],
                ]),
            ])
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;memory&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;string&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;vector&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>).<span class="hljs-built_in">WithToken</span>(<span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-function">milvus::CollectionSchema <span class="hljs-title">schema</span><span class="hljs-params">(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)</span></span>;
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;id&quot;</span>, milvus::DataType::INT64).<span class="hljs-built_in">WithPrimaryKey</span>(<span class="hljs-literal">true</span>).<span class="hljs-built_in">WithAutoID</span>(<span class="hljs-literal">false</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;document&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;dense&quot;</span>, milvus::DataType::FLOAT_VECTOR).<span class="hljs-built_in">WithDimension</span>(<span class="hljs-number">4</span>));

milvus::CreateCollectionRequest create_request;
create_request.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>);
create_request.<span class="hljs-built_in">WithCollectionSchema</span>(std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;(schema));
std::vector&lt;milvus::IndexDesc&gt; indexes;
indexes.<span class="hljs-built_in">emplace_back</span>(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-string">&quot;dense_idx&quot;</span>, milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE);
create_request.<span class="hljs-built_in">WithIndexes</span>(std::<span class="hljs-built_in">move</span>(indexes));

status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(create_request);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

milvus::InsertRequest insert_request;
insert_request.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)
    .<span class="hljs-built_in">AddRowData</span>({{<span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-number">1</span>}, {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>}, {<span class="hljs-string">&quot;dense&quot;</span>, std::vector&lt;<span class="hljs-type">float</span>&gt;{<span class="hljs-number">0.10f</span>, <span class="hljs-number">0.20f</span>, <span class="hljs-number">0.30f</span>, <span class="hljs-number">0.40f</span>}}})
    .<span class="hljs-built_in">AddRowData</span>({{<span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-number">2</span>}, {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>}, {<span class="hljs-string">&quot;dense&quot;</span>, std::vector&lt;<span class="hljs-type">float</span>&gt;{<span class="hljs-number">0.11f</span>, <span class="hljs-number">0.19f</span>, <span class="hljs-number">0.28f</span>, <span class="hljs-number">0.39f</span>}}})
    .<span class="hljs-built_in">AddRowData</span>({{<span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-number">3</span>}, {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>}, {<span class="hljs-string">&quot;dense&quot;</span>, std::vector&lt;<span class="hljs-type">float</span>&gt;{<span class="hljs-number">0.90f</span>, <span class="hljs-number">0.10f</span>, <span class="hljs-number">0.05f</span>, <span class="hljs-number">0.02f</span>}}})
    .<span class="hljs-built_in">AddRowData</span>({{<span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-number">4</span>}, {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>}, {<span class="hljs-string">&quot;dense&quot;</span>, std::vector&lt;<span class="hljs-type">float</span>&gt;{<span class="hljs-number">0.01f</span>, <span class="hljs-number">0.02f</span>, <span class="hljs-number">0.03f</span>, <span class="hljs-number">0.04f</span>}}});
milvus::InsertResponse insert_response;
status = client-&gt;<span class="hljs-built_in">Insert</span>(insert_request, insert_response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span>, <span class="hljs-title class_">FunctionType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({
  <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>,
  <span class="hljs-attr">token</span>: <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>,
});

<span class="hljs-keyword">const</span> collection_name = <span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>;

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
  collection_name,
  <span class="hljs-attr">fields</span>: [
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;id&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span>, <span class="hljs-attr">is_primary_key</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">autoID</span>: <span class="hljs-literal">false</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">FloatVector</span>, <span class="hljs-attr">dim</span>: <span class="hljs-number">4</span> },
  ],
});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createIndex</span>({
  collection_name,
  <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;dense&quot;</span>,
  <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
});

<span class="hljs-keyword">const</span> data = [
  { <span class="hljs-attr">id</span>: <span class="hljs-number">1</span>, <span class="hljs-attr">document</span>: <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>, <span class="hljs-attr">dense</span>: [<span class="hljs-number">0.10</span>, <span class="hljs-number">0.20</span>, <span class="hljs-number">0.30</span>, <span class="hljs-number">0.40</span>] },
  { <span class="hljs-attr">id</span>: <span class="hljs-number">2</span>, <span class="hljs-attr">document</span>: <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>, <span class="hljs-attr">dense</span>: [<span class="hljs-number">0.11</span>, <span class="hljs-number">0.19</span>, <span class="hljs-number">0.28</span>, <span class="hljs-number">0.39</span>] },
  { <span class="hljs-attr">id</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">document</span>: <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>, <span class="hljs-attr">dense</span>: [<span class="hljs-number">0.90</span>, <span class="hljs-number">0.10</span>, <span class="hljs-number">0.05</span>, <span class="hljs-number">0.02</span>] },
  { <span class="hljs-attr">id</span>: <span class="hljs-number">4</span>, <span class="hljs-attr">document</span>: <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>, <span class="hljs-attr">dense</span>: [<span class="hljs-number">0.01</span>, <span class="hljs-number">0.02</span>, <span class="hljs-number">0.03</span>, <span class="hljs-number">0.04</span>] },
];
<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">insert</span>({ collection_name, data });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Collection;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dml;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Index;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Responses.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;
<span class="hljs-keyword">using</span> System;
<span class="hljs-keyword">using</span> System.Collections.Generic;

<span class="hljs-keyword">var</span> config = <span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_URI&quot;</span>,
    ApiKey = <span class="hljs-string">&quot;YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span>
};
<span class="hljs-keyword">using</span> <span class="hljs-keyword">var</span> client = <span class="hljs-keyword">new</span> MilvusClientV2(config);
<span class="hljs-keyword">await</span> client.ConnectAsync();

<span class="hljs-built_in">string</span> collectionName = <span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>;

<span class="hljs-comment">// Define collection schema</span>
<span class="hljs-keyword">var</span> schema = <span class="hljs-keyword">new</span> CollectionSchema { Name = collectionName };
schema.Fields.Add(<span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;id&quot;</span>, DataType.Int64, isPrimaryKey: <span class="hljs-literal">true</span>));
schema.Fields.Add(<span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;document&quot;</span>, DataType.VarChar) { MaxLength = <span class="hljs-number">1000</span> });
schema.Fields.Add(FieldSchema.CreateFloatVector(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-number">4</span>));

<span class="hljs-comment">// Configure index and create collection</span>
<span class="hljs-keyword">await</span> client.CreateCollectionAsync(<span class="hljs-keyword">new</span> CreateCollectionReq
{
    CollectionName = collectionName,
    Schema = schema,
    Indexes = [<span class="hljs-keyword">new</span> IndexParam(<span class="hljs-string">&quot;dense&quot;</span>, <span class="hljs-literal">null</span>, IndexType.AutoIndex, MetricType.Cosine)]
});

<span class="hljs-comment">// Insert sample data</span>
<span class="hljs-keyword">var</span> data = <span class="hljs-keyword">new</span> List&lt;IDictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt;&gt;
{
    <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; { [<span class="hljs-string">&quot;id&quot;</span>] = <span class="hljs-number">1L</span>, [<span class="hljs-string">&quot;document&quot;</span>] = <span class="hljs-string">&quot;Recent renewable energy developments include improved solar efficiency.&quot;</span>, [<span class="hljs-string">&quot;dense&quot;</span>] = <span class="hljs-keyword">new</span>[] { <span class="hljs-number">0.10f</span>, <span class="hljs-number">0.20f</span>, <span class="hljs-number">0.30f</span>, <span class="hljs-number">0.40f</span> } },
    <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; { [<span class="hljs-string">&quot;id&quot;</span>] = <span class="hljs-number">2L</span>, [<span class="hljs-string">&quot;document&quot;</span>] = <span class="hljs-string">&quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;</span>, [<span class="hljs-string">&quot;dense&quot;</span>] = <span class="hljs-keyword">new</span>[] { <span class="hljs-number">0.11f</span>, <span class="hljs-number">0.19f</span>, <span class="hljs-number">0.28f</span>, <span class="hljs-number">0.39f</span> } },
    <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; { [<span class="hljs-string">&quot;id&quot;</span>] = <span class="hljs-number">3L</span>, [<span class="hljs-string">&quot;document&quot;</span>] = <span class="hljs-string">&quot;New battery technology helps stabilize wind and solar power generation.&quot;</span>, [<span class="hljs-string">&quot;dense&quot;</span>] = <span class="hljs-keyword">new</span>[] { <span class="hljs-number">0.90f</span>, <span class="hljs-number">0.10f</span>, <span class="hljs-number">0.05f</span>, <span class="hljs-number">0.02f</span> } },
    <span class="hljs-keyword">new</span> Dictionary&lt;<span class="hljs-built_in">string</span>, <span class="hljs-built_in">object</span>?&gt; { [<span class="hljs-string">&quot;id&quot;</span>] = <span class="hljs-number">4L</span>, [<span class="hljs-string">&quot;document&quot;</span>] = <span class="hljs-string">&quot;Vector databases support similarity search for machine learning applications.&quot;</span>, [<span class="hljs-string">&quot;dense&quot;</span>] = <span class="hljs-keyword">new</span>[] { <span class="hljs-number">0.01f</span>, <span class="hljs-number">0.02f</span>, <span class="hljs-number">0.03f</span>, <span class="hljs-number">0.04f</span> } },
};
<span class="hljs-keyword">await</span> client.InsertAsync(<span class="hljs-keyword">new</span> InsertReq { CollectionName = collectionName, RowsData = data });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
  --url <span class="hljs-string">&quot;https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/collections/create&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  --data <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;voyage_rerank_demo&quot;,
    &quot;schema&quot;: {
      &quot;fields&quot;: [
        {&quot;fieldName&quot;: &quot;id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
        {&quot;fieldName&quot;: &quot;document&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: 1000}},
        {&quot;fieldName&quot;: &quot;dense&quot;, &quot;dataType&quot;: &quot;FloatVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: 4}}
      ]
    },
    &quot;indexParams&quot;: [
      {&quot;fieldName&quot;: &quot;dense&quot;, &quot;indexType&quot;: &quot;AUTOINDEX&quot;, &quot;metricType&quot;: &quot;COSINE&quot;}
    ]
  }&#x27;</span>

curl --request POST \
  --url <span class="hljs-string">&quot;https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/entities/insert&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  --data <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;voyage_rerank_demo&quot;,
    &quot;data&quot;: [
      {&quot;id&quot;: 1, &quot;document&quot;: &quot;Recent renewable energy developments include improved solar efficiency.&quot;, &quot;dense&quot;: [0.10, 0.20, 0.30, 0.40]},
      {&quot;id&quot;: 2, &quot;document&quot;: &quot;Climate policy and carbon markets have evolved rapidly in recent years.&quot;, &quot;dense&quot;: [0.11, 0.19, 0.28, 0.39]},
      {&quot;id&quot;: 3, &quot;document&quot;: &quot;New battery technology helps stabilize wind and solar power generation.&quot;, &quot;dense&quot;: [0.90, 0.10, 0.05, 0.02]},
      {&quot;id&quot;: 4, &quot;document&quot;: &quot;Vector databases support similarity search for machine learning applications.&quot;, &quot;dense&quot;: [0.01, 0.02, 0.03, 0.04]}
    ]
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p></details></p>
<h3 id="Define-the-rerank-function" class="common-anchor-header">Definir a função de reclassificação<button data-href="#Define-the-rerank-function" class="anchor-icon" translate="no">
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
    </button></h3><div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">voyage_ranker = Function(
    name=<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;document&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;model&quot;</span>,
        <span class="hljs-string">&quot;provider&quot;</span>: <span class="hljs-string">&quot;voyageai&quot;</span>,
        <span class="hljs-string">&quot;model_name&quot;</span>: <span class="hljs-string">&quot;rerank-2.5&quot;</span>,
        <span class="hljs-string">&quot;queries&quot;</span>: [<span class="hljs-string">&quot;renewable energy developments&quot;</span>],
        <span class="hljs-string">&quot;truncation&quot;</span>: <span class="hljs-literal">True</span>,
        <span class="hljs-string">&quot;credential&quot;</span>: <span class="hljs-string">&quot;voyage_apikey&quot;</span>,
    }
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">Map&lt;String, String&gt; params = <span class="hljs-keyword">new</span> <span class="hljs-title class_">HashMap</span>&lt;&gt;();
params.put(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;model&quot;</span>);
params.put(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;voyageai&quot;</span>);
params.put(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;rerank-2.5&quot;</span>);
params.put(<span class="hljs-string">&quot;queries&quot;</span>, <span class="hljs-string">&quot;[\&quot;renewable energy developments\&quot;]&quot;</span>);
params.put(<span class="hljs-string">&quot;truncation&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>);
params.put(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;voyage_apikey&quot;</span>);

CreateCollectionReq.<span class="hljs-type">Function</span> <span class="hljs-variable">voyage_ranker</span> <span class="hljs-operator">=</span> CreateCollectionReq.Function.builder()
        .name(<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>)
        .functionType(FunctionType.RERANK)
        .inputFieldNames(Arrays.asList(<span class="hljs-string">&quot;document&quot;</span>))
        .params(params)
        .build();
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">voyage_ranker := entity.NewFunction().
    WithName(<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>).
    WithType(entity.FunctionTypeRerank).
    WithInputFields(<span class="hljs-string">&quot;document&quot;</span>).
    WithParam(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;model&quot;</span>).
    WithParam(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;voyageai&quot;</span>).
    WithParam(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;rerank-2.5&quot;</span>).
    WithParam(<span class="hljs-string">&quot;queries&quot;</span>, []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;renewable energy developments&quot;</span>}).
    WithParam(<span class="hljs-string">&quot;truncation&quot;</span>, <span class="hljs-literal">true</span>)
voyage_ranker.WithParam(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;voyage_apikey&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">voyage_ranker</span> = Function::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>)
    .<span class="hljs-title function_ invoke__">function_type</span>(FunctionType::Rerank)
    .<span class="hljs-title function_ invoke__">input_fields</span>([<span class="hljs-string">&quot;document&quot;</span>])
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;model&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;voyageai&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;rerank-2.5&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;queries&quot;</span>, <span class="hljs-string">&quot;[\&quot;renewable energy developments\&quot;]&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;truncation&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>)
    .<span class="hljs-title function_ invoke__">param</span>(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;voyage_apikey&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">milvus::FunctionPtr voyage_ranker = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::Function&gt;(
    <span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>, milvus::FunctionType::RERANK);
voyage_ranker-&gt;<span class="hljs-built_in">AddInputFieldName</span>(<span class="hljs-string">&quot;document&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;reranker&quot;</span>, <span class="hljs-string">&quot;model&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;provider&quot;</span>, <span class="hljs-string">&quot;voyageai&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;model_name&quot;</span>, <span class="hljs-string">&quot;rerank-2.5&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;queries&quot;</span>, <span class="hljs-string">&quot;[\&quot;renewable energy developments\&quot;]&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;truncation&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>);
voyage_ranker-&gt;<span class="hljs-built_in">AddParam</span>(<span class="hljs-string">&quot;credential&quot;</span>, <span class="hljs-string">&quot;voyage_apikey&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> voyage_ranker = {
  <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-title class_">FunctionType</span>.<span class="hljs-property">RERANK</span>,
  <span class="hljs-attr">input_field_names</span>: [<span class="hljs-string">&quot;document&quot;</span>],
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">reranker</span>: <span class="hljs-string">&quot;model&quot;</span>,
    <span class="hljs-attr">provider</span>: <span class="hljs-string">&quot;voyageai&quot;</span>,
    <span class="hljs-attr">model_name</span>: <span class="hljs-string">&quot;rerank-2.5&quot;</span>,
    <span class="hljs-attr">queries</span>: [<span class="hljs-string">&quot;renewable energy developments&quot;</span>],
    <span class="hljs-attr">truncation</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">credential</span>: <span class="hljs-string">&quot;voyage_apikey&quot;</span>,
  },
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">var</span> voyageRanker = <span class="hljs-keyword">new</span> ModelRerank(<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>)
    .WithProvider(<span class="hljs-string">&quot;voyageai&quot;</span>)
    .WithQueries(<span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;renewable energy developments&quot;</span> });
voyageRanker.InputFieldNames.Add(<span class="hljs-string">&quot;document&quot;</span>);
voyageRanker.Params[<span class="hljs-string">&quot;model_name&quot;</span>] = <span class="hljs-string">&quot;rerank-2.5&quot;</span>;
voyageRanker.Params[<span class="hljs-string">&quot;credential&quot;</span>] = <span class="hljs-string">&quot;voyage_apikey&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API defines the rerank function inline in the search</span>
<span class="hljs-comment"># request via the &quot;functionScore&quot; field; there is no separate &quot;define</span>
<span class="hljs-comment"># function&quot; step for the RESTful API.</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Voyage-AI-ranker-specific-parameters" class="common-anchor-header">Parâmetros específicos do sistema de classificação do Voyage AI<button data-href="#Voyage-AI-ranker-specific-parameters" class="anchor-icon" translate="no">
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
    </button></h3><p>Os seguintes parâmetros são específicos do classificador do Voyage AI:</p>
<table>
   <tr>
     <th><p><strong>Parâmetro</strong></p></th>
     <th><p><strong>Obrigatório?</strong></p></th>
     <th><p><strong>Descrição</strong></p></th>
     <th><p><strong>Valor / Exemplo</strong></p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reranker</code></p></td>
     <td><p>Sim</p></td>
     <td><p>Deve ser definido como « <code translate="no">"model"</code> » para ativar a reclassificação do modelo.</p></td>
     <td><p><code translate="no">"model"</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">provider</code></p></td>
     <td><p>Sim</p></td>
     <td><p>O fornecedor de serviços de modelo a utilizar para a reclassificação.</p></td>
     <td><p><code translate="no">"voyageai"</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">model_name</code></p></td>
     <td><p>Sim</p></td>
     <td><p>O reclassificador da Voyage AI a utilizar entre os modelos suportados na plataforma Voyage AI.</p><p>Para obter uma lista dos reclassificadores disponíveis, consulte<a href="https://docs.voyageai.com/docs/reranker"> a documentação</a> <a href="https://docs.voyageai.com/docs/reranker">da Voyage AI</a>.</p></td>
     <td><p><code translate="no">"rerank-2.5"</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">queries</code></p></td>
     <td><p>Sim</p></td>
     <td><p>Lista de cadeias de consulta utilizadas pelo modelo de reclassificação para calcular as pontuações de relevância. O número de cadeias de consulta deve corresponder exatamente ao número de consultas na sua operação de pesquisa (mesmo quando se utilizam vetores de consulta em vez de texto); caso contrário, será reportado um erro.</p></td>
     <td><p><em>["consulta de pesquisa"]</em></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">max_client_batch_size</code></p></td>
     <td><p>Não</p></td>
     <td><p>Uma vez que os serviços do modelo podem não processar todos os dados de uma só vez, isto define o tamanho do lote para aceder ao serviço do modelo em várias solicitações.</p></td>
     <td><p><code translate="no">128</code> (padrão)</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">truncation</code></p></td>
     <td><p>Não</p></td>
     <td><p>Se se deve truncar a entrada para cumprir o «limite de comprimento do contexto» na consulta e nos documentos.</p><ul><li><p>Se <code translate="no">True</code>, a consulta e os documentos serão truncados para caberem dentro do limite de comprimento do contexto, antes de serem processados pelo modelo de reclassificação.</p></li><li><p>Se <code translate="no">False</code>, será gerado um erro quando a consulta exceder 8 000 tokens para <code translate="no">rerank-2.5</code> e <code translate="no">rerank-2.5-lite</code>; 4 000 tokens para <code translate="no">rerank-2</code>; 2 000 tokens para <code translate="no">rerank-2-lite</code> e <code translate="no">rerank-1</code>; e 1 000 tokens para <code translate="no">rerank-lite-1</code>, ou se a soma do número de tokens na consulta e do número de tokens em qualquer documento individual exceder 16 000 para <code translate="no">rerank-2</code>; 8 000 para <code translate="no">rerank-2-lite</code> e <code translate="no">rerank-1</code>; e 4 000 para <code translate="no">rerank-lite-1</code>.</p></li></ul></td>
     <td><p><code translate="no">True</code> (padrão) ou <code translate="no">False</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">credential</code></p></td>
     <td><p>Nenhuma</p></td>
     <td><p>Credencial de autenticação para aceder aos serviços da API do Voyage AI. Se não for especificada, o sistema procurará a variável de ambiente <code translate="no">VOYAGE_API_KEY</code>.</p></td>
     <td><p><em>"your-voyage-api-key"</em></p></td>
   </tr>
</table>
<div class="alert note">
<p>Para parâmetros gerais partilhados por todos os classificadores de modelos (por exemplo, <code translate="no">provider</code>, <code translate="no">queries</code>), consulte <a href="/docs/pt/model-ranker-overview.md#Create-a-model-ranker">Criar um classificador de modelos</a>.</p>
</div>
<h3 id="Search-with-the-rerank-function" class="common-anchor-header">Pesquisar com a função `rerank`<button data-href="#Search-with-the-rerank-function" class="anchor-icon" translate="no">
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
    </button></h3><div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">query_vector = [<span class="hljs-number">0.12</span>, <span class="hljs-number">0.21</span>, <span class="hljs-number">0.29</span>, <span class="hljs-number">0.41</span>]

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;dense&quot;</span>,
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;document&quot;</span>],
<span class="highlighted-wrapper-line">    ranker=voyage_ranker,</span>
)

<span class="hljs-built_in">print</span>(results)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">List&lt;Float&gt; queryVector = Arrays.asList(<span class="hljs-number">0.12f</span>, <span class="hljs-number">0.21f</span>, <span class="hljs-number">0.29f</span>, <span class="hljs-number">0.41f</span>);

<span class="hljs-type">SearchReq</span> <span class="hljs-variable">searchReq</span> <span class="hljs-operator">=</span> SearchReq.builder()
        .collectionName(collectionName)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">FloatVec</span>(queryVector)))
        .annsField(<span class="hljs-string">&quot;dense&quot;</span>)
        .topK(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;document&quot;</span>))
        .ranker(voyage_ranker)
        .build();

<span class="hljs-type">SearchResp</span> <span class="hljs-variable">results</span> <span class="hljs-operator">=</span> client.search(searchReq);
System.out.println(results.getSearchResults());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">query_vector := entity.FloatVector{<span class="hljs-number">0.12</span>, <span class="hljs-number">0.21</span>, <span class="hljs-number">0.29</span>, <span class="hljs-number">0.41</span>}

results, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>, <span class="hljs-number">3</span>,
    []entity.Vector{query_vector}).
    WithANNSField(<span class="hljs-string">&quot;dense&quot;</span>).
    WithOutputFields(<span class="hljs-string">&quot;document&quot;</span>).
    WithFunctionReranker(voyage_ranker))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    <span class="hljs-comment">// handle err</span>
}

fmt.Println(results)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">query_vector</span> = <span class="hljs-built_in">vec!</span>[<span class="hljs-number">0.12</span>, <span class="hljs-number">0.21</span>, <span class="hljs-number">0.29</span>, <span class="hljs-number">0.41</span>];

<span class="hljs-keyword">let</span> <span class="hljs-variable">results</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;dense&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Float</span>(<span class="hljs-built_in">vec!</span>[query_vector]))
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">rerank</span>(FunctionScore::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">add_function</span>(voyage_ranker))
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{results:?}&quot;</span>);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">std::vector&lt;<span class="hljs-type">float</span>&gt; query_vector = {<span class="hljs-number">0.12f</span>, <span class="hljs-number">0.21f</span>, <span class="hljs-number">0.29f</span>, <span class="hljs-number">0.41f</span>};

milvus::SearchRequest search_request;
search_request.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;voyage_rerank_demo&quot;</span>)
    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;dense&quot;</span>)
    .<span class="hljs-built_in">WithOutputFields</span>({<span class="hljs-string">&quot;document&quot;</span>});
search_request.<span class="hljs-built_in">AddFloatVector</span>(query_vector);

milvus::FunctionScorePtr function_score = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::FunctionScore&gt;();
function_score-&gt;<span class="hljs-built_in">AddFunction</span>(voyage_ranker);
search_request.<span class="hljs-built_in">WithRerank</span>(function_score);
milvus::SearchResponse search_response;
status = client-&gt;<span class="hljs-built_in">Search</span>(search_request, search_response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> query_vector = [<span class="hljs-number">0.12</span>, <span class="hljs-number">0.21</span>, <span class="hljs-number">0.29</span>, <span class="hljs-number">0.41</span>];

<span class="hljs-keyword">const</span> results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  collection_name,
  <span class="hljs-attr">vector</span>: query_vector,
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&quot;dense&quot;</span>,
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&quot;document&quot;</span>],
  <span class="hljs-attr">rerank</span>: voyage_ranker,
});

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(results);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">var</span> voyageRanker = <span class="hljs-keyword">new</span> ModelRerank(<span class="hljs-string">&quot;voyage_semantic_ranker&quot;</span>)
    .WithProvider(<span class="hljs-string">&quot;voyageai&quot;</span>)
    .WithQueries(<span class="hljs-keyword">new</span>[] { <span class="hljs-string">&quot;renewable energy developments&quot;</span> });
voyageRanker.InputFieldNames.Add(<span class="hljs-string">&quot;document&quot;</span>);

<span class="hljs-keyword">var</span> queryVector = <span class="hljs-keyword">new</span> ReadOnlyMemory&lt;<span class="hljs-built_in">float</span>&gt;(<span class="hljs-keyword">new</span>[] { <span class="hljs-number">0.12f</span>, <span class="hljs-number">0.21f</span>, <span class="hljs-number">0.29f</span>, <span class="hljs-number">0.41f</span> });

SearchResp results = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = collectionName,
    Vectors = [queryVector],
    VectorFieldName = <span class="hljs-string">&quot;dense&quot;</span>,
    Limit = <span class="hljs-number">3</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;document&quot;</span> },
        FunctionScoreReranker = voyageRanker
    }
});
Console.WriteLine(results);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
  --url <span class="hljs-string">&quot;https://YOUR_ZILLIZ_CLOUD_URI/v2/vectordb/entities/search&quot;</span> \
  --header <span class="hljs-string">&quot;Authorization: Bearer YOUR_ZILLIZ_CLOUD_TOKEN&quot;</span> \
  --header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
  --data <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;voyage_rerank_demo&quot;,
    &quot;data&quot;: [[0.12, 0.21, 0.29, 0.41]],
    &quot;annsField&quot;: &quot;dense&quot;,
    &quot;limit&quot;: 3,
    &quot;outputFields&quot;: [&quot;document&quot;],
    &quot;functionScore&quot;: {
      &quot;functions&quot;: [
        {
          &quot;name&quot;: &quot;voyage_semantic_ranker&quot;,
          &quot;type&quot;: &quot;Rerank&quot;,
          &quot;inputFieldNames&quot;: [&quot;document&quot;],
          &quot;outputFieldNames&quot;: [],
          &quot;params&quot;: {
            &quot;reranker&quot;: &quot;model&quot;,
            &quot;provider&quot;: &quot;voyageai&quot;,
            &quot;model_name&quot;: &quot;rerank-2.5&quot;,
            &quot;queries&quot;: [&quot;renewable energy developments&quot;],
            &quot;truncation&quot;: true,
            &quot;credential&quot;: &quot;YOUR_VOYAGE_API_KEY&quot;
          }
        }
      ],
      &quot;params&quot;: {}
    }
  }&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Durante esta pesquisa:</p>
<ol>
<li><p>Os candidatos são recuperados através de uma pesquisa vetorial.</p></li>
<li><p>O Voyage AI Ranker avalia a relevância semântica de cada candidato.</p></li>
<li><p>O conjunto de resultados é reordenado antes de ser devolvido.</p></li>
</ol>
<h2 id="Next-steps" class="common-anchor-header">Próximos passos<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
    </button></h2><p>O Voyage AI Ranker também pode ser utilizado com a pesquisa híbrida.</p>
<p>A pesquisa e a pesquisa híbrida aplicam o classificador da mesma forma:</p>
<p>Em ambos os casos, passa-se a função de reclassificação através do parâmetro « <code translate="no">ranker</code> » no momento da pesquisa.</p>
<p>Para mais detalhes, consulte <a href="/docs/pt/multi-vector-search.md">«Pesquisa híbrida multivetorial</a>».</p>
