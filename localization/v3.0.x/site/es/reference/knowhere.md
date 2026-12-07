---
id: knowhere.md
summary: Descubre más sobre Knowhere en Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>En este tema se presenta Knowhere, el motor central de ejecución vectorial de Milvus.</p>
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
    </button></h2><p>Knowhere es el motor central de ejecución vectorial de Milvus, que incorpora varias bibliotecas de búsqueda de similitud vectorial, entre ellas <a href="https://github.com/facebookresearch/faiss">Faiss</a>, <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> y <a href="https://github.com/spotify/annoy">Annoy</a>. Knowhere también está diseñado para admitir la computación heterogénea. Controla en qué hardware (CPU o GPU) se ejecutan las solicitudes de creación de índices y de búsqueda. De ahí proviene el nombre de Knowhere: «saber dónde» ejecutar las operaciones. En futuras versiones se admitirán más tipos de hardware, como DPU y TPU.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere en la arquitectura de Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>La siguiente figura ilustra la posición de Knowhere en la arquitectura de Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>La capa más inferior es el hardware del sistema. Por encima de esta se encuentran las bibliotecas de índices de terceros. En la capa superior, Knowhere interactúa con el nodo de índice y el nodo de consulta a través de CGO, lo que permite a los paquetes de Go llamar a código C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Ventajas de Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>A continuación se enumeran las ventajas de Knowhere frente a Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Compatibilidad con BitsetView</h4><p>Milvus introduce un mecanismo de conjunto de bits para llevar a cabo la «eliminación blanda». Un vector eliminado de forma blanda sigue existiendo en la base de datos, pero no se tendrá en cuenta durante una búsqueda de similitud vectorial o una consulta.</p>
<p>Cada bit de un conjunto de bits corresponde a un vector indexado. Si un vector está marcado como «1» en el conjunto de bits, significa que dicho vector se ha eliminado de forma «suave» y no se tendrá en cuenta durante una búsqueda de vectores. El parámetro de conjunto de bits se aplica a todas las API de consulta de índices de Faiss expuestas en Knowhere, incluidos los índices de CPU y GPU.</p>
<p>Para obtener más información sobre el mecanismo de conjunto de bits, consulta <a href="/docs/es/bitset.md">«bitset</a>».</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Compatibilidad con múltiples métricas de similitud para la indexación de vectores binarios</h4><p>Knowhere admite <a href="/docs/es/metric.md#HAMMING-distance">Hamming</a>, <a href="/docs/es/metric.md#JACCARD-distance">Jaccard</a>, Tanimoto, Superstructure y Substructure. Jaccard y Tanimoto pueden utilizarse para medir la similitud entre dos conjuntos de muestras, mientras que Superstructure y Substructure pueden utilizarse para medir la similitud de estructuras químicas.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Compatibilidad con el conjunto de instrucciones AVX512</h4><p>Además de <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> y <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a>, los conjuntos de instrucciones ya compatibles con Faiss, Knowhere también es compatible con <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>, lo que puede <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">mejorar el rendimiento de la creación de índices y las consultas entre un 20 % y un 30 %</a> en comparación con AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Selección automática de instrucciones SIMD</h4><p>Knowhere permite invocar automáticamente las instrucciones SIMD adecuadas (por ejemplo, SIMD SSE, AVX, AVX2 y AVX512) en cualquier procesador de CPU (tanto en plataformas locales como en la nube), de modo que los usuarios no tengan que especificar manualmente el indicador SIMD (por ejemplo, «-msse4») durante la compilación.</p>
<p>Knowhere se ha desarrollado mediante la refactorización del código base de Faiss. Se han extraído las funciones comunes (por ejemplo, el cálculo de similitudes) que dependen de las aceleraciones SIMD. A continuación, para cada función se implementan cuatro versiones (es decir, SSE, AVX, AVX2 y AVX512) y cada una se coloca en un archivo fuente independiente. Posteriormente, los archivos fuente se compilan individualmente con la bandera SIMD correspondiente. Por lo tanto, en tiempo de ejecución, Knowhere puede elegir automáticamente las instrucciones SIMD más adecuadas en función de los indicadores actuales de la CPU y, a continuación, vincular los punteros de función correctos mediante el uso de «hooking».</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Otras optimizaciones de rendimiento</h4><p>Lee <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">«Milvus: un sistema de gestión de datos vectoriales diseñado específicamente</a> » para obtener más información sobre la optimización del rendimiento de Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Estructura del código de Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Los cálculos en Milvus consisten principalmente en operaciones vectoriales y escalares. Knowhere solo se encarga de las operaciones relacionadas con la indexación vectorial.</p>
<p>Un índice es una estructura de datos independiente de los datos vectoriales originales. Por lo general, la indexación requiere cuatro pasos: crear un índice, entrenar los datos, insertar los datos y construir un índice. En algunas aplicaciones de IA, el entrenamiento del conjunto de datos se separa de la búsqueda vectorial. Los datos de los conjuntos de datos se entrenan primero y, a continuación, se insertan en una base de datos vectorial como Milvus para la búsqueda de similitudes. Por ejemplo, los conjuntos de datos abiertos sift1M y sift1B diferencian los datos de entrenamiento de los de prueba.</p>
<p>Sin embargo, en Knowhere, los datos para el entrenamiento y para la búsqueda son los mismos. Knowhere entrena todos los datos de un <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">segmento</a> y, a continuación, inserta todos los datos entrenados y construye un índice para ellos.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: clase base</h4><p><code translate="no">DataObj</code> es la clase base de todas las estructuras de datos en Knowhere. ` <code translate="no">Size()</code> ` es el único método virtual de ` <code translate="no">DataObj</code>`. La clase `Index` hereda de ` <code translate="no">DataObj</code> ` con un campo denominado «size_». La clase `Index` también tiene dos métodos virtuales: ` <code translate="no">Serialize()</code> ` y ` <code translate="no">Load()</code>`. La clase ` <code translate="no">VecIndex</code> `, derivada de ` <code translate="no">Index</code> `, es la clase base virtual para todos los índices vectoriales. ` <code translate="no">VecIndex</code> ` proporciona métodos como ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` y ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>clase base</span>
  
 </span></p>
<p>En la parte derecha de la figura anterior se enumeran otros tipos de índices.</p>
<ul>
<li><p>El índice Faiss tiene dos clases base: ` <code translate="no">FaissBaseIndex</code> ` para todos los índices sobre vectores de punto flotante, y ` <code translate="no">FaissBaseBinaryIndex</code> ` para todos los índices sobre vectores binarios.</p></li>
<li><p><code translate="no">GPUIndex</code> es la clase base para todos los índices Faiss para GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> es la clase base para todos los índices de desarrollo propio. Dado que en un archivo de índice solo se almacenan los identificadores de los vectores, el tamaño del archivo para vectores de 128 dimensiones puede reducirse en dos órdenes de magnitud.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: búsqueda por fuerza bruta</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>Técnicamente hablando, <code translate="no">IDMAP</code> no es un índice, sino que se utiliza para la búsqueda por fuerza bruta. Cuando se insertan vectores en la base de datos, no se requiere ni entrenamiento de datos ni creación de índices. Las búsquedas se realizarán directamente sobre los datos vectoriales insertados.</p>
<p>Sin embargo, en aras de la coherencia del código, ` <code translate="no">IDMAP</code> ` también hereda de la clase ` <code translate="no">VecIndex</code> ` con todas sus interfaces virtuales. El uso de ` <code translate="no">IDMAP</code> ` es el mismo que el de otros índices.</p>
<h4 id="IVF-indices" class="common-anchor-header">Índices IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Los índices IVF (archivo invertido) son los más utilizados. La clase <code translate="no">IVF</code> deriva de <code translate="no">VecIndex</code> y <code translate="no">FaissBaseIndex</code>, y se extiende además a <code translate="no">IVFSQ</code> y <code translate="no">IVFPQ</code>. <code translate="no">GPUIVF</code> deriva de <code translate="no">GPUIndex</code> y <code translate="no">IVF</code>. A su vez, <code translate="no">GPUIVF</code> se extiende a <code translate="no">GPUIVFSQ</code> y <code translate="no">GPUIVFPQ</code>.</p>
<p><code translate="no">IVFSQHybrid</code> es un índice híbrido de desarrollo propio. Se ejecuta un cuantificador grueso en la GPU, mientras que la búsqueda en el bucket se realiza en la CPU. Este tipo de índice puede reducir la necesidad de copias de memoria entre la CPU y la GPU al aprovechar la potencia de cálculo de esta última. <code translate="no">IVFSQHybrid</code> tiene la misma tasa de recuperación que <code translate="no">GPUIVFSQ</code>, pero ofrece un mejor rendimiento.</p>
<p>La estructura de la clase base para los índices binarios es relativamente más sencilla. <code translate="no">BinaryIDMAP</code> y <code translate="no">BinaryIVF</code> derivan de <code translate="no">FaissBaseBinaryIndex</code> y <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Índices de terceros</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>Índices de terceros</span>
  
 </span></p>
<p>Actualmente, solo se admiten dos tipos de índices de terceros, además de Faiss: el índice basado en árboles <code translate="no">Annoy</code> y el índice basado en grafos <code translate="no">HNSW</code>. Estos dos índices de terceros, comunes y de uso frecuente, derivan ambos de <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Añadir índices a Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Si deseas añadir nuevos índices a Knowhere, primero puedes consultar los índices existentes:</p>
<ul>
<li><p>Para añadir índices basados en cuantificación, consulta <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Para añadir índices basados en grafos, consulta <code translate="no">HNSW</code>.</p></li>
<li><p>Para añadir índices basados en árboles, consulta <code translate="no">Annoy</code>.</p></li>
</ul>
<p>Una vez que hayas consultado el índice existente, puedes seguir los pasos que se indican a continuación para añadir un nuevo índice a Knowhere.</p>
<ol>
<li><p>Añada el nombre del nuevo índice en <code translate="no">IndexEnum</code>. El tipo de datos es cadena.</p></li>
<li><p>Añade una comprobación de validación de datos para el nuevo índice en el archivo <code translate="no">ConfAdapter.cpp</code>. La comprobación de validación sirve principalmente para validar los parámetros de entrenamiento de datos y de consulta.</p></li>
<li><p>Crea un nuevo archivo para el nuevo índice. La clase base del nuevo índice debe incluir ` <code translate="no">VecIndex</code>` y la interfaz virtual necesaria de ` <code translate="no">VecIndex</code>`.</p></li>
<li><p>Añade la lógica de creación del nuevo índice en <code translate="no">VecIndexFactory::CreateVecIndex()</code>.</p></li>
<li><p>Añade una prueba unitaria en el directorio « <code translate="no">unittest</code> ».</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">Próximos pasos<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Una vez que hayas aprendido cómo funciona Knowhere en Milvus, quizá también te interese:</p>
<ul>
<li><p>Conocer <a href="/docs/es/index.md">los distintos tipos de índices</a> que <a href="/docs/es/index.md">admite Milvus</a>.</p></li>
<li><p>Conocer <a href="/docs/es/bitset.md">el mecanismo</a> de <a href="/docs/es/bitset.md">bitsets</a>.</p></li>
<li><p>Comprender <a href="/docs/es/data_processing.md">cómo se procesan los datos</a> en Milvus.</p></li>
</ul>
