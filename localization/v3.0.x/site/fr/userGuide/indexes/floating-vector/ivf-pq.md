---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  L'indice IVF_PQ est un algorithme d'indexation basé sur la quantification,
  destiné à la recherche approximative du plus proche voisin dans des espaces de
  haute dimension. Bien qu'il ne soit pas aussi rapide que certaines méthodes
  basées sur les graphes, IVF_PQ nécessite souvent beaucoup moins de mémoire, ce
  qui en fait un choix pratique pour les grands ensembles de données.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>L'indice <strong>IVF_PQ</strong> est un algorithme d'indexation <strong>basé sur la quantification</strong>, destiné à la recherche approximative du plus proche voisin dans des espaces de haute dimension. Bien qu'il ne soit pas aussi rapide que certaines méthodes basées sur les graphes, <strong>IVF_PQ</strong> nécessite souvent beaucoup moins de mémoire, ce qui en fait un choix pratique pour les grands ensembles de données.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> signifie « <strong>Inverted File with Product Quantization</strong> » (fichier inversé avec quantification par produit), une approche hybride qui combine indexation et compression pour une recherche et une récupération efficaces de vecteurs. Elle s'appuie sur deux composants principaux : <strong>le fichier inversé (IVF)</strong> et <strong>la quantification par produit (PQ)</strong>.</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>L’IVF s’apparente à la création d’un index dans un livre. Au lieu de parcourir chaque page (ou, dans notre cas, chaque vecteur), on recherche des mots-clés spécifiques (clusters) dans l’index pour trouver rapidement les pages pertinentes (vecteurs). Dans notre scénario, les vecteurs sont regroupés en clusters, et l’algorithme effectuera sa recherche au sein de quelques clusters proches du vecteur de requête.</p>
<p>Voici comment cela fonctionne :</p>
<ol>
<li><p><strong>Regroupement :</strong> votre ensemble de données vectorielles est divisé en un nombre spécifié de clusters, à l’aide d’un algorithme de regroupement tel que k-means. Chaque cluster possède un centroïde (un vecteur représentatif du cluster).</p></li>
<li><p><strong>Affectation :</strong> chaque vecteur est affecté au cluster dont le centroïde est le plus proche de lui.</p></li>
<li><p><strong>Index inversé :</strong> un index est créé, mettant en correspondance chaque centroïde de cluster avec la liste des vecteurs affectés à ce cluster.</p></li>
<li><p><strong>Recherche :</strong> lorsque vous recherchez les voisins les plus proches, l’algorithme de recherche compare votre vecteur de requête aux centroïdes des grappes et sélectionne la ou les grappes les plus prometteuses. La recherche est ensuite restreinte aux vecteurs appartenant à ces grappes sélectionnées.</p></li>
</ol>
<p>Pour en savoir plus sur ses détails techniques, consultez <a href="/docs/fr/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>La quantification de produit (PQ)</strong> est une méthode de compression pour les vecteurs de haute dimension qui réduit considérablement les besoins en stockage tout en permettant des opérations de recherche de similarité rapides.</p>
<p>Le processus de PQ comprend les étapes clés suivantes :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Décomposition dimensionnelle</strong>: l’algorithme commence par décomposer chaque vecteur de haute dimension en <code translate="no">m</code> sous-vecteurs de taille égale. Cette décomposition transforme l’espace D-dimensionnel d’origine en <code translate="no">m</code> sous-espaces disjoints, chaque sous-espace contenant <em>D/m</em> dimensions. Le paramètre <code translate="no">m</code> contrôle la granularité de la décomposition et influence directement le taux de compression.</p></li>
<li><p><strong>Génération du livre de codes du sous-espace</strong>: au sein de chaque sous-espace, l’algorithme applique <a href="https://en.wikipedia.org/wiki/K-means_clustering">un regroupement par la méthode des k-moyennes</a> afin d’apprendre un ensemble de vecteurs représentatifs (centroïdes). Ces centroïdes forment collectivement un livre de codes pour ce sous-espace. Le nombre de centroïdes dans chaque livre de codes est déterminé par le paramètre <code translate="no">nbits</code>, chaque livre de codes contenant<sup>2nbits</sup> de centroïdes. Par exemple, si <code translate="no">nbits = 8</code>, chaque livre de codes contiendra 256 centroïdes. À chaque centroïde est attribué un index unique de <code translate="no">nbits</code> bits.</p></li>
<li><p><strong>Quantification</strong><strong>vectorielle</strong>: pour chaque sous-vecteur du vecteur d’origine, PQ identifie son centroïde le plus proche au sein du sous-espace correspondant à l’aide d’un type de métrique spécifique. Ce processus associe efficacement chaque sous-vecteur à son vecteur représentatif le plus proche dans le livre de codes. Au lieu de stocker l’intégralité des coordonnées du sous-vecteur, seul l’index du centroïde correspondant est conservé.</p></li>
<li><p><strong>Représentation compressée</strong>: la représentation compressée finale se compose d’ <code translate="no">m</code> s indices, un provenant de chaque sous-espace, collectivement appelés « <strong>codes PQ</strong> ». Ce codage réduit les besoins en stockage de <em>D × 32</em> bits (en supposant des nombres à virgule flottante de 32 bits) à <em>m</em> × <em>n</em> bits, ce qui permet d’obtenir une compression substantielle tout en préservant la capacité à approximer les distances entre vecteurs.</p></li>
</ol>
<p>Pour plus de détails sur le réglage et l’optimisation des paramètres, reportez-vous à la section « <a href="/docs/fr/ivf-pq.md#Index-params">Paramètres d’index</a> ».</p>
<div class="alert note">
<p>Considérons un vecteur de dimension <em>D = 128</em> utilisant des nombres à virgule flottante de 32 bits. Avec des paramètres PQ <em>m = 64</em> (sous-vecteurs) et <em>nbits = 8</em> (donc <em>k =</em><sup>2⁸</sup> <em>= 256</em> centroïdes par sous-espace), nous pouvons comparer les besoins en mémoire :</p>
<ul>
<li><p>Vecteur d’origine : 128 dimensions × 32 bits = 4 096 bits</p></li>
<li><p>Vecteur compressé par PQ : 64 sous-vecteurs × 8 bits = 512 bits</p></li>
</ul>
<p>Cela représente une réduction par 8 des besoins en mémoire.</p>
</div>
<p><strong>Calcul de la distance avec PQ</strong></p>
<p>Lors d’une recherche de similarité à l’aide d’un vecteur de requête, PQ permet un calcul efficace de la distance grâce aux étapes suivantes :</p>
<ol>
<li><p><strong>Prétraitement de la requête</strong></p>
<ul>
<li><p>Le vecteur de requête est décomposé en <code translate="no">m</code> sous-vecteurs, correspondant à la structure de décomposition PQ d’origine.</p></li>
<li><p>Pour chaque sous-vecteur de requête et son livre de codes correspondant (contenant<sup>2nbits</sup> de centroïdes), on calcule et on stocke les distances par rapport à tous les centroïdes.</p></li>
<li><p>Cela génère <code translate="no">m</code> s tables de consultation, chacune contenant<sup>2nbits</sup> de distances.</p></li>
</ul></li>
<li><p><strong>Approximation de la distance</strong></p>
<p>Pour tout vecteur de la base de données représenté par des codes PQ, sa distance approximative par rapport au vecteur de requête est calculée comme suit :</p>
<ul>
<li><p>Pour chacun des sous-vecteurs d’ <code translate="no">m</code>, récupérer la distance précalculée à partir de la table de consultation correspondante en utilisant l’index du centroïde stocké.</p></li>
<li><p>Additionner ces distances d’ <code translate="no">m</code> s pour obtenir la distance approximative selon un type de métrique spécifique (par exemple, la distance euclidienne).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>IVF PQ 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>L’index <strong>IVF_PQ</strong> combine les atouts de <strong>l’IVF</strong> et <strong>du PQ</strong> pour accélérer les recherches. Le processus se déroule en deux étapes :</p>
<ol>
<li><p><strong>Filtrage grossier avec IVF</strong>: l’IVF partitionne l’espace vectoriel en grappes, réduisant ainsi le champ de recherche. Au lieu d’évaluer l’ensemble des données, l’algorithme se concentre uniquement sur les grappes les plus proches du vecteur de requête.</p></li>
<li><p><strong>Comparaison fine avec PQ</strong>: au sein des grappes sélectionnées, PQ utilise des représentations vectorielles compressées et quantifiées pour calculer rapidement des distances approximatives.</p></li>
</ol>
<p>Les performances de l’index <strong>IVF_PQ</strong> sont fortement influencées par les paramètres qui contrôlent à la fois les algorithmes IVF et PQ. Le réglage de ces paramètres est essentiel pour obtenir des résultats optimaux pour un ensemble de données et une application donnés. Vous trouverez des informations plus détaillées sur ces paramètres et sur la manière de les régler dans <a href="/docs/fr/ivf-pq.md#Index-params">la section Paramètres d’index</a>.</p>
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
    </button></h2><p>Pour créer un index « <code translate="no">IVF_PQ</code> » sur un champ vectoriel dans Milvus, utilisez la méthode ` <code translate="no">add_index()</code> ` en spécifiant ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` et les paramètres supplémentaires de l’index.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans cette configuration :</p>
<ul>
<li><p><code translate="no">index_type</code>: Le type d’index à créer. Dans cet exemple, définissez la valeur sur ` <code translate="no">IVF_PQ</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Méthode utilisée pour calculer la distance entre les vecteurs. Les valeurs prises en charge sont notamment <code translate="no">COSINE</code>, <code translate="no">L2</code> et <code translate="no">IP</code>. Pour plus de détails, reportez-vous à <a href="/docs/fr/metric.md">la section Types de métriques</a>.</p></li>
<li><p><code translate="no">params</code>: Options de configuration supplémentaires pour la création de l’index.</p>
<ul>
<li><code translate="no">m</code>: Nombre de sous-vecteurs dans lesquels le vecteur doit être divisé.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de création disponibles pour l’index <code translate="no">IVF_PQ</code>, consultez la section « <a href="/docs/fr/ivf-pq.md#Index-building-params">Paramètres de création d’index</a> ».</p></li>
</ul>
<p>Une fois les paramètres d’index configurés, vous pouvez créer l’index en utilisant directement la méthode ` <code translate="no">create_index()</code> ` ou en transmettant les paramètres d’index à la méthode ` <code translate="no">create_collection</code> `. Pour plus de détails, consultez la section <a href="/docs/fr/create-collection.md">Créer une collection</a>.</p>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans cette configuration :</p>
<ul>
<li><p><code translate="no">params</code>: Options de configuration supplémentaires pour la recherche sur l’index.</p>
<ul>
<li><code translate="no">nprobe</code>: Nombre de clusters à rechercher.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de recherche disponibles pour l'index « <code translate="no">IVF_PQ</code> », consultez la section « <a href="/docs/fr/ivf-pq.md#Index-specific-search-params">Paramètres de recherche spécifiques à l'index</a> ».</p></li>
</ul>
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
    </button></h2><p>Cette section présente une vue d'ensemble des paramètres utilisés pour créer un index et effectuer des recherches sur celui-ci.</p>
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">params</code> lors de <a href="/docs/fr/ivf-pq.md#Build-index">la création d’un index</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion d'optimisation</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Nombre de grappes à créer à l'aide de l'algorithme k-means lors de la construction de l'index.</p></td>
     <td><p><strong>Type</strong>: Entier <strong>Plage</strong>: [1, 65536]</p><p><strong>Valeur par défaut</strong>: <code translate="no">128</code></p></td>
     <td><p>Des valeurs d'<code translate="no">nlist</code> s plus élevées améliorent le rappel en créant des clusters plus précis, mais augmentent le temps de création de l'index. Optimisez ce paramètre en fonction de la taille de l'ensemble de données et des ressources disponibles. Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>Nombre de sous-vecteurs (utilisés pour la quantification) en lesquels chaque vecteur de haute dimension doit être divisé au cours du processus de quantification.</p></td>
     <td><p><strong>Type</strong>: Entier <strong>Plage</strong>: [1, 65536]</p><p><strong>Valeur par défaut</strong>: Aucune</p></td>
     <td><p>Une valeur d’ <code translate="no">m</code> e plus élevée peut améliorer la précision, mais elle augmente également la complexité de calcul et l’utilisation de la mémoire. <code translate="no">m</code> doit être un diviseur de la dimension du vecteur (<em>D</em>) pour garantir une décomposition correcte. Une valeur couramment recommandée est <em>m = D/2</em>.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>Nombre de bits utilisés pour représenter l'indice du centroïde de chaque sous-vecteur sous forme compressée. Il détermine directement la taille de chaque livre de codes. Chaque livre de codes contiendra<sup>2n bits de</sup> centroïdes. Par exemple, si <code translate="no">nbits</code> est défini sur 8, chaque sous-vecteur sera représenté par un index de centroïde de 8 bits. Cela permet d’avoir<sup>2⁸</sup> (256) centroïdes possibles dans le livre de codes pour ce sous-vecteur.</p></td>
     <td><p><strong>Type</strong>: Entier <strong>Plage</strong>: [1, 24]</p><p><strong>Valeur par défaut</strong>: <code translate="no">8</code></p></td>
     <td><p>Une valeur plus élevée de ` <code translate="no">nbits</code> ` permet d’obtenir des livres de codes plus volumineux, ce qui peut conduire à des représentations plus précises des vecteurs d’origine. Cependant, cela implique également d’utiliser davantage de bits pour stocker chaque index, ce qui réduit le taux de compression. Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Indicateur booléen qui détermine si une étape de raffinement est appliquée pendant la recherche. Le raffinement consiste à reclasser les résultats initiaux en calculant les distances exactes entre le vecteur de requête et les candidats.</p></td>
     <td><p><strong>Type</strong>: Booléen <strong>Plage</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Valeur par défaut</strong>: <code translate="no">false</code></p></td>
     <td><p>Définissez la valeur sur « <code translate="no">true</code> » si une grande précision est essentielle et que vous pouvez tolérer des temps de recherche légèrement plus longs. Utilisez « <code translate="no">false</code> » si la vitesse est une priorité et qu’un léger compromis en matière de précision est acceptable.</p><p>Lorsque <code translate="no">refine</code> est défini sur <code translate="no">true</code>, <code translate="no">refine_type</code> doit également être défini ; sinon, aucun affinement n’est effectué.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Détermine la précision des données utilisées pendant le processus d’affinement. Cette précision doit être supérieure à celle des vecteurs compressés (telle que définie par les paramètres <code translate="no">m</code> et <code translate="no">nbits</code> ). Obligatoire lorsque <code translate="no">refine</code> est défini sur <code translate="no">true</code>.</p></td>
     <td><p><strong>Type</strong>: Chaîne de caractères <strong>Plage</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Valeur par défaut</strong>: Aucune</p></td>
     <td><p>Utilisez <code translate="no">FP32</code> ou <code translate="no">FLAT</code> pour une précision maximale au prix d’une consommation de mémoire plus importante, ou <code translate="no">SQ6</code>/<code translate="no">SQ8</code> pour une meilleure compression. <code translate="no">BF16</code> et <code translate="no">FP16</code> offrent une alternative équilibrée.</p></td>
   </tr>
</table>
<p>Par défaut, IVF_PQ entraîne le clustering k-means qui crée les partitions <code translate="no">nlist</code> à l’aide de <strong>SuperKMeans</strong>, une implémentation optimisée de k-means (<code translate="no">use_super_kmeans</code>, dont la valeur par défaut est <code translate="no">true</code>). Lorsque la dimension du vecteur est inférieure à 32, la construction de l’index revient automatiquement au clustering k-means standard. Pour désactiver SuperKMeans, définissez ` <code translate="no">use_super_kmeans</code> ` sur ` <code translate="no">false</code> ` dans l’ <code translate="no">params</code> de création d’index.</p>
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">search_params.params</code> lors <a href="/docs/fr/ivf-pq.md#Search-on-index">d’une recherche sur l’index</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Nombre de clusters à parcourir pour rechercher des candidats.</p></td>
     <td><p><strong>Type</strong>: Entier <strong>Plage</strong>: [1, <em>nlist</em>]</p><p><strong>Valeur par défaut</strong>: <code translate="no">8</code></p></td>
     <td><p>Des valeurs plus élevées permettent de rechercher davantage de clusters, ce qui améliore le rappel en élargissant le champ de recherche, mais au prix d'une latence accrue des requêtes. Définissez <code translate="no">nprobe</code> proportionnellement à <code translate="no">nlist</code> afin de trouver un équilibre entre vitesse et précision.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Facteur d’amplification qui contrôle le nombre de candidats supplémentaires examinés lors de l’étape d’affinement (reclassement), par rapport aux K premiers résultats demandés. S’applique uniquement lorsque l’index est construit avec <code translate="no">refine</code> défini sur <code translate="no">true</code>.</p></td>
     <td><p><strong>Type</strong>: Flottant <strong>Plage</strong>: [1, <em>float_max</em>)</p><p><strong>Valeur par défaut</strong>: <code translate="no">1</code></p></td>
     <td><p>Des valeurs plus élevées de ` <code translate="no">refine_k</code> ` peuvent améliorer le rappel et la précision, mais augmentent également la durée de la recherche et l’utilisation des ressources. Une valeur de 1 signifie que le processus de raffinement ne prend en compte que les K premiers résultats initiaux.</p></td>
   </tr>
</table>
