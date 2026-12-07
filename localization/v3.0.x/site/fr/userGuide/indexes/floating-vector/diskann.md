---
id: diskann.md
title: DISKANN
summary: >-
  Dans les scénarios à grande échelle, où les ensembles de données peuvent
  comporter des milliards, voire des billions de vecteurs, les méthodes standard
  d’indexation en mémoire (par exemple, HNSW, IVF_FLAT) ne parviennent souvent
  pas à suivre le rythme en raison des limites de mémoire. DISKANN propose une
  approche basée sur le disque qui relève ces défis en garantissant une
  précision et une vitesse de recherche élevées lorsque la taille de l'ensemble
  de données dépasse la mémoire vive disponible.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Dans les scénarios à grande échelle, où les ensembles de données peuvent comporter des milliards, voire des billions de vecteurs, les méthodes d’indexation en mémoire standard (par exemple, <a href="/docs/fr/hnsw.md">HNSW</a>, <a href="/docs/fr/ivf-flat.md">IVF_FLAT</a>) ne parviennent souvent pas à suivre le rythme en raison des limitations de mémoire. <strong>DISKANN</strong> propose une approche basée sur le disque qui relève ces défis en conservant une précision et une vitesse de recherche élevées lorsque la taille de l'ensemble de données dépasse la mémoire vive disponible.</p>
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
    </button></h2><p><strong>DISKANN</strong> combine deux techniques clés pour une recherche vectorielle efficace :</p>
<ul>
<li><p><strong>Vamana Graph</strong> – Un index <strong>basé sur le disque</strong> et <strong>sur un graphe</strong> qui relie les points de données (ou vecteurs) pour une navigation efficace lors de la recherche.</p></li>
<li><p><strong>Quantification des produits (PQ)</strong> – Une méthode de compression <strong>en mémoire</strong> qui réduit la taille des vecteurs, permettant ainsi de calculer rapidement la distance approximative entre eux.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Construction de l’index<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Graph Vamana</h4><p>Le graphe Vamana est au cœur de la stratégie sur disque de DISKANN. Il peut traiter des ensembles de données très volumineux, car il n’a pas besoin de résider entièrement en mémoire pendant ou après sa construction.</p>
<p>La figure suivante illustre la construction d’un graphe Vamana.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Connexions aléatoires initiales :</strong> chaque point de données (vecteur) est représenté par un nœud dans le graphe. Ces nœuds sont initialement connectés de manière aléatoire, formant ainsi un réseau dense. En général, un nœud commence avec environ 500 arêtes (ou connexions) pour assurer une large connectivité.</p></li>
<li><p><strong>Affinement pour plus d’efficacité :</strong> le graphe aléatoire initial est soumis à un processus d’optimisation afin de le rendre plus efficace pour la recherche. Cela implique deux étapes clés :</p>
<ul>
<li><p><strong>Élimination des arêtes redondantes :</strong> l’algorithme supprime les connexions inutiles en fonction des distances entre les nœuds. Cette étape privilégie les arêtes de meilleure qualité.</p>
<p>Le paramètre « <code translate="no">max_degree</code> » limite le nombre maximal d’arêtes par nœud. Une valeur plus élevée de « <code translate="no">max_degree</code> » entraîne un graphe plus dense, ce qui permet potentiellement de trouver des voisins plus pertinents (rappel plus élevé), mais augmente également l’utilisation de la mémoire et le temps de recherche.</p></li>
<li><p><strong>Ajout de raccourcis stratégiques :</strong> Vamana introduit des arêtes à longue portée, reliant des points de données éloignés les uns des autres dans l’espace vectoriel. Ces raccourcis permettent aux recherches de se déplacer rapidement à travers le graphe, en contournant les nœuds intermédiaires et en accélérant considérablement la navigation.</p>
<p>Le paramètre « <code translate="no">search_list_size</code> » détermine l’ampleur du processus de raffinement du graphe. Une <code translate="no">search_list_size</code> plus élevée étend la recherche de voisins pendant la construction et peut améliorer la précision finale, mais augmente le temps de création de l’index.</p></li>
</ul></li>
</ol>
<p>Pour en savoir plus sur le réglage des paramètres, consultez la section « <a href="/docs/fr/diskann.md#DISKANN-params">Paramètres DISKANN</a> ».</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN utilise <strong>le PQ</strong> pour compresser des vecteurs de haute dimension en représentations plus compactes (<strong>codes PQ</strong>), qui sont stockées en mémoire afin de permettre des calculs rapides de distances approximatives.</p>
<p>Le paramètre « <code translate="no">pq_code_budget_gb_ratio</code> » gère l’empreinte mémoire dédiée au stockage de ces codes PQ. Il représente un rapport entre la taille totale des vecteurs (en gigaoctets) et l’espace alloué au stockage des codes PQ. Vous pouvez calculer le budget réel alloué aux codes PQ (en gigaoctets) à l’aide de cette formule :</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>où :</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> est la taille totale des vecteurs (en gigaoctets).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> est un rapport défini par l’utilisateur, représentant la fraction de la taille totale des données réservée aux codes PQ. Ce paramètre permet de trouver un compromis entre la précision de la recherche et les ressources mémoire. Pour plus d’informations sur le réglage des paramètres, reportez-vous à <a href="/docs/fr/diskann.md#Configure-DISKANN">la section « Configurations DISKANN</a> ».</p></li>
</ul>
<p>Pour plus de détails techniques sur la méthode PQ sous-jacente, consultez <a href="/docs/fr/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h3 id="Search-process" class="common-anchor-header">Processus de recherche<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Une fois l’index (le graphe de Vamana sur disque et les codes PQ en mémoire) construit, DISKANN effectue des recherches ANN comme suit :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Requête et point d’entrée :</strong> un vecteur de requête est fourni pour localiser ses voisins les plus proches. DISKANN part d’un point d’entrée sélectionné dans le graphe de Vamana, souvent un nœud proche du centroïde global de l’ensemble de données. Le centroïde global représente la moyenne de tous les vecteurs, ce qui permet de minimiser la distance de traversée du graphe pour trouver les voisins souhaités.</p></li>
<li><p><strong>Exploration du voisinage :</strong> l’algorithme rassemble les voisins potentiels (cercles rouges sur la figure) à partir des arêtes du nœud actuel, en exploitant les codes PQ en mémoire pour estimer les distances entre ces candidats et le vecteur de requête. Ces voisins potentiels sont les nœuds directement connectés au point d’entrée sélectionné par des arêtes du graphe de Vamana.</p></li>
<li><p><strong>Sélection des nœuds pour un calcul précis des distances :</strong> à partir des résultats approximatifs, un sous-ensemble des voisins les plus prometteurs (cercles verts sur la figure) est sélectionné pour des évaluations précises des distances à l’aide de leurs vecteurs originaux non compressés. Cela nécessite la lecture de données sur le disque, ce qui peut prendre du temps. DISKANN utilise deux paramètres pour contrôler cet équilibre délicat entre précision et vitesse :</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: un <code translate="no">beam_width_ratio</code> qui contrôle l’étendue de la recherche, en déterminant le nombre de voisins candidats sélectionnés en parallèle pour explorer leurs voisins. Un plus élevé entraîne une exploration plus large, pouvant conduire à une plus grande précision mais augmentant également le coût de calcul et les E/S disque. La largeur du faisceau, c’est-à-dire le nombre de nœuds sélectionnés, est déterminée à l’aide de la formule suivante : <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: La proportion de mémoire allouée à la mise en cache des données disque fréquemment consultées. Cette mise en cache permet de minimiser les E/S disque, ce qui accélère les recherches répétées puisque les données se trouvent déjà en mémoire.</p></li>
</ul>
<p>Pour en savoir plus sur le réglage des paramètres, consultez <a href="/docs/fr/diskann.md#Configure-DISKANN">les configurations DISKANN</a>.</p></li>
<li><p><strong>Exploration itérative :</strong> la recherche affine de manière itérative l’ensemble des candidats, en effectuant à plusieurs reprises des évaluations approximatives (à l’aide de PQ) suivies de vérifications précises (à l’aide des vecteurs originaux provenant du disque) jusqu’à ce qu’un nombre suffisant de voisins soit trouvé.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Activer DISKANN dans Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Par défaut, <strong>DISKANN</strong> est désactivé dans Milvus afin de privilégier la vitesse des index en mémoire pour les ensembles de données qui tiennent facilement dans la RAM. Cependant, si vous travaillez avec des ensembles de données volumineux ou si vous souhaitez tirer parti de l’évolutivité et de l’optimisation SSD <strong>de DISKANN</strong>, vous pouvez facilement l’activer.</p>
<p>Voici comment activer DISKANN dans Milvus :</p>
<ol>
<li><p><strong>Mettez à jour le fichier de configuration de Milvus</strong></p>
<ol>
<li><p>Localisez votre fichier de configuration Milvus<strong>.</strong> (Reportez-vous à la documentation Milvus sur la configuration pour savoir comment trouver ce fichier.)</p></li>
<li><p>Recherchez le paramètre ` <code translate="no">queryNode.enableDisk</code> ` et définissez sa valeur sur ` <code translate="no">true</code>` :</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Optimiser le stockage pour DISKANN</strong></p></li>
</ol>
<p>Pour garantir les meilleures performances avec DISKANN, il est recommandé de stocker vos données Milvus sur un SSD NVMe rapide. Voici comment procéder pour les déploiements Milvus autonomes et en cluster :</p>
<ul>
<li><p><strong>Milvus autonome</strong></p>
<ul>
<li><p>Montez le répertoire de données Milvus sur un SSD NVMe au sein du conteneur Milvus. Vous pouvez effectuer cette opération dans le fichier ` <code translate="no">docker-compose.yml</code> ` ou à l’aide d’autres outils de gestion de conteneurs.</p></li>
<li><p>Par exemple, si votre SSD NVMe est monté à l'emplacement <code translate="no">/mnt/nvme</code>, vous devrez mettre à jour la section <code translate="no">volumes</code>de votre fichier <code translate="no">docker-compose.yml</code> comme suit :</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Cluster Milvus</strong></p>
<ul>
<li><p>Montez le répertoire de données Milvus sur un SSD NVMe dans les conteneurs QueryNode et IndexNode. Vous pouvez y parvenir via votre configuration d’orchestration de conteneurs.</p></li>
<li><p>En montant les données sur un SSD NVMe dans les deux types de nœuds, vous garantissez des vitesses de lecture et d’écriture élevées pour les opérations de recherche et d’indexation.</p></li>
</ul></li>
</ul>
<p>Une fois ces modifications effectuées, redémarrez votre instance Milvus pour que les paramètres prennent effet. Désormais, Milvus tirera parti des capacités de DISKANN pour traiter de grands ensembles de données, offrant ainsi une recherche vectorielle efficace et évolutive.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Configurer DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>Les paramètres liés à DISKANN ne peuvent être configurés que via votre fichier de configuration Milvus (<code translate="no">milvus.yaml</code>) :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Pour plus de détails sur la description des paramètres, consultez la documentation sur <a href="/docs/fr/diskann.md#DISKANN-params">les paramètres DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">Paramètres DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Le réglage fin des paramètres de DISKANN vous permet d’adapter son comportement à votre ensemble de données et à votre charge de travail de recherche spécifiques, en trouvant le juste équilibre entre vitesse, précision et utilisation de la mémoire.</p>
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
    </button></h3><p>Ces paramètres influencent la manière dont l’index DISKANN est construit. Leur ajustement peut avoir un impact sur la taille de l’index, le temps de construction et la qualité de la recherche.</p>
<div class="alert note">
<p>Tous les paramètres de création d’index figurant dans la liste ci-dessous ne peuvent être configurés que via votre fichier de configuration Milvus (<code translate="no">milvus.yaml</code>)</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Contrôle le nombre maximal de connexions (arêtes) que chaque point de données peut avoir dans le graphe Vamana.</p></td>
     <td><p><strong>Type</strong>: Entier
 <strong>Plage</strong>: [1, 512]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">56</code></p></td>
     <td><p>Des valeurs plus élevées créent des graphes plus denses, ce qui peut augmenter le rappel (trouver des résultats plus pertinents), mais aussi accroître l'utilisation de la mémoire et le temps de construction. 
 Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Lors de la construction de l’index, ce paramètre définit la taille de l’ensemble de candidats utilisé pour rechercher les voisins les plus proches de chaque nœud. Pour chaque nœud ajouté au graphe, l’algorithme tient à jour une liste des meilleurs candidats trouvés jusqu’à présent <code translate="no">search_list_size</code>. La recherche de voisins s’arrête lorsque cette liste ne peut plus être améliorée. À partir de ce pool de candidats final, les nœuds les mieux classés <code translate="no">max_degree</code> sont sélectionnés pour former les arêtes finales.</p></td>
     <td><p><strong>Type</strong>: Entier
 <strong>Plage</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">100</code></p></td>
     <td><p>Une valeur plus élevée pour <code translate="no">search_list_size</code> augmente la probabilité de trouver les véritables voisins les plus proches pour chaque nœud, ce qui peut se traduire par un graphe de meilleure qualité et de meilleures performances de recherche (rappel). Cependant, cela se fait au prix d’un temps de construction de l’index nettement plus long. Cette valeur doit toujours être supérieure ou égale à <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Contrôle la quantité de mémoire allouée à la mise en cache des parties du graphe fréquemment consultées pendant la construction de l’index.</p></td>
     <td><p><strong>Type</strong>: Float
 <strong>Plage</strong>: [0,0 ; 0,3)</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Une valeur plus élevée alloue davantage de mémoire à la mise en cache, ce qui réduit considérablement les E/S disque mais consomme davantage de mémoire système. Une valeur plus faible utilise moins de mémoire pour la mise en cache, ce qui peut augmenter le besoin d’accès au disque.
Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [0,0 ; 0,3).</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Contrôle la taille des codes PQ (représentations compressées des points de données) par rapport à la taille des données non compressées.</p></td>
     <td><p><strong>Type</strong>: Float
 <strong>Plage</strong>: (0,0 ; 0,25]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Un rapport plus élevé permet d’obtenir des résultats de recherche plus précis en allouant une plus grande proportion de mémoire aux codes PQ, ce qui permet de stocker efficacement davantage d’informations sur les vecteurs d’origine. Cependant, cela nécessite davantage de mémoire, ce qui limite la capacité à traiter de grands ensembles de données.
 Un rapport plus faible réduit l’utilisation de la mémoire mais peut nuire à la précision, car des codes PQ plus petits conservent moins d’informations. Cette approche convient aux scénarios où les contraintes de mémoire sont un problème, permettant potentiellement l’indexation d’ensembles de données plus volumineux.</p>
<p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : (0,0625, 0,25]</p></td>
   </tr>
</table>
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
    </button></h3><p>Ces paramètres influencent la manière dont DISKANN effectue les recherches. Leur ajustement peut avoir un impact sur la vitesse de recherche, la latence et l’utilisation des ressources.</p>
<div class="alert note">
<p>Les <code translate="no">BeamWidthRatio</code> s de la liste ci-dessous ne peuvent être configurées que via votre fichier de configuration Milvus (<code translate="no">milvus.yaml</code>)</p>
<p>Les <code translate="no">search_list</code> s de la liste ci-dessous ne peuvent être configurées que dans les paramètres de recherche du SDK.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Paramètre</p></th>
     <th><p>Description</p></th>
     <th><p>Plage de valeurs</p></th>
     <th><p>Suggestion de réglage</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Contrôle le degré de parallélisme pendant la recherche en déterminant le nombre maximal de requêtes d'E/S disque parallèles par rapport au nombre de cœurs de processeur disponibles.</p></td>
     <td><p><strong>Type</strong>: nombre à virgule flottante
 <strong>Plage</strong>: [1, max(128 / nombre de cœurs de processeur, 16)]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Des valeurs plus élevées augmentent le parallélisme, ce qui peut accélérer la recherche sur les systèmes équipés de processeurs puissants et de SSD. Cependant, un réglage trop élevé peut entraîner une contention excessive des ressources.
Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [1,0 ; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Lors d’une opération de recherche, ce paramètre détermine la taille du pool de candidats que l’algorithme maintient au fur et à mesure qu’il parcourt le graphe. Une valeur plus élevée augmente les chances de trouver les véritables voisins les plus proches (rappel plus élevé), mais augmente également la latence de la recherche.</p></td>
     <td><p><strong>Type</strong>: Entier
 <strong>Plage</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">100</code></p></td>
     <td><p>Pour un bon équilibre entre performances et précision, il est recommandé de définir cette valeur à un niveau égal ou légèrement supérieur au nombre de résultats que vous souhaitez récupérer (top_k).</p></td>
   </tr>
</table>
