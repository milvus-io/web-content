---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ est un index vectoriel sur disque qui étend les capacités de DISKANN
  afin de traiter des ensembles de données de l'ordre du milliard d'éléments
  sans dépasser les limites de la mémoire vive. Contrairement à DISKANN, qui
  conserve les vecteurs compressés en mémoire, AISAQ stocke toutes les données
  sur disque et propose deux modes permettant de trouver un équilibre entre
  performances et coûts de stockage.
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ est un index vectoriel sur disque qui étend <a href="/docs/fr/diskann.md">DISKANN</a> afin de traiter des ensembles de données de l'ordre du milliard d'enregistrements avec une empreinte DRAM minimale.</p>
<p>Contrairement à DISKANN, qui conserve les vecteurs compressés en mémoire, AISAQ est conçu selon une « architecture DRAM quasi nulle », ce qui signifie que toutes les structures de données sont stockées sur SSD.</p>
<p>AISAQ permet d’exploiter des bases de données à très grande échelle à l’aide de serveurs standard, tout en proposant des modes de fonctionnement permettant d’équilibrer les performances et les coûts de stockage.</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">Fonctionnement d’AISAQ<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Le schéma ci-dessus compare les schémas de stockage de <strong>DISKANN</strong>, <strong>AISAQ-Performance</strong> et <strong>AISAQ-Scale</strong>, et montre comment les données (vecteurs bruts, listes d’arêtes et codes PQ) sont réparties entre la RAM et le disque.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ vs DISKANN</span>
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">Principes de base : récapitulatif de DISKANN<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans DISKANN, les vecteurs bruts et les listes d’arêtes sont stockés sur disque, tandis que les vecteurs compressés au format PQ sont conservés en mémoire (DRAM).</p>
<p>Lorsque DISKANN parcourt un nœud (par exemple, <em>le vecteur 0</em>) :</p>
<ul>
<li><p>Il charge le vecteur brut (<strong>raw_vector_0</strong>) et sa liste d’arêtes (<strong>edgelist_0</strong>) depuis le disque.</p></li>
<li><p>La liste d’arêtes indique quels voisins visiter ensuite (les nœuds 2, 3 et 5 dans cet exemple).</p></li>
<li><p>Le vecteur brut est utilisé pour calculer la distance exacte par rapport au vecteur de requête en vue du classement.</p></li>
<li><p>Les données PQ en mémoire sont utilisées pour un filtrage par distance approximative afin de guider la traversée suivante.</p></li>
</ul>
<p>Comme les données PQ sont déjà mises en cache dans la DRAM, chaque visite de nœud ne nécessite qu’une seule opération d’E/S disque, ce qui permet d’atteindre une vitesse de requête élevée avec une utilisation modérée de la mémoire.</p>
<p>Pour une explication détaillée de ces composants et paramètres, reportez-vous à <a href="/docs/fr/diskann.md">DISKANN</a>.</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">Modes de fonctionnement d’AISAQ<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ propose deux modes de fonctionnement pour répondre à deux cas d’utilisation distincts :</p>
<p>Mode « Performance » : optimisé pour les applications nécessitant une faible latence et un débit élevé à grande échelle, telles que la recherche sémantique en ligne.</p>
<p>Mode « Scale » : optimisé pour les applications dont les contraintes de latence sont moins strictes, telles que le RAG et la recherche sémantique hors ligne, tout en permettant une extension rentable des ensembles de données à très grande échelle.</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">Mode « AISAQ-performance »</h4><p><strong>Le mode Performance d’AISAQ</strong> permet d’atteindre une « empreinte DRAM quasi nulle » en transférant les données PQ de la mémoire vers le disque, tout en maintenant un faible nombre d’IOPS grâce à la colocalisation et à la redondance des données.</p>
<ul>
<li><p>Le vecteur brut de chaque nœud, sa liste d’arêtes et les données PQ de ses voisins sont stockés ensemble sur disque.</p></li>
<li><p>Cette disposition garantit que l’accès à un nœud (par exemple, le vecteur 0) ne nécessite toujours qu’une seule opération d’E/S sur disque.</p></li>
<li><p>Les données PQ étant stockées de manière redondante à proximité de plusieurs nœuds, la taille du fichier d’index augmente considérablement, ce qui consomme davantage d’espace disque.</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">Mode AISAQ-scale</h4><p><strong>Le mode AISAQ-scale</strong> vise à réduire l’utilisation de l’espace disque tout en répondant aux exigences de performances des applications cibles.</p>
<p>Dans ce mode :</p>
<ul>
<li><p>les données PQ sont stockées séparément sur le disque, sans redondance.</p></li>
<li><p>Cette conception minimise la taille de l’index mais entraîne davantage d’opérations d’E/S lors de la traversée du graphe.</p></li>
<li><p>Pour atténuer la surcharge en IOPS, AISAQ introduit deux optimisations :</p>
<ul>
<li><p>Un algorithme de réorganisation qui trie les vecteurs PQ par ordre de priorité afin d’améliorer la localité des données.</p></li>
<li><p>Un cache PQ en DRAM (pq_read_page_cache_size) qui met en cache les données PQ fréquemment consultées.</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">Exemple de configuration<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">Paramètres d’AISAQ<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ hérite de certains paramètres de DISKANN : <code translate="no">max_degree</code>, <code translate="no">search_list_size</code> et <code translate="no">pq_code_budget_gb_ratio</code>.</p>
<p>Contrairement à DiskANN, AISAQ ne prend en charge que la navigation PQ et ne prend pas en charge le codec de navigation RABITQ proposé par DiskANN.</p>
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
    </button></h3><p>Ces paramètres influencent la manière dont l'index AISAQ est construit. Leur ajustement peut avoir un impact sur la taille de l'index, le temps de construction et la qualité de la recherche.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>Contrôle le nombre maximal de connexions (arêtes) que chaque point de données peut avoir dans le graphe Vamana.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, 512]</p><p><strong>Valeur par défaut</strong>: <code translate="no">56</code></p></td>
     <td><p>Des valeurs plus élevées créent des graphes plus denses, ce qui peut augmenter le rappel (trouver des résultats plus pertinents), mais aussi accroître l'utilisation de la mémoire et le temps de construction. Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [10, 100].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>Lors de la construction de l'index, ce paramètre définit la taille de l'ensemble de candidats utilisé pour rechercher les voisins les plus proches de chaque nœud. Pour chaque nœud ajouté au graphe, l'algorithme conserve une liste des search_list_size meilleurs candidats trouvés jusqu'à présent. La recherche de voisins s’arrête lorsque cette liste ne peut plus être améliorée. À partir de ce pool de candidats final, les nœuds ayant le plus grand max_degree sont sélectionnés pour former les arêtes finales.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, 512]</p><p><strong>Valeur par défaut</strong>: <code translate="no">100</code></p></td>
     <td><p>Une valeur search_list_size plus élevée augmente les chances de trouver les véritables voisins les plus proches pour chaque nœud, ce qui peut se traduire par un graphe de meilleure qualité et de meilleures performances de recherche (rappel). Cependant, cela se fait au prix d’un temps de construction de l’index nettement plus long. Cette valeur doit toujours être supérieure ou égale à max_degree.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>Nombre de vecteurs PQ stockés en ligne par nœud d’index (lus lors de l’accès au nœud, afin de réduire les E/S)</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [0, <em>max_degree</em>]</p><p><strong>Valeur par défaut</strong>: <code translate="no">-1</code></p></td>
     <td><p>Des valeurs plus élevées de ` <code translate="no">inline_pq</code> ` améliorent les performances mais augmentent l'espace disque.</p><p>Définissez <code translate="no">inline_pq</code>= 0 pour AISAQ en mode « scale ».</p><p>Définissez <code translate="no">inline_pq</code>= -1 pour remplir automatiquement tout espace inutilisé dans l'index avec des vecteurs PQ afin d'optimiser davantage AISAQ en mode « scale ».</p><p>Définissez ` <code translate="no">inline_pq</code>` = `<em>max_degree</em> ` pour AISAQ en mode performance.</p><p><code translate="no">inline_pq</code> Les valeurs comprises entre 0 et <em>max_degree</em> permettent de trouver un équilibre ajustable entre performances et consommation d’espace disque.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>Réorganise la structure de données des vecteurs PQ afin d’améliorer la localité des données et de réduire les accès au disque pendant la recherche (ignoré en mode performance).</p></td>
     <td><p><strong>Type</strong>: Booléen</p><p><strong>Plage</strong>: [true, false]</p><p><strong>Valeur par défaut</strong>: <code translate="no">true</code></p></td>
     <td><p>Lorsque cette option est activée (true), elle réduit les E/S pendant la recherche, avec pour seul inconvénient une légère augmentation de la mémoire utilisée et du temps de construction de l’index.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>Nombre de points d'entrée candidats pour optimiser la sélection du point d'entrée de recherche.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [0, 1000]</p><p><strong>Valeur par défaut</strong>: <code translate="no">100</code></p></td>
     <td><p>Des valeurs élevées peuvent réduire le temps de recherche en démarrant celle-ci à partir d’un point d’entrée plus proche.</p><p>Définissez des valeurs plus élevées pour les segments volumineux (par exemple, pour des vecteurs de 10 millions d'éléments et plus, utilisez la valeur 1 000).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>Contrôle la taille des codes PQ (représentations compressées des points de données) par rapport à la taille des données non compressées.</p></td>
     <td><p><strong>Type</strong>: Flottant</p><p><strong>Plage</strong>: (0,0 ; 0,25]</p><p><strong>Valeur par défaut</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Un rapport plus élevé permet d'obtenir des résultats de recherche plus précis, en stockant efficacement davantage d'informations sur les vecteurs d'origine, mais augmente la complexité de calcul lors de la recherche.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : (0,0417, 0,25].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>Contrôle la taille des codes PQ des vecteurs haute précision stockés dans l'index (utilisés pour le reclassement), par rapport à la taille des données non compressées.</p></td>
     <td><p><strong>Type</strong>: Flottant</p><p><strong>Plage</strong>: [0, 0,25]</p><p><strong>Valeur par défaut</strong>: <code translate="no">0.25</code></p></td>
     <td><p>Avec la valeur par défaut de 0,25, les vecteurs seront quantifiés à 25 % de leur taille d’origine (compression 4×), ce qui réduit l’encombrement sur le disque avec un impact relativement minime sur la précision.</p><p>Définissez la valeur 0 pour stocker des vecteurs en pleine précision dans l’index sur disque en vue du reclassement. Une valeur plus élevée offre un taux de rappel plus élevé, mais augmente l’utilisation du disque.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>Taille du cache des vecteurs PQ en DRAM (octets). Le cache des vecteurs PQ est chargé lors du chargement de l’index et utilisé pendant la recherche pour réduire les E/S (ignoré en mode performance).</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [0, 1073741824]</p><p><strong>Valeur par défaut</strong>: <code translate="no">0</code></p></td>
     <td><p>Un cache plus grand améliore les performances des requêtes mais augmente l'utilisation de la DRAM.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>Moteur d'E/S utilisé pour lire les vecteurs PQ à partir du disque. Ce paramètre est appliqué lors du chargement de l'index.</p></td>
     <td><p><strong>Type</strong>: Chaîne de caractères</p><p><strong>Options</strong>: <code translate="no">aio</code>, <code translate="no">uring</code></p><p><strong>Valeur par défaut</strong>: <code translate="no">aio</code></p></td>
     <td><p>Conservez la valeur par défaut (<code translate="no">aio</code>). Seul le moteur d'<code translate="no">aio</code> s par défaut est actuellement actif ; <code translate="no">uring</code> est réservé à une utilisation future.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>Contrôle la quantité de DRAM à utiliser pour la mise en cache des nœuds d’index fréquemment consultés</p><p>Ce cache est chargé lors du chargement de l’index et utilisé pendant la recherche afin de réduire les E/S.</p></td>
     <td><p><strong>Type</strong>: Float</p><p><strong>Plage</strong>: [0,0 ; 0,3)</p><p><strong>Valeur par défaut</strong>: <code translate="no">0</code></p></td>
     <td><p>Une valeur plus élevée alloue davantage de mémoire à la mise en cache, ce qui réduit les E/S disque mais consomme davantage de mémoire système. Une valeur plus faible utilise moins de mémoire pour la mise en cache, ce qui peut augmenter le besoin d’accès au disque.</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">Paramètres de recherche dans l'index<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Ces paramètres influencent la manière dont AISAQ effectue les recherches. Leur ajustement peut avoir un impact sur la vitesse de recherche, la latence et l'utilisation des ressources.</p>
<table>
   <tr>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Lors d'une opération de recherche, ce paramètre détermine la taille de l'ensemble de candidats que l'algorithme conserve au fur et à mesure qu'il parcourt le graphe. Une valeur plus élevée augmente les chances de trouver les véritables voisins les plus proches (rappel plus élevé), mais augmente également la latence de la recherche.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [topk, int32_max]</p><p><strong>Valeur par défaut</strong>: <code translate="no">16</code></p></td>
     <td><p>Pour un bon équilibre entre performances et précision, il est recommandé de définir cette valeur à un nombre égal ou légèrement supérieur au nombre de résultats que vous souhaitez récupérer (top_k).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>Contrôle le degré de parallélisme pendant la recherche en déterminant le nombre maximal de requêtes d’E/S disque parallèles pour lire les nœuds d’index.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, 16]</p><p><strong>Valeur par défaut</strong>: <code translate="no">2</code></p></td>
     <td><p>Des valeurs plus élevées augmentent le parallélisme, ce qui peut accélérer la recherche sur les systèmes équipés de processeurs puissants et de disques SSD. Cependant, une valeur trop élevée peut entraîner une contention excessive des ressources.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur de 2.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>Contrôle le degré de parallélisme pendant la recherche en déterminant le nombre maximal de requêtes d'E/S disque parallèles pour lire des groupes de vecteurs PQ voisins (ignoré en mode performance).</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [1, 4] ; doit être inférieur ou égal à <em>beamwidth</em></p><p><strong>Valeur par défaut</strong>: <code translate="no">1</code></p></td>
     <td><p>Des valeurs plus élevées augmentent le parallélisme, ce qui peut accélérer la recherche sur les systèmes équipés de processeurs puissants et de disques SSD. Cependant, une valeur trop élevée peut entraîner une contention excessive des ressources, car chaque groupe de vecteurs PQ voisins peut contenir jusqu’à max_degree vecteurs.</p><p>Dans la plupart des cas, nous vous recommandons de définir une valeur de 1.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>Taille du cache de lecture PQ en DRAM par thread de recherche (en octets). Il met en cache les pages de données fréquemment consultées contenant des vecteurs PQ (ignoré en mode performance et applicable uniquement lorsque « rearrange » est défini sur « true »).</p><p>La mémoire du cache de lecture PQ est réutilisée sur tous les segments AISAQ.</p></td>
     <td><p><strong>Type</strong>: Entier</p><p><strong>Plage</strong>: [0, 33554432]</p><p><strong>Valeur par défaut</strong>: <code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>Un cache plus grand améliore les performances des requêtes mais augmente l’utilisation de la DRAM.</p><p>Les valeurs recommandées vont de 2 Mio pour les petits segments (1 M de vecteurs), 5 Mio pour les segments moyens (50 M de vecteurs) et 10 Mio pour les grands segments (250 M de vecteurs).</p></td>
   </tr>
</table>
