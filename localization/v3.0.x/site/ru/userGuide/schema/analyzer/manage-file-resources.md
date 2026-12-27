---
id: manage-file-resources.md
title: Управление файловыми ресурсами
summary: >-
  Регистрируйте и управляйте файлами внешних словарей, которые текстовые
  анализаторы Milvus могут загружать во время выполнения.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Управление файловыми ресурсами<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>Файловый ресурс</strong> — это зарегистрированная на сервере ссылка на внешний файл словаря, который используется текстовыми анализаторами во время выполнения. В Milvus 3.0 четыре компонента анализатора могут загружать свои словари из файлового ресурса вместо встроенного массива:</p>
<table>
   <tr>
     <th><p><strong>Компонент анализатора</strong></p></th>
     <th><p><strong>Параметр, принимающий файловый ресурс</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/ru/jieba-tokenizer.md">Токенизатор Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ru/stop-filter.md">Фильтр стоп-слов</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ru/decompounder-filter.md">Фильтр декомпозиции сложных слов</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ru/synonym-filter.md">Фильтр синонимов</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Файловые ресурсы решают две практические проблемы, связанные с встроенными массивами словарей:</p>
<ul>
<li><p>Реальные словари имеют большой размер. Китайский словарь Jieba может содержать десятки тысяч строк; таблицы синонимов обычно состоят из тысяч правил. Встраивание их в конфигурацию анализатора нецелесообразно.</p></li>
<li><p>Один и тот же словарь обычно используется во всех коллекциях. Если зарегистрировать его один раз, а затем ссылаться на него по имени, это позволяет сохранить компактность схем и сводить обновление словаря к одной операции.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Типы файловых ресурсов<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus поддерживает два типа файловых ресурсов с разными функциями управления:</p>
<table>
   <tr>
     <th><p><strong>Тип</strong></p></th>
     <th><p><strong>Местоположение файла</strong></p></th>
     <th><p><strong>Кто управляет файлом</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Удаленное</strong></p></td>
     <td><p>В хранилище объектов (MinIO / S3 / GCS / Azure), которое уже настроено для использования вашим кластером Milvus</p></td>
     <td><p>Milvus через клиентские API <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Рекомендуется для большинства развертываний.</p></td>
   </tr>
   <tr>
     <td><p><strong>Локальный</strong></p></td>
     <td><p>По одному и тому же абсолютному пути в локальной файловой системе каждого компонента Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>Вы — самостоятельно монтируете файл, например, через том Kubernetes</p></td>
     <td><p>Сценарии с открытым исходным кодом / самостоятельным хостингом, в которых вы предпочитаете управлять файлами словарей вне Milvus.</p></td>
   </tr>
</table>
<p>Далее на этой странице рассмотрены оба типа, начиная с более распространённого — удалённого.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Допустимые каталоги и ограничения по размеру<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>В Milvus 3.0.8 введены ограничения доступа, которые применяются к <strong>вновь создаваемым</strong> ресурсам и словарям анализаторов:</p>
<table>
   <tr>
     <th><p><strong>Что вы размещаете</strong></p></th>
     <th><p><strong>Где это должно находиться по умолчанию</strong></p></th>
     <th><p><strong>Настраивается с помощью</strong></p></th>
   </tr>
   <tr>
     <td><p>Удаленные файловые ресурсы (зарегистрированные объекты)</p></td>
     <td><p>Ключи объектов, начинающиеся с <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — например <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (полный префикс ключа объекта; если поле пустое, используется корень хранилища плюс <code translate="no">file_resource</code>; требуется перезапуск)</p></td>
   </tr>
   <tr>
     <td><p>Файловые ресурсы в развёртываниях на локальном диске</p></td>
     <td><p>Абсолютные пути в каталоге <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (по умолчанию <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (абсолютный каталог; локальные пути запросов могут быть относительными по отношению к нему)</p></td>
   </tr>
   <tr>
     <td><p>Локальные словари анализатора (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Пути в каталоге <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (по умолчанию <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (абсолютный каталог; относительные пути к словарям присоединяются к нему; требуется перезапуск)</p></td>
   </tr>
</table>
<p>Ограничения по размеру, по умолчанию для обоих значений установлено <strong>64 MiB</strong>:</p>
<ul>
<li>Зарегистрированные файловые ресурсы: <code translate="no">common.fileResource.maxFileSize</code> (по умолчанию <code translate="no">64m</code>). Milvus считывает объект во время <code translate="no">add_file_resource</code> и отклоняет файлы большего размера.</li>
<li>Словари анализаторов: <code translate="no">function.analyzer.max_dict_size</code> (по умолчанию <code translate="no">67108864</code> байт), применяются при загрузке словаря новым или измененным анализатором.</li>
</ul>
<p>Правила совместимости: <strong>существующие регистрации и схемы не проверяются заново.</strong> Ресурсы, зарегистрированные до установления границы, продолжают работать, а пути к словарям, определённые при создании <strong>схемы</strong>, сохраняются, поэтому схемы, созданные ранее, не перенацеливаются, если вы позже измените базовые каталоги. Изменения в <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> и <code translate="no">function.analyzer.max_dict_size</code> требуют перезапуска.</p>
<h2 id="Prerequisites" class="common-anchor-header">Необходимые условия<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Для <strong>удалённых</strong> файловых ресурсов ваше развёртывание Milvus должно быть настроено с использованием хранилища объектов. В большинстве случаев это уже сделано — проверьте раздел <code translate="no">minio:</code> в файле <code translate="no">milvus.yaml</code> (или соответствующие значения в диаграмме Helm). Обратите внимание на значения <code translate="no">bucketName</code> и <code translate="no">rootPath</code>; они понадобятся вам при регистрации файловых ресурсов. При новой регистрации объект должен быть размещён под разрешённым префиксом ключа объекта — по умолчанию это корневой каталог хранилища плюс <code translate="no">file_resource/</code> (см. <a href="#allowed-directories-and-size-limits">«Разрешённые каталоги и ограничения по размеру</a>»).</p></li>
<li><p>Для <strong>локальных</strong> файловых ресурсов необходимо обеспечить возможность размещения файлов в каждом поде/контейнере Milvus по одному и тому же абсолютному пути. Способ реализации зависит от вашей конфигурации развертывания (привязанный монтируемый раздел, том на основе ConfigMap, контейнер инициализации и т. д.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Регистрация удалённого файлового ресурса<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Регистрация удалённого файлового ресурса представляет собой рабочий процесс, состоящий из трёх этапов: <strong>загрузка</strong> файла в объектное хранилище, его <strong>регистрация</strong> в Milvus под выбранным именем, а затем <strong>ссылка на</strong> него из любого анализатора, которому он нужен.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Шаг 1. Загрузите файл словаря в объектное хранилище<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Используйте собственные инструменты (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> или любой S3-совместимый клиент), чтобы поместить файл в корзину, на использование которой настроен Milvus.</p>
<p>Например, если файл <code translate="no">milvus.yaml</code> содержит:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Загрузка файла с именем <code translate="no">chinese_terms.txt</code> в подкаталог по умолчанию <code translate="no">file_resource</code> приведёт к размещению объекта по адресу <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>Аргумент <code translate="no">path</code>, который вы передадите в <code translate="no">add_file_resource</code> на шаге 2 <strong>,</strong> представляет собой <strong>полный ключ объекта, включая префикс rootPath и каталог <code translate="no">file_resource</code> </strong> — для приведенного выше примера это будет <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. Допускаются вложенные подкаталоги под этим префиксом, например <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. Два возможных сбоя:</p>
<ul>
<li>Ключ, выходящий за пределы допустимого префикса (например, просто <code translate="no">&quot;file/chinese_terms.txt&quot;</code> или <code translate="no">&quot;chinese_terms.txt&quot;</code>), отклоняется с ошибкой <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Ключ под префиксом, объект которого не существует, отклоняется с ошибкой « <code translate="no">file resource path not exist</code> » — сначала загрузите файл, затем повторите попытку.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Шаг 2. Зарегистрируйте файл с помощью <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
<p><code translate="no">add_file_resource</code> происходит синхронно: вызов завершается только после того, как Milvus подтвердит, что объект существует по адресу <code translate="no">path</code> в настроенном хранилище объектов <strong>и</strong> что его размер не превышает ограничения (Milvus считывает объект во время регистрации; ограничение по умолчанию составляет 64 MiB, задаваемое через <code translate="no">common.fileResource.maxFileSize</code>). Если объект отсутствует, вызов генерирует исключение « <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> »; если он слишком велик, вызов завершается с ошибкой « <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> » — уменьшите размер файла или увеличьте ограничение перед повторной попыткой.</p>
<p>Вызов является идемпотентным для неизменённой регистрации: двукратный вызов <code translate="no">add_file_resource</code> с одинаковыми параметрами <code translate="no">name</code> и <code translate="no">path</code> не приводит к созданию дубликатов, а неизменённая регистрация не проверяется повторно. Регистрация одного и того же <code translate="no">name</code> с другим <code translate="no">path</code> завершается с ошибкой <code translate="no">file resource &lt;name&gt; already exists</code> — сначала удалите ресурс, если вам нужно привязать это имя к другому файлу.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Шаг 3. Ссылка на файловый ресурс из анализатора<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Везде, где параметр анализатора принимает ссылку на файл (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), используйте каноническую удаленную форму:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Все четыре параметра анализатора имеют одинаковую структуру; отличается только окружающий ключ анализатора. Конкретные примеры для каждого анализатора см. в разделах «Токенизатор Jieba», «Фильтр стоп-слов», «Фильтр декомпозиции сложных слов» и «Фильтр синонимов».</p>
<p>Имена параметров: <code translate="no">resource_name</code> и <code translate="no">file_name</code> — а не <code translate="no">name</code> и <code translate="no">file</code>. Использование <code translate="no">name</code> / <code translate="no">file</code> (или <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> вместо <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) приводит к возникновению исключения <code translate="no">MilvusException</code> при создании анализатора с сообщением типа <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">Список файловых ресурсов<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
<p><code translate="no">list_file_resources()</code> возвращает список объектов <code translate="no">FileResourceInfo</code>, каждый из которых имеет атрибуты <code translate="no">.name</code> и <code translate="no">.path</code>. Пустой кластер возвращает <code translate="no">[]</code>. Для отдельных ресурсов не существует <code translate="no">get</code>; <code translate="no">list_file_resources</code> является единственным API для чтения.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Удаление файлового ресурса<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
<p><code translate="no">remove_file_resource</code> является идемпотентным: вызов для несуществующего имени возвращает <code translate="no">None</code> без генерации исключения.</p>
<p>Перед удалением файлового ресурса удалите или измените все коллекции, в конфигурациях анализаторов которых он упоминается. Сохранение файлового ресурса до тех пор, пока от него не зависит ни одна коллекция, позволяет избежать риска сбоев при поиске анализатора после удаления ресурса.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Используйте локальный файловый ресурс<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>Локальный</strong> файловый ресурс указывает непосредственно на путь в локальной файловой системе каждого компонента Milvus. Вызов ` <code translate="no">add_file_resource</code> ` отсутствует — Milvus не отслеживает локальные ресурсы. Вы самостоятельно размещаете файл по одному и тому же пути на каждом соответствующем поде или контейнере, а затем ссылаетесь на него по пути:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Пути к локальным словарям преобразуются относительно каталога словарей анализатора — <code translate="no">function.analyzer.local_resource_path</code>, по умолчанию <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (т. е. <code translate="no">/var/lib/milvus/data/analyzer</code>). <strong>Относительный</strong> путь <code translate="no">path</code> присоединяется к этому каталогу, а преобразованный абсолютный путь сохраняется вместе со схемой, поэтому последующие изменения базового каталога не приводят к перенаправлению уже существующих схем. <strong>Абсолютный</strong> путь должен находиться в этом каталоге; пути за его пределами отклоняются, как и пути, содержащие символическую ссылку (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). Сам файл должен быть обычным файлом, а его размер ограничен значением <code translate="no">function.analyzer.max_dict_size</code> (по умолчанию 64 MiB) при его загрузке новым или измененным анализатором.</p>
<p>Обратите внимание на различие в каталогах: локальные словари анализаторов находятся в каталоге <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, тогда как каталог <code translate="no">&lt;localStorage.path&gt;/file_resource</code>, описанный в разделе <a href="#allowed-directories-and-size-limits">«Допустимые каталоги и ограничения по размеру»</a>, применяется к ресурсам, управляемым через <code translate="no">add_file_resource</code> в развертываниях на локальных дисках.</p>
<p>Локальные файловые ресурсы действительны только в развертываниях, где вы контролируете файловые системы DataNodes, QueryNodes и StreamingNodes — как правило, это самостоятельно развернутый Milvus на «голом железе» или в кластере Kubernetes, где можно добавить монтирование тома. Файл должен находиться по точно такому же абсолютному пути на каждом компоненте; в противном случае на некоторых узлах произойдет сбой при загрузке анализатора.</p>
<p>Файл открывается при первом создании анализатора. Если на тот момент путь не существует, создание анализатора завершается с ошибкой « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">Важные моменты<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>Доступность по всему кластеру не обеспечивается мгновенно.</strong> После возврата результата вызова ` <code translate="no">add_file_resource</code> ` Milvus синхронизирует файл со всеми компонентами, которым он нужен. В течение этого короткого промежутка времени создание коллекции, ссылающейся на данный ресурс, может завершиться сбоем на тех узлах, которые ещё не синхронизировались. Обычно проблему устраняют, повторив вызов создания через несколько секунд.</p></li>
<li><p><strong>Удаляйте только тогда, когда ни одна коллекция не зависит от данного ресурса.</strong> Перед вызовом <code translate="no">remove_file_resource</code> удалите или измените все коллекции, в конфигурации анализатора которых есть ссылка на данный ресурс, чтобы избежать неудачных попыток анализатора найти файл.</p></li>
<li><p><strong>Только метаданные.</strong> Функция ` <code translate="no">list_file_resources()</code> ` возвращает ` <code translate="no">name</code> ` и ` <code translate="no">path</code> ` — размер, контрольная сумма, время загрузки и другие метаданные отсутствуют. При необходимости отслеживайте версии словаря, используя собственные правила именования.</p></li>
</ul>
