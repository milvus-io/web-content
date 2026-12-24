---
id: rerank-with-xgboost.md
title: Réclassement avec XGBoostCompatible with Milvus 3.0.0+
summary: >-
  Enregistrez un modèle UBJ XGBoost entraîné en tant que ressource de fichier et
  utilisez-le dans une chaîne de fonctions pour reclasser les candidats de
  recherche sur QueryNode.
beta: Milvus 3.0.0+
---
<h1 id="Rerank-with-XGBoost" class="common-anchor-header">Réclassement avec XGBoost<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Rerank-with-XGBoost" class="anchor-icon" translate="no">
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
    </button></h1><p>Les pipelines de recommandation et d’apprentissage du classement sélectionnent souvent des candidats en fonction de la similarité de leurs vecteurs, puis les notent à l’aide d’un modèle d’arbre de décision tabulaire à gradient boosté, sur la base de caractéristiques métier scalaires telles que le prix, le taux de clics ou la popularité. Grâce à Function Chain, Milvus évalue votre modèle XGBoost entraîné directement au sein de QueryNode pendant la recherche, évitant ainsi une nouvelle requête externe et un aller-retour pour le reclassement.</p>
<p>Ce guide explique comment exporter un modèle XGBoost au format UBJ, l’enregistrer en tant que <a href="/docs/fr/manage-file-resources.md">ressource de fichier</a> et l’utiliser pour reclasser les résultats de recherche.</p>
<h2 id="Limits" class="common-anchor-header">Contraintes<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Avant de déployer un modèle XGBoost pour le reclassement via Function Chain, vérifiez que votre modèle et votre schéma respectent les contraintes suivantes :</p>
<ul>
<li><strong>Format du modèle</strong>: Universal Binary JSON (<strong>UBJ</strong>, <code translate="no">.ubj</code>) uniquement. Les formats JSON et binaires XGBoost hérités ne sont pas pris en charge.</li>
<li><strong>Booster et arbres</strong>: prise en charge exclusive de <code translate="no">gbtree</code> avec des divisions de caractéristiques de type « <code translate="no">num_parallel_tree=1</code> » et « numeric ». Les divisions catégorielles, <code translate="no">gblinear</code> et <code translate="no">dart</code> sont rejetées.</li>
<li><strong>Objectifs pris en charge</strong>: Prise en charge de « <code translate="no">reg:squarederror</code> » et « <code translate="no">binary:logistic</code> » uniquement.</li>
<li><strong>Champs de caractéristiques</strong>: champs scalaires numériques positionnels uniquement (<code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code>, <code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code>). Le nombre et l’ordre des arguments doivent correspondre à ceux du modèle entraîné. Les arguments littéraux ne sont pas pris en charge. <code translate="no">NULL</code> Les valeurs des caractéristiques sont considérées comme manquantes (<code translate="no">NaN</code>) et suivent la direction de division par défaut entraînée pour chaque nœud.</li>
<li><strong>Disponibilité de l’étape</strong>: « <code translate="no">fn.xgboost(...)</code> » s’exécute sur <code translate="no">L0_RERANK</code> (évaluation par segment sur QueryNode) et n’est pas disponible sur <code translate="no">L2_RERANK</code> car Proxy ne synchronise pas les ressources de fichiers. Si vous découvrez les étapes L0, L1 et L2, consultez <a href="/docs/fr/function-chain-overview.md">la présentation de la chaîne de fonctions</a>.</li>
</ul>
<h2 id="Prerequisites" class="common-anchor-header">Prérequis<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Préparez la configuration suivante pour l’exportation et l’enregistrement du fichier de modèle :</p>
<ul>
<li>Un stockage d’objets distant configuré pour <a href="/docs/fr/manage-file-resources.md">les ressources de fichiers</a>, ainsi que le nom de votre compartiment et le préfixe <code translate="no">rootPath</code> (par exemple, <code translate="no">minio.bucketName</code> et <code translate="no">minio.rootPath</code>).</li>
<li>Les paquets Python permettant d’entraîner un modèle UBJ d’exemple, de le télécharger vers S3/MinIO et d’appeler le SDK client :</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus xgboost minio numpy
<button class="copy-code-btn"></button></code></pre>
<h2 id="Train-and-export-a-UBJ-model" class="common-anchor-header">Entraîner et exporter un modèle UBJ<button data-href="#Train-and-export-a-UBJ-model" class="anchor-icon" translate="no">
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
    </button></h2><p>Entraînez un petit modèle XGBoost d’ <code translate="no">binary:logistic</code> sur deux caractéristiques numériques (<code translate="no">price_score</code> et <code translate="no">popularity</code>) et enregistrez-le au format <code translate="no">.ubj</code>. L’ordre des caractéristiques utilisé pendant l’entraînement (<code translate="no">[price_score, popularity]</code>) définit l’ordre de position exact que vous transmettez à <code translate="no">fn.xgboost(...)</code> au moment de la recherche :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">import</span> xgboost <span class="hljs-keyword">as</span> xgb

X_train = np.array(
    [
        [<span class="hljs-number">0.10</span>, <span class="hljs-number">0.15</span>],
        [<span class="hljs-number">0.20</span>, <span class="hljs-number">0.25</span>],
        [<span class="hljs-number">0.35</span>, <span class="hljs-number">0.20</span>],
        [<span class="hljs-number">0.45</span>, <span class="hljs-number">0.70</span>],
        [<span class="hljs-number">0.65</span>, <span class="hljs-number">0.35</span>],
        [<span class="hljs-number">0.72</span>, <span class="hljs-number">0.68</span>],
        [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.85</span>],
        [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.92</span>],
    ],
    dtype=np.float32,
)
y_train = np.array([<span class="hljs-number">0.0</span>, <span class="hljs-number">0.0</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>, <span class="hljs-number">0.95</span>, <span class="hljs-number">1.0</span>], dtype=np.float32)

dtrain = xgb.DMatrix(X_train, label=y_train)
booster = xgb.train(
    params={
        <span class="hljs-string">&quot;booster&quot;</span>: <span class="hljs-string">&quot;gbtree&quot;</span>,
        <span class="hljs-string">&quot;objective&quot;</span>: <span class="hljs-string">&quot;binary:logistic&quot;</span>,
        <span class="hljs-string">&quot;max_depth&quot;</span>: <span class="hljs-number">2</span>,
        <span class="hljs-string">&quot;min_child_weight&quot;</span>: <span class="hljs-number">0.1</span>,
        <span class="hljs-string">&quot;eta&quot;</span>: <span class="hljs-number">0.5</span>,
        <span class="hljs-string">&quot;base_score&quot;</span>: <span class="hljs-number">0.5</span>,
    },
    dtrain=dtrain,
    num_boost_round=<span class="hljs-number">6</span>,
)

<span class="highlighted-wrapper-line">booster.save_model(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Upload-and-register-the-model-as-a-file-resource" class="common-anchor-header">Téléversez et enregistrez le modèle en tant que ressource de fichier<button data-href="#Upload-and-register-the-model-as-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Téléversez <code translate="no">product_ranker.ubj</code> dans le compartiment de stockage d’objets utilisé par Milvus, puis enregistrez la clé de l’objet à l’adresse <code translate="no">add_file_resource()</code>.</p>
<p>Remplacez le point de terminaison MinIO, les identifiants, le nom du compartiment et le préfixe <code translate="no">remote_path</code> afin qu’ils correspondent à la configuration de stockage d’objets de votre déploiement. La clé d’objet doit être une clé complète commençant par le sous-répertoire <code translate="no">file_resource</code> de votre <code translate="no">rootPath</code> configuré — pour un déploiement avec <code translate="no">rootPath: file</code>, cela signifie <code translate="no">file/file_resource/...</code> — et le fichier de modèle ne doit pas dépasser la limite d’enregistrement de 64 Mio (<code translate="no">common.fileResource.maxFileSize</code>). Consultez la section « <a href="/docs/fr/manage-file-resources.md">Gérer les ressources de fichiers</a> » pour connaître l’ensemble des règles relatives aux préfixes des clés d’objet :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pathlib <span class="hljs-keyword">import</span> Path
<span class="hljs-keyword">from</span> minio <span class="hljs-keyword">import</span> Minio
<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># 1. Upload the UBJ file to the object store configured for your deployment.</span>
minio_client = Minio(
    <span class="hljs-string">&quot;localhost:9000&quot;</span>,
    access_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secret_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secure=<span class="hljs-literal">False</span>,
)
bucket_name = <span class="hljs-string">&quot;milvus-bucket&quot;</span>
remote_path = <span class="hljs-string">&quot;file/file_resource/xgboost/product_ranker.ubj&quot;</span>

minio_client.fput_object(bucket_name, remote_path, <span class="hljs-built_in">str</span>(Path(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)))

<span class="hljs-comment"># 2. Register the uploaded object as a named file resource.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
resource_name = <span class="hljs-string">&quot;product_xgb_ranker&quot;</span>

<span class="highlighted-comment-line">client.add_file_resource(</span>
<span class="highlighted-comment-line">    name=resource_name,</span>
<span class="highlighted-comment-line">    path=remote_path,</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource()</code> vérifie de manière synchrone que l’objet existe à l’adresse <code translate="no">remote_path</code> dans le compartiment configuré. Les nœuds de requête chargent le modèle UBJ de manière différée dans un cache en mémoire lors de la première requête de recherche faisant référence à <code translate="no">product_xgb_ranker</code>.</p>
<h2 id="Run-L0-reranking-with-fnxgboost" class="common-anchor-header">Exécutez le reclassement L0 avec <code translate="no">fn.xgboost</code><button data-href="#Run-L0-reranking-with-fnxgboost" class="anchor-icon" translate="no">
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
    </button></h2><p>Considérons un catalogue de quatre produits où le produit <code translate="no">1</code> (<code translate="no">Budget cable</code>) correspond exactement au vecteur de requête <code translate="no">[1.0, 0.0]</code> mais présente des scores de caractéristiques faibles : <code translate="no">price_score</code> (<code translate="no">0.15</code>) et <code translate="no">popularity</code> (<code translate="no">0.20</code>), tandis que les produits <code translate="no">2</code> (<code translate="no">Flagship headphones</code>) et <code translate="no">4</code> (<code translate="no">Studio microphone</code>) ont des scores de caractéristiques bien plus élevés et que le produit <code translate="no">3</code> (<code translate="no">Travel adapter</code>) se situe entre les deux.</p>
<p>Créez la collection, insérez les quatre produits, puis reclassez les candidats sélectionnés sur <code translate="no">L0_RERANK</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

collection_name = <span class="hljs-string">&quot;function_chain_xgboost_demo&quot;</span>
<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;price_score&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;embedding&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

products = [
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">1</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Budget cable&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.15</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">2</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Flagship headphones&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.90</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.88</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.31</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">3</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Travel adapter&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.50</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.65</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.90</span>, <span class="hljs-number">0.44</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Studio microphone&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.75</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.72</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.80</span>, <span class="hljs-number">0.60</span>]},
]

client.insert(collection_name=collection_name, data=products)
client.load_collection(collection_name=collection_name)

<span class="highlighted-comment-line">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_product_rerank&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price_score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=resource_name,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=xgb_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Résultat attendu (correspondant aux probabilités locales de <code translate="no">binary:logistic</code> ) :</p>
<pre><code translate="no" class="language-plaintext">2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>Le produit <code translate="no">1</code> passe de la première place (sur la base de la seule similarité vectorielle) à la quatrième, tandis que les produits <code translate="no">2</code> et <code translate="no">4</code> se hissent aux deux premières places en fonction de leurs probabilités prédites par <code translate="no">binary:logistic</code>.</p>
<p>Comme <code translate="no">xgb_chain</code> s’exécute à l’adresse <code translate="no">L0_RERANK</code>, Milvus trie automatiquement les candidats de chaque segment par ordre décroissant de la probabilité d’ <code translate="no">$score</code> prédite par XGBoost (en utilisant la probabilité d’ <code translate="no">$id</code> par ordre croissant en cas d’égalité) avant la réduction des segments. Vous n’ajoutez pas d’opérateur « <code translate="no">sort</code> » au niveau L0.</p>
<div class="alert note">
<blockquote>
<p>Vous pouvez également transmettre <code translate="no">col(&quot;$score&quot;)</code> comme l’une des caractéristiques positionnelles à <code translate="no">fn.xgboost(...)</code> si votre modèle a été entraîné avec le score de similarité vectorielle comme caractéristique d’entrée. Conservez la position exacte de la caractéristique utilisée lors de l’entraînement.</p>
</blockquote>
</div>
<h2 id="Choose-between-default-and-raw-output" class="common-anchor-header">Choisissez entre la sortie « <code translate="no">default</code> » et « <code translate="no">raw</code> »<button data-href="#Choose-between-default-and-raw-output" class="anchor-icon" translate="no">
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
    </button></h2><p>Définissez le paramètre « <code translate="no">output</code> » selon que l’évaluation en aval nécessite des probabilités transformées ou des marges d’arbre brutes :</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code></th><th style="text-align:left"><code translate="no">binary:logistic</code></th><th style="text-align:left"><code translate="no">reg:squarederror</code></th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (par défaut)</td><td style="text-align:left">Applique la transformation sigmoïde et renvoie une probabilité au format « <code translate="no">(0, 1)</code> ».</td><td style="text-align:left">Renvoie la prédiction de régression brute.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;raw&quot;</code></td><td style="text-align:left">Renvoie la marge log-odds brute avant application de la fonction sigmoïde.</td><td style="text-align:left">Renvoie la prédiction de régression brute.</td></tr>
</tbody>
</table>
<p>Pour examiner les marges brutes de l'arbre plutôt que les probabilités sigmoïdes, définissez <code translate="no">output=&quot;raw&quot;</code>:</p>
<pre><code translate="no" class="language-python">xgb_raw_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_raw_margin&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
    fn.xgboost(
        col(<span class="hljs-string">&quot;price_score&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
        model_resource=resource_name,
<span class="highlighted-wrapper-line">        output=<span class="hljs-string">&quot;raw&quot;</span>,</span>
    ),
)

raw_results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=xgb_raw_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> raw_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Résultat attendu (marges log-odds brutes avant la transformation sigmoïde) :</p>
<pre><code translate="no" class="language-plaintext">2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>L'ordre de classement reste identique car la fonction sigmoïde est monotone, tandis que les scores renvoyés reflètent les marges de log-odds brutes (positives pour les produits les mieux classés, négatives pour les moins bien classés).</p>
<h2 id="Update-or-remove-a-model-resource" class="common-anchor-header">Mettre à jour ou supprimer une ressource de modèle<button data-href="#Update-or-remove-a-model-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour déployer un modèle UBJ réentraîné sans redémarrer les QueryNodes, téléchargez le nouvel objet « <code translate="no">.ubj</code> » sous une nouvelle clé d’objet et enregistrez-le sous un nouveau nom de ressource « <code translate="no">model_resource</code> » (ou supprimez puis rajoutez le nom de la ressource). Les QueryNodes suppriment automatiquement les descripteurs de modèle obsolètes mis en cache lorsque les ressources de fichiers se synchronisent.</p>
<p>Supprimez une ressource de modèle dès qu’aucune recherche active ne la référence :</p>
<pre><code translate="no" class="language-python">client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">Nettoyage<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>Supprimez la collection d’exemples et supprimez la ressource de fichier d’exemple une fois l’opération terminée :</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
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
    </button></h2><ul>
<li>Passez en revue tous les paramètres d’ <code translate="no">fn.xgboost</code> s et les règles de phase dans <a href="/docs/fr/function-chain-reference.md">la référence Function Chain</a>.</li>
<li>Combinez le scoring L0 XGBoost avec la fusion de haut niveau dans « <a href="/docs/fr/rerank-hybrid-search-with-function-chain.md">Réclassement de la recherche hybride avec la chaîne de fonctions</a> ».</li>
<li>Gérez les ressources de fichiers distants pour tous les déploiements dans la section « <a href="/docs/fr/manage-file-resources.md">Gérer les ressources de fichiers</a> ».</li>
</ul>
