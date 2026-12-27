---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  L'index SPARSE_INVERTED_INDEX est un type d'index utilisé par Milvus pour
  stocker et rechercher efficacement des vecteurs creux. Ce type d'index
  s'appuie sur les principes de l'indexation inversée pour créer une structure
  de recherche hautement efficace pour les données creuses.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>L'index « <code translate="no">SPARSE_INVERTED_INDEX</code> » est un type d'index utilisé par Milvus pour stocker et rechercher efficacement des vecteurs creux. Il construit une structure inversée à partir des dimensions non nulles des vecteurs creux. Vous pouvez utiliser cet index pour la recherche en texte intégral BM25 et pour la recherche d'embeddings creux basée sur le produit scalaire.</p>
<p>Pour plus d’informations sur les champs de vecteurs clairsemés, les types de métriques et la recherche en texte intégral, consultez les sections <a href="/docs/fr/sparse_vector.md">Vecteurs clairsemés</a>, <a href="/docs/fr/metric.md">Types de métriques</a> et <a href="/docs/fr/full-text-search.md">Recherche en texte intégral</a>.</p>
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
    </button></h2><p>Pour créer un index « <code translate="no">SPARSE_INVERTED_INDEX</code> » sur un champ de vecteurs creux dans Milvus, utilisez la méthode « <code translate="no">add_index()</code> » et spécifiez les paramètres « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » et « index ».</p>
<p>Pour la recherche en texte intégral BM25, créez l’index sur le champ de vecteurs clairsemés généré par une fonction BM25. Définissez ` <code translate="no">metric_type</code> ` sur ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Pour la recherche par plongement clairsemé, créez l’index sur un champ de vecteurs clairsemés qui stocke des vecteurs clairsemés générés en externe. Définissez ` <code translate="no">metric_type</code> ` sur ` <code translate="no">IP</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans les configurations précédentes :</p>
<ul>
<li><p><code translate="no">index_type</code>: Type d’index à créer. Définissez cette valeur sur <code translate="no">SPARSE_INVERTED_INDEX</code>.</p></li>
<li><p><code translate="no">metric_type</code>: La métrique utilisée pour calculer la similarité entre les vecteurs clairsemés. Valeurs valides :</p>
<ul>
<li><p><code translate="no">BM25</code>: Utilise le score de pertinence BM25 pour la recherche en texte intégral.</p></li>
<li><p><code translate="no">IP</code> (Produit scalaire) : mesure la similarité des vecteurs creux à l’aide du produit scalaire.</p></li>
</ul>
<p>Pour plus de détails, reportez-vous aux sections « <a href="/docs/fr/metric.md">Types de métriques</a> » et « <a href="/docs/fr/full-text-search.md">Recherche en texte intégral</a> ».</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: L'algorithme utilisé pour la construction et l'interrogation de l'index. Valeurs valides :</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Traitement des requêtes « Document-at-a-Time » avec MaxScore. Il s’agit de la valeur par défaut pour <code translate="no">BM25</code>. Pour plus d’informations, consultez la section « <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">Évaluation des requêtes : stratégies et optimisations</a> ».</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Traitement des requêtes WAND « Document-at-a-Time ». Cet algorithme est adapté aux valeurs topK plus faibles ou aux requêtes plus courtes. Pour plus d’informations, consultez la section « <a href="https://dl.acm.org/doi/10.1145/956863.956944">Évaluation efficace des requêtes à l’aide d’un processus de recherche à deux niveaux</a> ».</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Traitement de requêtes « terme par terme » de base. Utilisez cette option comme référence ou lorsque vous avez besoin que le score s’adapte dynamiquement aux statistiques globales de la collection, telles que la longueur moyenne des documents.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Traitement des requêtes MaxScore avec des métadonnées de score maximal au niveau des blocs. Pour plus d’informations, consultez la section « <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Récupération plus rapide des documents top-k à l’aide d’index Block-Max</a> ».</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Traitement des requêtes WAND avec des métadonnées de score maximal au niveau des blocs. Pour plus d’informations, consultez « <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Récupération plus rapide des documents top-k à l’aide d’index Block-Max</a> ».</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Un index inversé clairsemé basé sur des fenêtres d’identifiants de documents fixes, avec accélération SIMD pour la recherche. Il s’agit de la valeur par défaut pour ` <code translate="no">IP</code>`. Pour plus de détails, consultez <a href="https://arxiv.org/abs/2509.08395">l’article sur SINDI</a>.</p></li>
</ul>
<p>Si vous ne spécifiez pas <code translate="no">inverted_index_algo</code>, Milvus sélectionne l’algorithme par défaut en fonction de <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> pour <code translate="no">BM25</code>, et <code translate="no">SINDI</code> pour <code translate="no">IP</code>.</p>
<p>Pour en savoir plus sur les paramètres de création disponibles pour l’index <code translate="no">SPARSE_INVERTED_INDEX</code>, consultez la section <a href="/docs/fr/sparse-inverted-index.md#Index-building-params">Paramètres de création d’index</a>.</p></li>
</ul>
<p>Une fois les paramètres d'index configurés, vous pouvez créer l'index en utilisant directement la méthode ` <code translate="no">create_index()</code> ` ou en transmettant les paramètres d'index à la méthode ` <code translate="no">create_collection</code> `. Pour plus de détails, consultez la section <a href="/docs/fr/create-collection.md">Créer une collection</a>.</p>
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
<p>Pour la recherche en texte intégral BM25, utilisez du texte brut comme requête. Milvus convertit le texte de la requête en un vecteur clairsemé via la fonction BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Pour la recherche par embedding clairsemé, utilisez un dictionnaire de vecteurs clairsemés comme vecteur de requête.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>Par défaut, Milvus utilise l’algorithme de recherche configuré pour l’index.</p>
<p>Pour en savoir plus sur les paramètres de recherche disponibles pour l’index « <code translate="no">SPARSE_INVERTED_INDEX</code> », consultez la section <a href="/docs/fr/sparse-inverted-index.md#Index-specific-search-params">«Paramètres de recherche spécifiques à l’index</a>».</p>
<h2 id="Index-params" class="common-anchor-header">Paramètres d’index<button data-href="#Index-params" class="anchor-icon" translate="no">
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
<h3 id="Index-building-params" class="common-anchor-header">Paramètres de création d'index<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">params</code> lors de <a href="/docs/fr/sparse-inverted-index.md#Build-index">la création d’un index</a>.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion d'optimisation</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>Algorithme utilisé pour la création et l'interrogation de l'index. Il détermine la manière dont l'index traite les requêtes.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Valeur par défaut : <code translate="no">"DAAT_MAXSCORE"</code> pour <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> pour <code translate="no">IP</code>.</p></td>
     <td><p>Utilisez <code translate="no">"DAAT_MAXSCORE"</code> pour les charges de travail de recherche en texte intégral BM25 présentant des valeurs k élevées ou des requêtes comportant de nombreux termes.</p><p>Utilisez <code translate="no">"DAAT_WAND"</code> pour les charges de travail BM25 avec de faibles valeurs de k ou des requêtes courtes.</p><p>Utilisez <code translate="no">"TAAT_NAIVE"</code> comme référence, ou lorsque vous avez besoin que le score s’adapte dynamiquement aux statistiques globales de la collection, telles que la longueur moyenne des documents.</p><p>Utilisez <code translate="no">"BLOCK_MAX_MAXSCORE"</code> ou <code translate="no">"BLOCK_MAX_WAND"</code> pour exploiter les métadonnées de score maximal au niveau des blocs afin d’optimiser les requêtes.</p><p>Utilisez <code translate="no">"SINDI"</code> pour la recherche par embedding clairsemé avec <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Contrôle la précision de stockage des valeurs de la liste de postage dans l’index. Les types à faible précision réduisent l’utilisation de la mémoire et accélèrent la recherche, éventuellement au détriment du rappel. Le type choisi est conservé dans l’index et restauré automatiquement au chargement.</p></td>
     <td><p>Pour ` <code translate="no">IP</code>` : ` <code translate="no">fp16</code> ` (par défaut), ` <code translate="no">fp32</code>`, <code translate="no">e5m7</code></p><p>Pour l’ <code translate="no">BM25</code>: <code translate="no">u16</code> (par défaut), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> est un alias de <code translate="no">u4_lut_u12</code>. Pour plus de détails, consultez les [remarques sur la quantification](#Quantization-quant_type).</p></td>
     <td><p>Utilisez les valeurs par défaut, sauf si vous devez ajuster le compromis mémoire/précision.</p><p>Pour <code translate="no">IP</code>, utilisez <code translate="no">fp32</code> afin de rétablir l’évaluation en pleine précision, ou <code translate="no">e5m7</code> pour un encombrement minimal (nécessite SINDI avec <code translate="no">sindi_window_size</code> 4096, un moteur d’indexation version 11 ou ultérieure, et l’absence de codec par blocs).</p><p>Pour <code translate="no">BM25</code>, <code translate="no">u8</code> nécessite un index SINDI scellé (moteur d’indexation version 11 ou ultérieure) ; <code translate="no">auto</code> choisit <code translate="no">u8</code> ou <code translate="no">u16</code> pour les index SINDI scellés basés sur <code translate="no">bm25_u8_max_overflow_ratio</code>, et <code translate="no">u16</code> pour les autres index.</p><p>Les types de tables de conversion U4 nécessitent un index SINDI BM25 scellé, construit sans raffinement et sans codec de blocs (<code translate="no">u4_lut_u12</code> limite <code translate="no">sindi_window_size</code> à 4 096 ; <code translate="no">u4_lut_u16</code> autorise jusqu’à 65 535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>Codec utilisé pour compresser les listes de publication pour les algorithmes non SINDI. Les index SINDI utilisent à la place leur propre encodage basé sur des fenêtres, et les valeurs <code translate="no">quant_type</code> <code translate="no">e5m7</code> et U4 LUT exigent explicitement que ce paramètre ne soit pas défini.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Valeur par défaut : « <code translate="no">block_adaptive</code> » sur les moteurs d’indexation version 11 ou ultérieure ; « <code translate="no">block_streamvbyte</code> » sur les moteurs plus anciens.</p></td>
     <td><p>Ne le définissez pas, sauf si vous avez besoin d’un codec spécifique. « <code translate="no">block_adaptive</code> » offre généralement le meilleur compromis entre compression et vitesse.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Taille des blocs utilisés par les algorithmes « block-max » <code translate="no">BLOCK_MAX_MAXSCORE</code> et <code translate="no">BLOCK_MAX_WAND</code>. Ne s'applique que lorsque « <code translate="no">inverted_index_algo</code> » prend l'une de ces deux valeurs.</p></td>
     <td><p>Plage : [1, 2147483647]</p><p>Valeur par défaut : 128</p></td>
     <td><p>Des blocs plus petits permettent un élagage plus fin des requêtes, au prix d’un index plus volumineux. Conservez la valeur par défaut, sauf si des tests de performance sur votre charge de travail indiquent le contraire.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Taille des fenêtres d’identifiants de documents utilisées par l’algorithme SINDI. S’applique uniquement lorsque <code translate="no">inverted_index_algo</code> vaut <code translate="no">SINDI</code>.</p></td>
     <td><p>Plage : [1024, 65535]</p><p>Valeur par défaut : 4096</p></td>
     <td><p>Des fenêtres plus petites améliorent la granularité de l'élagage et la vitesse de recherche, mais augmentent la taille de l'index ; des fenêtres plus grandes ont l'effet inverse. Conservez la valeur par défaut, sauf si des tests de performance indiquent le contraire. L'option « <code translate="no">e5m7</code> » nécessite que cette valeur soit égale à 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Crée un index IP SINDI avec prise en charge complète du raffinement des requêtes, ce qui permet un reclassement précis des candidats approximatifs au moment de la recherche grâce à <code translate="no">refine_k</code> et <code translate="no">refine_query_mass_percentage</code>. S'applique uniquement aux index SINDI sur des champs <code translate="no">IP</code> avec quantification <code translate="no">fp16</code> ou <code translate="no">e5m7</code>. Nécessite la version 11 ou ultérieure du moteur d'indexation. Disponible à partir de Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valeur par défaut : <code translate="no">false</code></p></td>
     <td><p>Définissez la valeur sur « <code translate="no">true</code> » lorsque la recherche clairsemée IP nécessite un rappel plus élevé et que vous pouvez vous permettre un temps de création et une mémoire supplémentaires. Les recherches sur des index affinés ne peuvent pas définir « <code translate="no">drop_ratio_search</code> » ; ajustez « <code translate="no">refine_k</code> » et « <code translate="no">refine_query_mass_percentage</code> » pour contrôler l’affinage.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Réorganise les documents au sein d’un index SINDI scellé afin d’améliorer la localité des données et l’élagage des requêtes. Les résultats de recherche conservent les ID de ligne d’origine. S’applique uniquement aux index SINDI scellés (ignoré tant que les données continuent de croître). Nécessite la version 11 ou ultérieure du moteur d’indexation. Disponible à partir de Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (par défaut), <code translate="no">bp_kmeans</code> (bisection récursive avec gains BP et k-means)</p></td>
     <td><p>Utilisez « <code translate="no">bp_kmeans</code> » pour les collections volumineuses et principalement statiques où la vitesse de recherche SINDI est importante. Cela allonge le temps de construction.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Fonctionnalité expérimentale.</b> Active les limites de score locales par fenêtre pour les index SINDI scellés ; ces limites sont recalculées au chargement à l’aide du module de score utilisé. S'applique aux index SINDI scellés avec quantification « <code translate="no">IP</code> » (<code translate="no">fp16</code>) ou « <code translate="no">BM25</code> » (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Nécessite la version 10 ou ultérieure du moteur d'indexation. Disponible à partir de Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valeur par défaut : <code translate="no">false</code></p></td>
     <td><p>Laissez « <code translate="no">false</code> ». Cette option est expérimentale : n’activez-la que si des tests de performance ou les conseils du support technique indiquent qu’elle présente un avantage pour votre charge de travail.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Lorsque BM25 <code translate="no">quant_type</code> est défini sur <code translate="no">auto</code>, il s'agit du ratio maximal d'enregistrements en débordement au-delà duquel l'index sélectionne <code translate="no">u16</code> au lieu de <code translate="no">u8</code>. S'applique uniquement aux index BM25 pour lesquels <code translate="no">quant_type</code> est défini sur <code translate="no">auto</code>. Disponible à partir de Milvus 3.0.3.</p></td>
     <td><p>Plage : [0, 1]</p><p>Valeur par défaut : 0,0001 (0,01 %)</p></td>
     <td><p>Augmentez cette valeur pour privilégier plus souvent l’ <code translate="no">u16</code> (notation plus sûre, plus de mémoire) ; diminuez-la pour privilégier l’ <code translate="no">u8</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Contrôle la saturation de la fréquence des termes pour le calcul du score BM25. Ce paramètre s’applique uniquement lorsque <code translate="no">metric_type</code> est <code translate="no">BM25</code>.</p></td>
     <td><p>Plage recommandée : [1,2 ; 2,0]</p><p>Valeur par défaut : 1,2</p></td>
     <td><p>Augmentez cette valeur pour accorder plus d’importance à la fréquence des termes dans le classement des documents.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Contrôle l'intensité de la normalisation de la longueur des documents pour le calcul du score BM25. Ce paramètre s'applique uniquement lorsque « <code translate="no">metric_type</code> » est défini sur « <code translate="no">BM25</code> ».</p></td>
     <td><p>Plage : [0, 1]</p><p>Valeur par défaut : 0,75</p></td>
     <td><p>Utilisez une valeur plus élevée pour appliquer une normalisation de la longueur plus forte. Utilisez une valeur plus faible pour réduire l’effet de la longueur du document sur le classement.</p></td>
   </tr>
</table>
<p><strong>Paramètres obsolètes</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Obsolète. Milvus accepte ce paramètre à des fins de compatibilité ascendante, mais il n’a plus aucun effet sur la construction de l’index clairsemé. Utilisez <code translate="no">drop_ratio_search</code> pour réduire le bruit lors de l’exécution des requêtes.</p></li>
<li><p><code translate="no">refine_factor</code>: Multiplicateur entier hérité conservé pour des raisons de compatibilité. La recherche clairsemée actuelle n’utilise pas ce paramètre ; le raffinement SINDI est contrôlé par <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Quantification (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus stocke les valeurs de la liste de postage d’un index clairsemé avec une précision configurable. Un type à plus faible précision réduit l’utilisation de la mémoire et améliore la vitesse de recherche, éventuellement au détriment du rappel :</p>
<ul>
<li><p><strong>Champs IP</strong>: <code translate="no">fp16</code> (par défaut), <code translate="no">fp32</code> et <code translate="no">e5m7</code>. Utilisez <code translate="no">fp32</code> lorsque vous avez besoin d’un calcul de produit scalaire en précision totale, ou <code translate="no">e5m7</code> lorsque la mémoire est la principale préoccupation. <code translate="no">e5m7</code> nécessite l’algorithme SINDI avec <code translate="no">sindi_window_size</code> 4096, la version 11 ou ultérieure du moteur d’indexation, et l’absence de codec de blocs.</p></li>
<li><p><strong>Champs BM25</strong>: <code translate="no">u16</code> (par défaut), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> et <code translate="no">auto</code>. Les types <code translate="no">u8</code> et U4 LUT nécessitent un index SINDI scellé sur un moteur d’indexation de version 11 ou ultérieure ; <code translate="no">auto</code> renvoie vers <code translate="no">u8</code> ou <code translate="no">u16</code> pour les index SINDI scellés (selon <code translate="no">bm25_u8_max_overflow_ratio</code>) et vers <code translate="no">u16</code> pour les autres index.</p></li>
</ul>
<p>Le type de quantification concret est conservé dans l’index et restauré automatiquement lors du chargement de celui-ci ; vous n’avez donc pas besoin de le répéter lors du chargement.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Compression des listes de posting (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Pour les algorithmes non SINDI, les listes de posting sont compressées à l’aide d’un codec de blocs : <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> ou <code translate="no">block_adaptive</code>. À partir de la version 11 du moteur d’index, la valeur par défaut est <code translate="no">block_adaptive</code>; les moteurs plus anciens utilisent par défaut <code translate="no">block_streamvbyte</code>. Les index SINDI utilisent leur propre encodage basé sur des fenêtres, et les types de quantification « <code translate="no">e5m7</code> » et « U4 LUT » exigent explicitement que ce paramètre ne soit pas défini. Dans la plupart des cas, vous n’avez pas besoin de définir ce paramètre.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Réglage de SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (l’algorithme par défaut pour <code translate="no">IP</code>) regroupe les identifiants de documents en fenêtres de taille fixe, ce qui permet un calcul de score accéléré par SIMD et un élagage au niveau des fenêtres. Les paramètres que vous serez le plus susceptible de régler sont :</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: contrôle le compromis entre la granularité de l’élagage (fenêtres plus petites) et la taille de l’index (fenêtres plus grandes). La valeur par défaut de 4096 convient à la plupart des charges de travail.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: réorganise les documents au sein d’un index SINDI scellé pour améliorer la localité et l’élagage. Utilisez ` <code translate="no">bp_kmeans</code> ` sur les grandes collections, principalement statiques.</p></li>
<li><p><code translate="no">refine</code>: active le raffinement complet des requêtes pour les index SINDI IP. Compilez en définissant ` <code translate="no">refine</code> ` sur ` <code translate="no">true</code> `, puis ajustez ` <code translate="no">refine_k</code> ` et ` <code translate="no">refine_query_mass_percentage</code> ` au moment de la recherche pour améliorer le rappel.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> et <code translate="no">sindi_bm25_filter_threshold</code>: limites au moment de la recherche sur la fraction de passage local à la fenêtre du préfiltrage de posting SINDI. Conservez les valeurs par défaut, sauf si des tests de performance indiquent le contraire.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> Il s’agit d’une option expérimentale de compilation pour les index SINDI scellés ; elle est désactivée par défaut.</p>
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">search_params.params</code> lors <a href="/docs/fr/sparse-inverted-index.md#Search-on-index">d’une recherche sur l’index</a>.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>Proportion des valeurs les plus faibles à ignorer lors de la recherche, ce qui permet de réduire le bruit.</p></td>
     <td><p>Plage : [0,0 ; 1,0) (par exemple, une valeur de 0,2 ignore les 20 % de valeurs les plus faibles)</p></td>
     <td><p>Réglez ce paramètre en fonction de la densité et du niveau de bruit de vos vecteurs de requête.</p><p>Ce paramètre contrôle la proportion de valeurs de faible amplitude supprimées lors de la recherche. Augmenter cette valeur (par exemple, à <code translate="no">0.2</code>) peut réduire le bruit et concentrer la recherche sur des composants plus significatifs, ce qui peut améliorer la précision et l'efficacité. Cependant, supprimer davantage de valeurs peut également réduire le rappel en excluant des signaux potentiellement pertinents. Choisissez une valeur qui offre un bon équilibre entre rappel et précision pour votre charge de travail.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Remplace l’algorithme de traitement des requêtes utilisé au moment de la recherche. Par défaut, la recherche hérite de l’algorithme utilisé pour la création de l’index.</p></td>
     <td><p><code translate="no">INHERIT</code> (par défaut), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>Ne pas définir dans la plupart des cas. Un index SINDI ne prend en charge que <code translate="no">SINDI</code> ou <code translate="no">INHERIT</code>; les autres index ne peuvent pas utiliser <code translate="no">SINDI</code> au moment de la recherche.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Permet de mettre à l'échelle les scores maximaux par dimension mis en cache dans l'index, en contrôlant l'intensité avec laquelle les algorithmes de traitement des requêtes éliminent les candidats.</p></td>
     <td><p>Plage : [0,5 ; 1,3]</p><p>Valeur par défaut : 1,05</p></td>
     <td><p>Les valeurs supérieures à 1,0 effectuent une élimination moins agressive (rappel plus sûr, vitesse réduite) ; les valeurs inférieures à 1,0 effectuent une élimination plus agressive. Conservez la valeur par défaut, sauf si des tests de performance indiquent le contraire.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Nombre effectif minimum d’entrées de requête non nulles (NNZ) à partir duquel le chemin de notation MaxScore par fenêtre groupée est utilisé. Disponible à partir de Milvus 3.0.3.</p></td>
     <td><p>Plage : [0, 2147483647]</p><p>Valeur par défaut : 20</p></td>
     <td><p>Conservez la valeur par défaut.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Fraction maximale de passages locaux à la fenêtre pour le préfiltrage des publications IP SINDI. La valeur « <code translate="no">0</code> » désactive le préfiltre. S'applique uniquement lorsque l'index utilise SINDI avec l'option « <code translate="no">IP</code> ». Disponible à partir de Milvus 3.0.5.</p></td>
     <td><p>Plage : [0, 1]</p><p>Valeur par défaut : 1/512 (≈ 0,002)</p></td>
     <td><p>Conservez la valeur par défaut. Des valeurs plus faibles rendent le préfiltre plus agressif, au détriment du rappel au profit de la vitesse.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Fraction maximale de passages locaux par fenêtre pour le préfiltrage de publication SINDI BM25. Définir cette valeur sur <code translate="no">0</code> désactive le préfiltre. S'applique uniquement lorsque l'index utilise SINDI avec <code translate="no">BM25</code>. Disponible à partir de Milvus 3.0.5.</p></td>
     <td><p>Plage : [0, 1]</p><p>Valeur par défaut : 1/64 (≈ 0,0156)</p></td>
     <td><p>Conservez la valeur par défaut. Des valeurs plus faibles rendent le préfiltre plus agressif, au détriment du rappel au profit de la vitesse.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Multiplicateur pour l’ensemble de candidats grossiers utilisé par le raffinement SINDI : la taille de l’ensemble est <code translate="no">ceil(k × refine_k)</code>. Ne s’applique qu’aux index construits avec <code translate="no">refine</code> défini sur <code translate="no">true</code>; les recherches sur ces index ne peuvent pas définir <code translate="no">drop_ratio_search</code>. Ne prend en charge que la recherche top-k (la recherche par plage et les itérateurs nécessitent la valeur par défaut). Disponible à partir de Milvus 3.0.5.</p></td>
     <td><p>Intervalle : [1,0, +∞)</p><p>Valeur par défaut : 1,0</p></td>
     <td><p>Augmentez cette valeur (par exemple, de 2,0 à 5,0) pour améliorer le rappel sur les index affinés, au détriment de la latence de recherche.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Fraction de la masse pondérée de la requête conservée lors de la phase grossière du raffinement SINDI, appliquée aux dimensions indexées. Ne s'applique qu'aux index construits avec l'option « <code translate="no">refine</code> » définie sur « <code translate="no">true</code> ». Ne prend en charge que la recherche top-k (la recherche par plage et les itérateurs nécessitent la valeur par défaut). Disponible à partir de Milvus 3.0.5.</p></td>
     <td><p>Plage : (0, 1]</p><p>Valeur par défaut : 1,0</p></td>
     <td><p>Réduisez cette valeur en dessous de 1,0 pour optimiser la phase grossière lors de requêtes très longues ; conservez la valeur 1,0 sauf si la perte de rappel est acceptable.</p></td>
   </tr>
</table>
