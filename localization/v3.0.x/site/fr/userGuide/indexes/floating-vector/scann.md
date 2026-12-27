---
id: scann.md
title: SCANN
summary: >-
  S'appuyant sur la bibliothèque ScaNN de Google, l'index SCANN de Milvus est
  conçu pour relever les défis liés à la recherche de similarité vectorielle à
  grande échelle, en trouvant un juste équilibre entre vitesse et précision,
  même sur des ensembles de données volumineux qui poseraient traditionnellement
  des difficultés à la plupart des algorithmes de recherche.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>S'appuyant sur la bibliothèque <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> de Google, l'index « <code translate="no">SCANN</code> » de Milvus est conçu pour relever les défis liés à la recherche de similarité vectorielle à grande échelle, en trouvant un équilibre entre vitesse et précision, même sur des ensembles de données volumineux qui poseraient traditionnellement des difficultés à la plupart des algorithmes de recherche.</p>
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
    </button></h2><p>ScaNN a été conçu pour résoudre l’un des principaux défis de la recherche vectorielle : trouver efficacement les vecteurs les plus pertinents dans des espaces à haute dimension, même lorsque les ensembles de données deviennent de plus en plus volumineux et complexes. Son architecture décompose le processus de recherche vectorielle en plusieurs étapes distinctes :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Partitionnement</strong>: divise l’ensemble de données en grappes. Cette méthode réduit l’espace de recherche en se concentrant uniquement sur des sous-ensembles de données pertinents au lieu de parcourir l’ensemble de données dans son intégralité, ce qui permet d’économiser du temps et des ressources de traitement. ScaNN utilise souvent des algorithmes de regroupement, tels que <a href="https://zilliz.com/blog/k-means-clustering">k-means</a>, pour identifier les grappes, ce qui lui permet d’effectuer des recherches de similarité plus efficacement.</p></li>
<li><p><strong>Quantification</strong>: après le partitionnement, ScaNN applique un processus de quantification appelé « <a href="https://arxiv.org/abs/1908.10396">quantification vectorielle anisotrope</a> ». La quantification traditionnelle vise à minimiser la distance globale entre les vecteurs d’origine et les vecteurs compressés, ce qui n’est pas idéal pour des tâches telles que <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">la recherche du produit scalaire maximal (MIPS)</a>, où la similarité est déterminée par le produit scalaire des vecteurs plutôt que par la distance directe. La quantification anisotrope privilégie en revanche la préservation des composantes parallèles entre les vecteurs, c’est-à-dire les parties les plus importantes pour le calcul précis des produits scalaires. Cette approche permet à ScaNN de maintenir une grande précision en MIPS en alignant soigneusement les vecteurs compressés avec la requête, ce qui rend les recherches de similarité plus rapides et plus précises.</p></li>
<li><p><strong>Réclassement</strong>: la phase de réclassement constitue la dernière étape, au cours de laquelle ScaNN affine les résultats de recherche issus des étapes de partitionnement et de quantification. Ce réclassement applique des calculs précis de produit scalaire aux vecteurs candidats les plus pertinents, garantissant ainsi une grande précision des résultats finaux. Le reclassement est crucial dans les moteurs de recommandation à haute vitesse ou les applications de recherche d’images, où le filtrage et le regroupement initiaux constituent une couche grossière, et où l’étape finale garantit que seuls les résultats les plus pertinents sont renvoyés à l’utilisateur.</p></li>
</ol>
<p>Les performances d’ <code translate="no">SCANN</code> s sont régies par deux paramètres clés qui vous permettent d’ajuster l’équilibre entre vitesse et précision :</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Détermine si les données vectorielles d’origine sont stockées parallèlement aux représentations quantifiées. L’activation de ce paramètre améliore la précision lors du reclassement, mais augmente les besoins en stockage.</p></li>
<li><p><code translate="no">reorder_k</code>: Détermine le nombre de candidats affinés lors de la phase finale de reclassement. Des valeurs plus élevées améliorent la précision mais augmentent la latence de recherche.</p></li>
</ul>
<p>Pour obtenir des conseils détaillés sur l’optimisation de ces paramètres en fonction de votre cas d’utilisation spécifique, consultez la section « <a href="/docs/fr/scann.md#Index-params">Paramètres d’index</a> ».</p>
<h2 id="Build-index" class="common-anchor-header">Créer un index<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour créer un index « <code translate="no">SCANN</code> » sur un champ vectoriel dans Milvus, utilisez la méthode ` <code translate="no">add_index()</code> ` en spécifiant les paramètres ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` et les paramètres supplémentaires de l’index.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans cette configuration :</p>
<ul>
<li><p><code translate="no">index_type</code>: Le type d’index à créer. Dans cet exemple, définissez la valeur sur ` <code translate="no">SCANN</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Méthode utilisée pour calculer la distance entre les vecteurs. Les valeurs prises en charge sont notamment <code translate="no">COSINE</code>, <code translate="no">L2</code> et <code translate="no">IP</code>. Pour plus de détails, reportez-vous à <a href="/docs/fr/metric.md">la section Types de métriques</a>.</p></li>
<li><p><code translate="no">params</code>: Options de configuration supplémentaires pour la création de l’index.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Indique s’il faut stocker les données vectorielles d’origine parallèlement à la représentation quantifiée.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de création disponibles pour l’index <code translate="no">SCANN</code>, consultez la section « <a href="/docs/fr/scann.md#Index-building-params">Paramètres de création d’index</a> ».</p></li>
</ul>
<p>Une fois les paramètres de l’index configurés, vous pouvez créer l’index en utilisant directement la méthode ` <code translate="no">create_index()</code> ` ou en transmettant les paramètres de l’index à la méthode ` <code translate="no">create_collection</code> `. Pour plus de détails, consultez la section <a href="/docs/fr/create-collection.md">Créer une collection</a>.</p>
<h2 id="Search-on-index" class="common-anchor-header">Recherche dans l'index<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois l’index créé et les entités insérées, vous pouvez effectuer des recherches de similarité sur l’index.</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans cette configuration :</p>
<ul>
<li><p><code translate="no">params</code>: Options de configuration supplémentaires pour la recherche sur l’index.</p>
<ul>
<li><code translate="no">reorder_k</code>: Nombre de candidats à affiner lors de la phase de reclassement.</li>
<li><code translate="no">nprobe</code>: Nombre de clusters à rechercher.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de recherche disponibles pour l'index « <code translate="no">SCANN</code> », consultez la section « <a href="/docs/fr/scann.md#Index-specific-search-params">Paramètres de recherche spécifiques à l'index</a> ».</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Paramètres d'index<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Cette section présente une vue d’ensemble des paramètres utilisés pour créer un index et effectuer des recherches sur celui-ci.</p>
<h3 id="Index-building-params" class="common-anchor-header">Paramètres de création d’index<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">params</code> lors de <a href="/docs/fr/scann.md#Build-index">la création d’un index</a>.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Nombre d'unités de cluster</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Une valeur <em>nlist</em> plus élevée améliore l’efficacité de l’élagage et accélère généralement la recherche grossière, mais les partitions peuvent devenir trop petites, ce qui peut réduire le rappel ; une valeur <em>nlist</em> plus faible analyse des grappes plus grandes, améliorant ainsi le rappel mais ralentissant la recherche.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Indique s'il faut utiliser SuperKMeans, une implémentation optimisée de l'algorithme k-means, pour entraîner le quantificateur grossier basé sur l'IVF qui crée les partitions d'<code translate="no">nlist</code> s lors de la construction de l'index.</p></td>
     <td><p><strong>Type</strong>: Booléen</p><p><strong>Plage</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valeur par défaut</strong>: <code translate="no">true</code></p></td>
     <td><p>Dans la plupart des cas, conservez la valeur par défaut « <code translate="no">true</code> ». Lorsque la dimension du vecteur est inférieure à 32, la création d’index revient automatiquement au clustering k-means standard, quel que soit ce paramètre.</p><p>Ne le définissez sur « <code translate="no">false</code> » que si vous avez besoin de reproduire le comportement d’entraînement des versions antérieures de Milvus ou si vous rencontrez des problèmes d’entraînement avec le paramètre par défaut.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Détermine s’il faut stocker les données vectorielles d’origine parallèlement à la représentation quantifiée. Lorsque cette option est activée, elle permet des calculs de similarité plus précis pendant la phase de reclassement en utilisant les vecteurs d’origine plutôt que des approximations quantifiées.</p></td>
     <td><p><strong>Type</strong>: Booléen</p><p><strong>Plage</strong>: « <code translate="no">true</code> », <code translate="no">false</code></p><p><strong>Valeur par défaut</strong>: <code translate="no">true</code></p></td>
     <td><p>Définissez cette option sur « <code translate="no">true</code> » pour <strong>une meilleure précision de recherche</strong> et lorsque l’espace de stockage n’est pas une préoccupation majeure. Les données vectorielles d’origine permettent des calculs de similarité plus précis lors du reclassement.</p><p>Définissez la valeur sur « <code translate="no">false</code> » pour <strong>réduire la surcharge de stockage</strong> et l’utilisation de la mémoire, en particulier pour les grands ensembles de données. Cependant, cela peut entraîner une précision de recherche légèrement inférieure, car la phase de reclassement utilisera des vecteurs quantifiés.</p><p><strong>Recommandé</strong>: utilisez « <code translate="no">true</code> » pour les applications de production où la précision est essentielle.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>La dimension de chaque sous-espace lors de l’étape de quantification. Le nombre de sous-quantificateurs est égal à la dimension du vecteur divisée par ` <code translate="no">sub_dim</code>`. La dimension du vecteur (<em>dim</em>) doit être un multiple de ` <code translate="no">sub_dim</code>` ; sinon, la création de l’index échoue.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, 65536]</p><p><strong>Valeur par défaut</strong>: <code translate="no">2</code></p></td>
     <td><p>Dans la plupart des cas, conservez la valeur par défaut de <code translate="no">2</code>. Une valeur plus élevée de <code translate="no">sub_dim</code> réduit le nombre de sous-quantificateurs, ce qui diminue la taille de l’index et la précision de la recherche ; une valeur plus faible de <code translate="no">sub_dim</code> améliore la granularité de la quantification, au prix d’un index plus volumineux et d’une recherche plus lente.</p><p>Assurez-vous que la dimension du vecteur est un multiple de <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>Par défaut, SCANN entraîne le quantificateur grossier basé sur l’IVF qui crée les partitions <code translate="no">nlist</code> à l’aide de <strong>SuperKMeans</strong>, une implémentation optimisée de l’algorithme k-means (<code translate="no">use_super_kmeans</code> est défini par défaut sur <code translate="no">true</code>). Lorsque la dimension du vecteur est inférieure à 32, la construction de l’index revient automatiquement au regroupement k-means standard. Pour désactiver SuperKMeans, définissez ` <code translate="no">use_super_kmeans</code> ` sur ` <code translate="no">false</code> ` dans l’ <code translate="no">params</code> de création d’index.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Paramètres de recherche spécifiques à l’index<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">search_params.params</code> lors <a href="/docs/fr/scann.md#Search-on-index">d’une recherche sur l’index</a>.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Contrôle le nombre de vecteurs candidats affinés lors de la phase de reclassement. Ce paramètre détermine combien de candidats les mieux classés issus des étapes initiales de partitionnement et de quantification sont réévalués à l’aide de calculs de similarité plus précis. S’il n’est pas défini, <code translate="no">reorder_k</code> utilise par défaut <em>la valeur « limit »</em> (le nombre de résultats TopK demandés).</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, <em>int_max</em>]</p><p><strong>Valeur par défaut</strong>: <em>limit</em></p></td>
     <td><p>Une valeur <strong>plus élevée</strong> de « <code translate="no">reorder_k</code> » améliore généralement <strong>la précision de la recherche</strong>, car davantage de candidats sont pris en compte lors de la phase finale d’affinement. Cependant, cela <strong>augmente</strong> également <strong>la durée de la recherche</strong> en raison des calculs supplémentaires.</p><p>Sa valeur doit être supérieure ou égale à <em>limit</em>; sinon, la recherche renvoie une erreur.</p><p>Envisagez d'augmenter la valeur de « <code translate="no">reorder_k</code> » lorsque l'obtention d'un rappel élevé est essentielle et que la vitesse de recherche est moins importante. Un bon point de départ correspond à 2 à 5 fois votre « <code translate="no">limit</code> » (nombre de résultats TopK à renvoyer).</p><p>Envisagez de réduire la valeur de « <code translate="no">reorder_k</code> » pour privilégier des recherches plus rapides, en particulier dans les cas où une légère perte de précision est acceptable.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette fourchette : [<em>limite</em>, <em>limite</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Nombre de clusters à parcourir pour rechercher des candidats.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, <em>nlist</em>]</p><p><strong>Valeur par défaut</strong>: <code translate="no">8</code></p></td>
     <td><p>Des valeurs plus élevées permettent d'explorer davantage de clusters, ce qui améliore le rappel en élargissant le champ de recherche, mais au prix d'une latence de requête accrue.</p><p>Définissez l'<code translate="no">nprobe</code> ement en fonction de l'<code translate="no">nlist</code> afin de trouver un équilibre entre vitesse et précision.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [1, nlist].</p></td>
   </tr>
</table>
