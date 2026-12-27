---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  El índice IVF_SQ8 es un algoritmo de indexación basado en la cuantificación,
  diseñado para hacer frente a los retos que plantean las búsquedas de similitud
  a gran escala. Este tipo de índice permite realizar búsquedas más rápidas con
  un consumo de memoria mucho menor en comparación con los métodos de búsqueda
  exhaustiva.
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
    </button></h1><p>El índice <strong>IVF_SQ8</strong> es un algoritmo de indexación <strong>basado en la cuantificación</strong>, diseñado para hacer frente a los retos que plantean las búsquedas de similitud a gran escala. Este tipo de índice permite realizar búsquedas más rápidas con un consumo de memoria mucho menor en comparación con los métodos de búsqueda exhaustiva.</p>
<h2 id="Overview" class="common-anchor-header">Descripción general<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>El índice IVF_SQ8 se basa en dos componentes clave:</p>
<ul>
<li><p><strong>Archivo invertido (IVF)</strong>: organiza los datos en clústeres, lo que permite que el algoritmo de búsqueda se centre únicamente en los subconjuntos de vectores más relevantes.</p></li>
<li><p><strong>Cuantización escalar (SQ8)</strong>: comprime los vectores a un formato más compacto, lo que reduce drásticamente el uso de memoria al tiempo que mantiene la precisión suficiente para realizar cálculos de similitud rápidos.</p></li>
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
    </button></h3><p>El IVF es como crear un índice en un libro. En lugar de examinar cada página (o, en nuestro caso, cada vector), se buscan palabras clave específicas (clústeres) en el índice para encontrar rápidamente las páginas relevantes (vectores). En nuestro caso, los vectores se agrupan en clústeres, y el algoritmo buscará dentro de unos pocos clústeres cercanos al vector de consulta.</p>
<p>Así es como funciona:</p>
<ol>
<li><p><strong>Agrupación en clústeres:</strong> Tu conjunto de datos de vectores se divide en un número determinado de clústeres, utilizando un algoritmo de agrupación como el de k-medias. Cada clúster tiene un centroide (un vector representativo del clúster).</p></li>
<li><p><strong>Asignación:</strong> cada vector se asigna al clúster cuyo centroide sea el más cercano a él.</p></li>
<li><p><strong>Índice invertido:</strong> Se crea un índice que asocia cada centroide de clúster a la lista de vectores asignados a ese clúster.</p></li>
<li><p><strong>Búsqueda:</strong> cuando se buscan los vecinos más cercanos, el algoritmo de búsqueda compara el vector de consulta con los centroides de los clústeres y selecciona el clúster o clústeres más prometedores. A continuación, la búsqueda se limita a los vectores dentro de esos clústeres seleccionados.</p></li>
</ol>
<p>Para obtener más información sobre sus detalles técnicos, consulta <a href="/docs/es/ivf-flat.md">IVF_FLAT</a>.</p>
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
    </button></h3><p>La cuantificación escalar (SQ) es una técnica utilizada para reducir el tamaño de vectores de alta dimensión sustituyendo sus valores por representaciones más pequeñas y compactas. La variante <strong>SQ8</strong> utiliza enteros de 8 bits en lugar de los habituales números de coma flotante de 32 bits para almacenar cada valor dimensional de un vector. Esto reduce considerablemente la cantidad de memoria necesaria para almacenar los datos.</p>
<p>Milvus aplica la variante de 8 bits de forma predeterminada. Si la memoria es extremadamente limitada, el parámetro de creación de índices « <code translate="no">sq_type</code> » también permite cambiar a las variantes más ligeras « <code translate="no">SQ6</code> » o « <code translate="no">SQ4</code> », con cierta pérdida de precisión. Para obtener más detalles, consulta <a href="/docs/es/ivf-sq8.md#Index-building-params">«Parámetros de creación de índices</a>».</p>
<p>Así es como funciona SQ8:</p>
<ol>
<li><p><strong>Identificación del rango:</strong> en primer lugar, se identifican los valores mínimo y máximo del vector. Este rango define los límites de la cuantificación.</p></li>
<li><p><strong>Normalización:</strong> Normaliza los valores del vector a un rango comprendido entre 0 y 1 utilizando la fórmula:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Esto garantiza que todos los valores se asignen proporcionalmente dentro de un rango estandarizado, preparándolos para la compresión.</p></li>
<li><p><strong>Compresión a 8 bits:</strong> Multiplica el valor normalizado por 255 (el valor máximo para un entero de 8 bits) y redondea el resultado al entero más cercano. Esto comprime eficazmente cada valor a una representación de 8 bits.</p></li>
</ol>
<p>Supongamos que tienes un valor de dimensión de 1,2, con un valor mínimo de -1,7 y un valor máximo de 2,3. La siguiente figura muestra cómo se aplica SQ8 para convertir un valor float32 en un entero int8.</p>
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
    </button></h3><p>El índice IVF_SQ8 combina IVF y SQ8 para realizar búsquedas de similitud de forma eficiente:</p>
<ol>
<li><p><strong>IVF reduce el alcance de la búsqueda</strong>: el conjunto de datos se divide en clústeres y, cuando se realiza una consulta, IVF compara primero la consulta con los centroides de los clústeres, seleccionando los clústeres más relevantes.</p></li>
<li><p><strong>SQ8 acelera los cálculos de distancia</strong>: dentro de los clústeres seleccionados, SQ8 comprime los vectores en enteros de 8 bits, lo que reduce el uso de memoria y acelera los cálculos de distancia.</p></li>
</ol>
<p>Al utilizar IVF para centrar la búsqueda y SQ8 para acelerar los cálculos, IVF_SQ8 logra tanto tiempos de búsqueda rápidos como eficiencia en el uso de la memoria.</p>
<h2 id="Build-index" class="common-anchor-header">Crear un índice<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Para crear un índice « <code translate="no">IVF_SQ8</code> » en un campo vectorial en Milvus, utiliza el método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » y los parámetros adicionales para el índice.</p>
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
<p>En esta configuración:</p>
<ul>
<li><p><code translate="no">index_type</code>: El tipo de índice que se va a crear. En este ejemplo, establece el valor en « <code translate="no">IVF_SQ8</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: El método utilizado para calcular la distancia entre vectores. Los valores admitidos incluyen <code translate="no">COSINE</code>, <code translate="no">L2</code> y <code translate="no">IP</code>. Para obtener más detalles, consulte <a href="/docs/es/metric.md">Tipos</a> de <a href="/docs/es/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opciones de configuración adicionales para la creación del índice.</p>
<ul>
<li><code translate="no">nlist</code>: Número de clústeres que se crearán mediante el algoritmo k-means durante la creación del índice.</li>
</ul>
<p>Para obtener más información sobre los parámetros de creación disponibles para el índice « <code translate="no">IVF_SQ8</code> », consulta <a href="/docs/es/ivf-sq8.md#Index-building-params">«Parámetros de creación</a> de <a href="/docs/es/ivf-sq8.md#Index-building-params">índices</a>».</p></li>
</ul>
<p>Una vez configurados los parámetros del índice, puede crear el índice utilizando directamente el método ` <code translate="no">create_index()</code> ` o pasando los parámetros del índice en el método ` <code translate="no">create_collection</code> `. Para obtener más información, consulte <a href="/docs/es/create-collection.md">«Crear colección</a>».</p>
<h2 id="Search-on-index" class="common-anchor-header">Búsqueda en el índice<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Una vez creado el índice e insertadas las entidades, puede realizar búsquedas de similitud en el índice.</p>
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
<p>En esta configuración:</p>
<ul>
<li><p><code translate="no">params</code>: Opciones de configuración adicionales para la búsqueda en el índice.</p>
<ul>
<li><code translate="no">nprobe</code>: Número de clústeres en los que buscar candidatos.</li>
</ul>
<p>Para obtener más información sobre los parámetros de búsqueda disponibles para el índice « <code translate="no">IVF_SQ8</code> », consulta <a href="/docs/es/ivf-sq8.md#Index-specific-search-params">«Parámetros de búsqueda específicos del índice</a>».</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Parámetros del índice<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Esta sección ofrece una visión general de los parámetros utilizados para crear un índice y realizar búsquedas en él.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parámetros de creación de índices<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">params</code> al <a href="/docs/es/ivf-sq8.md#Build-index">crear un índice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Número de clústeres que se crearán mediante el algoritmo k-means durante la creación del índice.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [1, 65536]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">128</code></p></td>
     <td><p>Los valores más altos de « <code translate="no">nlist</code> » mejoran la recuperación al crear clústeres más precisos, pero aumentan el tiempo de creación del índice. Optimiza el valor en función del tamaño del conjunto de datos y de los recursos disponibles.
En la mayoría de los casos, te recomendamos que establezcas un valor dentro de este rango: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>La variante de cuantificación escalar utilizada para comprimir vectores. « <code translate="no">SQ8</code> » almacena cada valor de dimensión como un entero de 8 bits; « <code translate="no">SQ6</code> » y « <code translate="no">SQ4</code> » almacenan códigos de 6 y 4 bits, respectivamente, para reducir el consumo de memoria a costa de la precisión.</p></td>
     <td><p><strong>Tipo</strong>: Cadena
 <strong>Rango</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>El valor predeterminado <code translate="no">SQ8</code> ofrece un equilibrio entre el uso de memoria y la precisión.
 Elija <code translate="no">SQ6</code> o <code translate="no">SQ4</code> solo cuando la presión sobre la memoria sea grave y sea aceptable una pequeña pérdida de precisión.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Un indicador booleano que controla si se aplica un paso de refinamiento durante la búsqueda. El refinamiento consiste en volver a clasificar los resultados iniciales calculando las distancias exactas entre el vector de consulta y los candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Booleano
 <strong>Rango</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">false</code></p></td>
     <td><p>Establezca el valor en <code translate="no">true</code> si es esencial una alta precisión y puede tolerar tiempos de búsqueda ligeramente más lentos. Utilice <code translate="no">false</code> si la velocidad es una prioridad y se acepta una pequeña merma en la precisión.</p>
<p>Cuando <code translate="no">refine</code> se establece en <code translate="no">true</code>, también debe establecerse <code translate="no">refine_type</code>; de lo contrario, no se realiza ningún refinamiento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina la precisión de los datos utilizados durante el proceso de refinamiento. Esta precisión debe ser mayor que la de los vectores comprimidos (tal y como se establece mediante el parámetro <code translate="no">sq_type</code> ). Es obligatorio cuando <code translate="no">refine</code> se establece en <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Cadena
 <strong>Rango</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Valor por defecto</strong>: Ninguno</p></td>
     <td><p>Utiliza <code translate="no">FP32</code> o <code translate="no">FLAT</code> para obtener la máxima precisión a costa de un mayor consumo de memoria, o <code translate="no">SQ6</code>/<code translate="no">SQ8</code> para una mejor compresión. <code translate="no">BF16</code> y <code translate="no">FP16</code> ofrecen una alternativa equilibrada.</p></td>
   </tr>
</table>
<p>Por defecto, IVF_SQ8 entrena el agrupamiento k-means que crea las particiones « <code translate="no">nlist</code> » utilizando <strong>SuperKMeans</strong>, una implementación optimizada de k-means (<code translate="no">use_super_kmeans</code>; el valor por defecto es <code translate="no">true</code>). Cuando la dimensión del vector es inferior a 32, la creación del índice recurre automáticamente al agrupamiento k-means estándar. Para desactivar SuperKMeans, configura <code translate="no">use_super_kmeans</code> en <code translate="no">false</code> en el archivo de configuración de creación de índices <code translate="no">params</code>.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Parámetros de búsqueda específicos del índice<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">search_params.params</code> al <a href="/docs/es/ivf-sq8.md#Search-on-index">realizar búsquedas en el índice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Número de clústeres en los que buscar candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [1, <em>nlist</em>]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">8</code></p></td>
     <td><p>Los valores más altos permiten buscar en más clústeres, lo que mejora la recuperación al ampliar el alcance de la búsqueda, pero a costa de una mayor latencia de la consulta.
Establece <code translate="no">nprobe</code> proporcionalmente a <code translate="no">nlist</code> para equilibrar velocidad y precisión.</p>
<p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>El factor de ampliación que controla cuántos candidatos adicionales se examinan durante la fase de refinamiento (reclasificación), en relación con los K primeros resultados solicitados. Solo se aplica cuando el índice se crea con <code translate="no">refine</code> establecido en <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Rango</strong>: [1, <em>float_max</em>)</p>
<p><strong>Valor por defecto</strong>: <code translate="no">1</code></p></td>
     <td><p>Unos valores más altos de « <code translate="no">refine_k</code> » pueden mejorar la recuperación y la precisión, pero también aumentarán el tiempo de búsqueda y el consumo de recursos. Un valor de 1 significa que el proceso de refinamiento solo tiene en cuenta los primeros K resultados iniciales.</p></td>
   </tr>
</table>
