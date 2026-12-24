---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ es un índice vectorial basado en disco que amplía las capacidades de
  DISKANN para gestionar conjuntos de datos del orden de los miles de millones
  sin superar los límites de la memoria RAM. A diferencia de DISKANN, que
  mantiene los vectores comprimidos en memoria, AISAQ almacena todos los datos
  en disco, ofreciendo dos modos para equilibrar el rendimiento y los costes de
  almacenamiento.
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ es un índice vectorial basado en disco que amplía las capacidades de <a href="/docs/es/diskann.md">DISKANN</a> para gestionar conjuntos de datos del orden de miles de millones con un consumo mínimo de DRAM.</p>
<p>A diferencia de DISKANN, que mantiene los vectores comprimidos en memoria, AISAQ está diseñado con una «arquitectura de DRAM casi nula», lo que significa que todas las estructuras de datos se almacenan en SSD.</p>
<p>AISAQ permite ejecutar bases de datos a escala ultraalta utilizando servidores estándar, al tiempo que ofrece modos de funcionamiento para equilibrar el rendimiento y los costes de almacenamiento.</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">Cómo funciona AISAQ<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>El diagrama anterior compara las distribuciones de almacenamiento de <strong>DISKANN</strong>, <strong>AISAQ-Performance</strong> y <strong>AISAQ-Scale</strong>, y muestra cómo se distribuyen los datos (vectores sin procesar, listas de aristas y códigos PQ) entre la RAM y el disco.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ frente a DISKANN</span>
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">Fundamentos: resumen de DISKANN<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>En DISKANN, los vectores sin procesar y las listas de aristas se almacenan en disco, mientras que los vectores comprimidos con PQ se guardan en memoria (DRAM).</p>
<p>Cuando DISKANN recorre un nodo (por ejemplo, <em>el vector 0</em>):</p>
<ul>
<li><p>Carga el vector sin procesar (<strong>raw_vector_0</strong>) y su lista de aristas (<strong>edgelist_0</strong>) desde el disco.</p></li>
<li><p>La lista de aristas indica a qué vecinos debe visitar a continuación (los nodos 2, 3 y 5 en este ejemplo).</p></li>
<li><p>El vector sin procesar se utiliza para calcular la distancia exacta al vector de consulta con el fin de establecer una clasificación.</p></li>
<li><p>Los datos PQ en memoria se utilizan para un filtrado de distancia aproximada que guíe el siguiente recorrido.</p></li>
</ul>
<p>Dado que los datos de PQ ya están almacenados en caché en la DRAM, cada visita a un nodo solo requiere una operación de E/S de disco, lo que permite alcanzar una alta velocidad de consulta con un uso moderado de memoria.</p>
<p>Para obtener una explicación detallada de estos componentes y parámetros, consulte <a href="/docs/es/diskann.md">DISKANN</a>.</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">Modos de funcionamiento de AISAQ<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ ofrece dos modos de funcionamiento para dar respuesta a dos casos de uso distintos:</p>
<p>Modo de rendimiento: optimizado para aplicaciones que requieren baja latencia y alto rendimiento a gran escala, como la búsqueda semántica en línea.</p>
<p>Modo de escala: optimizado para aplicaciones con restricciones de latencia menos estrictas, como RAG y la búsqueda semántica fuera de línea, al tiempo que permite una ampliación rentable de los conjuntos de datos a una escala ultraalta.</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">Modo de rendimiento de AISAQ</h4><p><strong>El modo de rendimiento de AISAQ</strong> logra un «uso de DRAM casi nulo» al trasladar los datos PQ de la memoria al disco, al tiempo que mantiene un bajo número de IOPS mediante la colocalización y la redundancia de datos.</p>
<ul>
<li><p>El vector sin procesar de cada nodo, la lista de aristas y los datos PQ de sus vecinos se almacenan juntos en el disco.</p></li>
<li><p>Esta disposición garantiza que acceder a un nodo (por ejemplo, el vector 0) siga requiriendo únicamente una única E/S de disco.</p></li>
<li><p>Dado que los datos PQ se almacenan de forma redundante cerca de varios nodos, el tamaño del archivo de índice aumenta significativamente, lo que consume más espacio en disco.</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">Modo AISAQ-scale</h4><p><strong>El modo AISAQ-scale</strong> se centra en reducir el uso de espacio en disco al tiempo que cumple los requisitos de rendimiento de sus aplicaciones de destino.</p>
<p>En este modo:</p>
<ul>
<li><p>Los datos de PQ se almacenan por separado en el disco, sin redundancia.</p></li>
<li><p>Este diseño minimiza el tamaño del índice, pero da lugar a un mayor número de operaciones de E/S durante el recorrido del grafo.</p></li>
<li><p>Para mitigar la sobrecarga de IOPS, AISAQ introduce dos optimizaciones:</p>
<ul>
<li><p>Un algoritmo de reordenación que clasifica los vectores PQ por prioridad para mejorar la localidad de los datos.</p></li>
<li><p>Una caché de PQ en DRAM (pq_read_page_cache_size) que almacena en caché los datos PQ a los que se accede con mayor frecuencia.</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">Ejemplo de configuración<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">Parámetros de AISAQ<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ hereda algunos parámetros de DISKANN: <code translate="no">max_degree</code>, <code translate="no">search_list_size</code> y <code translate="no">pq_code_budget_gb_ratio</code>.</p>
<p>A diferencia de DiskANN, AISAQ solo admite la navegación PQ y no es compatible con el códec de navegación RABITQ que ofrece DiskANN.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parámetros de creación del índice<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Estos parámetros influyen en cómo se construye el índice de AISAQ. Ajustarlos puede afectar al tamaño del índice, al tiempo de construcción y a la calidad de la búsqueda.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>Controla el número máximo de conexiones (aristas) que puede tener cada punto de datos en el grafo de Vamana.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, 512]</p><p><strong>Valor por defecto</strong>: <code translate="no">56</code></p></td>
     <td><p>Los valores más altos crean grafos más densos, lo que puede aumentar la recuperación (encontrar resultados más relevantes), pero también aumenta el uso de memoria y el tiempo de compilación. En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [10, 100].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>Durante la construcción del índice, este parámetro define el tamaño del conjunto de candidatos que se utiliza al buscar los vecinos más cercanos para cada nodo. Por cada nodo que se añade al grafo, el algoritmo mantiene una lista con los search_list_size mejores candidatos encontrados hasta el momento. La búsqueda de vecinos se detiene cuando ya no es posible mejorar esta lista. A partir de este conjunto final de candidatos, se seleccionan los nodos con el mayor max_degree para formar los enlaces finales.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, 512]</p><p><strong>Valor por defecto</strong>: <code translate="no">100</code></p></td>
     <td><p>Un search_list_size mayor aumenta la probabilidad de encontrar los verdaderos vecinos más cercanos para cada nodo, lo que puede dar lugar a un grafo de mayor calidad y a un mejor rendimiento de la búsqueda (recuerdo). Sin embargo, esto conlleva un tiempo de creación del índice significativamente más largo. Siempre debe establecerse en un valor mayor o igual que max_degree.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>Número de vectores PQ almacenados en línea por nodo de índice (se leen al acceder al nodo, para reducir las operaciones de E/S)</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [0, <em>max_degree</em>]</p><p><strong>Valor por defecto</strong>: <code translate="no">-1</code></p></td>
     <td><p>Los valores más altos de ` <code translate="no">inline_pq</code> ` mejoran el rendimiento, pero aumentan el espacio en disco.</p><p>Establece <code translate="no">inline_pq</code>= 0 para AISAQ en modo de escala.</p><p>Establezca ` <code translate="no">inline_pq</code>` = -1 para rellenar automáticamente cualquier espacio no utilizado en el índice con vectores PQ, con el fin de optimizar aún más AISAQ en modo escala.</p><p>Establezca ` <code translate="no">inline_pq</code>` = `<em>max_degree</em> ` para AISAQ en modo de rendimiento.</p><p><code translate="no">inline_pq</code> Los ajustes entre 0 y <em>max_degree</em> permiten un equilibrio ajustable entre el rendimiento y el consumo de espacio en disco.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>Reorganiza la estructura de datos de los vectores PQ para mejorar la localidad de los datos y reducir los accesos al disco durante la búsqueda (se ignora en el modo de rendimiento).</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Rango</strong>: [true, false]</p><p><strong>Valor por defecto</strong>: <code translate="no">true</code></p></td>
     <td><p>Cuando es «true», reduce las operaciones de E/S durante la búsqueda con solo un ligero aumento del consumo de memoria y del tiempo de creación del índice.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>Número de puntos de entrada candidatos para optimizar la selección del punto de entrada de la búsqueda.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [0, 1000]</p><p><strong>Valor por defecto</strong>: <code translate="no">100</code></p></td>
     <td><p>Los valores altos pueden reducir el tiempo de búsqueda al iniciar la búsqueda desde un punto de entrada más cercano.</p><p>Establece valores más altos para segmentos grandes (por ejemplo, para vectores de 10 millones o más, utiliza el valor 1000).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>Controla el tamaño de los códigos PQ (representaciones comprimidas de los puntos de datos) en comparación con el tamaño de los datos sin comprimir.</p></td>
     <td><p><strong>Tipo</strong>: Flotante</p><p><strong>Rango</strong>: (0,0; 0,25]</p><p><strong>Valor por defecto</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Una relación más alta da lugar a resultados de búsqueda más precisos, ya que almacena de forma efectiva más información sobre los vectores originales, pero aumenta la complejidad computacional durante la búsqueda.</p><p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: (0,0417; 0,25].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>Controla el tamaño de los códigos PQ de los vectores de alta precisión almacenados en el índice (utilizados para la reclasificación), en comparación con el tamaño de los datos sin comprimir.</p></td>
     <td><p><strong>Tipo</strong>: Float</p><p><strong>Intervalo</strong>: [0, 0,25]</p><p><strong>Valor por defecto</strong>: <code translate="no">0.25</code></p></td>
     <td><p>Con el valor por defecto de 0,25, los vectores se cuantificarán al 25 % de su tamaño original (compresión de 4×), lo que reduce el espacio ocupado en disco con un impacto relativamente mínimo en la precisión.</p><p>Establece el valor en 0 para almacenar vectores con precisión completa en el índice de disco para la reclasificación. Un valor mayor ofrece una tasa de recuperación más alta, pero aumenta el uso del disco.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>Tamaño de la caché de vectores PQ en DRAM (bytes). La caché de vectores PQ se carga durante la carga del índice y se utiliza durante la búsqueda para reducir las operaciones de E/S (se ignora en el modo de rendimiento).</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [0, 1073741824]</p><p><strong>Valor por defecto</strong>: <code translate="no">0</code></p></td>
     <td><p>Una caché más grande mejora el rendimiento de las consultas, pero aumenta el uso de la DRAM.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>El motor de E/S utilizado para leer los vectores PQ del disco. La configuración se aplica al cargar el índice.</p></td>
     <td><p><strong>Tipo</strong>: Cadena</p><p><strong>Opciones</strong>: <code translate="no">aio</code>, <code translate="no">uring</code></p><p><strong>Valor por defecto</strong>: <code translate="no">aio</code></p></td>
     <td><p>Mantén el valor por defecto (<code translate="no">aio</code>). Actualmente solo está activo el motor predeterminado « <code translate="no">aio</code> »; « <code translate="no">uring</code> » se reserva para uso futuro.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>Controla la cantidad de DRAM que se utilizará para almacenar en caché los nodos del índice a los que se accede con frecuencia</p><p>Esta caché se carga durante la carga del índice y se utiliza durante la búsqueda para reducir las operaciones de E/S.</p></td>
     <td><p><strong>Tipo</strong>: Float</p><p><strong>Rango</strong>: [0,0; 0,3)</p><p><strong>Valor por defecto</strong>: <code translate="no">0</code></p></td>
     <td><p>Un valor más alto asigna más memoria para el almacenamiento en caché, lo que reduce las operaciones de E/S de disco, pero consume más memoria del sistema. Un valor más bajo utiliza menos memoria para el almacenamiento en caché, lo que podría aumentar la necesidad de acceder al disco.</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">Parámetros de búsqueda en el índice<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Estos parámetros influyen en la forma en que AISAQ realiza las búsquedas. Ajustarlos puede afectar a la velocidad de búsqueda, la latencia y el uso de recursos.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Durante una operación de búsqueda, este parámetro determina el tamaño del conjunto de candidatos que el algoritmo mantiene mientras recorre el grafo. Un valor mayor aumenta las posibilidades de encontrar los verdaderos vecinos más cercanos (mayor recuperación), pero también aumenta la latencia de la búsqueda.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [topk, int32_max]</p><p><strong>Valor por defecto</strong>: <code translate="no">16</code></p></td>
     <td><p>Para lograr un buen equilibrio entre rendimiento y precisión, se recomienda establecer este valor igual o ligeramente superior al número de resultados que se desean recuperar (top_k).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>Controla el grado de paralelismo durante la búsqueda determinando el número máximo de solicitudes de E/S de disco en paralelo para leer los nodos del índice.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, 16]</p><p><strong>Valor por defecto</strong>: <code translate="no">2</code></p></td>
     <td><p>Los valores más altos aumentan el paralelismo, lo que puede acelerar la búsqueda en sistemas con CPU y SSD potentes. Sin embargo, establecer un valor demasiado alto podría provocar una contienda excesiva por los recursos.</p><p>En la mayoría de los casos, recomendamos establecer un valor de 2.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>Controla el grado de paralelismo durante la búsqueda determinando el número máximo de solicitudes de E/S de disco en paralelo para leer grupos de vectores PQ adyacentes (se ignora en el modo de rendimiento).</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, 4]; debe ser &lt;= <em>beamwidth</em></p><p><strong>Valor por defecto</strong>: <code translate="no">1</code></p></td>
     <td><p>Los valores más altos aumentan el paralelismo, lo que puede acelerar la búsqueda en sistemas con CPU y SSD potentes. Sin embargo, establecer un valor demasiado alto podría provocar una contienda excesiva por los recursos, ya que cada grupo de vectores PQ adyacentes puede contener hasta max_degree vectores.</p><p>En la mayoría de los casos, recomendamos establecer un valor de 1.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>Tamaño de la caché de lectura de PQ en DRAM por hilo de búsqueda (bytes). Almacena en caché las páginas de datos a las que se accede con frecuencia y que contienen vectores PQ (se ignora en el modo de rendimiento y solo es aplicable cuando rearrange es true).</p><p>La memoria de caché de lectura de PQ se reutiliza en todos los segmentos de AISAQ.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [0, 33554432]</p><p><strong>Valor por defecto</strong>: <code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>Una caché más grande mejora el rendimiento de las consultas, pero aumenta el uso de la DRAM.</p><p>Los valores recomendados oscilan entre 2 MiB para segmentos pequeños (1 M de vectores), 5 MiB para segmentos medianos (50 M de vectores) y 10 MiB para segmentos grandes (250 M de vectores).</p></td>
   </tr>
</table>
