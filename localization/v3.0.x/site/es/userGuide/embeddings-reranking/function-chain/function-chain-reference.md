---
id: function-chain-reference.md
title: Referencia de la cadena de funcionesCompatible with Milvus 3.0.0+
summary: >-
  Referencia sobre las etapas de la cadena de funciones, los operadores, las
  expresiones integradas, las reglas de fusión de búsqueda híbrida y los límites
  de compatibilidad.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Referencia de la cadena de funciones<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Utiliza la cadena de funciones para personalizar cómo se fusionan, puntúan, ordenan y recortan los candidatos de la búsqueda y <a href="/docs/es/multi-vector-search.md">de la búsqueda híbrida</a>. Esta referencia documenta la estructura de la cadena, los operadores, las expresiones integradas, el comportamiento específico de cada etapa, los requisitos mínimos de versión y los límites de compatibilidad.</p>
<p>Para obtener una guía <a href="/docs/es/get-started-with-function-chain.md">práctica</a> completa y ejecutable, consulta <a href="/docs/es/get-started-with-function-chain.md">«Introducción a la cadena de funciones</a>». Para guías orientadas a tareas, consulta <a href="/docs/es/rerank-hybrid-search-with-function-chain.md">«Reordenar la búsqueda híbrida con la cadena de funciones</a>», <a href="/docs/es/rerank-with-xgboost.md">«Reordenar con XGBoost</a>» y <a href="/docs/es/choose-between-function-chain-and-rerank-functions.md">«Elegir entre la cadena de funciones y las funciones de reordenación</a>». Para conocer el modelo de ejecución en QueryNodes y Proxy, consulta <a href="/docs/es/function-chain-overview.md">«Descripción general de la cadena de funciones</a>».</p>
<h2 id="Version-requirements" class="common-anchor-header">Requisitos de versión<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Versión mínima del servidor según la funcionalidad:</p>
<table>
<thead>
<tr><th style="text-align:left">Funcionalidad</th><th style="text-align:left">Versión mínima del servidor</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Búsqueda ordinaria <code translate="no">L0_RERANK</code> y <code translate="no">L2_RERANK</code>, incluyendo <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Búsqueda híbrida <code translate="no">merge</code> en el nivel superior <code translate="no">L2_RERANK</code> y por subbúsqueda <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Rutas de campos dinámicos (<code translate="no">$meta[...]</code>) como entradas de expresión</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomía de una cadena de funciones<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Una cadena de funciones se compone de tres capas: una <strong>etapa</strong> de ejecución, una secuencia ordenada de <strong>operadores</strong> y <strong>expresiones</strong> evaluadas dentro de los operadores <code translate="no">map</code>.</p>
<p>El extracto estructural que figura a continuación omite los argumentos de las expresiones (que se completan en <a href="#operators">«Operadores»</a> y <a href="#built-in-expressions">«Expresiones integradas»</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Cada capa desempeña una función distinta:</p>
<table>
<thead>
<tr><th style="text-align:left">Capa</th><th style="text-align:left">Función</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Etapa</strong></td><td style="text-align:left">Declara dónde se ejecuta la cadena: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> o <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Operadores</strong></td><td style="text-align:left">Transformaciones ordenadas aplicadas al conjunto de candidatos: <code translate="no">merge</code> (solo búsqueda híbrida L2), <code translate="no">map</code>, <code translate="no">sort</code> y <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Expresiones</strong></td><td style="text-align:left">Cálculos evaluados dentro de <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> y <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Pasa una cadena o una lista de cadenas (como máximo una por etapa) a « <code translate="no">function_chains</code> » en <code translate="no">search()</code>, <code translate="no">hybrid_search()</code> o <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operadores<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilice ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` como <strong>primer y único</strong> operador de fusión en una cadena de nivel superior ` <code translate="no">L2_RERANK</code> ` para <a href="/docs/es/multi-vector-search.md">la búsqueda híbrida</a>. ` <code translate="no">merge</code> ` fusiona los conjuntos de candidatos de todas las subbúsquedas ` <code translate="no">AnnSearchRequest</code> `, elimina los resultados duplicados según la identidad del candidato, calcula el ` <code translate="no">$score</code>` fusionado inicial y pasa un conjunto de candidatos unificado a los operadores posteriores ` <code translate="no">map</code>`, ` <code translate="no">sort</code>` y ` <code translate="no">limit</code> `.</p>
<p>El extracto estructural que figura a continuación muestra una cadena L2 híbrida de nivel superior que comienza con <code translate="no">merge</code>, junto con una cadena opcional <code translate="no">L0_RERANK</code> por subbúsqueda en un <code translate="no">AnnSearchRequest</code>:</p>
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
<p>Estrategias y parámetros compatibles con « <code translate="no">merge</code> »:</p>
<table>
<thead>
<tr><th style="text-align:left">Estrategia</th><th style="text-align:left">Parámetros aceptados</th><th style="text-align:left">Comportamiento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (por defecto <code translate="no">60</code>, finito en <code translate="no">(0, 16384)</code>), opcional <code translate="no">weights</code> (un número flotante en <code translate="no">[0, 1]</code> por subbúsqueda)</td><td style="text-align:left">Fusión de rangos recíprocos entre subbúsquedas. Rechaza <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Obligatorio: <code translate="no">weights</code> (un valor flotante en <code translate="no">[0, 1]</code> por subbúsqueda); opcional: <code translate="no">norm_score</code> (por defecto, <code translate="no">True</code> en PyMilvus; <code translate="no">false</code> en el servidor si se omite)</td><td style="text-align:left">Combinación lineal ponderada de las puntuaciones de las subbúsquedas. Rechaza <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Opcional: <code translate="no">norm_score</code> (por defecto, <code translate="no">True</code> en PyMilvus; <code translate="no">false</code> en el servidor si se omite)</td><td style="text-align:left">Conserva la puntuación máxima entre las subbúsquedas. Rechaza <code translate="no">weights</code> y <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Opcional: <code translate="no">norm_score</code> (por defecto, <code translate="no">True</code> en PyMilvus; <code translate="no">false</code> en el servidor si se omite)</td><td style="text-align:left">Suma las puntuaciones de las subbúsquedas. Rechaza <code translate="no">weights</code> y <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Opcional: <code translate="no">norm_score</code> (por defecto, <code translate="no">True</code> en PyMilvus; <code translate="no">false</code> en el servidor si se omite)</td><td style="text-align:left">Calcula la media de las puntuaciones de las subbúsquedas que coincidieron con el candidato. Rechaza <code translate="no">weights</code> y <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Restricciones para <code translate="no">merge</code>:</p>
<ul>
<li>Válido únicamente en el índice <code translate="no">0</code> de una cadena de nivel superior <code translate="no">L2_RERANK</code> en <code translate="no">hybrid_search()</code>.</li>
<li>Se rechaza en el « <code translate="no">search()</code> » ordinario y dentro de « <code translate="no">AnnSearchRequest.function_chains</code> ».</li>
<li>Cuando se especifica <code translate="no">weights</code>, su longitud debe coincidir con el número de subbúsquedas de <code translate="no">AnnSearchRequest</code>, y cada peso debe ser finito y estar dentro de <code translate="no">[0, 1]</code>.</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> evalúa una expresión para cada candidato y escribe el valor calculado en <code translate="no">output</code>. <code translate="no">map</code> no cambia ni el orden ni el número de candidatos, y no modifica las entidades almacenadas.</p>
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
<p>El destino <code translate="no">output</code> determina cómo se utiliza el resultado en los pasos posteriores:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> valor</th><th style="text-align:left">Función</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Nombre definido por el usuario (por ejemplo, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Almacena una variable intermedia a la que se puede acceder a través de <code translate="no">col(&quot;freshness&quot;)</code> en operadores posteriores de la misma cadena. No se devuelve en <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Sustituye el campo del sistema « <code translate="no">$score</code> » actual del candidato para los cálculos, la clasificación y la puntuación de la respuesta posteriores.</td></tr>
</tbody>
</table>
<p>Entre los campos del sistema, solo <code translate="no">$score</code> es modificable; <code translate="no">$id</code> es de solo lectura, y se rechaza cualquier intento de escribir en cualquier otro nombre de sistema con el prefijo <code translate="no">$</code>.</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> Reordena los candidatos de forma independiente para cada vector de consulta sin modificar las puntuaciones ni eliminar candidatos.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parámetro</th><th style="text-align:left">Propósito</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Clave de ordenación principal como nombre de campo o referencia <code translate="no">col(...)</code> a un campo de colección existente, un campo del sistema o una variable intermedia.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Dirección de ordenación principal: « <code translate="no">True</code> » (por defecto) coloca primero los valores más grandes; « <code translate="no">False</code> » coloca primero los valores más pequeños.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Clave secundaria opcional (nombre de campo o <code translate="no">col(...)</code>) que se utiliza cuando los valores primarios son iguales. Siempre ordena de forma ascendente.</td></tr>
</tbody>
</table>
<p>Elige « <code translate="no">desc</code> » en función de si son mejores los valores más altos o los más bajos; consulta <a href="/docs/es/metric.md">«Tipos de métricas»</a> para conocer las puntuaciones originales de la búsqueda vectorial, o haz coincidir la polaridad de tu puntuación reescrita tras « <code translate="no">map</code> ». « <code translate="no">sort</code> » acepta referencias a campos en lugar de expresiones de cálculo; calcula primero los valores derivados en un « <code translate="no">map</code> » previo.</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> conserva hasta <code translate="no">limit</code> candidatos del orden actual por vector de consulta tras omitir <code translate="no">offset</code> candidatos. No ordena los candidatos ni calcula puntuaciones.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parámetro</th><th style="text-align:left">Finalidad</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Número máximo de candidatos que se conservarán tras <code translate="no">offset</code>. Debe ser un número entero positivo.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Número de candidatos principales que se deben omitir antes de conservar los resultados. Debe ser un número entero no negativo. El valor por defecto es <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>Coloca « <code translate="no">sort</code> » antes de « <code translate="no">limit</code> » al seleccionar a los candidatos mejor clasificados. « <code translate="no">limit</code> » es un límite superior: si quedan menos candidatos tras « <code translate="no">offset</code> », Milvus solo retiene los disponibles y no recupera entidades adicionales.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Expresiones integradas<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Pase expresiones a <code translate="no">map(output, expr)</code> y haga referencia a campos de entrada de colecciones, campos del sistema (<code translate="no">$id</code>, <code translate="no">$score</code>) o variables intermedias anteriores mediante <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Entradas JSON y de campos dinámicos<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Una entrada de expresión también puede ser una ruta entre corchetes que lea un valor anidado dentro de un campo JSON o del <a href="/docs/es/enable-dynamic-field.md">campo dinámico</a>, utilizando la misma sintaxis de identificadores que las expresiones de filtro:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus resuelve un nombre de entrada en este orden: un nombre exacto de campo de esquema se resuelve como ese campo; una referencia entre corchetes cuyo prefijo sea un campo JSON se resuelve como una ruta dentro de ese campo; y una referencia <code translate="no">$meta[...]</code> se resuelve como una ruta dentro del campo dinámico. Todo lo demás se rechaza.</p>
<table>
<thead>
<tr><th style="text-align:left">Referencia de entrada</th><th style="text-align:left">Resolución</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — nombre simple que coincide con un campo del esquema</td><td style="text-align:left">El campo de la colección.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — el prefijo es un campo JSON</td><td style="text-align:left">Ruta dentro de ese campo JSON.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Ruta dentro del campo dinámico.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — nombre sin prefijo que no coincide con ningún campo del esquema</td><td style="text-align:left"><strong>Rechazado.</strong> Las entradas de campos dinámicos deben utilizar la sintaxis explícita <code translate="no">$meta[...]</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> o <code translate="no">col(&quot;$meta&quot;)</code> — raíz completa del JSON</td><td style="text-align:left"><strong>Rechazado.</strong> Especifica una ruta en su lugar.</td></tr>
</tbody>
</table>
<p>Reglas adicionales:</p>
<ul>
<li>Las raíces JSON y las rutas JSON no se pueden utilizar como salidas « <code translate="no">map</code> »; solo se pueden escribir en salidas con nombre y « <code translate="no">$score</code> ».</li>
<li>Una entrada de ruta JSON requiere un tipo de datos de entrada explícito. Las indicaciones admitidas son <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> y <code translate="no">VARCHAR</code>, y la indicación debe coincidir con el tipo de valor JSON almacenado (<code translate="no">JSON</code> se rechaza). Las entradas de campo simple admiten una indicación opcional, que debe ser compatible con el tipo de datos del campo.</li>
</ul>
<p>Las indicaciones de tipo de datos se proporcionan por cada operador « <code translate="no">map</code> » a través del parámetro « <code translate="no">$input_data_types</code> » del operador: una matriz de valores de enumeración de tipos de datos, uno por cada entrada de la expresión en el orden de entrada, cuya longitud debe ser igual al número de entradas del operador.</p>
<div class="alert note">
<p><strong>Compatibilidad con el SDK</strong>: a partir de las versiones del SDK asociadas a Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), ningún SDK expone un parámetro dedicado de sugerencia de tipo: los constructores « <code translate="no">map()</code> » y « <code translate="no">fn.*</code> » de pymilvus no pasan « <code translate="no">$input_data_types</code> », por lo que las entradas JSON-path y dynamic-path aún no se pueden utilizar a través de las API públicas de pymilvus. Hasta que tu SDK exponga el parámetro de sugerencia, utiliza en su lugar campos de esquema simple en las expresiones.</p>
</div>
<p>Resumen de expresiones integradas:</p>
<table>
<thead>
<tr><th style="text-align:left">Expresión</th><th style="text-align:left">Etapas compatibles</th><th style="text-align:left">Campos de entrada</th><th style="text-align:left">Tipo de salida</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo numérico o de tipo « <code translate="no">TIMESTAMPTZ</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code> en <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 o más campos numéricos</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo « <code translate="no">FLOAT</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Solo L2</td><td style="text-align:left">1 campo « <code translate="no">VARCHAR</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 o más campos numéricos de características</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> convierte la distancia desde un punto de referencia en una puntuación de decaimiento de « <code translate="no">FLOAT</code> » en <code translate="no">[0, 1]</code>.</p>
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
<tr><th style="text-align:left">Parámetro</th><th style="text-align:left">Obligatorio</th><th style="text-align:left">Restricciones y comportamiento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sí</td><td style="text-align:left"><code translate="no">col(...)</code> que haga referencia a un campo numérico o a un campo « <code translate="no">TIMESTAMPTZ</code> » (evaluado en microsegundos de época).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Curva de decaimiento: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> o <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Punto de referencia en el que la puntuación de decaimiento es igual a « <code translate="no">1.0</code> ». Debe utilizarse la misma unidad que en « <code translate="no">value</code> ».</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Distancia desde <code translate="no">origin</code> (más allá de <code translate="no">offset</code>) en la que la puntuación alcanza <code translate="no">decay</code>. Debe ser <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">No</td><td style="text-align:left">Distancia de la meseta de decaimiento cero alrededor de <code translate="no">origin</code>. Debe ser <code translate="no">&gt;= 0</code>. El valor por defecto es <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">No</td><td style="text-align:left">Puntuación objetivo a la distancia <code translate="no">origin ± (offset + scale)</code>. Debe cumplir <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. El valor por defecto es <code translate="no">0.5</code>.</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> combina dos o más entradas numéricas en un único valor de « <code translate="no">FLOAT</code> ». Si algún valor de entrada de un candidato es NULL, el valor de salida combinado es NULL.</p>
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
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Cálculo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Suma todos los valores de entrada (por defecto).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Multiplica todos los valores de entrada.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Selecciona el valor de entrada más pequeño.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Selecciona el valor de entrada más grande.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Calcula la media aritmética de todos los valores introducidos.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Multiplica cada entrada por su peso correspondiente en « <code translate="no">weights</code> » y suma los productos.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> Es obligatorio cuando se utiliza el modo « <code translate="no">mode=&quot;weighted&quot;</code> » (con un peso numérico por entrada en el orden correspondiente) y se rechaza en todos los demás modos. Los pesos expresan la importancia relativa sin normalizar los rangos de entrada; consulta <a href="/docs/es/metric.md">«Tipos de métricas»</a> para conocer la semántica de las puntuaciones de distancia y similitud.</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Redondea un campo de entrada de tipo « <code translate="no">FLOAT</code> » (punto flotante de 32 bits) a « <code translate="no">decimal</code> » decimales y devuelve un valor de tipo « <code translate="no">FLOAT</code> ». No se aceptan entradas de tipo « <code translate="no">DOUBLE</code> » ni de tipo entero. Los valores NULL permanecen como NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> Debe ser un entero comprendido entre <code translate="no">0</code> y <code translate="no">6</code>. El redondeo modifica la propia puntuación numérica; si el redondeo da lugar a empates en la puntuación, se debe pasar <code translate="no">tie_break_col</code> a un <code translate="no">sort</code> posterior.</p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> Se ejecuta <strong>únicamente</strong> en <strong>L2</strong> y llama a un servicio externo de reordenación de modelos para puntuar un único campo de texto <code translate="no">VARCHAR</code> en función de las cadenas de consulta, generando una puntuación <code translate="no">FLOAT</code>. Los valores de texto NULL se tratan como cadenas vacías.</p>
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
<tr><th style="text-align:left">Parámetro</th><th style="text-align:left">Obligatorio</th><th style="text-align:left">Restricciones y comportamiento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sí</td><td style="text-align:left"><code translate="no">col(...)</code> que hace referencia a un campo de texto <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Lista no vacía de cadenas de consulta no vacías. La longitud de la lista debe coincidir con el número de vectores de consulta (<code translate="no">nq</code>) de la solicitud de búsqueda.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> y opciones del proveedor</td><td style="text-align:left">Sí</td><td style="text-align:left">Parámetros del proveedor de reordenación externo reenviados al proveedor configurado (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> o <code translate="no">huggingface</code>). Consulte <a href="/docs/es/model-ranker-overview.md">la Descripción general de Model Ranker</a> para conocer las opciones y credenciales del proveedor.</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> evalúa un modelo UBJ XGBoost registrado en QueryNode (<strong>L0</strong>) y genera una puntuación de predicción « <code translate="no">FLOAT</code> ». Registra primero el archivo del modelo UBJ mediante <a href="/docs/es/manage-file-resources.md">«Gestionar recursos de archivos</a>».</p>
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
<tr><th style="text-align:left">Parámetro</th><th style="text-align:left">Obligatorio</th><th style="text-align:left">Restricciones y comportamiento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Una o más entradas numéricas de características posicionales « <code translate="no">col(...)</code> » que coincidan con el número y el orden de las características del modelo UBJ entrenado. No se admiten argumentos literales.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Sí</td><td style="text-align:left">Nombre no vacío del recurso de archivo registrado que apunta al modelo UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">No</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (aplica transformaciones de objetivo del modelo compatibles, como la sigmoide para <code translate="no">binary:logistic</code>, por defecto) o <code translate="no">&quot;raw&quot;</code> (devuelve el margen del árbol sin procesar).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> No está disponible en L2 porque Proxy no sincroniza los recursos de archivo.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Comportamiento específico de cada etapa<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>La etapa declarada controla qué operadores y expresiones están permitidos, qué ámbito de candidatos ve la cadena y si Milvus aplica operaciones finales automáticas. Para obtener orientación conceptual sobre cómo elegir entre L0, L1 y L2, consulta <a href="/docs/es/function-chain-overview.md">la Descripción general de la cadena de funciones</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matriz de capacidades de las etapas<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Las tres etapas admiten « <code translate="no">fn.decay(...)</code> », « <code translate="no">fn.num_combine(...)</code> » y « <code translate="no">fn.round_decimal(...)</code> ». La matriz enumera la disponibilidad de operadores y expresiones específicas de cada etapa:</p>
<table>
<thead>
<tr><th style="text-align:left">Tipo de búsqueda</th><th style="text-align:left">Etapa</th><th style="text-align:left">Operadores compatibles</th><th style="text-align:left">Expresiones específicas de la etapa</th><th style="text-align:left">Ordenación y paginación posteriores a la cadena</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Búsqueda ordinaria</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordenación automática por « <code translate="no">$score</code> » (DESC) y « <code translate="no">$id</code> » (ASC).</td></tr>
<tr><td style="text-align:left">Búsqueda ordinaria</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordenación automática por <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC tras todas las operaciones de L1.</td></tr>
<tr><td style="text-align:left">Búsqueda ordinaria</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Sin ordenación automática <code translate="no">sort</code> ni <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Búsqueda híbrida (por orden de « <code translate="no">AnnSearchRequest</code> »)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordenación automática por « <code translate="no">$score</code> » DESC, « <code translate="no">$id</code> » ASC dentro de esa subbúsqueda.</td></tr>
<tr><td style="text-align:left">Búsqueda híbrida (según <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordenación automática por <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC dentro de esa subbúsqueda.</td></tr>
<tr><td style="text-align:left">Búsqueda híbrida (nivel superior <code translate="no">hybrid_search</code>)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (obligatoria en primer lugar), luego <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">No se realiza una búsqueda automática de <code translate="no">sort</code> tras las operaciones del usuario; si no se especifica un <code translate="no">limit</code> de nivel 2, se aplica la solicitud híbrida <code translate="no">limit</code> y <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Detalles de ejecución por etapa<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Se ejecuta por segmento dentro de cada QueryNode antes de la reducción local de segmentos. Dado que Milvus ordena automáticamente los candidatos de cada segmento por <code translate="no">$score</code> en orden descendente (desempate por <code translate="no">$id</code> en orden ascendente) tras la etapa L0, la reescritura de <code translate="no">$score</code> modifica qué candidatos superan la reducción de segmentos. <code translate="no">sort</code> y <code translate="no">limit</code> se rechazan en la etapa L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Se ejecuta en cada QueryNode tras la reducción de segmentos local y antes de devolver los candidatos a la fase anterior. Los criterios definidos por el usuario <code translate="no">sort</code> y <code translate="no">limit</code> se ejecutan localmente en ese QueryNode —los candidatos eliminados por un <code translate="no">limit</code> de L1 no pueden llegar a la reducción de la fase anterior ni a L2— y, a continuación, Milvus normaliza los candidatos supervivientes mediante <code translate="no">$score</code> en orden descendente y <code translate="no">$id</code> en orden ascendente antes de devolverlos a la fase anterior.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Se ejecuta en Proxy tras la reducción entre QueryNodes (y tras <code translate="no">merge</code> en la búsqueda híbrida). En la búsqueda ordinaria, Milvus no añade implícitamente un <code translate="no">sort</code> ni un <code translate="no">limit</code>; añada explícitamente <code translate="no">sort</code> tras reescribir <code translate="no">$score</code> para que la puntuación reescrita determine el orden de respuesta.</li>
</ul>
<p>Las variables intermedias tienen un ámbito estrictamente limitado a la cadena que las creó. No se transmiten entre etapas (<code translate="no">L0 → L1 → L2</code>), entre subbúsquedas híbridas ni de las subbúsquedas a una cadena híbrida L2 de nivel superior.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Compatibilidad y limitaciones<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Revisa las siguientes reglas a nivel de solicitud al combinar la cadena de funciones con otras funciones de búsqueda:</p>
<table>
<thead>
<tr><th style="text-align:left">Función o configuración</th><th style="text-align:left">Compatibilidad con la cadena de funciones</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> heredada / <code translate="no">function_score</code> (búsqueda ordinaria)</td><td style="text-align:left"><strong>No es compatible.</strong> La búsqueda ordinaria rechaza las solicitudes que superan tanto <code translate="no">function_chains</code> como <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> y <code translate="no">function_score</code> heredados (búsqueda híbrida)</td><td style="text-align:left"><strong>Son mutuamente excluyentes en el nivel superior.</strong> El <code translate="no">function_chains</code> de nivel superior no se puede combinar con un <code translate="no">ranker</code> heredado ni con un <code translate="no">function_score</code>. Las cadenas L0/L1 por subbúsqueda pueden coexistir con un <code translate="no">ranker</code> heredado de nivel superior o con un <code translate="no">function_chains</code> de nivel superior, pero no con un <code translate="no">function_score</code> de nivel superior.</td></tr>
<tr><td style="text-align:left"><a href="/docs/es/with-iterators.md">Iteradores de búsqueda</a></td><td style="text-align:left"><strong>No es compatible.</strong> La cadena de funciones no se puede utilizar con iteradores de búsqueda (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>No es compatible.</strong> Las solicitudes no pueden especificar a la vez <code translate="no">order_by</code> y <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/es/search-aggregation.md">Agregación de búsqueda</a></td><td style="text-align:left"><strong>L1 no es compatible.</strong> Las cadenas de <code translate="no">L1_RERANK</code> no se pueden utilizar con <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/es/grouping-search.md">Búsqueda por grupos</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Compatible.</strong> En la búsqueda ordinaria, las cadenas L1 y L2 aceptan <code translate="no">group_by_field</code>. En la búsqueda híbrida, <code translate="no">group_by_field</code> a nivel de solicitud se ejecuta en cada subbúsqueda, mientras que la cadena L2 de nivel superior se encarga de la ordenación y el modelado finales tras <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Independiente.</strong> Milvus recupera automáticamente los campos de la colección a los que hace referencia la cadena sin añadirlos a la respuesta; solo los campos enumerados en <code translate="no">output_fields</code> aparecen en cada entidad devuelta. Consulte <a href="/docs/es/function-chain-overview.md">la Descripción general de las cadenas de funciones</a> para conocer el flujo de proyección de entrada frente a salida.</td></tr>
<tr><td style="text-align:left">Los campos del sistema</td><td style="text-align:left"><code translate="no">$id</code> es de solo lectura; <code translate="no">$score</code> es legible y escribible. Se rechaza la escritura de cualquier otro nombre de sistema con el prefijo <code translate="no">$</code>.</td></tr>
<tr><td style="text-align:left">Cardinalidad de las etapas</td><td style="text-align:left">Como máximo una cadena por etapa en una solicitud; se rechazan las etapas duplicadas y las cadenas vacías (operadores nulos).</td></tr>
</tbody>
</table>
