---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  El índice IVF_PQ es un algoritmo de indexación basado en la cuantificación
  para la búsqueda aproximada del vecino más cercano en espacios de alta
  dimensión. Aunque no es tan rápido como algunos métodos basados en grafos,
  IVF_PQ suele requerir una cantidad de memoria significativamente menor, lo que
  lo convierte en una opción práctica para conjuntos de datos de gran tamaño.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>El índice <strong>IVF_PQ</strong> es un algoritmo de indexación <strong>basado en la cuantificación</strong> para la búsqueda aproximada del vecino más cercano en espacios de alta dimensión. Aunque no es tan rápido como algunos métodos basados en grafos, <strong>IVF_PQ</strong> suele requerir una cantidad de memoria significativamente menor, lo que lo convierte en una opción práctica para conjuntos de datos de gran tamaño.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> son las siglas de <strong>«Inverted File with Product Quantization»</strong>(archivo invertido con <strong>cuantificación</strong> por <strong>producto</strong>), un enfoque híbrido que combina la indexación y la compresión para una búsqueda y recuperación eficientes de vectores. Se basa en dos componentes principales: <strong>el archivo invertido (IVF)</strong> y <strong>la cuantificación por producto (PQ)</strong>.</p>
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
<li><p><strong>Agrupación en clústeres:</strong> Tu conjunto de datos de vectores se divide en un número determinado de clústeres, utilizando un algoritmo de agrupamiento como el de k-medias. Cada clúster tiene un centroide (un vector representativo del clúster).</p></li>
<li><p><strong>Asignación:</strong> cada vector se asigna al clúster cuyo centroide sea el más cercano a él.</p></li>
<li><p><strong>Índice invertido:</strong> Se crea un índice que asocia cada centroide de clúster a la lista de vectores asignados a ese clúster.</p></li>
<li><p><strong>Búsqueda:</strong> cuando se buscan los vecinos más cercanos, el algoritmo de búsqueda compara el vector de consulta con los centroides de los clústeres y selecciona el clúster o clústeres más prometedores. A continuación, la búsqueda se limita a los vectores dentro de esos clústeres seleccionados.</p></li>
</ol>
<p>Para obtener más información sobre sus detalles técnicos, consulta <a href="/docs/es/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>La cuantificación de productos (PQ)</strong> es un método de compresión para vectores de alta dimensión que reduce significativamente los requisitos de almacenamiento al tiempo que permite operaciones rápidas de búsqueda de similitud.</p>
<p>El proceso de PQ consta de las siguientes etapas clave:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Descomposición dimensional</strong>: El algoritmo comienza descomponiendo cada vector de alta dimensión en m subvectores de igual tamaño ( <code translate="no">m</code> ). Esta descomposición transforma el espacio original de D dimensiones en <code translate="no">m</code> subespacios disjuntos, donde cada subespacio contiene <em>D/m</em> dimensiones. El parámetro <code translate="no">m</code> controla la granularidad de la descomposición e influye directamente en la relación de compresión.</p></li>
<li><p><strong>Generación del libro de códigos del subespacio</strong>: Dentro de cada subespacio, el algoritmo aplica <a href="https://en.wikipedia.org/wiki/K-means_clustering">la agrupación k-means</a> para aprender un conjunto de vectores representativos (centroides). Estos centroides forman colectivamente un libro de códigos para ese subespacio. El número de centroides en cada libro de códigos viene determinado por el parámetro <code translate="no">nbits</code>, donde cada libro de códigos contiene<sup>2nbits</sup> de centroides. Por ejemplo, si <code translate="no">nbits = 8</code>, cada libro de códigos contendrá 256 centroides. A cada centroide se le asigna un índice único de <code translate="no">nbits</code> bits.</p></li>
<li><p><strong>Cuantificación</strong><strong>vectorial</strong>: Para cada subvector del vector original, PQ identifica su centroide más cercano dentro del subespacio correspondiente utilizando un tipo de métrica específico. Este proceso asigna de forma efectiva cada subvector a su vector representativo más cercano en el libro de códigos. En lugar de almacenar las coordenadas completas del subvector, solo se conserva el índice del centroide emparejado.</p></li>
<li><p><strong>Representación comprimida</strong>: La representación comprimida final consta de <code translate="no">m</code> índices, uno de cada subespacio, denominados colectivamente <strong>«códigos PQ</strong>». Esta codificación reduce los requisitos de almacenamiento de <em>D × 32</em> bits (suponiendo números de coma flotante de 32 bits) a <em>m</em> × <em>n</em> bits, lo que permite lograr una compresión sustancial al tiempo que se conserva la capacidad de aproximar las distancias entre vectores.</p></li>
</ol>
<p>Para obtener más detalles sobre el ajuste y la optimización de los parámetros, consulte <a href="/docs/es/ivf-pq.md#Index-params">«Parámetros</a> de <a href="/docs/es/ivf-pq.md#Index-params">índice</a>».</p>
<div class="alert note">
<p>Consideremos un vector con <em>D = 128</em> dimensiones que utiliza números de coma flotante de 32 bits. Con los parámetros PQ <em>m = 64</em> (subvectores) y <em>nbits = 8</em> (por lo que <em>k =</em><sup>2⁸</sup> <em>= 256</em> centroides por subespacio), podemos comparar los requisitos de almacenamiento:</p>
<ul>
<li><p>Vector original: 128 dimensiones × 32 bits = 4.096 bits</p></li>
<li><p>Vector comprimido con PQ: 64 subvectores × 8 bits = 512 bits</p></li>
</ul>
<p>Esto supone una reducción de 8 veces en los requisitos de almacenamiento.</p>
</div>
<p><strong>Cálculo de la distancia con PQ</strong></p>
<p>Al realizar una búsqueda de similitud con un vector de consulta, PQ permite un cálculo eficiente de la distancia mediante los siguientes pasos:</p>
<ol>
<li><p><strong>Preprocesamiento de la consulta</strong></p>
<ul>
<li><p>El vector de consulta se descompone en un <code translate="no">m</code> es subvectores, que se corresponden con la estructura de descomposición PQ original.</p></li>
<li><p>Para cada subvector de consulta y su libro de códigos correspondiente (que contiene<sup>2nbits</sup> de centroides), se calculan y almacenan las distancias a todos los centroides.</p></li>
<li><p>Esto genera un <code translate="no">m</code> es tablas de consulta, en las que cada tabla contiene<sup>2nbits</sup> de distancias.</p></li>
</ul></li>
<li><p><strong>Aproximación de la distancia</strong></p>
<p>Para cualquier vector de la base de datos representado por códigos PQ, su distancia aproximada al vector de consulta se calcula de la siguiente manera:</p>
<ul>
<li><p>Para cada uno de los subvectores « <code translate="no">m</code> », se recupera la distancia precalculada de la tabla de consulta correspondiente utilizando el índice del centroide almacenado.</p></li>
<li><p>Se suman estas distancias « <code translate="no">m</code> » para obtener la distancia aproximada basada en un tipo de métrica específico (por ejemplo, la distancia euclidiana).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>El índice <strong>IVF_PQ</strong> combina las ventajas de <strong>IVF</strong> y <strong>PQ</strong> para acelerar las búsquedas. El proceso se desarrolla en dos pasos:</p>
<ol>
<li><p><strong>Filtrado grueso con IVF</strong>: IVF divide el espacio vectorial en clústeres, reduciendo así el ámbito de búsqueda. En lugar de evaluar todo el conjunto de datos, el algoritmo se centra únicamente en los clústeres más cercanos al vector de consulta.</p></li>
<li><p><strong>Comparación detallada con PQ</strong>: dentro de los clústeres seleccionados, PQ utiliza representaciones vectoriales comprimidas y cuantificadas para calcular rápidamente distancias aproximadas.</p></li>
</ol>
<p>El rendimiento del índice <strong>IVF_PQ</strong> se ve significativamente afectado por los parámetros que controlan tanto el algoritmo IVF como el PQ. Ajustar estos parámetros es fundamental para lograr los resultados óptimos para un conjunto de datos y una aplicación determinados. Se puede encontrar información más detallada sobre estos parámetros y cómo ajustarlos en <a href="/docs/es/ivf-pq.md#Index-params">«Parámetros del índice</a>».</p>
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
    </button></h2><p>Para crear un índice « <code translate="no">IVF_PQ</code> » en un campo vectorial en Milvus, utiliza el método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » y los parámetros adicionales para el índice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>En esta configuración:</p>
<ul>
<li><p><code translate="no">index_type</code>: El tipo de índice que se va a crear. En este ejemplo, establece el valor en « <code translate="no">IVF_PQ</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: El método utilizado para calcular la distancia entre vectores. Los valores admitidos incluyen <code translate="no">COSINE</code>, <code translate="no">L2</code> y <code translate="no">IP</code>. Para obtener más detalles, consulte <a href="/docs/es/metric.md">Tipos</a> de <a href="/docs/es/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opciones de configuración adicionales para la creación del índice.</p>
<ul>
<li><code translate="no">m</code>: Número de subvectores en los que se dividirá el vector.</li>
</ul>
<p>Para obtener más información sobre los parámetros de creación disponibles para el índice « <code translate="no">IVF_PQ</code> », consulta <a href="/docs/es/ivf-pq.md#Index-building-params">«Parámetros de creación</a> de <a href="/docs/es/ivf-pq.md#Index-building-params">índices</a>».</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>En esta configuración:</p>
<ul>
<li><p><code translate="no">params</code>: Opciones de configuración adicionales para la búsqueda en el índice.</p>
<ul>
<li><code translate="no">nprobe</code>: Número de clústeres en los que realizar la búsqueda.</li>
</ul>
<p>Para obtener más información sobre los parámetros de búsqueda disponibles para el índice « <code translate="no">IVF_PQ</code> », consulta <a href="/docs/es/ivf-pq.md#Index-specific-search-params">«Parámetros de búsqueda específicos del índice</a>».</p></li>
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
    </button></h2><p>Esta sección ofrece una descripción general de los parámetros utilizados para crear un índice y realizar búsquedas en él.</p>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">params</code> al <a href="/docs/es/ivf-pq.md#Build-index">crear un índice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Entero. <strong>Rango</strong>: [1, 65536]</p><p><strong>Valor por defecto</strong>: <code translate="no">128</code></p></td>
     <td><p>Los valores más altos de « <code translate="no">nlist</code> » mejoran la recuperación al crear clústeres más refinados, pero aumentan el tiempo de creación del índice. Optimiza en función del tamaño del conjunto de datos y de los recursos disponibles. En la mayoría de los casos, te recomendamos que establezcas un valor dentro de este rango: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>El número de subvectores (utilizados para la cuantificación) en los que se divide cada vector de alta dimensión durante el proceso de cuantificación.</p></td>
     <td><p><strong>Tipo</strong>: Entero. <strong>Rango</strong>: [1, 65536]</p><p><strong>Valor por defecto</strong>: Ninguno</p></td>
     <td><p>Un valor más alto de « <code translate="no">m</code> » puede mejorar la precisión, pero también aumenta la complejidad computacional y el uso de memoria. « <code translate="no">m</code> » debe ser un divisor de la dimensión del vector (<em>D</em>) para garantizar una descomposición adecuada. Un valor comúnmente recomendado es <em>m = D/2</em>.</p><p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>El número de bits utilizados para representar el índice del centroide de cada subvector en su forma comprimida. Determina directamente el tamaño de cada libro de códigos. Cada libro de códigos contendrá<sup>2n bits de</sup> índices de centroides. Por ejemplo, si <code translate="no">nbits</code> se establece en 8, cada subvector estará representado por un índice de centroide de 8 bits. Esto permite<sup>2⁸</sup> (256) posibles centroides en el libro de códigos para ese subvector.</p></td>
     <td><p><strong>Tipo</strong>: Entero. <strong>Rango</strong>: [1, 24]</p><p><strong>Valor por defecto</strong>: <code translate="no">8</code></p></td>
     <td><p>Un valor más alto de « <code translate="no">nbits</code> » permite crear libros de códigos más grandes, lo que puede dar lugar a representaciones más precisas de los vectores originales. Sin embargo, también implica utilizar más bits para almacenar cada índice, lo que reduce la compresión. En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Un indicador booleano que controla si se aplica un paso de refinamiento durante la búsqueda. El refinamiento consiste en volver a clasificar los resultados iniciales calculando las distancias exactas entre el vector de consulta y los candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Booleano. <strong>Rango</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Valor por defecto</strong>: <code translate="no">false</code></p></td>
     <td><p>Establezca el valor en <code translate="no">true</code> si es esencial una alta precisión y puede tolerar tiempos de búsqueda ligeramente más lentos. Utilice <code translate="no">false</code> si la velocidad es una prioridad y es aceptable un ligero compromiso en cuanto a la precisión.</p><p>Cuando <code translate="no">refine</code> se establece en <code translate="no">true</code>, también debe establecerse <code translate="no">refine_type</code>; de lo contrario, no se realiza ningún refinamiento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina la precisión de los datos utilizados durante el proceso de refinamiento. Esta precisión debe ser mayor que la de los vectores comprimidos (tal y como se establece mediante los parámetros <code translate="no">m</code> y <code translate="no">nbits</code> ). Es obligatorio cuando <code translate="no">refine</code> se establece en <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Cadena de caracteres. <strong>Rango</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Valor por defecto</strong>: Ninguno</p></td>
     <td><p>Utiliza <code translate="no">FP32</code> o <code translate="no">FLAT</code> para obtener la máxima precisión a costa de un mayor consumo de memoria, o <code translate="no">SQ6</code>/<code translate="no">SQ8</code> para una mejor compresión. <code translate="no">BF16</code> y <code translate="no">FP16</code> ofrecen una alternativa equilibrada.</p></td>
   </tr>
</table>
<p>Por defecto, IVF_PQ entrena el agrupamiento k-means que crea las particiones <code translate="no">nlist</code> utilizando <strong>SuperKMeans</strong>, una implementación optimizada de k-means (<code translate="no">use_super_kmeans</code>, cuyo valor por defecto es <code translate="no">true</code>). Cuando la dimensión del vector es inferior a 32, la creación del índice recurre automáticamente al agrupamiento k-means estándar. Para desactivar SuperKMeans, configura <code translate="no">use_super_kmeans</code> en <code translate="no">false</code> en el archivo de configuración de creación de índices <code translate="no">params</code>.</p>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">search_params.params</code> al <a href="/docs/es/ivf-pq.md#Search-on-index">realizar búsquedas en el índice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Entero <strong>Rango</strong>: [1, <em>nlist</em>]</p><p><strong>Valor por defecto</strong>: <code translate="no">8</code></p></td>
     <td><p>Los valores más altos permiten buscar en más clústeres, lo que mejora la recuperación al ampliar el alcance de la búsqueda, pero a costa de una mayor latencia de la consulta. Establece <code translate="no">nprobe</code> de forma proporcional a <code translate="no">nlist</code> para equilibrar velocidad y precisión.</p><p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>El factor de ampliación que controla cuántos candidatos adicionales se examinan durante la fase de refinamiento (reclasificación), en relación con los K primeros resultados solicitados. Solo se aplica cuando el índice se crea con <code translate="no">refine</code> establecido en <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Flotante <strong>Rango</strong>: [1, <em>float_max</em>)</p><p><strong>Valor por defecto</strong>: <code translate="no">1</code></p></td>
     <td><p>Unos valores más altos de « <code translate="no">refine_k</code> » pueden mejorar la recuperación y la precisión, pero también aumentarán el tiempo de búsqueda y el consumo de recursos. Un valor de 1 significa que el proceso de refinamiento solo tiene en cuenta los primeros K resultados iniciales.</p></td>
   </tr>
</table>
