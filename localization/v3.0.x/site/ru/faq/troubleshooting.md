---
id: troubleshooting.md
summary: >-
  Диагностика и устранение типичных ошибок, связанных с загрузкой Milvus 3.0,
  Woodpecker WAL, StreamingNode, памятью/mmap, RBAC, etcd, MinIO и API.
title: Устранение неполадок
---
<h1 id="Troubleshooting" class="common-anchor-header">Устранение неполадок<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>На этой странице перечислены типичные проблемы, возникающие при развертывании и эксплуатации Milvus, а также приведены диагностические команды, проверенные ключи конфигурации и справочник кодов ошибок. Проблемы, описанные на этой странице, подразделяются на следующие категории:</p>
<ul>
<li><a href="#boot-issues">Проблемы с запуском</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Проблемы с Woodpecker WAL и StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Настройка памяти, OOM и mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Проблемы с аутентификацией и RBAC</a></li>
<li><a href="#runtime-issues">Проблемы во время выполнения</a></li>
<li><a href="#api-issues">Проблемы с API</a></li>
<li><a href="#etcd-crash-issues">Проблемы со сбоями etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Подключение к MinIO и объектному хранилищу</a></li>
<li><a href="#common-error-codes">Распространенные коды ошибок</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Проблемы с загрузкой<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Ошибки загрузки, как правило, являются фатальными и приводят к завершению работы контейнера или под-системы Milvus во время инициализации. Сначала проверьте журналы запуска:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Права доступа к томам контейнера для пользователя, не являющегося root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Образы контейнеров Milvus 3.0 запускаются от имени пользователя <code translate="no">milvus:milvus</code> (не root) и записывают локальное состояние в каталог <code translate="no">/var/lib/milvus</code> (включая <code translate="no">localStorage.path</code>, который по умолчанию находится в <code translate="no">/var/lib/milvus/data/</code>). Запуск завершается с ошибкой « <code translate="no">permission denied</code> », если каталог хоста, смонтированный с помощью bind-mount, или PersistentVolume принадлежит пользователю <code translate="no">root</code>, не имеющему прав на запись для пользователя контейнера.</p>
<p>Чтобы устранить ошибки, связанные с правами доступа к томам:</p>
<ol>
<li><p>Для привязок Docker перед запуском Milvus предоставьте права владения или права на запись в каталогах данных хоста:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.7
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Для развертываний Kubernetes с помощью Helm задайте <code translate="no">securityContext.fsGroup</code> (а также <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code>, если это требуется политикой вашего кластера) в файле <code translate="no">values.yaml</code>, чтобы процесс <code translate="no">milvus</code> мог записывать в смонтированные PersistentVolumes.</p></li>
<li><p>Убедитесь, что <code translate="no">localStorage.path</code> является <strong>абсолютным</strong> путём в файловой системе (см. <a href="/docs/ru/configure_localstorage.md">«Настройки, связанные с localStorage»</a>). Milvus отказывается запускаться, если <code translate="no">localStorage.path</code> пуст или является относительным путём.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Несоответствие аутентификации etcd при запуске<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>В Milvus 3.0 по умолчанию для параметра <code translate="no">etcd.auth.enabled</code> используется значение <code translate="no">true</code>, а для параметров <code translate="no">etcd.auth.userName</code> и <code translate="no">etcd.auth.password</code> — <code translate="no">etcdadmin</code> (см. <a href="/docs/ru/configure_etcd.md">«Настройки, связанные с etcd»</a>). Если вы запускаете Milvus с подключением к внешнему кластеру etcd без включенной аутентификации или очищаете учетные данные, при этом значение параметра <code translate="no">etcd.auth.enabled</code> остаётся <code translate="no">true</code>, запуск завершится сбоем или вызовет панику со следующим сообщением:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Чтобы решить эту проблему:</p>
<ul>
<li>Если ваш внешний кластер etcd не требует аутентификации, установите значение <code translate="no">etcd.auth.enabled: false</code> в файле <code translate="no">user.yaml</code> или <code translate="no">milvus.yaml</code>.</li>
<li>Если ваш внешний кластер etcd требует аутентификации, настройте соответствующие значения <code translate="no">etcd.auth.userName</code> и <code translate="no">etcd.auth.password</code> (или переменные среды <code translate="no">etcd_auth_userName</code> и <code translate="no">etcd_auth_password</code>).</li>
<li>Встроенный etcd (<code translate="no">etcd.use.embed: true</code>) не поддерживает аутентификацию; Milvus автоматически отключает <code translate="no">etcd.auth.enabled</code>, записывая предупреждение в журнал, когда встроенный etcd активен.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Проблемы с WAL Woodpecker и StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>В Milvus 3.x в качестве облачного журнала предварительной записи (WAL) по умолчанию используется <a href="/docs/ru/woodpecker.md">Woodpecker</a>, а для обслуживания операций добавления и чтения с конца используется <code translate="no">streamingNode</code>. Подробности об архитектуре и параметрах см. в разделах <a href="/docs/ru/mqtype-overview.md">«Обзор очереди сообщений</a> » и <a href="/docs/ru/configure_streamingnode.md">«Настройки, связанные со streamingNode</a> ».</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Локальное хранилище Woodpecker не допускается в кластерном режиме<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Распределенные (кластерные) развертывания не могут совместно использовать локальную файловую систему между узлами. Запуск кластерного развертывания с <code translate="no">woodpecker.storage.type: local</code> приводит к панике при запуске со следующим сообщением:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Чтобы устранить эту ошибку:</p>
<ul>
<li>Для распределенных развертываний установите <code translate="no">woodpecker.storage.type: minio</code> (по умолчанию, с использованием объектного хранилища S3/MinIO) или <code translate="no">woodpecker.storage.type: service</code> (выделенные под-контейнеры хранилища журналов Woodpecker).</li>
<li>Для автономных развертываний с использованием <code translate="no">woodpecker.storage.type: local</code> оставьте <code translate="no">woodpecker.storage.rootPath: default</code> (который разрешается в <code translate="no">&lt;localStorage.path&gt;/wp</code>) или заранее создайте любой пользовательский каталог перед запуском.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Таймауты записи в Woodpecker и ограничения на размер сообщений<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Если при добавлении записей в WAL происходит таймаут записи или сбой:</p>
<ul>
<li>Проверьте ограничения групповой фиксации на стороне клиента: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (по умолчанию <code translate="no">2000000</code> байт / 2 МБ) ограничивает общий объем данных одного объединенного пакета добавления в WAL, а <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (по умолчанию <code translate="no">1000</code>) ограничивает количество добавлений, которые он может содержать. Пакет сбрасывается как один запрос, как только достигается любое из этих ограничений.</li>
<li>В режиме обслуживания проверяйте работоспособность под-контейнера хранилища журналов Woodpecker, доступность etcd (<code translate="no">woodpecker.meta.type: etcd</code>) и настройки таймаута клиента (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, по умолчанию <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, по умолчанию <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, по умолчанию <code translate="no">3</code>).</li>
<li>Проверьте нагрузку на уплотнение хранилища журналов, если объем хранилища увеличивается или уплотнение завершается сбоем (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, по умолчанию <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, по умолчанию <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Проблемы с подключением к StreamingNode и задержки в обработке тиков времени<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Ошибки с кодами <code translate="no">11</code> (<code translate="no">time tick long delay</code>) или <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) указывают на то, что узел <code translate="no">streamingNode</code> не может добавлять записи в WAL или обновлять временные метки канала:</p>
<ol>
<li>Проверьте журналы подсистем <code translate="no">streamingNode</code> и убедитесь, что порт <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) доступен из подсистем Proxy и QueryNode.</li>
<li>Убедитесь, что ограничения на размер сообщений gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> и <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, по умолчанию для обоих значений установлено <code translate="no">268435456</code> байт / 256 MiB) соответствуют вашей рабочей нагрузке и настройкам Proxy.</li>
<li>Проверьте работоспособность балансировщика WAL в журналах и проанализируйте параметры <code translate="no">streaming.walBalancer.*</code> (см. <a href="/docs/ru/configure_streaming.md">конфигурации, связанные с потоковой передачей</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Настройка памяти, OOM и mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>Прекращение работы из-за нехватки памяти (<code translate="no">OOMKilled</code> в Kubernetes), код ошибки <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) или код ошибки <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) возникают, когда загруженные коллекции превышают объем доступной оперативной памяти QueryNode или DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Включение отображения памяти (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>В Milvus 3.0 значения <code translate="no">queryNode.mmap.vectorField</code> и <code translate="no">queryNode.mmap.jsonShredding</code> по умолчанию установлены на <code translate="no">true</code>, а <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code> и <code translate="no">queryNode.mmap.growingMmapEnabled</code> — на <code translate="no">false</code> (см. <a href="/docs/ru/configure_querynode.md">«Настройки, связанные с queryNode»</a> и <a href="/docs/ru/mmap.md">«Использование mmap»</a>).</p>
<p>Чтобы уменьшить потребление оперативной памяти QueryNode:</p>
<ul>
<li>Включите mmap для дополнительных типов данных в файле <code translate="no">milvus.yaml</code> (или для каждой коллекции/поля через свойства коллекции):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (это уменьшает объем ОЗУ, занимаемый растущими сегментами, за счет увеличения задержки запросов к незапечатанным данным)</li>
</ul></li>
<li>Контролируйте емкость локального диска на узлах QueryNode при включенной функции mmap: значение по умолчанию для параметра « <code translate="no">queryNode.maxDiskUsagePercentage</code> » — <code translate="no">95</code>, а для параметра « <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> » — <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Отказы из-за превышения квоты и защиты памяти<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>В Milvus 3.0 значения <code translate="no">quotaAndLimits.enabled</code> и <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> по умолчанию равны <code translate="no">true</code> (см. <a href="/docs/ru/configure_quotaandlimits.md">настройки, связанные с quotaAndLimits</a>):</p>
<ul>
<li>Записи ограничиваются, когда загрузка памяти DataNode или QueryNode превышает <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>), и отклоняются с кодом <code translate="no">3</code> или <code translate="no">9</code> при превышении <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Отклоняются отдельные запросы на вставку или обновление, размер которых превышает <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (по умолчанию <code translate="no">-1</code>, что означает отсутствие ограничения по размеру; см. <a href="/docs/ru/configure_quotaandlimits.md">настройки, связанные с quotaAndLimits</a>) или <code translate="no">proxy.grpc.serverMaxRecvSize</code> (по умолчанию <code translate="no">134217728</code> байт / 128 MiB; см. <a href="/docs/ru/configure_proxy.md">настройки, связанные с прокси</a>). В стандартных развёртываниях Milvus 3.0 эффективным ограничением на один запрос является значение <code translate="no">proxy.grpc.serverMaxRecvSize</code>. Разбивайте большие загрузки на более мелкие партии или используйте массовый импорт.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Проблемы с аутентификацией и RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>См. разделы <a href="/docs/ru/authenticate.md">«Аутентификация доступа пользователей</a> » и <a href="/docs/ru/rbac.md">«Включение RBAC»</a> для получения подробной информации о настройке.</p>
<ul>
<li><strong>Запросы клиентов завершаются с ошибкой с кодом « <code translate="no">1400</code> » (<code translate="no">not authenticated</code>) или « <code translate="no">1800</code> » (<code translate="no">user hasn't authenticated</code>):</strong> если значение параметра « <code translate="no">common.security.authorizationEnabled</code> » равно « <code translate="no">true</code> » (по умолчанию <code translate="no">false</code>; см. <a href="/docs/ru/configure_common.md">раздел «Настройки, связанные с общими параметрами»</a>), при инициализации параметра « <code translate="no">MilvusClient</code> » укажите действительный параметр « <code translate="no">token</code> » (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>). По умолчанию встроенный пароль пользователя root равен « <code translate="no">common.security.defaultRootPassword</code> » (<code translate="no">Milvus</code>) до момента его смены.</li>
<li><strong>Запросы клиента завершаются с ошибкой с кодом <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> убедитесь, что пользователю назначена роль с необходимыми привилегиями доступа к кластеру, базе данных или коллекции. Проверьте <code translate="no">common.security.enablePublicPrivilege</code> (по умолчанию <code translate="no">true</code>), если используются общедоступные права доступа по ролям.</li>
<li><strong>Конечные точки управления на порту <code translate="no">9091</code> возвращают <code translate="no">401</code> или <code translate="no">403</code>:</strong> когда <code translate="no">common.security.adminAuthEnabled</code> — это <code translate="no">true</code> (по умолчанию <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> и веб-консоль требуют базовой аутентификации HTTP в формате <code translate="no">root</code>, а запросы без заголовков <code translate="no">Origin</code> или Fetch Metadata должны содержать <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Проблемы во время выполнения<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Ошибки, возникающие во время выполнения, могут привести к снижению качества запросов или прерыванию работы сервиса. Перед внесением изменений в кластер:</p>
<ol>
<li>Убедитесь в совместимости версий сервера Milvus и вашего клиента SDK.</li>
<li>Проверьте состояние кластера и компонентов с помощью <a href="/docs/ru/milvus-webui.md">веб-интерфейса Milvus</a> или <a href="/docs/ru/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Просмотрите журналы координатора и рабочих узлов на наличие ошибок, связанных с отключением узла (<code translate="no">902</code>), недоступностью канала (<code translate="no">503</code>) или превышением лимита дискового пространства (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Проблемы с API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Ошибки API возникают во время RPC- или RESTful-вызовов между вашим клиентом и Milvus Proxy и возвращаются синхронно или асинхронно.</p>
<p>В <code translate="no">pymilvus</code> и <code translate="no">MilvusException</code> предоставляются три поля, полученные непосредственно с сервера <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: числовой код ошибки Milvus (см. <a href="#common-error-codes">«Распространённые коды ошибок»</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code>, когда сервер классифицировал сбой как неверный ввод вызывающего (исправьте запрос, а не повторяйте его).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> — повторная отправка того же запроса с задержкой может завершиться успешно.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Проблемы, связанные со сбоем etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Под etcd находится в состоянии ожидания<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>Кластер etcd по умолчанию использует PVC. Убедитесь, что в вашем кластере Kubernetes предварительно настроен действительный <code translate="no">StorageClass</code> и что тома могут привязываться.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Сбой под etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Если под etcd аварийно завершил работу с ошибкой « <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> », войдите в под и удалите файл « <code translate="no">/bitnami/etcd/data/member_id</code> ».</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Несколько подов продолжают выходить из строя, хотя <code translate="no">etcd-0</code> по-прежнему работает<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Выполните следующие команды, если несколько подов etcd продолжают выходить из строя, в то время как <code translate="no">etcd-0</code> остаётся работоспособным:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Все поды выходят из строя<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Если все поды etcd выходят из строя, скопируйте файл <code translate="no">/bitnami/etcd/data/member/snap/db</code> и воспользуйтесь <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> для просмотра и резервного копирования базы данных.</p>
<p>Все метаданные Milvus хранятся в корзине <code translate="no">key</code>. Сделайте резервную копию данных в этой корзине (ключи с префиксом <code translate="no">by-dev/meta/session</code> резервировать не нужно) и сбросьте StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">Подключение к MinIO и объектному хранилищу<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Ошибки объектного хранилища обычно отображаются в виде кодов <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) или <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Проверьте следующие настройки в файле <code translate="no">milvus.yaml</code> (см. <a href="/docs/ru/configure_minio.md">«Конфигурации, связанные с MinIO»</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> и <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> по умолчанию установлено значение <code translate="no">localhost:9000</code> (переопределяется переменной среды <code translate="no">MINIO_ADDRESS</code> ). Проверьте разрешение DNS и доступность порта из каждого под-узла DataNode, QueryNode и StreamingNode.</li>
<li><strong>Учетные данные и IAM:</strong> проверьте <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (или <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>) либо задайте <code translate="no">minio.useIAM: true</code> с соответствующим <code translate="no">minio.cloudProvider</code> (<code translate="no">aws</code>, <code translate="no">gcp</code> или <code translate="no">aliyun</code>).</li>
<li><strong>TLS и корзина:</strong> убедитесь, что <code translate="no">minio.useSSL</code> (по умолчанию <code translate="no">false</code>) и <code translate="no">minio.ssl.tlsCACert</code> соответствуют конечной точке вашего хранилища объектов, а также проверьте, что <code translate="no">minio.bucketName</code> (по умолчанию <code translate="no">a-bucket</code>) существует и доступен для записи с помощью настроенных учетных данных.</li>
<li><strong>Таймауты:</strong> если при высокой задержке происходит таймаут при загрузке больших сегментов или при вызовах <code translate="no">ListObjects</code>, проверьте значение параметра <code translate="no">minio.requestTimeoutMs</code> (по умолчанию <code translate="no">10000</code> мс).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Распространённые коды ошибок<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>В таблице ниже приведены часто встречающиеся коды ошибок сервера Milvus 3.0, проверенные на сайте <code translate="no">pkg/util/merr/errors.go</code>. Используйте <code translate="no">retriable</code> и <code translate="no">is_input_error</code>, чтобы решить, следует ли повторить попытку с отсрочкой или исправить запрос/конфигурацию:</p>
<table>
<thead>
<tr><th style="text-align:right">Код</th><th>Название ошибки</th><th style="text-align:center">Возможно повторное выполнение</th><th>Причина и рекомендуемые действия</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">Нет</td><td>Операция завершена успешно.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Да</td><td>Служба все еще инициализируется; дождитесь запросов на готовность и повторите попытку.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Да</td><td>Целевой компонент временно недоступен; проверьте работоспособность под и повторите попытку.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">Нет</td><td>Превышен лимит памяти на DataNode или QueryNode; включите mmap, освободите неиспользуемые коллекции или масштабируйте объем памяти.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Да</td><td>Очередь одновременных запросов переполнена; примените отсрочку для клиента или масштабируйте реплики Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">Нет</td><td>Превышена квота диска или ограничение локального диска; проверьте <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> и пространство на локальном томе.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Да</td><td>Запрос ограничен квотой или ограничителем скорости; уменьшите интенсивность запросов и проверьте настройки <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">Нет</td><td>Достигнут жесткий лимит квоты или ограничение принудительного отказа (например, верхний порог загрузки памяти или квота диска); проверьте <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">Нет</td><td>Превышено задержку временного тика WAL <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (по умолчанию <code translate="no">1200</code> с); проверьте работоспособность Woodpecker/MQ и StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Да</td><td>Недостаточно ресурсов кластера для выполнения запрошенной операции; увеличьте количество рабочих узлов или повторите попытку после снижения нагрузки.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">Нет</td><td>Коллекция не существует в выбранной базе данных; проверьте имена коллекции и базы данных.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">Нет</td><td>Коллекция не загружена в память; перед поиском или запросом вызовите ` <code translate="no">load_collection()</code> `.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">Нет</td><td>Превышено ограничение на количество коллекций; удалите неиспользуемые коллекции или скорректируйте ограничения.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Да</td><td>Загрузка коллекции все еще продолжается или частично прервана; дождитесь завершения загрузки и повторите попытку.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">Нет</td><td>Недопустимое определение схемы (например, превышение значения по умолчанию <code translate="no">proxy.maxFieldNum</code> <code translate="no">256</code> или <code translate="no">proxy.maxVectorFieldNum</code> <code translate="no">10</code> ).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">Нет</td><td>Входные данные не соответствуют схеме коллекции; приведите в соответствие имена полей, типы и измерения.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">Нет</td><td>Партиция отсутствует в коллекции; проверьте имя партиции.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">Нет</td><td>Указанная группа ресурсов не существует; создайте её или проверьте имя.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">Нет</td><td>Канал недоступен на StreamingNode/QueryNode; проверьте работоспособность StreamingNode и WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Да</td><td>Канал <code translate="no">tSafe</code> перестал продвигаться; проверьте задержку потребления данных на StreamingNode и в WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">Нет</td><td>QueryNode не смог загрузить сегмент; проверьте журналы QueryNode на наличие ошибок, связанных с хранилищем объектов или повреждением индекса.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">Нет</td><td>QueryNode не хватило памяти, дискового пространства или ресурсов GPU для загрузки сегмента; включите mmap или увеличьте емкость.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">Нет</td><td>Запрашиваемый индекс не существует; создайте индекс перед его загрузкой или описанием.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">Нет</td><td>Целевая база данных отсутствует; проверьте файл <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">Нет</td><td>Рабочий узел перешел в автономный режим; проверьте перезапуски под, события OOM и работоспособность сеанса etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">Нет</td><td>Сбой ввода-вывода объектного хранилища; проверьте подключение к MinIO/S3 и конфигурацию <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">Нет</td><td>Доступ к объектному хранилищу запрещён; проверьте политику корзины, роль IAM или учётные данные.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">Нет</td><td>Настроенный контейнер <code translate="no">minio.bucketName</code> не существует; создайте контейнер или исправьте ошибку <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">Нет</td><td>Хранилище объектов отклонило учетные данные; проверьте <code translate="no">minio.accessKeyID</code> и <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">Нет</td><td>Размер отдельного полезного груза превышает ограничения хранилища/запроса; уменьшите размер пакета.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">Нет</td><td>Один или несколько параметров запроса неверны; проверьте сообщение об ошибке, чтобы определить поле, вызвавшее ошибку.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">Нет</td><td>Отсутствует обязательный параметр запроса.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">Нет</td><td>Размер запроса или пакета превышает ограничение (например, <code translate="no">quotaAndLimits.limits.maxInsertSize</code>(по умолчанию <code translate="no">-1</code> для отсутствия ограничения) или <code translate="no">proxy.grpc.serverMaxRecvSize</code>(по умолчанию 128 MiB); разделите запрос на более мелкие пакеты.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">Нет</td><td>Клиент не прошел аутентификацию; укажите действительные учетные данные <code translate="no">token</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">Нет</td><td>У аутентифицированного пользователя отсутствуют необходимые привилегии RBAC для этой операции.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">Нет</td><td>Указанное поле отсутствует в схеме коллекции.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">Нет</td><td>В запросе RESTful API отсутствуют действительные учетные данные для аутентификации.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">Нет</td><td>Массовый импорт завершился сбоем из-за некорректного формата входных файлов или несоответствия схемы; проверьте детали задания импорта.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">Нет</td><td>Сбой оркестрации массового импорта на стороне сервера или сбой хранилища; проверьте журналы DataCoord/DataNode и работоспособность объектного хранилища.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">Нет</td><td>Сбой в работе встроенного или внешнего исполнителя функций (BM25, встраивание, переранжирование, анализатор или PyUDF); проверьте учетные данные поставщика функций и журналы.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">Нет</td><td>Контекст запроса был отменен клиентом или вышестоящим прокси-сервером.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">Нет</td><td>Запрос превысил лимит времени (<code translate="no">context.DeadlineExceeded</code>); перед повторной попыткой увеличьте таймаут клиента или проверьте задержку на сервере.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Получить дополнительную помощь<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Если вам по-прежнему нужна помощь в решении проблемы:</p>
<ul>
<li>Присоединяйтесь к <a href="https://discord.com/invite/8uyFbECzPX">каналу Milvus в Discord</a>, чтобы задать вопрос сообществу и команде Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Создайте заявку</a> на GitHub, указав версию Milvus, режим развертывания, код ошибки и соответствующие логи.</li>
</ul>
