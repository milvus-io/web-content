---
id: alter-external-collection-schema.md
title: Externes Sammlungsschema ändernCompatible with Milvus 3.0.x
summary: >-
  Erfahren Sie, wie Sie ein zusätzliches Feld aus einer externen Datenquelle in
  einer bestehenden externen Sammlung anzeigen können.
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">Externes Sammlungsschema ändern<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>Externe Datenquellen ändern sich oft, nachdem Sie eine externe Sammlung erstellt haben. Beispielsweise kann eine Lakehouse-Tabelle, in der bereits Embeddings gespeichert sind, später ein neues Skalarfeld enthalten, wie z. B. eine Punktzahl, eine Kategorie oder einen Zeitstempel, die Sie in Abfrageergebnissen zurückgeben oder in Filtern verwenden möchten.</p>
<p>Anstatt die externe Sammlung neu zu erstellen oder die Quelldaten in Milvus zu kopieren, fügen Sie ein Milvus-Feld hinzu, das dem vorhandenen Feld in der externen Datenquelle zugeordnet ist. Aktualisieren Sie nach dem Hinzufügen des Feldes die externe Sammlung, damit das neue Feld in Abfragen und Suchvorgängen verwendet werden kann. Sie können außerdem ein Unterfeld zu einem bestehenden StructArray-Feld hinzufügen, um eine untergeordnete Spalte aus den Quelldaten verfügbar zu machen.</p>
<h2 id="Limits" class="common-anchor-header">Einschränkungen<button data-href="#Limits" class="anchor-icon" translate="no">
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
<li>Externe Sammlungen unterstützen derzeit das Hinzufügen von Feldern nach ihrer Erstellung. Andere Schemaänderungen, wie das Löschen von Feldern, das Umbenennen von Feldern, das Ändern von Felddatentypen, das Ändern von Vektordimensionen oder das Neuzuordnen von „ <code translate="no">external_field</code> “, werden nicht unterstützt.</li>
<li>Sie können nur ein Feld hinzufügen, das durch eine Spalte in der externen Datenquelle gestützt wird. Dieser Vorgang ordnet ein vorhandenes externes Feld einem Milvus-Feld zu. Es wird weder ein neues Feld in der externen Datenquelle erstellt noch werden Quelldaten nachträglich eingefügt. Sie können das Feld deklarieren, bevor die Quelldaten die Spalte bereitstellen. Bei einem hinzugefügten StructArray-Unterfeld überprüft die Aktualisierung jede Quelldatei auf eine kompatible untergeordnete Spalte, bevor die Zuordnung veröffentlicht wird, und bricht andernfalls ab. Bei einem hinzugefügten Feld auf oberster Ebene überprüft die Aktualisierung nur die erste Quelldatei: Stellen Sie sicher, dass jede Quelldatei eine kompatible Spalte auf oberster Ebene enthält, bevor Sie die Aktualisierung durchführen, da bei einer Aktualisierung neue Segmente erstellt werden können, von denen nur das erste Daten für das hinzugefügte Feld enthält.</li>
<li>Sie können ein vorberechnetes spärliches Vektorfeld zu einer bestehenden externen Sammlung hinzufügen: Deklarieren Sie es als nullfähig, ordnen Sie es der Quellspalte mit „ <code translate="no">external_field</code> “ zu und aktualisieren Sie die Sammlung. Sie können eine BM25-Funktion und ihr Ausgabefeld nach der Erstellung nicht mehr hinzufügen, obwohl eine externe Sammlung bei ihrer Erstellung eine BM25-Funktion und ihr spärliches Ausgabefeld definieren kann (beispielsweise im Parquet-Format).</li>
<li>Das Hinzufügen eines gesamten StructArray-Feldes zu einer bestehenden externen Sammlung wird ab Milvus 3.0.7 nur in Sammlungen unterstützt, die das Format „ <code translate="no">milvus-table</code> “ verwenden. Das Feld muss noch nicht im Quell-Snapshot vorhanden sein: Sie können es vor den Quelldaten deklarieren, und die Aktualisierung bindet es an die Quellspalte und validiert die Quelldateien. Externe Sammlungen in anderen Formaten unterstützen das Hinzufügen eines gesamten StructArray-Feldes nicht: Definieren Sie es beim Erstellen der Sammlung im Sammlungsschema. Weitere Informationen finden Sie unter <a href="#Add-a-whole-StructArray-field">„Ein gesamtes StructArray-Feld hinzufügen</a>“.</li>
<li>Ab Milvus 3.0.8 unterstützen externe Sammlungen, die die Formate „ <code translate="no">parquet</code> “, „ <code translate="no">lance-table</code> “, „ <code translate="no">vortex</code> “ oder „ <code translate="no">iceberg-table</code> “ verwenden, auch das Hinzufügen eines Unterfelds zu einem bestehenden StructArray-Feld (<code translate="no">milvus-table</code> unterstützt dies bereits seit Milvus 3.0.7). Das Hinzufügen eines Unterfelds folgt denselben Regeln wie bei verwalteten Sammlungen: Verwenden Sie den Pfad „ <code translate="no">structArray[subfield]</code> “ als Feldnamen, deklarieren Sie das Unterfeld als nullfähig und ordnen Sie es dem gleichnamigen untergeordneten Element in der Quelle zu. Das Umbenennen von Unterfeldern wird nicht unterstützt. Weitere Informationen finden Sie unter <a href="#Add-a-subfield-to-an-existing-StructArray-field">„Ein Unterfeld zu einem bestehenden StructArray-Feld hinzufügen</a>“.</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">Ein Feld hinzufügen<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Bevor Sie ein Feld zu einer externen Sammlung hinzufügen, vergewissern Sie sich, dass das Feld bereits in der externen Datenquelle vorhanden ist. Rufen Sie anschließend „ <code translate="no">add_collection_field()</code> “ auf, um dieses Feld in Milvus verfügbar zu machen, indem Sie „ <code translate="no">external_field</code> “ auf den Feldnamen in der externen Datenquelle setzen. Setzen Sie „ <code translate="no">data_type</code> “ auf den Milvus-Datentyp, der dem Feld in der externen Datenquelle entspricht. Wenn das zugeordnete Feld beispielsweise Werte mit doppelter Genauigkeit speichert, verwenden Sie „ <code translate="no">DataType.DOUBLE</code> “.</p>
<p>Im Gegensatz zu verwalteten Sammlungen werden die Werte für das hinzugefügte Feld nach dem Aktualisieren der externen Sammlung aus der externen Datenquelle gelesen.</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">Ein Skalarfeld hinzufügen<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Verwenden Sie „ <code translate="no">add_collection_field()</code> “, um ein Skalarfeld hinzuzufügen, wenn Sie das Feld in Abfrageergebnissen zurückgeben oder in Filtern verwenden möchten. Im folgenden Beispiel wird ein Feld „ <code translate="no">score</code> “ hinzugefügt, das dem Feld „ <code translate="no">score</code> “ in der externen Datenquelle zugeordnet ist.</p>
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
<p>In diesem Beispiel lautet „ <code translate="no">score</code> “ der Milvus-Feldname, und „ <code translate="no">external_field=&quot;score&quot;</code> “ ordnet ihn dem Feld „ <code translate="no">score</code> “ in der externen Datenquelle zu. Legen Sie „ <code translate="no">nullable=True</code> “ fest, da das Feld hinzugefügt wird, nachdem die Sammlung bereits erstellt wurde.</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">Vektorfeld hinzufügen<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Sie können auch ein Vektorfeld hinzufügen, wenn die externe Datenquelle bereits die Vektorwerte enthält. Legen Sie die Vektor- <code translate="no">data_type</code> und <code translate="no">dim</code> so fest, dass sie mit dem Vektorfeld in der externen Datenquelle übereinstimmen.</p>
<p>Im folgenden Beispiel wird ein dichtes Vektorfeld mit dem Namen „ <code translate="no">image_embedding_v2</code> “ hinzugefügt.</p>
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
<p>Wenn Sie eine Vektorsuche für das hinzugefügte Vektorfeld durchführen möchten, erstellen Sie einen Index für das Feld, bevor Sie die externe Sammlung aktualisieren.</p>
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
<p>Wenn die externe Sammlung geladen ist, geben Sie sie frei und laden Sie sie nach Abschluss der Aktualisierung erneut, damit das hinzugefügte Feld abgefragt werden kann.</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">Ein StructArray-Feld hinzufügen<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Sie können das StructArray-Schema einer externen Sammlung nach der Erstellung auf zwei Arten erweitern, je nach Quellformat:</p>
<ul>
<li><strong>Fügen Sie ein komplettes „StructArray“-Feld hinzu</strong>, indem Sie es über „ <code translate="no">external_field</code> “ einem „StructArray“-Feld im Quell-Snapshot-Schema zuordnen. Dies wird ab Milvus 3.0.7 nur bei externen Sammlungen vom Typ „ <code translate="no">milvus-table</code> “ unterstützt.</li>
<li><strong>Fügen Sie ein Unterfeld zu einem bestehenden StructArray-Feld hinzu</strong>, indem Sie den Pfad „ <code translate="no">structArray[subfield]</code> “ als Feldnamen verwenden. Das Unterfeld wird dem gleichnamigen untergeordneten Element in der Quelle zugeordnet und muss nullfähig sein. Ab Milvus 3.0.8 wird dies in externen Sammlungen unterstützt, die neben dem Format „ <code translate="no">milvus-table</code> “ auch die Formate „ <code translate="no">parquet</code> “, „ <code translate="no">lance-table</code> “, „ <code translate="no">vortex</code> “ oder „ <code translate="no">iceberg-table</code> “ verwenden.</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">Ein ganzes StructArray-Feld hinzufügen<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>In einer externen Sammlung vom Typ „ <code translate="no">milvus-table</code> “ können Sie ab Milvus 3.0.7 nach der Erstellung ein komplettes StructArray-Feld hinzufügen, indem Sie es über <code translate="no">external_field</code> einem StructArray-Feld im Schema des Quell-Snapshots zuordnen. Das Feld muss noch nicht im Quell-Snapshot vorhanden sein: Sie können es vor den Quelldaten deklarieren. Zum Zeitpunkt der Aktualisierung bindet die Aktualisierung das Feld an die Quellspalte und validiert die Quelldateien; falls der Quell-Snapshot die Spalte noch nicht enthält, schlägt der Aktualisierungsauftrag fehl und die vorherige Revision bleibt aktiv. Nachdem das Feld hinzugefügt wurde, aktualisieren Sie die externe Sammlung und geben Sie sie frei bzw. laden Sie sie neu, wie oben beschrieben.</p>
<p>Im folgenden Beispiel wird ein komplettes „StructArray“-Feld namens „ <code translate="no">extra</code> “ hinzugefügt, das dem Feld „ <code translate="no">extra</code> “ im Quell-Snapshot zugeordnet ist.</p>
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
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">Hinzufügen eines Unterfelds zu einem bestehenden StructArray-Feld<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Ab Milvus 3.0.8 unterstützen externe Sammlungen, die auf Parquet-, Lance-, Vortex- und Iceberg-Quellen basieren, das Hinzufügen eines Unterfelds zu einem StructArray-Feld, das bereits im Schema der Sammlung vorhanden ist. Das Format „ <code translate="no">milvus-table</code> “ unterstützt dies bereits seit Milvus 3.0.7.</p>
<p>Wie bei verwalteten Sammlungen rufen Sie „ <code translate="no">add_collection_field()</code> “ mit dem Pfad „ <code translate="no">structArray[subfield]</code> “ als Feldnamen auf und deklarieren das Unterfeld als nullfähig. Das Unterfeld liest das gleichnamige untergeordnete Element der Quelle unter der zugeordneten Quellspalte des übergeordneten StructArray-Feldes. In externen Sammlungen, die ein anderes Format als „ <code translate="no">milvus-table</code> “ verwenden, setzen Sie „ <code translate="no">external_field</code> “ für das neue Unterfeld entweder auf den Namen der untergeordneten Spalte oder auf deren vollständigen Pfad „ <code translate="no">parent_external_field[child]</code> “. Wenn Sie „ <code translate="no">external_field</code> “ weglassen, wird die Zuordnung ebenfalls zum gleichnamigen untergeordneten Element der Quellspalte des übergeordneten Feldes aufgelöst. Das Umbenennen von Unterfeldern wird nicht unterstützt. Verwenden Sie in der RESTful-API „ <code translate="no">POST /v2/vectordb/collections/fields/add</code> “ mit demselben Klammerpfad wie beim Feldnamen (z. B. <code translate="no">metadata[tag]</code>) und setzen Sie „ <code translate="no">externalField</code> “ auf die untergeordnete Quellspalte. Da die RESTful-Anfrage keine SDK-Erleichterungen bietet, müssen Sie den Unterfeldtyp explizit deklarieren: Setzen Sie „ <code translate="no">dataType</code> “ auf „ <code translate="no">Array</code> “, wobei „ <code translate="no">elementDataType</code> “ auf den Datentyp des untergeordneten Feldes gesetzt wird (z. B. <code translate="no">VarChar</code>), und setzen Sie „ <code translate="no">elementNullable</code> “ auf „ <code translate="no">true</code> “. Lassen Sie „ <code translate="no">nullable</code> “ weg: Der Server übernimmt die Nullbarkeit auf Zeilenebene des Unterfelds vom übergeordneten StructArray-Feld und lehnt eine Anfrage ab, die „ <code translate="no">nullable</code> “ für ein Unterfeld eines nicht-nullbaren übergeordneten Felds festlegt.</p>
<p>In einer externen Sammlung vom Typ „ <code translate="no">milvus-table</code> “ muss das Unterfeld noch nicht einmal im Quell-Snapshot vorhanden sein: Sie können es vor den Quelldaten deklarieren, und die Aktualisierung bindet es an das Quell-Unterfeld und validiert die Quelldateien, wobei ein Fehler auftritt, wenn die Quelle die Unterfeldspalte nicht bereitstellt. Das folgende Beispiel fügt dem bestehenden StructArray-Feld „ <code translate="no">metadata</code> “ das Unterfeld „ <code translate="no">tag</code> “ hinzu.</p>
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
<p>Nachdem das Unterfeld hinzugefügt wurde, aktualisieren Sie die externe Sammlung und geben Sie sie frei und laden Sie sie neu, wie oben beschrieben.</p>
<p>In externen Sammlungen, die andere Formate verwenden, kann die untergeordnete Spalte erst später bei einer Aktualisierung der Quelle hinzukommen: Die Schemaänderung gelingt auch dann, wenn die Quelle die Spalte noch nicht bereitstellt. Das folgende Beispiel fügt ein nullfähiges Unterfeld „ <code translate="no">tag</code> “ vom Typ „ <code translate="no">VARCHAR</code> “ zum bestehenden „ <code translate="no">metadata</code> “-StructArray-Feld einer externen Sammlung hinzu, die auf einer Parquet-Quelle basiert.</p>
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
<p>Hier ist „ <code translate="no">metadata[tag]</code> “ der Milvus-Unterfeldpfad, und „ <code translate="no">external_field=&quot;tag&quot;</code> “ ordnet ihn der untergeordneten Spalte „ <code translate="no">tag</code> “ unter der Quellspalte zu, auf die das StructArray-Feld „ <code translate="no">metadata</code> “ abgebildet wird. Wenn das übergeordnete Feld einer umbenannten Quellspalte zugeordnet ist, wie beispielsweise <code translate="no">doc_meta</code>, lautet das Ergebnis der Zuordnung <code translate="no">doc_meta[tag]</code>, und die Quelle muss <code translate="no">tag</code> unter <code translate="no">doc_meta</code> bereitstellen. Bis die neue Zuordnung durch eine erfolgreiche Aktualisierung veröffentlicht wird, schlagen Abfragen und Suchvorgänge, die auf <code translate="no">metadata[tag]</code> verweisen, mit einer Fehlermeldung fehl, in der Sie aufgefordert werden, die externe Sammlung zu aktualisieren und neu zu laden, während die bestehenden Unterfelder von <code translate="no">metadata</code> weiterhin funktionieren.</p>
<p>Machen Sie das neue Unterfeld wie folgt abfragbar:</p>
<ol>
<li>Aktualisieren Sie die externe Sammlung wie oben beschrieben. Vor der Veröffentlichung einer neuen Revision überprüft die Aktualisierung jede Quelldatei anhand des StructArray-Schemas. Wenn eine Quelldatei die untergeordnete Spalte nicht enthält oder ihr Datentyp mit dem deklarierten Unterfeld nicht kompatibel ist, schlägt der Aktualisierungsvorgang fehl und meldet den Grund; die vorherige Revision bleibt dabei aktiv: Bestehende Unterfelder funktionieren weiterhin, und Sie können die Quelldaten korrigieren und erneut aktualisieren. Wenn die Quelldateien eines beibehaltenen Segments die „child“-Spalte bereits enthalten, aktualisiert die Aktualisierung nur die Feldbindungen dieses Segments.</li>
<li>Geben Sie die Sammlung frei und laden Sie sie neu, falls sie geladen ist, wie oben beschrieben, damit die aktualisierte Revision sichtbar wird.</li>
</ol>
<div class="alert note">
<p>Wenn Sie eine Vektorsuche für ein Vektor-Unterfeld durchführen möchten, z. B. für ein „ <code translate="no">ArrayOfVector</code> “-Unterfeld, erstellen Sie nach erfolgreicher Aktualisierung und vor dem erneuten Laden der Sammlung einen Index dafür.</p>
</div>
<p>Für externe Sammlungen vom Typ „ <code translate="no">parquet</code> “, „ <code translate="no">lance-table</code> “, „ <code translate="no">vortex</code> “ und „ <code translate="no">iceberg-table</code> “ wird das Hinzufügen eines gesamten StructArray-Feldes weiterhin nicht unterstützt: Definieren Sie das StructArray-Feld im Sammlungsschema, wenn Sie die Sammlung erstellen. Weitere Informationen finden Sie unter <a href="/docs/de/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">„Verwenden eines StructArray-Feldes in einer externen Sammlung</a>“.</p>
