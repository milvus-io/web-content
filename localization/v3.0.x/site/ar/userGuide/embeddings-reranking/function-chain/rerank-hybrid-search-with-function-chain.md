---
id: rerank-hybrid-search-with-function-chain.md
title: إعادة ترتيب البحث الهجين باستخدام سلسلة الدوالCompatible with Milvus 3.0.3+
summary: >-
  دمج نتائج البحث الهجين متعدد المحاور باستخدام «سلسلة الوظائف»، وتطبيق إعادة
  ترتيب الإشارات المتعددة بعد الدمج، وإعادة تقييم مسارات الاسترجاع الفردية.
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">إعادة ترتيب البحث الهجين باستخدام سلسلة الدوال<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>في <a href="/docs/ar/multi-vector-search.md">البحث الهجين،</a> يسترد كل بحث فرعي المرشحين من مجال متجه مختلف. يمكن لأدوات الترتيب المستقلة، مثل Weighted Ranker أو RRF Ranker، دمج مجموعات المرشحين هذه، لكنها لا تستطيع تطبيق خطوات تقييم إضافية بعد الدمج أو إعادة تقييم مسارات الاسترجاع الفردية قبل الدمج.</p>
<p>يوضح هذا الدليل كيفية استخدام «سلسلة الوظائف» في البحث الهجين لدمج المرشحين عبر عمليات البحث الفرعية، وإعادة ترتيب النتائج المدمجة باستخدام مؤشرات الأعمال مثل حداثة المعلومات وشعبيتها، وإعادة تقييم مسارات الاسترجاع الفردية قبل الدمج (اختياريًا).</p>
<h2 id="Limits" class="common-anchor-header">القيود<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>قبل تكوين «سلسلة الوظائف» للبحث الهجين، راجع القواعد التالية (إذا كنت جديدًا على المراحل L0 وL1 وL2، فراجع <a href="/docs/ar/function-chain-overview.md">«نظرة عامة على سلسلة الوظائف»</a>):</p>
<ul>
<li><strong>سلسلة المستوى الأعلى (<code translate="no">L2_RERANK</code> ، دمج ما بعد الاسترجاع في Proxy)</strong>: يقبل <code translate="no">hybrid_search()</code> سلسلة واحدة على الأكثر من المستوى الأعلى <code translate="no">L2_RERANK</code> ، ويجب أن يظهر مشغل <code translate="no">merge</code> الأول (والوحيد) الخاص بها في الفهرس <code translate="no">0</code>.</li>
<li><strong>سلاسل البحث الفرعية (<code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code> ، التقييم لكل استدعاء في QueryNode)</strong>: يقبل كل <code translate="no">AnnSearchRequest</code> سلاسل <code translate="no">L0_RERANK</code> و/أو <code translate="no">L1_RERANK</code> فقط (يتم رفض<code translate="no">L2_RERANK</code> و <code translate="no">merge</code> داخل عمليات البحث الفرعية). لا تنتقل المتغيرات الوسيطة عبر عمليات البحث الفرعية أو إلى سلسلة L2 من المستوى الأعلى.</li>
<li><strong>الاستبعاد المتبادل</strong>: لا يمكن دمج <code translate="no">function_chains</code> من المستوى الأعلى مع <code translate="no">ranker</code> أو <code translate="no">function_score</code> القديمة. يمكن أن تتعايش سلاسل L0/L1 لكل بحث فرعي مع <code translate="no">ranker</code> القديمة من المستوى الأعلى أو <code translate="no">function_chains</code> من المستوى الأعلى، ولكن ليس مع <code translate="no">function_score</code> من المستوى الأعلى.</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">إعداد مجموعة متعددة المتجهات<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>لنفترض عملية بحث عن مقالات تسترد النتائج المرشحة عبر حقلين متجهيين —<code translate="no">title_vec</code> (دلالات العناوين) و <code translate="no">body_vec</code> (دلالات النص الكامل) — مع تخزين <code translate="no">published_at</code> ودرجة <code translate="no">popularity</code> المعيارية في <code translate="no">[0, 1]</code>.</p>
<p>في العينة المكونة من أربع مقالات أدناه:</p>
<ul>
<li>المقال <code translate="no">101</code> يطابق استعلام <code translate="no">title_vec</code> تمامًا (<code translate="no">[1.0, 0.0]</code>)، لكن مطابقته لـ <code translate="no">body_vec</code> ضعيفة، وعمره 60 يومًا، وشعبيته منخفضة (<code translate="no">0.20</code>).</li>
<li>المقال <code translate="no">102</code> قوي على كلا المتجهين، ونُشر على <code translate="no">REFERENCE_TIME</code> ، ويحظى بشعبية كبيرة (<code translate="no">0.90</code>).</li>
<li>المقال <code translate="no">103</code> متوازن عبر كلا المحورين، عمره 15 يومًا، ويحظى بشعبية (<code translate="no">0.80</code>).</li>
<li>المقال <code translate="no">104</code> يطابق استعلام <code translate="no">body_vec</code> تمامًا (<code translate="no">[1.0, 0.0]</code>)، ونُشر منذ 5 أيام، ويحظى بأعلى مستوى من الشعبية (<code translate="no">0.95</code>).</li>
</ul>
<p>اتصل بـ Milvus، وأنشئ المجموعة، وأدخل المقالات الأربعة:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_hybrid_demo&quot;</span>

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
schema.add_field(<span class="hljs-string">&quot;title_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)
schema.add_field(<span class="hljs-string">&quot;body_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;title_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)
index_params.add_index(field_name=<span class="hljs-string">&quot;body_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    <span class="hljs-keyword">return</span> (REFERENCE_TIME - timedelta(days=days_ago)).isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.4</span>, <span class="hljs-number">0.9165</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Hybrid search with function chains&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.3122</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.1990</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Multi-signal ranking patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">15</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.5268</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.92</span>, <span class="hljs-number">0.3919</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production indexing checklist&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">5</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
]

client.insert(collection_name=collection_name, data=articles)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">دمج عمليات البحث الفرعية وتطبيق إعادة الترتيب بعد الدمج<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>حدد بحثين فرعيين من نوع « <code translate="no">AnnSearchRequest</code> » — أحدهما على <code translate="no">title_vec</code> والآخر على <code translate="no">body_vec</code>— وقم بتمرير سلسلة « <code translate="no">L2_RERANK</code> » من المستوى الأعلى تبدأ بـ <code translate="no">merge</code> ثم تدمج معايير الحداثة والشعبية:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

req_title = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

req_body = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;body_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

<span class="highlighted-comment-line">hybrid_l2_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_fresh_popular&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)</span>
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
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=hybrid_l2_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>النتيجة المتوقعة:</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>يحتل المقال <code translate="no">102</code> المرتبة الأولى لأنه يجمع بين صلة قوية بين العنوان والنص مع أقصى درجة من الحداثة وشعبية عالية. يتقدم المقال <code translate="no">104</code> على <code translate="no">103</code> نظرًا لحداثته التي تبلغ 5 أيام وشعبيته الأعلى (<code translate="no">0.95</code>)، بينما يخرج المقال <code translate="no">101</code>—على الرغم من تطابقه التام مع <code translate="no">title_vec</code> — من المراكز الثلاثة الأولى لأنه يعود إلى 60 يومًا مضت ويتمتع بشعبية منخفضة.</p>
<p>يتم تنفيذ السلسلة بالترتيب بعد اكتمال كلتا العمليتين الفرعيتين للبحث:</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> تقوم بإزالة التكرارات من النتائج المرشحة عبر <code translate="no">req_title</code> و <code translate="no">req_body</code> وتكتب النتيجة المدمجة الأولية إلى <code translate="no">$score</code>.</li>
<li>يحسب الرابط الأول <code translate="no">map</code> الرابط <code translate="no">freshness</code> من <code translate="no">published_at</code>.</li>
<li>تقوم الدالة الثانية <code translate="no">map</code> بدمج القيم المدمجة <code translate="no">$score</code> و <code translate="no">freshness</code> و <code translate="no">popularity</code> ، بينما تقوم الدالة الثالثة <code translate="no">map</code> بتقريب <code translate="no">$score</code> إلى أربعة أرقام عشرية.</li>
<li><code translate="no">sort</code> يُرتب المرشحين حسب <code translate="no">$score</code> النهائي تنازليًّا (يُحسم التعادل بـ <code translate="no">$id</code> تصاعديًّا)، ويحتفظ <code translate="no">limit(3)</code> بالنتائج الثلاثة الأولى.</li>
</ol>
<div class="alert note">
<blockquote>
<p>إذا حذفت <code translate="no">limit(...)</code> من سلسلة L2 هجينة من المستوى الأعلى، فإن Milvus يطبق <code translate="no">limit</code> و <code translate="no">offset</code> من <code translate="no">hybrid_search()</code>. وعندما تدرج L2 صريحًا <code translate="no">limit(...)</code> ، فإن هذا المشغل يتحكم في ترقيم الصفحات النهائي.</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">اختر استراتيجية دمج<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>حدد استراتيجية «التجميع حسب التوزيع» ( <code translate="no">merge</code> ) بناءً على ما إذا كانت عمليات البحث الفرعية تشترك في توزيعات درجات قابلة للمقارنة:</p>
<table>
<thead>
<tr><th style="text-align:left">الاستراتيجية</th><th style="text-align:left">متى تختارها</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">تستخدم عمليات البحث الفرعية مقاييس مختلفة أو مقاييس درجات غير متوافقة (مثل <code translate="no">COSINE</code> الكثيفة و <code translate="no">BM25</code> المتفرقة) حيث يكون ترتيب المرتبة أكثر أهمية من حجم الدرجة الأولية.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">تكون درجات التشابه الأولية ذات مغزى وترغب في الحصول على أوزان صريحة لكل مسار.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>، <code translate="no">&quot;sum&quot;</code> ، <code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">ترغب في تجميع الدرجات بوزن متساوٍ عبر عمليات البحث الفرعية دون أوزان لكل مسار.</td></tr>
</tbody>
</table>
<p>على سبيل المثال، يؤدي التبديل إلى «دمج الترتيب المتبادل» (Reciprocal Rank Fusion) القائم على الترتيب دون إشارات تجارية بعد الدمج إلى تغيير الترتيب بشكل جذري:</p>
<pre><code translate="no" class="language-python">rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

rrf_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=rrf_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> rrf_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>النتيجة المتوقعة:</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>بدون تعديلات تتعلق بالحداثة أو الشعبية، يعيد «دمج الترتيب المتبادل» (RRF) القائم على الترتيب المقالة <code translate="no">101</code> إلى المركز الأول لأنها تحتل المرتبة الأولى في مسار «الترتيب المتبادل» ( <code translate="no">title_vec</code> ) ذي الوزن الأعلى (<code translate="no">0.7</code>).</p>
<p>للاطلاع على نطاقات المعلمات الكاملة والقيم الافتراضية لكل استراتيجية من استراتيجيات <code translate="no">merge</code> ، راجع <a href="/docs/ar/function-chain-reference.md">مرجع سلسلة الوظائف</a>.</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">إعادة تقييم عمليات البحث الفرعية الفردية في L0 أو L1<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>عندما يحتاج مسار استرجاع واحد إلى تقييم مبكر خاص به أو تقليص المرشحين قبل الدمج، قم بربط سلسلة <code translate="no">L0_RERANK</code> أو <code translate="no">L1_RERANK</code> مباشرةً بـ <code translate="no">AnnSearchRequest</code>.</p>
<p>يُدمج المثال أدناه <code translate="no">popularity</code> في <code translate="no">req_title</code> عند <code translate="no">L0_RERANK</code> مع ترك <code translate="no">req_body</code> دون تغيير، ثم يُدمج كلا المسارين عند المستوى الأعلى <code translate="no">L2_RERANK</code> دون خطوات <code translate="no">map</code> بعد الدمج:</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">title_l0_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;title_popularity_l0&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.num_combine(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.8</span>, <span class="hljs-number">0.2</span>],</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>
<span class="highlighted-comment-line"></span>
<span class="highlighted-comment-line">req_title_with_l0 = AnnSearchRequest(</span>
<span class="highlighted-comment-line">    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],</span>
<span class="highlighted-comment-line">    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,</span>
<span class="highlighted-comment-line">    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},</span>
<span class="highlighted-comment-line">    limit=<span class="hljs-number">4</span>,</span>
<span class="highlighted-comment-line">    function_chains=title_l0_chain,</span>
<span class="highlighted-comment-line">)</span>

fusion_only_l2 = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weighted_fusion&quot;</span>)
    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

sub_chain_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title_with_l0, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=fusion_only_l2,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> sub_chain_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>الناتج المتوقع:</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>يؤدي تقييم <code translate="no">req_title</code> بواسطة <code translate="no">popularity</code> في L0 إلى خفض تصنيف المقالة <code translate="no">101</code> قبل حتى بدء عملية الدمج، مما يؤدي إلى إخراجها من المراكز الثلاثة الأولى دون إضافة أي عامل <code translate="no">map</code> بعد الدمج. ونظرًا لعدم تطبيق أي تدهور في حداثة المعلومات بعد الدمج هنا، تظل المقالة <code translate="no">103</code> متقدمة على <code translate="no">104</code>.</p>
<p>عندما تعيد سلسلة بحث فرعية كتابة <code translate="no">$score</code> ، يحافظ Milvus على النتيجة المعاد كتابتها في عملية الدمج ذات المستوى الأعلى بدلاً من إعادة تطبيعها كمقياس مسافة غير معدل. لا تنتقل المتغيرات الوسيطة التي تم إنشاؤها في سلسلة بحث فرعية إلى عمليات بحث فرعية أخرى أو إلى سلسلة L2 ذات المستوى الأعلى.</p>
<h2 id="Clean-up" class="common-anchor-header">التنظيف<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بإزالة مجموعة العينات عند الانتهاء:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">الخطوات التالية<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>راجع جميع استراتيجيات <code translate="no">merge</code> ومصفوفات المراحل والحدود في <a href="/docs/ar/function-chain-reference.md">مرجع سلسلة الوظائف</a>.</li>
<li>تعرف على كيفية تقييم المرشحين باستخدام نموذج مدرب في المستوى L0 في " <a href="/docs/ar/rerank-with-xgboost.md">إعادة الترتيب باستخدام XGBoost</a>".</li>
<li>قارن بين الأساليب وقم بتحويل مسارات " <code translate="no">WeightedRanker</code> " أو " <code translate="no">RRFRanker</code> " المستقلة في <a href="/docs/ar/choose-between-function-chain-and-rerank-functions.md">"الاختيار بين سلسلة الوظائف ووظائف إعادة الترتيب</a>".</li>
</ul>
