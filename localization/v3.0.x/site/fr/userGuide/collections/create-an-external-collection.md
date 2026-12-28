---
id: create-an-external-collection.md
title: Créer une collection externeCompatible with Milvus 3.0.x
summary: >-
  Une collection externe est un type de collection de données dans Milvus qui
  permet d'accéder à des données provenant de systèmes de stockage externes ou
  de tables de bases de données, tels qu'AWS S3 et Iceberg, sans les copier dans
  Milvus. Elle fait office de couche de requête au-dessus des lacs de données
  tout en conservant la compatibilité avec les interfaces de requête de Milvus.
beta: Milvus 3.0.x
---
<h1 id="Create-an-External-Collection" class="common-anchor-header">Créer une collection externe<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Create-an-External-Collection" class="anchor-icon" translate="no">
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
    </button></h1><p>Une collection externe est un type de collection de données dans Milvus qui accède aux données provenant de systèmes de stockage externes ou de tables de bases de données, tels qu'AWS S3 et Iceberg, sans les copier dans Milvus. Elle fait office de couche de requête au-dessus des lacs de données tout en conservant la compatibilité avec les interfaces de requête de Milvus.</p>
<div class="alert note">
<p>Cette fonctionnalité nécessite Storage V3. Pour obtenir des instructions d’activation et connaître les considérations de compatibilité, consultez la section <a href="/docs/fr/storage-v3.md">Storage V3</a>.</p>
</div>
<h2 id="Overview" class="common-anchor-header">Présentation<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>Dans un pipeline de données d’IA classique, les utilisateurs ont peut-être déjà stocké leurs données au format Parquet ou dans d’autres formats sur leur système de stockage, tel qu’AWS S3. Pour permettre à Milvus d’exploiter ces données stockées en externe, les utilisateurs doivent généralement les importer dans le stockage propre à Milvus à l’aide de pipelines ETL (Extract-Transform-Load).</p>
<p>Ce workflow consistant à « apporter ses données vers Milvus » génère des données redondantes difficiles à synchroniser et alourdit la charge de maintenance technique nécessaire pour garantir la cohérence des données.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/external-collection-bring-data-to-compute.png" alt="Bring data to compute workflow" class="doc-image" id="bring-data-to-compute-workflow" /> 
   <span>Workflow « Amener les données vers le système de calcul</span> </span>» <span class="img-wrapper">
  
 </span></p>
<p>Pour résoudre ces problèmes, Milvus propose des collections externes qui vous permettent d’accéder à vos données stockées en externe depuis Milvus sans vous soucier de la synchronisation des données ni des pipelines ETL.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/external-collection-bring-compute-to-data.png" alt="Bring compute to data workflow" class="doc-image" id="bring-compute-to-data-workflow" /> 
   <span>Workflow « Amener le calcul vers les données</span> </span>» <span class="img-wrapper">
  
 </span></p>
<p>Une fois créée, une collection externe peut accéder directement à vos données et les conserver à l’emplacement même où vous les stockez. En arrière-plan, Milvus crée des fichiers de manifeste pour enregistrer les correspondances entre les métadonnées de Milvus et les lignes des fichiers de données externes. Une fois les fichiers de manifeste prêts, vous pouvez créer des index dans la collection externe comme vous le feriez dans n’importe quelle collection gérée.</p>
<p>Lorsque vos données changent, le déclenchement manuel d’une actualisation en moins d’une seconde met à jour les métadonnées, ce qui permet à Milvus de rester toujours à jour.</p>
<h2 id="Step-1-Create-schema" class="common-anchor-header">Étape 1 : Créer un schéma<button data-href="#Step-1-Create-schema" class="anchor-icon" translate="no">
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
    </button></h2><p>Comme pour la création d’une collection gérée, vous devez également créer un schéma avant de créer une collection externe. Cependant, ce schéma est légèrement différent de celui d’une collection gérée.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType

schema = MilvusClient.create_schema(
    external_source=<span class="hljs-string">&#x27;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&#x27;</span>,
    external_spec=<span class="hljs-string">&#x27;{
        &quot;format&quot;: &quot;parquet&quot;,
        &quot;extfs&quot;: {
            ...
        }
    }&#x27;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;

<span class="hljs-type">JsonObject</span> <span class="hljs-variable">externalSpec</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
externalSpec.addProperty(<span class="hljs-string">&quot;format&quot;</span>, <span class="hljs-string">&quot;parquet&quot;</span>);
externalSpec.add(<span class="hljs-string">&quot;extfs&quot;</span>, <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>());

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder()
        .externalSource(<span class="hljs-string">&quot;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&quot;</span>)
        .externalSpec(externalSpec)
        .build();
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

schema := entity.NewSchema().
    WithName(<span class="hljs-string">&quot;product_embeddings&quot;</span>).
    WithExternalSource(<span class="hljs-string">&quot;s3://my-bucket/embeddings/&quot;</span>).
    WithExternalSpec(<span class="hljs-string">`{&quot;format&quot;: &quot;parquet&quot;, &quot;extfs&quot;: { ... }}`</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-comment">// The Node.js SDK takes these values as createCollection() parameters</span>
<span class="hljs-keyword">const</span> external_source = <span class="hljs-string">&quot;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&quot;</span>;
<span class="hljs-keyword">const</span> external_spec = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>({
    <span class="hljs-attr">format</span>: <span class="hljs-string">&quot;parquet&quot;</span>,
    <span class="hljs-attr">extfs</span>: {
        <span class="hljs-comment">// ...</span>
    },
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> fields=<span class="hljs-string">&#x27;[
        {
            &quot;fieldName&quot;: &quot;product_id&quot;,
            &quot;dataType&quot;: &quot;Int64&quot;,
            &quot;isPrimary&quot;: true
        },
        {
            &quot;fieldName&quot;: &quot;embedding&quot;,
            &quot;dataType&quot;: &quot;FloatVector&quot;,
            &quot;elementTypeParams&quot;: {
                &quot;dim&quot;: &quot;768&quot;
            }
        },
        {
            &quot;fieldName&quot;: &quot;product_name&quot;,
            &quot;dataType&quot;: &quot;VarChar&quot;,
            &quot;elementTypeParams&quot;: {
                &quot;max_length&quot;: 512
            }
        }
    ]&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Pour créer le schéma d’une collection externe, vous devez spécifier l’URI des données source, le format des données et les paramètres d’authentification.</p>
<table>
   <tr>
     <th><p>Nom du paramètre</p></th>
     <th><p>Description du paramètre</p></th>
     <th><p>Exemple de valeur</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">format</code></p></td>
     <td><p>Format des données source cibles. Utilisez <code translate="no">parquet</code> pour les fichiers Parquet, <code translate="no">lance-table</code> pour un répertoire de données Lance, <code translate="no">vortex</code> pour les fichiers Vortex ou <code translate="no">iceberg-table</code> pour une table Iceberg. Pour Iceberg, <code translate="no">external_source</code> doit pointer vers le fichier JSON de métadonnées de la table.</p></td>
     <td><p><code translate="no">parquet</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">snapshot_id</code></p></td>
     <td><p>Un identifiant de snapshot valide issu des métadonnées de la table source. Pour Iceberg (<code translate="no">iceberg-table</code>), il fixe le snapshot Iceberg à lire : si on l’omet, le snapshot actuel du fichier JSON de métadonnées vers lequel pointe <code translate="no">external_source</code> est lu, et les snapshots écrits après ce fichier ne sont pas détectés automatiquement. Pour Lance (<code translate="no">lance-table</code>), il fixe une version spécifique du jeu de données Lance ; ainsi, les actualisations continuent de lire cette version même après le remplacement du jeu de données : omettez-le pour toujours lire la dernière version de Lance. Ce paramètre s’applique uniquement lorsque vous définissez <code translate="no">format</code> sur <code translate="no">iceberg-table</code> ou <code translate="no">lance-table</code>.</p></td>
     <td><p><code translate="no">473984310232959286</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs</code></p></td>
     <td><p>Paramètres du système de fichiers externe sous forme de chaîne JSON.</p></td>
     <td><p>--</p></td>
   </tr>
</table>
<p><details summary="Iceberg table example"></p>
<p>Pour une table Iceberg sur AWS S3, l’ <code translate="no">external_spec</code> suivante utilise l’authentification IAM. Le déploiement Milvus doit déjà avoir accès au fichier JSON de métadonnées ainsi qu’aux fichiers de manifeste et de données auxquels il fait référence.</p>
<p>Définissez <code translate="no">external_source</code> sur votre fichier de métadonnées, par exemple <code translate="no">s3://s3.us-west-2.amazonaws.com/my-bucket/my-table/metadata/v1.metadata.json</code>. Remplacez <code translate="no">snapshot_id</code> par un ID de snapshot existant issu de ce fichier et adaptez <code translate="no">extfs</code> à votre environnement de stockage. Si vous omettez <code translate="no">snapshot_id</code>, le snapshot actuel de ce fichier de métadonnées est lu : une actualisation avec <code translate="no">v1.metadata.json</code> ne détecte pas automatiquement un nouveau <code translate="no">v2.metadata.json</code>. Pour passer à un snapshot plus récent, pointez <code translate="no">external_source</code> vers le fichier de métadonnées le plus récent et actualisez à nouveau.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;iceberg-table&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;snapshot_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;473984310232959286&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>Pour connaître les fournisseurs de stockage pris en charge et les restrictions d’Iceberg, consultez la section <a href="/docs/fr/storage-v3.md">Stockage V3</a>.</p>
<p></details></p>
<p><details summary="Lance dataset example"></p>
<p>Pour un répertoire de jeux de données Lance sur AWS S3, définissez <code translate="no">external_source</code> sur l’URI du répertoire du jeu de données et <code translate="no">format</code> sur <code translate="no">lance-table</code>. Pour épingler une version fixe du jeu de données au lieu de toujours lire la dernière, ajoutez <code translate="no">snapshot_id</code> avec le numéro de version Lance cible.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;lance-table&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;snapshot_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;1&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">snapshot_id</code> Le numéro de version est accepté sous forme de nombre JSON ou de chaîne numérique, par exemple <code translate="no">&quot;1&quot;</code>. Après avoir actualisé la collection, vérifiez que la version épinglée est bien lue en comparant le nombre de lignes — par exemple, <code translate="no">count(*)</code> via une requête ou la statistique <code translate="no">row_count</code> de la collection — au nombre de lignes de cette version du jeu de données. Une valeur qui ne peut pas être analysée comme un entier, telle que <code translate="no">&quot;v2&quot;</code>, est rejetée : la création ou l’actualisation de la collection échoue avec une erreur « invalid-spec », au lieu de basculer silencieusement vers la dernière version. Omettez <code translate="no">snapshot_id</code> pour lire la dernière version de Lance : <code translate="no">0</code> et <code translate="no">-1</code> sont également traités comme la dernière version.</p>
<p></details></p>
<p><details summary="Authentication Options"></p>
<p>Vous disposez des options suivantes pour définir les paramètres d’authentification :</p>
<h3 id="Use-AWS-AKSK" class="common-anchor-header">Utiliser une clé d’accès (AK) et une clé secrète (SK) AWS<button data-href="#Use-AWS-AKSK" class="anchor-icon" translate="no">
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
    </button></h3><p>Cette option s’applique à MinIO auto-hébergé ou au cas où vous disposez d’un AK/SK pour votre travail.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;access_key_id&quot;</span><span class="hljs-punctuation">:</span>     <span class="hljs-string">&quot;AKIA..&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;access_key_value&quot;</span><span class="hljs-punctuation">:</span>  <span class="hljs-string">&quot;u4Lh...&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span>            <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span>    <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_virtual_host&quot;</span><span class="hljs-punctuation">:</span>  <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>Nom du paramètre</p></th>
     <th><p>Description du paramètre</p></th>
     <th><p>Exemple de valeur</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.access_key_id</code></p></td>
     <td><p>ID de la clé d'accès</p></td>
     <td><p><code translate="no">AKIA...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.access_key_value</code></p></td>
     <td><p>Valeur de la clé d'accès</p></td>
     <td><p><code translate="no">u7LH...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>ID de la région cloud</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>ID du fournisseur de cloud</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>Indique si le protocole SSL est utilisé pour établir les connexions.</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_virtual_host</code></p></td>
     <td><p>Utilisation ou non de l'hébergement virtuel pour accéder à votre compartiment.</p><p>Pour plus de détails, consultez <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html">cet article</a>.</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
</table>
<h3 id="Use-AWS-IAM" class="common-anchor-header">Utiliser AWS IAM<button data-href="#Use-AWS-IAM" class="anchor-icon" translate="no">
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
    </button></h3><p>Cette option s'applique au cas où Milvus s'exécute sur une instance EC2 ou un cluster EKS. Dans ce cas, vous n'avez pas besoin de coder en dur l'AK/SK.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;iam_endpoint&quot;</span><span class="hljs-punctuation">:</span>      <span class="hljs-string">&quot;https://sts.&lt;region&gt;.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span>            <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span>    <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>Nom du paramètre</p></th>
     <th><p>Description du paramètre</p></th>
     <th><p>Exemple de valeur</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_iam</code></p></td>
     <td><p>Indique s'il faut utiliser AWS IAM.</p><p>Définissez cette option sur « <code translate="no">"true"</code> ».</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.iam_endpoint</code></p></td>
     <td><p>Un point de terminaison AWS STS valide. </p><p>Pour plus de détails, consultez <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_region-endpoints.html">cet article</a>.</p></td>
     <td><p><code translate="no">https:&ast;//&ast;sts.&lt;region&gt;.amazonaws.com</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>ID de la région cloud</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>ID du fournisseur de cloud</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>Indique si le protocole SSL est utilisé pour établir les connexions.</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
</table>
<h3 id="Use-Milvus-global-credentials" class="common-anchor-header">Utiliser les identifiants globaux Milvus<button data-href="#Use-Milvus-global-credentials" class="anchor-icon" translate="no">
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
    </button></h3><p>Cette option s'applique lorsque vous stockez des données externes dans le compartiment Milvus et que les paramètres globaux de MinIO spécifiés dans <code translate="no">milvus.yaml</code> peuvent être utilisés directement pour accéder aux données.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage_type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;remote&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Use-IAM-Role-ARN" class="common-anchor-header">Utiliser l'ARN du rôle IAM<button data-href="#Use-IAM-Role-ARN" class="anchor-icon" translate="no">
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
    </button></h3><p>Cette option s'applique lorsque votre organisation utilise différents comptes AWS pour gérer le cluster Milvus et le compartiment contenant les fichiers de données cibles.</p>
<p>Dans ce cas, le propriétaire du compartiment doit créer un rôle IAM qui</p>
<ul>
<li><p>associe la politique « <code translate="no">AmazonS3FullAccess</code> » ou une politique plus détaillée pour l’accès au compartiment.</p></li>
<li><p>inclut une politique « <code translate="no">sts:ExternalId</code> » personnalisée dans le champ «Condition» de la politique de confiance du rôle.</p></li>
</ul>
<p>Ensuite, le propriétaire du compartiment doit vous fournir l’ARN du rôle IAM et l’identifiant externe afin que vous puissiez appeler ` <code translate="no">sts:AssumeRole</code> ` avec ces valeurs pour assumer le rôle IAM.</p>
<p>Voici un exemple de politique d’autorisation à associer au rôle IAM avec les autorisations accordées. Vous pouvez l’adapter en fonction de vos besoins.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
                <span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:GetBucketLocation&quot;</span>
            <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::SOURCE-DATA-BUCKET&quot;</span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
                <span class="hljs-string">&quot;s3:GetObject&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:DeleteObject&quot;</span>
            <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::SOURCE-DATA-BUCKET/*&quot;</span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>La politique de confiance associée au rôle IAM définit qui est autorisé à l’assumer.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Principal&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;AWS&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::ACCOUNT_RUNNING_MILVUS:root&quot;</span>
      <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;sts:AssumeRole&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Condition&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;StringEquals&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
          <span class="hljs-attr">&quot;sts:ExternalId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;YOUR_UNIQUE_EXTERNAL_ID&quot;</span>
        <span class="hljs-punctuation">}</span>
      <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>Une fois que vous avez obtenu l’ARN du rôle IAM et l’identifiant externe, vous pouvez configurer le paramètre ` <code translate="no">external_spec</code> ` comme suit :</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage_type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;remote&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;role_arn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::306787000000:role/lentitude-bucket-role&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;external_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;YOUR_UNIQUE_EXTERNAL_ID&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;load_frequency&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;900&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>Nom du paramètre</p></th>
     <th><p>Description du paramètre</p></th>
     <th><p>Exemple de valeur</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>ID du fournisseur de cloud</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>ID de la région cloud</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>Indique si le protocole SSL est utilisé pour établir des connexions.</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_iam</code></p></td>
     <td><p>Indique si AWS IAM doit être utilisé.</p><p>Pour cette option, définissez cette valeur sur « <code translate="no">"true"</code> ».</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.role_arn</code></p></td>
     <td><p>ARN du rôle IAM fourni par le propriétaire du compartiment.</p></td>
     <td><p><code translate="no">arn:aws:iam::306787000000:role/...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.external_id</code></p></td>
     <td><p>ID externe fourni par le propriétaire du compartiment.</p></td>
     <td><p>--</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.load_frequency</code></p></td>
     <td><p>Durée de vie (TTL) demandée pour les identifiants temporaires, en secondes.</p></td>
     <td><p><code translate="no">900</code></p></td>
   </tr>
</table>
<h3 id="Use-a-credential-broker" class="common-anchor-header">Utiliser un courtier d’identifiants<button data-href="#Use-a-credential-broker" class="anchor-icon" translate="no">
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
    </button></h3><p>Au lieu d’intégrer des identifiants statiques dans ` <code translate="no">external_spec</code>`, vous pouvez demander à Milvus de récupérer des identifiants de stockage à durée limitée auprès d’un service de courtier d’identifiants. Définissez ` <code translate="no">extfs.credential_endpoint</code> ` sur l’URL du point de terminaison HTTP(S) du courtier ; les identifiants qu’il renvoie sont utilisés pour accéder aux données externes, et le point de terminaison du courtier lui-même doit figurer sur la liste blanche de l’opérateur du cluster. Milvus revalide la source externe et la spécification à chaque actualisation. Une fois que l’opérateur a supprimé le point de terminaison de <code translate="no">common.security.credentialBrokerAllowedEndpoints</code> et redémarré tous les composants Milvus, les tâches d’actualisation qui réutilisent le point de terminaison enregistré échouent à la revalidation et génèrent une erreur « <code translate="no">external source/spec failed revalidation</code> ».</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;credential_endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;https://broker.example.com/token?scope=s3&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>Les paramètres requis varient selon le fournisseur de stockage :</p>
<table>
   <tr>
      <th><p>Fournisseur</p></th>
      <th><p>Paramètres requis en plus de <code translate="no">credential_endpoint</code></p></th>
      <th><p>Paramètres rejetés</p></th>
   </tr>
   <tr>
      <td><p>Compatible S3 (<code translate="no">cloud_provider</code> de <code translate="no">aws</code>, <code translate="no">aliyun</code> ou <code translate="no">tencent</code>)</p></td>
      <td><p><code translate="no">region</code>, ainsi que <code translate="no">role_arn</code> (ou <code translate="no">use_iam: "true"</code> pour que le courtier utilise sa propre identité IAM au lieu d’assumer le rôle)</p></td>
      <td><p><code translate="no">access_key_id</code>, <code translate="no">access_key_value</code>, <code translate="no">anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>GCP (<code translate="no">cloud_provider</code> ou <code translate="no">gcp</code>)</p></td>
      <td><p><code translate="no">use_iam: "true"</code> pour utiliser l'identité propre au courtier, ou <code translate="no">gcp_target_service_account</code> pour se faire passer pour un compte de service cible</p></td>
      <td><p><code translate="no">role_arn</code>, <code translate="no">access_key_id</code>, <code translate="no">access_key_value</code>, <code translate="no">external_id</code>, <code translate="no">session_name</code>, <code translate="no">anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>Azure (<code translate="no">cloud_provider</code> de <code translate="no">azure</code>, avec une URI source <code translate="no">azure://</code> )</p></td>
      <td><p><code translate="no">access_key_id</code> contenant le nom du compte de stockage, ainsi que <code translate="no">azure_client_id</code>, <code translate="no">azure_tenant_id</code> et <code translate="no">region</code>; avec <code translate="no">use_iam: "true"</code>, seul le nom du compte de stockage est requis lorsque l’URI source désigne l’autorité Azure Storage (<code translate="no">azure://&lt;authority&gt;/&lt;container&gt;/&lt;path&gt;</code>). Avec le format <code translate="no">azure://&lt;container&gt;/&lt;path&gt;</code>, <code translate="no">region</code> reste obligatoire pour permettre la résolution de l’autorité.</p></td>
      <td><p><code translate="no">access_key_value</code>, <code translate="no">role_arn</code>, <code translate="no">gcp_target_service_account</code>, <code translate="no">anonymous</code>; le courtier IAM rejette également <code translate="no">external_id</code> et <code translate="no">session_name</code></p></td>
   </tr>
</table>
<div class="alert note">
<ul>
<li>Un courtier d’identifiants n’est pas un mode d’authentification autonome : outre <code translate="no">credential_endpoint</code>, la spécification doit inclure les paramètres d’identité cloud de son fournisseur — <code translate="no">role_arn</code> ou <code translate="no">use_iam: &quot;true&quot;</code> pour les fournisseurs compatibles S3, <code translate="no">use_iam: &quot;true&quot;</code> ou <code translate="no">gcp_target_service_account</code> pour GCP, et les paramètres Azure mentionnés ci-dessus. Ces paramètres d’identité s’excluent mutuellement, ainsi qu’avec les clés d’accès/clés secrètes statiques et <code translate="no">anonymous=true</code>: un <code translate="no">external_spec</code> ne peut en utiliser qu’un seul.</li>
<li>Le paramètre facultatif <code translate="no">load_frequency</code> correspond à la durée de vie (TTL) des identifiants temporaires, exprimée en secondes. Il doit s’agir d’un nombre entier compris entre 900 et 3 600 pour les courtiers d’identifiants compatibles S3 et GCP, ainsi que pour le courtier IAM d’Azure ; le mode courtier Azure non-IAM n’impose pas cette plage.</li>
<li>L’opérateur du cluster doit ajouter le point de terminaison du courtier à la liste blanche dans ` <code translate="no">common.security.credentialBrokerAllowedEndpoints</code>`. Par défaut, cette configuration correspond à une liste vide, ce qui signifie que toutes les requêtes des courtiers d’identifiants sont refusées. Pour plus de détails, reportez-vous à <a href="/docs/fr/configure_common.md#commonsecuritycredentialBrokerAllowedEndpoints">`common.security.credentialBrokerAllowedEndpoints</a>`.</li>
</ul>
</div>
<p></details></p>
<h2 id="Step-2-Add-fields" class="common-anchor-header">Étape 2 : Ajouter des champs<button data-href="#Step-2-Add-fields" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois le schéma prêt, vous pouvez ajouter des champs comme suit :</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">schema.add_field(
    field_name=<span class="hljs-string">&quot;product_id&quot;</span>,
    datatype=DataType.INT64,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;id&quot;</span> <span class="hljs-comment"># field name in the external data file</span>
)
schema.add_field(
    field_name=<span class="hljs-string">&quot;product_name&quot;</span>,
    datatype=DataType.VARCHAR,
    max_length=<span class="hljs-number">512</span>,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;name&quot;</span>
)
schema.add_field(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    datatype=DataType.FLOAT_VECTOR,
    dim=<span class="hljs-number">768</span>,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;vector&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;product_id&quot;</span>)
        .dataType(DataType.Int64)
        .externalField(<span class="hljs-string">&quot;id&quot;</span>)
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;product_name&quot;</span>)
        .dataType(DataType.VarChar)
        .maxLength(<span class="hljs-number">512</span>)
        .externalField(<span class="hljs-string">&quot;name&quot;</span>)
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;embedding&quot;</span>)
        .dataType(DataType.FloatVector)
        .dimension(<span class="hljs-number">768</span>)
        .externalField(<span class="hljs-string">&quot;vector&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">schema = schema.
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;product_id&quot;</span>).
            WithDataType(entity.FieldTypeInt64).
            WithExternalField(<span class="hljs-string">&quot;id&quot;</span>),
    ).
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;product_name&quot;</span>).
            WithDataType(entity.FieldTypeVarChar).
            WithMaxLength(<span class="hljs-number">512</span>).
            WithExternalField(<span class="hljs-string">&quot;name&quot;</span>),
    ).
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;embedding&quot;</span>).
            WithDataType(entity.FieldTypeFloatVector).
            WithDim(<span class="hljs-number">768</span>).
            WithExternalField(<span class="hljs-string">&quot;vector&quot;</span>),
    )
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = schema
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;product_id&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;id&quot;</span>),
    )
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;product_name&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar)
            .<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">512</span>)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;name&quot;</span>),
    )
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;embedding&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::FloatVector)
            .<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">768</span>)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;vector&quot;</span>),
    );
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;product_id&quot;</span>, milvus::DataType::INT64, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;id&quot;</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;product_name&quot;</span>, milvus::DataType::VARCHAR, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">512</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;name&quot;</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;embedding&quot;</span>, milvus::DataType::FLOAT_VECTOR, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithDimension</span>(<span class="hljs-number">768</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;vector&quot;</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> schema = [
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;product_id&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;Int64&#x27;</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;id&#x27;</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;product_name&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;VarChar&#x27;</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">512</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;name&#x27;</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;embedding&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;FloatVector&#x27;</span>, <span class="hljs-attr">dim</span>: <span class="hljs-number">768</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;vector&#x27;</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> schema=<span class="hljs-string">&quot;{
    \&quot;externalSource\&quot;: \&quot;volume://my_volume/path/to/a/folder\&quot;,
    \&quot;externalSpec\&quot;: \&quot;{\\\&quot;format\\\&quot;: \\\&quot;parquet\\\&quot;}\&quot;,
    \&quot;fields\&quot;: <span class="hljs-variable">$fields</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li>Outre les champs de niveau supérieur, une collection externe peut inclure des champs StructArray dont les éléments sont lus à partir d’une colonne Struct ou d’une liste de Structs dans la source de données externe. Pour plus de détails, consultez la section <a href="/docs/fr/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">Utiliser un champ StructArray dans une collection externe</a>.</li>
<li>Le champ dynamique n’est disponible que dans les collections externes utilisant le format « <code translate="no">milvus-table</code> », où la colonne cachée « <code translate="no">$meta</code> » est fournie par l’instantané source. L’activation du champ dynamique dans une collection externe utilisant tout autre format échoue. Pour plus de détails, consultez la section « <a href="/docs/fr/enable-dynamic-field.md">Activer un champ dynamique</a> ».</li>
</ul>
</div>
<h3 id="Map-precomputed-sparse-vectors" class="common-anchor-header">Mappage de vecteurs creux précalculés<button data-href="#Map-precomputed-sparse-vectors" class="anchor-icon" translate="no">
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
    </button></h3><p>Une collection externe peut exposer un champ de vecteurs creux dont les valeurs sont précalculées dans les données source. Déclarez le champ comme « <code translate="no">SPARSE_FLOAT_VECTOR</code> » et mappez-le à la colonne source avec « <code translate="no">external_field</code> » comme vous le feriez pour n’importe quel autre champ :</p>
<pre><code translate="no" class="language-python">schema.add_field(
    field_name=<span class="hljs-string">&quot;sparse_vec&quot;</span>,
    datatype=DataType.SPARSE_FLOAT_VECTOR,
    external_field=<span class="hljs-string">&quot;sparse_vec&quot;</span> <span class="hljs-comment"># column name in the external data file</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>La colonne source peut stocker des vecteurs creux dans l’une des représentations suivantes, à condition que le format du fichier source le prenne en charge :</p>
<table>
<thead>
<tr><th>Représentation</th><th>Description</th></tr>
</thead>
<tbody>
<tr><td>Arrow <code translate="no">map&lt;index, weight&gt;</code></td><td>Une colonne Arrow Map avec des indices entiers et des poids à virgule flottante.</td></tr>
<tr><td>Arrow <code translate="no">struct&lt;indices: list&lt;I&gt;, values: list&lt;V&gt;&gt;</code></td><td>Une colonne de type Struct comportant des listes parallèles d’indices et de poids. Les listes enfants peuvent être de type « <code translate="no">list</code> » ou « <code translate="no">large_list</code> ».</td></tr>
<tr><td>Binaire</td><td>Octets bruts codant des paires index-poids consécutives de type « <code translate="no">(uint32, float32)</code> ». Une liste « <code translate="no">dim</code> » distincte n’est pas requise.</td></tr>
</tbody>
</table>
<p>Les indices (<code translate="no">I</code>) peuvent être de type <code translate="no">int32</code>, <code translate="no">uint32</code>, <code translate="no">int64</code> ou <code translate="no">uint64</code>, et les poids (<code translate="no">V</code>) peuvent être de type <code translate="no">float32</code> ou <code translate="no">float64</code>.</p>
<p>Lors de la lecture des données externes, les lignes sont normalisées selon des indices croissants sans modification des fichiers sources. Les lignes sources suivantes sont rejetées :</p>
<ul>
<li>Les lignes contenant des indices en double.</li>
<li>Les lignes dont l’indice se situe en dehors de la plage <code translate="no">[0, UINT32_MAX)</code>.</li>
<li>Les lignes dont le poids est négatif ou non fini, ou dont le poids ne tient pas dans un float32.</li>
<li>Les lignes binaires qui ne contiennent pas de paires complètes <code translate="no">(uint32, float32)</code>.</li>
</ul>
<p>La gestion des valeurs nulles est permissive au niveau des lignes entières mais stricte au sein de celles-ci : les champs pouvant prendre la valeur nulle acceptent les lignes nulles, les lignes vides restent des vecteurs clairs vides, et une structure (Struct) non nulle dont les deux listes enfants sont toutes deux nulles représente également un vecteur vide. En revanche, une structure (Struct) ne comportant qu’une seule liste enfant nulle, ou contenant des indices ou des poids nuls à l’intérieur d’une liste, est rejetée.</p>
<div class="alert note">
<ul>
<li>L’ajout d’un champ de vecteur clairsemé à une collection externe déjà créée suit les mêmes règles d’évolution de schéma que les autres champs : mappez-le avec <code translate="no">external_field</code> et actualisez la collection. Pour connaître les limites d’évolution, reportez-vous à la section <a href="/docs/fr/alter-external-collection-schema.md">Modifier le schéma d’une collection externe</a>.</li>
</ul>
</div>
<h2 id="Step-3-Create-a-collection" class="common-anchor-header">Étape 3 : Créer une collection<button data-href="#Step-3-Create-a-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois tous les champs ajoutés au schéma, vous pouvez créer la collection externe.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType
<span class="hljs-keyword">import</span> time

<span class="hljs-comment"># connect the database</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
)

client.use_database(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>
)
<span class="hljs-comment"># create the collection</span>
client.create_collection(
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>,
    schema=schema
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.*;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.GetRefreshExternalCollectionProgressReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.GetRefreshExternalCollectionProgressResp;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionJobInfo;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;
<span class="hljs-keyword">import</span> java.util.concurrent.TimeUnit;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);
client.useDatabase(<span class="hljs-string">&quot;my_database&quot;</span>);
<span class="hljs-type">CreateCollectionReq</span> <span class="hljs-variable">createReq</span> <span class="hljs-operator">=</span> CreateCollectionReq.builder()
        .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
        .collectionSchema(schema)
        .build();
client.createCollection(createReq);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;time&quot;</span>
)

ctx, cancel := context.WithCancel(context.Background())
<span class="hljs-keyword">defer</span> cancel()
milvusAddr := <span class="hljs-string">&quot;http://localhost:19530&quot;</span>
token := <span class="hljs-string">&quot;root:Milvus&quot;</span>
client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: milvusAddr,
    APIKey: token,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
err = client.UseDatabase(ctx, milvusclient.NewUseDatabaseOption(<span class="hljs-string">&quot;my_database&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;test_collection&quot;</span>, schema))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;

<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(
    &amp;ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>),
)
.<span class="hljs-keyword">await</span>?;

client.<span class="hljs-title function_ invoke__">use_database</span>(<span class="hljs-string">&quot;my_database&quot;</span>).<span class="hljs-keyword">await</span>?;

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;thread&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;chrono&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-string">&quot;root:Milvus&quot;</span>));
status = client-&gt;<span class="hljs-built_in">UseDatabase</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
    .<span class="hljs-built_in">WithCollectionSchema</span>(std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;(schema)));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({
    <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    <span class="hljs-attr">token</span>: <span class="hljs-string">&quot;root:Milvus&quot;</span>,
});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">useDatabase</span>({ <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span> });

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    schema,
    external_source,
    external_spec,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> PROJECT_ENDPOINT=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&#x27;root:Milvus&#x27;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;schema\&quot;: <span class="hljs-variable">$schema</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-4-Create-indexes" class="common-anchor-header">Étape 4 : Créer des index<button data-href="#Step-4-Create-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>Vous pouvez créer des index pour les champs de la collection externe comme vous le feriez pour les collections gérées.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
<span class="hljs-comment"># Add indexes</span>
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>
)
index_params.add_index(
    field_name=<span class="hljs-string">&quot;product_name&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>
)
client.create_index(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>,
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>,
    index_params=index_params
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParamForIdField</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;product_name&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .build();
<span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParamForVectorField</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;embedding&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
List&lt;IndexParam&gt; indexParams = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
indexParams.add(indexParamForIdField);
indexParams.add(indexParamForVectorField);
<span class="hljs-type">CreateIndexReq</span> <span class="hljs-variable">createIndexReq</span> <span class="hljs-operator">=</span> CreateIndexReq.builder()
        .databaseName(<span class="hljs-string">&quot;my_database&quot;</span>)
        .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
        .indexParams(indexParams)
        .build();
client.createIndex(createIndexReq);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">collectionName := <span class="hljs-string">&quot;test_collection&quot;</span>

indexTask, err := client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;embedding&quot;</span>, index.NewAutoIndex(entity.COSINE)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}
err = indexTask.Await(ctx)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}

_, err = client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;product_name&quot;</span>, index.NewAutoIndex(entity.L2)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client
    .<span class="hljs-title function_ invoke__">create_index</span>(
        CreateIndexRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">index_param</span>(
                IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;embedding&quot;</span>)
                    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex)
                    .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::Cosine),
            )
            .<span class="hljs-title function_ invoke__">index_param</span>(
                IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;product_name&quot;</span>)
                    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex),
            )
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">milvus::CreateIndexRequest indexRequest;
indexRequest.<span class="hljs-built_in">WithDatabaseName</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
indexRequest.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>);
indexRequest.<span class="hljs-built_in">AddIndex</span>(milvus::<span class="hljs-built_in">IndexDesc</span>(<span class="hljs-string">&quot;embedding&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE));
indexRequest.<span class="hljs-built_in">AddIndex</span>(milvus::<span class="hljs-built_in">IndexDesc</span>(<span class="hljs-string">&quot;product_name&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::AUTOINDEX));
status = client-&gt;<span class="hljs-built_in">CreateIndex</span>(indexRequest);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript">client.<span class="hljs-title function_">createIndex</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;product_name&quot;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;AUTOINDEX&quot;</span>
})
client.<span class="hljs-title function_">createIndex</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;embedding&quot;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&quot;COSINE&quot;</span>
})
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> indexParams=<span class="hljs-string">&#x27;[
        {
            &quot;fieldName&quot;: &quot;embedding&quot;,
            &quot;metricType&quot;: &quot;COSINE&quot;,
            &quot;indexName&quot;: &quot;embedding&quot;,
            &quot;indexType&quot;: &quot;AUTOINDEX&quot;
        },
        {
            &quot;fieldName&quot;: &quot;product_name&quot;,
            &quot;indexName&quot;: &quot;product_name&quot;,
            &quot;indexType&quot;: &quot;AUTOINDEX&quot;
        }
    ]&#x27;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/indexes/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;indexParams\&quot;: <span class="hljs-variable">$indexParams</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-5-Refresh-data" class="common-anchor-header">Étape 5 : Actualiser les données<button data-href="#Step-5-Refresh-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois la collection prête, actualisez-la pour créer les métadonnées et les index de vos données.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">job_id = client.refresh_external_collection(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>,
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>
)
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    progress = client.get_refresh_external_collection_progress(job_id=job_id)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  <span class="hljs-subst">{progress.state}</span>: <span class="hljs-subst">{progress.progress}</span>%&quot;</span>)
    <span class="hljs-keyword">if</span> progress.state == <span class="hljs-string">&quot;RefreshCompleted&quot;</span>:
        elapsed = progress.end_time - progress.start_time
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Completed in <span class="hljs-subst">{elapsed}</span>ms&quot;</span>)
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">elif</span> progress.state == <span class="hljs-string">&quot;RefreshFailed&quot;</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Failed: <span class="hljs-subst">{progress.reason}</span>&quot;</span>)
        <span class="hljs-keyword">break</span>
    time.sleep(<span class="hljs-number">2</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">RefreshExternalCollectionResp</span> <span class="hljs-variable">refreshResp</span> <span class="hljs-operator">=</span> client.refreshExternalCollection(
        RefreshExternalCollectionReq.builder()
                .databaseName(<span class="hljs-string">&quot;my_database&quot;</span>)
                .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
                .build());

<span class="hljs-type">long</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> refreshResp.getJobId();

<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    <span class="hljs-type">GetRefreshExternalCollectionProgressResp</span> <span class="hljs-variable">resp</span> <span class="hljs-operator">=</span> client.getRefreshExternalCollectionProgress(
            GetRefreshExternalCollectionProgressReq.builder()
                    .jobId(jobId)
                    .build());
    <span class="hljs-type">RefreshExternalCollectionJobInfo</span> <span class="hljs-variable">jobInfo</span> <span class="hljs-operator">=</span> resp.getJobInfo();
    <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;RefreshCompleted&quot;</span>.equals(jobInfo.getState())) {
        <span class="hljs-type">long</span> <span class="hljs-variable">elapsed</span> <span class="hljs-operator">=</span> jobInfo.getEndTime() - jobInfo.getStartTime();
        System.out.printf(<span class="hljs-string">&quot;  Refresh completed in %dms%n&quot;</span>, elapsed);
        <span class="hljs-keyword">break</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;RefreshFailed&quot;</span>.equals(jobInfo.getState())) {
        System.out.printf(<span class="hljs-string">&quot;  Refresh failed: %s%n&quot;</span>, jobInfo.getReason());
    }
    TimeUnit.SECONDS.sleep(<span class="hljs-number">2</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">refreshResult, err := client.RefreshExternalCollection(ctx,
    milvusclient.NewRefreshExternalCollectionOption(<span class="hljs-string">&quot;test_collection&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
jobID := refreshResult.JobID
<span class="hljs-keyword">for</span> {
    progress, err := client.GetRefreshExternalCollectionProgress(ctx,
        milvusclient.NewGetRefreshExternalCollectionProgressOption(jobID))
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
        fmt.Println(err.Error())
        <span class="hljs-comment">// handle error</span>
    }
    fmt.Printf(<span class="hljs-string">&quot;State: %s\n&quot;</span>, progress.State)
    <span class="hljs-keyword">if</span> progress.State == entity.RefreshStateCompleted {
        fmt.Println(<span class="hljs-string">&quot;Refresh completed!&quot;</span>)
        <span class="hljs-keyword">break</span>
    }
    <span class="hljs-keyword">if</span> progress.State == entity.RefreshStateFailed {
        fmt.Printf(<span class="hljs-string">&quot;Refresh failed: %s\n&quot;</span>, progress.Reason)
        <span class="hljs-keyword">break</span>
    }
    time.Sleep(<span class="hljs-number">2</span> * time.Second)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">refresh</span> = client
    .<span class="hljs-title function_ invoke__">refresh_external_collection</span>(
        RefreshExternalCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">database_name</span>(<span class="hljs-string">&quot;my_database&quot;</span>)
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<span class="hljs-keyword">loop</span> {
    <span class="hljs-keyword">let</span> <span class="hljs-variable">progress</span> = client
        .<span class="hljs-title function_ invoke__">get_refresh_external_collection_progress</span>(
            GetRefreshExternalCollectionProgressRequest::<span class="hljs-title function_ invoke__">builder</span>()
                .<span class="hljs-title function_ invoke__">job_id</span>(refresh.<span class="hljs-title function_ invoke__">job_id</span>())
                .<span class="hljs-title function_ invoke__">build</span>()?,
        )
        .<span class="hljs-keyword">await</span>?;
    <span class="hljs-keyword">let</span> <span class="hljs-variable">job_info</span> = progress.<span class="hljs-title function_ invoke__">job_info</span>();
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  {}: {}%&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_state</span>().<span class="hljs-title function_ invoke__">as_str</span>(), job_info.<span class="hljs-title function_ invoke__">get_progress</span>());
    <span class="hljs-keyword">match</span> job_info.<span class="hljs-title function_ invoke__">get_state</span>() {
        RefreshExternalCollectionStateCode::Completed =&gt; {
            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  Completed in {}ms&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_end_time</span>() - job_info.<span class="hljs-title function_ invoke__">get_start_time</span>());
            <span class="hljs-keyword">break</span>;
        }
        RefreshExternalCollectionStateCode::Failed =&gt; {
            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  Failed: {}&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_reason</span>());
            <span class="hljs-keyword">break</span>;
        }
        _ =&gt; tokio::time::<span class="hljs-title function_ invoke__">sleep</span>(std::time::Duration::<span class="hljs-title function_ invoke__">from_secs</span>(<span class="hljs-number">2</span>)).<span class="hljs-keyword">await</span>,
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">milvus::RefreshExternalCollectionRequest refreshRequest;
refreshRequest.<span class="hljs-built_in">WithDatabaseName</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
refreshRequest.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>);
milvus::RefreshExternalCollectionResponse refreshResponse;
status = client-&gt;<span class="hljs-built_in">RefreshExternalCollection</span>(refreshRequest, refreshResponse);
<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    milvus::GetRefreshExternalCollectionProgressRequest progressRequest;
    progressRequest.<span class="hljs-built_in">WithJobID</span>(refreshResponse.<span class="hljs-built_in">JobID</span>());
    milvus::GetRefreshExternalCollectionProgressResponse progressResponse;
    status = client-&gt;<span class="hljs-built_in">GetRefreshExternalCollectionProgress</span>(progressRequest, progressResponse);
    <span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; jobInfo = progressResponse.<span class="hljs-built_in">JobInfo</span>();
    std::cout &lt;&lt; <span class="hljs-string">&quot;  progress: &quot;</span> &lt;&lt; jobInfo.<span class="hljs-built_in">Progress</span>() &lt;&lt; <span class="hljs-string">&quot;%&quot;</span> &lt;&lt; std::endl;
    <span class="hljs-keyword">if</span> (jobInfo.<span class="hljs-built_in">State</span>() == milvus::RefreshExternalCollectionStateCode::COMPLETED) {
        std::cout &lt;&lt; <span class="hljs-string">&quot;  Completed in &quot;</span> &lt;&lt; (jobInfo.<span class="hljs-built_in">EndTime</span>() - jobInfo.<span class="hljs-built_in">StartTime</span>()) &lt;&lt; <span class="hljs-string">&quot;ms&quot;</span> &lt;&lt; std::endl;
        <span class="hljs-keyword">break</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (jobInfo.<span class="hljs-built_in">State</span>() == milvus::RefreshExternalCollectionStateCode::FAILED) {
        std::cout &lt;&lt; <span class="hljs-string">&quot;  Failed: &quot;</span> &lt;&lt; jobInfo.<span class="hljs-built_in">Reason</span>() &lt;&lt; std::endl;
        <span class="hljs-keyword">break</span>;
    }
    std::this_thread::<span class="hljs-built_in">sleep_for</span>(std::chrono::<span class="hljs-built_in">seconds</span>(<span class="hljs-number">2</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> job = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">refreshExternalCollection</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
});
<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    <span class="hljs-keyword">const</span> progress = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">getRefreshExternalCollectionProgress</span>({ <span class="hljs-attr">job_id</span>: job.<span class="hljs-property">job_id</span> });
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`<span class="hljs-subst">${progress.job_info.state}</span>: <span class="hljs-subst">${progress.job_info.progress}</span>%`</span>);
    <span class="hljs-keyword">if</span> (progress.<span class="hljs-property">job_info</span>.<span class="hljs-property">state</span> === <span class="hljs-string">&quot;RefreshCompleted&quot;</span> || progress.<span class="hljs-property">job_info</span>.<span class="hljs-property">state</span> === <span class="hljs-string">&quot;RefreshFailed&quot;</span>) <span class="hljs-keyword">break</span>;
    <span class="hljs-keyword">await</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>(<span class="hljs-function">(<span class="hljs-params">resolve</span>) =&gt;</span> <span class="hljs-built_in">setTimeout</span>(resolve, <span class="hljs-number">2000</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/jobs/external_collection/refresh&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;externalSource\&quot;: \&quot;volume://my_volume/path/to/a/folder\&quot;,
    \&quot;externalSpec\&quot;: \&quot;{\\\&quot;format\\\&quot;: \\\&quot;parquet\\\&quot;}\&quot;
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>L'opération d'actualisation est asynchrone ; vous devez donc mettre en place une boucle pour surveiller sa progression.</p>
<div class="alert note">
<ul>
<li><p>L'opération d'actualisation analyse les métadonnées des fichiers de données et génère les fichiers de manifeste en conséquence. Elle prend généralement entre 150 et 250 ms.</p></li>
<li><p>Les fichiers de manifeste enregistrent le mappage entre les métadonnées dans Milvus et les lignes des fichiers externes.</p></li>
<li><p>En cas de mise à jour de vos données sources, vous devez relancer manuellement l’opération de rafraîchissement pour maintenir Milvus à jour.</p></li>
<li><p>Une opération de rafraîchissement nécessitant la suppression de toutes les métadonnées actives sans aucune insertion entraîne un refus.</p></li>
</ul>
</div>
<h2 id="Next-steps" class="common-anchor-header">Étapes suivantes<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois la collection externe actualisée, vous pouvez charger et valider la collection, puis effectuer des recherches de similarité et des requêtes dans la collection externe comme vous le feriez dans n’importe quelle collection gérée, à cette exception près que les collections stockées dans une base de données pour le calcul à la demande doivent être associées à un cluster à la demande pour les recherches et les requêtes.</p>
<p>Avant d’effectuer des opérations DQL, telles que la recherche, la requête, la récupération et la recherche hybride, vous devez créer une session pour associer les ressources de calcul d’un cluster à la demande.</p>
<p>Si la source de données externe contient ultérieurement un autre champ que vous souhaitez exposer dans Milvus, ajoutez un champ au schéma de la collection externe et actualisez à nouveau la collection externe. Pour plus de détails, reportez-vous à la section <a href="/docs/fr/alter-external-collection-schema.md">Modifier le schéma d’une collection externe</a>.</p>
