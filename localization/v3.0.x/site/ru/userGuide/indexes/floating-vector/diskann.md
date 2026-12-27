---
id: diskann.md
title: DISKANN
summary: >-
  В масштабных сценариях, где наборы данных могут включать миллиарды или даже
  триллионы векторов, стандартные методы индексирования в памяти (например,
  HNSW, IVF_FLAT) зачастую не справляются с задачей из-за ограничений объёма
  памяти. DISKANN предлагает подход на основе диска, который решает эти
  проблемы, обеспечивая высокую точность и скорость поиска даже тогда, когда
  размер набора данных превышает объем доступной оперативной памяти.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>В масштабных сценариях, где наборы данных могут включать миллиарды или даже триллионы векторов, стандартные методы индексирования в памяти (например, <a href="/docs/ru/hnsw.md">HNSW</a>, <a href="/docs/ru/ivf-flat.md">IVF_FLAT</a>) зачастую не справляются с задачей из-за ограничений памяти. <strong>DISKANN</strong> предлагает подход на основе диска, который решает эти проблемы, обеспечивая высокую точность и скорость поиска даже при размере набора данных, превышающем объём доступной оперативной памяти.</p>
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
    </button></h2><p><strong>DISKANN</strong> сочетает в себе две ключевые технологии для эффективного векторного поиска:</p>
<ul>
<li><p><strong>Vamana Graph</strong> — <strong>дисковый</strong> <strong>графовый</strong> индекс, связывающий точки данных (или векторы) для эффективной навигации во время поиска.</p></li>
<li><p><strong>Квантование продукта (PQ)</strong> — метод сжатия <strong>в памяти</strong>, который уменьшает размер векторов, позволяя быстро производить приблизительные вычисления расстояний между векторами. Начиная с версии Milvus v3.0.6, для этих кодов навигации в памяти также можно выбрать RaBitQ; см. <a href="/docs/ru/diskann.md#RaBitQ-navigation-codes">коды навигации RaBitQ</a>.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Построение индекса<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Граф Vamana</h4><p>Граф Vamana занимает центральное место в стратегии DISKANN, основанной на использовании диска. Он способен обрабатывать очень большие наборы данных, поскольку не требует полного размещения в памяти во время или после построения.</p>
<p>На следующем рисунке показано, как строится граф Вамана.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Начальные случайные связи:</strong> каждая точка данных (вектор) представлена в виде узла в графе. Изначально эти узлы соединены случайным образом, образуя плотную сеть. Как правило, каждый узел изначально имеет около 500 ребер (или связей), что обеспечивает широкую связность.</p></li>
<li><p><strong>Оптимизация для повышения эффективности:</strong> исходный случайный граф подвергается процессу оптимизации, чтобы сделать его более эффективным для поиска. Это включает два ключевых этапа:</p>
<ul>
<li><p><strong>Удаление избыточных ребер:</strong> алгоритм отбрасывает ненужные связи на основе расстояний между узлами. На этом этапе приоритет отдается ребрам более высокого качества.</p>
<p>Параметр ` <code translate="no">max_degree</code> ` ограничивает максимальное количество ребер на узел. Более высокое значение ` <code translate="no">max_degree</code> ` приводит к более плотному графу, что потенциально позволяет найти больше релевантных соседей (более высокий показатель recall), но также увеличивает использование памяти и время поиска.</p></li>
<li><p><strong>Добавление стратегических «ярлыков»:</strong> Vamana вводит ребра дальнего действия, соединяющие точки данных, удалённые друг от друга в векторном пространстве. Эти «ярлыки» позволяют поиску быстро перемещаться по графу, обходя промежуточные узлы и значительно ускоряя навигацию.</p>
<p>Параметр « <code translate="no">search_list_size</code> » определяет глубину процесса уточнения графа. Более высокое значение параметра « <code translate="no">search_list_size</code> » расширяет поиск соседей во время построения и может повысить конечную точность, но увеличивает время построения индекса.</p></li>
</ul></li>
</ol>
<p>Для получения дополнительной информации о настройке параметров см. раздел <a href="/docs/ru/diskann.md#DISKANN-params">«Параметры DISKANN</a>».</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN использует <strong>PQ</strong> для сжатия высокоразмерных векторов в более компактные представления (<strong>коды PQ</strong>), которые хранятся в памяти для быстрого вычисления приблизительных расстояний.</p>
<p>Параметр ` <code translate="no">pq_code_budget_gb_ratio</code> ` управляет объёмом памяти, выделенным для хранения этих PQ-кодов. Он представляет собой соотношение между общим размером векторов (в гигабайтах) и пространством, выделенным для хранения PQ-кодов. Фактический бюджет PQ-кодов (в гигабайтах) можно рассчитать по следующей формуле:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>где:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> — общий размер векторов (в гигабайтах).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> — определяемое пользователем соотношение, представляющее долю от общего объема данных, зарезервированную для PQ-кодов. Этот параметр позволяет найти компромисс между точностью поиска и ресурсами памяти. Дополнительную информацию о настройке параметров см. в <a href="/docs/ru/diskann.md#Configure-DISKANN">разделе «Конфигурации DISKANN</a>».</p></li>
</ul>
<p>Технические подробности о лежащем в основе методе PQ см. в <a href="/docs/ru/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">Коды навигации RaBitQ</h4><p>Начиная с версии Milvus v3.0.6, DISKANN может использовать RaBitQ вместо PQ для кодов в памяти, которые оценивают навигацию по графу. Установите значение параметра ` <code translate="no">quant_type</code> ` равным ` <code translate="no">&quot;RABITQ&quot;</code> ` в параметрах построения индекса; если этот параметр опущен, DISKANN строит навигационные коды PQ.</p>
<p>Кодировка навигации настраивается отдельно от сжатых векторов, хранящихся на SSD:</p>
<ul>
<li><code translate="no">quant_type</code> а параметр <code translate="no">rbq_bits</code> управляет только кодами в памяти, используемыми для оценки расстояний между запросом и соседями при обходе графа Вамана. Параметр <code translate="no">rbq_bits</code> задает количество битов на измерение для этих кодов RaBitQ (от 1 до 9, по умолчанию <code translate="no">1</code>, если параметр опущен).</li>
<li>Векторы, хранящиеся на SSD, не затрагиваются: они могут оставаться несжатыми для достижения максимальной точности итоговой оценки или сжиматься с помощью PQ для экономии дискового пространства. Во время поиска DISKANN использует навигационные коды RaBitQ для ранжирования кандидатов и пересчитывает расстояния конечных результатов от векторов, прочитанных с SSD, поэтому навигационное кодирование не влияет на точность окончательной оценки.</li>
</ul>
<p>Например, для построения индекса DISKANN с 4-битными навигационными кодами RaBitQ:</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>Навигационные коды RaBitQ требуют векторов FP32 (<code translate="no">FLOAT_VECTOR</code> -полей). Поддерживаются только следующие кодеки навигации: <code translate="no">PQ</code> и <code translate="no">RABITQ</code> (с учётом регистра).</p>
</div>
<h3 id="Search-process" class="common-anchor-header">Процесс поиска<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>После построения индекса (графа Vamana на диске и кодов PQ в памяти) DISKANN выполняет поиск с помощью нейронной сети следующим образом:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Запрос и точка входа:</strong> предоставляется вектор-запрос для поиска его ближайших соседей. DISKANN начинает с выбранной точки входа в графе Вамана, часто это узел, расположенный рядом с глобальным центроидом набора данных. Глобальный центроид представляет собой среднее значение всех векторов, что помогает минимизировать расстояние обхода по графу для нахождения нужных соседей.</p></li>
<li><p><strong>Исследование окрестности:</strong> алгоритм собирает потенциальных соседей-кандидатов (окружности красного цвета на рисунке) из ребер текущего узла, используя PQ-коды в памяти для приблизительного вычисления расстояний между этими кандидатами и вектором запроса. Эти потенциальные соседи-кандидаты — это узлы, непосредственно связанные с выбранной точкой входа через ребра графа Вамана.</p></li>
<li><p><strong>Выбор узлов для точного вычисления расстояния:</strong> на основе приблизительных результатов выбирается подмножество наиболее перспективных соседей (кружки зелёного цвета на рисунке) для точной оценки расстояний с использованием их исходных, несжатых векторов. Это требует чтения данных с диска, что может быть трудоёмким процессом. DISKANN использует два параметра для управления этим тонким балансом между точностью и скоростью:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Коэффициент, регулирующий ширину поиска и определяющий, сколько соседей-кандидатов выбирается параллельно для исследования их соседей. Более высокое значение параметра « <code translate="no">beam_width_ratio</code> » приводит к более широкому исследованию, что потенциально повышает точность, но также увеличивает вычислительные затраты и количество операций ввода-вывода на диск. Ширина луча, или количество выбранных узлов, определяется по формуле: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: Доля памяти, выделенная для кэширования часто используемых дисковых данных. Такое кэширование помогает минимизировать дисковые операции ввода-вывода, ускоряя повторные поиски, поскольку данные уже находятся в памяти.</p></li>
</ul>
<p>Чтобы узнать больше о настройке параметров, обратитесь к <a href="/docs/ru/diskann.md#Configure-DISKANN">конфигурациям DISKANN</a>.</p></li>
<li><p><strong>Итеративное исследование:</strong> поиск итеративно уточняет набор кандидатов, повторно выполняя приблизительные оценки (с использованием PQ), за которыми следуют точные проверки (с использованием исходных векторов с диска), пока не будет найдено достаточное количество соседей.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Включение DISKANN в Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>По умолчанию <strong>DISKANN</strong> отключен в Milvus, чтобы приоритет отдавался скорости работы индексов в памяти для наборов данных, которые без проблем помещаются в ОЗУ. Однако, если вы работаете с огромными наборами данных или хотите воспользоваться масштабируемостью <strong>DISKANN</strong> и оптимизацией для SSD, вы можете легко включить его.</p>
<p>Вот как включить DISKANN в Milvus:</p>
<ol>
<li><p><strong>Обновите файл конфигурации Milvus</strong></p>
<ol>
<li><p>Найдите файл конфигурации Milvus<strong>.</strong> (Подробнее о том, как найти этот файл, см. в документации Milvus по настройке.)</p></li>
<li><p>Найдите параметр ` <code translate="no">queryNode.enableDisk</code> ` и установите для него значение ` <code translate="no">true</code>`:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Оптимизация хранилища для DISKANN</strong></p></li>
</ol>
<p>Для обеспечения максимальной производительности DISKANN рекомендуется хранить данные Milvus на быстром SSD-накопителе NVMe. Вот как это сделать как для автономной версии Milvus, так и для кластерных развертываний:</p>
<ul>
<li><p><strong>Автономная версия Milvus</strong></p>
<ul>
<li><p>Подключите каталог данных Milvus к SSD-накопителю NVMe внутри контейнера Milvus. Это можно сделать в файле ` <code translate="no">docker-compose.yml</code> ` или с помощью других инструментов управления контейнерами.</p></li>
<li><p>Например, если ваш SSD-накопитель NVMe смонтирован по адресу <code translate="no">/mnt/nvme</code>, вам необходимо обновить раздел « <code translate="no">volumes</code>» в файле <code translate="no">docker-compose.yml</code> следующим образом:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Кластер Milvus</strong></p>
<ul>
<li><p>Смонтируйте каталог данных Milvus на SSD-накопитель NVMe как в контейнере QueryNode, так и в контейнере IndexNode. Это можно сделать с помощью настроек оркестрации контейнеров.</p></li>
<li><p>Подвесив данные на SSD-накопитель NVMe в обоих типах узлов, вы обеспечите высокую скорость чтения и записи как для операций поиска, так и для индексирования.</p></li>
</ul></li>
</ul>
<p>После внесения этих изменений перезапустите экземпляр Milvus, чтобы настройки вступили в силу. Теперь Milvus будет использовать возможности DISKANN для обработки больших наборов данных, обеспечивая эффективный и масштабируемый векторный поиск.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Настройка DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>Параметры, связанные с DISKANN, можно настроить только через файл конфигурации Milvus (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Подробное описание параметров см. в разделе <a href="/docs/ru/diskann.md#DISKANN-params">«Параметры DISKANN</a>».</p>
<h2 id="DISKANN-params" class="common-anchor-header">Параметры DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Тонкая настройка параметров DISKANN позволяет адаптировать его поведение к вашему конкретному набору данных и рабочей нагрузке поиска, достигая оптимального баланса между скоростью, точностью и использованием памяти.</p>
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
    </button></h3><p>Эти параметры влияют на то, как строится индекс DISKANN. Их настройка может повлиять на размер индекса, время построения и качество поиска.</p>
<div class="alert note">
<p><code translate="no">MaxDegree</code>Параметры из приведенного ниже списка — <code translate="no">SearchListSize</code>, <code translate="no">PQCodeBudgetGBRatio</code> и <code translate="no">SearchCacheBudgetGBRatio</code> — можно настроить только через файл конфигурации Milvus (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>, <code translate="no">disk_pq_dims</code>, а параметры навигации (<code translate="no">quant_type</code> и <code translate="no">rbq_bits</code>) задаются в параметрах построения индекса, как показано в <a href="/docs/ru/diskann.md#RaBitQ-navigation-codes">кодах навигации RaBitQ</a>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Управляет максимальным количеством соединений (ребер), которые может иметь каждая точка данных в графе Vamana.</p></td>
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [1, 512]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">56</code></p></td>
     <td><p>Более высокие значения создают более плотные графы, что потенциально увеличивает коэффициент охвата (поиск более релевантных результатов), но также увеличивает использование памяти и время построения. 
 В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Во время построения индекса этот параметр определяет размер пула кандидатов, используемого при поиске ближайших соседей для каждого узла. Для каждого узла, добавляемого в граф, алгоритм ведёт список <code translate="no">search_list_size</code> лучших кандидатов, найденных на данный момент. Поиск соседей прекращается, когда этот список больше нельзя улучшить. Из этого окончательного пула кандидатов выбираются лучшие <code translate="no">max_degree</code> узлы для формирования окончательных ребер.</p></td>
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [1, <em>int_max</em>]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">100</code></p></td>
     <td><p>Более высокое значение <code translate="no">search_list_size</code> увеличивает вероятность нахождения истинных ближайших соседей для каждого узла, что может привести к повышению качества графа и улучшению производительности поиска (коэффициента восстановления). Однако это достигается за счёт значительного увеличения времени построения индекса. Это значение всегда должно быть не меньше <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Управляет объёмом памяти, выделяемой для кэширования часто используемых частей графа во время построения индекса.</p></td>
     <td><p><strong>Тип</strong>: Float
 <strong>Диапазон</strong>: [0.0, 0.3)</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Более высокое значение выделяет больше памяти для кэширования, что значительно сокращает количество операций ввода-вывода на диск, но потребляет больше системной памяти. Более низкое значение использует меньше памяти для кэширования, что потенциально может увеличить потребность в доступе к диску.
В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [0.0, 0.3).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Пропускает второй раунд уточнения при построении графа Vamana, что ускоряет построение индекса за счёт небольшого снижения показателя recall (построение ускоряется примерно на 30 % при снижении показателя recall примерно на 1 %).</p></td>
     <td><p><strong>Тип</strong>: логическое значение<br><strong>Диапазон</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]<br><strong>Значение по умолчанию</strong>: <code translate="no">false</code></p></td>
     <td><p>Установите значение <code translate="no">true</code>, если время построения индекса важнее, чем последний процентный пункт воспроизводимости, например, при частых полных перестроениях или в условиях ограниченного времени на построение. Оставьте значение по умолчанию <code translate="no">false</code> для максимальной воспроизводимости.</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Управляет размером кодов PQ (сжатых представлений точек данных) по сравнению с размером несжатых данных.</p></td>
     <td><p><strong>Тип</strong>: Float
 <strong>Диапазон</strong>: (0.0, 0.25]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Более высокое соотношение обеспечивает более точные результаты поиска за счет выделения большей доли памяти для кодов PQ, что позволяет эффективно хранить больше информации об исходных векторах. Однако это требует большего объема памяти, что ограничивает возможности обработки больших наборов данных.
 Меньшее соотношение снижает потребление памяти, но потенциально ухудшает точность, поскольку меньшие коды PQ сохраняют меньше информации. Этот подход подходит для сценариев, где важны ограничения по памяти, потенциально позволяя индексировать более крупные наборы данных.</p>
<p>В большинстве случаев мы рекомендуем устанавливать значение в пределах следующего диапазона: (0,0625; 0,25]</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>Количество PQ-мер, используемых для сжатия векторов, хранящихся на SSD. В режиме « <code translate="no">0</code> » несжатые векторы хранятся на SSD, что позволяет при окончательном пересчете результатов достичь точной точности. Положительное значение означает, что векторы, сжатые с помощью PQ, хранятся на SSD для экономии дискового пространства за счёт снижения коэффициента охвата. При включенном сжатии установите для этого параметра значение, превышающее количество байтов, используемое кодами PQ в памяти.</p></td>
     <td><p><strong>Тип</strong>: Целое число<br><strong>Значение по умолчанию</strong>: <code translate="no">0</code> (несжатые векторы на SSD)</p></td>
     <td><p>Оставьте значение по умолчанию <code translate="no">0</code> для максимального показателя recall. Устанавливайте положительное значение только в том случае, если емкость SSD является ограничивающим фактором; более высокие значения обеспечивают более высокую точность, но занимают больше места на диске.</p></td>
   </tr>
   <tr>
     <td><p>Навигация (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Кодек, используемый для кодов в памяти, которые оценивают навигацию по графу. <code translate="no">PQ</code> создает коды навигации PQ; <code translate="no">RABITQ</code> создает коды навигации RaBitQ (доступно начиная с Milvus v3.0.6, только для векторных полей FP32). Этот параметр не зависит от сжатых векторов, хранящихся на SSD. Применяется к построению индекса; задайте её в параметрах построения индекса.</p></td>
     <td><p><strong>Тип</strong>: Строка<br><strong>Диапазон</strong>: [<code translate="no">PQ</code>, <code translate="no">RABITQ</code>]<br><strong>Значение по умолчанию</strong>: <code translate="no">PQ</code> (применяется при отсутствии указания)</p></td>
     <td><p>Сохраняйте значение по умолчанию <code translate="no">PQ</code>, если только вам не требуется оценка навигации на основе RaBitQ. При значении <code translate="no">RABITQ</code> размер кода в памяти линейно зависит от <code translate="no">rbq_bits</code>, поэтому значение по умолчанию <code translate="no">1</code> позволяет минимизировать объем памяти, занимаемый для навигации.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>Количество битов на измерение, используемое для кодирования навигационных кодов RaBitQ. Применяется только в том случае, если <code translate="no">quant_type</code> равно <code translate="no">RABITQ</code>. Более высокие значения улучшают точность навигационных оценок за счёт увеличения объёма памяти. Применяется при построении индекса; устанавливайте этот параметр в настройках построения индекса.</p></td>
     <td><p><strong>Тип</strong>: Целое число<br><strong>Диапазон</strong>: [1, 9]<br><strong>Значение по умолчанию</strong>: <code translate="no">1</code> (применяется при отсутствии указания)</p></td>
     <td><p>Увеличьте это значение (например, <code translate="no">4</code>), если коэффициент воспроизведения (recall) недостаточен, а задержка поиска это позволяет. Точность со стороны запроса настраивается отдельно во время поиска с помощью параметра <code translate="no">rbq_bits_query</code>.</p></td>
   </tr>
</table>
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
    </button></h3><p>Эти параметры влияют на то, как DISKANN выполняет поиск. Их настройка может повлиять на скорость поиска, задержку и использование ресурсов.</p>
<div class="alert note">
<p><code translate="no">BeamWidthRatio</code>, указанные в списке ниже, можно настроить только через конфигурационный файл Milvus (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">search_list</code>, указанные в списке ниже, можно настроить только в параметрах поиска в SDK.</p>
<p><code translate="no">rbq_bits_query</code>, указанные в списке ниже, можно настроить только в параметрах поиска в SDK, и они применимы только к индексам, построенным с помощью <code translate="no">quant_type="RABITQ"</code>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Регулирует степень параллелизма во время поиска, определяя максимальное количество параллельных запросов ввода-вывода на диск относительно количества доступных ядер ЦП.</p></td>
     <td><p><strong>Тип</strong>: Float
 <strong>Диапазон</strong>: [1, max(128 / количество ядер ЦП, 16)]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Более высокие значения увеличивают степень параллелизма, что может ускорить поиск на системах с мощными процессорами и SSD-накопителями. Однако слишком высокое значение может привести к чрезмерной конкуренции за ресурсы.
В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [1,0; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Во время операции поиска этот параметр определяет размер пула кандидатов, который алгоритм поддерживает при обходе графа. Более высокое значение увеличивает вероятность нахождения истинных ближайших соседей (более высокий показатель полноты), но также увеличивает задержку поиска.</p></td>
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [1, <em>int_max</em>]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">max(limit, 16)</code>. Явно указанное значение должно быть больше или равно <code translate="no">limit</code>.</p></td>
     <td><p>Для достижения оптимального баланса между производительностью и точностью рекомендуется установить это значение равным или немного превышающим количество результатов, которые вы хотите получить (top_k).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>Пороговое значение, определяющее, когда фильтрованный поиск переключается на стратегию PQ + Refine, на основе доли набора данных, оставшейся после фильтрации: как только доля совпадений достигает этого порога, кандидаты оцениваются с помощью кодов PQ и уточняются по векторам, считываемым из SSD. Отрицательные значения позволяют выбирать пороговое значение динамически на основе <code translate="no">limit</code>.</p></td>
     <td><p><strong>Тип</strong>: Float<br><strong>Диапазон</strong>: [-1,0; 1,0]<br><strong>Значение по умолчанию</strong>: <code translate="no">-1.0</code> (динамический порог)</p></td>
     <td><p>Сохраняйте значение по умолчанию <code translate="no">-1.0</code>, если задержка при фильтрации и поиске не вызывает нареканий. Корректируйте его только в том случае, если вам известен профиль селективности ваших фильтров: более низкое значение раньше переключает систему на режим PQ + Refine, что повышает скорость; значение, ближе к <code translate="no">1.0</code>, поддерживает обход графа до тех пор, пока фильтры не оставят пригодной большую часть набора данных, что повышает точность.</p></td>
   </tr>
   <tr>
     <td><p>Навигация (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>Количество битов, используемых для квантования вектора запроса при оценке расстояний навигации RaBitQ. Применимо только к индексам, построенным с использованием параметра ` <code translate="no">quant_type="RABITQ"</code>`. Установка значения ` <code translate="no">0</code> ` приводит к использованию неквантованного (FP32) запроса. Это влияет только на оценку навигации; расстояния в окончательных результатах по-прежнему пересчитываются на основе векторов, считываемых с SSD.</p></td>
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [0, 8]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">4</code></p></td>
     <td><p>Значение по умолчанию <code translate="no">4</code> обеспечивает баланс между скоростью навигации и точностью оценки. Уменьшите его, чтобы ускорить обход графа, если у показателя recall есть запас; установите значение <code translate="no">0</code>, если показатель recall недостаточен, а задержка позволяет это сделать.</p></td>
   </tr>
</table>
