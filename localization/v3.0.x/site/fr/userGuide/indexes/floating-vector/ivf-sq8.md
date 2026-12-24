---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  L'index IVF_SQ8 est un algorithme d'indexation basé sur la quantification,
  conçu pour relever les défis liés aux recherches de similarité à grande
  échelle. Ce type d'index permet d'effectuer des recherches plus rapides tout
  en occupant beaucoup moins de mémoire que les méthodes de recherche
  exhaustive.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p>L'index <strong>IVF_SQ8</strong> est un algorithme d'indexation <strong>basé sur la quantification</strong>, conçu pour relever les défis liés à la recherche de similarités à grande échelle. Ce type d'index permet d'effectuer des recherches plus rapides tout en occupant beaucoup moins de mémoire que les méthodes de recherche exhaustive.</p>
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
    </button></h2><p>L'index IVF_SQ8 repose sur deux composants clés :</p>
<ul>
<li><p><strong>Fichier inversé (IVF)</strong>: organise les données en grappes, ce qui permet à l’algorithme de recherche de se concentrer uniquement sur les sous-ensembles de vecteurs les plus pertinents.</p></li>
<li><p><strong>Quantification scalaire (SQ8)</strong>: compresse les vecteurs sous une forme plus compacte, réduisant considérablement l’utilisation de la mémoire tout en conservant une précision suffisante pour des calculs de similarité rapides.</p></li>
</ul>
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
    </button></h3><p>L'IVF s'apparente à la création d'un index dans un livre. Au lieu de parcourir chaque page (ou, dans notre cas, chaque vecteur), vous recherchez des mots-clés spécifiques (grappes) dans l'index pour trouver rapidement les pages pertinentes (vecteurs). Dans notre scénario, les vecteurs sont regroupés en clusters, et l’algorithme effectuera sa recherche au sein de quelques clusters proches du vecteur de requête.</p>
<p>Voici comment cela fonctionne :</p>
<ol>
<li><p><strong>Regroupement :</strong> votre ensemble de données vectorielles est divisé en un nombre spécifié de clusters, à l’aide d’un algorithme de regroupement tel que k-means. Chaque cluster possède un centroïde (un vecteur représentatif du cluster).</p></li>
<li><p><strong>Affectation :</strong> chaque vecteur est affecté au cluster dont le centroïde est le plus proche de lui.</p></li>
<li><p><strong>Index inversé :</strong> un index est créé, mettant en correspondance chaque centroïde de cluster avec la liste des vecteurs affectés à ce cluster.</p></li>
<li><p><strong>Recherche :</strong> lorsque vous recherchez les voisins les plus proches, l’algorithme de recherche compare votre vecteur de requête aux centroïdes des grappes et sélectionne la ou les grappes les plus prometteuses. La recherche est ensuite restreinte aux vecteurs appartenant à ces grappes sélectionnées.</p></li>
</ol>
<p>Pour en savoir plus sur ses détails techniques, consultez <a href="/docs/fr/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>La quantification scalaire (SQ) est une technique utilisée pour réduire la taille des vecteurs de haute dimension en remplaçant leurs valeurs par des représentations plus petites et plus compactes. La variante <strong>SQ8</strong> utilise des entiers de 8 bits à la place des nombres à virgule flottante de 32 bits habituels pour stocker chaque valeur de dimension d’un vecteur. Cela réduit considérablement la quantité de mémoire nécessaire au stockage des données.</p>
<p>Milvus applique la variante 8 bits par défaut. Si la mémoire est extrêmement limitée, le paramètre de construction d’index « <code translate="no">sq_type</code> » vous permet également de passer aux variantes plus légères « <code translate="no">SQ6</code> » ou « <code translate="no">SQ4</code> », au prix d’une légère perte de précision. Pour plus de détails, consultez la section « <a href="/docs/fr/ivf-sq8.md#Index-building-params">Paramètres de construction d’index</a> ».</p>
<p>Voici comment fonctionne SQ8 :</p>
<ol>
<li><p><strong>Identification de la plage :</strong> identifiez d’abord les valeurs minimale et maximale du vecteur. Cette plage définit les limites de la quantification.</p></li>
<li><p><strong>Normalisation :</strong> normalisez les valeurs du vecteur sur une plage comprise entre 0 et 1 à l’aide de la formule suivante :</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Cela garantit que toutes les valeurs sont mappées proportionnellement dans une plage normalisée, les préparant ainsi à la compression.</p></li>
<li><p><strong>Compression 8 bits :</strong> multipliez la valeur normalisée par 255 (la valeur maximale d’un entier 8 bits) et arrondissez le résultat à l’entier le plus proche. Cela permet de compresser efficacement chaque valeur en une représentation 8 bits.</p></li>
</ol>
<p>Supposons que vous ayez une valeur de dimension de 1,2, avec une valeur minimale de -1,7 et une valeur maximale de 2,3. La figure suivante montre comment SQ8 est appliqué pour convertir une valeur float32 en un entier int8.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>L’index IVF_SQ8 combine les techniques IVF et SQ8 pour effectuer efficacement des recherches de similarité :</p>
<ol>
<li><p><strong>IVF restreint le champ de recherche</strong>: le jeu de données est divisé en grappes, et lorsqu’une requête est émise, IVF compare d’abord la requête aux centroïdes des grappes, en sélectionnant les grappes les plus pertinentes.</p></li>
<li><p><strong>SQ8 accélère les calculs de distance</strong>: au sein des clusters sélectionnés, SQ8 compresse les vecteurs en entiers de 8 bits, ce qui réduit l’utilisation de la mémoire et accélère les calculs de distance.</p></li>
</ol>
<p>En utilisant IVF pour cibler la recherche et SQ8 pour accélérer les calculs, IVF_SQ8 offre à la fois des temps de recherche rapides et une utilisation efficace de la mémoire.</p>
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
    </button></h2><p>Pour créer un index « <code translate="no">IVF_SQ8</code> » sur un champ vectoriel dans Milvus, utilisez la méthode ` <code translate="no">add_index()</code> ` en spécifiant les paramètres ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` et les paramètres supplémentaires pour l’index.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dans cette configuration :</p>
<ul>
<li><p><code translate="no">index_type</code>: Le type d’index à créer. Dans cet exemple, définissez la valeur sur ` <code translate="no">IVF_SQ8</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Méthode utilisée pour calculer la distance entre les vecteurs. Les valeurs prises en charge sont notamment <code translate="no">COSINE</code>, <code translate="no">L2</code> et <code translate="no">IP</code>. Pour plus de détails, reportez-vous à <a href="/docs/fr/metric.md">la section Types de métriques</a>.</p></li>
<li><p><code translate="no">params</code>: Options de configuration supplémentaires pour la création de l’index.</p>
<ul>
<li><code translate="no">nlist</code>: Nombre de clusters à créer à l'aide de l'algorithme k-means lors de la création de l'index.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de création disponibles pour l’index <code translate="no">IVF_SQ8</code>, consultez la section « <a href="/docs/fr/ivf-sq8.md#Index-building-params">Paramètres de création d’index</a> ».</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: Nombre de clusters à parcourir pour rechercher des candidats.</li>
</ul>
<p>Pour en savoir plus sur les paramètres de recherche disponibles pour l'index « <code translate="no">IVF_SQ8</code> », consultez la section <a href="/docs/fr/ivf-sq8.md#Index-specific-search-params">«Paramètres de recherche spécifiques à l'index</a>».</p></li>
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">params</code> lors de <a href="/docs/fr/ivf-sq8.md#Build-index">la création d’un index</a>.</p>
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
     <td><p><strong>Type</strong>: Entier
 <strong>Plage</strong>: [1, 65536]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">128</code></p></td>
     <td><p>Des valeurs d'<code translate="no">nlist</code> s plus élevées améliorent le rappel en créant des clusters plus précis, mais augmentent le temps de création de l'index. Optimisez ce paramètre en fonction de la taille de l'ensemble de données et des ressources disponibles.
Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>Variante de quantification scalaire utilisée pour compresser les vecteurs. « <code translate="no">SQ8</code> » stocke chaque valeur de dimension sous forme d’entier de 8 bits ; « <code translate="no">SQ6</code> » et « <code translate="no">SQ4</code> » stockent des codes de 6 et 4 bits respectivement, pour un encombrement mémoire réduit au détriment de la précision.</p></td>
     <td><p><strong>Type</strong>: Chaîne de caractères
 <strong>Plage</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>La valeur par défaut <code translate="no">SQ8</code> offre un bon compromis entre l’utilisation de la mémoire et la précision.
 Choisissez <code translate="no">SQ6</code> ou <code translate="no">SQ4</code> uniquement lorsque la pression sur la mémoire est importante et qu’une légère perte de précision est acceptable.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Indicateur booléen qui détermine si une étape d’affinement est appliquée pendant la recherche. L’affinement consiste à reclasser les résultats initiaux en calculant les distances exactes entre le vecteur de requête et les candidats.</p></td>
     <td><p><strong>Type</strong>: Booléen
 <strong>Plage</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">false</code></p></td>
     <td><p>Définissez-le sur <code translate="no">true</code> si une précision élevée est essentielle et que vous pouvez tolérer des temps de recherche légèrement plus longs. Utilisez <code translate="no">false</code> si la vitesse est une priorité et qu’un léger compromis en matière de précision est acceptable.</p>
<p>Lorsque <code translate="no">refine</code> est défini sur <code translate="no">true</code>, <code translate="no">refine_type</code> doit également être défini ; sinon, aucun affinement n’est effectué.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Détermine la précision des données utilisées pendant le processus de raffinement. Cette précision doit être supérieure à celle des vecteurs compressés (telle que définie par le paramètre <code translate="no">sq_type</code> ). Obligatoire lorsque <code translate="no">refine</code> est défini sur <code translate="no">true</code>.</p></td>
     <td><p><strong>Type</strong>: Chaîne de caractères
 <strong>Plage</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Valeur par défaut</strong>: Aucune</p></td>
     <td><p>Utilisez <code translate="no">FP32</code> ou <code translate="no">FLAT</code> pour une précision maximale au prix d’une consommation de mémoire plus importante, ou <code translate="no">SQ6</code>/<code translate="no">SQ8</code> pour une meilleure compression. <code translate="no">BF16</code> et <code translate="no">FP16</code> offrent une alternative équilibrée.</p></td>
   </tr>
</table>
<p>Par défaut, IVF_SQ8 entraîne le clustering k-means qui crée les partitions <code translate="no">nlist</code> à l’aide de <strong>SuperKMeans</strong>, une implémentation optimisée de k-means (<code translate="no">use_super_kmeans</code>, dont la valeur par défaut est <code translate="no">true</code>). Lorsque la dimension du vecteur est inférieure à 32, la construction de l’index revient automatiquement au clustering k-means standard. Pour désactiver SuperKMeans, définissez ` <code translate="no">use_super_kmeans</code> ` sur ` <code translate="no">false</code> ` dans l’ <code translate="no">params</code> de création d’index.</p>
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
    </button></h3><p>Le tableau suivant répertorie les paramètres pouvant être configurés dans <code translate="no">search_params.params</code> lors <a href="/docs/fr/ivf-sq8.md#Search-on-index">d’une recherche sur l’index</a>.</p>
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
     <td><p><strong>Type</strong>: Entier
 <strong>Plage</strong>: [1, <em>nlist</em>]</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">8</code></p></td>
     <td><p>Des valeurs plus élevées permettent de rechercher davantage de clusters, ce qui améliore le rappel en élargissant le champ de recherche, mais au prix d'une latence accrue des requêtes.
Définissez <code translate="no">nprobe</code> proportionnellement à <code translate="no">nlist</code> afin de trouver un équilibre entre vitesse et précision.</p>
<p>Dans la plupart des cas, nous vous recommandons de définir une valeur comprise dans cette plage : [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Facteur d’amplification qui contrôle le nombre de candidats supplémentaires examinés lors de l’étape d’affinement (reclassement), par rapport aux K premiers résultats demandés. S’applique uniquement lorsque l’index est construit avec <code translate="no">refine</code> défini sur <code translate="no">true</code>.</p></td>
     <td><p><strong>Type</strong>: Float
 <strong>Plage</strong>: [1, <em>float_max</em>)</p>
<p><strong>Valeur par défaut</strong>: <code translate="no">1</code></p></td>
     <td><p>Des valeurs plus élevées de ` <code translate="no">refine_k</code> ` peuvent améliorer le rappel et la précision, mais augmentent également la durée de la recherche et la consommation de ressources. Une valeur de 1 signifie que le processus de raffinement ne prend en compte que les K premiers résultats initiaux.</p></td>
   </tr>
</table>
