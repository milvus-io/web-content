---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  Индекс IVF_PQ — это алгоритм индексирования на основе квантования,
  предназначенный для приближенного поиска ближайших соседей в высокоразмерных
  пространствах. Хотя он и не так быстр, как некоторые методы, основанные на
  графах, IVF_PQ зачастую требует значительно меньше памяти, что делает его
  практичным выбором для работы с большими наборами данных.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>Индекс <strong>IVF_PQ</strong> — это алгоритм индексирования <strong>на основе квантования</strong>, предназначенный для приближённого поиска ближайших соседей в высокоразмерных пространствах. Хотя <strong>IVF_PQ</strong> и не так быстр, как некоторые методы, основанные на графах, <strong>он</strong> часто требует значительно меньше памяти, что делает его практичным выбором для больших наборов данных.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> — это аббревиатура от <strong>«Inverted File with Product Quantization»</strong>(инвертированный файл с продуктовой квантова <strong>нием</strong>), гибридного подхода, сочетающего индексирование и сжатие для эффективного векторного поиска и извлечения данных. Он использует два основных компонента: <strong>инвертированный файл (IVF)</strong> и <strong>продуктовую квантование (PQ)</strong>.</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF можно сравнить с созданием указателя в книге. Вместо того чтобы просматривать каждую страницу (или, в нашем случае, каждый вектор), вы ищете конкретные ключевые слова (кластеры) в указателе, чтобы быстро найти соответствующие страницы (векторы). В нашем сценарии векторы сгруппированы в кластеры, и алгоритм будет выполнять поиск в нескольких кластерах, близких к вектору запроса.</p>
<p>Вот как это работает:</p>
<ol>
<li><p><strong>Кластеризация:</strong> ваш набор данных векторов делится на заданное количество кластеров с помощью алгоритма кластеризации, такого как k-средних. Каждый кластер имеет центроид (вектор, представляющий кластер).</p></li>
<li><p><strong>Присвоение:</strong> каждый вектор присваивается кластеру, центроид которого находится ближе всего к нему.</p></li>
<li><p><strong>Обратный индекс:</strong> создается индекс, сопоставляющий центроид каждого кластера со списком векторов, отнесенных к этому кластеру.</p></li>
<li><p><strong>Поиск:</strong> при поиске ближайших соседей алгоритм поиска сравнивает вектор запроса с центроидами кластеров и выбирает наиболее подходящие кластеры. Затем поиск сужается до векторов, находящихся в пределах этих выбранных кластеров.</p></li>
</ol>
<p>Чтобы узнать больше о технических деталях, обратитесь к <a href="/docs/ru/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>Квантование произведения (PQ)</strong> — это метод сжатия высокоразмерных векторов, который значительно сокращает требования к объёму хранения и одновременно обеспечивает быстрый поиск по сходству.</p>
<p>Процесс PQ включает следующие ключевые этапы:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Разложение по измерениям</strong>: алгоритм начинается с разложения каждого высокоразмерного вектора на <code translate="no">m</code> подвекторов одинакового размера. Это разложение преобразует исходное D-мерное пространство в <code translate="no">m</code> непересекающихся подпространств, где каждое подпространство содержит <em>D/m</em> измерений. Параметр <code translate="no">m</code> управляет степенью детализации разложения и напрямую влияет на степень сжатия.</p></li>
<li><p><strong>Генерация кодовой книги подпространства</strong>: в пределах каждого подпространства алгоритм применяет <a href="https://en.wikipedia.org/wiki/K-means_clustering">кластеризацию методом k-средних</a> для выделения набора репрезентативных векторов (центроидов). Эти центроиды в совокупности образуют кодовую книгу для данного подпространства. Число центроидов в каждом кодовом словаре определяется параметром <code translate="no">nbits</code>, причём каждый кодовый словарь содержит<sup>2nbits</sup> центроидов. Например, если <code translate="no">nbits = 8</code>, каждый кодовый словарь будет содержать 256 центроидов. Каждому центроиду присваивается уникальный индекс длиной <code translate="no">nbits</code> битов.</p></li>
<li><p><strong>Векторное</strong> <strong>квантование</strong>: для каждого подвектора исходного вектора алгоритм PQ определяет его ближайший центроид в соответствующем подпространстве с использованием определённого типа метрики. Этот процесс эффективно сопоставляет каждый подвектор с ближайшим к нему представительным вектором в кодовой книге. Вместо хранения полных координат подвектора сохраняется только индекс соответствующего центроида.</p></li>
<li><p><strong>Сжатое представление</strong>: окончательное сжатое представление состоит из <code translate="no">m</code> индексов, по одному из каждого подпространства, которые в совокупности называются <strong>кодами PQ</strong>. Такое кодирование сокращает объем памяти, требуемый для хранения, с <em>D × 32</em> бита (при использовании 32-битных чисел с плавающей запятой) до <em>m</em> × <em>n</em> битов, обеспечивая значительное сжатие при сохранении возможности аппроксимации векторных расстояний.</p></li>
</ol>
<p>Более подробную информацию о настройке и оптимизации параметров см. в разделе <a href="/docs/ru/ivf-pq.md#Index-params">«Параметры индекса</a>».</p>
<div class="alert note">
<p>Рассмотрим вектор с <em>D = 128</em> измерениями, использующий 32-битные числа с плавающей запятой. При параметрах PQ <em>m = 64</em> (подвекторы) и <em>nbits = 8</em> (следовательно, <em>k =</em><sup>2⁸</sup> <em>= 256</em> центроидов на подпространство) можно сравнить требования к объему памяти:</p>
<ul>
<li><p>Исходный вектор: 128 измерений × 32 бита = 4 096 бит</p></li>
<li><p>Вектор, сжатый с помощью PQ: 64 подвектора × 8 бит = 512 бит</p></li>
</ul>
<p>Это означает 8-кратное сокращение объёма памяти.</p>
</div>
<p><strong>Вычисление расстояния с помощью PQ</strong></p>
<p>При выполнении поиска сходства с использованием вектора запроса PQ обеспечивает эффективный расчёт расстояния посредством следующих шагов:</p>
<ol>
<li><p><strong>Предварительная обработка запроса</strong></p>
<ul>
<li><p>Вектор запроса разлагается н <code translate="no">m</code> -подвекторов, соответствующих исходной структуре разложения PQ.</p></li>
<li><p>Для каждого подвектора запроса и соответствующей ему кодовой книги (содержащей<sup>2nbits</sup> центроидов) вычисляются и сохраняются расстояния до всех центроидов.</p></li>
<li><p>В результате формируются <code translate="no">m</code> таблиц поиска, каждая из которых содержит<sup>2nbits</sup> расстояний.</p></li>
</ul></li>
<li><p><strong>Аппроксимация расстояний</strong></p>
<p>Для любого вектора базы данных, представленного кодами PQ, его приблизительное расстояние до вектора запроса вычисляется следующим образом:</p>
<ul>
<li><p>Для каждого из подвекторов <code translate="no">m</code> извлекается заранее вычисленное расстояние из соответствующей таблицы поиска с использованием сохраненного индекса центроида.</p></li>
<li><p>Суммируем эти расстояния <code translate="no">m</code>, чтобы получить приблизительное расстояние на основе конкретного типа метрики (например, евклидово расстояние).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Индекс <strong>IVF_PQ</strong> объединяет преимущества методов <strong>IVF</strong> и <strong>PQ</strong> для ускорения поиска. Процесс состоит из двух этапов:</p>
<ol>
<li><p><strong>Грубая фильтрация с помощью IVF</strong>: IVF разбивает векторное пространство на кластеры, сужая область поиска. Вместо того чтобы анализировать весь набор данных, алгоритм фокусируется только на кластерах, наиболее близких к вектору запроса.</p></li>
<li><p><strong>Тонкое сравнение с помощью PQ</strong>: в пределах выбранных кластеров PQ использует сжатые и квантованные векторные представления для быстрого вычисления приблизительных расстояний.</p></li>
</ol>
<p>На производительность индекса <strong>IVF_PQ</strong> существенно влияют параметры, управляющие как алгоритмом IVF, так и алгоритмом PQ. Настройка этих параметров имеет решающее значение для достижения оптимальных результатов для конкретного набора данных и приложения. Более подробную информацию об этих параметрах и о том, как их настраивать, можно найти в <a href="/docs/ru/ivf-pq.md#Index-params">разделе «Параметры индекса</a>».</p>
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
    </button></h2><p>Чтобы построить индекс « <code translate="no">IVF_PQ</code> » для векторного поля в Milvus, используйте метод ` <code translate="no">add_index()</code> `, указав ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` и дополнительные параметры индекса.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>В данной конфигурации:</p>
<ul>
<li><p><code translate="no">index_type</code>: Тип создаваемого индекса. В данном примере установите значение <code translate="no">IVF_PQ</code>.</p></li>
<li><p><code translate="no">metric_type</code>: Метод, используемый для вычисления расстояния между векторами. Поддерживаемые значения: <code translate="no">COSINE</code>, <code translate="no">L2</code> и <code translate="no">IP</code>. Подробности см. в разделе <a href="/docs/ru/metric.md">«Типы метрик</a>».</p></li>
<li><p><code translate="no">params</code>: Дополнительные параметры настройки для построения индекса.</p>
<ul>
<li><code translate="no">m</code>: Количество подвекторов, на которые будет разбит вектор.</li>
</ul>
<p>Чтобы узнать больше о параметрах построения, доступных для индекса <code translate="no">IVF_PQ</code>, см. раздел <a href="/docs/ru/ivf-pq.md#Index-building-params">«Параметры построения индекса</a>».</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>В данной конфигурации:</p>
<ul>
<li><p><code translate="no">params</code>: Дополнительные параметры настройки для поиска по индексу.</p>
<ul>
<li><code translate="no">nprobe</code>: Количество кластеров для поиска.</li>
</ul>
<p>Чтобы узнать больше о параметрах поиска, доступных для индекса « <code translate="no">IVF_PQ</code> », см. раздел <a href="/docs/ru/ivf-pq.md#Index-specific-search-params">«Параметры поиска, специфичные для индекса</a>».</p></li>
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в <code translate="no">params</code> при <a href="/docs/ru/ivf-pq.md#Build-index">создании индекса</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Количество кластеров, которые будут созданы с помощью алгоритма k-средних при построении индекса.</p></td>
     <td><p><strong>Тип</strong>: Целое число <strong>Диапазон</strong>: [1, 65536]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">128</code></p></td>
     <td><p>Более высокие значения параметра « <code translate="no">nlist</code> » улучшают показатель recall за счет создания более точных кластеров, но увеличивают время построения индекса. Оптимизируйте значение с учётом размера набора данных и доступных ресурсов. В большинстве случаев рекомендуется устанавливать значение в пределах диапазона: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>Количество подвекторов (используемых для квантования), на которые делится каждый высокоразмерный вектор в процессе квантования.</p></td>
     <td><p><strong>Тип</strong>: Целое число. <strong>Диапазон</strong>: [1, 65536]</p><p><strong>Значение по умолчанию</strong>: нет</p></td>
     <td><p>Более высокое значение <code translate="no">m</code> может повысить точность, но также увеличивает вычислительную сложность и потребление памяти. <code translate="no">m</code> должно быть делителем размерности вектора (<em>D</em>) для обеспечения правильного разложения. Обычно рекомендуется значение <em>m = D/2</em>.</p><p>В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>Количество битов, используемых для представления индекса центроида каждого подвектора в сжатом виде. Оно напрямую определяет размер каждой кодовой книги. Каждая кодовая книга будет содержать<sup>2nbits</sup> центроидов. Например, если для параметра « <code translate="no">nbits</code> » установлено значение 8, каждый подвектор будет представлен 8-битным индексом центроида. Это позволяет иметь<sup>2⁸</sup> (256) возможных центроидов в кодовой книге для данного подвектора.</p></td>
     <td><p><strong>Тип</strong>: Целое число. <strong>Диапазон</strong>: [1, 24]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">8</code></p></td>
     <td><p>Более высокое значение параметра « <code translate="no">nbits</code> » позволяет создавать более объёмные кодовые книги, что потенциально приводит к более точному представлению исходных векторов. Однако это также означает использование большего количества битов для хранения каждого индекса, что приводит к снижению степени сжатия. В большинстве случаев мы рекомендуем устанавливать значение в пределах диапазона: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Булевый флаг, определяющий, применяется ли этап уточнения во время поиска. Уточнение включает в себя переранжирование первоначальных результатов путем вычисления точных расстояний между вектором запроса и кандидатами.</p></td>
     <td><p><strong>Тип</strong>: Булево значение. <strong>Диапазон</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">false</code></p></td>
     <td><p>Установите значение « <code translate="no">true</code> », если важна высокая точность и вы готовы смириться с немного более длительным временем поиска. Используйте значение « <code translate="no">false</code> », если приоритетом является скорость и допустим небольшой компромисс в точности.</p><p>Если для параметра ` <code translate="no">refine</code> ` установлено значение ` <code translate="no">true</code>`, необходимо также задать значение параметра ` <code translate="no">refine_type</code> `; в противном случае уточнение не выполняется.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Определяет точность данных, используемых в процессе уточнения. Эта точность должна быть выше, чем у сжатых векторов (как задано параметрами <code translate="no">m</code> и <code translate="no">nbits</code> ). Требуется, если для параметра <code translate="no">refine</code> установлено значение <code translate="no">true</code>.</p></td>
     <td><p><strong>Тип</strong>: Строка. <strong>Диапазон</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Значение по умолчанию</strong>: нет</p></td>
     <td><p>Используйте <code translate="no">FP32</code> или <code translate="no">FLAT</code> для максимальной точности при более высоких затратах памяти, либо <code translate="no">SQ6</code>/<code translate="no">SQ8</code> для лучшего сжатия. <code translate="no">BF16</code> и <code translate="no">FP16</code> предлагают сбалансированную альтернативу.</p></td>
   </tr>
</table>
<p>По умолчанию IVF_PQ обучает кластеризацию k-means, которая создаёт разбиения <code translate="no">nlist</code> с использованием <strong>SuperKMeans</strong> — оптимизированной реализации k-means (по умолчанию<code translate="no">use_super_kmeans</code> установлено значение <code translate="no">true</code>). Когда размерность вектора меньше 32, при построении индекса автоматически используется стандартная кластеризация k-means. Чтобы отключить SuperKMeans, в файле <code translate="no">params</code>, отвечающем за построение индекса, установите значение параметра <code translate="no">use_super_kmeans</code> равным <code translate="no">false</code>.</p>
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в файле <code translate="no">search_params.params</code> при <a href="/docs/ru/ivf-pq.md#Search-on-index">поиске по индексу</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Параметр</p></th>
     <th><p>Описание</p></th>
     <th><p>Диапазон значений</p></th>
     <th><p>Рекомендации по настройке</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Количество кластеров для поиска кандидатов.</p></td>
     <td><p><strong>Тип</strong>: Целое число. <strong>Диапазон</strong>: [1, <em>nlist</em>]</p><p><strong>Значение по умолчанию</strong>: <code translate="no">8</code></p></td>
     <td><p>Более высокие значения позволяют просматривать больше кластеров, что повышает коэффициент обнаружения за счет расширения области поиска, но за счет увеличения задержки запроса. Установите значение <code translate="no">nprobe</code> пропорционально значению <code translate="no">nlist</code>, чтобы сбалансировать скорость и точность.</p><p>В большинстве случаев рекомендуется устанавливать значение в пределах диапазона: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Коэффициент увеличения, определяющий, сколько дополнительных кандидатов будет рассмотрено на этапе уточнения (переранжирования) по сравнению с запрашиваемыми K лучшими результатами. Применяется только в том случае, если индекс построен с параметром ` <code translate="no">refine</code> `, установленным в значение ` <code translate="no">true</code>`.</p></td>
     <td><p><strong>Тип</strong>: Float <strong>Диапазон</strong>: [1, <em>float_max</em>)</p><p><strong>Значение по умолчанию</strong>: <code translate="no">1</code></p></td>
     <td><p>Более высокие значения параметра « <code translate="no">refine_k</code> » могут улучшить полноту и точность, но также увеличат время поиска и потребление ресурсов. Значение 1 означает, что в процессе уточнения учитываются только первоначальные K лучших результатов.</p></td>
   </tr>
</table>
