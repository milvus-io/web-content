---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  El índice SPARSE_INVERTED_INDEX es un tipo de índice que utiliza Milvus para
  almacenar y buscar vectores dispersos de forma eficiente. Este tipo de índice
  aprovecha los principios de la indexación invertida para crear una estructura
  de búsqueda altamente eficiente para datos dispersos.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>El índice « <code translate="no">SPARSE_INVERTED_INDEX</code> » es un tipo de índice que utiliza Milvus para almacenar y buscar vectores dispersos de forma eficiente. Crea una estructura invertida a partir de las dimensiones distintas de cero en los vectores dispersos. Este índice se puede utilizar para la búsqueda de texto completo BM25 y para la búsqueda de incrustaciones dispersas basada en el producto interno.</p>
<p>Para obtener más información sobre los campos de vectores dispersos, los tipos de métricas y la búsqueda de texto completo, consulta <a href="/docs/es/sparse_vector.md">«Vectores dispersos</a>, <a href="/docs/es/metric.md">tipos de métricas</a> y <a href="/docs/es/full-text-search.md">búsqueda de texto completo</a>».</p>
<h2 id="Build-index" class="common-anchor-header">Crear índice<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Para crear un índice « <code translate="no">SPARSE_INVERTED_INDEX</code> » en un campo de vectores dispersos en Milvus, utiliza el método « <code translate="no">add_index()</code> » y especifica los parámetros « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » e «index».</p>
<p>Para la búsqueda de texto completo con BM25, cree el índice sobre el campo de vectores dispersos generado por una función BM25. Establezca ` <code translate="no">metric_type</code> ` en ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Para la búsqueda con incrustación dispersa, cree el índice en un campo de vectores dispersos que almacene vectores dispersos generados externamente. Establezca <code translate="no">metric_type</code> en <code translate="no">IP</code>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>En las configuraciones anteriores:</p>
<ul>
<li><p><code translate="no">index_type</code>: El tipo de índice que se va a crear. Establezca este valor en <code translate="no">SPARSE_INVERTED_INDEX</code>.</p></li>
<li><p><code translate="no">metric_type</code>: La métrica utilizada para calcular la similitud entre vectores dispersos. Valores válidos:</p>
<ul>
<li><p><code translate="no">BM25</code>: Utiliza la puntuación de relevancia BM25 para la búsqueda de texto completo.</p></li>
<li><p><code translate="no">IP</code> (Producto escalar): Mide la similitud entre vectores dispersos mediante el producto escalar.</p></li>
</ul>
<p>Para más detalles, consulta <a href="/docs/es/metric.md">Tipos</a> de <a href="/docs/es/metric.md">métricas</a> y <a href="/docs/es/full-text-search.md">Búsqueda de texto completo</a>.</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: El algoritmo utilizado para crear y consultar el índice. Valores válidos:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Procesamiento de consultas «Document-at-a-Time» con MaxScore. Este es el valor predeterminado para <code translate="no">BM25</code>. Para más información, consulta <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">«Evaluación</a> de <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">consultas: estrategias y optimizaciones</a>».</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Procesamiento de consultas «Document-at-a-Time» con WAND. Este algoritmo es adecuado para valores topK más pequeños o consultas más cortas. Para más información, consulta <a href="https://dl.acm.org/doi/10.1145/956863.956944">«Evaluación eficiente de consultas mediante un proceso de recuperación de dos niveles</a>».</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Procesamiento básico de consultas «término por término». Utilice esta opción como referencia o cuando necesite que la puntuación se adapte dinámicamente a las estadísticas globales de la colección, como la longitud media de los documentos.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Procesamiento de consultas MaxScore con metadatos de puntuación máxima a nivel de bloque. Para más información, consulta <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Recuperación más rápida de documentos Top-k mediante índices Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Procesamiento de consultas WAND con metadatos de puntuación máxima a nivel de bloque. Para más información, consulte <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Recuperación más rápida</a> de <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">los k documentos principales mediante índices Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Un índice invertido disperso basado en ventanas fijas de identificadores de documento, con aceleración SIMD para la búsqueda. Esta es la opción predeterminada para <code translate="no">IP</code>. Para más detalles, consulta el <a href="https://arxiv.org/abs/2509.08395">artículo</a> sobre <a href="https://arxiv.org/abs/2509.08395">SINDI</a>.</p></li>
</ul>
<p>Si no se especifica <code translate="no">inverted_index_algo</code>, Milvus selecciona el algoritmo predeterminado según <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> para <code translate="no">BM25</code> y <code translate="no">SINDI</code> para <code translate="no">IP</code>.</p>
<p>Para obtener más información sobre los parámetros de creación disponibles para el índice « <code translate="no">SPARSE_INVERTED_INDEX</code> », consulta <a href="/docs/es/sparse-inverted-index.md#Index-building-params">«Parámetros de creación</a> de <a href="/docs/es/sparse-inverted-index.md#Index-building-params">índices</a>».</p></li>
</ul>
<p>Una vez configurados los parámetros del índice, puede crear el índice utilizando directamente el método ` <code translate="no">create_index()</code> ` o pasando los parámetros del índice en el método ` <code translate="no">create_collection</code> `. Para obtener más detalles, consulte <a href="/docs/es/create-collection.md">«Crear colección</a>».</p>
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
<p>Para la búsqueda de texto completo BM25, utilice texto sin formato como consulta. Milvus convierte el texto de la consulta en un vector disperso mediante la función BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Para la búsqueda con incrustaciones dispersas, utilice un diccionario de vectores dispersos como vector de consulta.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>De forma predeterminada, Milvus utiliza el algoritmo de búsqueda configurado para el índice.</p>
<p>Para obtener más información sobre los parámetros de búsqueda disponibles para el índice « <code translate="no">SPARSE_INVERTED_INDEX</code> », consulta <a href="/docs/es/sparse-inverted-index.md#Index-specific-search-params">«Parámetros de búsqueda específicos del índice</a>».</p>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">params</code> al <a href="/docs/es/sparse-inverted-index.md#Build-index">crear un índice</a>.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>El algoritmo utilizado para crear y consultar el índice. Determina cómo procesa el índice las consultas.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Valor por defecto: <code translate="no">"DAAT_MAXSCORE"</code> para <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> para <code translate="no">IP</code>.</p></td>
     <td><p>Utilice <code translate="no">"DAAT_MAXSCORE"</code> para cargas de trabajo de búsqueda de texto completo de BM25 con valores k elevados o consultas con muchos términos.</p><p>Utiliza <code translate="no">"DAAT_WAND"</code> para cargas de trabajo de BM25 con valores k pequeños o consultas cortas.</p><p>Utiliza <code translate="no">"TAAT_NAIVE"</code> como referencia, o cuando necesites que la puntuación se adapte dinámicamente a las estadísticas globales de la colección, como la longitud media de los documentos.</p><p>Utilice <code translate="no">"BLOCK_MAX_MAXSCORE"</code> o <code translate="no">"BLOCK_MAX_WAND"</code> para emplear metadatos de puntuación máxima a nivel de bloque en la poda de consultas.</p><p>Utilice <code translate="no">"SINDI"</code> para la búsqueda de incrustaciones dispersas con <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Controla la precisión de almacenamiento de los valores de la lista de posting en el índice. Los tipos de menor precisión reducen el uso de memoria y aceleran la búsqueda, posiblemente a costa de la recuperación. El tipo elegido se conserva en el índice y se restaura automáticamente al cargarlo.</p></td>
     <td><p>Para « <code translate="no">IP</code> »: <code translate="no">fp16</code> (por defecto), <code translate="no">fp32</code>, <code translate="no">e5m7</code></p><p>Para <code translate="no">BM25</code>: <code translate="no">u16</code> (por defecto), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> es un alias de <code translate="no">u4_lut_u12</code>. Para más detalles, consulta las [notas sobre cuantificación](#Quantization-quant_type).</p></td>
     <td><p>Utiliza los valores predeterminados a menos que necesites ajustar el equilibrio entre memoria y precisión.</p><p>Para <code translate="no">IP</code>, utiliza <code translate="no">fp32</code> para restablecer la puntuación con precisión completa, o <code translate="no">e5m7</code> para obtener el menor espacio de almacenamiento (requiere SINDI con <code translate="no">sindi_window_size</code> 4096, el motor de indexación versión 11 o posterior, y sin códec de bloques).</p><p>Para <code translate="no">BM25</code>, <code translate="no">u8</code> requiere un índice SINDI sellado (motor de indexación versión 11 o posterior); <code translate="no">auto</code> selecciona <code translate="no">u8</code> o <code translate="no">u16</code> para índices SINDI sellados basados en <code translate="no">bm25_u8_max_overflow_ratio</code>, y <code translate="no">u16</code> para otros índices.</p><p>Los tipos de LUT U4 requieren un índice SINDI BM25 sellado creado sin refinamiento y sin códec de bloques (<code translate="no">u4_lut_u12</code> limita <code translate="no">sindi_window_size</code> a 4096; <code translate="no">u4_lut_u16</code> permite hasta 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>El códec utilizado para comprimir las listas de publicación en algoritmos distintos de SINDI. Los índices SINDI utilizan, en su lugar, su propia codificación basada en ventanas, y los valores de <code translate="no">quant_type</code> <code translate="no">e5m7</code> y U4 LUT requieren explícitamente que este parámetro se deje sin configurar.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Valor por defecto: « <code translate="no">block_adaptive</code> » en la versión 11 o posterior del motor de indexación; « <code translate="no">block_streamvbyte</code> » en motores anteriores.</p></td>
     <td><p>Déjelo sin configurar a menos que necesite un códec específico. « <code translate="no">block_adaptive</code> » suele ofrecer el mejor equilibrio entre compresión y velocidad.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Tamaño de los bloques utilizados por los algoritmos «block-max» <code translate="no">BLOCK_MAX_MAXSCORE</code> y <code translate="no">BLOCK_MAX_WAND</code>. Solo se aplica cuando <code translate="no">inverted_index_algo</code> es uno de estos dos valores.</p></td>
     <td><p>Rango: [1, 2147483647]</p><p>Valor por defecto: 128</p></td>
     <td><p>Los bloques más pequeños permiten una poda de consultas más detallada a costa de un índice más grande. Mantén el valor por defecto a menos que las pruebas de rendimiento en tu carga de trabajo sugieran lo contrario.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Tamaño de las ventanas de ID de documento utilizadas por el algoritmo SINDI. Se aplica únicamente cuando <code translate="no">inverted_index_algo</code> es <code translate="no">SINDI</code>.</p></td>
     <td><p>Rango: [1024, 65535]</p><p>Valor por defecto: 4096</p></td>
     <td><p>Las ventanas más pequeñas mejoran la granularidad de la poda y la velocidad de búsqueda, pero aumentan el tamaño del índice; las ventanas más grandes hacen lo contrario. Mantén el valor por defecto a menos que las pruebas de rendimiento indiquen lo contrario. <code translate="no">e5m7</code> requiere que este valor sea 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Crea un índice IP de SINDI con soporte completo para el refinamiento de consultas, lo que permite una reordenación precisa de los candidatos aproximados en el momento de la búsqueda mediante <code translate="no">refine_k</code> y <code translate="no">refine_query_mass_percentage</code>. Solo se aplica a índices de SINDI en campos <code translate="no">IP</code> con cuantización <code translate="no">fp16</code> o <code translate="no">e5m7</code>. Requiere la versión 11 o posterior del motor de índices. Disponible a partir de Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valor por defecto: <code translate="no">false</code></p></td>
     <td><p>Establecer en « <code translate="no">true</code> » cuando la búsqueda dispersa de IP requiera una mayor recuperación y se pueda permitir un tiempo de creación y memoria adicionales. Las búsquedas en índices refinados no pueden establecer « <code translate="no">drop_ratio_search</code> »; ajustar « <code translate="no">refine_k</code> » y « <code translate="no">refine_query_mass_percentage</code> » para controlar el refinamiento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Reordena los documentos dentro de un índice SINDI sellado para mejorar la localidad de los datos y la poda de consultas. Los resultados de la búsqueda conservan los ID de fila originales. Solo se aplica a índices SINDI sellados (se ignora mientras los datos siguen creciendo). Requiere la versión 11 o posterior del motor de índices. Disponible a partir de Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (por defecto), <code translate="no">bp_kmeans</code> (bisección recursiva con mejoras de BP y k-means)</p></td>
     <td><p>Utiliza « <code translate="no">bp_kmeans</code> » para colecciones grandes y mayoritariamente estáticas en las que la velocidad de búsqueda de SINDI sea importante. Aumenta el tiempo de compilación.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Experimental.</b> Habilita límites de puntuación locales por ventana para índices SINDI sellados; los límites se vuelven a calcular en el momento de la carga utilizando el evaluador en uso. Se aplica a índices SINDI sellados con cuantificación <code translate="no">IP</code> (<code translate="no">fp16</code>) o <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Requiere la versión 10 o posterior del motor de índices. Disponible a partir de Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valor por defecto: <code translate="no">false</code></p></td>
     <td><p>Deja « <code translate="no">false</code> ». Esta opción es experimental: actívala solo cuando las pruebas de rendimiento o las recomendaciones del servicio de asistencia indiquen que supone una ventaja para tu carga de trabajo.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Cuando BM25 <code translate="no">quant_type</code> es <code translate="no">auto</code>, la proporción máxima de entradas con desbordamiento por encima de la cual el índice selecciona <code translate="no">u16</code> en lugar de <code translate="no">u8</code>. Se aplica únicamente a los índices BM25 con <code translate="no">quant_type</code> establecido en <code translate="no">auto</code>. Disponible a partir de Milvus 3.0.3.</p></td>
     <td><p>Intervalo: [0, 1]</p><p>Valor por defecto: 0,0001 (0,01 %)</p></td>
     <td><p>Aumenta este valor para dar prioridad a « <code translate="no">u16</code> » con mayor frecuencia (puntuación más segura, más memoria); redúcelo para dar prioridad a « <code translate="no">u8</code> ».</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Controla la saturación de la frecuencia de los términos para la puntuación BM25. Este parámetro solo se aplica cuando <code translate="no">metric_type</code> es <code translate="no">BM25</code>.</p></td>
     <td><p>Rango recomendado: [1,2; 2,0]</p><p>Valor por defecto: 1,2</p></td>
     <td><p>Aumente este valor para dar más peso a la frecuencia de los términos en la clasificación de los documentos.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Controla la intensidad de la normalización de la longitud del documento para la puntuación BM25. Este parámetro solo se aplica cuando <code translate="no">metric_type</code> es <code translate="no">BM25</code>.</p></td>
     <td><p>Rango: [0, 1]</p><p>Valor por defecto: 0,75</p></td>
     <td><p>Utilice un valor más alto para aplicar una normalización de la longitud más intensa. Utilice un valor más bajo para reducir el efecto de la longitud del documento en la clasificación.</p></td>
   </tr>
</table>
<p><strong>Parámetros obsoletos</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Obsoleto. Milvus acepta este parámetro por motivos de compatibilidad con versiones anteriores, pero ya no tiene ningún efecto en la forma en que se construye el índice disperso. Utiliza <code translate="no">drop_ratio_search</code> para reducir el ruido en el momento de la consulta.</p></li>
<li><p><code translate="no">refine_factor</code>: Multiplicador entero heredado que se mantiene por motivos de compatibilidad. La búsqueda en índices dispersos actual no utiliza este parámetro; el refinamiento SINDI se controla mediante <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Cuantificación (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus almacena los valores de la lista de posting de un índice disperso con una precisión configurable. Un tipo de menor precisión reduce el uso de memoria y mejora la velocidad de búsqueda, posiblemente a costa de la recuperación:</p>
<ul>
<li><p><strong>Campos IP</strong>: <code translate="no">fp16</code> (por defecto), <code translate="no">fp32</code> y <code translate="no">e5m7</code>. Utiliza <code translate="no">fp32</code> cuando necesites una puntuación de producto interno con precisión total, o <code translate="no">e5m7</code> cuando la memoria sea la principal preocupación. <code translate="no">e5m7</code> requiere el algoritmo SINDI con <code translate="no">sindi_window_size</code> 4096, la versión 11 o posterior del motor de índice y que no se utilice ningún códec de bloques.</p></li>
<li><p><strong>Campos BM25</strong>: <code translate="no">u16</code> (por defecto), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> y <code translate="no">auto</code>. <code translate="no">u8</code> y los tipos de LUT U4 requieren un índice SINDI sellado en la versión 11 o posterior del motor de indexación; <code translate="no">auto</code> se resuelve como <code translate="no">u8</code> o <code translate="no">u16</code> para índices SINDI sellados (basados en <code translate="no">bm25_u8_max_overflow_ratio</code>) y como <code translate="no">u16</code> para otros índices.</p></li>
</ul>
<p>El tipo de cuantificación concreto se conserva en el índice y se restaura automáticamente al cargarlo, por lo que no es necesario repetirlo al cargarlo.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Compresión de listas de publicación (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>En el caso de los algoritmos que no son SINDI, las listas de posting se comprimen con un códec de bloques: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> o <code translate="no">block_adaptive</code>. En la versión 11 o posterior del motor de índices, el valor predeterminado es <code translate="no">block_adaptive</code>; en los motores anteriores, el valor predeterminado es <code translate="no">block_streamvbyte</code>. Los índices SINDI utilizan su propia codificación basada en ventanas, y los tipos de cuantización <code translate="no">e5m7</code> y U4 LUT requieren explícitamente que este parámetro no se configure. En la mayoría de los casos, no es necesario configurar este parámetro.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Ajuste de SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (el algoritmo predeterminado para <code translate="no">IP</code>) agrupa los ID de los documentos en ventanas de tamaño fijo, lo que permite la puntuación acelerada por SIMD y la poda a nivel de ventana. Los parámetros que es más probable que tengas que ajustar son:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: controla el equilibrio entre la granularidad de la poda (ventanas más pequeñas) y el tamaño del índice (ventanas más grandes). El valor predeterminado de 4096 se adapta a la mayoría de las cargas de trabajo.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: reordena los documentos dentro de un índice SINDI sellado para mejorar la localidad y la poda. Utiliza <code translate="no">bp_kmeans</code> en colecciones grandes y mayoritariamente estáticas.</p></li>
<li><p><code translate="no">refine</code>: habilita el refinamiento de consultas completas para los índices SINDI IP. Compila con « <code translate="no">refine</code> » establecido en « <code translate="no">true</code> » y ajusta « <code translate="no">refine_k</code> » y « <code translate="no">refine_query_mass_percentage</code> » en el momento de la búsqueda para mejorar la recuperación.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> y <code translate="no">sindi_bm25_filter_threshold</code>: límites en el momento de la búsqueda sobre la fracción de pasadas locales a la ventana del prefiltrado de publicación de SINDI. Mantén los valores predeterminados a menos que las pruebas de rendimiento indiquen lo contrario.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> es una opción experimental en tiempo de compilación para índices SINDI sellados y está desactivada por defecto.</p>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">search_params.params</code> al <a href="/docs/es/sparse-inverted-index.md#Search-on-index">realizar búsquedas en el índice</a>.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>Proporción de los valores más pequeños que se deben ignorar durante la búsqueda, lo que ayuda a reducir el ruido.</p></td>
     <td><p>Rango: [0,0; 1,0) (por ejemplo, 0,2 ignora el 20 % de los valores más pequeños)</p></td>
     <td><p>Ajuste este parámetro en función de la dispersión y el nivel de ruido de sus vectores de consulta.</p><p>Este parámetro controla la proporción de valores de baja magnitud que se descartan durante la búsqueda. Aumentar este valor (por ejemplo, a <code translate="no">0.2</code>) puede reducir el ruido y centrar la búsqueda en componentes más significativos, lo que puede mejorar la precisión y la eficiencia. Sin embargo, descartar más valores también puede reducir la recuperación al excluir señales potencialmente relevantes. Elige un valor que equilibre la recuperación y la precisión para tu carga de trabajo.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Anula el algoritmo de procesamiento de consultas utilizado en el momento de la búsqueda. De forma predeterminada, la búsqueda hereda el algoritmo con el que se creó el índice.</p></td>
     <td><p><code translate="no">INHERIT</code> (por defecto), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>No lo configure en la mayoría de los casos. Un índice SINDI solo admite <code translate="no">SINDI</code> o <code translate="no">INHERIT</code>; los demás índices no pueden utilizar <code translate="no">SINDI</code> en el momento de la búsqueda.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Ajusta las puntuaciones máximas por dimensión almacenadas en caché en el índice, controlando la intensidad con la que los algoritmos de procesamiento de consultas descartan candidatos.</p></td>
     <td><p>Rango: [0,5; 1,3]</p><p>Valor por defecto: 1,05</p></td>
     <td><p>Los valores superiores a 1,0 realizan una poda menos agresiva (mayor recuperación, menor velocidad); los valores inferiores a 1,0 realizan una poda más agresiva. Mantén el valor por defecto a menos que las pruebas de rendimiento indiquen lo contrario.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Número mínimo efectivo de entradas de consulta distintas de cero (NNZ) a partir del cual se utiliza la ruta de puntuación MaxScore de ventana masiva. Disponible a partir de Milvus 3.0.3.</p></td>
     <td><p>Rango: [0, 2147483647]</p><p>Valor por defecto: 20</p></td>
     <td><p>Mantén el valor por defecto.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Fracción máxima de pasadas locales en la ventana para el prefiltrado de publicaciones IP de SINDI. Si se establece en « <code translate="no">0</code> », se desactiva el prefiltrado. Se aplica únicamente cuando el índice utiliza SINDI con « <code translate="no">IP</code> ». Disponible a partir de Milvus 3.0.5.</p></td>
     <td><p>Rango: [0, 1]</p><p>Valor por defecto: 1/512 (≈ 0,002)</p></td>
     <td><p>Mantén el valor por defecto. Los valores más bajos hacen que el prefiltro sea más agresivo, sacrificando la recuperación a cambio de velocidad.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Fracción máxima de pasadas locales por ventana para el prefiltrado de publicación de SINDI BM25. Si se establece en <code translate="no">0</code>, se desactiva el prefiltrado. Solo se aplica cuando el índice utiliza SINDI con <code translate="no">BM25</code>. Disponible a partir de Milvus 3.0.5.</p></td>
     <td><p>Rango: [0, 1]</p><p>Valor por defecto: 1/64 (≈ 0,0156)</p></td>
     <td><p>Deja el valor por defecto. Los valores más bajos hacen que el prefiltro sea más agresivo, sacrificando la recuperación a cambio de velocidad.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Multiplicador para el conjunto de candidatos aproximados utilizado por el refinamiento de SINDI: el tamaño del conjunto es <code translate="no">ceil(k × refine_k)</code>. Solo es efectivo en índices creados con <code translate="no">refine</code> establecido en <code translate="no">true</code>; las búsquedas en dichos índices no pueden establecer <code translate="no">drop_ratio_search</code>. Solo admite la búsqueda «top-k» (la búsqueda por rango y los iteradores requieren el valor por defecto). Disponible a partir de Milvus 3.0.5.</p></td>
     <td><p>Intervalo: [1,0, +∞)</p><p>Valor por defecto: 1,0</p></td>
     <td><p>Aumenta este valor (por ejemplo, de 2,0 a 5,0) para mejorar la recuperación en índices refinados a costa de la latencia de la búsqueda.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Fracción de la masa de peso de la consulta que se conserva en la fase gruesa del refinamiento SINDI, aplicada a las dimensiones indexadas. Solo es efectiva en índices creados con « <code translate="no">refine</code> » establecido en « <code translate="no">true</code> ». Solo admite la búsqueda «top-k» (la búsqueda por rango y los iteradores requieren el valor por defecto). Disponible a partir de Milvus 3.0.5.</p></td>
     <td><p>Intervalo: (0, 1]</p><p>Valor por defecto: 1,0</p></td>
     <td><p>Reduzca este valor por debajo de 1,0 para que la fase gruesa resulte más eficiente en consultas muy largas; mantenga el valor 1,0 a menos que la pérdida de recuperación sea aceptable.</p></td>
   </tr>
</table>
