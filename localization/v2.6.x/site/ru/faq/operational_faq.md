---
id: operational_faq.md
summary: Найдите ответы на часто задаваемые вопросы об операциях в Milvus.
title: Часто задаваемые вопросы по эксплуатации
---
<h1 id="Operational-FAQ" class="common-anchor-header">Часто задаваемые вопросы по эксплуатации<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">Что такое делегатор QueryNode и в чем заключаются его обязанности?</h4><p>При загрузке коллекции QueryNode подписывается на каналы DML для получения сообщений о вставке и удалении, поступающих из очереди сообщений. QueryNode, подписанный на эти каналы (именуемый делегатором), отвечает за:</p>
<ul>
<li>Управление растущими сегментами, требующими дополнительной памяти из-за непрерывных операций вставки.</li>
<li>Прием сообщений об удалении и передачу их другим узлам QueryNode, хранящим соответствующие сегменты.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Как определить узлы-делегаторы для коллекции?</h4><p>Используйте Birdwatcher.</p>
<p>Установите Birdwatcher, следуя <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">этой инструкции</a>, затем выполните следующую команду:</p>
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
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Какие параметры можно настроить, если использование памяти узлами запросов неравномерно?</h4><p>Иногда объем памяти узлов запросов варьируется, поскольку некоторые из них действуют как делегаторы, используя больше оперативной памяти. Если объем памяти делегатора высок, настройте параметр queryCoord.delegatorMemoryOverloadFactor, чтобы перенести запечатанные сегменты на другие узлы и уменьшить использование оперативной памяти.</p>
<ul>
<li>Значение по умолчанию — 0,1.</li>
<li>Увеличение этого значения (например, до 0,3 или выше) приведёт к тому, что система перенесёт больше запечатанных сегментов с перегруженного делегатора на другие узлы запросов (QueryNodes), что поможет сбалансировать использование памяти. Также можно попробовать увеличить значение до 1, что означает, что на узлы-делегаторы не будут загружаться никакие запечатанные сегменты.</li>
</ul>
<p>Если вы не хотите перезапускать кластер, вы можете изменить конфигурацию Milvus с помощью birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Как настроить параметр shard_num для коллекции?</h4><p>В качестве лучшей практики для коллекции с векторами размером 768 рекомендуется использовать не менее 1 шарда на ~100 миллионов векторов. Для сценариев с интенсивной записью используйте 4 шарда на ~100 миллионов векторов.</p>
<p>Например, если у вас 100 миллионов векторов, используйте 1–4 шарда. Если у вас 500 миллионов векторов, используйте 5–10 шардов.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Что делать, если не удалось загрузить образ Milvus для Docker с Docker Hub?</h4><p>Если у вас не получилось загрузить образ Milvus для Docker с Docker Hub, попробуйте добавить другие зеркала реестра.</p>
<p>Пользователи из материкового Китая могут добавить URL «https://registry.docker-cn.com» в массив registry-mirrors в файле <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Является ли Docker единственным способом установки и запуска Milvus?</h4><p>Docker — это эффективный способ развертывания Milvus, но не единственный. Вы также можете развернуть Milvus из исходного кода. Для этого требуется Ubuntu (версии 18.04 или выше) или CentOS (версии 7 или выше). Дополнительную информацию см. в разделе <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">«Сборка Milvus из исходного кода</a> ».</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Какие основные факторы влияют на показатель recall?</h4><p>На коэффициент восстановления влияют в основном тип индекса и параметры поиска.</p>
<p>Для индекса FLAT Milvus выполняет исчерпывающее сканирование коллекции, обеспечивая 100% возвращаемость.</p>
<p>Для индексов IVF параметр nprobe определяет объем поиска в коллекции. Увеличение значения nprobe повышает долю просканированных векторов и коэффициент полноты, но снижает производительность запросов.</p>
<p>Для индекса HNSW параметр ef определяет ширину поиска по графу. Увеличение значения ef увеличивает количество точек, просматриваемых на графе, и коэффициент полноты, но снижает производительность запросов.</p>
<p>Дополнительную информацию см. в разделе <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">«Векторная индексация</a>».</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Почему мои изменения в конфигурационных файлах не вступили в силу?</h4><p>Milvus не поддерживает изменение конфигурационных файлов во время работы. Чтобы изменения в конфигурационных файлах вступили в силу, необходимо перезапустить Milvus Docker.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Как узнать, успешно ли запустился Milvus?</h4><p>Если Milvus запущен с помощью Docker Compose, выполните команду ` <code translate="no">docker ps</code> `, чтобы увидеть, сколько контейнеров Docker запущено, и проверить, правильно ли запустились службы Milvus.</p>
<p>В случае автономной версии Milvus вы должны увидеть как минимум три работающих контейнера Docker: один из них — это служба Milvus, а два других — службы управления etcd и хранения данных. Дополнительную информацию см. в разделе <a href="/docs/ru/v2.6.x/install_standalone-docker.md">«Установка автономной версии Milvus</a>».</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Почему время в файлах журналов отличается от системного времени?</h4><p>Разница во времени обычно связана с тем, что хост-машина не использует всемирное координированное время (UTC).</p>
<p>Файлы журналов внутри образа Docker по умолчанию используют UTC. Если ваш хост-компьютер не использует UTC, может возникнуть эта проблема.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Как узнать, поддерживает ли мой процессор Milvus?</h4><p>Вычислительные операции Milvus зависят от поддержки процессором набора расширений SIMD (Single Instruction, Multiple Data). Поддержка процессором набора расширений SIMD имеет решающее значение для построения индекса и векторного поиска по сходству в Milvus. Убедитесь, что ваш процессор поддерживает хотя бы один из следующих наборов инструкций SIMD:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Выполните команду lscpu, чтобы проверить, поддерживает ли ваш процессор вышеупомянутые наборы инструкций SIMD:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Почему при запуске Milvus выдает сообщение « <code translate="no">illegal instruction</code> »?</h4><p>Для работы Milvus необходимо, чтобы ваш процессор поддерживал один из наборов SIMD-инструкций: SSE4.2, AVX, AVX2 или AVX512. Процессор должен поддерживать хотя бы один из них, чтобы обеспечить нормальную работу Milvus. Ошибка « <code translate="no">illegal instruction</code> », возникающая при запуске, означает, что ваш процессор не поддерживает ни один из четырех вышеупомянутых наборов инструкций.</p>
<p>См. раздел <a href="/docs/ru/v2.6.x/prerequisite-docker.md">«Поддержка наборов инструкций SIMD процессором</a>».</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Можно ли установить Milvus в Windows?</h4><p>Да. Вы можете установить Milvus в Windows либо путем компиляции исходного кода, либо с помощью бинарного пакета.</p>
<p>См. раздел <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">«Запуск Milvus в Windows»</a>, чтобы узнать, как установить Milvus в Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">При установке pymilvus в Windows возникла ошибка. Что делать?</h4><p>Попробуйте использовать следующую команду, чтобы обновить pymilvus до последней версии.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Можно ли развернуть Milvus в автономном режиме?</h4><p>Да. Вы можете установить Milvus в автономной среде. Дополнительную информацию см. в разделе <a href="/docs/ru/v2.6.x/install_offline-helm.md">«Установка Milvus в автономном режиме</a> ».</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Где можно найти журналы, генерируемые Milvus?</h4><p>По умолчанию журнал Milvus выводится в stderr (стандартный вывод ошибок) и stderr (стандартный вывод ошибок), однако мы настоятельно рекомендуем перенаправлять журнал в постоянный том в производственной среде. Для этого обновите строку « <code translate="no">log.file.rootPath</code> » в <strong>файле milvus.yaml</strong>. А если вы развертываете Milvus с помощью диаграммы « <code translate="no">milvus-helm</code> », вам также необходимо сначала включить сохранение журналов с помощью команды « <code translate="no">--set log.persistence.enabled=true</code> ».</p>
<p>Если вы не изменили конфигурацию, найти журнал можно с помощью команд `kubectl logs <pod-name> ` или `docker logs CONTAINER`.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">Можно ли создать индекс для сегмента до вставки данных в него?</h4><p>Да, можно. Однако мы рекомендуем вставлять данные партиями, каждая из которых не должна превышать 256 МБ, перед индексированием каждого сегмента.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Можно ли совместно использовать один экземпляр etcd для нескольких экземпляров Milvus?</h4><p>Да, можно совместно использовать один экземпляр etcd для нескольких экземпляров Milvus. Для этого перед запуском каждого экземпляра Milvus необходимо в конфигурационных файлах каждого из них изменить значение параметра <code translate="no">etcd.rootPath</code> на отдельное значение для каждого экземпляра Milvus.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">Можно ли использовать один экземпляр Pulsar для нескольких экземпляров Milvus?</h4><p>Да, можно совместно использовать один экземпляр Pulsar для нескольких экземпляров Milvus. Для этого можно</p>
<ul>
<li>Если на вашем экземпляре Pulsar включена многопользовательская поддержка, рассмотрите возможность выделения отдельного арендатора или пространства имён для каждого экземпляра Milvus. Для этого перед запуском вам необходимо изменить значения параметров ` <code translate="no">pulsar.tenant</code> ` или ` <code translate="no">pulsar.namespace</code> ` в конфигурационных файлах ваших экземпляров Milvus, указав уникальное значение для каждого из них.</li>
<li>Если вы не планируете включать многопользовательский режим на вашем экземпляре Pulsar, рассмотрите возможность изменения значения <code translate="no">msgChannel.chanNamePrefix.cluster</code> в конфигурационных файлах ваших экземпляров Milvus на уникальное значение для каждого из них перед их запуском.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">Можно ли использовать один экземпляр MinIO совместно с несколькими экземплярами Milvus?</h4><p>Да, можно использовать один экземпляр MinIO для нескольких экземпляров Milvus. Для этого необходимо изменить значение параметра ` <code translate="no">minio.rootPath</code> ` в конфигурационных файлах каждого экземпляра Milvus, присвоив ему уникальное значение, прежде чем запускать их.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Как устранить ошибку « <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> »?</h4><p>Сообщение об ошибке « <code translate="no">Illegal uri [example.db]</code> » указывает на то, что вы пытаетесь подключиться к Milvus Lite с помощью более ранней версии PyMilvus, которая не поддерживает этот тип подключения. Чтобы решить эту проблему, обновите установку PyMilvus как минимум до версии 2.4.2, которая включает поддержку подключения к Milvus Lite.</p>
<p>Вы можете обновить PyMilvus с помощью следующей команды:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Почему я получаю меньше результатов, чем указано в параметре « <code translate="no">limit</code> » в моем поиске/запросе?</h4><p>Существует несколько причин, по которым вы можете получить меньше результатов, чем указано в параметре « <code translate="no">limit</code> »:</p>
<ul>
<li><p><strong>Ограниченный объем данных</strong>: в коллекции может не хватать сущностей для удовлетворения запрошенного вами ограничения. Если общее количество сущностей в коллекции меньше установленного предела, вы, естественно, получите меньше результатов.</p></li>
<li><p><strong>Дубликаты первичных ключей</strong>: результаты поиска или запроса могут содержать меньше уникальных первичных ключей, чем запрашивалось, если несколько сущностей имеют один и тот же ключ. См. раздел <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">«Как определить сущности с дубликатами первичных ключей?</a>».</p></li>
<li><p><strong>Недостаточное количество совпадений</strong>: ваши выражения фильтрации поиска могут быть слишком строгими, в результате чего количество сущностей, соответствующих порогу сходства, будет меньше. Если условия, заданные для поиска, слишком ограничивающие, количество соответствующих сущностей будет недостаточным, что приведет к меньшему количеству результатов, чем ожидалось.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Как определить сущности с дублирующимися первичными ключами?</h4><p>В результатах запросов и векторного поиска могут быть пропущены сущности, имеющие общий первичный ключ. Даже при увеличении лимита поиска или пролистывании результатов запроса с помощью итератора запросов дубликаты записей могут остаться незамеченными.</p>
<p>Для проверки всей коллекции используйте совместимый <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">коннектор Milvus Spark</a>. Сначала протестируйте сканирование с той же версией Milvus, версией коннектора и конфигурацией хранилища. Вставьте две строки, имеющие общий первичный ключ и различающиеся по другому полю, и убедитесь, что сканирование возвращает обе строки.</p>
<p>Сканируйте целевую коллекцию в DataFrame Spark. Сгруппируйте строки по первичному ключу, сохраните ключи, количество которых превышает единицу, и объедините эти ключи обратно в тот же DataFrame, чтобы извлечь соответствующие строки. Если вы не можете убедиться, что сканирование охватывает записи, которые вы хотите проверить, рассматривайте результаты как частичный перечень.</p>
<p>Примеры интеграции см. в разделе <a href="/docs/ru/v2.6.x/integrate_with_spark.md">«Использование Apache Spark с Milvus</a>».</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. В чём причина этой ошибки и как её устранить?</h4><p>Эта ошибка возникает при попытке использовать Milvus Lite на платформе Windows. Milvus Lite в первую очередь разработан для сред Linux и может не иметь встроенной поддержки Windows.</p>
<p>Решением является использование среды Linux:</p>
<ul>
<li>Используйте операционную систему на базе Linux или виртуальную машину для запуска Milvus Lite.</li>
<li>Такой подход обеспечит совместимость с зависимостями и функциональностью библиотеки.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Что такое ошибки «длина превышает максимальную длину» в Milvus, как их понять и устранить?</h4><p>Ошибки «Длина превышает максимальную длину» в Milvus возникают, когда размер элемента данных превышает максимально допустимый размер для коллекции или поля. Вот несколько примеров и пояснений:</p>
<ul>
<li><p>Ошибка поля JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Ошибка длины строки: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Ошибка поля VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Чтобы понять и устранить эти ошибки:</p>
<ul>
<li>Следует помнить, что в Python <code translate="no">len(str)</code> представляет собой количество символов, а не размер в байтах.</li>
<li>Для строковых типов данных, таких как VARCHAR и JSON, используйте <code translate="no">len(bytes(str, encoding='utf-8'))</code> для определения фактического размера в байтах, который Milvus использует для параметра «max-length».</li>
</ul>
<p>Пример на Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. В чем причина этой ошибки и как её устранить?</h4><p>Эта ошибка указывает на то, что вы пытаетесь подключиться к Milvus Lite с помощью более ранней версии pymilvus, которая не поддерживает эту функцию. Чтобы устранить эту проблему, обновите установку pymilvus как минимум до версии 2.4.2. Эта версия поддерживает подключение к Milvus Lite. Для обновления используйте следующую команду:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Остались вопросы?</h4><p>Вы можете:</p>
<ul>
<li>Посетите страницу <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> на GitHub. Не стесняйтесь задавать вопросы, делиться идеями и помогать другим.</li>
<li>Присоединяйтесь к нашему <a href="https://discuss.milvus.io/">форуму Milvus</a> или <a href="https://discord.com/invite/8uyFbECzPX">каналу Discord</a>, чтобы получить поддержку и пообщаться с нашим сообществом разработчиков открытого программного обеспечения.</li>
</ul>
