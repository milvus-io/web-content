---
id: import-data.md
order: 1
title: Importer des données
summary: Cette page explique la procédure à suivre pour importer les données préparées.
---
<h1 id="Import-data" class="common-anchor-header">Importer des données<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>Cette page présente la procédure à suivre pour importer les données préparées.</p>
<h2 id="Before-you-start" class="common-anchor-header">Avant de commencer<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>Vous avez déjà préparé vos données et les avez mises à la disposition de Milvus de l'une des manières suivantes :</p>
<ul>
<li><p>En les plaçant dans le compartiment Milvus.</p>
<p>Si ce n'est pas le cas, vous devez d'abord utiliser <strong>RemoteBulkWriter</strong> pour préparer vos données, puis vous assurer que les données préparées ont bien été transférées vers le compartiment Milvus sur l'instance MinIO lancée en même temps que votre instance Milvus. Pour plus de détails, consultez la section <a href="/docs/fr/prepare-source-data.md">Préparer les données source</a>.</p></li>
<li><p>Conservez-les dans un compartiment externe compatible S3 et laissez la tâche d’importation les lire directement.</p>
<p>Une importation en masse classique peut lire des fichiers JSON, JSONL, CSV, Parquet et NumPy directement à partir d’un compartiment externe compatible S3 à l’aide des options d’importation « <code translate="no">storage.*</code> » (par requête), sans avoir à copier au préalable les fichiers dans le compartiment Milvus. Pour plus de détails, consultez la section « <a href="#Import-from-an-external-S3-compatible-bucket">Importation à partir d’un compartiment externe compatible S3</a> ».</p></li>
</ul></li>
<li><p>Vous avez déjà créé une collection avec le schéma que vous utilisez pour préparer vos données. Si ce n’est pas le cas, consultez la section « <a href="/docs/fr/manage-collections.md">Gérer les collections</a> ».</p></li>
</ul>
<div class="language-python">
<p>L'extrait de code suivant crée une collection simple avec le schéma indiqué. Pour plus d’informations sur les paramètres, consultez <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> et <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> dans la documentation de référence du SDK.</p>
</div>
<div class="language-java">
<p>L'extrait de code suivant crée une collection simple avec le schéma indiqué. Pour plus d’informations sur les paramètres, consultez <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> dans la documentation de référence du SDK.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">Importation de données<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Si votre pipeline est susceptible de réessayer une requête d’importation ayant échoué ou ayant expiré, attribuez au job une clé d’idempotence ; voir <a href="/docs/fr/idempotent-import.md">Importation en masse idempotente</a>.</p>
<p>Pour importer les données préparées, vous devez créer une tâche d’importation comme suit :</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Le corps de la requête contient deux champs :</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>Le nom de la collection cible.</p></li>
<li><p><code translate="no">files</code></p>
<p>Une liste de listes de chemins d’accès aux fichiers, relatifs au chemin racine du compartiment Milvus sur l’instance MinIO démarrée en même temps que votre instance Milvus. Les sous-listes possibles sont les suivantes :</p>
<ul>
<li><p><strong>Fichiers JSON</strong></p>
<p>Si le fichier préparé est au format JSON, <strong>chaque sous-liste doit contenir le chemin d’accès à un seul fichier JSON préparé</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Fichiers Parquet</strong></p>
<p>Si le fichier préparé est au format Parquet, <strong>chaque sous-liste doit contenir le chemin d'accès à un seul fichier Parquet préparé</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>Le résultat possible est le suivant :</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">Importation depuis un compartiment externe compatible S3<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>Au lieu de copier des fichiers dans le compartiment Milvus, vous pouvez pointer une tâche d’importation directement vers un compartiment externe compatible S3 en transmettant des options d’ <code translate="no">storage.*</code> s dans la carte « <code translate="no">options</code> » du corps de la requête. La tâche d’importation dispose alors d’une connexion source dédiée : tous les fichiers de données sont lus à partir du compartiment source que vous spécifiez, tandis que les segments, les index, les fichiers intermédiaires et les résultats de l’importation sont toujours écrits dans le stockage configuré du cluster.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>Option</th><th>Condition requise / valeur par défaut</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>Facultatif. Seul <code translate="no">remote</code> est pris en charge ; il s’agit de la valeur par défaut.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>Obligatoire. Un hôte ou une adresse <code translate="no">host:port</code>, sans schéma, identifiants, chemin d’accès, requête ni fragment, par exemple <code translate="no">s3.us-east-1.amazonaws.com</code>.</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>Obligatoire. Un nom de compartiment S3 valide.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>Obligatoire. Clé d'accès statique du compartiment source.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>Obligatoire. Clé secrète statique correspondant à la clé d'accès.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>Booléen facultatif, <code translate="no">true</code> par défaut.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>Facultatif. S'il est omis, la détection de la région via le SDK de stockage s'applique.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>Booléen facultatif, valeur par défaut : « <code translate="no">false</code> ».</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>Les noms d’options sont sensibles à la casse. La fourniture de toute option « <code translate="no">storage.*</code> » nécessite une configuration source complète et autonome : la source n’hérite jamais des identifiants du cluster, des paramètres IAM, du compartiment ou du chemin racine. Les options manquantes, en double, inconnues ou mal formées entraînent l’échec de la requête avant la planification de la tâche.</li>
<li><code translate="no">files</code> sont des clés d’objet complètes <strong>par rapport au compartiment source</strong>, telles que <code translate="no">exports/part-000.parquet</code>. Les préfixes <code translate="no">/</code> et les schémas URI (<code translate="no">s3://</code>, <code translate="no">https://</code>) sont rejetés, et les clés sont transmises au compartiment source telles quelles : aucun chemin racine n’est ajouté au début, et les composants « point » ou les séparateurs répétés ne sont pas normalisés. Les clés contenant des deux-points restent valides.</li>
<li>Les autorisations de lecture d’objets (GET/HEAD) sont suffisantes lorsque l’ <code translate="no">storage.region</code> est fournie ; une région omise peut nécessiter la découverte de l’emplacement du compartiment. L’importation lit uniquement à partir du compartiment source — une défaillance de la source n’entraîne jamais le recours à la lecture du compartiment Milvus.</li>
<li><code translate="no">storage.*</code> Les valeurs, y compris les identifiants d’authentification, sont masquées dans les journaux et supprimées de la tâche d’importation une fois celle-ci terminée.</li>
</ul>
</div>
<p><strong>Limitations des importations à partir de compartiments externes</strong></p>
<ul>
<li><code translate="no">storage.*</code> Les options ne sont prises en charge que pour les importations de fichiers classiques (JSON, JSONL, CSV, Parquet, NumPy). Elles ne peuvent pas être combinées avec des restaurations de sauvegardes, des importations à partir d’instantanés ou des importations de segments en mode « suppression uniquement ».</li>
<li>Les importations à partir de compartiments externes sont rejetées sur un cluster présentant une topologie de réplication (CDC), même lorsque les importations classiques sur les clusters de réplication sont activées avec validation manuelle.</li>
<li>Tous les proxys, coordinateurs et workers d’importation du cluster doivent être mis à niveau vers une version prenant en charge ces options avant que vous puissiez les utiliser. Les workers plus anciens ignorent silencieusement les options inconnues et lisent à la place à partir du stockage du cluster.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> paramètres<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> est un simple wrapper autour de ` <code translate="no">POST /v2/vectordb/jobs/import/create</code>`. Au-delà de l’
exemple ci-dessus, il expose les paramètres suivants (PyMilvus 2.6 et versions ultérieures).</p>
<table>
<thead>
<tr><th>Paramètre</th><th>Type</th><th>Description</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>Adresse du serveur, par exemple <code translate="no">http://127.0.0.1:19530</code> ou <code translate="no">https://api.cloud.zilliz.com</code>.</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>Collection cible.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>Base de données cible. Envoyée sous forme d’en-tête « <code translate="no">DB-Name</code> » pour le RBAC.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>Fichiers déjà disponibles pour l’instance Milvus, par exemple sur MinIO. Il s’agit de <strong>chemins d’accès côté serveur, et non d’URL d’objets</strong>. Chaque sous-liste correspond à un fichier JSON ou Parquet, ou à un ensemble de fichiers NumPy. Lorsque <code translate="no">options</code> contient des paramètres de source de type <code translate="no">storage.*</code>, chaque entrée est alors une clé d’objet relative au compartiment source externe ; voir <a href="#Import-from-an-external-S3-compatible-bucket">Importation depuis un compartiment externe compatible S3</a>.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>Partition cible. Transmise via des arguments clés supplémentaires plutôt que via un paramètre déclaré, elle peut donc facilement passer inaperçue dans la signature. Laissez ce champ vide pour les collections utilisant une clé de partition.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>URL d’objet unique sur un stockage d’objets dans le cloud. Remplacée par <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>URL d’objets sur le stockage d’objets dans le cloud, par exemple <code translate="no">s3://bucket/prefix/1.parquet</code>. Chaque sous-liste correspond à un objet ou à un préfixe se terminant par <code translate="no">/</code>. Utilisez cette option <strong>à la place de</strong> <code translate="no">files</code>; il s’agit de deux modes de transport différents, et non de synonymes.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>ID du cluster Zilliz Cloud.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>ID de projet Zilliz Cloud, pour les bases de données de projet.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>Région de la base de données du projet.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>Clé API, ou <code translate="no">username:password</code> pour une instance auto-hébergée.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td>Identifiants de stockage d’objets pour <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>Jeton de session pour les identifiants de stockage d'objets à court terme.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>Volume Zilliz Cloud à partir duquel effectuer l’importation. Nécessite <code translate="no">data_paths</code>.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td>Chemins d’accès à l’intérieur de <code translate="no">volume_name</code>. Chaque sous-liste correspond à un fichier ou à un préfixe se terminant par <code translate="no">/</code>.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> ou <code translate="no">str</code></td><td>Vérifier le certificat TLS du serveur ; <code translate="no">True</code> par défaut. Une chaîne de caractères est traitée comme un chemin d’accès au bundle CA.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> ou <code translate="no">tuple</code></td><td>Certificat client pour le TLS mutuel : un chemin d’accès à un fichier, ou une paire <code translate="no">('cert', 'key')</code>.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>En-têtes HTTP supplémentaires fusionnés dans la requête ; les valeurs de l’appelant prévalent. À utiliser pour envoyer une clé d’idempotence, par exemple <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code>; voir <a href="/docs/fr/idempotent-import.md">Importation en masse idempotente</a>.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>Options d’importation supplémentaires transmises au serveur dans le corps de la requête, telles que ` <code translate="no">auto_commit</code>`, ou les clés ` <code translate="no">storage.*</code> ` qui lisent les fichiers source à partir d’un compartiment externe compatible S3 ; voir <a href="#Import-from-an-external-S3-compatible-bucket">Importation à partir d’un compartiment externe compatible S3</a>.</td></tr>
</tbody>
</table>
<p>Tous les arguments clés restants sont transmis à <code translate="no">requests.post</code>; ainsi, <code translate="no">timeout</code> et <code translate="no">proxies</code>
fonctionnent de la même manière que sur ce site. Le wrapper envoie par défaut un délai d’expiration de 20 secondes.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">Importations à partir d’instantanés dans la réplication CDC<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>Les importations basées sur des instantanés prennent en charge une option supplémentaire qui tronque la fin de l’instantané au point de vidage par canal du cluster source, afin que la relecture CDC ne la duplique pas. Les importations basées sur des instantanés vers une collection existante font partie des outils de sauvegarde et de restauration plutôt que du flux d’importation standard ; pour plus de détails, consultez la <a href="/docs/fr/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">documentation Milvus CDC</a>.</p>
<h2 id="Check-import-progress" class="common-anchor-header">Vérifier la progression de l’importation<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois que vous disposez d’un identifiant de tâche d’importation, vous pouvez vérifier la progression de l’importation comme suit :</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>La réponse possible est la suivante :</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">Lister les tâches d’importation<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Vous pouvez lister toutes les tâches d'importation relatives à une collection spécifique comme suit :</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Les valeurs possibles sont les suivantes :</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Limitations" class="common-anchor-header">Restrictions<button data-href="#Limitations" class="anchor-icon" translate="no">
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
<li><p>La taille de chaque fichier d'importation ne doit pas dépasser <strong>16 Go</strong>.</p></li>
<li><p>Le nombre maximal de fichiers par requête d'importation ne doit pas dépasser <strong>1 024</strong>. Chaque requête d'importation peut contenir au maximum 16 Go par fichier * 1 024 fichiers = 16 To de données.</p></li>
<li><p>Le nombre maximal de demandes d'importation simultanées est limité à <strong>1 024</strong>.</p></li>
</ul>
<ul>
<li><p>Un seul nom de partition peut être spécifié dans une requête d'importation. Si aucun nom de partition n'est spécifié, les données seront insérées dans la partition par défaut. De plus, vous ne pouvez pas définir de nom de partition dans la requête d'importation si vous avez défini la clé de partition dans la collection cible.</p></li>
<li><p>Les options d’ <code translate="no">storage.*</code> s qui lisent les fichiers source à partir d’un compartiment externe s’appliquent uniquement aux importations de fichiers classiques. Elles ne peuvent pas être combinées avec des restaurations de sauvegarde, des importations basées sur des instantanés, des importations de segments en « suppression seule » ou des topologies de réplication (CDC). Pour plus de détails, reportez-vous à <a href="#Import-from-an-external-S3-compatible-bucket">la section Importation à partir d’un compartiment externe compatible S3</a>.</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">Contraintes<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>Avant d’importer des données, assurez-vous d’avoir pris connaissance des contraintes liées aux comportements suivants de Milvus :</p>
<ul>
<li><p>Contraintes relatives au comportement « Load » :</p>
<ul>
<li>Si une collection a déjà été chargée avant une importation, vous pouvez utiliser la fonction « <code translate="no">refresh_load</code> » pour charger les données nouvellement importées une fois l’importation terminée.</li>
</ul></li>
<li><p>Contraintes relatives aux comportements de requête et de recherche :</p>
<ul>
<li><p>Tant que le statut de la tâche d’importation n’est pas « <strong>Terminé »</strong>, les données nouvellement importées ne seront pas prises en compte dans les requêtes et les recherches.</p></li>
<li><p>Une fois que le statut de la tâche est « <strong>Terminé</strong> »,</p>
<ul>
<li><p>si la collection n'est pas chargée, vous pouvez utiliser la fonction ` <code translate="no">load</code> ` pour charger les données nouvellement importées.</p></li>
<li><p>Si la collection est déjà chargée, vous pouvez appeler la fonction ` <code translate="no">load(is_refresh=True)</code> ` pour charger les données importées.</p></li>
</ul></li>
</ul></li>
<li><p>Contraintes relatives au comportement de suppression :</p>
<ul>
<li><p>Tant que le statut de la tâche d’importation n’est pas « <strong>Terminé »</strong>, la suppression n’est pas garantie et peut aboutir ou non.</p></li>
<li><p>La suppression effectuée une fois que le statut de la tâche est « <strong>Terminé</strong> » est garantie de réussir.</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">Recommandations<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>Nous vous recommandons vivement d’utiliser la fonctionnalité d’importation multi-fichiers, qui vous permet de télécharger plusieurs fichiers en une seule requête. Cette méthode simplifie non seulement le processus d’importation, mais améliore également considérablement ses performances. Par ailleurs, en regroupant vos téléchargements, vous pouvez réduire le temps consacré à la gestion des données et optimiser votre flux de travail.</p>
