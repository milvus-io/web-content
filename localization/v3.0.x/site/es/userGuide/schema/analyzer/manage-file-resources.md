---
id: manage-file-resources.md
title: Gestionar recursos de archivo
summary: >-
  Registra y gestiona los archivos de diccionarios externos que los analizadores
  de texto de Milvus pueden cargar en tiempo de ejecución.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Gestionar recursos de archivo<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p>Un <strong>recurso de archivo</strong> es una referencia registrada en el servidor a un archivo de diccionario externo que los analizadores de texto utilizan en tiempo de ejecución. En Milvus 3.0, cuatro componentes analizadores pueden cargar sus diccionarios desde un recurso de archivo en lugar de desde una matriz en línea:</p>
<table>
   <tr>
     <th><p><strong>Componente de análisis</strong></p></th>
     <th><p><strong>Parámetro que acepta un recurso de archivo</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/es/jieba-tokenizer.md">Tokenizador Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/es/stop-filter.md">Filtro de palabras vacías</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/es/decompounder-filter.md">Filtro descomponedor</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/es/synonym-filter.md">Filtro de sinónimos</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Los recursos de archivo resuelven dos problemas prácticos relacionados con las matrices de diccionarios en línea:</p>
<ul>
<li><p>Los diccionarios reales son muy extensos. Un vocabulario chino de Jieba puede tener decenas de miles de líneas; las tablas de sinónimos suelen contener miles de reglas. Incorporarlas directamente en la configuración del analizador no es práctico.</p></li>
<li><p>El mismo diccionario suele compartirse entre colecciones. Registrarlo una sola vez y luego hacer referencia a él por su nombre permite mantener los esquemas reducidos y convierte las actualizaciones del diccionario en una única operación.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Tipos de recursos de archivo<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus admite dos tipos de recursos de archivo con diferentes responsabilidades de gestión:</p>
<table>
   <tr>
     <th><p><strong>Tipo</strong></p></th>
     <th><p><strong>Ubicación del archivo</strong></p></th>
     <th><p><strong>Quién gestiona el archivo</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Remoto</strong></p></td>
     <td><p>En el almacén de objetos (MinIO / S3 / GCS / Azure) que tu clúster de Milvus ya tiene configurado para utilizar</p></td>
     <td><p>Milvus, a través de las API de cliente <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Recomendado para la mayoría de las implementaciones.</p></td>
   </tr>
   <tr>
     <td><p><strong>Local</strong></p></td>
     <td><p>En la misma ruta absoluta del sistema de archivos local de cada componente de Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>Tú mismo montas el archivo, por ejemplo, a través de un volumen de Kubernetes</p></td>
     <td><p>Escenarios de código abierto o autohospedados en los que prefiera gestionar los archivos de diccionario fuera de Milvus.</p></td>
   </tr>
</table>
<p>El resto de esta página describe ambos tipos, comenzando por el tipo remoto, que es el más habitual.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Directorios permitidos y límites de tamaño<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 introduce límites de admisión que se aplican a los recursos <strong>de nueva creación</strong> y a los diccionarios de los analizadores:</p>
<table>
   <tr>
     <th><p><strong>Lo que vas a colocar</strong></p></th>
     <th><p><strong>Dónde debe ubicarse por defecto</strong></p></th>
     <th><p><strong>Configurado por</strong></p></th>
   </tr>
   <tr>
     <td><p>Recursos de archivos remotos (objetos registrados)</p></td>
     <td><p>Claves de objeto que comienzan por <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — p. ej. <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (prefijo completo de la clave del objeto; si se deja vacío, se utiliza la raíz del almacenamiento más <code translate="no">file_resource</code>; se requiere reinicio)</p></td>
   </tr>
   <tr>
     <td><p>Recursos de archivo en implementaciones en disco local</p></td>
     <td><p>Rutas absolutas bajo <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (por defecto, <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (directorio absoluto; las rutas de solicitud locales pueden ser relativas a este)</p></td>
   </tr>
   <tr>
     <td><p>Diccionarios del analizador local (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Rutas en <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (por defecto, <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (directorio absoluto; las rutas relativas a los diccionarios se añaden a este; requiere reinicio)</p></td>
   </tr>
</table>
<p>Límites de tamaño, ambos por defecto en <strong>64 MiB</strong>:</p>
<ul>
<li>Recursos de archivos registrados: <code translate="no">common.fileResource.maxFileSize</code> (por defecto, <code translate="no">64m</code>). Milvus lee el objeto durante <code translate="no">add_file_resource</code> y rechaza los archivos de mayor tamaño.</li>
<li>Diccionarios del analizador: <code translate="no">function.analyzer.max_dict_size</code> (por defecto, <code translate="no">67108864</code> bytes), que se aplican cuando un analizador nuevo o modificado carga su diccionario.</li>
</ul>
<p>Reglas de compatibilidad: <strong>los registros y los esquemas existentes no se vuelven a comprobar.</strong> Los recursos registrados antes de que existiera el límite siguen funcionando, y las rutas de los diccionarios resueltas en el momento de la creación del esquema se conservan, por lo que los esquemas creados anteriormente no se reorientan si más adelante se cambian los directorios base. Los cambios en <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> y <code translate="no">function.analyzer.max_dict_size</code> requieren un reinicio.</p>
<h2 id="Prerequisites" class="common-anchor-header">Requisitos previos<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Para los recursos de archivos <strong>remotos</strong>, tu implementación de Milvus debe estar configurada con un almacén de objetos. La mayoría de las implementaciones ya lo están: comprueba la sección <code translate="no">minio:</code> de tu <code translate="no">milvus.yaml</code> (o los valores equivalentes del gráfico Helm). Toma nota de los valores <code translate="no">bucketName</code> y <code translate="no">rootPath</code>; los necesitarás al registrar recursos de archivos. Los nuevos registros deben colocar el objeto bajo el prefijo de clave de objeto permitido; por defecto, la raíz del almacenamiento más <code translate="no">file_resource/</code> (véase <a href="#allowed-directories-and-size-limits">«Directorios permitidos y límites de tamaño</a>»).</p></li>
<li><p>En el caso de los recursos de archivos <strong>locales</strong>, debe poder colocar los archivos en cada pod o contenedor de Milvus en la misma ruta absoluta. La forma de hacerlo depende de su implementación (montaje vinculado, volumen respaldado por ConfigMap, contenedor de inicio, etc.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Registrar un recurso de archivo remoto<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>El registro de un recurso de archivo remoto es un proceso de tres pasos: <strong>subir</strong> el archivo al almacenamiento de objetos, <strong>registrarlo</strong> en Milvus con el nombre elegido y, a continuación, <strong>hacer referencia a</strong> él desde cualquier analizador que lo necesite.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Paso 1. Subir el archivo de diccionario al almacenamiento de objetos<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Utiliza tus propias herramientas (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> o cualquier cliente compatible con S3) para colocar el archivo en el bucket que Milvus tiene configurado.</p>
<p>Por ejemplo, si <code translate="no">milvus.yaml</code> contiene:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Al subir un archivo llamado <code translate="no">chinese_terms.txt</code> en el subdirectorio predeterminado <code translate="no">file_resource</code>, el objeto se almacena en <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>El argumento <code translate="no">path</code> que pasarás a <code translate="no">add_file_resource</code> en el paso 2 es la <strong>clave completa del objeto, incluyendo el prefijo rootPath y el directorio <code translate="no">file_resource</code> </strong>; para el ejemplo anterior, <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. Se permiten subdirectorios anidados bajo el prefijo, por ejemplo, <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. Dos errores que cabe esperar:</p>
<ul>
<li>Una clave fuera del prefijo permitido (por ejemplo, solo <code translate="no">&quot;file/chinese_terms.txt&quot;</code> o <code translate="no">&quot;chinese_terms.txt&quot;</code>) se rechaza con el error <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Una clave bajo el prefijo cuyo objeto no exista se rechaza con el error « <code translate="no">file resource path not exist</code> »: sube primero el archivo y vuelve a intentarlo.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Paso 2. Registra el archivo con <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> se valida de forma sincrónica: la llamada solo devuelve un resultado una vez que Milvus ha confirmado que el objeto existe en <code translate="no">path</code> en el almacén de objetos configurado <strong>y</strong> que su tamaño no supera el límite (Milvus lee el objeto en el momento del registro; el límite predeterminado es de 64 MiB a través de <code translate="no">common.fileResource.maxFileSize</code>). Si el objeto no existe, la llamada genera un error de « <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> »; si es demasiado grande, la llamada falla con un error de « <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> »: reduzca el tamaño del archivo o aumente el límite antes de volver a intentarlo.</p>
<p>La llamada es idempotente para un registro sin cambios: llamar dos veces a ` <code translate="no">add_file_resource</code> ` con el mismo ` <code translate="no">name</code> ` y ` <code translate="no">path</code> ` no crea duplicados, y no se vuelve a comprobar un registro sin cambios. Registrar el mismo ` <code translate="no">name</code> ` con un ` <code translate="no">path</code> ` diferente da lugar a un error ` <code translate="no">file resource &lt;name&gt; already exists</code> `: elimina primero el recurso si necesitas que el nombre apunte a otro archivo.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Paso 3. Hacer referencia al recurso de archivo desde un analizador<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Siempre que un parámetro de analizador acepte una referencia de archivo (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), utiliza la forma remota canónica:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Los cuatro parámetros del analizador tienen la misma estructura; solo difiere la clave del analizador que los rodea. Para ver ejemplos concretos por analizador, consulta el tokenizador Jieba, el filtro Stop, el filtro Decompounder y el filtro de sinónimos.</p>
<p>Los nombres de los parámetros son <code translate="no">resource_name</code> y <code translate="no">file_name</code>, no <code translate="no">name</code> ni <code translate="no">file</code>. El uso de <code translate="no">name</code> / <code translate="no">file</code> (o <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> en lugar de <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) provoca un error de « <code translate="no">MilvusException</code> » en el momento de la creación del analizador, con un mensaje similar a « <code translate="no">resource name of remote file ... must be set</code> ».</p>
<h2 id="List-file-resources" class="common-anchor-header">Recursos de archivos de lista<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> devuelve una lista de objetos ` <code translate="no">FileResourceInfo</code> `, cada uno con los atributos ` <code translate="no">.name</code> ` y ` <code translate="no">.path</code> `. El clúster vacío devuelve ` <code translate="no">[]</code>`. No existe ` <code translate="no">get</code>` por recurso; ` <code translate="no">list_file_resources</code> ` es la única API de lectura.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Eliminar un recurso de archivo<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> es idempotente: si se invoca con un nombre que no existe, devuelve <code translate="no">None</code> sin generar ningún error.</p>
<p>Antes de eliminar un recurso de archivo, elimina o modifica cualquier colección cuya configuración del analizador haga referencia a él. Mantener un recurso de archivo hasta que ninguna colección dependa de él evita el riesgo de que las búsquedas del analizador fallen una vez que el recurso haya desaparecido.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Utilizar un recurso de archivo local<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Un recurso de archivo <strong>local</strong> apunta directamente a una ruta del sistema de archivos local de cada componente de Milvus. No hay ninguna llamada a ` <code translate="no">add_file_resource</code> `: Milvus no realiza un seguimiento de los recursos locales. Debes colocar tú mismo el archivo en la misma ruta en todos los pods o contenedores relevantes y, a continuación, hacer referencia a él por su ruta:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Las rutas de los diccionarios locales se resuelven en relación con el directorio de diccionarios del analizador — <code translate="no">function.analyzer.local_resource_path</code>, por defecto <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (es decir, <code translate="no">/var/lib/milvus/data/analyzer</code>). A ese directorio se le añade una ruta <strong>relativa</strong> <code translate="no">path</code>, y la ruta absoluta resuelta se conserva junto con el esquema, de modo que los cambios posteriores en el directorio base no afectan a los esquemas que ya existen. Una ruta <strong>absoluta</strong> debe encontrarse dentro de ese directorio; se rechazan las rutas que estén fuera de él, al igual que las que contengan un enlace simbólico (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). El archivo en sí debe ser un archivo normal, y su tamaño está limitado a <code translate="no">function.analyzer.max_dict_size</code> (por defecto, 64 MiB) cuando un analizador nuevo o modificado lo carga.</p>
<p>Ten en cuenta la distinción entre directorios: los diccionarios de los analizadores locales se encuentran en <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, mientras que el directorio <code translate="no">&lt;localStorage.path&gt;/file_resource</code>, descrito en <a href="#allowed-directories-and-size-limits">«Directorios permitidos y límites de tamaño»</a>, se aplica a los recursos gestionados a través de <code translate="no">add_file_resource</code> en implementaciones en disco local.</p>
<p>Los recursos de archivos locales solo son válidos en implementaciones en las que se controlan los sistemas de archivos de los DataNodes, QueryNodes y StreamingNodes; normalmente, se trata de Milvus autohospedado en un servidor físico o en un clúster de Kubernetes en el que se pueda añadir un montaje de volumen. El archivo debe encontrarse exactamente en la misma ruta absoluta en todos los componentes; de lo contrario, algunos nodos fallarán al cargar el analizador.</p>
<p>El archivo se abre cuando se crea el analizador por primera vez. Si la ruta no existe en ese momento, la creación del analizador falla con el error « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">Consideraciones<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>La disponibilidad en todo el clúster no es instantánea.</strong> Una vez que se devuelve el resultado de ` <code translate="no">add_file_resource</code> `, Milvus sincroniza el archivo con todos los componentes que lo necesitan. Durante este breve intervalo, es posible que no se pueda crear una colección que haga referencia al recurso en los nodos que aún no se hayan sincronizado. La solución habitual es volver a intentar la llamada de creación tras unos segundos.</p></li>
<li><p><strong>Elimínelo solo cuando ninguna colección dependa del recurso.</strong> Elimine o modifique cualquier colección cuya configuración del analizador haga referencia al recurso antes de llamar a ` <code translate="no">remove_file_resource</code>`, para evitar que el analizador no encuentre el archivo al realizar búsquedas.</p></li>
<li><p><strong>Solo metadatos.</strong> <code translate="no">list_file_resources()</code> devuelve <code translate="no">name</code> y <code translate="no">path</code>; no hay tamaño, suma de comprobación, hora de carga ni otros metadatos. Lleva un registro de las versiones del diccionario con tu propia convención de nomenclatura si lo necesitas.</p></li>
</ul>
