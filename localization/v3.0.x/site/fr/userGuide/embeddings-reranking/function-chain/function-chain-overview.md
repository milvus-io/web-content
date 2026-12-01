---
id: function-chain-overview.md
title: Présentation de la chaîne de fonctionsCompatible with Milvus 3.0.0+
summary: >-
  Découvrez comment Function Chain définit des pipelines de reclassement
  ordonnés et tenant compte des étapes sur les niveaux L0, L1 et L2 pour la
  recherche classique et la recherche hybride.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Présentation de la chaîne de fonctions<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>La chaîne de fonctions définit un pipeline ordonné de reclassement par requête, appliqué aux candidats générés par la recherche Milvus et <a href="/docs/fr/multi-vector-search.md">la recherche hybride</a>. Chaque opération pouvant utiliser des valeurs produites précédemment dans la même chaîne, vous pouvez définir explicitement des politiques de fusion, de notation, de classement et de filtrage des candidats en plusieurs étapes.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Pourquoi les chaînes de fonctions existent-elles ?<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Prenons l’exemple d’une application de recherche de contenu. La recherche vectorielle classe les articles en fonction de leur similarité sémantique, mais la similarité à elle seule reflète rarement l’intégralité de la politique de classement. L’application peut également avoir besoin de privilégier les articles récents et les contenus que les lecteurs ont jugés populaires.</p>
<p>Cette politique de classement ne se résume pas à un simple calcul : chaque étape dépend des valeurs générées par les étapes précédentes. La chaîne de fonctions modélise cette dépendance sous la forme d’un pipeline ordonné :</p>
<ol>
<li>Convertir la date de publication de chaque article en un score de récence.</li>
<li>Combiner la similarité vectorielle, la récence et la popularité normalisée en un seul score de classement.</li>
<li>Trier les candidats en fonction du score combiné.</li>
<li>Conserver les meilleurs candidats.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Fonctionnement d’une chaîne de fonctions<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Une chaîne de fonctions traite les candidats de recherche à travers une séquence ordonnée <strong>d’opérateurs</strong>— des étapes individuelles qui transforment l’ensemble des candidats, telles que le calcul de valeurs (<code translate="no">map</code>), le réordonnancement des résultats (<code translate="no">sort</code>), le filtrage des résultats (<code translate="no">limit</code>) ou la fusion de sous-recherches hybrides (<code translate="no">merge</code>). L’exemple de recherche d’articles ci-dessous suit une chaîne unique depuis ses entrées, en passant par chaque opérateur, jusqu’à la réponse finale de la recherche.</p>
<h3 id="Inputs" class="common-anchor-header">Entrées<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Avant l’exécution de tout opérateur, la recherche vectorielle compare le vecteur de requête au champ « <code translate="no">embedding</code> » stocké et produit un ensemble initial de candidats. Le diagramme montre comment les champs de la collection et les valeurs issues de la recherche vectorielle entrent dans la chaîne :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Entrées candidates entrant dans une chaîne de fonctions</span>
  
 </span></p>
<p>Chaque candidat entre dans la chaîne avec trois catégories de valeurs :</p>
<ul>
<li><strong>Champs système</strong>: Milvus fournit la clé primaire dans « <code translate="no">$id</code> » (en lecture seule) et le résultat initial de la recherche vectorielle dans « <code translate="no">$score</code> » (en lecture et en écriture).</li>
<li><strong>Champs d’entrée de la collection</strong>: Milvus récupère automatiquement tous les champs de la collection référencés par les expressions de la chaîne — ici, <code translate="no">published_at</code> et <code translate="no">popularity</code>.</li>
<li><strong>Signaux dérivés</strong>: <code translate="no">published_at</code> est une valeur de type <code translate="no">TIMESTAMPTZ</code> représentant un temps absolu plutôt qu’un signal de classement comparable ; la chaîne la transforme donc en un score numérique. En revanche, <code translate="no">popularity</code> stocke déjà un score précalculé (où une valeur élevée est préférable) normalisé par rapport à <code translate="no">[0, 1]</code>; la chaîne l’utilise donc directement.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Exécution étape par étape<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Chaque opérateur transforme l’ensemble des candidats et transmet les candidats mis à jour à l’opérateur suivant. Le diagramme suit les cinq mêmes candidats à travers quatre opérateurs :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Parcours étape par étape des candidats à travers les opérateurs `map`, `sort` et `limit`</span>
  
 </span></p>
<p>La chaîne traite les candidats dans l’ordre :</p>
<ol>
<li><strong>Dérivation de « <code translate="no">freshness</code> »</strong>: le premier opérateur « <code translate="no">map</code> » évalue une expression de décroissance sur <code translate="no">published_at</code> et écrit le score de récence dans une variable intermédiaire nommée <code translate="no">freshness</code>. Les variables intermédiaires n’existent que pendant l’exécution de la requête.</li>
<li><strong>Réécriture de l’« <code translate="no">$score</code> »</strong>: le deuxième opérateur « <code translate="no">map</code> » calcule une combinaison pondérée (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) et réécrit le résultat dans <code translate="no">$score</code>. La mise à jour de <code translate="no">$score</code> modifie les scores des candidats sans changer leur ordre ni leur nombre.</li>
<li><strong>Trier les candidats</strong>: l’opérateur <code translate="no">sort</code> réorganise les candidats par ordre décroissant selon la valeur réécrite de <code translate="no">$score</code> et utilise <code translate="no">$id</code> par ordre croissant comme critère de départage déterministe.</li>
<li><strong>Conserver les meilleurs candidats</strong>: l’opérateur « <code translate="no">limit(3)</code> » conserve les trois premiers candidats dans cet ordre et supprime les autres.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Vérifiez la direction et l’échelle des signaux avant de combiner les entrées.</strong> La combinaison pondérée applique vos pondérations directement aux valeurs brutes d’entrée sans les normaliser. Avant de combiner l’ <code translate="no">$score</code> avec des signaux métier, vérifiez que tous les signaux pointent dans la même direction et couvrent une plage comparable — par exemple, il n’est pas garanti que les scores d’ <code translate="no">COSINE</code> se situent dans la plage de l’ <code translate="no">[0, 1]</code> pour chaque jeu de données. Consultez <a href="/docs/fr/metric.md">la section Types de métriques</a> pour connaître la sémantique des scores de distance et de similarité.</p>
</blockquote>
</div>
<p>Lorsqu’une requête de recherche contient plusieurs vecteurs de requête, Milvus applique la chaîne indépendamment aux candidats de chaque vecteur de requête.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Résultats de la recherche<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Une chaîne de fonctions ne modifie pas les champs de la collection qui apparaissent dans la réponse de recherche, et elle ne modifie jamais les entités stockées. Le diagramme illustre cette séparation à l’aide de l’exemple d’article avec <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Entrées de la chaîne de fonctions par rapport à la projection de la réponse de recherche</span>
  
 </span></p>
<ul>
<li><strong>Les entrées de classement sont récupérées en interne</strong>: Milvus lit <code translate="no">published_at</code> et <code translate="no">popularity</code> car les expressions de la chaîne y font référence, sans les ajouter à la réponse.</li>
<li><strong>Les variables intermédiaires restent internes</strong>: les valeurs telles que <code translate="no">freshness</code> n’existent que pendant l’exécution de la chaîne et n’apparaissent jamais dans <code translate="no">output_fields</code>.</li>
<li><strong>Les champs de réponse restent sous le contrôle de <code translate="no">output_fields</code></strong>: chaque résultat renvoyé comprend son ID, son score final et uniquement les champs de collection demandés dans <code translate="no">output_fields</code> (ici, <code translate="no">title</code>). N’incluez <code translate="no">published_at</code> ou <code translate="no">popularity</code> dans <code translate="no">output_fields</code> que si votre application a besoin qu’ils soient renvoyés.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Choix d’une étape : L0, L1 et L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Chaque <code translate="no">FunctionChain</code> déclare une étape d’exécution (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> ou <code translate="no">L2_RERANK</code>). Dans Milvus, la recherche s’exécute par étapes sur les QueryNodes et le Proxy : chaque QueryNode effectue une recherche dans ses segments chargés et combine leurs résultats, tandis que le Proxy combine les résultats de tous les QueryNodes participants avant de renvoyer la réponse.</p>
<p>Le schéma montre où se situent ces trois étapes dans ce flux. QueryNode × N représente les QueryNodes participants, et Proxy est un composant distinct :</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Étapes d’exécution de la chaîne de fonctions entre les QueryNodes et le Proxy</span>
  
 </span></p>
<p>Choisissez l’étape qui correspond à la portée et aux capacités requises par votre politique de classement :</p>
<table>
<thead>
<tr><th style="text-align:left">Étape</th><th style="text-align:left">Où elle s’exécute</th><th style="text-align:left">Quand la choisir</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Par segment sur un QueryNode, avant la combinaison des résultats des segments</td><td style="text-align:left">Réévaluez les candidats dès le début afin qu’ils survivent à la réduction des segments, ou effectuez une évaluation locale au niveau du QueryNode, par exemple à l’aide de la fonction « <code translate="no">fn.xgboost(...)</code> ».</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Par QueryNode après la réduction locale des segments, avant de renvoyer les candidats en amont</td><td style="text-align:left">Réorganisez ou réduisez localement les candidats sur chaque QueryNode afin de limiter le volume de données envoyées en amont.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Globalement dans le Proxy, une fois les résultats de tous les QueryNodes combinés</td><td style="text-align:left"><strong>Choix par défaut</strong> pour le classement final multi-signaux, le reclassement à l’aide d’un modèle externe (<code translate="no">fn.rerank_model(...)</code>) ou la fusion de sous-recherches hybrides (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Gardez à l’esprit trois règles pratiques lors de l’affectation des étapes dans le code :</p>
<ul>
<li><strong>Ne configurez que les étapes dont vous avez besoin</strong>: la plupart des workflows ne nécessitent qu’une seule chaîne de <code translate="no">L2_RERANK</code>. Lorsqu’une requête comprend plusieurs étapes, Milvus les exécute toujours dans l’ordre <strong>L0 → L1 → L2</strong>, quel que soit l’ordre de la requête ; les variables intermédiaires ne sont pas conservées d’une étape à l’autre, et une étape ultérieure ne peut pas récupérer les candidats écartés précédemment.</li>
<li><strong>Les étapes L0 et L1 effectuent un tri automatique ; ce n’est pas le cas de L2</strong>: une fois qu’une chaîne L0 ou L1 est terminée, Milvus classe automatiquement les candidats restants par ordre décroissant d’ <code translate="no">$score</code> (en utilisant l’ <code translate="no">$id</code> croissant comme critère de départage) en vue de la réduction en amont. À l’étape L2, la réécriture <code translate="no">$score</code> ne réorganise pas les résultats, sauf si vous ajoutez explicitement <code translate="no">sort</code>.</li>
<li><strong>Recherche ordinaire et recherche hybride</strong>: dans la recherche ordinaire, L0, L1 et L2 sont toutes associées à une seule requête de recherche. Dans <a href="/docs/fr/multi-vector-search.md">la recherche hybride</a>, chaque sous-recherche peut, de manière facultative, exécuter sa propre chaîne L0 ou L1 avant la fusion, tandis qu’une chaîne L2 de niveau supérieur commence par <code translate="no">merge</code> pour fusionner les sous-recherches et appliquer le reclassement final.</li>
</ul>
<p>Function Chain ne peut pas être combinée dans une même requête avec des réclassificateurs hérités (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/fr/with-iterators.md">des itérateurs de recherche</a> ou <code translate="no">order_by</code>. Pour connaître la liste exacte des opérateurs autorisés, les exigences de version et les limites de compatibilité, consultez <a href="/docs/fr/function-chain-reference.md">la référence Function Chain</a>.</p>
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
<li>Suivez <a href="/docs/fr/get-started-with-function-chain.md">le guide « Premiers pas avec Function Chain</a> » pour créer et exécuter l’exemple de classement d’articles de bout en bout.</li>
<li>Combinez et reclassez des requêtes à vecteurs multiples dans <a href="/docs/fr/rerank-hybrid-search-with-function-chain.md">la recherche hybride Rerank avec la chaîne de fonctions</a>.</li>
<li>Évaluez les caractéristiques tabulaires sur QueryNode dans <a href="/docs/fr/rerank-with-xgboost.md">Rerank avec XGBoost</a>.</li>
<li>Comparez les approches et convertissez les classements existants dans « <a href="/docs/fr/choose-between-function-chain-and-rerank-functions.md">Choisir entre la chaîne de fonctions et les fonctions Rerank</a> ».</li>
<li>Consultez <a href="/docs/fr/function-chain-reference.md">la « Référence Function Chain</a> » pour connaître toutes les étapes prises en charge, les opérateurs (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), les expressions intégrées (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), les versions minimales requises et les règles de compatibilité.</li>
</ul>
