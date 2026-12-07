---
id: knowhere.md
summary: Узнайте о Knowhere в Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>В этой теме представлен Knowhere — основной движок векторного выполнения Milvus.</p>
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
    </button></h2><p>Knowhere — это основной движок векторного выполнения Milvus, который включает в себя несколько библиотек векторного поиска по сходству, в том числе <a href="https://github.com/facebookresearch/faiss">Faiss</a>, <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> и <a href="https://github.com/spotify/annoy">Annoy</a>. Knowhere также разработан для поддержки гетерогенных вычислений. Он управляет тем, на каком оборудовании (CPU или GPU) выполняться построение индекса и запросы на поиск. Именно отсюда и происходит название Knowhere — «знать, где выполнять операции». В будущих версиях будет поддерживаться больше типов оборудования, включая DPU и TPU.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere в архитектуре Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>На рисунке ниже показано место Knowhere в архитектуре Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>Самый нижний уровень — это системное аппаратное обеспечение. Над ним расположены сторонние библиотеки индексирования. На верхнем уровне Knowhere взаимодействует с узлом индексации и узлом запросов через CGO, что позволяет пакетам на языке Go вызывать код на языке C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Преимущества Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>Ниже перечислены преимущества Knowhere по сравнению с Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Поддержка BitsetView</h4><p>Milvus внедряет механизм битового набора для реализации «мягкого удаления». Вектор, подвергшийся мягкому удалению, по-прежнему существует в базе данных, но не будет учитываться при поиске сходства векторов или выполнении запросов.</p>
<p>Каждый бит в битовом наборе соответствует индексированному вектору. Если вектор помечен в битовом наборе как «1», это означает, что данный вектор мягко удален и не будет учитываться при поиске векторов. Параметр битового набора применяется ко всем доступным в Knowhere API запросов к индексам Faiss, включая индексы для CPU и GPU.</p>
<p>Для получения дополнительной информации о механизме битового набора см. раздел <a href="/docs/ru/bitset.md">«bitset</a>».</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Поддержка нескольких метрик сходства для индексирования двоичных векторов</h4><p>Knowhere поддерживает <a href="/docs/ru/metric.md#HAMMING-distance">метрики Хэмминга</a>, <a href="/docs/ru/metric.md#JACCARD-distance">Жаккара</a>, Танимото, Superstructure и Substructure. Метрики Жаккара и Танимото можно использовать для измерения сходства между двумя наборами образцов, а Superstructure и Substructure — для измерения сходства химических структур.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Поддержка набора инструкций AVX512</h4><p>Помимо <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> и <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a> — наборов инструкций, уже поддерживаемых Faiss, — Knowhere также поддерживает <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>, что позволяет <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">повысить производительность построения индекса и выполнения запросов на 20–30 %</a> по сравнению с AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Автоматический выбор SIMD-инструкций</h4><p>Knowhere поддерживает автоматический вызов подходящих SIMD-инструкций (например, SIMD SSE, AVX, AVX2 и AVX512) на любом процессоре (как на локальных, так и на облачных платформах), благодаря чему пользователям не нужно вручную указывать флаг SIMD (например, «-msse4») при компиляции.</p>
<p>Knowhere создан путём рефакторинга кодовой базы Faiss. Общие функции (например, вычисление сходства), которые полагаются на SIMD-ускорение, вынесены в отдельные модули. Затем для каждой функции реализуются четыре версии (а именно: SSE, AVX, AVX2, AVX512), каждая из которых помещается в отдельный исходный файл. Затем исходные файлы компилируются по отдельности с соответствующим флагом SIMD. Таким образом, во время выполнения Knowhere может автоматически выбирать наиболее подходящие SIMD-инструкции на основе текущих флагов процессора, а затем связывать нужные указатели на функции с помощью хукинга.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Другие методы оптимизации производительности</h4><p>Ознакомьтесь со статьёй <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">«Milvus: специализированная система управления векторными данными»</a>, чтобы узнать больше об оптимизации производительности Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Структура кода Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Вычисления в Milvus в основном включают векторные и скалярные операции. Knowhere обрабатывает только операции, связанные с индексированием векторов.</p>
<p>Индекс — это структура данных, независимая от исходных векторных данных. Как правило, индексирование состоит из четырёх этапов: создание индекса, обучение данных, вставка данных и построение индекса. В некоторых приложениях искусственного интеллекта обучение наборов данных отделено от векторного поиска. Данные из наборов сначала проходят обучение, а затем вставляются в векторную базу данных, такую как Milvus, для поиска по схожести. Например, в открытых наборах данных sift1M и sift1B различаются данные для обучения и данные для тестирования.</p>
<p>Однако в Knowhere данные для обучения и для поиска являются одними и теми же. Knowhere обучает все данные в <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">сегменте</a>, а затем вставляет все обученные данные и строит для них индекс.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: базовый класс</h4><p><code translate="no">DataObj</code> является базовым классом всех структур данных в Knowhere. ` <code translate="no">Size()</code> ` — единственный виртуальный метод в ` <code translate="no">DataObj</code>`. Класс `Index` наследуется от ` <code translate="no">DataObj</code> ` с полем `"size_"`. Класс `Index` также имеет два виртуальных метода — ` <code translate="no">Serialize()</code> ` и ` <code translate="no">Load()</code>`. Класс ` <code translate="no">VecIndex</code> `, производный от ` <code translate="no">Index</code> `, является виртуальным базовым классом для всех векторных индексов. ` <code translate="no">VecIndex</code> ` предоставляет такие методы, как ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` и ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>базовый класс</span>
  
 </span></p>
<p>Некоторые другие типы индексов перечислены справа на рисунке выше.</p>
<ul>
<li><p>Индекс Faiss имеет два базовых класса: ` <code translate="no">FaissBaseIndex</code> ` для всех индексов по векторам с плавающей запятой и ` <code translate="no">FaissBaseBinaryIndex</code> ` для всех индексов по двоичным векторам.</p></li>
<li><p><code translate="no">GPUIndex</code> является базовым классом для всех индексов Faiss GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> является базовым классом для всех самостоятельно разработанных индексов. Учитывая, что в файле индекса хранятся только идентификаторы векторов, размер файла для 128-мерных векторов можно уменьшить на 2 порядка.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: поиск методом перебора</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>С технической точки зрения <code translate="no">IDMAP</code> не является индексом, а используется для поиска методом перебора. При вставке векторов в базу данных не требуется ни обучение данных, ни построение индекса. Поиск будет осуществляться непосредственно по вставленным векторным данным.</p>
<p>Однако для обеспечения согласованности кода <code translate="no">IDMAP</code> также наследуется от класса <code translate="no">VecIndex</code> со всеми его виртуальными интерфейсами. Использование <code translate="no">IDMAP</code> аналогично использованию других индексов.</p>
<h4 id="IVF-indices" class="common-anchor-header">Индексы IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Индексы IVF (inverted file) используются чаще всего. Класс ` <code translate="no">IVF</code> ` является производным от классов ` <code translate="no">VecIndex</code> ` и ` <code translate="no">FaissBaseIndex</code>`, а также расширяет функциональность классов ` <code translate="no">IVFSQ</code> ` и ` <code translate="no">IVFPQ</code>`. Класс ` <code translate="no">GPUIVF</code> ` является производным от классов ` <code translate="no">GPUIndex</code> ` и ` <code translate="no">IVF</code>`. Затем класс ` <code translate="no">GPUIVF</code> ` дополнительно расширяет функциональность классов ` <code translate="no">GPUIVFSQ</code> ` и ` <code translate="no">GPUIVFPQ</code>`.</p>
<p><code translate="no">IVFSQHybrid</code> — это гибридный индекс собственной разработки. Грубое квантование выполняется на GPU, а поиск в сегментах — на CPU. Этот тип индекса позволяет сократить количество копирования данных между CPU и GPU за счет использования вычислительной мощности GPU. <code translate="no">IVFSQHybrid</code> имеет такой же коэффициент полноты, как и <code translate="no">GPUIVFSQ</code>, но отличается более высокой производительностью.</p>
<p>Структура базовых классов для бинарных индексов относительно проще. <code translate="no">BinaryIDMAP</code> и <code translate="no">BinaryIVF</code> являются производными от <code translate="no">FaissBaseBinaryIndex</code> и <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Сторонние индексы</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>индексы сторонних разработчиков</span>
  
 </span></p>
<p>В настоящее время, помимо Faiss, поддерживаются только два типа сторонних индексов: индекс на основе дерева <code translate="no">Annoy</code> и индекс на основе графа <code translate="no">HNSW</code>. Эти два распространённых и часто используемых сторонних индекса являются производными от <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Добавление индексов в Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Если вы хотите добавить новые индексы в Knowhere, сначала можно ознакомиться с существующими индексами:</p>
<ul>
<li><p>Чтобы добавить индексы на основе квантования, обратитесь к <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Чтобы добавить индексы на основе графов, обратитесь к <code translate="no">HNSW</code>.</p></li>
<li><p>Чтобы добавить индексы на основе деревьев, ознакомьтесь со страницей <code translate="no">Annoy</code>.</p></li>
</ul>
<p>После ознакомления с существующим индексом вы можете выполнить следующие шаги, чтобы добавить новый индекс в Knowhere.</p>
<ol>
<li><p>Добавьте имя нового индекса в файл <code translate="no">IndexEnum</code>. Тип данных — строка.</p></li>
<li><p>Добавьте проверку валидации данных для нового индекса в файле <code translate="no">ConfAdapter.cpp</code>. Эта проверка в основном предназначена для проверки параметров при обучении и запросе данных.</p></li>
<li><p>Создайте новый файл для нового индекса. Базовый класс нового индекса должен наследовать класс ` <code translate="no">VecIndex</code>` и необходимый виртуальный интерфейс ` <code translate="no">VecIndex</code>`.</p></li>
<li><p>Добавьте логику построения нового индекса в файл <code translate="no">VecIndexFactory::CreateVecIndex()</code>.</p></li>
<li><p>Добавьте модульный тест в каталог ` <code translate="no">unittest</code> `.</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">Что дальше<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>После того как вы узнаете, как работает Knowhere в Milvus, вам также может быть интересно:</p>
<ul>
<li><p>Ознакомиться с <a href="/docs/ru/index.md">различными типами индексов, поддерживаемыми Milvus</a>.</p></li>
<li><p>Узнать о <a href="/docs/ru/bitset.md">механизме битовых наборов</a>.</p></li>
<li><p>Понять, <a href="/docs/ru/data_processing.md">как обрабатываются данные</a> в Milvus.</p></li>
</ul>
