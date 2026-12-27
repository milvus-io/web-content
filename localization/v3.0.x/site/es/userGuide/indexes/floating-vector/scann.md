---
id: scann.md
title: SCANN
summary: >-
  Basado en la biblioteca ScaNN de Google, el índice SCANN de Milvus está
  diseñado para hacer frente a los retos que plantea la búsqueda de similitudes
  vectoriales a gran escala, logrando un equilibrio entre velocidad y precisión,
  incluso en grandes conjuntos de datos que, tradicionalmente, supondrían un
  reto para la mayoría de los algoritmos de búsqueda.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Gracias a la biblioteca <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> de Google, el índice « <code translate="no">SCANN</code> » de Milvus está diseñado para hacer frente a los retos que plantea la búsqueda de similitudes vectoriales a gran escala, logrando un equilibrio entre velocidad y precisión, incluso en grandes conjuntos de datos que, tradicionalmente, supondrían un reto para la mayoría de los algoritmos de búsqueda.</p>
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
    </button></h2><p>ScaNN se ha creado para resolver uno de los mayores retos de la búsqueda vectorial: encontrar de forma eficiente los vectores más relevantes en espacios de alta dimensión, incluso a medida que los conjuntos de datos se hacen más grandes y complejos. Su arquitectura divide el proceso de búsqueda vectorial en distintas etapas:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Partición</strong>: divide el conjunto de datos en clústeres. Este método reduce el espacio de búsqueda al centrarse únicamente en subconjuntos de datos relevantes, en lugar de escanear todo el conjunto de datos, lo que ahorra tiempo y recursos de procesamiento. ScaNN suele utilizar algoritmos de agrupamiento, como <a href="https://zilliz.com/blog/k-means-clustering">k-means</a>, para identificar clústeres, lo que le permite realizar búsquedas de similitud de forma más eficiente.</p></li>
<li><p><strong>Cuantificación</strong>: Tras la partición, ScaNN aplica un proceso de cuantificación conocido como <a href="https://arxiv.org/abs/1908.10396">cuantificación vectorial anisotrópica</a>. La cuantificación tradicional se centra en minimizar la distancia global entre los vectores originales y los comprimidos, lo que no resulta ideal para tareas como <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">la búsqueda del producto interno máximo (MIPS)</a>, en la que la similitud viene determinada por el producto interno de los vectores en lugar de por la distancia directa. La cuantización anisotrópica, por el contrario, da prioridad a la conservación de los componentes paralelos entre vectores, es decir, las partes más importantes para calcular productos internos precisos. Este enfoque permite a ScaNN mantener una alta precisión en MIPS al alinear cuidadosamente los vectores comprimidos con la consulta, lo que permite búsquedas de similitud más rápidas y precisas.</p></li>
<li><p><strong>Reordenación</strong>: La fase de reordenación es el paso final, en el que ScaNN ajusta con precisión los resultados de la búsqueda obtenidos en las etapas de partición y cuantización. Esta reordenación aplica cálculos precisos del producto interno a los vectores candidatos principales, lo que garantiza que los resultados finales sean de gran precisión. La reclasificación es crucial en motores de recomendación de alta velocidad o en aplicaciones de búsqueda de imágenes, donde el filtrado y la agrupación iniciales sirven como una capa de filtrado preliminar, y la etapa final garantiza que solo se devuelvan al usuario los resultados más relevantes.</p></li>
</ol>
<p>El rendimiento de « <code translate="no">SCANN</code> » viene determinado por dos parámetros clave que permiten ajustar el equilibrio entre velocidad y precisión:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Controla si los datos vectoriales originales se almacenan junto con las representaciones cuantificadas. Al activar este parámetro se mejora la precisión durante la reclasificación, pero aumentan los requisitos de almacenamiento.</p></li>
<li><p><code translate="no">reorder_k</code>: Determina cuántos candidatos se refinan durante la fase final de reordenación. Los valores más altos mejoran la precisión, pero aumentan la latencia de la búsqueda.</p></li>
</ul>
<p>Para obtener orientación detallada sobre cómo optimizar estos parámetros para su caso de uso específico, consulte <a href="/docs/es/scann.md#Index-params">«Parámetros</a> del <a href="/docs/es/scann.md#Index-params">índice</a>».</p>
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
    </button></h2><p>Para crear un índice « <code translate="no">SCANN</code> » en un campo vectorial en Milvus, utiliza el método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » y los parámetros adicionales para el índice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>En esta configuración:</p>
<ul>
<li><p><code translate="no">index_type</code>: El tipo de índice que se va a crear. En este ejemplo, establece el valor en « <code translate="no">SCANN</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: El método utilizado para calcular la distancia entre vectores. Los valores admitidos incluyen <code translate="no">COSINE</code>, <code translate="no">L2</code> y <code translate="no">IP</code>. Para obtener más detalles, consulte <a href="/docs/es/metric.md">Tipos</a> de <a href="/docs/es/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opciones de configuración adicionales para la creación del índice.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Indica si se deben almacenar los datos vectoriales originales junto con la representación cuantificada.</li>
</ul>
<p>Para obtener más información sobre los parámetros de creación disponibles para el índice <code translate="no">SCANN</code>, consulta <a href="/docs/es/scann.md#Index-building-params">«Parámetros de creación</a> de <a href="/docs/es/scann.md#Index-building-params">índices</a>».</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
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
<li><code translate="no">reorder_k</code>: Número de candidatos que se van a refinar durante la fase de reordenación.</li>
<li><code translate="no">nprobe</code>: Número de clústeres en los que realizar la búsqueda.</li>
</ul>
<p>Para obtener más información sobre los parámetros de búsqueda disponibles para el índice « <code translate="no">SCANN</code> », consulta <a href="/docs/es/scann.md#Index-specific-search-params">«Parámetros de búsqueda específicos del índice</a>».</p></li>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">params</code> al <a href="/docs/es/scann.md#Build-index">crear un índice</a>.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Número de unidades de clúster</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Un valor más alto <em>de nlist</em> aumenta la eficiencia de la poda y, por lo general, acelera la búsqueda aproximada, pero las particiones pueden quedar demasiado pequeñas, lo que puede reducir la recuperación; un valor más bajo <em>de nlist</em> analiza clústeres más grandes, lo que mejora la recuperación pero ralentiza la búsqueda.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Indica si se debe utilizar SuperKMeans, una implementación optimizada de k-means, para entrenar el cuantificador aproximado basado en IVF que crea las particiones « <code translate="no">nlist</code> » durante la construcción del índice.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Rango</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valor por defecto</strong>: <code translate="no">true</code></p></td>
     <td><p>En la mayoría de los casos, mantén el valor por defecto de « <code translate="no">true</code> ». Cuando la dimensión del vector es inferior a 32, la creación del índice recurre automáticamente a la agrupación k-means estándar, independientemente de esta configuración.</p><p>Establece el valor en « <code translate="no">false</code> » solo si necesitas reproducir el comportamiento de entrenamiento de versiones anteriores de Milvus o si observas problemas de entrenamiento con la configuración predeterminada.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Indica si se deben almacenar los datos vectoriales originales junto con la representación cuantificada. Cuando está activada, esta opción permite realizar cálculos de similitud más precisos durante la fase de reordenación, utilizando los vectores originales en lugar de aproximaciones cuantificadas.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Rango</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valor por defecto</strong>: <code translate="no">true</code></p></td>
     <td><p>Establece en « <code translate="no">true</code> » para obtener <strong>una mayor precisión en la búsqueda</strong> y cuando el espacio de almacenamiento no sea una preocupación principal. Los datos vectoriales originales permiten realizar cálculos de similitud más precisos durante la reordenación.</p><p>Establezca el valor en « <code translate="no">false</code> » para <strong>reducir la sobrecarga de almacenamiento</strong> y el uso de memoria, especialmente en conjuntos de datos de gran tamaño. Sin embargo, esto puede dar lugar a una precisión de búsqueda ligeramente inferior, ya que la fase de reordenación utilizará vectores cuantificados.</p><p><strong>Recomendado</strong>: Utilice « <code translate="no">true</code> » para aplicaciones de producción en las que la precisión sea fundamental.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>La dimensión de cada subespacio en la etapa de cuantificación. El número de subcuantificadores es igual a la dimensión del vector dividida por « <code translate="no">sub_dim</code> ». La dimensión del vector (<em>dim</em>) debe ser un múltiplo de « <code translate="no">sub_dim</code> »; de lo contrario, la creación del índice fallará.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, 65536]</p><p><strong>Valor por defecto</strong>: <code translate="no">2</code></p></td>
     <td><p>En la mayoría de los casos, mantenga el valor por defecto de <code translate="no">2</code>. Un <code translate="no">sub_dim</code> mayor da lugar a un menor número de subcuantizadores, lo que reduce el tamaño del índice y la precisión de la búsqueda; un <code translate="no">sub_dim</code> menor mejora la granularidad de la cuantificación a costa de un índice más grande y una búsqueda más lenta.</p><p>Asegúrate de que la dimensión del vector sea un múltiplo de <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>Por defecto, SCANN entrena el cuantificador grueso basado en IVF que crea las particiones <code translate="no">nlist</code> utilizando <strong>SuperKMeans</strong>, una implementación optimizada de k-means (<code translate="no">use_super_kmeans</code> tiene por defecto el valor <code translate="no">true</code>). Cuando la dimensión del vector es inferior a 32, la creación del índice recurre automáticamente a la agrupación estándar de k-means. Para desactivar SuperKMeans, establece <code translate="no">use_super_kmeans</code> en <code translate="no">false</code> en la configuración de creación de índices <code translate="no">params</code>.</p>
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
    </button></h3><p>La siguiente tabla enumera los parámetros que se pueden configurar en <code translate="no">search_params.params</code> al <a href="/docs/es/scann.md#Search-on-index">realizar búsquedas en el índice</a>.</p>
<table>
   <tr>
     <th><p>Parámetro</p></th>
     <th><p>Descripción</p></th>
     <th><p>Rango de valores</p></th>
     <th><p>Sugerencia de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Controla el número de vectores candidatos que se refinan durante la fase de reordenación. Este parámetro determina cuántos de los mejores candidatos de las etapas iniciales de partición y cuantificación se reevalúan utilizando cálculos de similitud más precisos. Si no se establece, <code translate="no">reorder_k</code> utiliza por defecto <em>el límite</em> (el número de resultados TopK solicitados).</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, <em>int_max</em>]</p><p><strong>Valor por defecto</strong>: <em>límite</em></p></td>
     <td><p>Un valor mayor de « <code translate="no">reorder_k</code> » suele traducirse en <strong>una mayor precisión de la búsqueda</strong>, ya que se tienen en cuenta más candidatos durante la fase final de refinamiento. Sin embargo, esto también <strong>aumenta el tiempo de búsqueda</strong> debido al cálculo adicional.</p><p>Su valor debe ser mayor o igual que <em>«limit»</em>; de lo contrario, la búsqueda devuelve un error.</p><p>Considera aumentar el valor de « <code translate="no">reorder_k</code> » cuando sea fundamental alcanzar un alto «recall» y la velocidad de búsqueda no sea una prioridad. Un buen punto de partida es entre 2 y 5 veces el « <code translate="no">limit</code> » deseado (el número de resultados TopK que se van a devolver).</p><p>Considera la posibilidad de reducir el valor de « <code translate="no">reorder_k</code> » para dar prioridad a búsquedas más rápidas, especialmente en situaciones en las que sea aceptable una ligera reducción de la precisión.</p><p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [<em>límite</em>, <em>límite</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>El número de clústeres en los que buscar candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Entero</p><p><strong>Rango</strong>: [1, <em>nlist</em>]</p><p><strong>Valor por defecto</strong>: <code translate="no">8</code></p></td>
     <td><p>Los valores más altos permiten buscar en más clústeres, lo que mejora la recuperación al ampliar el alcance de la búsqueda, pero a costa de una mayor latencia de la consulta.</p><p>Establece <code translate="no">nprobe</code> de forma proporcional a <code translate="no">nlist</code> para equilibrar velocidad y precisión.</p><p>En la mayoría de los casos, recomendamos establecer un valor dentro de este rango: [1, nlist].</p></td>
   </tr>
</table>
