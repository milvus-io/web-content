---
id: alter-external-collection-schema.md
title: Изменение схемы внешней коллекцииCompatible with Milvus 3.0.x
summary: >-
  Узнайте, как добавить дополнительное поле из внешнего источника данных в
  существующую внешнюю коллекцию.
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">Изменение схемы внешней коллекции<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>Внешние источники данных часто меняются после создания внешней коллекции. Например, таблица lakehouse, в которой уже хранятся вложения, может впоследствии содержать новое скалярное поле, такое как оценка, категория или временная метка, которое вы хотите возвращать в результатах запроса или использовать в фильтрах.</p>
<p>Вместо того чтобы заново создавать внешнюю коллекцию или копировать исходные данные в Milvus, добавьте поле Milvus, сопоставленное с существующим полем во внешнем источнике данных. После добавления поля обновите внешнюю коллекцию, чтобы новое поле можно было использовать в запросах и поисках. Вы также можете добавить подполе к существующему полю StructArray, чтобы сделать доступным дочерний столбец, предоставляемый исходными данными.</p>
<h2 id="Limits" class="common-anchor-header">Ограничения<button data-href="#Limits" class="anchor-icon" translate="no">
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
<li>Внешние коллекции в настоящее время поддерживают добавление полей после их создания. Другие изменения схемы, такие как удаление полей, переименование полей, изменение типов данных полей, изменение размерностей векторов или пересопоставление <code translate="no">external_field</code>, не поддерживаются.</li>
<li>Вы можете добавить только то поле, которое опирается на столбец во внешнем источнике данных. Эта операция сопоставляет существующее внешнее поле с полем Milvus. Она не создает новое поле во внешнем источнике данных и не заполняет исходные данные. Вы можете объявить поле до того, как в исходных данных появится соответствующий столбец. В случае добавления подполя StructArray при обновлении проверяется наличие совместимого дочернего столбца в каждом исходном файле перед публикацией сопоставления; в противном случае операция завершается с ошибкой. В случае добавления поля верхнего уровня при обновлении проверяется только первый исходный файл: перед обновлением убедитесь, что каждый исходный файл содержит совместимый столбец верхнего уровня, поскольку при обновлении могут создаваться новые сегменты, в которых только первый сегмент содержит данные для добавленного поля.</li>
<li>Вы можете добавить заранее вычисленное разреженное векторное поле в существующую внешнюю коллекцию: объявите его допускающим нулевые значения, сопоставьте его исходному столбцу с помощью <code translate="no">external_field</code> и обновите коллекцию. Невозможно добавить функцию BM25 и её поле вывода после создания, хотя внешняя коллекция может определять функцию BM25 и её разреженное поле вывода при создании (например, в формате Parquet).</li>
<li>Добавление целого поля StructArray в существующую внешнюю коллекцию поддерживается только в коллекциях, использующих формат <code translate="no">milvus-table</code>, начиная с версии Milvus 3.0.7. Поле ещё не обязательно должно существовать в исходном снимке: его можно объявить до появления исходных данных, и при обновлении оно привязывается к исходному столбцу, а исходные файлы проходят проверку. Внешние коллекции в других форматах не поддерживают добавление целого поля StructArray: определите его в схеме коллекции при создании коллекции. Подробности см. в разделе <a href="#Add-a-whole-StructArray-field">«Добавление целого поля StructArray</a>».</li>
<li>Начиная с Milvus 3.0.8, внешние коллекции, использующие форматы <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> или <code translate="no">iceberg-table</code>, также поддерживают добавление подполя к существующему полю StructArray (<code translate="no">milvus-table</code> поддерживает эту функцию начиная с Milvus 3.0.7). Добавление подполя осуществляется по тем же правилам, что и в управляемых коллекциях: в качестве имени поля используйте путь <code translate="no">structArray[subfield]</code>, объявите подполе допустимым для значения null и сопоставьте его дочернему элементу источника с тем же именем. Переименование подполей не поддерживается. Подробности см. в разделе <a href="#Add-a-subfield-to-an-existing-StructArray-field">«Добавление подполя к существующему полю StructArray</a>».</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">Добавление поля<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Перед добавлением поля во внешнюю коллекцию убедитесь, что это поле уже существует во внешнем источнике данных. Затем вызовите метод ` <code translate="no">add_collection_field()</code> `, чтобы сделать это поле доступным в Milvus, установив для параметра ` <code translate="no">external_field</code> ` имя поля во внешнем источнике данных. Установите для параметра ` <code translate="no">data_type</code> ` тип данных Milvus, соответствующий типу поля во внешнем источнике данных. Например, если сопоставленное поле хранит значения двойной точности, используйте ` <code translate="no">DataType.DOUBLE</code>`.</p>
<p>В отличие от управляемых коллекций, значения для добавленного поля считываются из внешнего источника данных после обновления внешней коллекции.</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">Добавление скалярного поля<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Используйте « <code translate="no">add_collection_field()</code> » для добавления скалярного поля, если необходимо вернуть это поле в результатах запроса или использовать его в фильтрах. В следующем примере добавляется поле « <code translate="no">score</code> », которое сопоставляется с полем « <code translate="no">score</code> » во внешнем источнике данных.</p>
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
# highlight-next-line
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
<p>В этом примере « <code translate="no">score</code> » — это имя поля в Milvus, а « <code translate="no">external_field=&quot;score&quot;</code> » сопоставляет его с полем « <code translate="no">score</code> » во внешнем источнике данных. Укажите « <code translate="no">nullable=True</code> », поскольку поле добавляется после того, как коллекция уже была создана.</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">Добавление векторного поля<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Вы также можете добавить векторное поле, если внешний источник данных уже содержит векторные значения. Укажите векторные значения <code translate="no">data_type</code> и <code translate="no">dim</code> так, чтобы они соответствовали векторному полю во внешнем источнике данных.</p>
<p>В следующем примере добавляется плотное векторное поле с именем <code translate="no">image_embedding_v2</code>.</p>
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
<p>Если вы планируете выполнить векторный поиск по добавленному векторному полю, создайте индекс для этого поля перед обновлением внешней коллекции.</p>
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
<p>Если внешняя коллекция загружена, освободите её и перезагрузите после завершения обновления, чтобы добавленное поле стало доступным для запросов.</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">Добавление поля StructArray<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Вы можете расширить схему StructArray внешней коллекции после её создания двумя способами, в зависимости от формата источника:</p>
<ul>
<li><strong>Добавьте целое поле StructArray</strong>, сопоставив его с полем StructArray в схеме исходного момента времени с помощью <code translate="no">external_field</code>. Эта функция поддерживается только для внешних коллекций типа « <code translate="no">milvus-table</code> » (Структурные массивы) начиная с версии Milvus 3.0.7.</li>
<li><strong>Добавить подполе к существующему полю StructArray</strong>, используя путь <code translate="no">structArray[subfield]</code> в качестве имени поля. Подполе сопоставляется дочернему элементу источника с тем же именем и должно допускать значение null. Начиная с версии Milvus 3.0.8, эта возможность поддерживается во внешних коллекциях, использующих форматы <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> или <code translate="no">iceberg-table</code>, помимо <code translate="no">milvus-table</code>.</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">Добавление целого поля StructArray<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>В внешней коллекции « <code translate="no">milvus-table</code> » начиная с версии Milvus 3.0.7 можно добавить целое поле StructArray после создания, сопоставив его с полем StructArray в схеме исходного моментального снимка с помощью <code translate="no">external_field</code>. Поле ещё не обязательно должно существовать в исходном моментном снимке: его можно объявить до появления исходных данных. Во время обновления поле привязывается к исходному столбцу, и выполняется проверка исходных файлов; если в исходном снимке этот столбец по-прежнему отсутствует, задание обновления завершается с ошибкой, и предыдущая ревизия остается активной. После добавления поля обновите внешнюю коллекцию, а затем освободите и перезагрузите её, как описано выше.</p>
<p>В следующем примере добавляется целое поле StructArray с именем « <code translate="no">extra</code> », которое сопоставляется с полем « <code translate="no">extra</code> » в исходном снимке.</p>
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
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">Добавление подполя к существующему полю StructArray<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Начиная с версии Milvus 3.0.8, внешние коллекции, основанные на источниках Parquet, Lance, Vortex и Iceberg, поддерживают добавление подполя к полю StructArray, которое уже существует в схеме коллекции. Формат « <code translate="no">milvus-table</code> » поддерживает эту функцию начиная с версии Milvus 3.0.7.</p>
<p>Как и в управляемых коллекциях, вызовите функцию ` <code translate="no">add_collection_field()</code> `, указав в качестве имени поля путь ` <code translate="no">structArray[subfield]</code> `, и объявите подполе как допускающее нулевые значения. Подполе считывает дочерний элемент источника с тем же именем, расположенный под сопоставленным столбцом источника родительского поля `StructArray`. Во внешних коллекциях, использующих формат, отличный от <code translate="no">milvus-table</code>, установите для нового подполя значение <code translate="no">external_field</code>, равное либо имени дочернего столбца, либо его полному пути <code translate="no">parent_external_field[child]</code>. Опущение <code translate="no">external_field</code> также приводит к сопоставлению с одноименным дочерним элементом исходного столбца родительского элемента. Переименование подполей не поддерживается. В RESTful API используйте <code translate="no">POST /v2/vectordb/collections/fields/add</code> с тем же путем в скобках, что и у имени поля (например, <code translate="no">metadata[tag]</code>), и установите <code translate="no">externalField</code> в значение дочернего столбца источника. Запрос RESTful не имеет удобств SDK, поэтому явно объявите тип подполя: установите <code translate="no">dataType</code> в значение <code translate="no">Array</code>, при этом <code translate="no">elementDataType</code> должен быть равен типу данных дочернего поля (например, <code translate="no">VarChar</code>), а <code translate="no">elementNullable</code> — <code translate="no">true</code>. Опустите параметр <code translate="no">nullable</code>: сервер берет значение допускаемости нулевых значений на уровне строки для подполя из родительского поля StructArray и отклоняет запрос, в котором для подполя родительского поля, не допускающего нулевых значений, задано значение <code translate="no">nullable</code>.</p>
<p>Во внешней коллекции типа « <code translate="no">milvus-table</code> » подполе также не обязательно должно уже существовать в исходном снимке: его можно объявить до появления исходных данных, и при обновлении оно привязывается к дочернему элементу источника, а исходные файлы проверяются на валидность; если в исходных данных отсутствует соответствующий столбец, операция завершается с ошибкой. В следующем примере к существующему полю StructArray типа « <code translate="no">metadata</code> » добавляется подполе « <code translate="no">tag</code> ».</p>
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
<p>После добавления подполя обновите внешнюю коллекцию, а затем освободите и перезагрузите её, как описано выше.</p>
<p>Во внешних коллекциях, использующих другие форматы, дочерний столбец может появиться позже при обновлении источника: изменение схемы проходит успешно, даже если источник ещё не предоставил этот столбец. В следующем примере к существующему полю ` <code translate="no">metadata</code> ` типа `StructArray` во внешней коллекции, основанной на источнике Parquet, добавляется подполе ` <code translate="no">tag</code> `, допускающее нулевые значения, типа ` <code translate="no">VARCHAR</code> `.</p>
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
<p>Здесь <code translate="no">metadata[tag]</code> — это путь к подполю Milvus, а <code translate="no">external_field=&quot;tag&quot;</code> сопоставляет его дочернему столбцу <code translate="no">tag</code>, расположенному под исходным столбцом, на который сопоставляется поле StructArray <code translate="no">metadata</code>. Если родительское поле сопоставляется с переименованным исходным столбцом, например <code translate="no">doc_meta</code>, сопоставление преобразуется в <code translate="no">doc_meta[tag]</code>, и источник должен предоставлять <code translate="no">tag</code> в рамках <code translate="no">doc_meta</code>. До тех пор, пока успешное обновление не опубликует новое сопоставление, запросы и поиски, ссылающиеся на <code translate="no">metadata[tag]</code>, завершаются с ошибкой, предлагающей обновить внешнюю коллекцию и перезагрузить её, в то время как существующие подполя <code translate="no">metadata</code> продолжают работать.</p>
<p>Сделайте новое подполе доступным для запросов следующим образом:</p>
<ol>
<li>Обновите внешнюю коллекцию, как описано выше. Перед публикацией новой ревизии процесс обновления проверяет каждый исходный файл на соответствие схеме StructArray. Если исходный файл не содержит дочернего столбца или его тип данных несовместим с объявленным подполем, задание обновления завершается с ошибкой и сообщает причину, а предыдущая версия остается активной: существующие подполя продолжают работать, и вы можете исправить исходные данные и выполнить обновление заново. Если исходные файлы сохраненного сегмента уже содержат дочерний столбец, при обновлении обновляются только привязки полей этого сегмента.</li>
<li>Освободите и перезагрузите коллекцию, если она загружена, как описано выше, чтобы обновленная версия стала видимой.</li>
</ol>
<div class="alert note">
<p>Если вы планируете выполнить векторный поиск по векторному подполю, например по подполю типа « <code translate="no">ArrayOfVector</code> », создайте для него индекс после успешного обновления и перед перезагрузкой коллекции.</p>
</div>
<p>Для внешних коллекций типа « <code translate="no">parquet</code> », « <code translate="no">lance-table</code> », « <code translate="no">vortex</code> » и « <code translate="no">iceberg-table</code> » добавление поля StructArray целиком по-прежнему не поддерживается: определите поле StructArray в схеме коллекции при её создании. Подробности см. в разделе <a href="/docs/ru/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">«Использование поля StructArray во внешней коллекции</a>».</p>
