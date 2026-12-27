---
id: troubleshooting.md
summary: >-
  Diagnosticar y resolver los errores habituales de arranque de Milvus 3.0,
  Woodpecker WAL, StreamingNode, memoria/mmap, RBAC, etcd, MinIO y API.
title: Resolución de problemas
---
<h1 id="Troubleshooting" class="common-anchor-header">Resolución de problemas<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>En esta página se enumeran los problemas más habituales que surgen al implementar y utilizar Milvus, junto con los comandos de diagnóstico, las claves de configuración verificadas y las referencias a los códigos de error. Los problemas que aparecen en esta página se clasifican en las siguientes categorías:</p>
<ul>
<li><a href="#boot-issues">Problemas de arranque</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Problemas con Woodpecker WAL y StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Ajuste de memoria, OOM y mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Problemas de autenticación y RBAC</a></li>
<li><a href="#runtime-issues">Problemas de tiempo de ejecución</a></li>
<li><a href="#api-issues">Problemas con la API</a></li>
<li><a href="#etcd-crash-issues">Problemas de fallos de etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Conectividad con MinIO y el almacenamiento de objetos</a></li>
<li><a href="#common-error-codes">Códigos de error comunes</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Problemas de arranque<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Los errores de arranque suelen ser fatales y provocan que el contenedor o pod de Milvus se cierre durante la inicialización. Revisa primero los registros de arranque:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Permisos de los volúmenes de contenedores que no son de root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Las imágenes de contenedor de Milvus 3.0 se ejecutan como el usuario no root <code translate="no">milvus:milvus</code> y escriben el estado local en <code translate="no">/var/lib/milvus</code> (incluido <code translate="no">localStorage.path</code>, cuyo valor por defecto es <code translate="no">/var/lib/milvus/data/</code>). El arranque falla con el error « <code translate="no">permission denied</code> » si un directorio del host montado mediante bind o un PersistentVolume es propiedad de <code translate="no">root</code> sin acceso de escritura para el usuario del contenedor.</p>
<p>Para resolver los errores de permisos de volumen:</p>
<ol>
<li><p>Para los montajes «bind» de Docker, concede la propiedad o los permisos de escritura en los directorios de datos del host antes de iniciar Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Para las implementaciones de Kubernetes con Helm, configura <code translate="no">securityContext.fsGroup</code> (y <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code> si así lo exige la política de tu clúster) en <code translate="no">values.yaml</code> para que el proceso <code translate="no">milvus</code> pueda escribir en los PersistentVolumes montados.</p></li>
<li><p>Comprueba que <code translate="no">localStorage.path</code> sea una ruta <strong>absoluta</strong> del sistema de archivos (consulta <a href="/docs/es/configure_localstorage.md">las configuraciones relacionadas con el almacenamiento local</a>). Milvus no se iniciará si <code translate="no">localStorage.path</code> está vacío o es una ruta relativa.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Discrepancia en la autenticación de etcd al iniciar<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>En Milvus 3.0, <code translate="no">etcd.auth.enabled</code> toma por defecto el valor <code translate="no">true</code>, mientras que <code translate="no">etcd.auth.userName</code> y <code translate="no">etcd.auth.password</code> toman por defecto el valor <code translate="no">etcdadmin</code> (véase <a href="/docs/es/configure_etcd.md">«Configuraciones relacionadas con etcd»</a>). Si ejecutas Milvus con un clúster etcd externo sin la autenticación habilitada, o si borras las credenciales mientras <code translate="no">etcd.auth.enabled</code> sigue siendo <code translate="no">true</code>, el inicio fallará o se producirá un error con el siguiente mensaje:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Para resolver este problema:</p>
<ul>
<li>Si su clúster etcd externo no exige autenticación, configure <code translate="no">etcd.auth.enabled: false</code> en <code translate="no">user.yaml</code> o <code translate="no">milvus.yaml</code>.</li>
<li>Si su clúster etcd externo exige autenticación, configure valores coincidentes para <code translate="no">etcd.auth.userName</code> y <code translate="no">etcd.auth.password</code> (o las variables de entorno <code translate="no">etcd_auth_userName</code> y <code translate="no">etcd_auth_password</code>).</li>
<li>El etcd integrado (<code translate="no">etcd.use.embed: true</code>) no admite la autenticación; Milvus desactiva automáticamente <code translate="no">etcd.auth.enabled</code> con un mensaje de advertencia en el registro cuando el etcd integrado está activo.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Problemas con Woodpecker WAL y StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x utiliza <a href="/docs/es/woodpecker.md">Woodpecker</a> como su registro de escritura anticipada (WAL) nativo de la nube por defecto y <code translate="no">streamingNode</code> para gestionar las lecturas de apéndice y de cola. Consulte <a href="/docs/es/mqtype-overview.md">la Descripción general de la cola de mensajes</a> y <a href="/docs/es/configure_streamingnode.md">las configuraciones relacionadas con streamingNode</a> para obtener detalles sobre la arquitectura y los parámetros.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">El almacenamiento local de Woodpecker no es compatible en modo clúster<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Las implementaciones distribuidas (en clúster) no pueden compartir un sistema de archivos local entre nodos. Al iniciar una implementación en clúster con « <code translate="no">woodpecker.storage.type: local</code> », se produce un error de pánico en el arranque con el siguiente mensaje:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Para solucionar este error:</p>
<ul>
<li>Configure <code translate="no">woodpecker.storage.type: minio</code> (por defecto, respaldado por almacenamiento de objetos S3/MinIO) o <code translate="no">woodpecker.storage.type: service</code> (pods dedicados de almacenamiento de registros de Woodpecker) para las implementaciones distribuidas.</li>
<li>Para implementaciones independientes que utilicen <code translate="no">woodpecker.storage.type: local</code>, deja <code translate="no">woodpecker.storage.rootPath: default</code> (que se resuelve en <code translate="no">&lt;localStorage.path&gt;/wp</code>) o crea previamente cualquier directorio personalizado antes del inicio.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Tiempos de espera de escritura y límites de tamaño de los mensajes de Woodpecker<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Si las escrituras agotan el tiempo de espera o fallan durante la adición al WAL:</p>
<ul>
<li>Comprueba los límites de confirmación de grupo del lado del cliente: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (por defecto, <code translate="no">2000000</code> bytes / 2 MB) limita la carga útil total de un lote agrupado de adiciones al WAL, y <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (por defecto, <code translate="no">1000</code>) limita el número de adiciones que puede contener. Un lote se envía como una sola solicitud una vez que se alcanza cualquiera de los dos límites.</li>
<li>En modo de servicio, comprueba el estado del pod del almacén de registros de Woodpecker, la accesibilidad a etcd (<code translate="no">woodpecker.meta.type: etcd</code>) y la configuración de los tiempos de espera de los clientes (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, por defecto <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, por defecto <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, por defecto <code translate="no">3</code>).</li>
<li>Comprueba la presión de compactación del almacén de registros si el almacenamiento aumenta o las compactaciones fallan (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, por defecto <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, por defecto <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Problemas de conectividad y retrasos en los intervalos de tiempo de StreamingNode<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Errores como el código <code translate="no">11</code> (<code translate="no">time tick long delay</code>) o <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) indican que un <code translate="no">streamingNode</code> no puede añadir datos al WAL ni avanzar las marcas de tiempo del canal:</p>
<ol>
<li>Comprueba los registros de los pods de <code translate="no">streamingNode</code> y verifica que se pueda acceder al puerto <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) desde los pods Proxy y QueryNode.</li>
<li>Comprueba que los límites de los mensajes gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> y <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, ambos con un valor predeterminado de <code translate="no">268435456</code> bytes / 256 MiB) se ajusten a tu carga de trabajo y a la configuración del proxy.</li>
<li>Comprueba el estado del equilibrador WAL en los registros y revisa los parámetros de <code translate="no">streaming.walBalancer.*</code> (consulta <a href="/docs/es/configure_streaming.md">las configuraciones relacionadas con la transmisión</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Ajuste de memoria, OOM y mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>Las interrupciones por falta de memoria (<code translate="no">OOMKilled</code> en Kubernetes), el código de error <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) o el código de error <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) se producen cuando las colecciones cargadas superan la RAM disponible de los QueryNode o DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Habilitar el mapeo de memoria (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>En Milvus 3.0, <code translate="no">queryNode.mmap.vectorField</code> y <code translate="no">queryNode.mmap.jsonShredding</code> tienen como valor predeterminado <code translate="no">true</code>, mientras que <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code> y <code translate="no">queryNode.mmap.growingMmapEnabled</code> tienen como valor predeterminado <code translate="no">false</code> (véase <a href="/docs/es/configure_querynode.md">«Configuraciones relacionadas con queryNode»</a> y <a href="/docs/es/mmap.md">«Usar mmap»</a>).</p>
<p>Para reducir el consumo de RAM de QueryNode:</p>
<ul>
<li>Habilita mmap para tipos de datos adicionales en <code translate="no">milvus.yaml</code> (o por colección/campo a través de las propiedades de la colección):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (reduce la RAM del segmento de crecimiento a costa de una mayor latencia de consulta en datos no sellados)</li>
</ul></li>
<li>Supervisa la capacidad del disco local en los QueryNodes cuando mmap esté habilitado: <code translate="no">queryNode.maxDiskUsagePercentage</code> tiene como valor predeterminado <code translate="no">95</code> y <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> tiene como valor predeterminado <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Rechazos por cuota y protección de memoria<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>En Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> y <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> tienen como valor predeterminado <code translate="no">true</code> (véanse <a href="/docs/es/configure_quotaandlimits.md">las configuraciones relacionadas con quotaAndLimits</a>):</p>
<ul>
<li>Las escrituras se limitan cuando la utilización de memoria de DataNode o QueryNode supera <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) y se rechazan con el código <code translate="no">3</code> o <code translate="no">9</code> por superar <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Se rechazan las solicitudes de inserción o «upsert» únicas que superen <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (por defecto <code translate="no">-1</code>, lo que significa que no hay límite de tamaño; véanse <a href="/docs/es/configure_quotaandlimits.md">las configuraciones relacionadas con quotaAndLimits</a>) o <code translate="no">proxy.grpc.serverMaxRecvSize</code> (por defecto <code translate="no">134217728</code> bytes / 128 MiB; véanse <a href="/docs/es/configure_proxy.md">las configuraciones relacionadas con el proxy</a>). En las implementaciones predeterminadas de Milvus 3.0, <code translate="no">proxy.grpc.serverMaxRecvSize</code> es el límite efectivo por solicitud. Divida las subidas de gran tamaño en lotes más pequeños o utilice la importación masiva.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Problemas de autenticación y RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Consulte <a href="/docs/es/authenticate.md">«Autenticar el acceso de los usuarios</a> » y <a href="/docs/es/rbac.md">«Habilitar RBAC</a> » para obtener detalles sobre la configuración.</p>
<ul>
<li><strong>Las solicitudes de los clientes fallan con el código « <code translate="no">1400</code> » (<code translate="no">not authenticated</code>) o « <code translate="no">1800</code> » (<code translate="no">user hasn't authenticated</code>):</strong> cuando « <code translate="no">common.security.authorizationEnabled</code> » sea « <code translate="no">true</code> » (por defecto, « <code translate="no">false</code> »; véanse <a href="/docs/es/configure_common.md">las configuraciones relacionadas con «common»</a>), proporcione un « <code translate="no">token</code> » válido (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) al inicializar « <code translate="no">MilvusClient</code> ». La contraseña de root integrada es, por defecto, « <code translate="no">common.security.defaultRootPassword</code> » (<code translate="no">Milvus</code>) hasta que se rote.</li>
<li><strong>Las solicitudes del cliente fallan con el código <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> comprueba que al usuario se le haya asignado un rol con los privilegios necesarios para el clúster, la base de datos o la colección. Consulta <code translate="no">common.security.enablePublicPrivilege</code> (por defecto <code translate="no">true</code>) si se recurre a concesiones de roles públicos.</li>
<li><strong>Los puntos finales de gestión en el puerto <code translate="no">9091</code> devuelven <code translate="no">401</code> o <code translate="no">403</code>:</strong> cuando <code translate="no">common.security.adminAuthEnabled</code> es <code translate="no">true</code> (por defecto <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> y la consola web requieren autenticación HTTP básica como <code translate="no">root</code>, y las solicitudes sin los encabezados <code translate="no">Origin</code> o Fetch Metadata deben incluir <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Problemas en tiempo de ejecución<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Los errores que se producen durante la ejecución pueden provocar un deterioro en las consultas o una interrupción del servicio. Antes de realizar cambios en el clúster:</p>
<ol>
<li>Comprueba la compatibilidad de versiones entre el servidor Milvus y tu cliente SDK.</li>
<li>Comprueba el estado del clúster y de los componentes mediante <a href="/docs/es/milvus-webui.md">la interfaz web de Milvus</a> o <a href="/docs/es/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Revisa los registros del coordinador y de los trabajadores en busca de errores de nodo desconectado (<code translate="no">902</code>), canal no disponible (<code translate="no">503</code>) o límite de disco (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Problemas con la API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Los errores de API se producen durante las llamadas RPC o RESTful entre su cliente y el proxy de Milvus, y se devuelven de forma sincrónica o asincrónica.</p>
<p>En <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> expone tres campos directamente desde el servidor <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: código numérico de error de Milvus (véase <a href="#common-error-codes">«Códigos de error comunes»</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> cuando el servidor ha clasificado el fallo como una entrada no válida del solicitante (corrige la solicitud en lugar de volver a intentarla).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> cuando reintentar la misma solicitud con retardo (backoff) puede tener éxito.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Problemas de fallo de etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Pod de etcd pendiente<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>El clúster de etcd utiliza un PVC de forma predeterminada. Asegúrate de que haya un <code translate="no">StorageClass</code> válido preconfigurado en tu clúster de Kubernetes y de que los volúmenes puedan vincularse.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Fallo del pod de etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Cuando un pod de etcd se bloquee con el error « <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> », inicie sesión en el pod y elimine el archivo « <code translate="no">/bitnami/etcd/data/member_id</code> ».</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Varios pods siguen fallando mientras <code translate="no">etcd-0</code> sigue en funcionamiento<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Ejecuta los siguientes comandos si varios pods de etcd siguen fallando mientras « <code translate="no">etcd-0</code> » permanece en buen estado:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Todos los pods se bloquean<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Cuando se bloqueen todos los pods de etcd, copia el archivo <code translate="no">/bitnami/etcd/data/member/snap/db</code> y utiliza <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> para inspeccionar y hacer una copia de seguridad de la base de datos.</p>
<p>Todos los metadatos de Milvus se almacenan en el bucket « <code translate="no">key</code> ». Realiza una copia de seguridad de los datos de este bucket (no es necesario hacer una copia de seguridad de las claves bajo el prefijo « <code translate="no">by-dev/meta/session</code> ») y reinicia el StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">Conectividad de MinIO y el almacenamiento de objetos<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Los errores de almacenamiento de objetos suelen aparecer como los códigos <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) o <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Comprueba los siguientes ajustes en <code translate="no">milvus.yaml</code> (consulta <a href="/docs/es/configure_minio.md">las configuraciones relacionadas con MinIO</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> y <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> tiene por defecto el valor <code translate="no">localhost:9000</code> (anulado por la variable de entorno <code translate="no">MINIO_ADDRESS</code> ). Comprueba la resolución DNS y la accesibilidad al puerto desde cada pod de DataNode, QueryNode y StreamingNode.</li>
<li><strong>Credenciales e IAM:</strong> Comprueba <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (o <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), o configura <code translate="no">minio.useIAM: true</code> con el <code translate="no">minio.cloudProvider</code> correspondiente (<code translate="no">aws</code>, <code translate="no">gcp</code> o <code translate="no">aliyun</code>).</li>
<li><strong>TLS y bucket:</strong> Confirma que <code translate="no">minio.useSSL</code> (por defecto <code translate="no">false</code>) y <code translate="no">minio.ssl.tlsCACert</code> coincidan con tu punto final de almacenamiento de objetos, y verifica que <code translate="no">minio.bucketName</code> (por defecto <code translate="no">a-bucket</code>) exista y sea escribible con las credenciales configuradas.</li>
<li><strong>Tiempos de espera:</strong> Si las subidas de segmentos grandes o las llamadas a <code translate="no">ListObjects</code> agotan el tiempo de espera en condiciones de alta latencia, comprueba <code translate="no">minio.requestTimeoutMs</code> (por defecto, <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Códigos de error comunes<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>La tabla siguiente enumera los códigos de error del servidor Milvus 3.0 más frecuentes, verificados en <code translate="no">pkg/util/merr/errors.go</code>. Utilice <code translate="no">retriable</code> y <code translate="no">is_input_error</code> para decidir si debe reintentar la operación con un tiempo de espera o corregir la solicitud o la configuración:</p>
<table>
<thead>
<tr><th style="text-align:right">Código</th><th>Nombre del error</th><th style="text-align:center">Se puede reintentar</th><th>Causa y acción recomendada</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">No</td><td>Operación completada correctamente.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Sí</td><td>El servicio aún se está inicializando; espera a que se completen las comprobaciones de disponibilidad y vuelve a intentarlo.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Sí</td><td>No se puede acceder temporalmente al componente de destino; comprueba el estado del pod y vuelve a intentarlo.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">No</td><td>Se ha superado el límite de memoria en DataNode o QueryNode; habilita mmap, libera las colecciones no utilizadas o amplía la memoria.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Sí</td><td>La cola de solicitudes simultáneas está llena; aplica un retardo en el cliente o amplía las réplicas de Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">No</td><td>Se ha superado la cuota de disco o el límite del disco local; comprueba <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> y el espacio del volumen local.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Sí</td><td>Solicitud limitada por el limitador de cuota o de tasa; aplique un retroceso y compruebe la configuración de <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">No</td><td>Se ha alcanzado la cuota rígida o el límite de denegación forzada (por ejemplo, el nivel máximo de memoria o la cuota de disco); comprueba <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">No</td><td>Se ha superado el retraso de tick de tiempo de WAL <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (por defecto, <code translate="no">1200</code> s); comprueba el estado de Woodpecker/MQ y StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Sí</td><td>Recursos del clúster insuficientes para la operación solicitada; amplía los nodos de trabajo o vuelve a intentarlo cuando disminuya la carga.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">No</td><td>La colección no existe en la base de datos seleccionada; comprueba los nombres de la colección y de la base de datos.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">No</td><td>La colección no está cargada en memoria; llama a ` <code translate="no">load_collection()</code> ` antes de realizar búsquedas o consultas.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">No</td><td>Se ha superado el límite de colecciones; elimine las colecciones que no se utilicen o ajuste los límites.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Sí</td><td>La carga de la colección aún está en curso o se ha visto parcialmente afectada; espere a que finalice la carga e inténtelo de nuevo.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">No</td><td>Definición de esquema no válida (por ejemplo, se supera el valor predeterminado de <code translate="no">proxy.maxFieldNum</code> <code translate="no">256</code> o el valor predeterminado de <code translate="no">proxy.maxVectorFieldNum</code> <code translate="no">10</code> ).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">No</td><td>Los datos de entrada no coinciden con el esquema de la colección; haga coincidir los nombres de los campos, los tipos y las dimensiones.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">No</td><td>La partición no existe en la colección; compruebe el nombre de la partición.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">No</td><td>El grupo de recursos especificado no existe; créelo o compruebe el nombre.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">No</td><td>El canal no está disponible en StreamingNode/QueryNode; comprueba el estado de StreamingNode y WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Sí</td><td>El canal <code translate="no">tSafe</code> ha dejado de avanzar; comprueba el retraso en el consumo de StreamingNode y WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">No</td><td>QueryNode no ha podido cargar un segmento; comprueba los registros de QueryNode en busca de errores de corrupción en el almacenamiento de objetos o en los índices.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">No</td><td>A QueryNode le faltaban recursos de memoria, disco o GPU para cargar un segmento; habilita mmap o añade capacidad.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">No</td><td>El índice solicitado no existe; crea el índice antes de cargarlo o describirlo.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">No</td><td>La base de datos de destino no existe; comprueba <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">No</td><td>El nodo de trabajo se ha desconectado; comprueba los reinicios del pod, los eventos OOM y el estado de la sesión de etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">No</td><td>Fallo de E/S del almacenamiento de objetos; comprueba la conectividad con MinIO/S3 y la configuración de <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">No</td><td>Acceso denegado al almacenamiento de objetos; comprueba la política del bucket, el rol de IAM o las credenciales.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">No</td><td>El « <code translate="no">minio.bucketName</code> » configurado no existe; crea el bucket o corrige <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">No</td><td>El almacenamiento de objetos ha rechazado las credenciales; compruebe <code translate="no">minio.accessKeyID</code> y <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">No</td><td>Una sola carga útil supera los límites de almacenamiento o de solicitud; reduzca el tamaño del lote.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">No</td><td>Uno o más parámetros de la solicitud no son válidos; compruebe el mensaje de error para identificar el campo problemático.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">No</td><td>Falta un parámetro de solicitud obligatorio.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">No</td><td>La solicitud o el lote supera el límite de tamaño (por ejemplo, <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, valor predeterminado <code translate="no">-1</code> para no establecer límite, o <code translate="no">proxy.grpc.serverMaxRecvSize</code>, valor predeterminado 128 MiB); divide la solicitud en lotes más pequeños.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">No</td><td>El cliente no está autenticado; facilite credenciales válidas de <code translate="no">token</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">No</td><td>El usuario autenticado carece de los privilegios RBAC necesarios para esta operación.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">No</td><td>El campo al que se hace referencia no existe en el esquema de la colección.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">No</td><td>La solicitud de la API RESTful carece de credenciales de autenticación válidas.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">No</td><td>La importación masiva ha fallado debido a archivos de entrada con formato incorrecto o a una discrepancia en el esquema; comprueba los detalles de la tarea de importación.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">No</td><td>Fallo en la coordinación de la importación masiva por parte del servidor o en el almacenamiento; compruebe los registros de DataCoord/DataNode y el estado del almacenamiento de objetos.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">No</td><td>Ha fallado el ejecutor de funciones integrado o externo (BM25, incrustación, reordenación, analizador o PyUDF); compruebe las credenciales y los registros del proveedor de funciones.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">No</td><td>El contexto de la solicitud ha sido cancelado por el cliente o el proxy de origen.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">No</td><td>La solicitud ha superado el plazo de espera (<code translate="no">context.DeadlineExceeded</code>); aumente el tiempo de espera del cliente o compruebe la latencia del servidor antes de volver a intentarlo.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Obtener ayuda adicional<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Si aún necesitas ayuda para resolver un problema:</p>
<ul>
<li>Únete al <a href="https://discord.com/invite/8uyFbECzPX">canal de Discord de Milvus</a> para preguntar a la comunidad y al equipo de Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Crea una incidencia</a> en GitHub indicando tu versión de Milvus, el modo de implementación, el código de error y los registros pertinentes.</li>
</ul>
