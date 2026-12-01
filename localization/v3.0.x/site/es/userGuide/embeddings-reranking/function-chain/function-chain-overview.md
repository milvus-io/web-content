---
id: function-chain-overview.md
title: Descripción general de la cadena de funcionesCompatible with Milvus 3.0.0+
summary: >-
  Descubre cómo Function Chain define flujos de trabajo de reordenación
  ordenados y adaptados a cada etapa en L0, L1 y L2 para la búsqueda y la
  búsqueda híbrida.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Descripción general de la cadena de funciones<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>La cadena de funciones define un proceso ordenado de reordenación por solicitud sobre los candidatos generados por la búsqueda de Milvus y <a href="/docs/es/multi-vector-search.md">la búsqueda híbrida</a>. Dado que cada operación puede utilizar valores generados anteriormente en la misma cadena, es posible expresar de forma explícita políticas de fusión, puntuación, ordenación y filtrado de candidatos en varios pasos.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Por qué existen las cadenas de funciones<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Pensemos en una aplicación de búsqueda de contenidos. La búsqueda vectorial clasifica los artículos según su similitud semántica, pero la similitud por sí sola rara vez refleja la política de clasificación completa. Es posible que la aplicación también necesite dar prioridad a los artículos recientes y a los contenidos que los lectores han considerado populares.</p>
<p>Esa política de clasificación no es un único cálculo: cada paso depende de los valores generados en los pasos anteriores. La cadena de funciones modela esta dependencia como un proceso ordenado:</p>
<ol>
<li>Convertir la fecha de publicación de cada artículo en una puntuación de actualidad.</li>
<li>Combinar la similitud vectorial, la actualidad y la popularidad normalizada en una única puntuación de clasificación.</li>
<li>Ordena los candidatos según la puntuación combinada.</li>
<li>Retener los mejores candidatos.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Cómo funciona una cadena de funciones<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Una cadena de funciones procesa los candidatos de búsqueda a través de una secuencia ordenada de <strong>operadores</strong>: pasos individuales que transforman el conjunto de candidatos, como el cálculo de valores (<code translate="no">map</code>), la reordenación de resultados (<code translate="no">sort</code>), el recorte de resultados (<code translate="no">limit</code>) o la fusión de subbúsquedas híbridas (<code translate="no">merge</code>). El siguiente ejemplo de búsqueda de artículos sigue una única cadena desde sus entradas, pasando por cada operador, hasta la respuesta final de la búsqueda.</p>
<h3 id="Inputs" class="common-anchor-header">Entradas<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Antes de que se ejecute cualquier operador, la búsqueda vectorial compara el vector de consulta con el campo « <code translate="no">embedding</code> » almacenado y genera un conjunto inicial de candidatos. El diagrama muestra cómo los campos de la colección y los valores de la búsqueda vectorial entran en la cadena:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Entradas candidatas que entran en una cadena de funciones</span>
  
 </span></p>
<p>Cada candidato entra en la cadena con tres categorías de valores:</p>
<ul>
<li><strong>Campos del sistema</strong>: Milvus proporciona la clave primaria en « <code translate="no">$id</code> » (solo lectura) y el resultado inicial de la búsqueda vectorial en « <code translate="no">$score</code> » (lectura y escritura).</li>
<li><strong>Campos de entrada de la colección</strong>: Milvus recupera automáticamente cualquier campo de la colección al que hagan referencia las expresiones de la cadena; en este caso, <code translate="no">published_at</code> y <code translate="no">popularity</code>.</li>
<li><strong>Señales derivadas</strong>: <code translate="no">published_at</code> es un valor de <code translate="no">TIMESTAMPTZ</code> que representa un tiempo absoluto en lugar de una señal de clasificación comparable, por lo que la cadena lo transforma en una puntuación numérica. Por el contrario, <code translate="no">popularity</code> ya almacena una puntuación precalculada —en la que cuanto mayor, mejor— normalizada con respecto a <code translate="no">[0, 1]</code>, por lo que la cadena la utiliza directamente.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Ejecución paso a paso<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Cada operador transforma el conjunto de candidatos y pasa los candidatos actualizados al siguiente operador. El diagrama muestra el recorrido de los mismos cinco candidatos a través de cuatro operadores:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Flujo paso a paso de los candidatos a través de «map», «sort» y «limit»</span>
  
 </span></p>
<p>La cadena procesa los candidatos en orden:</p>
<ol>
<li><strong>Derivar « <code translate="no">freshness</code></strong> »: El primer operador « <code translate="no">map</code> » evalúa una expresión de decaimiento sobre « <code translate="no">published_at</code> » y escribe la puntuación de recencia en una variable intermedia denominada « <code translate="no">freshness</code> ». Las variables intermedias solo existen durante la ejecución de la solicitud.</li>
<li><strong>Reescribir « <code translate="no">$score</code></strong> »: El segundo operador « <code translate="no">map</code> » calcula una combinación ponderada (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) y vuelve a escribir el resultado en « <code translate="no">$score</code> ». Al actualizar « <code translate="no">$score</code> », se modifican las puntuaciones de los candidatos sin alterar su orden ni su número.</li>
<li><strong>Ordenar los candidatos</strong>: El operador <code translate="no">sort</code> reordena los candidatos según el valor reescrito de <code translate="no">$score</code> en orden descendente y utiliza <code translate="no">$id</code> en orden ascendente como criterio determinista para desempatar.</li>
<li><strong>Conservar los mejores candidatos</strong>: El operador « <code translate="no">limit(3)</code> » mantiene los tres primeros candidatos en ese orden y elimina el resto.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Comprueba la dirección y la escala de las señales antes de combinar las entradas.</strong> La combinación ponderada aplica tus ponderaciones directamente a los valores de entrada sin normalizarlos. Antes de combinar « <code translate="no">$score</code> » con señales de negocio, verifica que todas las señales apunten en la misma dirección y abarquen un rango comparable; por ejemplo, no se garantiza que las puntuaciones de « <code translate="no">COSINE</code> » se encuentren dentro de « <code translate="no">[0, 1]</code> » para todos los conjuntos de datos. Consulta <a href="/docs/es/metric.md">«Tipos de métricas»</a> para conocer la semántica de las puntuaciones de distancia y similitud.</p>
</blockquote>
</div>
<p>Cuando una solicitud de búsqueda contiene varios vectores de consulta, Milvus aplica la cadena de forma independiente a los candidatos de cada vector de consulta.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Resultados de la búsqueda<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Una cadena de funciones no cambia qué campos de la colección aparecen en la respuesta de búsqueda, y nunca modifica las entidades almacenadas. El diagrama ilustra esta separación utilizando el ejemplo del artículo con <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Entradas de la cadena de funciones frente a la proyección de la respuesta de búsqueda</span>
  
 </span></p>
<ul>
<li><strong>Las entradas de clasificación se obtienen internamente</strong>: Milvus lee <code translate="no">published_at</code> y <code translate="no">popularity</code> porque las expresiones de la cadena hacen referencia a ellas, sin añadirlas a la respuesta.</li>
<li><strong>Las variables intermedias permanecen internas</strong>: valores como <code translate="no">freshness</code> solo existen durante la ejecución de la cadena y nunca aparecen en <code translate="no">output_fields</code>.</li>
<li><strong>Los campos de respuesta siguen estando controlados por <code translate="no">output_fields</code></strong>: cada resultado devuelto incluye su ID, la puntuación final y únicamente los campos de la colección solicitados en <code translate="no">output_fields</code> (en este caso, <code translate="no">title</code>). Incluye <code translate="no">published_at</code> o <code translate="no">popularity</code> en <code translate="no">output_fields</code> solo si tu aplicación necesita que se devuelvan.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Selección de una etapa: L0, L1 y L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Cada <code translate="no">FunctionChain</code> declara una etapa de ejecución (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> o <code translate="no">L2_RERANK</code>). En Milvus, la búsqueda se ejecuta por etapas a través de los QueryNodes y el Proxy: cada QueryNode busca en sus segmentos cargados y combina sus resultados, y el Proxy combina los resultados de todos los QueryNodes participantes antes de devolver la respuesta.</p>
<p>El diagrama muestra dónde se sitúan las tres etapas en ese flujo. QueryNode × N representa los QueryNodes participantes, y Proxy es un componente independiente:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Etapas de ejecución de la cadena de funciones en los QueryNodes y el Proxy</span>
  
 </span></p>
<p>Elige la etapa que se ajuste al ámbito y las capacidades que requiera tu política de clasificación:</p>
<table>
<thead>
<tr><th style="text-align:left">Etapa</th><th style="text-align:left">Dónde se ejecuta</th><th style="text-align:left">Cuándo elegirla</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Por segmento en un QueryNode, antes de que se combinen los resultados de los segmentos</td><td style="text-align:left">Reevaluar a los candidatos con antelación para que superen la reducción de segmentos, o ejecutar una puntuación local en el QueryNode, como <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Por QueryNode, tras la reducción local de segmentos, antes de devolver los candidatos al nivel superior</td><td style="text-align:left">Reordena o recorta los candidatos localmente en cada QueryNode para reducir la cantidad de datos que se envían a la capa superior.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">A nivel global en el Proxy, una vez combinados los resultados de todos los QueryNodes</td><td style="text-align:left"><strong>Opción predeterminada</strong> para la clasificación final multisignal, la reclasificación con modelos externos (<code translate="no">fn.rerank_model(...)</code>) o la fusión de subbúsquedas híbridas (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Ten en cuenta tres reglas prácticas a la hora de asignar etapas en el código:</p>
<ul>
<li><strong>Configura solo las etapas que necesites</strong>: la mayoría de los flujos de trabajo solo necesitan una única cadena de <code translate="no">L2_RERANK</code>. Cuando una solicitud incluye varias etapas, Milvus siempre las ejecuta en el orden <strong>L0 → L1 → L2</strong>, independientemente del orden de la solicitud; las variables intermedias no se transfieren entre etapas, y una etapa posterior no puede recuperar candidatos descartados anteriormente.</li>
<li><strong>L0 y L1 ordenan automáticamente; L2 no</strong>: una vez finalizada una cadena de L0 o L1, Milvus ordena automáticamente los candidatos supervivientes por orden descendente de « <code translate="no">$score</code> » (utilizando el orden ascendente de « <code translate="no">$id</code> » como criterio de desempate) para la reducción ascendente. En L2, la reescritura de « <code translate="no">$score</code> » no reordena los resultados a menos que se añada explícitamente « <code translate="no">sort</code> ».</li>
<li><strong>Búsqueda ordinaria frente a búsqueda híbrida</strong>: en la búsqueda ordinaria, L0, L1 y L2 se adjuntan todas a una única solicitud de búsqueda. En <a href="/docs/es/multi-vector-search.md">la búsqueda híbrida</a>, cada subbúsqueda puede ejecutar opcionalmente su propia cadena L0 o L1 antes de la fusión, mientras que una cadena L2 de nivel superior comienza con <code translate="no">merge</code> para fusionar las subbúsquedas y aplicar la reclasificación final.</li>
</ul>
<p>La cadena de funciones no se puede combinar en la misma solicitud con reordenadores heredados (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/es/with-iterators.md">iteradores de búsqueda</a> ni <code translate="no">order_by</code>. Para conocer las listas de operadores permitidos exactas, los requisitos de versión y los límites de compatibilidad, consulte <a href="/docs/es/function-chain-reference.md">la Referencia de la cadena de funciones</a>.</p>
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
<li>Siga <a href="/docs/es/get-started-with-function-chain.md">la guía «Introducción a Function Chain</a> » para crear y ejecutar el ejemplo de clasificación de artículos de principio a fin.</li>
<li>Combina y reordena consultas multivectoriales en <a href="/docs/es/rerank-hybrid-search-with-function-chain.md">la búsqueda híbrida de reordenación con la cadena de funciones</a>.</li>
<li>Asigna puntuaciones a las características tabulares en QueryNode en <a href="/docs/es/rerank-with-xgboost.md">Rerank con XGBoost</a>.</li>
<li>Compara enfoques y convierte los clasificadores existentes en <a href="/docs/es/choose-between-function-chain-and-rerank-functions.md">«Elige entre la cadena de funciones y las funciones de Rerank</a>».</li>
<li>Consulta <a href="/docs/es/function-chain-reference.md">la «Referencia de Function Chain»</a> para conocer todas las etapas compatibles, los operadores (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), las expresiones integradas (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), las versiones mínimas y las reglas de compatibilidad.</li>
</ul>
