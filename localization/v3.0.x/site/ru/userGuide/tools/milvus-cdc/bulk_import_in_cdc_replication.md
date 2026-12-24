---
id: bulk_import_in_cdc_replication.md
summary: >-
  Узнайте, как выполнить массовый импорт в кластеры Milvus, использующие
  репликацию CDC.
title: Массовый импорт в репликации CDC
---
<h1 id="Bulk-Import-in-CDC-Replication" class="common-anchor-header">Массовый импорт в репликации CDC<button data-href="#Bulk-Import-in-CDC-Replication" class="anchor-icon" translate="no">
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
    </button></h1><p>В данном руководстве объясняется, как выполнить массовый импорт в кластеры Milvus, входящие в топологию репликации CDC. В кластере с репликацией при массовом импорте необходимо использовать двухфазную фиксацию (2PC), чтобы импорт фиксировался как единая упорядоченная точка как в основном, так и в резервном кластерах.</p>
<p>В данном руководстве основной кластер — это исходный кластер Milvus, а резервный кластер — целевой кластер Milvus.</p>
<p>Прежде чем приступить к работе, убедитесь, что между вашими кластерами уже настроена репликация CDC. Подробности см. в разделе <a href="/docs/ru/set_up_cdc_replication.md">«Настройка репликации CDC</a>».</p>
<h2 id="Why-2PC-is-required" class="common-anchor-header">Почему требуется 2PC<button data-href="#Why-2PC-is-required" class="anchor-icon" translate="no">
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
    </button></h2><p>Обычный массовый импорт автоматически фиксируется по завершении задания импорта, благодаря чему импортированные данные становятся видимыми немедленно. В топологии репликации CDC такое поведение недопустимо, поскольку основной и резервный кластеры должны сделать импортированные данные видимыми в один и тот же логический момент.</p>
<p>Вместо этого запустите импорт в режиме двухфазной фиксации, установив параметр « <code translate="no">auto_commit=false</code> »:</p>
<ol>
<li><p><strong>Фаза импорта</strong>: Milvus загружает данные в основной кластер и реплицирует импорт в резервный кластер, но импортированные данные остаются невидимыми. Задание импорта останавливается в состоянии « <code translate="no">Uncommitted</code> » и переходит в режим ожидания.</p></li>
<li><p><strong>Фаза фиксации</strong>: вы явно фиксируете задание импорта на первичном кластере. Фиксация реплицируется на резервный кластер в виде одного упорядоченного барьера, поэтому оба кластера делают импортированные данные видимыми в одной и той же логической точке.</p></li>
</ol>
<h2 id="Step-1-Enable-import-in-a-replicating-cluster" class="common-anchor-header">Шаг 1. Включение импорта в кластере с репликацией<button data-href="#Step-1-Enable-import-in-a-replicating-cluster" class="anchor-icon" translate="no">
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
    </button></h2><p>Импорт в кластере с репликацией по умолчанию отключен. Включите его, установив для параметра ` <code translate="no">dataCoord.import.enableInReplicatingCluster</code> ` значение ` <code translate="no">true</code> ` как в основном, так и в резервном кластере.</p>
<p>Если вы развертываете Milvus с помощью Milvus Operator, добавьте следующий параметр в файл ` <code translate="no">spec.config</code> ` каждого ресурса ` <code translate="no">Milvus</code> `:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">spec:</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">dataCoord:</span>
      <span class="hljs-attr">import:</span>
        <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Если вы настраиваете Milvus напрямую через файл ` <code translate="no">milvus.yaml</code>`, добавьте следующий параметр:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">dataCoord:</span>
  <span class="hljs-attr">import:</span>
    <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Этот параметр можно обновить, поэтому он вступает в силу без полного перезапуска.</p>
<p>Когда этот параметр включен, кластер с репликацией принимает только импорты с <code translate="no">auto_commit=false</code>. В следующей таблице перечислены типичные отклоняемые запросы:</p>
<table>
<thead>
<tr><th>Ситуация</th><th>Сообщение об ошибке</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">dataCoord.import.enableInReplicatingCluster</code> не включено</td><td><code translate="no">import in replicating cluster is not supported yet</code></td></tr>
<tr><td><code translate="no">auto_commit=true</code> отправлен</td><td><code translate="no">auto_commit=true import in replicating cluster is not supported</code></td></tr>
</tbody>
</table>
<h2 id="Step-2-Run-a-2PC-import" class="common-anchor-header">Шаг 2: Запуск импорта с использованием 2PC<button data-href="#Step-2-Run-a-2PC-import" class="anchor-icon" translate="no">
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
    </button></h2><p>Запустите все вызовы импорта на основном кластере. Импортированные данные и решение о фиксации автоматически реплицируются на резервный кластер, поэтому не отправляйте и не фиксируйте импорт на резервном кластере самостоятельно.</p>
<p>Каждый кластер считывает файлы импорта из собственного объектного хранилища. Убедитесь, что файлы для импорта присутствуют как в основном, так и в резервном объектном хранилище. Вы можете загрузить файлы на оба кластера или использовать объектное хранилище, доступное для чтения обоим кластерам. Если файлы отсутствуют в резервном кластере, репликация импорта в этом кластере завершится с ошибкой «объект не найден».</p>
<p>В следующем примере используются вспомогательные функции импорта на основе REST из <code translate="no">pymilvus.bulk_writer</code>. Значения <code translate="no">url</code> — это те же адреса Milvus, которые вы используете для других вызовов API.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import, commit_import, get_import_progress

primary_url = <span class="hljs-string">&quot;http://127.0.0.1:19530&quot;</span>
standby_url = <span class="hljs-string">&quot;http://127.0.0.1:19531&quot;</span>

collection_name = <span class="hljs-string">&quot;demo_collection&quot;</span>

<span class="hljs-comment"># Object-storage paths of the files to import. Prepare these files the same</span>
<span class="hljs-comment"># way as a normal bulk import, for example by using BulkWriter.</span>
files = [
    [<span class="hljs-string">&quot;import-data/part-1.parquet&quot;</span>],
]


<span class="hljs-keyword">def</span> <span class="hljs-title function_">wait_for_state</span>(<span class="hljs-params">url, job_id, target_state, timeout=<span class="hljs-number">600</span></span>):
    deadline = time.time() + timeout
    <span class="hljs-keyword">while</span> time.time() &lt; deadline:
        resp = get_import_progress(url=url, job_id=job_id)
        data = resp.json().get(<span class="hljs-string">&quot;data&quot;</span>, {})
        state = data.get(<span class="hljs-string">&quot;state&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;[<span class="hljs-subst">{url}</span>] job <span class="hljs-subst">{job_id}</span> state=<span class="hljs-subst">{state}</span>, progress=<span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;progress&#x27;</span>)}</span>&quot;</span>)

        <span class="hljs-keyword">if</span> state == target_state:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> state == <span class="hljs-string">&quot;Failed&quot;</span>:
            <span class="hljs-keyword">raise</span> RuntimeError(
                <span class="hljs-string">f&quot;import job <span class="hljs-subst">{job_id}</span> failed on <span class="hljs-subst">{url}</span>: <span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;reason&#x27;</span>)}</span>&quot;</span>
            )

        time.sleep(<span class="hljs-number">3</span>)

    <span class="hljs-keyword">raise</span> TimeoutError(<span class="hljs-string">f&quot;job <span class="hljs-subst">{job_id}</span> did not reach <span class="hljs-subst">{target_state}</span> on <span class="hljs-subst">{url}</span>&quot;</span>)


<span class="hljs-comment"># Start a 2PC import on the primary cluster. In a replicating cluster,</span>
<span class="hljs-comment"># auto_commit=false is required, and the job stops at the Uncommitted state.</span>
resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=files,
    options={<span class="hljs-string">&quot;auto_commit&quot;</span>: <span class="hljs-string">&quot;false&quot;</span>},
)
job_id = resp.json()[<span class="hljs-string">&quot;data&quot;</span>][<span class="hljs-string">&quot;jobId&quot;</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;started 2PC import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until both clusters report Uncommitted. The same job ID is used on the</span>
<span class="hljs-comment"># primary and standby clusters because the import is replicated through CDC.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)

<span class="hljs-comment"># Commit once on the primary cluster. Do not commit on the standby cluster.</span>
commit_import(url=primary_url, job_id=job_id)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;committed import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until the import is completed and visible on both clusters.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;import committed and visible on both clusters&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Why-wait-for-Uncommitted-on-both-clusters" class="common-anchor-header">Почему нужно дождаться завершения <code translate="no">Uncommitted</code> на обоих кластерах<button data-href="#Why-wait-for-Uncommitted-on-both-clusters" class="anchor-icon" translate="no">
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
    </button></h3><p>Фиксация изменений до завершения импорта в резервном кластере не приводит к повреждению данных, но на момент применения фиксации резервный кластер всё ещё находится в процессе синхронизации. Ожидание, пока и основной, и резервный кластеры не сообщат о <code translate="no">Uncommitted</code>, подтверждает, что импортированные данные полностью реплицированы и оба кластера готовы одновременно сделать их видимыми.</p>
<h2 id="Step-3-Verify-the-data" class="common-anchor-header">Шаг 3. Проверка данных<button data-href="#Step-3-Verify-the-data" class="anchor-icon" translate="no">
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
    </button></h2><p>После того как задание достигнет состояния « <code translate="no">Completed</code> », импортированные сущности становятся видимыми в обоих кластерах. Загрузите коллекцию и выполните запрос к ней в основном кластере, затем выполните тот же запрос в резервном кластере, не загружая коллекцию туда вручную, и убедитесь, что импортированные сущности присутствуют в обоих кластерах.</p>
<p>Резервный кластер находится в режиме «только для чтения», пока он остается резервным. Не отправляйте импорты, фиксации или другие операции DDL и DCL непосредственно на резервный кластер. Выполняйте эти операции на основной кластере и позвольте репликации CDC применить их к резервному кластеру.</p>
<h2 id="Snapshot-sourced-imports-and-the-CDC-time-boundary" class="common-anchor-header">Импорт из моментальных снимков и временная граница CDC<button data-href="#Snapshot-sourced-imports-and-the-CDC-time-boundary" class="anchor-icon" translate="no">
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
    </button></h2><p>При инициализации кластера с репликацией CDC путем <a href="/docs/ru/manage-snapshots.md">импорта из моментального снимка</a> вместо файлов Parquet возникает дополнительная проблема с границей: пакет моментального снимка фиксируется сразу после сброса данных исходного кластера, но в этом пакете могут содержаться строки, записанные <em>после</em> позиции сброса, на которой была закреплена репликация CDC. Импорт всего пакета во время воспроизведения CDC с этой позиции приводит к дублированию конца моментального снимка в резервном кластере.</p>
<p>Для импорта из моментальных снимков передайте параметр ` <code translate="no">snapshot_pch_end_ts</code> `, чтобы отрезать пакет в точке сброса исходного кластера. Этот параметр доступен в Milvus 3.0.8 и в исправлении 3.0.5:</p>
<pre><code translate="no" class="language-python">resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=[[<span class="hljs-string">&quot;snapshots/demo_collection/metadata.json&quot;</span>]],  <span class="hljs-comment"># exact snapshot metadata path</span>
    options={
        <span class="hljs-string">&quot;backup&quot;</span>: <span class="hljs-string">&quot;true&quot;</span>,
        <span class="hljs-string">&quot;source_type&quot;</span>: <span class="hljs-string">&quot;snapshot&quot;</span>,
<span class="highlighted-wrapper-line">        <span class="hljs-string">&quot;snapshot_pch_end_ts&quot;</span>: <span class="hljs-string">&#x27;{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}&#x27;</span>,</span>
    },
)
<button class="copy-code-btn"></button></code></pre>
<p>Значением является объект JSON, который сопоставляет каждый канал записи исходных коллекций с временной меткой сброшенных данных этого канала, например <code translate="no">{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}</code>. Поведение:</p>
<ul>
<li>Граница является <strong>включительной</strong>: строки, временные метки которых равны границе, импортируются, и, поскольку они соответствуют правилу дедупликации CDC (<code translate="no">TimeTick &lt;= checkpoint</code>), они не воспроизводятся. Строки, выходящие за пределы границы, исключаются из импорта и оставляются для воспроизведения CDC.</li>
<li>Каждый исходный файл считывается до меньшего из двух значений: границы его канала или диапазона задания <code translate="no">end_ts</code>. Удаления, выходящие за пределы границы, также оставляются для воспроизведения CDC вместо того, чтобы применяться раньше времени.</li>
<li>Каждый канал записи, присутствующий в данных моментального снимка, должен быть указан в карте. Задание, в карте которого пропущен канал, используемый моментальным снимком, завершается с ошибкой во время расширения, что предотвращает незаметный импорт неотрезанного канала.</li>
<li>Этот параметр действителен только в сочетании с ` <code translate="no">source_type=snapshot</code>`; любая другая задача импорта, содержащая его, отклоняется. Значение должно представлять собой объект JSON, сопоставляющий имена каналов с временными метками, размером не более 64 КиБ, при этом каждый канал может упоминаться не более одного раза. Некорректные значения, пустая карта и имена каналов, не относящиеся к данным моментального снимка, отклоняются.</li>
</ul>
<p>Получите как сопоставление, так и контрольную точку репликации CDC из одного и того же вызова ` <code translate="no">FlushAll</code> ` в исходном кластере: команда `FlushAll` очищает каждый канал записи в своей собственной позиции и сообщает эти позиции в ответе, поэтому использование их в качестве границ обеспечивает точное совмещение импорта с контрольной точкой. Граница ниже контрольной точки приводит к незаметной потере строк в промежутке между ними; граница выше контрольной точки дублирует перекрывающиеся данные. Приостановите задания импорта в исходном кластере на время создания моментального снимка и до тех пор, пока его отрезок не будет зафиксирован, как описано в процессе импорта моментального снимка.</p>
<h2 id="FAQ" class="common-anchor-header">Часто задаваемые вопросы<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Which-cluster-should-I-run-the-import-and-commit-on" class="common-anchor-header">На каком кластере следует запускать импорт и фиксацию?<button data-href="#Which-cluster-should-I-run-the-import-and-commit-on" class="anchor-icon" translate="no">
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
    </button></h3><p>Запускайте импорт и фиксацию на основном кластере. Резервный кластер получает как импортированные данные, так и фиксацию посредством репликации CDC.</p>
<h3 id="Do-I-need-to-commit-on-the-standby-cluster" class="common-anchor-header">Нужно ли выполнять фиксацию на резервном кластере?<button data-href="#Do-I-need-to-commit-on-the-standby-cluster" class="anchor-icon" translate="no">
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
    </button></h3><p>Нет. Фиксация на основном кластере реплицирует фиксацию на резервный кластер в виде одного упорядоченного барьера.</p>
<h3 id="Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="common-anchor-header">Почему мой импорт завершается с ошибкой « <code translate="no">import in replicating cluster is not supported yet</code> »?<button data-href="#Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">dataCoord.import.enableInReplicatingCluster</code> не включена в этом кластере. Установите значение « <code translate="no">true</code> » как на основном, так и на резервном кластерах.</p>
<h3 id="Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="common-anchor-header">Почему мой импорт завершается с ошибкой « <code translate="no">auto_commit=true import in replicating cluster is not supported</code> »?<button data-href="#Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="anchor-icon" translate="no">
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
    </button></h3><p>В кластере с репликацией принимаются только импорты 2PC с параметром « <code translate="no">auto_commit=false</code> ». Укажите « <code translate="no">options={&quot;auto_commit&quot;: &quot;false&quot;}</code> » в запросе на импорт.</p>
<h3 id="Where-do-I-get-the-timestamps-for-snapshotpchendts" class="common-anchor-header">Где взять временные метки для <code translate="no">snapshot_pch_end_ts</code>?<button data-href="#Where-do-I-get-the-timestamps-for-snapshotpchendts" class="anchor-icon" translate="no">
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
    </button></h3><p>Из того же вызова ` <code translate="no">FlushAll</code> ` в исходном кластере, который фиксирует репликацию CDC. `FlushAll` очищает каждый канал записи в своей позиции и сообщает позиции по каждому каналу в ответе; используйте эти значения в качестве включительных границ и возобновите репликацию с контрольной точки, полученной из того же ответа. В ответе на запрос « <code translate="no">FlushAll</code> » позиции по каждому каналу представляют собой временные метки сброса сообщений в « <code translate="no">flush_all_msgs</code> » — карте сопоставления физических каналов и сброшенных сообщений; устаревшее поле « <code translate="no">flush_all_ts</code> » сообщает максимальную позицию по всем каналам.</p>
