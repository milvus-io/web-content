---
id: alter-external-collection-schema.md
title: 修改外部Collection SchemaCompatible with Milvus 3.0.x
summary: 了解如何在现有外部Collection中，从外部数据源中暴露一个额外的字段。
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">修改外部Collection Schema<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>创建外部Collection后，外部数据源通常会发生变化。例如，一个已经存储了Embeddings的湖屋表，后来可能会包含一个新的标量字段（如评分、类别或时间戳），而您希望在查询结果中返回该字段，或将其用于过滤条件。</p>
<p>与其重新创建外部 Collection 或将源数据复制到 Milvus 中，不如添加一个 Milvus 字段，将其映射到外部数据源中的现有字段。添加字段后，请刷新外部 Collection，以便在查询和搜索中使用该新字段。 您还可以向现有的 StructArray 字段添加子字段，以暴露源数据提供的子列。</p>
<h2 id="Limits" class="common-anchor-header">限制<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><ul>
<li>外部 Collections 目前支持在创建后添加字段。其他 Schema 更改（例如删除字段、重命名字段、更改字段数据类型、更改向量维度或重新映射<code translate="no">external_field</code> ）均不支持。</li>
<li>您只能添加由外部数据源中的列支持的字段。此操作将现有的外部字段映射到 Milvus 字段，不会在外部数据源中创建新字段，也不会回填源数据。 您可以在源数据提供该列之前声明该字段。对于添加的 StructArray 子字段，刷新操作会在发布映射前验证每个源文件是否包含兼容的子列，否则将失败。 对于新增的顶级字段，刷新操作仅对第一个源文件进行验证：请确保在刷新前每个源文件都包含兼容的顶级列，因为刷新可能会创建新的分段，其中只有第一个分段包含新增字段的数据。</li>
<li>您可以将预计算的稀疏向量字段添加到现有的外部 Collection 中：将其声明为可为空，使用 `<code translate="no">external_field</code>` 将其映射到源列，然后刷新该 Collection。 您无法在创建后添加 BM25 函数及其输出字段，尽管外部 Collection 可以在创建时定义 BM25 函数及其稀疏输出字段（例如，在 Parquet 格式中）。</li>
<li>从 Milvus 3.0.7 开始，仅支持在采用<code translate="no">milvus-table</code> 格式的外部 Collection 中向现有 Collection 添加整个 StructArray 字段。该字段无需在源快照中已存在：您可以在源数据之前声明它，刷新操作会将其绑定到源列并验证源文件。 其他格式的外部 Collection 不支持添加整个 StructArray 字段：请在创建 Collection 时在 Schema 中定义该字段。有关详细信息，请参阅<a href="#Add-a-whole-StructArray-field">“添加整个 StructArray 字段”</a>。</li>
<li>从 Milvus 3.0.8 开始，使用<code translate="no">parquet</code> 、<code translate="no">lance-table</code> 、<code translate="no">vortex</code> 或<code translate="no">iceberg-table</code> 格式的外部 Collection 也支持向现有 StructArray 字段添加子字段（<code translate="no">milvus-table</code> 自 Milvus 3.0.7 起已支持此功能）。 添加子字段的规则与托管集合中的规则相同：使用<code translate="no">structArray[subfield]</code> 路径作为字段名，将子字段声明为可为空，并将其映射到同名的源子字段。不支持重命名子字段。有关详细信息，请参<a href="#Add-a-subfield-to-an-existing-StructArray-field">阅“向现有 StructArray 字段添加子字段”</a>。</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">添加字段<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>在向外部Collection添加字段之前，请先确认该字段已在外部数据源中存在。然后调用<code translate="no">add_collection_field()</code> ，通过将<code translate="no">external_field</code> 设置为外部数据源中的字段名称，在Milvus中暴露该字段。将<code translate="no">data_type</code> 设置为与外部数据源中该字段匹配的Milvus数据类型。例如，如果映射的字段存储双精度值，请使用<code translate="no">DataType.DOUBLE</code> 。</p>
<p>与管理 Collections 不同，在刷新外部 Collection 后，新增字段的值将从外部数据源中读取。</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">添加标量字段<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>若要在查询结果中返回该字段或在筛选器中使用该字段，请使用 `<code translate="no">add_collection_field()</code> ` 添加标量字段。以下示例添加了一个名为 `<code translate="no">score</code> ` 的字段，该字段映射到外部数据源中的 `<code translate="no">score</code> ` 字段。</p>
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
```python
from pymilvus import DataType, MilvusClient
<p>client = MilvusClient(
uri="http://localhost:19530",
token="root:Milvus",
)</p>
<p>client.add_collection_field(
collection_name="product_embeddings",
field_name="score",
data_type=DataType.DOUBLE,
nullable=True,
# 下一行高亮
external_field="score",
)</p>
<pre><code translate="no">
```java
<span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2 <span class="hljs-keyword">as</span> sdk;
<span class="hljs-keyword">use</span> milvus::v2::error::<span class="hljs-type">Result</span>;
<span class="hljs-keyword">use</span> milvus::v2::prelude::*;

<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(
    &amp;ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>),
).<span class="hljs-keyword">await</span>?;

client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;score&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::Double)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;score&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>);

<span class="hljs-keyword">const</span> address = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>;
<span class="hljs-keyword">const</span> token = <span class="hljs-string">&quot;root:Milvus&quot;</span>;
<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({address, token});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Double</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table. To add a</span>
<span class="hljs-comment"># StructArray field to a milvus-table external collection, use</span>
<span class="hljs-comment"># POST /v2/vectordb/collections/struct_fields/add instead. See</span>
<span class="hljs-comment"># Add a StructArray field for details.</span>
<button class="copy-code-btn"></button></code></pre>
<p>在此示例中，<code translate="no">score</code> 是 Milvus 字段名称，<code translate="no">external_field=&quot;score&quot;</code> 将其映射到外部数据源中的<code translate="no">score</code> 字段。请将<code translate="no">nullable=True</code> 设为 true，因为该字段是在 Collection 创建完成后才添加的。</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">添加向量字段<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>如果外部数据源中已包含向量值，您还可以添加向量字段。请将向量字段<code translate="no">data_type</code> 和<code translate="no">dim</code> 设置为与外部数据源中的向量字段相对应。</p>
<p>以下示例添加了一个名为<code translate="no">image_embedding_v2</code> 的稠密向量字段。</p>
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
```python
client.add_collection_field(
    collection_name="product_embeddings",
    field_name="image_embedding_v2",
    data_type=DataType.FLOAT_VECTOR,
    dim=768,
    nullable=True,
    # highlight-next-line
    external_field="image_embedding_v2",
)
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::FloatVector)
                .<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">768</span>)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">FloatVector</span>,
     <span class="hljs-attr">dim</span>: <span class="hljs-number">768</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table.</span>
<button class="copy-code-btn"></button></code></pre>
<p>如果您计划对已添加的向量字段执行向量搜索，请在刷新外部Collection之前为该字段创建索引。</p>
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
```python
index_params = client.prepare_index_params()
<p>index_params.add_index(
field_name="image_embedding_v2",
index_type="AUTOINDEX",
metric_type="COSINE",
)</p>
<p>client.create_index(
collection_name="product_embeddings",
index_params=index_params,
)</p>
<pre><code translate="no">
```java
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);

<span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
client.createIndex(CreateIndexReq.builder()
        .collectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .indexParams(Collections.singletonList(indexParam))
        .build());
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
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;root:Milvus&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<span class="hljs-keyword">defer</span> client.Close(ctx)

_, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption(
    <span class="hljs-string">&quot;product_embeddings&quot;</span>, <span class="hljs-string">&quot;image_embedding_v2&quot;</span>,
    index.NewAutoIndex(index.MetricType(entity.COSINE))))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">create_index</span>(
    sdk::request::index::CreateIndexRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">index_param</span>(
            sdk::IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">index_type</span>(sdk::IndexType::AutoIndex)
                .<span class="hljs-title function_ invoke__">metric_type</span>(sdk::MetricType::Cosine),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> </span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>).<span class="hljs-built_in">WithToken</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">CreateIndex</span><span class="hljs-params">(milvus::CreateIndexRequest()
                                 .WithCollectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
                                 .AddIndex(std::move(index_desc)))</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">RefreshExternalCollection</span><span class="hljs-params">(request, response)</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">refreshExternalCollection</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">RefreshExternalCollectionResp resp = <span class="hljs-keyword">await</span> client.RefreshExternalCollectionAsync(
    <span class="hljs-keyword">new</span> RefreshExternalCollectionReq
    {
        CollectionName = <span class="hljs-string">&quot;product_embeddings&quot;</span>
    });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/external_collection/refresh&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;product_embeddings&quot;
}&#x27;</span> 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>如果加载了外部Collection，请在刷新完成后将其释放并重新加载，以便新增的字段可供查询。</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">添加 StructArray 字段<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>External Collection 创建后，您可以根据源格式通过以下两种方式扩展其 StructArray Schema：</p>
<ul>
<li>通过<code translate="no">external_field</code><strong>将</strong>源快照模式中的Struct<strong>Array字段</strong>映射为<strong>整个StructArray字段</strong>。此功能仅在<code translate="no">milvus-table</code> 外部Collection中受支持，自Milvus 3.0.7起<strong>可用</strong>。</li>
<li>通过将<code translate="no">structArray[subfield]</code> 路径用作字段名<strong>，向现有StructArray字段添加子字段</strong>。该子字段将映射到源数据中同名的子字段，且必须允许为空。从Milvus 3.0.8开始，除<code translate="no">milvus-table</code> 格式外，此功能还支持采用<code translate="no">parquet</code> 、<code translate="no">lance-table</code> 、<code translate="no">vortex</code> 或<code translate="no">iceberg-table</code> 格式的外部集合。</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">添加整个 StructArray 字段<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>在<code translate="no">milvus-table</code> 外部Collection中，从Milvus 3.0.7开始，您可以在创建后通过<code translate="no">external_field</code> 将其映射到源快照模式中的StructArray字段，从而添加整个StructArray字段。该字段无需在源快照中已存在：您可以在源数据之前声明它。 在刷新时，刷新操作会将该字段绑定到源列并验证源文件；如果源快照仍未提供该列，则刷新任务失败，且之前的修订版本仍保持有效。添加字段后，请按照上述说明刷新外部Collection，并将其释放和重新加载。</p>
<p>以下示例添加了一个名为<code translate="no">extra</code> 的完整StructArray字段，该字段映射到源快照中的<code translate="no">extra</code> 字段。</p>
<div class="multipleCode">
   <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/struct_fields/add&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;snapshot_external_collection&quot;,
    &quot;schema&quot;: {
        &quot;fieldName&quot;: &quot;extra&quot;,
        &quot;dataType&quot;: &quot;Array&quot;,
        &quot;elementDataType&quot;: &quot;Struct&quot;,
        &quot;externalField&quot;: &quot;extra&quot;,
        &quot;nullable&quot;: true,
        &quot;fields&quot;: [
            {&quot;fieldName&quot;: &quot;weight&quot;, &quot;dataType&quot;: &quot;Array&quot;, &quot;elementDataType&quot;: &quot;Double&quot;, &quot;elementTypeParams&quot;: {&quot;max_capacity&quot;: &quot;8&quot;}}
        ]
    }
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">向现有 StructArray 字段添加子字段<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>从 Milvus 3.0.8 开始，基于 Parquet、Lance、Vortex 和 Iceberg 源的外部 Collection 支持向 Collection Schema 中已存在的 StructArray 字段添加子字段。<code translate="no">milvus-table</code> 格式自 Milvus 3.0.7 起便已支持此功能。</p>
<p>与托管 Collection 类似，调用<code translate="no">add_collection_field()</code> 时，将<code translate="no">structArray[subfield]</code> 路径作为字段名，并声明该子字段为可为空。该子字段将读取父 StructArray 字段映射源列下同名的源子字段。 在使用<code translate="no">milvus-table</code> 以外格式的外部Collection中，请将新子字段的<code translate="no">external_field</code> 属性设置为子列名或其完整路径<code translate="no">parent_external_field[child]</code> 。省略<code translate="no">external_field</code> 也会将映射解析为父级源列的同名子列。不支持子字段重命名。 在 RESTful API 中，请使用<code translate="no">POST /v2/vectordb/collections/fields/add</code> ，并将括号路径设置为与字段名称相同的路径（例如<code translate="no">metadata[tag]</code> ），同时将<code translate="no">externalField</code> 设置为源子列。由于 RESTful 请求不提供 SDK 的便捷功能，因此需显式声明子字段类型：将<code translate="no">dataType</code> 设置为<code translate="no">Array</code> ，并将<code translate="no">elementDataType</code> 设置为子数据类型（例如<code translate="no">VarChar</code> ），同时将<code translate="no">elementNullable</code> 设置为<code translate="no">true</code> 。 省略<code translate="no">nullable</code> ：服务器将子字段的行级空值允许性从父级StructArray字段继承，并会拒绝在非空父级字段的子字段上设置<code translate="no">nullable</code> 的请求。</p>
<p>在<code translate="no">milvus-table</code> 外部Collection中，子字段也不必已存在于源快照中：您可以在源数据之前声明它，刷新操作会将其绑定到源子字段并验证源文件；如果源数据未提供该子字段，则验证失败。以下示例向现有的<code translate="no">metadata</code> StructArray字段添加了一个<code translate="no">tag</code> 子字段。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;snapshot_external_collection&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>添加子字段后，请按照上述说明刷新外部Collection，并将其释放后重新加载。</p>
<p>在使用其他格式的外部 Collection 中，子列可能会在后续的源刷新时才出现：即使源尚未提供该列，Schema 更改仍会成功。以下示例向由 Parquet 源支持的外部 Collection 中现有的<code translate="no">metadata</code> StructArray 字段添加了一个可为空的、类型为<code translate="no">VARCHAR</code> 的<code translate="no">tag</code> 子字段。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;product_embeddings&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
<span class="highlighted-wrapper-line">    external_field=<span class="hljs-string">&quot;tag&quot;</span>,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>在此，<code translate="no">metadata[tag]</code> 是 Milvus 子字段路径，而<code translate="no">external_field=&quot;tag&quot;</code> 将其映射到源列下的子列<code translate="no">tag</code> ，该源列正是<code translate="no">metadata</code> StructArray 字段所映射的目标。 如果父字段映射到一个已重命名的源列（例如<code translate="no">doc_meta</code> ），则该映射将解析为<code translate="no">doc_meta[tag]</code> ，且源必须在<code translate="no">doc_meta</code> 下提供<code translate="no">tag</code> 。在成功刷新并发布新映射之前，引用<code translate="no">metadata[tag]</code> 的查询和搜索将失败，并显示一条错误提示，要求您刷新外部集合并重新加载它，而<code translate="no">metadata</code> 的现有子字段仍可正常工作。</p>
<p>请按以下方式使新子字段可查询：</p>
<ol>
<li>按照上述说明刷新外部 Collection。在发布新修订版本之前，刷新操作会根据 StructArray Schema 对每个源文件进行验证。 如果源文件不包含子列，或者其数据类型与声明的子字段不兼容，刷新任务将失败并报告原因，且上一版本仍保持有效：现有子字段继续正常工作，您可以修复源数据并再次刷新。 当保留段的源文件已包含子列时，刷新操作仅更新该段的字段绑定。</li>
<li>如果Collection已加载，请按照上述说明释放并重新加载该Collection，以便显示更新后的修订版本。</li>
</ol>
<div class="alert note">
<p>如果您计划对向量字段（例如<code translate="no">ArrayOfVector</code> 子字段）执行向量搜索，请在刷新成功后、重新加载Collection之前为其创建索引。</p>
</div>
<p>对于<code translate="no">parquet</code> 、<code translate="no">lance-table</code> 、<code translate="no">vortex</code> 和<code translate="no">iceberg-table</code> 外部集合，目前仍不支持添加整个 StructArray 字段：请在创建 Collection 时，在 Collection Schema 中定义 StructArray 字段。有关详细信息，请参阅《<a href="/docs/zh/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">在外部 Collection 中使用 StructArray 字段</a>》。</p>
