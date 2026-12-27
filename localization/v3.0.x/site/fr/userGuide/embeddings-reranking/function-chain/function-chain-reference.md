---
id: function-chain-reference.md
title: Référence sur la chaîne de fonctionsCompatible with Milvus 3.0.0+
summary: >-
  Référence concernant les étapes de la chaîne de fonctions, les opérateurs, les
  expressions intégrées, les règles de fusion de recherche hybride et les
  limites de compatibilité.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Référence sur la chaîne de fonctions<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Utilisez la chaîne de fonctions pour personnaliser la manière dont les candidats issus de la recherche et <a href="/docs/fr/multi-vector-search.md">de la recherche hybride</a> sont fusionnés, notés, classés et filtrés. Ce guide de référence documente la structure de la chaîne, les opérateurs, les expressions intégrées, le comportement spécifique à chaque étape, les exigences minimales en matière de version et les limites de compatibilité.</p>
<p>Pour un guide pratique complet et applicable, consultez la section « <a href="/docs/fr/get-started-with-function-chain.md">Premiers pas avec la chaîne de fonctions</a> ». Pour des guides axés sur des tâches spécifiques, consultez les sections « <a href="/docs/fr/rerank-hybrid-search-with-function-chain.md">Réclassement de la recherche hybride avec la chaîne de fonctions</a> », « <a href="/docs/fr/rerank-with-xgboost.md">Réclassement avec XGBoost</a> » et « <a href="/docs/fr/choose-between-function-chain-and-rerank-functions.md">Choisir entre la chaîne de fonctions et les fonctions de reclassement</a> ». Pour le modèle d’exécution sur les QueryNodes et le Proxy, consultez <a href="/docs/fr/function-chain-overview.md">la section</a> « <a href="/docs/fr/function-chain-overview.md">Présentation de la chaîne de fonctions</a> ».</p>
<h2 id="Version-requirements" class="common-anchor-header">Exigences de version<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Version minimale du serveur par fonctionnalité :</p>
<table>
<thead>
<tr><th style="text-align:left">Fonctionnalité</th><th style="text-align:left">Version minimale du serveur</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">L0_RERANK</code> s de recherche standard et <code translate="no">L2_RERANK</code>, y compris <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> version</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left"><code translate="no">merge</code> de recherche hybride au niveau supérieur <code translate="no">L2_RERANK</code> et par sous-recherche <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Chemins de champs dynamiques (<code translate="no">$meta[...]</code>) comme entrées d'expression</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomie d’une chaîne de fonctions<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Une chaîne de fonctions se compose de trois couches : une <strong>étape</strong> d’exécution, une séquence ordonnée <strong>d’opérateurs</strong> et <strong>des expressions</strong> évaluées à l’intérieur des opérateurs <code translate="no">map</code>.</p>
<p>L'extrait structurel ci-dessous omet les arguments des expressions (indiqués dans les sections « <a href="#operators">Opérateurs</a> » et « <a href="#built-in-expressions">Expressions intégrées</a> ») :</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Chaque couche remplit un rôle distinct :</p>
<table>
<thead>
<tr><th style="text-align:left">Couche</th><th style="text-align:left">Rôle</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Étape</strong></td><td style="text-align:left">Déclare où la chaîne s'exécute : <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> ou <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Opérateurs</strong></td><td style="text-align:left">Transformations ordonnées appliquées à l'ensemble de candidats : <code translate="no">merge</code> (recherche hybride L2 uniquement), <code translate="no">map</code>, <code translate="no">sort</code> et <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Expressions</strong></td><td style="text-align:left">Calculs évalués à l'intérieur de <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> et <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Transmettez une chaîne ou une liste de chaînes (au maximum une par étape) à la fonction « <code translate="no">function_chains</code> » dans <code translate="no">search()</code>, <code translate="no">hybrid_search()</code> ou <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Opérateurs<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilisez ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` comme <strong>premier et unique</strong> opérateur de fusion dans une chaîne de niveau supérieur de type ` <code translate="no">L2_RERANK</code> ` pour <a href="/docs/fr/multi-vector-search.md">la recherche hybride</a>. ` <code translate="no">merge</code> ` fusionne les ensembles de candidats issus de toutes les sous-recherches de type ` <code translate="no">AnnSearchRequest</code> `, déduplique les résultats en fonction de l’identité des candidats, calcule l’ <code translate="no">$score</code> fusionné initial, puis transmet un ensemble de candidats unifié aux opérateurs suivants : ` <code translate="no">map</code>`, ` <code translate="no">sort</code>` et ` <code translate="no">limit</code> `.</p>
<p>L'extrait de code ci-dessous montre une chaîne L2 hybride de niveau supérieur commençant par <code translate="no">merge</code>, ainsi qu’une chaîne <code translate="no">L0_RERANK</code> facultative par sous-recherche sur un <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Stratégies et paramètres pris en charge par « <code translate="no">merge</code> » :</p>
<table>
<thead>
<tr><th style="text-align:left">Stratégie</th><th style="text-align:left">Paramètres acceptés</th><th style="text-align:left">Comportement</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (par défaut <code translate="no">60</code>, fini dans <code translate="no">(0, 16384)</code>), <code translate="no">weights</code> facultatif (un nombre à virgule flottante dans <code translate="no">[0, 1]</code> par sous-recherche)</td><td style="text-align:left">Fusion réciproque des rangs entre les sous-recherches. Rejette <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Obligatoire : <code translate="no">weights</code> (un nombre à virgule flottante dans <code translate="no">[0, 1]</code> par sous-recherche), facultatif : <code translate="no">norm_score</code> (valeur par défaut : <code translate="no">True</code> dans PyMilvus ; <code translate="no">false</code> sur le serveur si omis)</td><td style="text-align:left">Combinaison linéaire pondérée des scores des sous-recherches. Rejette <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> facultatif (valeur par défaut : <code translate="no">True</code> dans PyMilvus ; <code translate="no">false</code> sur le serveur s’il est omis)</td><td style="text-align:left">Conserve le score maximal parmi les sous-recherches. Rejette les <code translate="no">weights</code> et <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> facultatif (valeur par défaut : <code translate="no">True</code> dans PyMilvus ; <code translate="no">false</code> sur le serveur s'il est omis)</td><td style="text-align:left">Additionne les scores des sous-recherches. Rejette <code translate="no">weights</code> et <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> facultatif (valeur par défaut : <code translate="no">True</code> dans PyMilvus ; <code translate="no">false</code> sur le serveur s'il est omis)</td><td style="text-align:left">Calcule la moyenne des scores des sous-recherches correspondant au candidat. Rejette <code translate="no">weights</code> et <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Contraintes pour <code translate="no">merge</code>:</p>
<ul>
<li>Valable uniquement à l’index <code translate="no">0</code> d’une chaîne de niveau supérieur <code translate="no">L2_RERANK</code> dans <code translate="no">hybrid_search()</code>.</li>
<li>Rejeté dans l’ <code translate="no">search()</code> ordinaire et à l’intérieur de <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>Lorsque <code translate="no">weights</code> est spécifié, sa longueur doit correspondre au nombre de sous-recherches <code translate="no">AnnSearchRequest</code>, et chaque poids doit être fini et compris dans <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> évalue une expression pour chaque candidat et écrit la valeur calculée dans <code translate="no">output</code>. <code translate="no">map</code> ne modifie ni l’ordre des candidats, ni leur nombre, et ne modifie pas les entités stockées.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>La destination <code translate="no">output</code> détermine la manière dont les étapes suivantes utilisent le résultat :</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> valeur</th><th style="text-align:left">Rôle</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Nom défini par l’utilisateur (par exemple, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Stocke une variable intermédiaire accessible via « <code translate="no">col(&quot;freshness&quot;)</code> » dans les opérateurs suivants de la même chaîne. N’est pas renvoyée par « <code translate="no">output_fields</code> ».</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Remplace le champ système « <code translate="no">$score</code> » actuel du candidat pour les calculs, le tri et la notation des réponses ultérieurs.</td></tr>
</tbody>
</table>
<p>Parmi les champs système, seul <code translate="no">$score</code> est accessible en écriture ; <code translate="no">$id</code> est en lecture seule, et toute tentative d’écriture dans un autre nom de système préfixé par <code translate="no">$</code> est rejetée.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> réorganise les candidats indépendamment pour chaque vecteur de requête sans modifier les scores ni supprimer de candidats.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Paramètre</th><th style="text-align:left">Objectif</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Clé de tri principale sous forme de nom de champ ou de référence <code translate="no">col(...)</code> à un champ de collection existant, à un champ système ou à une variable intermédiaire.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Sens de tri principal : « <code translate="no">True</code> » (par défaut) place les valeurs les plus élevées en premier ; « <code translate="no">False</code> » place les valeurs les plus faibles en premier.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Clé secondaire facultative (nom de champ ou <code translate="no">col(...)</code>) utilisée lorsque les valeurs primaires sont égales. Le tri s’effectue toujours par ordre croissant.</td></tr>
</tbody>
</table>
<p>Choisissez « <code translate="no">desc</code> » selon que les valeurs les plus élevées ou les plus basses sont préférables — voir <a href="/docs/fr/metric.md">« Types de métriques</a> » pour les scores de recherche vectorielle d’origine, ou faites correspondre la polarité de votre score réécrit après « <code translate="no">map</code> ». « <code translate="no">sort</code> » accepte les références de champ plutôt que les expressions de calcul ; calculez d’abord les valeurs dérivées dans une « <code translate="no">map</code> » précédente.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> conserve jusqu’à <code translate="no">limit</code> candidats de l’ordre actuel par vecteur de requête après avoir ignoré les candidats <code translate="no">offset</code>. Il ne trie pas les candidats et ne calcule pas les scores.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Paramètre</th><th style="text-align:left">Objectif</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Nombre maximal de candidats à conserver après <code translate="no">offset</code>. Doit être un entier positif.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Nombre de candidats en tête à ignorer avant de conserver les résultats. Doit être un entier non négatif. La valeur par défaut est « <code translate="no">0</code> ».</td></tr>
</tbody>
</table>
<p>Placez « <code translate="no">sort</code> » avant « <code translate="no">limit</code> » lors de la sélection des candidats les mieux classés. « <code translate="no">limit</code> » est une borne supérieure : s’il reste moins de candidats après « <code translate="no">offset</code> », Milvus ne conserve que ceux qui sont disponibles et ne récupère pas d’entités supplémentaires.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Expressions intégrées<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Transmettez des expressions à <code translate="no">map(output, expr)</code> et faites référence aux champs d’entrée de collection, aux champs système (<code translate="no">$id</code>, <code translate="no">$score</code>) ou à des variables intermédiaires antérieures via <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Entrées JSON et champs dynamiques<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Une entrée d’expression peut également être un chemin entre crochets qui lit une valeur imbriquée dans un champ JSON ou un <a href="/docs/fr/enable-dynamic-field.md">champ dynamique</a>, en utilisant la même syntaxe d’identificateur que les expressions de filtre :</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus résout un nom d’entrée dans l’ordre suivant : un nom de champ de schéma exact est résolu en ce champ ; une référence entre crochets dont le préfixe est un champ JSON est résolue en tant que chemin à l’intérieur de ce champ ; et une référence de type <code translate="no">$meta[...]</code> est résolue en tant que chemin à l’intérieur du champ dynamique. Tout le reste est rejeté.</p>
<table>
<thead>
<tr><th style="text-align:left">Référence d’entrée</th><th style="text-align:left">Résolution</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — nom simple correspondant à un champ de schéma</td><td style="text-align:left">Le champ de la collection.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — le préfixe est un champ JSON</td><td style="text-align:left">Chemin d'accès à l'intérieur de ce champ JSON.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Chemin d'accès à l'intérieur du champ dynamique.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — nom nu ne correspondant à aucun champ du schéma</td><td style="text-align:left"><strong>Rejeté.</strong> Les entrées de champs dynamiques doivent utiliser la syntaxe explicite <code translate="no">$meta[...]</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> ou <code translate="no">col(&quot;$meta&quot;)</code> — racine JSON complète</td><td style="text-align:left"><strong>Rejeté.</strong> Spécifiez plutôt un chemin d'accès.</td></tr>
</tbody>
</table>
<p>Règles supplémentaires :</p>
<ul>
<li>Les racines JSON et les chemins JSON ne peuvent pas être utilisés comme sorties « <code translate="no">map</code> » ; seules les sorties nommées et « <code translate="no">$score</code> » sont accessibles en écriture.</li>
<li>Une entrée de type JSON-path nécessite un type de données d’entrée explicite. Les indications prises en charge sont <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> et <code translate="no">VARCHAR</code>; l’indication doit correspondre au type de la valeur JSON stockée (<code translate="no">JSON</code> est rejeté). Les entrées de type champ simple acceptent une indication facultative, qui doit être compatible avec le type de données du champ.</li>
</ul>
<p>Les indications de type de données sont fournies pour chaque opérateur « <code translate="no">map</code> » via le paramètre « <code translate="no">$input_data_types</code> » de l’opérateur : un tableau de valeurs d’énumération de types de données, une par entrée de l’expression dans l’ordre d’entrée, dont la longueur doit être égale au nombre d’entrées de l’opérateur.</p>
<div class="alert note">
<p><strong>Prise en charge par les SDK</strong>: à partir des versions des SDK associées à Milvus v3.0.8 (pymilvus 3.0.5, SDK Java 3.0.15, SDK Node.js 3.0.12), aucun SDK n’expose de paramètre dédié « type-hint » — les constructeurs pymilvus ` <code translate="no">map()</code> ` et ` <code translate="no">fn.*</code> ` ne transmettent pas ` <code translate="no">$input_data_types</code>`, de sorte que les entrées JSON-path et dynamic-path ne sont pas encore utilisables via les API publiques de pymilvus. En attendant que votre SDK expose le paramètre « hint », référez-vous plutôt aux champs de schéma simples dans les expressions.</p>
</div>
<p>Résumé des expressions intégrées :</p>
<table>
<thead>
<tr><th style="text-align:left">Expression</th><th style="text-align:left">Étapes prises en charge</th><th style="text-align:left">Champs d'entrée</th><th style="text-align:left">Type de sortie</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 champ numérique ou de type « <code translate="no">TIMESTAMPTZ</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code> dans <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 champs numériques ou plus</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 champ « <code translate="no">FLOAT</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">L2 uniquement</td><td style="text-align:left">1 champ « <code translate="no">VARCHAR</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 ou plusieurs champs d'entités numériques</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> convertit la distance par rapport à un point de référence en un score de décroissance d'<code translate="no">FLOAT</code> dans « <code translate="no">[0, 1]</code> ».</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Paramètre</th><th style="text-align:left">Obligatoire</th><th style="text-align:left">Contraintes et comportement</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Oui</td><td style="text-align:left"><code translate="no">col(...)</code> faisant référence à un champ numérique ou à un champ « <code translate="no">TIMESTAMPTZ</code> » (évalué en microsecondes d’époque).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Courbe de décroissance : <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> ou <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Point de référence où le score de décroissance est égal à <code translate="no">1.0</code>. Doit utiliser la même unité que <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Distance à partir de <code translate="no">origin</code> (au-delà de <code translate="no">offset</code>) à laquelle le score atteint <code translate="no">decay</code>. Doit être <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Non</td><td style="text-align:left">Distance du plateau de décroissance nulle autour de <code translate="no">origin</code>. Doit être <code translate="no">&gt;= 0</code>. La valeur par défaut est <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">Non</td><td style="text-align:left">Score cible à la distance <code translate="no">origin ± (offset + scale)</code>. Doit satisfaire à <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. Valeur par défaut : <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> combine deux ou plusieurs entrées numériques en une seule valeur « <code translate="no">FLOAT</code> ». Si une valeur d’entrée pour un candidat est NULL, la valeur de sortie combinée est NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Calcul</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Additionne toutes les valeurs d’entrée (par défaut).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Multiplie toutes les valeurs d’entrée.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Sélectionne la plus petite valeur d’entrée.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Sélectionne la plus grande des valeurs d’entrée.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Calcule la moyenne arithmétique de toutes les valeurs saisies.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Multiplie chaque entrée par son poids correspondant dans « <code translate="no">weights</code> » et additionne les produits.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> Cette fonction est requise en mode « <code translate="no">mode=&quot;weighted&quot;</code> » (avec un poids numérique par entrée dans l’ordre correspondant) et rejetée pour tous les autres modes. Les poids expriment une importance relative sans normaliser les plages d’entrée — voir « <a href="/docs/fr/metric.md">Types de métriques</a> » pour la sémantique des scores de distance et de similarité.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Arrondit un champ d’entrée de type « <code translate="no">FLOAT</code> » (nombre à virgule flottante 32 bits) à <code translate="no">decimal</code> décimales et renvoie une valeur de type « <code translate="no">FLOAT</code> ». Les entrées de type « <code translate="no">DOUBLE</code> » et les entrées entières ne sont pas acceptées. Les valeurs NULL restent NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> doit être un entier compris entre <code translate="no">0</code> et <code translate="no">6</code>. L’arrondi modifie le score numérique lui-même ; si l’arrondi entraîne des ex æquo, transmettez <code translate="no">tie_break_col</code> à une fonction <code translate="no">sort</code> suivante.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> S'exécute <strong>uniquement</strong> au niveau <strong>L2</strong> et appelle un service externe de modèle de reclassement pour attribuer un score à un champ de texte unique de type « <code translate="no">VARCHAR</code> » par rapport à des chaînes de requête, produisant ainsi un score de type « <code translate="no">FLOAT</code> ». Les valeurs de texte NULL sont traitées comme des chaînes vides.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Paramètre</th><th style="text-align:left">Obligatoire</th><th style="text-align:left">Contraintes et comportement</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Oui</td><td style="text-align:left"><code translate="no">col(...)</code> faisant référence à un champ de texte <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Liste non vide de chaînes de requête non vides. La longueur de la liste doit correspondre au nombre de vecteurs de requête (<code translate="no">nq</code>) dans la requête de recherche.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> et options du fournisseur</td><td style="text-align:left">Oui</td><td style="text-align:left">Paramètres du fournisseur de reclassement externe transmis au fournisseur configuré (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> ou <code translate="no">huggingface</code>). Voir <a href="/docs/fr/model-ranker-overview.md">la présentation de Model Ranker</a> pour les options et les identifiants du fournisseur.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> évalue un modèle UBJ XGBoost enregistré sur QueryNode (<strong>L0</strong>) et génère un score de prédiction « <code translate="no">FLOAT</code> ». Enregistrez d’abord le fichier du modèle UBJ à l’aide de <a href="/docs/fr/manage-file-resources.md">«Gérer les ressources de fichiers</a>».</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Paramètre</th><th style="text-align:left">Obligatoire</th><th style="text-align:left">Contraintes et comportement</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Une ou plusieurs entrées de caractéristiques numériques d’ <code translate="no">col(...)</code> s positionnelles correspondant au nombre et à l’ordre des caractéristiques du modèle UBJ entraîné. Les arguments littéraux ne sont pas pris en charge.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Oui</td><td style="text-align:left">Nom non vide de la ressource de fichier enregistrée pointant vers le modèle UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">Non</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (applique les transformations d’objectif prises en charge par le modèle, telles que la fonction sigmoïde pour l’ <code translate="no">binary:logistic</code>, par défaut) ou <code translate="no">&quot;raw&quot;</code> (renvoie la marge brute de l’arbre).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> n’est pas disponible au niveau L2 car Proxy ne synchronise pas les ressources de fichiers.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Comportement spécifique à l’étape<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>L’étape déclarée détermine les opérateurs et expressions autorisés, la portée candidate visible par la chaîne, et si Milvus applique des opérations de fin automatiques. Pour des conseils conceptuels sur le choix entre L0, L1 et L2, consultez <a href="/docs/fr/function-chain-overview.md">la présentation de la chaîne de fonctions</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matrice des capacités des étapes<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Les trois étapes prennent en charge <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code> et <code translate="no">fn.round_decimal(...)</code>. La matrice répertorie la disponibilité des opérateurs et des expressions spécifiques à chaque étape :</p>
<table>
<thead>
<tr><th style="text-align:left">Type de recherche</th><th style="text-align:left">Étape</th><th style="text-align:left">Opérateurs pris en charge</th><th style="text-align:left">Expressions spécifiques à l'étape</th><th style="text-align:left">Tri et pagination post-chaîne</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Recherche standard</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Tri automatique par ordre décroissant (DESC) de l'<code translate="no">$score</code>, et par ordre croissant (ASC) de l'<code translate="no">$id</code>.</td></tr>
<tr><td style="text-align:left">Recherche simple</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Tri automatique par <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC après toutes les opérations L1.</td></tr>
<tr><td style="text-align:left">Recherche standard</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Pas de tri automatique <code translate="no">sort</code> ou <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Recherche hybride (par <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Tri automatique par <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC au sein de cette sous-recherche.</td></tr>
<tr><td style="text-align:left">Recherche hybride (selon <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Tri automatique par <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC au sein de cette sous-recherche.</td></tr>
<tr><td style="text-align:left">Recherche hybride ( <code translate="no">hybrid_search</code> de niveau supérieur)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (obligatoire en premier), puis <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Pas d’ <code translate="no">sort</code> automatique après les opérations utilisateur ; si aucun <code translate="no">limit</code> de niveau 2 n’est spécifié, applique la requête hybride <code translate="no">limit</code> et <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Détails d’exécution par étape<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: s’exécute par segment à l’intérieur de chaque QueryNode avant la réduction locale des segments. Étant donné que Milvus trie automatiquement les candidats de chaque segment par ordre décroissant d’ <code translate="no">$score</code> (en cas d’égalité, par ordre croissant de <code translate="no">$id</code> ) après L0, la réécriture de <code translate="no">$score</code> modifie les candidats qui survivent à la réduction des segments. <code translate="no">sort</code> et <code translate="no">limit</code> sont rejetés à L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: s’exécute sur chaque QueryNode après la réduction locale des segments et avant de renvoyer les candidats en amont. Les fonctions définies par l’utilisateur <code translate="no">sort</code> et <code translate="no">limit</code> s’exécutent localement sur ce QueryNode — les candidats supprimés par une <code translate="no">limit</code> de niveau L1 ne peuvent pas atteindre la réduction en amont ni le niveau L2 — puis Milvus normalise les candidats survivants par ordre décroissant selon <code translate="no">$score</code> et par ordre croissant selon <code translate="no">$id</code> avant de les renvoyer en amont.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: s’exécute dans le proxy après la réduction inter-QueryNode (et après <code translate="no">merge</code> dans la recherche hybride). Dans une recherche ordinaire, Milvus n’ajoute pas de <code translate="no">sort</code> ou d’ <code translate="no">limit</code> implicites ; ajoutez explicitement <code translate="no">sort</code> après avoir réécrit <code translate="no">$score</code> afin que le score réécrit détermine l’ordre des réponses.</li>
</ul>
<p>Les variables intermédiaires sont strictement limitées à la chaîne qui les a créées. Elles ne sont pas conservées d’une étape à l’autre (<code translate="no">L0 → L1 → L2</code>), d’une sous-recherche hybride à l’autre, ni des sous-recherches vers une chaîne hybride L2 de niveau supérieur.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Compatibilité et limites<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Vérifiez les règles suivantes au niveau de la requête lorsque vous combinez la chaîne de fonctions avec d’autres fonctionnalités de recherche :</p>
<table>
<thead>
<tr><th style="text-align:left">Fonctionnalité ou paramètre</th><th style="text-align:left">Compatibilité avec la chaîne de fonctions</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> hérités (recherche standard)</td><td style="text-align:left"><strong>Non compatible.</strong> La recherche standard rejette les requêtes qui transmettent à la fois <code translate="no">function_chains</code> et <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> hérités (recherche hybride)</td><td style="text-align:left"><strong>Mutuellement exclusives au niveau supérieur.</strong> Les chaînes de niveau supérieur <code translate="no">function_chains</code> ne peuvent pas être combinées avec une chaîne héritée <code translate="no">ranker</code> ou <code translate="no">function_score</code>. Les chaînes L0/L1 par sous-recherche peuvent coexister avec une chaîne héritée de niveau supérieur <code translate="no">ranker</code> ou une chaîne de niveau supérieur L2 <code translate="no">function_chains</code>, mais pas avec une chaîne de niveau supérieur <code translate="no">function_score</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/fr/with-iterators.md">Itérateurs de recherche</a></td><td style="text-align:left"><strong>Non compatible.</strong> La chaîne de fonctions ne peut pas être utilisée avec des itérateurs de recherche (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Non compatible.</strong> Les requêtes ne peuvent pas spécifier à la fois <code translate="no">order_by</code> et <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/fr/search-aggregation.md">Agrégation de recherche</a></td><td style="text-align:left"><strong>L1 non compatible.</strong> Les chaînes « <code translate="no">L1_RERANK</code> » ne peuvent pas être utilisées avec « <code translate="no">search_aggregation</code> ».</td></tr>
<tr><td style="text-align:left"><a href="/docs/fr/grouping-search.md">Recherche groupée</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Prise en charge.</strong> En recherche classique, les chaînes L1 et L2 acceptent <code translate="no">group_by_field</code>. En recherche hybride, <code translate="no">group_by_field</code> au niveau de la requête s’exécute dans chaque sous-recherche, tandis que la chaîne L2 de niveau supérieur gère le classement final et le façonnage après <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Indépendant.</strong> Milvus récupère automatiquement les champs de collection référencés par la chaîne sans les ajouter à la réponse ; seuls les champs répertoriés dans <code translate="no">output_fields</code> apparaissent dans chaque entité renvoyée. Voir <a href="/docs/fr/function-chain-overview.md">la présentation des chaînes de fonctions</a> pour le flux de projection entre l’entrée et la sortie.</td></tr>
<tr><td style="text-align:left">Les champs système</td><td style="text-align:left"><code translate="no">$id</code> est en lecture seule ; <code translate="no">$score</code> est accessible en lecture et en écriture. Toute tentative d’écriture d’un autre nom de système préfixé par <code translate="no">$</code> est rejetée.</td></tr>
<tr><td style="text-align:left">Cardinalité des étapes</td><td style="text-align:left">Au maximum une chaîne par étape dans une requête ; les étapes en double et les chaînes vides (opérateurs zéro) sont rejetées.</td></tr>
</tbody>
</table>
