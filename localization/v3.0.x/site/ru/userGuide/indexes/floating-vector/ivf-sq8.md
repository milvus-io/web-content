---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  Индекс IVF_SQ8 — это алгоритм индексирования на основе квантования,
  разработанный для решения задач крупномасштабного поиска по сходству. Данный
  тип индекса обеспечивает более быстрый поиск при значительно меньшем объёме
  занимаемой памяти по сравнению с методами исчерпывающего поиска.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p>Индекс <strong>IVF_SQ8</strong> — это алгоритм индексирования <strong>на основе квантования</strong>, разработанный для решения задач крупномасштабного поиска по схожести. Этот тип индекса обеспечивает более быстрый поиск при значительно меньшем объёме занимаемой памяти по сравнению с методами исчерпывающего поиска.</p>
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
    </button></h2><p>Индекс IVF_SQ8 построен на двух ключевых компонентах:</p>
<ul>
<li><p><strong>Инвертированный файл (IVF)</strong>: организует данные в кластеры, позволяя алгоритму поиска сосредоточиться только на наиболее релевантных подмножествах векторов.</p></li>
<li><p><strong>Скалярная квантование (SQ8)</strong>: сжимает векторы до более компактной формы, что позволяет значительно сократить объем используемой памяти, сохраняя при этом достаточную точность для быстрого вычисления схожести.</p></li>
</ul>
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
    </button></h3><p>IVF — это как создание указателя в книге. Вместо того чтобы просматривать каждую страницу (или, в нашем случае, каждый вектор), вы ищете в указателе конкретные ключевые слова (кластеры), чтобы быстро найти нужные страницы (векторы). В нашем сценарии векторы сгруппированы в кластеры, и алгоритм будет выполнять поиск в нескольких кластерах, близких к вектору запроса.</p>
<p>Вот как это работает:</p>
<ol>
<li><p><strong>Кластеризация:</strong> ваш набор данных векторов делится на заданное количество кластеров с помощью алгоритма кластеризации, такого как k-средних. Каждый кластер имеет центроид (вектор, представляющий кластер).</p></li>
<li><p><strong>Присвоение:</strong> каждый вектор присваивается кластеру, центроид которого находится ближе всего к нему.</p></li>
<li><p><strong>Обратный индекс:</strong> создается индекс, сопоставляющий центроид каждого кластера со списком векторов, отнесенных к этому кластеру.</p></li>
<li><p><strong>Поиск:</strong> при поиске ближайших соседей алгоритм поиска сравнивает вектор запроса с центроидами кластеров и выбирает наиболее подходящие кластеры. Затем поиск сужается до векторов, находящихся в пределах этих выбранных кластеров.</p></li>
</ol>
<p>Чтобы узнать больше о технических деталях, обратитесь к <a href="/docs/ru/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Скалярное квантование (SQ) — это метод, используемый для уменьшения размера высокоразмерных векторов путем замены их значений на более компактные представления. В варианте <strong>SQ8</strong> для хранения значений каждого измерения вектора используются 8-битные целые числа вместо стандартных 32-битных чисел с плавающей запятой. Это значительно сокращает объем памяти, необходимый для хранения данных.</p>
<p>По умолчанию Milvus применяет 8-битовый вариант. Если памяти крайне мало, параметр построения индекса « <code translate="no">sq_type</code> » также позволяет переключиться на более лёгкие варианты « <code translate="no">SQ6</code> » или « <code translate="no">SQ4</code> » с некоторой потерей точности. Подробности см. в разделе <a href="/docs/ru/ivf-sq8.md#Index-building-params">«Параметры построения индекса</a>».</p>
<p>Вот как работает SQ8:</p>
<ol>
<li><p><strong>Определение диапазона:</strong> сначала определяются минимальное и максимальное значения в векторе. Этот диапазон определяет границы квантования.</p></li>
<li><p><strong>Нормализация:</strong> значения вектора нормализуются до диапазона от 0 до 1 с помощью формулы:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Это гарантирует, что все значения пропорционально отображаются в стандартизированный диапазон, что подготавливает их к сжатию.</p></li>
<li><p><strong>8-битное сжатие:</strong> умножьте нормализованное значение на 255 (максимальное значение для 8-битного целого числа) и округлите результат до ближайшего целого числа. Это эффективно сжимает каждое значение в 8-битное представление.</p></li>
</ol>
<p>Предположим, что у вас есть значение измерения 1,2, при этом минимальное значение составляет -1,7, а максимальное — 2,3. На следующем рисунке показано, как применяется SQ8 для преобразования значения типа float32 в целое число типа int8.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Индекс IVF_SQ8 объединяет алгоритмы IVF и SQ8 для эффективного выполнения поиска по схожести:</p>
<ol>
<li><p><strong>IVF сужает область поиска</strong>: набор данных разделяется на кластеры, и при поступлении запроса IVF сначала сравнивает запрос с центроидами кластеров, выбирая наиболее релевантные кластеры.</p></li>
<li><p><strong>SQ8 ускоряет вычисления расстояний</strong>: в пределах выбранных кластеров SQ8 сжимает векторы в 8-битные целые числа, сокращая использование памяти и ускоряя вычисления расстояний.</p></li>
</ol>
<p>Используя IVF для фокусировки поиска и SQ8 для ускорения вычислений, IVF_SQ8 обеспечивает как высокую скорость поиска, так и эффективное использование памяти.</p>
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
    </button></h2><p>Чтобы построить индекс « <code translate="no">IVF_SQ8</code> » для векторного поля в Milvus, воспользуйтесь методом ` <code translate="no">add_index()</code> `, указав ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` и дополнительные параметры индекса.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>В данной конфигурации:</p>
<ul>
<li><p><code translate="no">index_type</code>: Тип создаваемого индекса. В данном примере установите значение <code translate="no">IVF_SQ8</code>.</p></li>
<li><p><code translate="no">metric_type</code>: Метод, используемый для вычисления расстояния между векторами. Поддерживаемые значения: <code translate="no">COSINE</code>, <code translate="no">L2</code> и <code translate="no">IP</code>. Подробности см. в разделе <a href="/docs/ru/metric.md">«Типы метрик</a>».</p></li>
<li><p><code translate="no">params</code>: Дополнительные параметры настройки для построения индекса.</p>
<ul>
<li><code translate="no">nlist</code>: Количество кластеров, которые будут созданы с помощью алгоритма k-средних при построении индекса.</li>
</ul>
<p>Чтобы узнать больше о параметрах построения, доступных для индекса <code translate="no">IVF_SQ8</code>, см. раздел <a href="/docs/ru/ivf-sq8.md#Index-building-params">«Параметры построения индекса</a>».</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: Количество кластеров для поиска кандидатов.</li>
</ul>
<p>Чтобы узнать больше о параметрах поиска, доступных для индекса « <code translate="no">IVF_SQ8</code> », см. раздел <a href="/docs/ru/ivf-sq8.md#Index-specific-search-params">«Параметры поиска, специфичные для индекса</a>».</p></li>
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в <code translate="no">params</code> при <a href="/docs/ru/ivf-sq8.md#Build-index">создании индекса</a>.</p>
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
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [1, 65536]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">128</code></p></td>
     <td><p>Более высокие значения параметра « <code translate="no">nlist</code> » улучшают коэффициент восстановления за счёт создания более детализированных кластеров, но увеличивают время построения индекса. Оптимизируйте значение с учётом размера набора данных и доступных ресурсов.
В большинстве случаев рекомендуется устанавливать значение в пределах диапазона: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>Вариант скалярной квантования, используемый для сжатия векторов. « <code translate="no">SQ8</code> » хранит каждое значение измерения в виде 8-битного целого числа; « <code translate="no">SQ6</code> » и « <code translate="no">SQ4</code> » хранят 6- и 4-битные коды, что позволяет сократить объем занимаемой памяти за счёт потери точности.</p></td>
     <td><p><strong>Тип</strong>: Строка
 <strong>Диапазон</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>Значение по умолчанию <code translate="no">SQ8</code> обеспечивает баланс между использованием памяти и точностью.
 Выбирайте <code translate="no">SQ6</code> или <code translate="no">SQ4</code> только в случае серьезной нехватки памяти, когда допустима небольшая потеря точности.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Булевый флаг, определяющий, применяется ли этап уточнения во время поиска. Уточнение включает в себя переранжирование начальных результатов путем вычисления точных расстояний между вектором запроса и кандидатами.</p></td>
     <td><p><strong>Тип</strong>: Булево значение
 <strong>Диапазон</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">false</code></p></td>
     <td><p>Установите значение <code translate="no">true</code>, если требуется высокая точность и вы готовы смириться с немного более длительным временем поиска. Используйте значение <code translate="no">false</code>, если приоритетом является скорость и допустим небольшой компромисс в точности.</p>
<p>Если для параметра ` <code translate="no">refine</code> ` установлено значение ` <code translate="no">true</code>`, необходимо также задать параметр ` <code translate="no">refine_type</code> `; в противном случае уточнение не выполняется.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Определяет точность данных, используемых в процессе уточнения. Эта точность должна быть выше, чем у сжатых векторов (как задано параметром <code translate="no">sq_type</code> ). Требуется, когда <code translate="no">refine</code> установлен в значение <code translate="no">true</code>.</p></td>
     <td><p><strong>Тип</strong>: Строка
 <strong>Диапазон</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Значение по умолчанию</strong>: нет</p></td>
     <td><p>Используйте <code translate="no">FP32</code> или <code translate="no">FLAT</code> для максимальной точности при более высоких затратах памяти, либо <code translate="no">SQ6</code>/<code translate="no">SQ8</code> для лучшего сжатия. <code translate="no">BF16</code> и <code translate="no">FP16</code> предлагают сбалансированную альтернативу.</p></td>
   </tr>
</table>
<p>По умолчанию IVF_SQ8 обучает кластеризацию k-means, которая создаёт разбиения <code translate="no">nlist</code> с использованием <strong>SuperKMeans</strong> — оптимизированной реализации k-means (по умолчанию<code translate="no">use_super_kmeans</code> установлено значение <code translate="no">true</code>). Когда размерность вектора меньше 32, при построении индекса автоматически используется стандартная кластеризация k-means. Чтобы отключить SuperKMeans, в файле <code translate="no">params</code>, отвечающем за построение индекса, установите значение параметра <code translate="no">use_super_kmeans</code> равным <code translate="no">false</code>.</p>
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
    </button></h3><p>В следующей таблице перечислены параметры, которые можно настроить в файле <code translate="no">search_params.params</code> при <a href="/docs/ru/ivf-sq8.md#Search-on-index">поиске по индексу</a>.</p>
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
     <td><p><strong>Тип</strong>: Целое число
 <strong>Диапазон</strong>: [1, <em>nlist</em>]</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">8</code></p></td>
     <td><p>Более высокие значения позволяют просматривать больше кластеров, повышая коэффициент обнаружения за счет расширения области поиска, но за счет увеличения задержки запроса.
Установите значение параметра ` <code translate="no">nprobe</code> ` пропорционально значению ` <code translate="no">nlist</code> `, чтобы сбалансировать скорость и точность.</p>
<p>В большинстве случаев рекомендуется устанавливать значение в пределах диапазона: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Коэффициент увеличения, определяющий, сколько дополнительных кандидатов будет рассмотрено на этапе уточнения (переранжирования) по сравнению с запрашиваемыми K лучшими результатами. Применяется только в том случае, если индекс построен с параметром ` <code translate="no">refine</code> `, установленным в значение ` <code translate="no">true</code>`.</p></td>
     <td><p><strong>Тип</strong>: Float
 <strong>Диапазон</strong>: [1, <em>float_max</em>)</p>
<p><strong>Значение по умолчанию</strong>: <code translate="no">1</code></p></td>
     <td><p>Более высокие значения параметра « <code translate="no">refine_k</code> » могут улучшить полноту и точность, но также увеличат время поиска и потребление ресурсов. Значение 1 означает, что в процессе уточнения учитываются только первоначальные K лучших результатов.</p></td>
   </tr>
</table>
