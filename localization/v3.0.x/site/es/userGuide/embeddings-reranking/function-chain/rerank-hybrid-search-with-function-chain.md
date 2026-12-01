---
id: rerank-hybrid-search-with-function-chain.md
title: >-
  Búsqueda híbrida con reordenación mediante cadena de funcionesCompatible with
  Milvus 3.0.3+
summary: >-
  Combinar los resultados de la búsqueda híbrida multivectorial con Function
  Chain, aplicar una reclasificación multisignal tras la fusión y volver a
  puntuar las rutas de recuperación individuales.
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">Búsqueda híbrida con reordenación mediante cadena de funciones<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>En <a href="/docs/es/multi-vector-search.md">la búsqueda híbrida</a>, cada subbúsqueda recupera candidatos de un campo vectorial diferente. Los clasificadores independientes, como Weighted Ranker o RRF Ranker, pueden fusionar esos conjuntos de candidatos, pero no pueden aplicar pasos de puntuación adicionales tras la fusión ni volver a puntuar rutas de recuperación individuales antes de la fusión.</p>
<p>Esta guía muestra cómo utilizar la cadena de funciones en la búsqueda híbrida para fusionar candidatos de distintas subbúsquedas, reordenar los resultados fusionados según señales de negocio como la actualidad y la popularidad, y, opcionalmente, volver a puntuar las rutas de recuperación individuales antes de la fusión.</p>
<h2 id="Limits" class="common-anchor-header">Límites<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de configurar la cadena de funciones para la búsqueda híbrida, revisa las siguientes reglas (si eres nuevo en las etapas L0, L1 y L2, consulta <a href="/docs/es/function-chain-overview.md">la Descripción general de la cadena de funciones</a>):</p>
<ul>
<li><strong>Cadena de nivel superior (<code translate="no">L2_RERANK</code>, fusión posterior a la recuperación en Proxy)</strong>: <code translate="no">hybrid_search()</code> admite como máximo una cadena de nivel superior <code translate="no">L2_RERANK</code>, y su primer (y único) operador <code translate="no">merge</code> debe aparecer en el índice <code translate="no">0</code>.</li>
<li><strong>Cadenas de subbúsqueda (<code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code>, puntuación por recuperación en QueryNode)</strong>: Cada <code translate="no">AnnSearchRequest</code> acepta únicamente cadenas <code translate="no">L0_RERANK</code> y/o <code translate="no">L1_RERANK</code> (<code translate="no">L2_RERANK</code> y <code translate="no">merge</code> se rechazan dentro de las subbúsquedas). Las variables intermedias no se transfieren entre subbúsquedas ni a la cadena L2 de nivel superior.</li>
<li><strong>Exclusión mutua</strong>: Las cadenas de nivel superior <code translate="no">function_chains</code> no pueden combinarse con una cadena heredada <code translate="no">ranker</code> o <code translate="no">function_score</code>. Las cadenas L0/L1 por subbúsqueda pueden coexistir con una cadena heredada de nivel superior <code translate="no">ranker</code> o una cadena de nivel superior L2 <code translate="no">function_chains</code>, pero no con una cadena de nivel superior <code translate="no">function_score</code>.</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">Preparar una colección multivectorial<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Consideremos una búsqueda de artículos que recupere candidatos en dos campos vectoriales —<code translate="no">title_vec</code> (semántica de titulares) y <code translate="no">body_vec</code> (semántica de texto completo)—, al tiempo que almacena <code translate="no">published_at</code> y una puntuación normalizada de <code translate="no">popularity</code> en <code translate="no">[0, 1]</code>.</p>
<p>En la muestra de cuatro artículos que figura a continuación:</p>
<ul>
<li>El artículo <code translate="no">101</code> coincide exactamente con la consulta <code translate="no">title_vec</code> (<code translate="no">[1.0, 0.0]</code>), pero presenta una coincidencia débil en <code translate="no">body_vec</code>, tiene 60 días de antigüedad y goza de poca popularidad (<code translate="no">0.20</code>).</li>
<li>El artículo <code translate="no">102</code> tiene una coincidencia fuerte en ambos vectores, se publicó en <code translate="no">REFERENCE_TIME</code> y es muy popular (<code translate="no">0.90</code>).</li>
<li>El artículo <code translate="no">103</code> presenta un equilibrio entre ambos vectores, tiene 15 días de antigüedad y es popular (<code translate="no">0.80</code>).</li>
<li>El artículo <code translate="no">104</code> coincide exactamente con la consulta <code translate="no">body_vec</code> (<code translate="no">[1.0, 0.0]</code>), tiene 5 días de antigüedad y es el más popular (<code translate="no">0.95</code>).</li>
</ul>
<p>Conéctate a Milvus, crea la colección e inserta los cuatro artículos:</p>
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
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">Fusionar subbúsquedas y aplicar una reordenación posterior a la fusión<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>Define dos subbúsquedas « <code translate="no">AnnSearchRequest</code> » —una sobre <code translate="no">title_vec</code> y otra sobre <code translate="no">body_vec</code>— y pasa una cadena de nivel superior « <code translate="no">L2_RERANK</code> » que comienza con <code translate="no">merge</code> y luego incorpora la actualidad y la popularidad:</p>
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
<p>Resultado esperado:</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>El artículo <code translate="no">102</code> ocupa el primer puesto porque combina una gran relevancia del título y el cuerpo con la máxima actualidad y una alta popularidad. El artículo <code translate="no">104</code> supera a <code translate="no">103</code> debido a su actualidad de 5 días y a su máxima popularidad (<code translate="no">0.95</code>), mientras que el artículo <code translate="no">101</code>—a pesar de coincidir exactamente con <code translate="no">title_vec</code> — queda fuera de los tres primeros puestos porque tiene 60 días de antigüedad y una baja popularidad.</p>
<p>La cadena se ejecuta en orden una vez completadas ambas subbúsquedas:</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> deduplica los candidatos entre <code translate="no">req_title</code> y <code translate="no">req_body</code> y escribe la puntuación fusionada inicial en <code translate="no">$score</code>.</li>
<li>La primera <code translate="no">map</code> calcula <code translate="no">freshness</code> a partir de <code translate="no">published_at</code>.</li>
<li>La segunda función <code translate="no">map</code> combina los valores fusionados <code translate="no">$score</code>, <code translate="no">freshness</code> y <code translate="no">popularity</code>, y la tercera <code translate="no">map</code> redondea <code translate="no">$score</code> a cuatro decimales.</li>
<li><code translate="no">sort</code> Ordena los candidatos por el valor final de <code translate="no">$score</code> en orden descendente (en caso de empate, se desempata por <code translate="no">$id</code> en orden ascendente), y <code translate="no">limit(3)</code> conserva los tres primeros resultados.</li>
</ol>
<div class="alert note">
<blockquote>
<p>Si se omite <code translate="no">limit(...)</code> en una cadena híbrida L2 de nivel superior, Milvus aplica <code translate="no">limit</code> y <code translate="no">offset</code> de <code translate="no">hybrid_search()</code>. Cuando se incluye un L2 explícito <code translate="no">limit(...)</code>, ese operador controla la paginación final.</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">Elige una estrategia de fusión<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>Selecciona la estrategia « <code translate="no">merge</code> » (comparar distribuciones de puntuación) en función de si tus subbúsquedas comparten distribuciones de puntuación comparables:</p>
<table>
<thead>
<tr><th style="text-align:left">Estrategia</th><th style="text-align:left">Cuándo elegirla</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">Las subbúsquedas utilizan métricas diferentes o escalas de puntuación incompatibles (como la « <code translate="no">COSINE</code> » densa y la « <code translate="no">BM25</code> » dispersa), en las que la posición en la clasificación es más importante que la magnitud de la puntuación bruta.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Las puntuaciones de similitud brutas son significativas y se desean ponderaciones explícitas por ruta.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>, <code translate="no">&quot;sum&quot;</code>, <code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Se desea una agregación de puntuaciones con ponderación igualitaria entre las subbúsquedas, sin ponderaciones por ruta.</td></tr>
</tbody>
</table>
<p>Por ejemplo, cambiar a la «Reciprocal Rank Fusion» basada en la clasificación, sin señales de negocio posteriores a la fusión, modifica drásticamente la clasificación:</p>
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
<p>Resultado esperado:</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>Sin ajustes por actualidad ni popularidad, la RRF basada en el ranking vuelve a situar el artículo « <code translate="no">101</code> » en primer lugar, ya que ocupa el puesto n.º 1 en la ruta « <code translate="no">title_vec</code> », que tiene mayor ponderación (<code translate="no">0.7</code>).</p>
<p>Para conocer los rangos completos de parámetros y los valores por defecto de cada estrategia de <code translate="no">merge</code>, consulta <a href="/docs/es/function-chain-reference.md">la Referencia de cadenas de funciones</a>.</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">Volver a puntuar subbúsquedas individuales en L0 o L1<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>Cuando una ruta de recuperación necesite su propia puntuación preliminar o recorte de candidatos antes de la fusión, adjunte una cadena de « <code translate="no">L0_RERANK</code> » o « <code translate="no">L1_RERANK</code> » directamente a esa ruta <code translate="no">AnnSearchRequest</code>.</p>
<p>El ejemplo siguiente integra <code translate="no">popularity</code> en <code translate="no">req_title</code> en <code translate="no">L0_RERANK</code> sin modificar <code translate="no">req_body</code>, y a continuación fusiona ambas rutas en el nivel superior <code translate="no">L2_RERANK</code> sin pasos de <code translate="no">map</code> posteriores a la fusión:</p>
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
<p>Resultado esperado:</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>La puntuación de <code translate="no">req_title</code> por <code translate="no">popularity</code> en L0 reduce la puntuación del artículo <code translate="no">101</code> antes incluso de que se ejecute la fusión, lo que lo deja fuera de los tres primeros puestos sin añadir ningún operador <code translate="no">map</code> posterior a la fusión. Dado que aquí no se aplica ninguna disminución de la frescura posterior a la fusión, el artículo <code translate="no">103</code> se mantiene por delante de <code translate="no">104</code>.</p>
<p>Cuando una cadena de subbúsqueda reescribe <code translate="no">$score</code>, Milvus conserva la puntuación reescrita en la fusión de nivel superior en lugar de renormalizarla como una métrica de distancia sin modificar. Las variables intermedias creadas en una cadena de subbúsqueda no se transfieren a otras subbúsquedas ni a la cadena L2 de nivel superior.</p>
<h2 id="Clean-up" class="common-anchor-header">Limpieza<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>Elimina la colección de muestras cuando hayas terminado:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">Próximos pasos<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Revisa todas las estrategias de <code translate="no">merge</code>, las matrices de etapas y los límites en <a href="/docs/es/function-chain-reference.md">la Referencia de cadenas de funciones</a>.</li>
<li>Aprende a puntuar candidatos con un modelo entrenado en L0 en <a href="/docs/es/rerank-with-xgboost.md">«Rerank with XGBoost</a>».</li>
<li>Compara los distintos enfoques y convierte los flujos de trabajo independientes de « <code translate="no">WeightedRanker</code> » o « <code translate="no">RRFRanker</code> » en <a href="/docs/es/choose-between-function-chain-and-rerank-functions.md">«Elige entre la cadena de funciones y las funciones de reordenación</a>».</li>
</ul>
