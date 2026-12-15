---
id: operational_faq.md
summary: >-
  Encuentra respuestas a las preguntas más frecuentes sobre el funcionamiento de
  Milvus.
title: Preguntas frecuentes sobre el funcionamiento
---
<h1 id="Operational-FAQ" class="common-anchor-header">Preguntas frecuentes sobre el funcionamiento<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">¿Qué es un delegador de QueryNode y cuáles son sus responsabilidades?</h4><p>Cuando se carga una colección, un QueryNode se suscribe a los canales DML para recibir mensajes de inserción y eliminación procedentes de la cola de mensajes. El QueryNode que se suscribe a estos canales, conocido como «delegador», es responsable de:</p>
<ul>
<li>Gestionar los segmentos crecientes que requieren memoria adicional debido a las inserciones continuas.</li>
<li>Recibir mensajes de eliminación y transmitirlos a otros QueryNodes que contengan los segmentos pertinentes.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">¿Cómo se identifican los nodos delegadores de una colección?</h4><p>Utiliza Birdwatcher.</p>
<p>Instala Birdwatcher siguiendo <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">estas instrucciones</a> y, a continuación, ejecuta el siguiente comando:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">¿Qué parámetros se pueden ajustar si el uso de memoria de los nodos de consulta está desequilibrado?</h4><p>A veces, el uso de memoria de los nodos de consulta varía porque algunos actúan como delegados y consumen más RAM. Si el uso de memoria de un delegado es elevado, ajusta el parámetro `queryCoord.delegatorMemoryOverloadFactor` para descargar los segmentos sellados a otros nodos y reducir el uso de RAM.</p>
<ul>
<li>El valor por defecto es 0,1.</li>
<li>Aumentar este valor (por ejemplo, a 0,3 o más) hará que el sistema transfiera más segmentos sellados desde el delegador sobrecargado a otros QueryNodes, lo que ayudará a equilibrar el uso de la memoria. También puedes intentar aumentar el valor hasta 1, lo que significa que no se cargarán segmentos sellados en los nodos delegadores.</li>
</ul>
<p>Si no quieres reiniciar el clúster, puedes modificar la configuración de Milvus con birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">¿Cómo se configura «shard_num» para una colección?</h4><p>Como práctica recomendada, para una colección con vectores de dimensión 768, se recomienda utilizar al menos 1 fragmento por cada ~100 millones de vectores. Para casos de uso con gran volumen de escritura, utiliza 4 fragmentos por cada ~100 millones de vectores.</p>
<p>Por ejemplo, si tienes 100 millones de vectores, utiliza entre 1 y 4 fragmentos. Si tienes 500 millones de vectores, utiliza entre 5 y 10 fragmentos.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">¿Qué ocurre si no consigo descargar la imagen de Docker de Milvus desde Docker Hub?</h4><p>Si no ha podido descargar la imagen de Docker de Milvus desde Docker Hub, intente añadir otros servidores espejo del registro.</p>
<p>Los usuarios de China continental pueden añadir la URL «https://registry.docker-cn.com» a la matriz registry-mirrors en <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">¿Es Docker la única forma de instalar y ejecutar Milvus?</h4><p>Docker es una forma eficaz de implementar Milvus, pero no es la única. También puedes implementar Milvus a partir del código fuente. Para ello se requiere Ubuntu (18.04 o superior) o CentOS (7 o superior). Consulta <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">«Compilación de Milvus a partir del código fuente»</a> para obtener más información.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">¿Cuáles son los principales factores que afectan a la recuperación?</h4><p>La recuperación se ve afectada principalmente por el tipo de índice y los parámetros de búsqueda.</p>
<p>En el caso de los índices FLAT, Milvus realiza un escaneo exhaustivo dentro de una colección, con un retorno del 100 %.</p>
<p>En el caso de los índices IVF, el parámetro nprobe determina el alcance de la búsqueda dentro de la colección. Al aumentar nprobe, se incrementa la proporción de vectores buscados y la recuperación, pero disminuye el rendimiento de las consultas.</p>
<p>En el caso de los índices HNSW, el parámetro «ef» determina la amplitud de la búsqueda en el grafo. Al aumentar «ef», se incrementa el número de puntos buscados en el grafo y la recuperación, pero disminuye el rendimiento de la consulta.</p>
<p>Para obtener más información, consulta <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">«Indexación vectorial</a>».</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">¿Por qué no se han aplicado los cambios que he realizado en los archivos de configuración?</h4><p>Milvus no admite modificaciones en los archivos de configuración durante la ejecución. Debes reiniciar Milvus Docker para que los cambios en los archivos de configuración surtan efecto.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">¿Cómo puedo saber si Milvus se ha iniciado correctamente?</h4><p>Si Milvus se ha iniciado mediante Docker Compose, ejecuta el comando « <code translate="no">docker ps</code> » para comprobar cuántos contenedores de Docker están en ejecución y verificar si los servicios de Milvus se han iniciado correctamente.</p>
<p>En el caso de Milvus independiente, deberías poder observar al menos tres contenedores de Docker en ejecución: uno es el servicio de Milvus y los otros dos son el servicio de gestión de etcd y el servicio de almacenamiento. Para obtener más información, consulta <a href="/docs/es/v2.6.x/install_standalone-docker.md">Instalación de Milvus independiente</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">¿Por qué la hora de los archivos de registro difiere de la hora del sistema?</h4><p>La diferencia horaria suele deberse a que la máquina host no utiliza el Tiempo Universal Coordinado (UTC).</p>
<p>Los archivos de registro dentro de la imagen de Docker utilizan el UTC de forma predeterminada. Si su máquina host no utiliza el UTC, puede producirse este problema.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">¿Cómo puedo saber si mi CPU es compatible con Milvus?</h4><p>Las operaciones de cálculo de Milvus dependen de que la CPU sea compatible con el conjunto de instrucciones de extensión SIMD (Single Instruction, Multiple Data). Que su CPU sea compatible con el conjunto de instrucciones de extensión SIMD es fundamental para la creación de índices y la búsqueda de similitudes vectoriales en Milvus. Asegúrese de que su CPU sea compatible con al menos uno de los siguientes conjuntos de instrucciones SIMD:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Ejecute el comando lscpu para comprobar si su CPU es compatible con los conjuntos de instrucciones SIMD mencionados anteriormente:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">¿Por qué Milvus devuelve el error « <code translate="no">illegal instruction</code> » al iniciarse?</h4><p>Milvus requiere que tu CPU sea compatible con un conjunto de instrucciones SIMD: SSE4.2, AVX, AVX2 o AVX512. La CPU debe ser compatible con al menos uno de ellos para garantizar que Milvus funcione con normalidad. Si aparece el error « <code translate="no">illegal instruction</code> » durante el inicio, significa que tu CPU no es compatible con ninguno de los cuatro conjuntos de instrucciones mencionados anteriormente.</p>
<p>Consulta <a href="/docs/es/v2.6.x/prerequisite-docker.md">la compatibilidad de la CPU con el conjunto de instrucciones SIMD</a>.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">¿Puedo instalar Milvus en Windows?</h4><p>Sí. Puedes instalar Milvus en Windows compilándolo a partir del código fuente o mediante un paquete binario.</p>
<p>Consulta <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">«Ejecutar Milvus en Windows</a> » para saber cómo instalar Milvus en Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Me ha aparecido un error al instalar pymilvus en Windows. ¿Qué debo hacer?</h4><p>Intenta utilizar el siguiente comando para actualizar pymilvus a la versión más reciente.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">¿Puedo implementar Milvus sin conexión a Internet?</h4><p>Sí. Puedes instalar Milvus en un entorno sin conexión. Consulta <a href="/docs/es/v2.6.x/install_offline-helm.md">«Instalar Milvus sin conexión»</a> para obtener más información.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">¿Dónde puedo encontrar los registros generados por Milvus?</h4><p>Por defecto, el registro de Milvus se envía a «stout» (salida estándar) y a «stderr» (error estándar); sin embargo, recomendamos encarecidamente redirigir el registro a un volumen persistente en producción. Para ello, actualiza « <code translate="no">log.file.rootPath</code> » en <strong>el archivo «milvus.yaml</strong>». Además, si implementas Milvus con un gráfico de « <code translate="no">milvus-helm</code> », primero debes habilitar la persistencia de registros mediante « <code translate="no">--set log.persistence.enabled=true</code> ».</p>
<p>Si no has modificado la configuración, utilizar «kubectl logs <pod-name> » o «docker logs CONTAINER» también puede ayudarte a encontrar el registro.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">¿Puedo crear un índice para un segmento antes de insertar datos en él?</h4><p>Sí, puedes. Pero recomendamos insertar los datos por lotes, cada uno de los cuales no debe superar los 256 MB, antes de indexar cada segmento.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">¿Puedo compartir una instancia de etcd entre varias instancias de Milvus?</h4><p>Sí, puedes compartir una instancia de etcd entre varias instancias de Milvus. Para ello, debes cambiar <code translate="no">etcd.rootPath</code> por un valor distinto para cada instancia de Milvus en los archivos de configuración de cada una de ellas antes de iniciarlas.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">¿Puedo compartir una instancia de Pulsar entre varias instancias de Milvus?</h4><p>Sí, puedes compartir una instancia de Pulsar entre varias instancias de Milvus. Para ello, puedes</p>
<ul>
<li>Si la multitenencia está habilitada en tu instancia de Pulsar, considera asignar un tenant o espacio de nombres independiente para cada instancia de Milvus. Para ello, debes cambiar <code translate="no">pulsar.tenant</code> o <code translate="no">pulsar.namespace</code> en los archivos de configuración de tus instancias de Milvus por un valor único para cada una antes de iniciarlas.</li>
<li>Si no tiene previsto habilitar la multitenencia en su instancia de Pulsar, considere la posibilidad de cambiar <code translate="no">msgChannel.chanNamePrefix.cluster</code> en los archivos de configuración de sus instancias de Milvus por un valor único para cada una antes de iniciarlas.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">¿Puedo compartir una instancia de MinIO entre varias instancias de Milvus?</h4><p>Sí, puede compartir una instancia de MinIO entre varias instancias de Milvus. Para ello, debe cambiar <code translate="no">minio.rootPath</code> por un valor único para cada instancia de Milvus en los archivos de configuración de cada una de ellas antes de iniciarlas.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">¿Cómo puedo solucionar el mensaje de error « <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> »?</h4><p>El mensaje de error « <code translate="no">Illegal uri [example.db]</code> » indica que estás intentando conectarte a Milvus Lite utilizando una versión anterior de PyMilvus que no admite este tipo de conexión. Para resolver este problema, actualiza tu instalación de PyMilvus al menos a la versión 2.4.2, que incluye compatibilidad con la conexión a Milvus Lite.</p>
<p>Puedes actualizar PyMilvus con el siguiente comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">¿Por qué obtengo menos resultados que el número de resultados ( <code translate="no">limit</code> ) que he establecido en mi búsqueda o consulta?</h4><p>Hay varias razones por las que podrías recibir menos resultados que el « <code translate="no">limit</code> » que has especificado:</p>
<ul>
<li><p><strong>Datos limitados</strong>: es posible que la colección no tenga suficientes entidades para cumplir con el límite solicitado. Si el número total de entidades de la colección es inferior al límite, es lógico que obtengas menos resultados.</p></li>
<li><p><strong>Claves primarias duplicadas</strong>: los resultados de la búsqueda o consulta pueden contener menos claves primarias distintas de las solicitadas cuando varias entidades comparten una misma clave. Consulta <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">«¿Cómo identifico entidades con claves primarias duplicadas?</a>».</p></li>
<li><p><strong>Coincidencias insuficientes</strong>: Es posible que las expresiones de filtrado de la búsqueda sean demasiado estrictas, lo que hace que haya menos entidades que cumplan el umbral de similitud. Si las condiciones establecidas para la búsqueda son demasiado restrictivas, no habrá suficientes entidades que coincidan, lo que dará lugar a menos resultados de los esperados.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">¿Cómo identifico entidades con claves primarias duplicadas?</h4><p>Los resultados de las consultas y de la búsqueda vectorial pueden omitir entidades que compartan una clave primaria. Aumentar el límite de búsqueda o paginar los resultados de la consulta con un iterador de consultas puede seguir sin detectar los registros duplicados.</p>
<p>Para realizar una auditoría de toda la colección, utiliza un <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">conector Milvus Spark</a> compatible. En primer lugar, prueba el escaneo con la misma versión de Milvus, la misma versión del conector y la misma configuración de almacenamiento. Inserta dos filas que compartan una clave primaria y difieran en otro campo, y comprueba que el escaneo devuelva ambas filas.</p>
<p>Escanea la colección de destino en un DataFrame de Spark. Agrupa las filas por clave primaria, conserva las claves con un recuento superior a uno y une esas claves de nuevo al mismo DataFrame para recuperar las filas coincidentes. Si no puedes verificar que el escaneo abarca los registros que deseas auditar, considera los resultados como un inventario parcial.</p>
<p>Para ver ejemplos de integración, consulta <a href="/docs/es/v2.6.x/integrate_with_spark.md">«Usar Apache Spark con Milvus</a>».</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. ¿A qué se debe esto y cómo se puede solucionar?</h4><p>Este error se produce al intentar utilizar Milvus Lite en una plataforma Windows. Milvus Lite está diseñado principalmente para entornos Linux y es posible que no cuente con compatibilidad nativa con Windows.</p>
<p>La solución consiste en utilizar un entorno Linux:</p>
<ul>
<li>Utiliza un sistema operativo basado en Linux o una máquina virtual para ejecutar Milvus Lite.</li>
<li>Este enfoque garantizará la compatibilidad con las dependencias y la funcionalidad de la biblioteca.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">¿Qué son los errores de «la longitud supera la longitud máxima» en Milvus y cómo se pueden entender y resolver?</h4><p>Los errores de «longitud superior a la máxima permitida» en Milvus se producen cuando el tamaño de un elemento de datos supera el tamaño máximo permitido para una colección o un campo. A continuación se ofrecen algunos ejemplos y explicaciones:</p>
<ul>
<li><p>Error en un campo JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Error de longitud de cadena: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Error en un campo VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Para comprender y solucionar estos errores:</p>
<ul>
<li>Hay que tener en cuenta que « <code translate="no">len(str)</code> » en Python representa el número de caracteres, no el tamaño en bytes.</li>
<li>Para tipos de datos basados en cadenas, como VARCHAR y JSON, utiliza ` <code translate="no">len(bytes(str, encoding='utf-8'))</code> ` para determinar el tamaño real en bytes, que es lo que utiliza Milvus para «max-length».</li>
</ul>
<p>Ejemplo en Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. ¿A qué se debe esto y cómo se puede solucionar?</h4><p>Este error indica que estás intentando conectarte a Milvus Lite utilizando una versión anterior de pymilvus que no es compatible con él. Para resolverlo, actualiza tu instalación de pymilvus al menos a la versión 2.4.2. Esta versión admite la conexión a Milvus Lite. Para actualizar, utiliza el siguiente comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">¿Todavía tienes dudas?</h4><p>Puedes:</p>
<ul>
<li>Echar un vistazo a <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> en GitHub. No dudes en plantear preguntas, compartir ideas y ayudar a los demás.</li>
<li>Únete a nuestro <a href="https://discuss.milvus.io/">foro de Milvus</a> o a <a href="https://discord.com/invite/8uyFbECzPX">nuestro canal de Discord</a> para obtener ayuda e interactuar con nuestra comunidad de código abierto.</li>
</ul>
