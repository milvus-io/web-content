---
id: rerank-hybrid-search-with-function-chain.md
title: >-
  Re-classement dans le cadre d’une recherche hybride avec chaîne de
  fonctionsCompatible with Milvus 3.0.3+
summary: >-
  Fusionner les résultats de recherche hybride multivectorielle à l'aide de
  Function Chain, appliquer un reclassement multisignal après fusion et
  réévaluer chaque chemin de rappel.
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">Re-classement dans le cadre d’une recherche hybride avec chaîne de fonctions<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>Dans <a href="/docs/fr/multi-vector-search.md">la recherche hybride</a>, chaque sous-recherche extrait des candidats à partir d’un champ vectoriel différent. Les systèmes de classement autonomes, tels que Weighted Ranker ou RRF Ranker, peuvent fusionner ces ensembles de candidats, mais ils ne peuvent pas appliquer d’étapes de notation supplémentaires après la fusion ni réévaluer individuellement les chemins de rappel avant la fusion.</p>
<p>Ce guide explique comment utiliser la chaîne de fonctions dans la recherche hybride pour fusionner les candidats issus des différentes sous-recherches, reclasser les résultats fusionnés à l’aide de signaux métier tels que la fraîcheur et la popularité, et, si nécessaire, réévaluer individuellement les chemins de rappel avant la fusion.</p>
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
    </button></h2><p>Avant de configurer la chaîne de fonctions pour la recherche hybride, prenez connaissance des règles suivantes (si vous découvrez les étapes L0, L1 et L2, consultez <a href="/docs/fr/function-chain-overview.md">la présentation de la chaîne de fonctions</a>) :</p>
<ul>
<li><strong>Chaîne de niveau supérieur (<code translate="no">L2_RERANK</code>, fusion post-rappel dans Proxy)</strong>: <code translate="no">hybrid_search()</code> accepte au maximum une chaîne d’ <code translate="no">L2_RERANK</code> s de niveau supérieur, et son premier (et unique) opérateur <code translate="no">merge</code> doit apparaître au niveau de l’index <code translate="no">0</code>.</li>
<li><strong>Chaînes de sous-recherche (<code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code>, notation par rappel sur QueryNode)</strong>: chaque <code translate="no">AnnSearchRequest</code> n’accepte que des chaînes <code translate="no">L0_RERANK</code> et/ou <code translate="no">L1_RERANK</code> (<code translate="no">L2_RERANK</code> et <code translate="no">merge</code> sont rejetées au sein des sous-recherches). Les variables intermédiaires ne sont pas reportées d’une sous-recherche à l’autre ni dans la chaîne L2 de niveau supérieur.</li>
<li><strong>Exclusion mutuelle</strong>: les chaînes de niveau supérieur de type « <code translate="no">function_chains</code> » ne peuvent pas être combinées avec une chaîne héritée de type « <code translate="no">ranker</code> » ou « <code translate="no">function_score</code> ». Les chaînes L0/L1 propres à chaque sous-recherche peuvent coexister avec une chaîne héritée de niveau supérieur de type « <code translate="no">ranker</code> » ou une chaîne de niveau supérieur de type « <code translate="no">function_chains</code> », mais pas avec une chaîne de niveau supérieur de type « <code translate="no">function_score</code> ».</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">Préparer une collection multi-vecteurs<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Considérons une recherche d’articles qui extrait des candidats à partir de deux champs vectoriels —<code translate="no">title_vec</code> (sémantique des titres) et <code translate="no">body_vec</code> (sémantique du texte intégral) — tout en stockant également <code translate="no">published_at</code> et un score normalisé <code translate="no">popularity</code> dans <code translate="no">[0, 1]</code>.</p>
<p>Dans l’échantillon de quatre articles ci-dessous :</p>
<ul>
<li>L’article <code translate="no">101</code> correspond exactement à la requête <code translate="no">title_vec</code> (<code translate="no">[1.0, 0.0]</code>), mais présente une faible correspondance <code translate="no">body_vec</code>, date de 60 jours et bénéficie d’une faible popularité (<code translate="no">0.20</code>).</li>
<li>L'article <code translate="no">102</code> présente un bon score sur les deux vecteurs, a été publié sur <code translate="no">REFERENCE_TIME</code> et est très populaire (<code translate="no">0.90</code>).</li>
<li>L'article <code translate="no">103</code> présente un équilibre entre les deux vecteurs, date de 15 jours et est populaire (<code translate="no">0.80</code>).</li>
<li>L'article <code translate="no">104</code> correspond exactement à la requête <code translate="no">body_vec</code> (<code translate="no">[1.0, 0.0]</code>), date de 5 jours et affiche la popularité la plus élevée (<code translate="no">0.95</code>).</li>
</ul>
<p>Connectez-vous à Milvus, créez la collection et insérez les quatre articles :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_hybrid_demo&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=<span class="hljs-literal">False</span>,
    enable_dynamic_field=<span class="hljs-literal">False</span>,
)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;published_at&quot;</span>, DataType.TIMESTAMPTZ)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;title_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)
schema.add_field(<span class="hljs-string">&quot;body_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;title_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)
index_params.add_index(field_name=<span class="hljs-string">&quot;body_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    <span class="hljs-keyword">return</span> (REFERENCE_TIME - timedelta(days=days_ago)).isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.4</span>, <span class="hljs-number">0.9165</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Hybrid search with function chains&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.3122</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.1990</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Multi-signal ranking patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">15</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.5268</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.92</span>, <span class="hljs-number">0.3919</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production indexing checklist&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">5</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
]

client.insert(collection_name=collection_name, data=articles)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">Fusionner les sous-recherches et appliquer un reclassement post-fusion<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>Définissez deux sous-recherches « <code translate="no">AnnSearchRequest</code> » — l’une sur <code translate="no">title_vec</code> et l’autre sur <code translate="no">body_vec</code>— et transmettez une chaîne « <code translate="no">L2_RERANK</code> » de premier niveau qui commence par <code translate="no">merge</code> puis intègre la fraîcheur et la popularité :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

req_title = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

req_body = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;body_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

<span class="highlighted-comment-line">hybrid_l2_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_fresh_popular&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;published_at&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=REFERENCE_TIME_US,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * DAY_US,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;freshness&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">            mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">            weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=hybrid_l2_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Résultat attendu :</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>L’article <code translate="no">102</code> arrive en première position car il combine une forte pertinence du titre et du corps du texte avec une actualité maximale et une grande popularité. L’article <code translate="no">104</code> devance <code translate="no">103</code> grâce à son actualité de 5 jours et à sa popularité maximale (<code translate="no">0.95</code>), tandis que l’article <code translate="no">101</code>— malgré une correspondance exacte avec <code translate="no">title_vec</code> — sort du top 3 car il date de 60 jours et présente une faible popularité.</p>
<p>La chaîne s’exécute dans l’ordre une fois les deux sous-recherches terminées :</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> elle déduplique les candidats entre <code translate="no">req_title</code> et <code translate="no">req_body</code>, puis enregistre le score fusionné initial sur <code translate="no">$score</code>.</li>
<li>La première <code translate="no">map</code> calcule <code translate="no">freshness</code> à partir de <code translate="no">published_at</code>.</li>
<li>La deuxième fonction <code translate="no">map</code> combine les scores fusionnés <code translate="no">$score</code>, <code translate="no">freshness</code> et <code translate="no">popularity</code>, et la troisième fonction <code translate="no">map</code> arrondit <code translate="no">$score</code> à quatre décimales.</li>
<li><code translate="no">sort</code> ordres classe les candidats par ordre décroissant de la valeur finale de <code translate="no">$score</code> (en cas d’égalité, par ordre croissant de <code translate="no">$id</code> ), et <code translate="no">limit(3)</code> conserve les trois meilleurs résultats.</li>
</ol>
<div class="alert note">
<blockquote>
<p>Si vous omettez <code translate="no">limit(...)</code> dans une chaîne L2 hybride de niveau supérieur, Milvus applique les valeurs de <code translate="no">limit</code> et <code translate="no">offset</code> issues de <code translate="no">hybrid_search()</code>. Lorsque vous incluez un opérateur L2 explicite <code translate="no">limit(...)</code>, celui-ci contrôle la pagination finale.</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">Choisissez une stratégie de fusion<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>Sélectionnez la stratégie d’ <code translate="no">merge</code> en fonction de la similitude des distributions de scores entre vos sous-recherches :</p>
<table>
<thead>
<tr><th style="text-align:left">Stratégie</th><th style="text-align:left">Quand la choisir</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">Les sous-recherches utilisent des métriques différentes ou des échelles de scores incompatibles (telles que l’ <code translate="no">COSINE</code> dense et l’ <code translate="no">BM25</code> clairsemé), où la position dans le classement importe davantage que l’amplitude du score brut.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Les scores de similarité bruts sont significatifs et vous souhaitez des pondérations explicites par chemin.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>, <code translate="no">&quot;sum&quot;</code>, <code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Vous souhaitez une agrégation des scores à pondération égale entre les sous-recherches, sans pondération par chemin.</td></tr>
</tbody>
</table>
<p>Par exemple, le passage à la fusion réciproque des classements (Reciprocal Rank Fusion) sans signaux métier post-fusion modifie considérablement le classement :</p>
<pre><code translate="no" class="language-python">rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

rrf_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=rrf_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> rrf_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Résultat attendu :</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>Sans ajustements liés à l’actualité ou à la popularité, la RRF basée sur le classement replace l’article « <code translate="no">101</code> » en première position, car il occupe la première place dans le chemin « <code translate="no">title_vec</code> », qui a un poids plus élevé (<code translate="no">0.7</code>).</p>
<p>Pour connaître l’ensemble des plages de paramètres et les valeurs par défaut de chaque stratégie d’ <code translate="no">merge</code>, consultez <a href="/docs/fr/function-chain-reference.md">la référence sur les chaînes de fonctions</a>.</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">Réévaluez les sous-recherches individuelles au niveau L0 ou L1<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>Lorsqu’un chemin de rappel nécessite sa propre évaluation précoce ou une réduction du nombre de candidats avant la fusion, associez une chaîne d’ <code translate="no">L0_RERANK</code> ou d’ <code translate="no">L1_RERANK</code> directement à ce <code translate="no">AnnSearchRequest</code>.</p>
<p>L’exemple ci-dessous intègre <code translate="no">popularity</code> dans <code translate="no">req_title</code> au niveau de <code translate="no">L0_RERANK</code> tout en laissant <code translate="no">req_body</code> inchangé, puis fusionne les deux chemins au niveau supérieur <code translate="no">L2_RERANK</code> sans étapes de <code translate="no">map</code> post-fusion :</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">title_l0_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;title_popularity_l0&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.num_combine(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.8</span>, <span class="hljs-number">0.2</span>],</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>
<span class="highlighted-comment-line"></span>
<span class="highlighted-comment-line">req_title_with_l0 = AnnSearchRequest(</span>
<span class="highlighted-comment-line">    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],</span>
<span class="highlighted-comment-line">    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,</span>
<span class="highlighted-comment-line">    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},</span>
<span class="highlighted-comment-line">    limit=<span class="hljs-number">4</span>,</span>
<span class="highlighted-comment-line">    function_chains=title_l0_chain,</span>
<span class="highlighted-comment-line">)</span>

fusion_only_l2 = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weighted_fusion&quot;</span>)
    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

sub_chain_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title_with_l0, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=fusion_only_l2,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> sub_chain_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Résultat attendu :</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>Le calcul du score <code translate="no">req_title</code> par <code translate="no">popularity</code> au niveau L0 fait baisser l’article <code translate="no">101</code> avant même que la fusion ne soit exécutée, le faisant sortir du top 3 sans ajouter d’opérateur post-fusion <code translate="no">map</code>. Comme aucune décroissance de fraîcheur post-fusion n’est appliquée ici, l’article <code translate="no">103</code> reste devant <code translate="no">104</code>.</p>
<p>Lorsqu’une chaîne de sous-recherche réécrit <code translate="no">$score</code>, Milvus conserve le score réécrit dans la fusion de niveau supérieur plutôt que de le renormaliser en tant que métrique de distance non modifiée. Les variables intermédiaires créées dans une chaîne de sous-recherche ne sont pas reportées vers d’autres sous-recherches ni vers la chaîne L2 de niveau supérieur.</p>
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
    </button></h2><p>Supprimez la collection d’échantillons une fois l’opération terminée :</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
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
<li>Passez en revue toutes les stratégies de « <code translate="no">merge</code> », les matrices d’étapes et les limites dans <a href="/docs/fr/function-chain-reference.md">la référence sur les chaînes de fonctions</a>.</li>
<li>Apprenez à noter les candidats à l’aide d’un modèle entraîné au niveau L0 dans « <a href="/docs/fr/rerank-with-xgboost.md">Rerank with XGBoost</a> ».</li>
<li>Comparez les différentes approches et convertissez les pipelines autonomes d’ <code translate="no">WeightedRanker</code> ou d’ <code translate="no">RRFRanker</code> s dans la section « <a href="/docs/fr/choose-between-function-chain-and-rerank-functions.md">Choisir entre la chaîne de fonctions et les fonctions de reclassement</a> ».</li>
</ul>
