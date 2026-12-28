---
id: alter-external-collection-schema.md
title: Modifier le schéma d'une collection externeCompatible with Milvus 3.0.x
summary: >-
  Découvrez comment afficher un champ supplémentaire provenant d'une source de
  données externe dans une collection externe existante.
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">Modifier le schéma d'une collection externe<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>Les sources de données externes évoluent souvent après la création d’une collection externe. Par exemple, une table Lakehouse qui stocke déjà des embeddings peut par la suite inclure un nouveau champ scalaire, tel qu’un score, une catégorie ou un horodatage, que vous souhaitez faire apparaître dans les résultats de requête ou utiliser dans des filtres.</p>
<p>Au lieu de recréer la collection externe ou de copier les données source dans Milvus, ajoutez un champ Milvus qui correspond au champ existant dans la source de données externe. Après avoir ajouté le champ, actualisez la collection externe afin que le nouveau champ puisse être utilisé dans les requêtes et les recherches. Vous pouvez également ajouter un sous-champ à un champ StructArray existant afin d’exposer une colonne enfant fournie par les données source.</p>
<h2 id="Limits" class="common-anchor-header">Restrictions<button data-href="#Limits" class="anchor-icon" translate="no">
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
<li>Les collections externes prennent actuellement en charge l’ajout de champs après leur création. Les autres modifications de schéma, telles que la suppression de champs, le renommage de champs, la modification des types de données des champs, la modification des dimensions des vecteurs ou le remappage <code translate="no">external_field</code>, ne sont pas prises en charge.</li>
<li>Vous ne pouvez ajouter qu’un champ adossé à une colonne de la source de données externe. Cette opération mappe un champ externe existant à un champ Milvus. Elle ne crée pas de nouveau champ dans la source de données externe et ne remplit pas rétrospectivement les données source. Vous pouvez déclarer le champ avant que les données source ne fournissent la colonne correspondante. Pour un sous-champ StructArray ajouté, l’actualisation vérifie que chaque fichier source contient une colonne enfant compatible avant de publier le mappage ; dans le cas contraire, l’opération échoue. Pour un champ de niveau supérieur ajouté, l’actualisation valide uniquement le premier fichier source : assurez-vous que chaque fichier source contient une colonne de niveau supérieur compatible avant de procéder à l’actualisation, car celle-ci peut créer de nouveaux segments dont seul le premier contient des données pour le champ ajouté.</li>
<li>Vous pouvez ajouter un champ vectoriel clairsemé précalculé à une collection externe existante : déclarez-le comme pouvant être nul, mappez-le à la colonne source à l’aide de ` <code translate="no">external_field</code>`, puis actualisez la collection. Vous ne pouvez pas ajouter une fonction BM25 et son champ de sortie après la création, bien qu’une collection externe puisse définir une fonction BM25 et son champ de sortie creux lors de sa création (par exemple, au format Parquet).</li>
<li>L’ajout d’un champ StructArray entier à une collection externe existante n’est pris en charge que dans les collections utilisant le format « <code translate="no">milvus-table</code> », à partir de Milvus 3.0.7. Il n’est pas nécessaire que le champ existe déjà dans l’instantané source : vous pouvez le déclarer avant les données source, et l’actualisation le lie à la colonne source et valide les fichiers source. Les collections externes dans d’autres formats ne prennent pas en charge l’ajout d’un champ StructArray entier : définissez-le dans le schéma de la collection lors de sa création. Pour plus de détails, consultez la section <a href="#Add-a-whole-StructArray-field">Ajouter un champ StructArray entier</a>.</li>
<li>À partir de Milvus 3.0.8, les collections externes utilisant les formats <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> ou <code translate="no">iceberg-table</code> prennent également en charge l’ajout d’un sous-champ à un champ StructArray existant (<code translate="no">milvus-table</code> prend en charge cette fonctionnalité depuis Milvus 3.0.7). L’ajout d’un sous-champ suit les mêmes règles que dans les collections gérées : utilisez le chemin <code translate="no">structArray[subfield]</code> comme nom de champ, déclarez le sous-champ comme pouvant être nul et mappez-le à l’enfant source portant le même nom. Le renommage des sous-champs n’est pas pris en charge. Pour plus de détails, consultez la section « <a href="#Add-a-subfield-to-an-existing-StructArray-field">Ajouter un sous-champ à un champ StructArray existant</a> ».</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">Ajouter un champ<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Avant d’ajouter un champ à une collection externe, vérifiez que ce champ existe déjà dans la source de données externe. Appelez ensuite ` <code translate="no">add_collection_field()</code> ` pour exposer ce champ dans Milvus en définissant ` <code translate="no">external_field</code> ` sur le nom du champ dans la source de données externe. Définissez ` <code translate="no">data_type</code> ` sur le type de données Milvus correspondant au champ de la source de données externe. Par exemple, si le champ mappé stocke des valeurs en double précision, utilisez ` <code translate="no">DataType.DOUBLE</code>`.</p>
<p>Contrairement aux collections gérées, les valeurs du champ ajouté sont lues à partir de la source de données externe après l’actualisation de la collection externe.</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">Ajouter un champ scalaire<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilisez <code translate="no">add_collection_field()</code> pour ajouter un champ scalaire lorsque vous souhaitez renvoyer ce champ dans les résultats d’une requête ou l’utiliser dans des filtres. L’exemple suivant ajoute un champ <code translate="no">score</code> qui est mappé au champ <code translate="no">score</code> de la source de données externe.</p>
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
<p>Dans cet exemple, « <code translate="no">score</code> » est le nom du champ Milvus et « <code translate="no">external_field=&quot;score&quot;</code> » le mappe au champ « <code translate="no">score</code> » de la source de données externe. Définissez « <code translate="no">nullable=True</code> » car le champ est ajouté après la création de la collection.</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">Ajouter un champ vectoriel<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Vous pouvez également ajouter un champ vectoriel si la source de données externe contient déjà les valeurs vectorielles. Définissez l’ <code translate="no">data_type</code> et l’ <code translate="no">dim</code> du vecteur de manière à ce qu’elles correspondent au champ vectoriel de la source de données externe.</p>
<p>L'exemple suivant ajoute un champ vectoriel dense nommé <code translate="no">image_embedding_v2</code>.</p>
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
<p>Si vous prévoyez d'effectuer une recherche vectorielle sur le champ vectoriel ajouté, créez un index pour ce champ avant d'actualiser la collection externe.</p>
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
<p>Si la collection externe est chargée, déchargez-la puis rechargez-la une fois l'actualisation terminée afin que le champ ajouté soit accessible via une requête.</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">Ajouter un champ StructArray<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>Vous pouvez étendre le schéma StructArray d’une collection externe après sa création de deux manières, selon le format source :</p>
<ul>
<li><strong>Ajoutez un champ StructArray complet</strong> en le mappant à un champ StructArray du schéma de l’instantané source via <code translate="no">external_field</code>. Cette fonctionnalité n’est prise en charge que pour les collections externes de type « <code translate="no">milvus-table</code> », à partir de Milvus 3.0.7.</li>
<li><strong>Ajouter un sous-champ à un champ StructArray existant</strong> en utilisant le chemin <code translate="no">structArray[subfield]</code> comme nom de champ. Le sous-champ est mappé à l’élément enfant de la source portant le même nom et doit être nullable. À partir de Milvus 3.0.8, cette fonctionnalité est prise en charge dans les collections externes utilisant les formats <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> ou <code translate="no">iceberg-table</code>, en plus de <code translate="no">milvus-table</code>.</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">Ajouter un champ StructArray entier<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans une collection externe de type « <code translate="no">milvus-table</code> », vous pouvez ajouter un champ StructArray complet après sa création, à partir de Milvus 3.0.7, en le mappant à un champ StructArray du schéma de l’instantané source via <code translate="no">external_field</code>. Il n’est pas nécessaire que le champ existe déjà dans l’instantané source : vous pouvez le déclarer avant les données source. Au moment de l’actualisation, celle-ci lie le champ à la colonne source et valide les fichiers source ; si l’instantané source ne fournit toujours pas la colonne, la tâche d’actualisation échoue et la révision précédente reste active. Une fois le champ ajouté, actualisez la collection externe, puis publiez-la et rechargez-la, comme décrit ci-dessus.</p>
<p>L'exemple suivant ajoute un champ StructArray complet nommé « <code translate="no">extra</code> » qui est mappé au champ « <code translate="no">extra</code> » de l'instantané source.</p>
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
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">Ajouter un sous-champ à un champ StructArray existant<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>À partir de Milvus 3.0.8, les collections externes s'appuyant sur les sources Parquet, Lance, Vortex et Iceberg prennent en charge l'ajout d'un sous-champ à un champ StructArray déjà présent dans le schéma de la collection. Le format « <code translate="no">milvus-table</code> » prend en charge cette fonctionnalité depuis Milvus 3.0.7.</p>
<p>Comme pour les collections gérées, appelez ` <code translate="no">add_collection_field()</code> ` en indiquant le chemin ` <code translate="no">structArray[subfield]</code> ` comme nom de champ et déclarez le sous-champ comme pouvant être nul. Le sous-champ lit l’élément enfant de la source portant le même nom sous la colonne source mappée du champ StructArray parent. Dans les collections externes utilisant un format autre que <code translate="no">milvus-table</code>, définissez <code translate="no">external_field</code> sur le nouveau sous-champ en indiquant soit le nom de la colonne enfant, soit son chemin complet <code translate="no">parent_external_field[child]</code>. L’omission de <code translate="no">external_field</code> résout également le mappage vers l’enfant du même nom de la colonne source du parent. Le renommage des sous-champs n’est pas pris en charge. Sur l’API RESTful, utilisez ` <code translate="no">POST /v2/vectordb/collections/fields/add</code> ` avec le même chemin entre crochets que le nom du champ (par exemple ` <code translate="no">metadata[tag]</code>`) et définissez ` <code translate="no">externalField</code> ` sur la colonne enfant source. La requête RESTful ne bénéficie pas des fonctionnalités du SDK ; vous devez donc déclarer explicitement le type du sous-champ : définissez ` <code translate="no">dataType</code> ` sur ` <code translate="no">Array</code> ` avec ` <code translate="no">elementDataType</code> ` défini sur le type de données de l’enfant (par exemple ` <code translate="no">VarChar</code>`), et définissez ` <code translate="no">elementNullable</code> ` sur ` <code translate="no">true</code>`. Omettez <code translate="no">nullable</code>: le serveur hérite de la nullabilité au niveau de la ligne du sous-champ à partir du champ StructArray parent, et rejette toute requête définissant <code translate="no">nullable</code> sur un sous-champ d’un parent non nullable.</p>
<p>Dans une collection externe de type « <code translate="no">milvus-table</code> », le sous-champ n’a pas non plus besoin d’exister encore dans l’instantané source : vous pouvez le déclarer avant les données source, et l’actualisation le lie à l’enfant source et valide les fichiers source, en échouant si la source ne fournit pas la colonne enfant. L’exemple suivant ajoute un sous-champ « <code translate="no">tag</code> » au champ StructArray existant « <code translate="no">metadata</code> ».</p>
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
<p>Une fois le sous-champ ajouté, actualisez la collection externe, puis libérez-la et rechargez-la, comme décrit ci-dessus.</p>
<p>Dans les collections externes utilisant d’autres formats, la colonne enfant peut apparaître ultérieurement lors d’une actualisation de la source : la modification du schéma aboutit même si la source ne fournit pas encore la colonne. L’exemple suivant ajoute un sous-champ « <code translate="no">tag</code> » de type « <code translate="no">VARCHAR</code> » pouvant prendre la valeur NULL au champ « <code translate="no">metadata</code> » de type « StructArray » existant d’une collection externe s’appuyant sur une source Parquet.</p>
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
<p>Ici, ` <code translate="no">metadata[tag]</code> ` est le chemin du sous-champ Milvus et ` <code translate="no">external_field=&quot;tag&quot;</code> ` le mappe à la colonne enfant ` <code translate="no">tag</code> ` sous la colonne source à laquelle le champ StructArray ` <code translate="no">metadata</code> ` est mappé. Si le champ parent est mappé à une colonne source renommée, telle que <code translate="no">doc_meta</code>, le mappage se résout en <code translate="no">doc_meta[tag]</code>, et la source doit fournir <code translate="no">tag</code> sous <code translate="no">doc_meta</code>. Tant qu’une actualisation réussie n’a pas publié le nouveau mappage, les requêtes et recherches faisant référence à <code translate="no">metadata[tag]</code> échouent avec une erreur vous invitant à actualiser la collection externe et à la recharger, tandis que les sous-champs existants de <code translate="no">metadata</code> continuent de fonctionner.</p>
<p>Rendez le nouveau sous-champ consultable comme suit :</p>
<ol>
<li>Actualisez la collection externe comme décrit ci-dessus. Avant de publier une nouvelle révision, l’actualisation valide chaque fichier source par rapport au schéma StructArray. Si un fichier source ne contient pas la colonne enfant, ou si son type de données est incompatible avec le sous-champ déclaré, la tâche d’actualisation échoue et signale la raison de l’échec, et la révision précédente reste active : les sous-champs existants continuent de fonctionner, et vous pouvez corriger les données source puis actualiser à nouveau. Lorsque les fichiers sources d’un segment conservé contiennent déjà la colonne enfant, l’actualisation met uniquement à jour les liaisons de champs de ce segment.</li>
<li>Validez et rechargez la collection si elle est chargée, comme décrit ci-dessus, afin que la révision mise à jour soit visible.</li>
</ol>
<div class="alert note">
<p>Si vous prévoyez d’effectuer une recherche vectorielle sur un sous-champ vectoriel, tel qu’un sous-champ « <code translate="no">ArrayOfVector</code> », créez un index pour celui-ci une fois la mise à jour réussie et avant de recharger la collection.</p>
</div>
<p>Pour les collections externes de type « <code translate="no">parquet</code> », « <code translate="no">lance-table</code> », « <code translate="no">vortex</code> » et « <code translate="no">iceberg-table</code> », l’ajout d’un champ StructArray complet n’est toujours pas pris en charge : définissez le champ StructArray dans le schéma de la collection lors de sa création. Pour plus de détails, consultez la section « <a href="/docs/fr/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">Utiliser un champ StructArray dans une collection externe</a> ».</p>
