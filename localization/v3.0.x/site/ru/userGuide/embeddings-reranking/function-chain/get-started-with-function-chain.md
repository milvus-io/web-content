---
id: get-started-with-function-chain.md
title: Начало работы с Function ChainCompatible with Milvus 3.0.0+
summary: >-
  Создайте и запустите сквозную цепочку функций уровня 2, которая объединяет
  показатели векторного сходства, актуальности и популярности для
  переранжирования результатов поиска.
beta: Milvus 3.0.0+
---
<h1 id="Get-Started-with-Function-Chain" class="common-anchor-header">Начало работы с Function Chain<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Get-Started-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>Предположим, вы создаете систему поиска статей, которая должна отдавать предпочтение свежим и популярным статьям наряду с семантической релевантностью. Векторный поиск предоставляет первоначальные кандидаты и оценки схожести, а коллекция также хранит время публикации каждой статьи в <code translate="no">published_at</code> и заранее вычисленный показатель популярности (чем выше, тем лучше) в <code translate="no">popularity</code>.</p>
<p>В этом руководстве вы создадите коллекцию из пяти статей, запустите базовый векторный поиск, чтобы понаблюдать за ранжированием исключительно по сходству, а затем примените цепочку функций L2, которая определяет актуальность на основе <code translate="no">published_at</code>, объединяет актуальность и популярность с векторным сходством и возвращает три лучшие статьи с новым ранжированием.</p>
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
    </button></h2><p>Перед началом подготовьте следующую среду:</p>
<ul>
<li>Работающий экземпляр Milvus (доступен по адресу <code translate="no">http://localhost:19530</code>).</li>
<li>Клиентский SDK Milvus:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus
<button class="copy-code-btn"></button></code></pre>
<h2 id="Prepare-the-sample-collection" class="common-anchor-header">Подготовьте коллекцию примеров<button data-href="#Prepare-the-sample-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Подключитесь к Milvus и создайте одноразовую коллекцию с именем <code translate="no">function_chain_quickstart</code>. Переименуйте <code translate="no">collection_name</code>, если хотите сохранить существующую коллекцию с таким именем:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_quickstart&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=<span class="hljs-literal">False</span>,
    enable_dynamic_field=<span class="hljs-literal">False</span>,
)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;published_at&quot;</span>, DataType.TIMESTAMPTZ)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;FLAT&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>,
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Вставьте пять примеров статей, привязанных к фиксированной эталонной временной метке (<code translate="no">2026-01-01T00:00:00Z</code>), чтобы показатели актуальности и порядок ранжирования были воспроизводимы при каждом запуске. <code translate="no">published_at</code> предоставляет временную метку для расчета актуальности, а <code translate="no">popularity</code> — заранее вычисленный балл, нормированный по <code translate="no">[0, 1]</code>:</p>
<pre><code translate="no" class="language-python">REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    <span class="hljs-keyword">return</span> timestamp.isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Function chain quickstart&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.995</span>, <span class="hljs-number">0.1</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Ranking with multiple signals&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">30</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.2</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production vector search&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">10</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.8</span>, <span class="hljs-number">0.6</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">105</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Schema design patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.30</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;insert_count=<span class="hljs-subst">{insert_result[<span class="hljs-string">&#x27;insert_count&#x27;</span>]}</span>&quot;</span>)

client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>Убедитесь, что все пять объектов вставлены:</p>
<pre><code translate="no" class="language-plaintext">insert_count=5
<button class="copy-code-btn"></button></code></pre>
<h2 id="Run-a-baseline-search" class="common-anchor-header">Запустите базовый поиск<button data-href="#Run-a-baseline-search" class="anchor-icon" translate="no">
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
    </button></h2><p>Извлеките все пять статей, ранжированных исключительно по сходству <code translate="no">COSINE</code> до применения цепочки функций:</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
    <span class="hljs-string">&quot;params&quot;</span>: {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> baseline[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Базовый поиск возвращает:</p>
<pre><code translate="no" class="language-plaintext">101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
<button class="copy-code-btn"></button></code></pre>
<p>ID <code translate="no">101</code> занимает первое место, поскольку его вложение точно совпадает с вектором запроса — несмотря на то, что статье 60 дней и у неё низкий показатель популярности (<code translate="no">0.20</code>), в то время как ID <code translate="no">102</code> имеет почти такую же степень сходства (<code translate="no">0.9950</code>), опубликована на сайте <code translate="no">REFERENCE_TIME</code> и гораздо более популярна (<code translate="no">0.90</code>).</p>
<h2 id="Define-and-run-the-L2-function-chain" class="common-anchor-header">Определите и запустите цепочку функций L2<button data-href="#Define-and-run-the-L2-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Соберите цепочку <code translate="no">L2_RERANK</code> (для сравнения L2 с L0 и L1 см. <a href="/docs/ru/function-chain-overview.md">«Обзор цепочек функций»</a>), которая вычисляет оценку актуальности по адресу <code translate="no">published_at</code>, объединяет <code translate="no">$score</code>, <code translate="no">freshness</code> и <code translate="no">popularity</code>, сортирует кандидаты по переписанному <code translate="no">$score</code> и сохраняет три лучшие статьи:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

<span class="highlighted-comment-line">multisignal_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(</span>
<span class="highlighted-comment-line">        FunctionChainStage.L2_RERANK,</span>
<span class="highlighted-comment-line">        name=<span class="hljs-string">&quot;multisignal_rerank&quot;</span>,</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;published_at&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=REFERENCE_TIME_US,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * DAY_US,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;freshness&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">            mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">            weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        desc=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus выполняет эти операторы по порядку:</p>
<ol>
<li>Первый оператор <code translate="no">map</code> вычисляет экспоненциальный спад по адресу <code translate="no">published_at</code> (в микросекундах эпохи) и записывает результат в промежуточную переменную <code translate="no">freshness</code>. Статья, опубликованная по адресу <code translate="no">REFERENCE_TIME</code>, получает значение <code translate="no">1.0</code>, причём оценка уменьшается вдвое каждые 30 дней, проходящих с момента публикации по адресу <code translate="no">REFERENCE_TIME</code>.</li>
<li>Вторая функция <code translate="no">map</code> вычисляет <code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> и записывает результат обратно в <code translate="no">$score</code>. Обновление <code translate="no">$score</code> изменяет оценки без изменения порядка кандидатов.</li>
<li><code translate="no">sort</code> сортирует кандидатов по переписанному значению <code translate="no">$score</code> в порядке убывания, используя <code translate="no">$id</code> в порядке возрастания для разрешения равенства.</li>
<li><code translate="no">limit(3)</code> сохраняет первых трёх кандидатов в этом порядке.</li>
</ol>
<p>Все параметры операторов и выражений см. в <a href="/docs/ru/function-chain-reference.md">Справочнике по цепочкам функций</a>.</p>
<div class="alert note">
<blockquote>
<p>Веса выражают относительную важность без нормализации входных данных. Перед объединением сигналов в производственной среде убедитесь, что каждый сигнал использует одно и то же направление и сопоставимую шкалу — в частности, не гарантируется, что оценки <code translate="no">COSINE</code> будут находиться в диапазоне <code translate="no">[0, 1]</code>.</p>
</blockquote>
</div>
<p>Передайте <code translate="no">multisignal_chain</code> в тот же запрос на поиск через <code translate="no">function_chains</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=multisignal_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Поиск с переранжированием возвращает:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
<button class="copy-code-btn"></button></code></pre>
<h2 id="Compare-the-results" class="common-anchor-header">Сравните результаты<button data-href="#Compare-the-results" class="anchor-icon" translate="no">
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
    </button></h2><p>Цепочка функций обновляет оценки кандидатов, изменяет порядок ранжирования и сокращает ответ до трёх результатов:</p>
<table>
<thead>
<tr><th style="text-align:left">Ранг</th><th style="text-align:left">Без цепочки</th><th style="text-align:left">Оценка</th><th style="text-align:left">С цепочкой</th><th style="text-align:left">Оценка</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">1</td><td style="text-align:left">Идентификатор <code translate="no">101</code></td><td style="text-align:left">1,0000</td><td style="text-align:left">Идентификатор <code translate="no">102</code></td><td style="text-align:left">0,9865</td></tr>
<tr><td style="text-align:left">2</td><td style="text-align:left">ID <code translate="no">102</code></td><td style="text-align:left">0,9950</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,8659</td></tr>
<tr><td style="text-align:left">3</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,9798</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8137</td></tr>
<tr><td style="text-align:left">4</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
<tr><td style="text-align:left">5</td><td style="text-align:left">ID <code translate="no">105</code></td><td style="text-align:left">0,6000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
</tbody>
</table>
<p>ID <code translate="no">102</code> поднимается на первое место после того, как показатели актуальности и популярности приводят к результату <code translate="no">$score</code>. ID <code translate="no">104</code> входит в тройку лидеров, а <code translate="no">limit(3)</code> исключает остальных кандидатов.</p>
<p>Убедитесь, что <code translate="no">output_fields=[&quot;title&quot;]</code> управляет проекцией ответа независимо от полей, считываемых цепочкой:</p>
<pre><code translate="no" class="language-python">first_hit = results[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

<span class="hljs-built_in">print</span>(first_hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{first_hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;published_at&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;popularity&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;freshness&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Проверка подтверждает, что ни входные поля цепочки, ни её промежуточная переменная не появляются в <code translate="no">entity</code>:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 {&#x27;title&#x27;: &#x27;Function chain quickstart&#x27;}
False
False
False
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">Очистка<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>Удалите набор образцов после завершения учебного курса:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">Следующие шаги<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Объедините многовекторный реколл и примените переранжирование после объединения в <a href="/docs/ru/rerank-hybrid-search-with-function-chain.md">гибридном поиске Rerank с цепочкой функций</a>.</li>
<li>Оцените табличные признаки на уровне L0 в разделе <a href="/docs/ru/rerank-with-xgboost.md">«Rerank with XGBoost</a>».</li>
<li>Сравните подходы и преобразуйте существующие алгоритмы ранжирования в разделах <a href="/docs/ru/choose-between-function-chain-and-rerank-functions.md">«Выбор между цепочкой функций и функциями Rerank</a>».</li>
<li>Ознакомьтесь со <a href="/docs/ru/function-chain-reference.md">справочником по цепочке функций (Function Chain Reference)</a> для всех поддерживаемых этапов (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code>, <code translate="no">L2_RERANK</code>), гибридного поиска ( <code translate="no">merge</code>), встроенных выражений (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>) и правил совместимости.</li>
<li>Ознакомьтесь с <a href="/docs/ru/function-chain-overview.md">разделом «Обзор цепочки функций»</a>, чтобы понять, как цепочка функций работает в QueryNodes и Proxy.</li>
</ul>
