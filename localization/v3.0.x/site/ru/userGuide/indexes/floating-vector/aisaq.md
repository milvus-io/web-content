---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ — это дисковый векторный индекс, который расширяет возможности DISKANN,
  позволяя обрабатывать наборы данных объемом в миллиарды записей без превышения
  ограничений оперативной памяти. В отличие от DISKANN, который хранит сжатые
  векторы в памяти, AISAQ сохраняет все данные на диске, предлагая два режима
  работы для обеспечения баланса между производительностью и затратами на
  хранение.
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ — это векторный индекс на основе диска, который расширяет возможности <a href="/docs/ru/diskann.md">DISKANN</a> для обработки наборов данных объемом в миллиарды записей с минимальным использованием памяти DRAM.</p>
<p>В отличие от DISKANN, который хранит сжатые векторы в памяти, AISAQ разработан с использованием «архитектуры с практически нулевым использованием DRAM», что означает хранение всех структур данных на SSD.</p>
<p>AISAQ позволяет запускать базы данных сверхбольшого масштаба на стандартных серверах, предлагая при этом режимы работы, обеспечивающие баланс между производительностью и затратами на хранение.</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">Как работает AISAQ<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>На приведенной выше схеме сравниваются схемы размещения данных в <strong>DISKANN</strong>, <strong>AISAQ-Performance</strong> и <strong>AISAQ-Scale</strong>, что демонстрирует, как данные (исходные векторы, списки ребер и PQ-коды) распределяются между оперативной памятью и диском.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ против DISKANN</span>
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">Основа: краткий обзор DISKANN<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>В DISKANN исходные векторы и списки ребер хранятся на диске, тогда как векторы, сжатые с помощью PQ, хранятся в памяти (DRAM).</p>
<p>Когда DISKANN переходит к узлу (например, <em>вектор 0</em>):</p>
<ul>
<li><p>он загружает исходный вектор (<strong>raw_vector_0</strong>) и его список ребер (<strong>edgelist_0</strong>) с диска.</p></li>
<li><p>Список ребер указывает, какие соседи следует посетить следующими (в данном примере — узлы 2, 3 и 5).</p></li>
<li><p>Исходный вектор используется для вычисления точного расстояния до вектора запроса с целью ранжирования.</p></li>
<li><p>Данные PQ в памяти используются для фильтрации по приблизительному расстоянию, определяющей направление следующего обхода.</p></li>
</ul>
<p>Поскольку данные PQ уже кэшированы в DRAM, каждый визит в узел требует лишь одного дискового ввода-вывода, что позволяет достичь высокой скорости запросов при умеренном использовании памяти.</p>
<p>Подробное описание этих компонентов и параметров см. в разделе <a href="/docs/ru/diskann.md">DISKANN</a>.</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">Режимы работы AISAQ<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ предлагает два режима работы для решения двух различных задач:</p>
<p>Режим производительности: оптимизирован для приложений, требующих низкой задержки и высокой пропускной способности в масштабе, таких как онлайн-семантический поиск.</p>
<p>Режим масштабирования: оптимизирован для приложений с менее строгими ограничениями по задержке, таких как RAG и автономный семантический поиск, при этом обеспечивая экономичное расширение наборов данных до сверхбольших масштабов.</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">Режим AISAQ-performance</h4><p><strong>Режим AISAQ-performance</strong> обеспечивает «практически нулевое использование DRAM» за счет перемещения данных PQ из памяти на диск при сохранении низкого показателя IOPS благодаря совместному размещению данных и избыточности.</p>
<ul>
<li><p>Исходный вектор каждого узла, список ребер и данные PQ его соседей хранятся вместе на диске.</p></li>
<li><p>Такая организация гарантирует, что для обращения к узлу (например, вектору 0) по-прежнему требуется всего один цикл ввода-вывода на диск.</p></li>
<li><p>Поскольку данные PQ избыточно хранятся рядом с несколькими узлами, размер индексного файла значительно увеличивается, занимая больше дискового пространства.</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">Режим AISAQ-scale</h4><p><strong>Режим AISAQ-scale</strong> ориентирован на сокращение использования дискового пространства при одновременном соблюдении требований к производительности целевых приложений.</p>
<p>В этом режиме:</p>
<ul>
<li><p>данные PQ хранятся на диске отдельно, без избыточности.</p></li>
<li><p>Такая архитектура позволяет минимизировать размер индекса, но приводит к увеличению количества операций ввода-вывода при обходе графа.</p></li>
<li><p>Для снижения накладных расходов на IOPS в AISAQ реализованы две оптимизации:</p>
<ul>
<li><p>алгоритм перегруппировки, который сортирует векторы PQ по приоритету для улучшения локальности данных;</p></li>
<li><p>Кэш PQ в DRAM (pq_read_page_cache_size), в котором кэшируются часто используемые данные PQ.</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">Пример конфигурации<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">Параметры AISAQ<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ наследует некоторые параметры от DISKANN — <code translate="no">max_degree</code>, <code translate="no">search_list_size</code> и <code translate="no">pq_code_budget_gb_ratio</code>.</p>
<p>В отличие от DiskANN, AISAQ поддерживает только навигацию по PQ и не поддерживает кодек навигации RABITQ, предлагаемый DiskANN.</p>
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
    </button></h3><p>Эти параметры влияют на то, как строится индекс AISAQ. Их настройка может повлиять на размер индекса, время построения и качество поиска.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>Управляет максимальным количеством связей (ребер), которые может иметь каждая точка данных в графе Vamana.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, 512]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">56</code></p></td>
     <td><p>Более высокие значения создают более плотные графы, что потенциально увеличивает коэффициент воспроизведения (поиск более релевантных результатов), но также увеличивает использование памяти и время построения. В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [10, 100].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>Во время построения индекса этот параметр определяет размер пула кандидатов, используемого при поиске ближайших соседей для каждого узла. Для каждого узла, добавляемого в граф, алгоритм ведёт список search_list_size лучших кандидатов, найденных на данный момент. Поиск соседей прекращается, когда этот список больше не может быть улучшен. Из этого окончательного пула кандидатов выбираются узлы с наибольшей степенью (max_degree) для формирования окончательных ребер.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, 512]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">100</code></p></td>
     <td><p>Более высокое значение search_list_size увеличивает вероятность нахождения истинных ближайших соседей для каждого узла, что может привести к повышению качества графа и улучшению производительности поиска (коэффициента восстановления). Однако это достигается за счет значительного увеличения времени построения индекса. Это значение всегда должно быть установлено на величину, большую или равную max_degree.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>Количество векторов PQ, хранящихся непосредственно в каждом узле индекса (считываются при доступе к узлу для сокращения операций ввода-вывода)</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [0, <em>max_degree</em>]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">-1</code></p></td>
     <td><p>Более высокие значения <code translate="no">inline_pq</code> повышают производительность, но увеличивают занимаемое место на диске.</p><p>Установите <code translate="no">inline_pq</code>= 0 для AISAQ в масштабируемом режиме.</p><p>Установите <code translate="no">inline_pq</code>= -1, чтобы автоматически заполнить любое неиспользуемое пространство в индексе векторами PQ для дальнейшей оптимизации AISAQ в режиме масштабирования.</p><p>Установите <code translate="no">inline_pq</code>=<em>max_degree</em> для AISAQ в режиме производительности.</p><p><code translate="no">inline_pq</code> Настройки в диапазоне от 0 до <em>max_degree</em> позволяют регулировать баланс между производительностью и потреблением дискового пространства.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>Перегруппировать структуру данных векторов PQ для улучшения локальности данных и сокращения числа обращений к диску во время поиска (игнорируется в режиме производительности).</p></td>
     <td><p><strong>Тип</strong>: Булево значение</p><p><strong>Диапазон</strong>: [true, false]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">true</code></p></td>
     <td><p>Если значение true, количество операций ввода-вывода во время поиска сокращается при незначительном увеличении объёма памяти и времени построения индекса.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>Количество возможных точек входа для оптимизации выбора точки входа при поиске.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [0, 1000]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">100</code></p></td>
     <td><p>Более высокие значения могут сократить время поиска за счёт начала поиска с более близкой точки входа.</p><p>Устанавливайте более высокие значения для больших сегментов (например, для векторов размером 10 млн и более используйте значение 1000).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>Регулирует размер кодов PQ (сжатых представлений точек данных) по сравнению с размером несжатых данных.</p></td>
     <td><p><strong>Тип</strong>: Float</p><p><strong>Диапазон</strong>: (0,0; 0,25]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Более высокое соотношение приводит к более точным результатам поиска, позволяя эффективно сохранять больше информации об исходных векторах, но увеличивает вычислительную сложность при поиске.</p><p>В большинстве случаев мы рекомендуем устанавливать значение в пределах следующего диапазона: (0,0417; 0,25].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>Регулирует размер PQ-кодов высокоточных векторов, хранящихся в индексе (используемых для повторного ранжирования), по сравнению с размером несжатых данных.</p></td>
     <td><p><strong>Тип</strong>: Float</p><p><strong>Диапазон</strong>: [0, 0,25]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">0.25</code></p></td>
     <td><p>При значении по умолчанию 0,25 векторы будут квантованы до 25% от их исходного размера (сжатие в 4 раза), что позволит сократить занимаемое место на диске с относительно минимальным ущербом для точности.</p><p>Установите значение 0, чтобы хранить векторы с полной точностью в дисковом индексе для повторного ранжирования. Более высокое значение обеспечивает более высокий коэффициент воспроизведения, но увеличивает использование дискового пространства.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>Размер кэша векторов PQ в DRAM (байты). Кэш векторов PQ загружается во время загрузки индекса и используется во время поиска для сокращения количества операций ввода-вывода (игнорируется в режиме производительности).</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [0, 1073741824]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">0</code></p></td>
     <td><p>Более объёмный кэш повышает производительность запросов, но увеличивает использование памяти DRAM.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>Механизм ввода-вывода, используемый для чтения векторов PQ с диска. Настройка применяется при загрузке индекса.</p></td>
     <td><p><strong>Тип</strong>: Строка</p><p><strong>Параметры</strong>: <code translate="no">aio</code>, <code translate="no">uring</code></p><p><strong>Значение по умолчанию</strong>: <code translate="no">aio</code></p></td>
     <td><p>Сохранить значение по умолчанию (<code translate="no">aio</code>). В настоящее время активен только механизм по умолчанию « <code translate="no">aio</code> »; параметр « <code translate="no">uring</code> » зарезервирован для использования в будущем.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>Управляет объемом DRAM, используемым для кэширования часто используемых узлов индекса</p><p>Этот кэш загружается во время загрузки индекса и используется во время поиска для сокращения количества операций ввода-вывода.</p></td>
     <td><p><strong>Тип</strong>: Float</p><p><strong>Диапазон</strong>: [0,0; 0,3)</p><p><strong>Значение по умолчанию</strong>: <code translate="no">0</code></p></td>
     <td><p>Более высокое значение выделяет больше памяти для кэширования, что снижает количество операций ввода-вывода на диск, но потребляет больше системной памяти. Более низкое значение использует меньше памяти для кэширования, что потенциально может увеличить потребность в доступе к диску.</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">Параметры поиска по индексу<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Эти параметры влияют на то, как AISAQ выполняет поиск. Их настройка может повлиять на скорость поиска, задержку и использование ресурсов.</p>
<table>
   <tr>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Во время операции поиска этот параметр определяет размер пула кандидатов, который алгоритм поддерживает при обходе графа. Более высокое значение увеличивает вероятность нахождения истинных ближайших соседей (более высокий показатель полноты), но также увеличивает задержку поиска.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [topk, int32_max]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">16</code></p></td>
     <td><p>Для достижения оптимального баланса между производительностью и точностью рекомендуется установить это значение равным или немного превышающим количество результатов, которые необходимо получить (top_k).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>Регулирует степень параллелизма во время поиска, определяя максимальное количество параллельных запросов ввода-вывода на диск для чтения узлов индекса.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, 16]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">2</code></p></td>
     <td><p>Более высокие значения увеличивают степень параллелизма, что может ускорить поиск на системах с мощными процессорами и SSD-накопителями. Однако установка слишком высокого значения может привести к чрезмерной конкуренции за ресурсы.</p><p>В большинстве случаев рекомендуется установить значение 2.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>Управляет степенью параллелизма во время поиска, определяя максимальное количество параллельных запросов ввода-вывода на диск для чтения групп соседних векторов PQ (игнорируется в режиме производительности).</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [1, 4], должно быть &lt;= <em>beamwidth</em></p><p><strong>Значение по умолчанию</strong>: <code translate="no">1</code></p></td>
     <td><p>Более высокие значения увеличивают степень параллелизма, что может ускорить поиск на системах с мощными процессорами и SSD-накопителями. Однако установка слишком высокого значения может привести к чрезмерной конкуренции за ресурсы, так как каждая группа соседних векторов PQ может содержать до max_degree векторов.</p><p>В большинстве случаев рекомендуется установить значение 1.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>Размер кэша чтения PQ в DRAM на каждый поток поиска (в байтах). В нём кэшируются часто используемые страницы данных, содержащие векторы PQ (игнорируется в режиме производительности и применяется только при установленном значении rearrange в true).</p><p>Память кэша чтения PQ повторно используется во всех сегментах AISAQ.</p></td>
     <td><p><strong>Тип</strong>: Целое число</p><p><strong>Диапазон</strong>: [0, 33554432]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>Более объёмный кэш повышает производительность запросов, но увеличивает использование DRAM.</p><p>Рекомендуемые значения варьируются от 2 Мбайт для небольших сегментов (1 млн векторов), 5 Мбайт для средних сегментов (50 млн векторов) и 10 Мбайт для больших сегментов (250 млн векторов).</p></td>
   </tr>
</table>
