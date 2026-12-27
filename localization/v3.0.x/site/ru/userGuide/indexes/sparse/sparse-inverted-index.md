---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  Индекс SPARSE_INVERTED_INDEX — это тип индекса, используемый в Milvus для
  эффективного хранения и поиска разреженных векторов. Данный тип индекса
  основан на принципах инвертированного индексирования, что позволяет создать
  высокоэффективную структуру поиска для разреженных данных.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>Индекс « <code translate="no">SPARSE_INVERTED_INDEX</code> » — это тип индекса, используемый Milvus для эффективного хранения и поиска разреженных векторов. Он создает инвертированную структуру на основе ненулевых компонент разреженных векторов. Этот индекс можно использовать для полнотекстового поиска по алгоритму BM25 и для поиска по разреженным вложениям на основе внутреннего произведения.</p>
<p>Дополнительную информацию о полях разреженных векторов, типах метрик и полнотекстовом поиске см. в разделах <a href="/docs/ru/sparse_vector.md">«Разреженные векторы</a>», <a href="/docs/ru/metric.md">«Типы метрик</a>» и <a href="/docs/ru/full-text-search.md">«Полнотекстовый поиск</a>».</p>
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
    </button></h2><p>Чтобы создать индекс « <code translate="no">SPARSE_INVERTED_INDEX</code> » для поля разреженных векторов в Milvus, воспользуйтесь методом ` <code translate="no">add_index()</code> ` и укажите параметры ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` и `index`.</p>
<p>Для полнотекстового поиска по алгоритму BM25 создайте индекс на поле разреженных векторов, сгенерированном функцией BM25. Установите для параметра ` <code translate="no">metric_type</code> ` значение ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Для поиска по разреженным вложениям создайте индекс на основе поля разреженных векторов, в котором хранятся разреженные векторы, сгенерированные внешними средствами. Установите значение параметра ` <code translate="no">metric_type</code> ` равным ` <code translate="no">IP</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>В приведенных выше конфигурациях:</p>
<ul>
<li><p><code translate="no">index_type</code>: Тип создаваемого индекса. Установите для этого параметра значение « <code translate="no">SPARSE_INVERTED_INDEX</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: Метрика, используемая для вычисления сходства между разреженными векторами. Допустимые значения:</p>
<ul>
<li><p><code translate="no">BM25</code>: Использует оценку релевантности BM25 для полнотекстового поиска.</p></li>
<li><p><code translate="no">IP</code> (Внутреннее произведение): измеряет сходство разреженных векторов с помощью скалярного произведения.</p></li>
</ul>
<p>Подробнее см. в разделах <a href="/docs/ru/metric.md">«Типы метрик</a> » и <a href="/docs/ru/full-text-search.md">«Полнотекстовый поиск</a>».</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: Алгоритм, используемый для построения индекса и выполнения запросов. Допустимые значения:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: обработка запросов по методу «Document-at-a-Time MaxScore». Это значение является значением по умолчанию для параметра ` <code translate="no">BM25</code>`. Дополнительную информацию см. в разделе <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">«Оценка запросов: стратегии и оптимизации</a>».</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Обработка запросов по методу «Document-at-a-Time WAND». Этот алгоритм подходит для небольших значений topK или более коротких запросов. Дополнительную информацию см. в разделе <a href="https://dl.acm.org/doi/10.1145/956863.956944">«Эффективная оценка запросов с использованием двухуровневого процесса поиска</a>».</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Базовая обработка запросов по принципу «Term-at-a-Time». Используйте этот вариант в качестве базового или когда требуется, чтобы оценка динамически адаптировалась к глобальной статистике коллекции, такой как средняя длина документа.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Обработка запросов по методу MaxScore с использованием метаданных максимального балла на уровне блоков. Дополнительную информацию см. в разделе <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Ускоренный поиск Top-k документов с использованием индексов Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Обработка запросов по методу WAND с метаданными максимального балла на уровне блоков. Дополнительную информацию см. в статье <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Ускоренный поиск Top-k документов с использованием индексов Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Редкий инвертированный индекс, основанный на фиксированных окнах по идентификаторам документов, с SIMD-ускорением поиска. Это значение является значением по умолчанию для параметра ` <code translate="no">IP</code>`. Подробности см. в <a href="https://arxiv.org/abs/2509.08395">статье о SINDI</a>.</p></li>
</ul>
<p>Если вы не укажете <code translate="no">inverted_index_algo</code>, Milvus выберет алгоритм по умолчанию на основе <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> для <code translate="no">BM25</code> и <code translate="no">SINDI</code> для <code translate="no">IP</code>.</p>
<p>Чтобы узнать больше о параметрах построения, доступных для индекса <code translate="no">SPARSE_INVERTED_INDEX</code>, обратитесь к разделу <a href="/docs/ru/sparse-inverted-index.md#Index-building-params">«Параметры построения индекса</a>».</p></li>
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
    </button></h2><p>После построения индекса и вставки сущностей можно выполнять поиск по схожести в индексе.</p>
<p>Для полнотекстового поиска BM25 в качестве запроса используйте необработанный текст. Milvus преобразует текст запроса в разреженный вектор с помощью функции BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Для поиска по разреженным вложениям в качестве вектора запроса используйте словарь разреженных векторов.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>По умолчанию Milvus использует алгоритм поиска, настроенный для данного индекса.</p>
<p>Чтобы узнать больше о параметрах поиска, доступных для индекса « <code translate="no">SPARSE_INVERTED_INDEX</code> », см. раздел <a href="/docs/ru/sparse-inverted-index.md#Index-specific-search-params">«Параметры поиска для конкретного индекса</a>».</p>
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
<h3 id="Index-building-params" class="common-anchor-header">Параметры построения индекса<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в <code translate="no">params</code> при <a href="/docs/ru/sparse-inverted-index.md#Build-index">построении индекса</a>.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>Алгоритм, используемый для построения и запросов по индексу. Он определяет, как индекс обрабатывает запросы.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Значение по умолчанию: <code translate="no">"DAAT_MAXSCORE"</code> для <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> для <code translate="no">IP</code>.</p></td>
     <td><p>Используйте <code translate="no">"DAAT_MAXSCORE"</code> для рабочих нагрузок полнотекстового поиска BM25 с высокими значениями k или запросов, содержащих много терминов.</p><p>Используйте <code translate="no">"DAAT_WAND"</code> для рабочих нагрузок BM25 с небольшими значениями k или короткими запросами.</p><p>Используйте <code translate="no">"TAAT_NAIVE"</code> в качестве базового варианта или когда требуется, чтобы оценка динамически адаптировалась к глобальной статистике коллекции, такой как средняя длина документа.</p><p>Используйте <code translate="no">"BLOCK_MAX_MAXSCORE"</code> или <code translate="no">"BLOCK_MAX_WAND"</code>, чтобы использовать метаданные максимального балла на уровне блоков для обрезки запросов.</p><p>Используйте <code translate="no">"SINDI"</code> для поиска по разреженным вложениям с <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Управляет точностью хранения значений списка постингов в индексе. Типы с более низкой точностью снижают использование памяти и ускоряют поиск, возможно, за счёт снижения полноты поиска. Выбранный тип сохраняется в индексе и автоматически восстанавливается при загрузке.</p></td>
     <td><p>Для <code translate="no">IP</code>: <code translate="no">fp16</code> (по умолчанию), <code translate="no">fp32</code>, <code translate="no">e5m7</code></p><p>Для <code translate="no">BM25</code>: <code translate="no">u16</code> (по умолчанию), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> является псевдонимом <code translate="no">u4_lut_u12</code>. Подробности см. в [примечаниях по квантованию](#Quantization-quant_type).</p></td>
     <td><p>Используйте настройки по умолчанию, если вам не нужно настраивать соотношение между объёмом памяти и точностью.</p><p>Для <code translate="no">IP</code> используйте <code translate="no">fp32</code>, чтобы восстановить оценку с полной точностью, или <code translate="no">e5m7</code> для минимального использования ресурсов (требуется SINDI с <code translate="no">sindi_window_size</code> 4096, версия индексирующего движка 11 или более поздней, и отсутствие блочного кодека).</p><p>Для <code translate="no">BM25</code>, <code translate="no">u8</code> требует запечатанного индекса SINDI (версия индексного движка 11 или более поздней); <code translate="no">auto</code> выбирает <code translate="no">u8</code> или <code translate="no">u16</code> для запечатанных индексов SINDI на основе <code translate="no">bm25_u8_max_overflow_ratio</code>, а <code translate="no">u16</code> — для других индексов.</p><p>Типы U4 LUT требуют запечатанного индекса SINDI BM25, построенного без уточнения и без блочного кодека (<code translate="no">u4_lut_u12</code> ограничивает <code translate="no">sindi_window_size</code> значением 4096; <code translate="no">u4_lut_u16</code> допускает до 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>Кодек, используемый для сжатия списков размещений для алгоритмов, отличных от SINDI. Индексы SINDI вместо этого используют собственное оконное кодирование, а значения <code translate="no">quant_type</code> <code translate="no">e5m7</code> и U4 LUT явно требуют, чтобы этот параметр оставался не установленным.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Значение по умолчанию: <code translate="no">block_adaptive</code> в версии индексирующего движка 11 или более поздней; <code translate="no">block_streamvbyte</code> в более старых версиях.</p></td>
     <td><p>Оставьте параметр не заданным, если вам не требуется конкретный кодек. <code translate="no">block_adaptive</code>, как правило, обеспечивает оптимальный баланс между степенью сжатия и скоростью.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Размер блоков, используемых алгоритмами block-max: <code translate="no">BLOCK_MAX_MAXSCORE</code> и <code translate="no">BLOCK_MAX_WAND</code>. Применяется только в том случае, если <code translate="no">inverted_index_algo</code> имеет одно из этих двух значений.</p></td>
     <td><p>Диапазон: [1, 2147483647]</p><p>Значение по умолчанию: 128</p></td>
     <td><p>Меньшие блоки позволяют осуществлять более тонкое сокращение запросов за счет увеличения размера индекса. Оставьте значение по умолчанию, если только тестирование вашей рабочей нагрузки не указывает на обратное.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Размер окон document-id, используемых алгоритмом SINDI. Применяется только в том случае, если значение параметра <code translate="no">inverted_index_algo</code> равно <code translate="no">SINDI</code>.</p></td>
     <td><p>Диапазон: [1024, 65535]</p><p>Значение по умолчанию: 4096</p></td>
     <td><p>Меньшие окна повышают детализацию отсеивания и скорость поиска, но увеличивают размер индекса; большие окна действуют наоборот. Оставьте значение по умолчанию, если тесты производительности не покажут обратного. Для <code translate="no">e5m7</code> это значение должно быть равно 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Создаёт индекс SINDI IP с полной поддержкой уточнения запроса, что позволяет точно переранжировать грубые кандидаты во время поиска с помощью <code translate="no">refine_k</code> и <code translate="no">refine_query_mass_percentage</code>. Применимо только к индексам SINDI на полях <code translate="no">IP</code> с квантованием <code translate="no">fp16</code> или <code translate="no">e5m7</code>. Требуется версия движка индексации 11 или более поздняя. Доступно начиная с Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Значение по умолчанию: <code translate="no">false</code></p></td>
     <td><p>Установите значение « <code translate="no">true</code> », если при разреженном поиске по IP требуется более высокий показатель воспроизведения (recall) и вы можете позволить себе дополнительное время на построение индекса и использование памяти. При поиске по уточненным индексам нельзя устанавливать значение « <code translate="no">drop_ratio_search</code> »; настройте параметры « <code translate="no">refine_k</code> » и « <code translate="no">refine_query_mass_percentage</code> » для управления степенью уточнения.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Изменяет порядок документов в запечатанном индексе SINDI для улучшения локальности данных и оптимизации запросов. Результаты поиска сохраняют исходные идентификаторы строк. Применяется только к запечатанным индексам SINDI (игнорируется, пока объем данных продолжает расти). Требуется версия механизма индексирования 11 или более поздняя. Доступно начиная с Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (по умолчанию), <code translate="no">bp_kmeans</code> (рекурсивный метод бисекции с улучшением производительности за счёт BP и k-средних)</p></td>
     <td><p>Используйте « <code translate="no">bp_kmeans</code> » для больших, преимущественно статичных коллекций, где важна скорость поиска SINDI. Это увеличивает время сборки.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Экспериментальная функция.</b> Включает локальные для окна границы оценок для запечатанных индексов SINDI; границы пересчитываются при загрузке с использованием применяемого модуля оценки. Применимо к запечатанным индексам SINDI с квантованием <code translate="no">IP</code> (<code translate="no">fp16</code>) или <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Требуется версия индексного движка 10 или более поздняя. Доступно начиная с Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Значение по умолчанию: <code translate="no">false</code></p></td>
     <td><p>Оставьте значение « <code translate="no">false</code> ». Эта опция является экспериментальной: включайте её только в том случае, если результаты тестов или рекомендации службы поддержки указывают на её полезность для вашей рабочей нагрузки.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Когда для BM25 <code translate="no">quant_type</code> установлено значение <code translate="no">auto</code>, это максимальное соотношение переполнений записей, при превышении которого индекс выбирает <code translate="no">u16</code> вместо <code translate="no">u8</code>. Применяется только к индексам BM25, для которых <code translate="no">quant_type</code> установлено в <code translate="no">auto</code>. Доступно начиная с Milvus 3.0.3.</p></td>
     <td><p>Диапазон: [0, 1]</p><p>Значение по умолчанию: 0,0001 (0,01 %)</p></td>
     <td><p>Увеличьте это значение, чтобы чаще использовать « <code translate="no">u16</code> » (более надежное оценивание, больше памяти); уменьшите его, чтобы отдавать предпочтение « <code translate="no">u8</code> ».</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Регулирует насыщенность частоты терминов при подсчёте по BM25. Этот параметр применяется только в том случае, если <code translate="no">metric_type</code> равно <code translate="no">BM25</code>.</p></td>
     <td><p>Рекомендуемый диапазон: [1,2; 2,0]</p><p>Значение по умолчанию: 1,2</p></td>
     <td><p>Увеличьте это значение, чтобы придать частоте термина больший вес при ранжировании документов.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Регулирует степень нормализации длины документа при подсчете оценки по алгоритму BM25. Этот параметр применяется только в том случае, если для параметра « <code translate="no">metric_type</code> » установлено значение « <code translate="no">BM25</code> ».</p></td>
     <td><p>Диапазон: [0, 1]</p><p>Значение по умолчанию: 0,75</p></td>
     <td><p>Используйте более высокое значение, чтобы применить более сильную нормализацию длины. Используйте более низкое значение, чтобы уменьшить влияние длины документа на ранжирование.</p></td>
   </tr>
</table>
<p><strong>Устаревшие параметры</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Устарело. Milvus принимает этот параметр ради обратной совместимости, но он больше не влияет на процесс построения разреженного индекса. Используйте <code translate="no">drop_ratio_search</code> для уменьшения шума при выполнении запросов.</p></li>
<li><p><code translate="no">refine_factor</code>: Устаревший целочисленный множитель, сохраненный для обеспечения совместимости. В настоящее время при поиске по разреженным индексам этот параметр не используется; уточнение SINDI регулируется параметром <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Квантование (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus хранит значения списка постингов разреженного индекса с настраиваемой точностью. Тип с более низкой точностью снижает потребление памяти и повышает скорость поиска, возможно, за счёт снижения полноты поиска:</p>
<ul>
<li><p><strong>Поля IP</strong>: <code translate="no">fp16</code> (по умолчанию), <code translate="no">fp32</code> и <code translate="no">e5m7</code>. Используйте <code translate="no">fp32</code>, если требуется оценка внутреннего произведения с полной точностью, или <code translate="no">e5m7</code>, если основной проблемой является объем памяти. Для <code translate="no">e5m7</code> требуется алгоритм SINDI с <code translate="no">sindi_window_size</code> 4096, версия индексного движка 11 или более поздняя, а также отсутствие блочного кодека.</p></li>
<li><p><strong>Поля BM25</strong>: <code translate="no">u16</code> (по умолчанию), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> и <code translate="no">auto</code>. Типы <code translate="no">u8</code> и U4 LUT требуют запечатанного индекса SINDI на версии индексного движка 11 или более поздней; <code translate="no">auto</code> преобразуется в <code translate="no">u8</code> или <code translate="no">u16</code> для запечатанных индексов SINDI (на основе <code translate="no">bm25_u8_max_overflow_ratio</code>) и в <code translate="no">u16</code> для других индексов.</p></li>
</ul>
<p>Конкретный тип квантования сохраняется в индексе и восстанавливается автоматически при загрузке индекса, поэтому вам не нужно повторять его при загрузке.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Сжатие списков записей (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Для алгоритмов, отличных от SINDI, списки записей сжимаются с помощью блочного кодека: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> или <code translate="no">block_adaptive</code>. В движке индекса версии 11 или более поздней по умолчанию используется <code translate="no">block_adaptive</code>; в более старых движках по умолчанию используется <code translate="no">block_streamvbyte</code>. Индексы SINDI используют собственное кодирование на основе окон, а типы квантования <code translate="no">e5m7</code> и U4 LUT явно требуют, чтобы этот параметр оставался не установленным. В большинстве случаев настраивать этот параметр не требуется.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Настройка SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (алгоритм по умолчанию для <code translate="no">IP</code>) группирует идентификаторы документов в окна фиксированного размера, что позволяет осуществлять оценку с SIMD-ускорением и обрезку на уровне окон. Параметры, которые вам, скорее всего, придётся настраивать:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: регулирует соотношение между степенью детализации прореживания (меньшие окна) и размером индекса (большие окна). Значение по умолчанию — 4096 — подходит для большинства рабочих нагрузок.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: переупорядочивает документы внутри закрытого индекса SINDI для улучшения локальности и обрезки. Используйте параметр ` <code translate="no">bp_kmeans</code> ` для больших, преимущественно статичных коллекций.</p></li>
<li><p><code translate="no">refine</code>: включает уточнение полных запросов для индексов SINDI IP. Создавайте индекс с параметром ` <code translate="no">refine</code> `, установленным в значение ` <code translate="no">true</code> `, и настраивайте параметры ` <code translate="no">refine_k</code> ` и ` <code translate="no">refine_query_mass_percentage</code> ` во время поиска для повышения полноты поиска.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> и <code translate="no">sindi_bm25_filter_threshold</code>: ограничения на этапе поиска для доли проходов, локальных для окна, при предварительной фильтрации постингов SINDI. Оставьте значения по умолчанию, если результаты тестирования не указывают на необходимость их изменения.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> — это экспериментальный параметр, задаваемый на этапе сборки для закрытых индексов SINDI, который по умолчанию отключен.</p>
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в файле <code translate="no">search_params.params</code> при <a href="/docs/ru/sparse-inverted-index.md#Search-on-index">поиске по индексу</a>.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>Доля наименьших значений, которые следует игнорировать при поиске, что помогает уменьшить шум.</p></td>
     <td><p>Диапазон: [0,0; 1,0) (например, значение 0,2 игнорирует 20 % наименьших значений)</p></td>
     <td><p>Настройте этот параметр с учётом степени разреженности и уровня шума ваших векторов запроса.</p><p>Этот параметр контролирует долю значений с низкой величиной, отбрасываемых во время поиска. Увеличение этого значения (например, до <code translate="no">0.2</code>) может уменьшить шум и сфокусировать поиск на более значимых компонентах, что может повысить точность и эффективность. Однако отбрасывание большего количества значений также может снизить полноту охвата за счет исключения потенциально релевантных сигналов. Выберите значение, обеспечивающее баланс между полнотой охватом и точностью для вашей рабочей нагрузки.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Переопределяет алгоритм обработки запросов, используемый во время поиска. По умолчанию поиск наследует алгоритм, с помощью которого был построен индекс.</p></td>
     <td><p><code translate="no">INHERIT</code> (по умолчанию), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>В большинстве случаев оставляйте не заданным. Индекс SINDI поддерживает только <code translate="no">SINDI</code> или <code translate="no">INHERIT</code>; другие индексы не могут использовать <code translate="no">SINDI</code> во время поиска.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Масштабирует максимальные оценки по каждому измерению, кэшированные в индексе, регулируя, насколько агрессивно алгоритмы обработки запросов отсеивают кандидатов.</p></td>
     <td><p>Диапазон: [0,5; 1,3]</p><p>Значение по умолчанию: 1,05</p></td>
     <td><p>Значения выше 1,0 обеспечивают менее агрессивную отсевку (более надежный охват, меньшая скорость); значения ниже 1,0 — более агрессивную. Оставьте значение по умолчанию, если тестирование не указывает на необходимость изменения.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Минимальное эффективное количество ненулевых записей запроса (NNZ), при котором используется путь оценки MaxScore с использованием массивного окна. Доступно начиная с Milvus 3.0.3.</p></td>
     <td><p>Диапазон: [0, 2147483647]</p><p>Значение по умолчанию: 20</p></td>
     <td><p>Оставьте значение по умолчанию.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Максимальная доля локальных проходов по окну для предварительной фильтрации публикации IP-адресов SINDI. Установка значения « <code translate="no">0</code> » отключает предварительный фильтр. Применяется только в том случае, если индекс использует SINDI с параметром « <code translate="no">IP</code> ». Доступно начиная с Milvus 3.0.5.</p></td>
     <td><p>Диапазон: [0, 1]</p><p>Значение по умолчанию: 1/512 (≈ 0,002)</p></td>
     <td><p>Оставьте значение по умолчанию. Меньшие значения делают предварительную фильтрацию более агрессивной, жертвуя полнотой поиска ради скорости.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Максимальная доля проходов в пределах окна для предварительной фильтрации SINDI BM25. Установка значения <code translate="no">0</code> отключает предварительную фильтрацию. Применяется только в том случае, если индекс использует SINDI с <code translate="no">BM25</code>. Доступно начиная с Milvus 3.0.5.</p></td>
     <td><p>Диапазон: [0, 1]</p><p>Значение по умолчанию: 1/64 (≈ 0,0156)</p></td>
     <td><p>Оставьте значение по умолчанию. Меньшие значения делают предварительный фильтр более агрессивным, жертвуя полнотой поиска ради скорости.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Множитель для пула грубых кандидатов, используемого при уточнении SINDI: размер пула равен <code translate="no">ceil(k × refine_k)</code>. Действует только для индексов, построенных с параметром <code translate="no">refine</code>, установленным в <code translate="no">true</code>; при поиске по таким индексам нельзя устанавливать <code translate="no">drop_ratio_search</code>. Поддерживается только поиск top-k (для диапазонного поиска и итераторов требуется значение по умолчанию). Доступно начиная с Milvus 3.0.5.</p></td>
     <td><p>Диапазон: [1.0, +∞)</p><p>Значение по умолчанию: 1,0</p></td>
     <td><p>Увеличьте значение (например, до 2,0–5,0), чтобы повысить полноту поиска по уточнённым индексам за счёт увеличения задержки поиска.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Доля веса запроса, сохраняемая на грубой фазе уточнения SINDI, применяется к индексированным измерениям. Действует только для индексов, построенных с параметром ` <code translate="no">refine</code> `, установленным в значение ` <code translate="no">true</code>`. Поддерживается только поиск top-k (для диапазонного поиска и итераторов требуется значение по умолчанию). Доступно начиная с Milvus 3.0.5.</p></td>
     <td><p>Диапазон: (0, 1]</p><p>Значение по умолчанию: 1,0</p></td>
     <td><p>Уменьшите значение ниже 1,0, чтобы снизить вычислительную нагрузку на грубую фазу при очень длинных запросах; оставьте значение 1,0, если потери по показателю recall являются приемлемыми.</p></td>
   </tr>
</table>
