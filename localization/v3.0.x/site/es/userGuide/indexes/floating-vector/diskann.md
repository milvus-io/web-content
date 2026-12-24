---
id: diskann.md
title: DISKANN
summary: >-
  En escenarios a gran escala, en los que los conjuntos de datos pueden incluir
  miles de millones o incluso billones de vectores, los métodos estándar de
  indexación en memoria (por ejemplo, HNSW, IVF_FLAT) a menudo no logran seguir
  el ritmo debido a las limitaciones de memoria. DISKANN ofrece un enfoque
  basado en disco que resuelve estos retos manteniendo una alta precisión y
  velocidad de búsqueda cuando el tamaño del conjunto de datos supera la memoria
  RAM disponible.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>En escenarios a gran escala, en los que los conjuntos de datos pueden incluir miles de millones o incluso billones de vectores, los métodos estándar de indexación en memoria (por ejemplo, <a href="/docs/es/hnsw.md">HNSW</a>, <a href="/docs/es/ivf-flat.md">IVF_FLAT</a>) a menudo no dan abasto debido a las limitaciones de memoria. <strong>DISKANN</strong> ofrece un enfoque basado en disco que aborda estos retos manteniendo una alta precisión y velocidad de búsqueda cuando el tamaño del conjunto de datos supera la RAM disponible.</p>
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
    </button></h2><p><strong>DISKANN</strong> combina dos técnicas clave para una búsqueda vectorial eficiente:</p>
<ul>
<li><p><strong>Vamana Graph</strong>: un índice <strong>basado en disco</strong> y <strong>en grafos</strong> que conecta puntos de datos (o vectores) para facilitar una navegación eficiente durante la búsqueda.</p></li>
<li><p><strong>Cuantificación de productos (PQ)</strong>: un método de compresión <strong>en memoria</strong> que reduce el tamaño de los vectores, lo que permite cálculos rápidos y aproximados de la distancia entre vectores. Desde Milvus v3.0.6, también puedes elegir RaBitQ para estos códigos de navegación en memoria; consulta <a href="/docs/es/diskann.md#RaBitQ-navigation-codes">los códigos de navegación de RaBitQ</a>.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Construcción del índice<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Grafo Vamana</h4><p>El grafo Vamana es fundamental para la estrategia basada en disco de DISKANN. Puede gestionar conjuntos de datos muy grandes, ya que no es necesario que resida íntegramente en memoria durante o después de su construcción.</p>
<p>La siguiente figura muestra cómo se construye un grafo de Vamana.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Conexiones aleatorias iniciales:</strong> cada punto de datos (vector) se representa como un nodo en el grafo. Estos nodos se conectan inicialmente de forma aleatoria, formando una red densa. Por lo general, un nodo parte con unas 500 aristas (o conexiones) para lograr una amplia conectividad.</p></li>
<li><p><strong>Refinamiento para mejorar la eficiencia:</strong> El grafo aleatorio inicial se somete a un proceso de optimización para que resulte más eficiente a la hora de realizar búsquedas. Esto implica dos pasos clave:</p>
<ul>
<li><p><strong>Poda de aristas redundantes:</strong> el algoritmo descarta las conexiones innecesarias basándose en las distancias entre los nodos. Este paso da prioridad a las aristas de mayor calidad.</p>
<p>El parámetro « <code translate="no">max_degree</code> » limita el número máximo de aristas por nodo. Un valor más alto de « <code translate="no">max_degree</code> » da lugar a un grafo más denso, lo que puede permitir encontrar vecinos más relevantes (mayor recuperación), pero también aumenta el uso de memoria y el tiempo de búsqueda.</p></li>
<li><p><strong>Añadir atajos estratégicos:</strong> Vamana introduce aristas de largo alcance, que conectan puntos de datos muy alejados entre sí en el espacio vectorial. Estos atajos permiten que las búsquedas salten rápidamente por el grafo, evitando nodos intermedios y acelerando significativamente la navegación.</p>
<p>El parámetro « <code translate="no">search_list_size</code> » determina la amplitud del proceso de refinamiento del grafo. Un valor más alto de « <code translate="no">search_list_size</code> » amplía la búsqueda de vecinos durante la construcción y puede mejorar la precisión final, pero aumenta el tiempo de creación del índice.</p></li>
</ul></li>
</ol>
<p>Para obtener más información sobre el ajuste de parámetros, consulta <a href="/docs/es/diskann.md#DISKANN-params">los parámetros</a> de <a href="/docs/es/diskann.md#DISKANN-params">DISKANN</a>.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN utiliza <strong>PQ</strong> para comprimir vectores de alta dimensión en representaciones más pequeñas (<strong>códigos PQ</strong>), que se almacenan en memoria para realizar cálculos rápidos de distancias aproximadas.</p>
<p>El parámetro « <code translate="no">pq_code_budget_gb_ratio</code> » gestiona el espacio de memoria dedicado al almacenamiento de estos códigos PQ. Representa una relación entre el tamaño total de los vectores (en gigabytes) y el espacio asignado para almacenar los códigos PQ. Se puede calcular el presupuesto real para los códigos PQ (en gigabytes) con esta fórmula:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>donde:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> es el tamaño total de los vectores (en gigabytes).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> es una relación definida por el usuario, que representa la fracción del tamaño total de los datos reservada para los códigos PQ. Este parámetro permite encontrar un equilibrio entre la precisión de la búsqueda y los recursos de memoria. Para obtener más información sobre el ajuste de parámetros, consulta <a href="/docs/es/diskann.md#Configure-DISKANN">las configuraciones de DISKANN</a>.</p></li>
</ul>
<p>Para obtener detalles técnicos sobre el método PQ subyacente, consulte <a href="/docs/es/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">Códigos de navegación RaBitQ</h4><p>Desde Milvus v3.0.6, DISKANN puede utilizar RaBitQ en lugar de PQ para los códigos en memoria que evalúan la navegación por grafos. Establece <code translate="no">quant_type</code> en <code translate="no">&quot;RABITQ&quot;</code> en los parámetros de creación del índice; si omites este parámetro, DISKANN crea códigos de navegación PQ.</p>
<p>La codificación de navegación se configura por separado de los vectores comprimidos almacenados en el SSD:</p>
<ul>
<li><code translate="no">quant_type</code> y <code translate="no">rbq_bits</code> solo controla los códigos en memoria utilizados para estimar las distancias entre la consulta y los vecinos mientras se recorre el grafo de Vamana. <code translate="no">rbq_bits</code> establece el número de bits por dimensión para estos códigos RaBitQ (de 1 a 9; <code translate="no">1</code> por defecto si se omite).</li>
<li>Los vectores almacenados en el SSD no se ven afectados: pueden permanecer sin comprimir para obtener la máxima precisión en la puntuación final, o comprimirse con PQ para ahorrar espacio en disco. Durante una búsqueda, DISKANN utiliza los códigos de navegación RaBitQ para clasificar los candidatos y vuelve a calcular las distancias de los resultados finales a partir de los vectores leídos del SSD, por lo que la codificación de navegación no afecta a la precisión de la puntuación final.</li>
</ul>
<p>Por ejemplo, para crear un índice DISKANN con códigos de navegación RaBitQ de 4 bits:</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>Los códigos de navegación RaBitQ requieren vectores FP32 (<code translate="no">FLOAT_VECTOR</code> campos). Los únicos códecs de navegación admitidos son <code translate="no">PQ</code> y <code translate="no">RABITQ</code> (distingue entre mayúsculas y minúsculas).</p>
</div>
<h3 id="Search-process" class="common-anchor-header">Proceso de búsqueda<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Una vez creado el índice (el grafo de Vamana en el disco y los códigos PQ en memoria), DISKANN realiza búsquedas ANN de la siguiente manera:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Consulta y punto de entrada:</strong> Se proporciona un vector de consulta para localizar a sus vecinos más cercanos. DISKANN parte de un punto de entrada seleccionado en el grafo de Vamana, a menudo un nodo cercano al centroide global del conjunto de datos. El centroide global representa la media de todos los vectores, lo que ayuda a minimizar la distancia de recorrido a través del grafo para encontrar los vecinos deseados.</p></li>
<li><p><strong>Exploración del vecindario:</strong> El algoritmo recopila posibles vecinos candidatos (círculos en rojo en la figura) a partir de las aristas del nodo actual, aprovechando los códigos PQ en memoria para aproximar las distancias entre estos candidatos y el vector de consulta. Estos posibles vecinos candidatos son los nodos conectados directamente al punto de entrada seleccionado a través de aristas en el grafo de Vamana.</p></li>
<li><p><strong>Selección de nodos para el cálculo preciso de la distancia:</strong> A partir de los resultados aproximados, se selecciona un subconjunto de los vecinos más prometedores (círculos en verde en la figura) para realizar evaluaciones precisas de la distancia utilizando sus vectores originales sin comprimir. Esto requiere leer datos del disco, lo que puede llevar mucho tiempo. DISKANN utiliza dos parámetros para controlar este delicado equilibrio entre precisión y velocidad:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Una relación que controla la amplitud de la búsqueda, determinando cuántos vecinos candidatos se seleccionan en paralelo para explorar a sus vecinos. Un valor mayor de « <code translate="no">beam_width_ratio</code> » da lugar a una exploración más amplia, lo que puede conducir a una mayor precisión, pero también aumenta el coste computacional y las E/S de disco. La amplitud del haz, o el número de nodos seleccionados, se determina mediante la fórmula: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: La proporción de memoria asignada para almacenar en caché los datos del disco a los que se accede con frecuencia. Este almacenamiento en caché ayuda a minimizar las operaciones de E/S de disco, lo que agiliza las búsquedas repetidas, ya que los datos ya se encuentran en memoria.</p></li>
</ul>
<p>Para obtener más información sobre el ajuste de parámetros, consulta <a href="/docs/es/diskann.md#Configure-DISKANN">las configuraciones</a> de <a href="/docs/es/diskann.md#Configure-DISKANN">DISKANN</a>.</p></li>
<li><p><strong>Exploración iterativa:</strong> La búsqueda refina de forma iterativa el conjunto de candidatos, realizando repetidamente evaluaciones aproximadas (utilizando PQ) seguidas de comprobaciones precisas (utilizando vectores originales del disco) hasta que se encuentra un número suficiente de vecinos.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Habilitar DISKANN en Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Por defecto, <strong>DISKANN</strong> está desactivado en Milvus para dar prioridad a la velocidad de los índices en memoria para los conjuntos de datos que caben cómodamente en la RAM. Sin embargo, si trabajas con conjuntos de datos masivos o deseas aprovechar la escalabilidad y la optimización de SSD <strong>de DISKANN</strong>, puedes activarlo fácilmente.</p>
<p>A continuación se explica cómo habilitar DISKANN en Milvus:</p>
<ol>
<li><p><strong>Actualiza el archivo de configuración de Milvus</strong></p>
<ol>
<li><p>Localiza tu archivo de configuración de Milvus<strong>.</strong> (Consulta la documentación de Milvus sobre configuración para obtener más detalles sobre cómo encontrar este archivo).</p></li>
<li><p>Busca el parámetro « <code translate="no">queryNode.enableDisk</code> » y establece su valor en « <code translate="no">true</code> »:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Optimizar el almacenamiento para DISKANN</strong></p></li>
</ol>
<p>Para garantizar el mejor rendimiento con DISKANN, se recomienda almacenar los datos de Milvus en un SSD NVMe rápido. A continuación se explica cómo hacerlo tanto para implementaciones de Milvus independientes como en clúster:</p>
<ul>
<li><p><strong>Milvus independiente</strong></p>
<ul>
<li><p>Monta el directorio de datos de Milvus en un SSD NVMe dentro del contenedor de Milvus. Puedes hacerlo en el archivo ` <code translate="no">docker-compose.yml</code> ` o utilizando otras herramientas de gestión de contenedores.</p></li>
<li><p>Por ejemplo, si su SSD NVMe está montado en <code translate="no">/mnt/nvme</code>, debería actualizar la sección « <code translate="no">volumes</code>» de su archivo « <code translate="no">docker-compose.yml</code> » de la siguiente manera:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Clúster de Milvus</strong></p>
<ul>
<li><p>Monta el directorio de datos de Milvus en un SSD NVMe tanto en los contenedores QueryNode como en los IndexNode. Puedes hacerlo a través de tu configuración de orquestación de contenedores.</p></li>
<li><p>Al montar los datos en un SSD NVMe en ambos tipos de nodos, se garantizan velocidades de lectura y escritura rápidas tanto para las operaciones de búsqueda como para las de indexación.</p></li>
</ul></li>
</ul>
<p>Una vez realizados estos cambios, reinicia tu instancia de Milvus para que la configuración surta efecto. Ahora, Milvus aprovechará las capacidades de DISKANN para gestionar grandes conjuntos de datos, ofreciendo una búsqueda vectorial eficiente y escalable.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Configurar DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>Los parámetros relacionados con DISKANN solo se pueden configurar a través de su archivo de configuración de Milvus (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Para obtener más información sobre la descripción de los parámetros, consulta <a href="/docs/es/diskann.md#DISKANN-params">los parámetros</a> de <a href="/docs/es/diskann.md#DISKANN-params">DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">Parámetros de DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>El ajuste fino de los parámetros de DISKANN te permite adaptar su comportamiento a tu conjunto de datos específico y a tu carga de trabajo de búsqueda, logrando el equilibrio adecuado entre velocidad, precisión y uso de memoria.</p>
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
    </button></h3><p>Estos parámetros influyen en cómo se construye el índice de DISKANN. Ajustarlos puede afectar al tamaño del índice, al tiempo de construcción y a la calidad de la búsqueda.</p>
<div class="alert note">
<p><code translate="no">MaxDegree</code>, <code translate="no">SearchListSize</code>, <code translate="no">PQCodeBudgetGBRatio</code> y <code translate="no">SearchCacheBudgetGBRatio</code> de la lista siguiente solo se pueden configurar a través de su archivo de configuración de Milvus (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>, <code translate="no">disk_pq_dims</code>, y los parámetros de navegación (<code translate="no">quant_type</code> y <code translate="no">rbq_bits</code>) se establecen en los parámetros de creación del índice, tal y como se muestra en <a href="/docs/es/diskann.md#RaBitQ-navigation-codes">los códigos de navegación de RaBitQ</a>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Controla el número máximo de conexiones (aristas) que puede tener cada punto de datos en el gráfico de Vamana.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [1, 512]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">56</code></p></td>
     <td><p>Los valores más altos crean grafos más densos, lo que puede aumentar la recuperación (encontrar resultados más relevantes), pero también incrementa el uso de memoria y el tiempo de construcción. 
 En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Durante la construcción del índice, este parámetro define el tamaño del conjunto de candidatos que se utiliza al buscar los vecinos más cercanos para cada nodo. Por cada nodo que se añade al grafo, el algoritmo mantiene una lista de los mejores candidatos <code translate="no">search_list_size</code> encontrados hasta el momento. La búsqueda de vecinos se detiene cuando esta lista ya no puede mejorarse. De este conjunto final de candidatos, se seleccionan los <code translate="no">max_degree</code> primeros nodos para formar las aristas finales.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">100</code></p></td>
     <td><p>Un valor mayor de <code translate="no">search_list_size</code> aumenta la probabilidad de encontrar los verdaderos vecinos más cercanos para cada nodo, lo que puede dar lugar a un grafo de mayor calidad y a un mejor rendimiento de la búsqueda (recuerdo). Sin embargo, esto conlleva un tiempo de construcción del índice significativamente más largo. Siempre debe establecerse en un valor mayor o igual a <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Controla la cantidad de memoria asignada para almacenar en caché las partes del grafo a las que se accede con frecuencia durante la construcción del índice.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Rango</strong>: [0,0; 0,3)</p>
<p><strong>Valor por defecto</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Un valor más alto asigna más memoria al almacenamiento en caché, lo que reduce significativamente las operaciones de E/S de disco, pero consume más memoria del sistema. Un valor más bajo utiliza menos memoria para el almacenamiento en caché, lo que podría aumentar la necesidad de acceder al disco.
En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [0,0; 0,3).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Omite la segunda ronda de refinamiento de la construcción del gráfico de Vamana para que el índice se cree más rápido, a costa de una ligera disminución de la recuperación (las creaciones son aproximadamente un 30 % más rápidas con una regresión de la recuperación de alrededor del 1 %).</p></td>
     <td><p><strong>Tipo</strong>: Booleano<br><strong>Intervalo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]<br><strong>Valor por defecto</strong>: <code translate="no">false</code></p></td>
     <td><p>Establecer en <code translate="no">true</code> cuando el tiempo de creación del índice sea más importante que el último punto porcentual de recuperación, como en el caso de reconstrucciones completas frecuentes o plazos de creación ajustados. Mantener el valor predeterminado <code translate="no">false</code> para obtener la máxima recuperación.</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Controla el tamaño de los códigos PQ (representaciones comprimidas de los puntos de datos) en comparación con el tamaño de los datos sin comprimir.</p></td>
     <td><p><strong>Tipo</strong>: Flotante
 <strong>Rango</strong>: (0,0; 0,25]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Una relación más alta da lugar a resultados de búsqueda más precisos al asignar una mayor proporción de memoria a los códigos PQ, lo que permite almacenar de forma efectiva más información sobre los vectores originales. Sin embargo, esto requiere más memoria, lo que limita la capacidad para gestionar conjuntos de datos de gran tamaño.
 Una proporción menor reduce el uso de memoria, pero puede sacrificar la precisión, ya que los códigos PQ más pequeños conservan menos información. Este enfoque es adecuado para situaciones en las que las limitaciones de memoria son un problema, lo que podría permitir la indexación de conjuntos de datos más grandes.</p>
<p>En la mayoría de los casos, recomendamos establecer un valor dentro de este intervalo: (0,0625; 0,25]</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>Número de dimensiones PQ utilizadas para comprimir los vectores almacenados en el SSD. La opción « <code translate="no">0</code> » almacena los vectores sin comprimir en el SSD, lo que permite que la reevaluación final alcance una precisión exacta. Un valor positivo almacena los vectores comprimidos con PQ en el SSD para ahorrar espacio en disco a costa de la recuperación. Cuando la compresión está habilitada, establezca este valor por encima del número de bytes que utilizan los códigos PQ en memoria.</p></td>
     <td><p><strong>Tipo</strong>: Entero<br><strong>Valor por defecto</strong>: <code translate="no">0</code> (vectores sin comprimir en el SSD)</p></td>
     <td><p>Mantén el valor predeterminado de <code translate="no">0</code> para obtener la mejor recuperación. Establece un valor positivo solo cuando la capacidad del SSD sea la restricción determinante; los valores más altos conservan mayor precisión, pero consumen más espacio en disco.</p></td>
   </tr>
   <tr>
     <td><p>Navegación (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>El códec utilizado para los códigos en memoria que evalúan la navegación por grafos. <code translate="no">PQ</code> genera códigos de navegación PQ; <code translate="no">RABITQ</code> genera códigos de navegación RaBitQ (disponible desde Milvus v3.0.6, solo campos vectoriales FP32). Esta configuración es independiente de los vectores comprimidos almacenados en el SSD. Se aplica a la creación de índices; configúralo en los parámetros de creación de índices.</p></td>
     <td><p><strong>Tipo</strong>: Cadena<br><strong>Rango</strong>: [<code translate="no">PQ</code>, <code translate="no">RABITQ</code>]<br><strong>Valor por defecto</strong>: <code translate="no">PQ</code> (se aplica cuando se omite)</p></td>
     <td><p>Mantén el valor por defecto <code translate="no">PQ</code> a menos que desees específicamente una puntuación de navegación basada en RaBitQ. Con <code translate="no">RABITQ</code>, el tamaño del código en memoria varía linealmente con <code translate="no">rbq_bits</code>, por lo que el valor por defecto <code translate="no">1</code> mantiene la huella de navegación al mínimo.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>El número de bits por dimensión que se utiliza para codificar los códigos de navegación RaBitQ. Solo se aplica cuando <code translate="no">quant_type</code> es <code translate="no">RABITQ</code>. Los valores más altos mejoran las estimaciones de navegación a costa del almacenamiento en memoria. Se aplica a la creación de índices; configúralo en los parámetros de creación de índices.</p></td>
     <td><p><strong>Tipo</strong>: Entero<br><strong>Rango</strong>: [1, 9]<br><strong>Valor por defecto</strong>: <code translate="no">1</code> (se aplica cuando se omite)</p></td>
     <td><p>Aumenta este valor (por ejemplo, <code translate="no">4</code>) cuando la recuperación sea insuficiente y la latencia de la búsqueda lo permita. La precisión del lado de la consulta se configura por separado en el momento de la búsqueda mediante <code translate="no">rbq_bits_query</code>.</p></td>
   </tr>
</table>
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
    </button></h3><p>Estos parámetros influyen en el modo en que DISKANN realiza las búsquedas. Ajustarlos puede afectar a la velocidad de búsqueda, la latencia y el uso de recursos.</p>
<div class="alert note">
<p>El valor « <code translate="no">BeamWidthRatio</code> » de la lista siguiente solo se puede configurar a través del archivo de configuración de Milvus (<code translate="no">milvus.yaml</code>)</p>
<p>Los « <code translate="no">search_list</code> » de la lista siguiente solo se pueden configurar en los parámetros de búsqueda del SDK.</p>
<p>Los « <code translate="no">rbq_bits_query</code> » de la lista siguiente solo se pueden configurar en los parámetros de búsqueda del SDK, y solo se aplican a los índices creados con <code translate="no">quant_type="RABITQ"</code>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Controla el grado de paralelismo durante la búsqueda determinando el número máximo de solicitudes de E/S de disco en paralelo en relación con el número de núcleos de CPU disponibles.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Rango</strong>: [1, max(128 / número de CPU, 16)]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Los valores más altos aumentan el paralelismo, lo que puede acelerar la búsqueda en sistemas con CPU y SSD potentes. Sin embargo, establecer un valor demasiado alto podría provocar una contienda excesiva por los recursos.
En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [1,0; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Durante una operación de búsqueda, este parámetro determina el tamaño del conjunto de candidatos que el algoritmo mantiene a medida que recorre el grafo. Un valor mayor aumenta las posibilidades de encontrar los verdaderos vecinos más cercanos (mayor recuperación), pero también aumenta la latencia de la búsqueda.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">max(limit, 16)</code>. Un valor explícito debe ser mayor o igual que <code translate="no">limit</code>.</p></td>
     <td><p>Para lograr un buen equilibrio entre rendimiento y precisión, se recomienda establecer este valor igual o ligeramente superior al número de resultados que se desean recuperar (top_k).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>Umbral que determina cuándo una búsqueda filtrada cambia a la estrategia PQ + Refine, en función de la fracción del conjunto de datos que queda tras el filtrado: una vez que la fracción coincidente alcanza este umbral, los candidatos se puntúan con códigos PQ y se refinan con respecto a los vectores leídos del SSD. Los valores negativos permiten elegir el umbral de forma dinámica en función de <code translate="no">limit</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float<br><strong>Rango</strong>: [-1,0; 1,0]<br><strong>Valor por defecto</strong>: <code translate="no">-1.0</code> (umbral dinámico)</p></td>
     <td><p>Mantén el valor por defecto <code translate="no">-1.0</code> a menos que la latencia de la búsqueda filtrada sea insatisfactoria. Ajústalo solo cuando conozcas el perfil de selectividad de tus filtros: un valor más bajo activa antes el modo PQ + Refine, lo que favorece la velocidad; un valor más cercano a <code translate="no">1.0</code> mantiene el recorrido del grafo hasta que los filtros mantengan la mayor parte del conjunto de datos elegible, lo que favorece la precisión.</p></td>
   </tr>
   <tr>
     <td><p>Navegación (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>El número de bits utilizados para cuantificar el vector de consulta para las estimaciones de distancia de navegación de RaBitQ. Solo se aplica a los índices creados con <code translate="no">quant_type="RABITQ"</code>. Si se establece en <code translate="no">0</code>, se utiliza la consulta sin cuantificar (FP32). Esto solo afecta a la puntuación de la navegación; las distancias de los resultados finales se siguen recalculando a partir de los vectores leídos del SSD.</p></td>
     <td><p><strong>Tipo</strong>: Entero
 <strong>Rango</strong>: [0, 8]</p>
<p><strong>Valor por defecto</strong>: <code translate="no">4</code></p></td>
     <td><p>El valor predeterminado <code translate="no">4</code> equilibra la velocidad de navegación y la precisión de la estimación. Redúcelo para acelerar el recorrido del grafo cuando haya margen en la recuperación; configúralo en <code translate="no">0</code> cuando la recuperación sea insuficiente y la latencia lo permita.</p></td>
   </tr>
</table>
