---
id: get-started-with-function-chain.md
title: Primeros pasos con Function ChainCompatible with Milvus 3.0.0+
summary: >-
  Crea y ejecuta una cadena de funciones L2 de principio a fin que combine la
  similitud vectorial, la actualidad y la popularidad para reordenar los
  resultados de búsqueda.
beta: Milvus 3.0.0+
---
<h1 id="Get-Started-with-Function-Chain" class="common-anchor-header">Primeros pasos con Function Chain<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Get-Started-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>Supongamos que estás desarrollando un buscador de artículos que debe dar prioridad a los artículos recientes y populares, además de tener en cuenta la relevancia semántica. La búsqueda vectorial proporciona candidatos iniciales y puntuaciones de similitud, mientras que la colección también almacena la fecha de publicación de cada artículo en <code translate="no">published_at</code> y una puntuación de popularidad precalculada (en la que cuanto más alta, mejor) en <code translate="no">popularity</code>.</p>
<p>En este tutorial, crearás una colección de cinco artículos, ejecutarás una búsqueda vectorial de referencia para observar la clasificación basada únicamente en la similitud y, a continuación, aplicarás una cadena de funciones L2 que extrae la actualidad de <code translate="no">published_at</code>, combina la actualidad y la popularidad con la similitud vectorial y devuelve los tres artículos mejor clasificados.</p>
<h2 id="Prerequisites" class="common-anchor-header">Requisitos previos<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de empezar, prepara el siguiente entorno:</p>
<ul>
<li>Una instancia de Milvus en funcionamiento (accesible en <code translate="no">http://localhost:19530</code>).</li>
<li>El SDK del cliente de Milvus:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus
<button class="copy-code-btn"></button></code></pre>
<h2 id="Prepare-the-sample-collection" class="common-anchor-header">Prepara la colección de muestra<button data-href="#Prepare-the-sample-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Conéctate a Milvus y prepara una colección desechable llamada <code translate="no">function_chain_quickstart</code>. Cambia el nombre a <code translate="no">collection_name</code> si deseas conservar una colección existente con ese nombre:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_quickstart&quot;</span>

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
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;FLAT&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>,
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Inserta cinco artículos de muestra anclados a una marca de tiempo de referencia fija (<code translate="no">2026-01-01T00:00:00Z</code>) para que las puntuaciones de actualidad y el orden de clasificación sean reproducibles en cada ejecución. <code translate="no">published_at</code> proporciona la marca de tiempo para el cálculo de la actualidad, y <code translate="no">popularity</code> proporciona una puntuación precalculada normalizada a <code translate="no">[0, 1]</code>:</p>
<pre><code translate="no" class="language-python">REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    <span class="hljs-keyword">return</span> timestamp.isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Function chain quickstart&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.995</span>, <span class="hljs-number">0.1</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Ranking with multiple signals&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">30</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.2</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production vector search&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">10</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.8</span>, <span class="hljs-number">0.6</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">105</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Schema design patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.30</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;insert_count=<span class="hljs-subst">{insert_result[<span class="hljs-string">&#x27;insert_count&#x27;</span>]}</span>&quot;</span>)

client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>Comprueba que se hayan insertado las cinco entidades:</p>
<pre><code translate="no" class="language-plaintext">insert_count=5
<button class="copy-code-btn"></button></code></pre>
<h2 id="Run-a-baseline-search" class="common-anchor-header">Realiza una búsqueda de referencia<button data-href="#Run-a-baseline-search" class="anchor-icon" translate="no">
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
    </button></h2><p>Recupera los cinco artículos clasificados exclusivamente por similitud <code translate="no">COSINE</code> antes de aplicar una cadena de funciones:</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
    <span class="hljs-string">&quot;params&quot;</span>: {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> baseline[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>La búsqueda de referencia devuelve:</p>
<pre><code translate="no" class="language-plaintext">101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
<button class="copy-code-btn"></button></code></pre>
<p>El ID <code translate="no">101</code> ocupa el primer puesto porque su incrustación coincide exactamente con el vector de consulta, a pesar de que tiene 60 días de antigüedad y una puntuación de popularidad baja (<code translate="no">0.20</code>), mientras que el ID <code translate="no">102</code> es casi igual de similar (<code translate="no">0.9950</code>), se publicó en <code translate="no">REFERENCE_TIME</code> y es mucho más popular (<code translate="no">0.90</code>).</p>
<h2 id="Define-and-run-the-L2-function-chain" class="common-anchor-header">Definir y ejecutar la cadena de funciones L2<button data-href="#Define-and-run-the-L2-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Crea una cadena de <code translate="no">L2_RERANK</code> (para comparar L2 con L0 y L1, consulta <a href="/docs/es/function-chain-overview.md">la Descripción general de la cadena de funciones</a>) que calcule una puntuación de actualidad a partir de <code translate="no">published_at</code>, combine <code translate="no">$score</code>, <code translate="no">freshness</code> y <code translate="no">popularity</code>, ordene los candidatos según el resultado reescrito de <code translate="no">$score</code> y retenga los tres artículos principales:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

<span class="highlighted-comment-line">multisignal_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(</span>
<span class="highlighted-comment-line">        FunctionChainStage.L2_RERANK,</span>
<span class="highlighted-comment-line">        name=<span class="hljs-string">&quot;multisignal_rerank&quot;</span>,</span>
<span class="highlighted-comment-line">    )</span>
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
<span class="highlighted-comment-line">    .sort(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        desc=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus ejecuta estos operadores en orden:</p>
<ol>
<li>El primero, <code translate="no">map</code>, calcula la disminución exponencial en <code translate="no">published_at</code> (en microsegundos de época) y escribe el resultado en la variable intermedia <code translate="no">freshness</code>. Un artículo publicado en <code translate="no">REFERENCE_TIME</code> recibe <code translate="no">1.0</code>, y la puntuación se reduce a la mitad cada 30 días a partir de <code translate="no">REFERENCE_TIME</code>.</li>
<li>El segundo <code translate="no">map</code> calcula <code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> y escribe el resultado de nuevo en <code translate="no">$score</code>. Al actualizar <code translate="no">$score</code> se modifican las puntuaciones sin reordenar los candidatos.</li>
<li><code translate="no">sort</code> ordena a los candidatos según el valor reescrito de « <code translate="no">$score</code> » en orden descendente, utilizando « <code translate="no">$id</code> » en orden ascendente para desempatar.</li>
<li><code translate="no">limit(3)</code> mantiene a los tres primeros candidatos en ese orden.</li>
</ol>
<p>Para conocer todas las opciones de operadores y expresiones, consulta <a href="/docs/es/function-chain-reference.md">la Referencia de cadenas de funciones</a>.</p>
<div class="alert note">
<blockquote>
<p>Las ponderaciones expresan la importancia relativa sin normalizar las entradas. Antes de combinar señales en producción, confirme que todas las señales utilicen la misma dirección y una escala comparable; en particular, no se garantiza que las puntuaciones de <code translate="no">COSINE</code> se encuentren dentro de <code translate="no">[0, 1]</code>.</p>
</blockquote>
</div>
<p>Pasa <code translate="no">multisignal_chain</code> a la misma solicitud de búsqueda a través de <code translate="no">function_chains</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=multisignal_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>La búsqueda reordenada devuelve:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
<button class="copy-code-btn"></button></code></pre>
<h2 id="Compare-the-results" class="common-anchor-header">Compara los resultados<button data-href="#Compare-the-results" class="anchor-icon" translate="no">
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
    </button></h2><p>La cadena de funciones actualiza las puntuaciones de los candidatos, cambia el orden de clasificación y reduce la respuesta a tres resultados:</p>
<table>
<thead>
<tr><th style="text-align:left">Rank</th><th style="text-align:left">Sin la cadena</th><th style="text-align:left">Puntuación</th><th style="text-align:left">Con la cadena</th><th style="text-align:left">Puntuación</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">1</td><td style="text-align:left">ID <code translate="no">101</code></td><td style="text-align:left">1,0000</td><td style="text-align:left">ID <code translate="no">102</code></td><td style="text-align:left">0,9865</td></tr>
<tr><td style="text-align:left">2</td><td style="text-align:left">ID <code translate="no">102</code></td><td style="text-align:left">0,9950</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,8659</td></tr>
<tr><td style="text-align:left">3</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,9798</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8137</td></tr>
<tr><td style="text-align:left">4</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
<tr><td style="text-align:left">5</td><td style="text-align:left">ID <code translate="no">105</code></td><td style="text-align:left">0,6000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
</tbody>
</table>
<p>El ID <code translate="no">102</code> pasa al primer puesto después de que la actualidad y la popularidad contribuyan a <code translate="no">$score</code>. El ID <code translate="no">104</code> entra en el top tres, y <code translate="no">limit(3)</code> descarta al resto de candidatos.</p>
<p>Comprueba que <code translate="no">output_fields=[&quot;title&quot;]</code> controla la proyección de la respuesta independientemente de los campos leídos por la cadena:</p>
<pre><code translate="no" class="language-python">first_hit = results[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

<span class="hljs-built_in">print</span>(first_hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{first_hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;published_at&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;popularity&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;freshness&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>La inspección confirma que ni los campos de entrada de la cadena ni su variable intermedia aparecen en <code translate="no">entity</code>:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 {&#x27;title&#x27;: &#x27;Function chain quickstart&#x27;}
False
False
False
<button class="copy-code-btn"></button></code></pre>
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
    </button></h2><p>Elimina la colección de muestras tras completar el tutorial:</p>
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
<li>Combina la recuperación multivectorial y aplica la reclasificación posterior a la fusión en <a href="/docs/es/rerank-hybrid-search-with-function-chain.md">«Rerank Hybrid Search with Function Chain</a>».</li>
<li>Puntuar características tabulares en L0 en <a href="/docs/es/rerank-with-xgboost.md">«Rerank with XGBoost</a>».</li>
<li>Compara enfoques y convierte los clasificadores existentes en <a href="/docs/es/choose-between-function-chain-and-rerank-functions.md">«Elige entre la cadena de funciones y las funciones de reordenación</a>».</li>
<li>Consulta <a href="/docs/es/function-chain-reference.md">la Referencia de Function Chain</a> para conocer todas las etapas compatibles (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code>, <code translate="no">L2_RERANK</code>), la búsqueda híbrida ( <code translate="no">merge</code>), las expresiones integradas (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>) y las reglas de compatibilidad.</li>
<li>Lee <a href="/docs/es/function-chain-overview.md">la Descripción general de la cadena de funciones</a> para comprender cómo funciona la cadena de funciones en los QueryNodes y el Proxy.</li>
</ul>
