---
id: knowhere.md
summary: Découvrez Knowhere dans Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>Cette rubrique présente Knowhere, le moteur d'exécution vectorielle central de Milvus.</p>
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
    </button></h2><p>Knowhere est le moteur d'exécution vectorielle central de Milvus, qui intègre plusieurs bibliothèques de recherche de similarité vectorielle, notamment <a href="https://github.com/facebookresearch/faiss">Faiss</a>, <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> et <a href="https://github.com/spotify/annoy">Annoy</a>. Knowhere est également conçu pour prendre en charge le calcul hétérogène. Il détermine sur quel matériel (CPU ou GPU) exécuter la création d’index et les requêtes de recherche. C’est de là que vient son nom : « savoir où » (know where) exécuter les opérations. D’autres types de matériel, notamment les DPU et les TPU, seront pris en charge dans les prochaines versions.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere dans l’architecture Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>La figure ci-dessous illustre la place de Knowhere dans l’architecture de Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>La couche la plus basse correspond au matériel du système. Au-dessus se trouvent les bibliothèques d’indexation tierces. À la couche supérieure, Knowhere interagit avec le nœud d’indexation et le nœud de requête via CGO, qui permet aux paquets Go d’appeler du code C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Avantages de Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>Voici les avantages de Knowhere par rapport à Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Prise en charge de BitsetView</h4><p>Milvus introduit un mécanisme de bitset pour mettre en œuvre la « suppression souple ». Un vecteur supprimé de manière souple existe toujours dans la base de données, mais ne sera pas pris en compte lors d’une recherche de similarité vectorielle ou d’une requête.</p>
<p>Chaque bit d’un bitset correspond à un vecteur indexé. Si un vecteur est marqué par un « 1 » dans le bitset, cela signifie que ce vecteur est supprimé de manière non définitive et ne sera pas pris en compte lors d’une recherche vectorielle. Le paramètre bitset s’applique à toutes les API de requête d’index Faiss exposées dans Knowhere, y compris les index CPU et GPU.</p>
<p>Pour plus d’informations sur le mécanisme des bitsets, consultez la page <a href="/docs/fr/bitset.md">bitset</a>.</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Prise en charge de plusieurs mesures de similarité pour l’indexation des vecteurs binaires</h4><p>Knowhere prend en charge les métriques de similarité <a href="/docs/fr/metric.md#HAMMING-distance">de Hamming</a>, <a href="/docs/fr/metric.md#JACCARD-distance">Jaccard</a>, Tanimoto, Superstructure et Substructure. Les métriques Jaccard et Tanimoto peuvent être utilisées pour mesurer la similarité entre deux ensembles d’échantillons, tandis que les métriques Superstructure et Substructure permettent de mesurer la similarité entre des structures chimiques.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Prise en charge du jeu d’instructions AVX512</h4><p>Outre les jeux d’instructions <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> et <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a> déjà pris en charge par Faiss, Knowhere prend également en charge <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>, ce qui permet <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">d’améliorer les performances de création d’index et de requêtes de 20 % à 30 %</a> par rapport à AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Sélection automatique des instructions SIMD</h4><p>Knowhere prend en charge l’appel automatique des instructions SIMD appropriées (par exemple, SIMD SSE, AVX, AVX2 et AVX512) sur n’importe quel processeur (aussi bien sur site que sur des plateformes cloud), de sorte que les utilisateurs n’ont pas besoin de spécifier manuellement le drapeau SIMD (par exemple « -msse4 ») lors de la compilation.</p>
<p>Knowhere a été développé à partir d’une refonte du code source de Faiss. Les fonctions courantes (par exemple, le calcul de similarité) qui s’appuient sur des accélérations SIMD ont été extraites. Ensuite, pour chaque fonction, quatre versions (à savoir SSE, AVX, AVX2 et AVX512) sont implémentées et chacune est placée dans un fichier source distinct. Les fichiers source sont ensuite compilés individuellement avec le drapeau SIMD correspondant. Ainsi, lors de l’exécution, Knowhere peut choisir automatiquement les instructions SIMD les mieux adaptées en fonction des indicateurs actuels du processeur, puis lier les pointeurs de fonction appropriés à l’aide du hooking.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Autres optimisations de performances</h4><p>Consultez l’article <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">« Milvus : un système de gestion des données vectorielles spécialement conçu</a> » pour en savoir plus sur l’optimisation des performances de Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Structure du code de Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Les calculs dans Milvus impliquent principalement des opérations vectorielles et scalaires. Knowhere ne gère que les opérations liées à l’indexation vectorielle.</p>
<p>Un index est une structure de données indépendante des données vectorielles d’origine. En général, l’indexation nécessite quatre étapes : création d’un index, apprentissage des données, insertion des données et construction d’un index. Dans certaines applications d’IA, l’apprentissage des ensembles de données est séparé de la recherche vectorielle. Les données issues des ensembles de données sont d’abord entraînées, puis insérées dans une base de données vectorielle telle que Milvus en vue d’une recherche par similarité. Par exemple, les ensembles de données ouverts sift1M et sift1B font la distinction entre les données d’entraînement et les données de test.</p>
<p>Cependant, dans Knowhere, les données d’entraînement et celles destinées à la recherche sont identiques. Knowhere entraîne l’ensemble des données d’un <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">segment</a>, puis insère toutes les données entraînées et construit un index pour celles-ci.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: classe de base</h4><p><code translate="no">DataObj</code> est la classe de base de toutes les structures de données dans Knowhere. ` <code translate="no">Size()</code> ` est la seule méthode virtuelle de ` <code translate="no">DataObj</code>`. La classe `Index` hérite de ` <code translate="no">DataObj</code> ` avec un champ nommé « size_ ». La classe `Index` dispose également de deux méthodes virtuelles : ` <code translate="no">Serialize()</code> ` et ` <code translate="no">Load()</code>`. La classe ` <code translate="no">VecIndex</code> `, dérivée de ` <code translate="no">Index</code> `, est la classe de base virtuelle pour tous les index vectoriels. ` <code translate="no">VecIndex</code> ` fournit des méthodes telles que ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` et ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>classe de base</span>
  
 </span></p>
<p>D'autres types d'index sont répertoriés à droite dans la figure ci-dessus.</p>
<ul>
<li><p>L'index Faiss comporte deux classes de base : <code translate="no">FaissBaseIndex</code> pour tous les index sur des vecteurs à virgule flottante, et <code translate="no">FaissBaseBinaryIndex</code> pour tous les index sur des vecteurs binaires.</p></li>
<li><p><code translate="no">GPUIndex</code> est la classe de base de tous les index Faiss GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> est la classe de base de tous les index développés en interne. Étant donné que seuls les identifiants de vecteurs sont stockés dans un fichier d’index, la taille du fichier pour des vecteurs à 128 dimensions peut être réduite de deux ordres de grandeur.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: recherche par force brute</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>Techniquement parlant, <code translate="no">IDMAP</code> n’est pas un index, mais sert plutôt à la recherche par force brute. Lorsque des vecteurs sont insérés dans la base de données, ni l’entraînement des données ni la construction d’index ne sont nécessaires. Les recherches s’effectuent directement sur les données vectorielles insérées.</p>
<p>Toutefois, pour des raisons de cohérence du code, <code translate="no">IDMAP</code> hérite également de la classe <code translate="no">VecIndex</code> avec toutes ses interfaces virtuelles. L’utilisation de <code translate="no">IDMAP</code> est identique à celle des autres index.</p>
<h4 id="IVF-indices" class="common-anchor-header">Index IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Les index IVF (fichier inversé) sont les plus fréquemment utilisés. La classe ` <code translate="no">IVF</code> ` est dérivée de ` <code translate="no">VecIndex</code> ` et ` <code translate="no">FaissBaseIndex</code>`, et s’étend ensuite à ` <code translate="no">IVFSQ</code> ` et ` <code translate="no">IVFPQ</code>`. ` <code translate="no">GPUIVF</code> ` est dérivée de ` <code translate="no">GPUIndex</code> ` et ` <code translate="no">IVF</code>`. Ensuite, ` <code translate="no">GPUIVF</code> ` s’étend à son tour à ` <code translate="no">GPUIVFSQ</code> ` et ` <code translate="no">GPUIVFPQ</code>`.</p>
<p><code translate="no">IVFSQHybrid</code> Il s’agit d’un index hybride développé en interne. Un quantificateur grossier est exécuté sur le GPU tandis que la recherche dans le compartiment s’effectue sur le CPU. Ce type d’index permet de réduire les transferts de mémoire entre le CPU et le GPU en tirant parti de la puissance de calcul du GPU. <code translate="no">IVFSQHybrid</code> présente le même taux de rappel que <code translate="no">GPUIVFSQ</code>, mais offre de meilleures performances.</p>
<p>La structure de la classe de base pour les index binaires est relativement plus simple. <code translate="no">BinaryIDMAP</code> et <code translate="no">BinaryIVF</code> sont dérivés respectivement de <code translate="no">FaissBaseBinaryIndex</code> et <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Indices tiers</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>Index tiers</span>
  
 </span></p>
<p>Actuellement, seuls deux types d’index tiers sont pris en charge en dehors de Faiss : l’index basé sur un arbre <code translate="no">Annoy</code> et l’index basé sur un graphe <code translate="no">HNSW</code>. Ces deux index tiers courants et fréquemment utilisés sont tous deux dérivés de <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Ajouter des index à Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Si vous souhaitez ajouter de nouveaux index à Knowhere, vous pouvez commencer par vous référer aux index existants :</p>
<ul>
<li><p>Pour ajouter des index basés sur la quantification, consultez <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Pour ajouter des index basés sur des graphes, consultez <code translate="no">HNSW</code>.</p></li>
<li><p>Pour ajouter des index basés sur des arborescences, consultez <code translate="no">Annoy</code>.</p></li>
</ul>
<p>Après avoir consulté les index existants, vous pouvez suivre les étapes ci-dessous pour ajouter un nouvel index à Knowhere.</p>
<ol>
<li><p>Ajoutez le nom du nouvel index dans le fichier <code translate="no">IndexEnum</code>. Le type de données est « chaîne de caractères ».</p></li>
<li><p>Ajoutez une validation des données pour le nouvel index dans le fichier <code translate="no">ConfAdapter.cpp</code>. Cette validation sert principalement à vérifier les paramètres utilisés pour l'entraînement et les requêtes.</p></li>
<li><p>Créez un nouveau fichier pour le nouvel index. La classe de base du nouvel index doit inclure ` <code translate="no">VecIndex</code>` et l’interface virtuelle requise ` <code translate="no">VecIndex</code>`.</p></li>
<li><p>Ajoutez la logique de création de l’index dans le fichier « <code translate="no">VecIndexFactory::CreateVecIndex()</code> ».</p></li>
<li><p>Ajoutez un test unitaire dans le répertoire « <code translate="no">unittest</code> ».</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">Prochaines étapes<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Après avoir découvert le fonctionnement de Knowhere dans Milvus, vous souhaiterez peut-être également :</p>
<ul>
<li><p>Découvrir <a href="/docs/fr/index.md">les différents types d’index pris en charge par Milvus</a>.</p></li>
<li><p>Découvrir <a href="/docs/fr/bitset.md">le mécanisme des bitsets</a>.</p></li>
<li><p>Comprendre <a href="/docs/fr/data_processing.md">comment les données sont traitées</a> dans Milvus.</p></li>
</ul>
