---
id: scann.md
title: SCANN
summary: >-
  Индекс SCANN в Milvus, основанный на библиотеке ScaNN от Google, разработан
  для решения задач масштабирования векторного поиска по сходству и обеспечивает
  оптимальный баланс между скоростью и точностью даже при работе с большими
  наборами данных, которые традиционно представляют сложность для большинства
  алгоритмов поиска.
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
    </button></h1><p>Индекс « <code translate="no">SCANN</code> » в Milvus, основанный на библиотеке <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> от Google, разработан для решения задач масштабирования векторного поиска по сходству, обеспечивая баланс между скоростью и точностью даже при работе с большими наборами данных, которые традиционно представляют сложность для большинства алгоритмов поиска.</p>
<h2 id="Overview" class="common-anchor-header">Обзор<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>ScaNN создан для решения одной из самых сложных задач векторного поиска: эффективного нахождения наиболее релевантных векторов в высокоразмерных пространствах, даже при увеличении размера и сложности наборов данных. Его архитектура разбивает процесс векторного поиска на отдельные этапы:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Разбиение на кластеры</strong>: разбивает набор данных на кластеры. Этот метод сужает пространство поиска, сосредоточиваясь только на релевантных подмножествах данных вместо сканирования всего набора данных, что экономит время и ресурсы обработки. ScaNN часто использует алгоритмы кластеризации, такие как <a href="https://zilliz.com/blog/k-means-clustering">k-средних</a>, для выявления кластеров, что позволяет ему выполнять поиск по сходству более эффективно.</p></li>
<li><p><strong>Квантование</strong>: после разбиения на кластеры ScaNN применяет процесс квантования, известный как <a href="https://arxiv.org/abs/1908.10396">анизотропное векторное квантование</a>. Традиционное квантование направлено на минимизацию общего расстояния между исходными и сжатыми векторами, что не является идеальным решением для таких задач, как <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">поиск максимального внутреннего произведения (MIPS)</a>, где сходство определяется внутренним произведением векторов, а не прямым расстоянием. Анизотропная квантование, напротив, уделяет приоритетное внимание сохранению параллельных компонент между векторами, то есть тех частей, которые наиболее важны для вычисления точных внутренних произведений. Такой подход позволяет ScaNN поддерживать высокую точность MIPS за счет тщательного сопоставления сжатых векторов с запросом, что обеспечивает более быстрый и точный поиск по сходству.</p></li>
<li><p><strong>Переранжирование</strong>: Фаза переранжирования является заключительным этапом, на котором ScaNN проводит точную настройку результатов поиска, полученных на этапах разбиения и квантования. В ходе переранжирования к ведущим векторам-кандидатам применяются точные вычисления внутреннего произведения, что гарантирует высокую точность окончательных результатов. Переранжирование имеет решающее значение в высокоскоростных системах рекомендаций или приложениях для поиска изображений, где начальная фильтрация и кластеризация служат в качестве грубого уровня, а заключительный этап гарантирует, что пользователю будут возвращены только наиболее релевантные результаты.</p></li>
</ol>
<p>Производительность алгоритма « <code translate="no">SCANN</code> » регулируется двумя ключевыми параметрами, которые позволяют точно настроить баланс между скоростью и точностью:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Определяет, будут ли исходные векторные данные храниться наряду с квантованными представлениями. Включение этого параметра повышает точность при повторном ранжировании, но увеличивает требования к объему хранилища.</p></li>
<li><p><code translate="no">reorder_k</code>: Определяет, сколько кандидатов подвергается уточнению на заключительном этапе переранжирования. Более высокие значения повышают точность, но увеличивают задержку поиска.</p></li>
</ul>
<p>Подробные рекомендации по оптимизации этих параметров для вашего конкретного сценария использования см. в разделе <a href="/docs/ru/scann.md#Index-params">«Параметры индекса</a>».</p>
<h2 id="Build-index" class="common-anchor-header">Создание индекса<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Чтобы создать индекс « <code translate="no">SCANN</code> » на векторном поле в Milvus, воспользуйтесь методом ` <code translate="no">add_index()</code> `, указав ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` и дополнительные параметры для индекса.</p>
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
<p>В данной конфигурации:</p>
<ul>
<li><p><code translate="no">index_type</code>: Тип создаваемого индекса. В данном примере установите значение <code translate="no">SCANN</code>.</p></li>
<li><p><code translate="no">metric_type</code>: Метод, используемый для вычисления расстояния между векторами. Поддерживаемые значения: <code translate="no">COSINE</code>, <code translate="no">L2</code> и <code translate="no">IP</code>. Подробности см. в разделе <a href="/docs/ru/metric.md">«Типы метрик</a>».</p></li>
<li><p><code translate="no">params</code>: Дополнительные параметры настройки для построения индекса.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Укажите, следует ли хранить исходные векторные данные наряду с квантованным представлением.</li>
</ul>
<p>Чтобы узнать больше о параметрах построения, доступных для индекса <code translate="no">SCANN</code>, см. раздел <a href="/docs/ru/scann.md#Index-building-params">«Параметры построения индекса</a>».</p></li>
</ul>
<p>После настройки параметров индекса вы можете создать индекс, непосредственно используя метод ` <code translate="no">create_index()</code> ` или передавая параметры индекса в методе ` <code translate="no">create_collection</code> `. Подробности см. в разделе <a href="/docs/ru/create-collection.md">«Создание коллекции</a>».</p>
<h2 id="Search-on-index" class="common-anchor-header">Поиск по индексу<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>После создания индекса и вставки сущностей можно выполнять поиск по схожести в индексе.</p>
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
<p>В данной конфигурации:</p>
<ul>
<li><p><code translate="no">params</code>: Дополнительные параметры настройки для поиска по индексу.</p>
<ul>
<li><code translate="no">reorder_k</code>: Количество кандидатов, которые будут отсеяны на этапе повторного ранжирования.</li>
<li><code translate="no">nprobe</code>: Количество кластеров для поиска.</li>
</ul>
<p>Чтобы узнать больше о параметрах поиска, доступных для индекса « <code translate="no">SCANN</code> », см. раздел <a href="/docs/ru/scann.md#Index-specific-search-params">«Параметры поиска, специфичные для индекса</a>».</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Параметры индекса<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>В этом разделе представлен обзор параметров, используемых для построения индекса и выполнения поиска по нему.</p>
<h3 id="Index-building-params" class="common-anchor-header">Параметры создания индекса<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в <code translate="no">params</code> при <a href="/docs/ru/scann.md#Build-index">создании индекса</a>.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Количество кластерных единиц</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Более высокое значение <em>nlist</em> повышает эффективность прореживания и, как правило, ускоряет грубый поиск, но разбиения могут стать слишком мелкими, что может снизить полноту; более низкое значение <em>nlist</em> сканирует более крупные кластеры, улучшая полноту, но замедляя поиск.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Использовать ли SuperKMeans — оптимизированную реализацию алгоритма k-means — для обучения грубого квантованного алгоритма на основе IVF, который создает разбиения типа « <code translate="no">nlist</code> » во время построения индекса.</p></td>
     <td><p><strong>Тип</strong>: Булево значение</p><p><strong>Диапазон</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Значение по умолчанию</strong>: <code translate="no">true</code></p></td>
     <td><p>В большинстве случаев следует оставить значение по умолчанию — <code translate="no">true</code>. Если размерность вектора меньше 32, при построении индекса автоматически используется стандартная кластеризация k-means, независимо от этого параметра.</p><p>Устанавливайте значение <code translate="no">false</code> только в том случае, если вам необходимо воспроизвести поведение обучения в более ранних версиях Milvus или вы обнаружили проблемы с обучением при использовании настройки по умолчанию.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Определяет, следует ли хранить исходные векторные данные наряду с квантованным представлением. Если эта опция включена, это позволяет выполнять более точные вычисления сходства на этапе повторного ранжирования за счёт использования исходных векторов вместо квантованных аппроксимаций.</p></td>
     <td><p><strong>Тип</strong>: Булево значение</p><p><strong>Диапазон</strong>: « <code translate="no">true</code> », <code translate="no">false</code></p><p><strong>Значение по умолчанию</strong>: <code translate="no">true</code></p></td>
     <td><p>Установите значение « <code translate="no">true</code> » для <strong>повышения точности поиска</strong> и в тех случаях, когда объем хранилища не является основной проблемой. Исходные векторные данные позволяют выполнять более точные вычисления сходства на этапе повторного ранжирования.</p><p>Установите значение « <code translate="no">false</code> », чтобы <strong>снизить нагрузку на хранилище</strong> и уменьшить использование памяти, особенно при работе с большими наборами данных. Однако это может привести к небольшому снижению точности поиска, поскольку на этапе переранжирования будут использоваться квантованные векторы.</p><p><strong>Рекомендуется</strong>: Используйте значение « <code translate="no">true</code> » для производственных приложений, где точность имеет решающее значение.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>Размерность каждого подпространства на этапе квантования. Число подквантователей равно размерности вектора, деленной на <code translate="no">sub_dim</code>. Размерность вектора (<em>dim</em>) должна быть кратной <code translate="no">sub_dim</code>; в противном случае построение индекса завершится сбоем.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, 65536]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">2</code></p></td>
     <td><p>В большинстве случаев следует сохранять значение по умолчанию <code translate="no">2</code>. Более высокое значение <code translate="no">sub_dim</code> приводит к уменьшению количества субквантователей, что снижает размер индекса и точность поиска; более низкое значение <code translate="no">sub_dim</code> повышает степень детализации квантования за счет увеличения размера индекса и замедления поиска.</p><p>Убедитесь, что размерность вектора кратна значению <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>По умолчанию SCANN обучает грубый квантователь на основе IVF, который создаёт разбиения <code translate="no">nlist</code> с помощью <strong>SuperKMeans</strong> — оптимизированной реализации алгоритма k-средних (по умолчанию<code translate="no">use_super_kmeans</code> равен <code translate="no">true</code>). Если размерность вектора меньше 32, при построении индекса автоматически используется стандартная кластеризация k-средних. Чтобы отключить SuperKMeans, установите для параметра <code translate="no">use_super_kmeans</code> значение <code translate="no">false</code> в файле <code translate="no">params</code>, отвечающем за построение индекса.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Параметры поиска, специфичные для индекса<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в файле <code translate="no">search_params.params</code> при <a href="/docs/ru/scann.md#Search-on-index">поиске по индексу</a>.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Управляет количеством векторов-кандидатов, которые уточняются на этапе повторного ранжирования. Этот параметр определяет, сколько лучших кандидатов, отобранных на начальных этапах разбиения и квантования, подвергаются повторной оценке с использованием более точных вычислений сходства. Если не задан, по умолчанию в <code translate="no">reorder_k</code> используется <em>значение limit</em> (количество запрошенных результатов TopK).</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, <em>int_max</em>]</p><p><strong>Значение по умолчанию</strong>: <em>limit</em></p></td>
     <td><p>Более высокое значение параметра « <code translate="no">reorder_k</code> » обычно приводит к <strong>повышению точности поиска</strong>, так как на этапе окончательной доработки учитывается больше кандидатов. Однако это также <strong>увеличивает время поиска</strong> из-за дополнительных вычислений.</p><p>Его значение должно быть больше или равно <em>limit</em>; в противном случае поиск возвращает ошибку.</p><p>Рассмотрите возможность увеличения значения <code translate="no">reorder_k</code>, если достижение высокого показателя recall является критически важным, а скорость поиска не столь важна. Хорошей отправной точкой является значение, в 2–5 раз превышающее желаемое количество результатов <code translate="no">limit</code> (количество результатов TopK, которые необходимо вернуть).</p><p>Рассмотрите возможность уменьшения значения <code translate="no">reorder_k</code>, чтобы ускорить поиск, особенно в тех случаях, когда допустимо небольшое снижение точности.</p><p>В большинстве случаев мы рекомендуем устанавливать значение в пределах следующего диапазона: [<em>limit</em>, <em>limit</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Количество кластеров для поиска кандидатов.</p></td>
     <td><p><strong>Тип</strong>: целое число</p><p><strong>Диапазон</strong>: [1, <em>nlist</em>]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">8</code></p></td>
     <td><p>Более высокие значения позволяют проводить поиск в большем количестве кластеров, повышая коэффициент обнаружения за счет расширения области поиска, но за счет увеличения задержки запроса.</p><p>Устанавливайте значение параметра ` <code translate="no">nprobe</code> ` пропорционально значению параметра ` <code translate="no">nlist</code> `, чтобы сбалансировать скорость и точность.</p><p>В большинстве случаев рекомендуется устанавливать значение в пределах диапазона: [1, nlist].</p></td>
   </tr>
</table>
