---
id: choose-between-function-chain-and-rerank-functions.md
title: اختر بين «سلسلة الدوال» و«دوال إعادة الترتيب»Compatible with Milvus 3.0.0+
summary: >-
  اختر بين «وظائف إعادة الترتيب» المستقلة و«سلسلة الوظائف» حسب السيناريو، وقم
  بتحويل أنظمة الترتيب الحالية القائمة على الترجيح و«وظائف إعادة الترتيب» (RRF)
  والتناقص والنماذج.
beta: Milvus 3.0.0+
---
<h1 id="Choose-Between-Function-Chain-and-Rerank-Functions" class="common-anchor-header">اختر بين «سلسلة الدوال» و«دوال إعادة الترتيب»<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Choose-Between-Function-Chain-and-Rerank-Functions" class="anchor-icon" translate="no">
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
    </button></h1><p>يوفر Milvus طريقتين لإعادة ترتيب نتائج البحث: <a href="/docs/ar/weighted-ranker.md">وظائف إعادة الترتيب</a> المستقلة (<code translate="no">ranker</code>) لأنماط الترتيب الشائعة ذات الخطوة الواحدة، <strong>وسلسلة الوظائف</strong> (<code translate="no">function_chains</code>) لمسارات إعادة الترتيب المخصصة متعددة الخطوات. لا تزال وظائف إعادة الترتيب المستقلة مدعومة بالكامل — لا تنتقل إلى سلسلة الوظائف إلا عندما تتجاوز متطلبات الترتيب الخاصة بك قدرات أداة ترتيب واحدة محددة مسبقًا.</p>
<h2 id="Choose-the-right-approach-for-your-scenario" class="common-anchor-header">اختر النهج المناسب لحالتك<button data-href="#Choose-the-right-approach-for-your-scenario" class="anchor-icon" translate="no">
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
    </button></h2><p>استخدم وظيفة إعادة الترتيب المستقلة عندما تتطابق إحدى الاستراتيجيات المحددة مسبقًا مع استعلامك بالفعل مع الحد الأدنى من الإعداد. اختر سلسلة الوظائف عندما تحتاج إلى تكوين خطوات تقييم متعددة، أو إضافة إشارات الأعمال بعد دمج البحث الهجين، أو التحكم في مكان تشغيل إعادة الترتيب عبر مراحل L0 وL1 وL2 (لمعرفة كيفية عمل المراحل، راجع <a href="/docs/ar/function-chain-overview.md">نظرة عامة على سلسلة الوظائف</a>):</p>
<table>
<thead>
<tr><th style="text-align:left">السيناريو الخاص بك</th><th style="text-align:left">النهج الموصى به</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">قم بتطبيق استراتيجية قياسية واحدة (المرتبة المرجحة، أو RRF، أو التناقص، أو المرتبة النموذجية) مع الحد الأدنى من التكوين</td><td style="text-align:left">استخدم وظائف إعادة الترتيب المستقلة (<code translate="no">ranker</code>)</td></tr>
<tr><td style="text-align:left">تعزيز أو خفض ترتيب المرشحين باستخدام تعبيرات تصفية البيانات الوصفية أو التقييم العشوائي المحدد مسبقًا</td><td style="text-align:left">استخدم أداة " <a href="/docs/ar/boost-ranker.md">Boost Ranker</a>"</td></tr>
<tr><td style="text-align:left">دمج إشارات متعددة بالتسلسل (مثل تضاؤل الحداثة، والشعبية، وتقريب التقييم)</td><td style="text-align:left">استخدم <strong>سلسلة الوظائف</strong></td></tr>
<tr><td style="text-align:left">تطبيق التقييم التجاري أو إعادة الترتيب باستخدام نموذج خارجي بعد دمج البحث الهجين</td><td style="text-align:left">استخدم <strong>سلسلة الدوال</strong></td></tr>
<tr><td style="text-align:left">أعد تقييم المرشحين أو قم بتقليص عددهم في مرحلة مبكرة في QueryNode (L0/L1)، أو قم بتقييم السمات الجدولية باستخدام XGBoost</td><td style="text-align:left">استخدام <strong>سلسلة الدوال</strong></td></tr>
</tbody>
</table>
<h2 id="What-changes-when-you-switch" class="common-anchor-header">ما الذي يتغير عند التبديل<button data-href="#What-changes-when-you-switch" class="anchor-icon" translate="no">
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
    </button></h2><p>إذا كنت تستخدم بالفعل دالة إعادة ترتيب مستقلة وقررت إعادة كتابتها كسلسلة وظائف، فضع في اعتبارك أربعة اختلافات في العقد:</p>
<ul>
<li><strong>استبدل <code translate="no">ranker</code> بـ <code translate="no">function_chains</code></strong>: لا يمكنك تمرير كل من <code translate="no">ranker</code> و <code translate="no">function_chains</code> في نفس طلب البحث العادي أو طلب البحث الهجين من المستوى الأعلى.</li>
<li><strong>أضف « <code translate="no">sort</code> » صراحةً في المستوى الثاني (L2)</strong>: تقوم أدوات الترتيب المستقلة (Standalone rankers) تلقائيًا بإعادة ترتيب المرشحين وفقًا للنتيجة المعاد ترتيبها. في سلسلة وظائف « <code translate="no">L2_RERANK</code> »، يقوم « <code translate="no">map(&quot;$score&quot;, ...)</code> » بتحديث نتائج المرشحين دون إعادة ترتيبهم — أضف « <code translate="no">.sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> » بحيث تحدد النتيجة المعاد كتابتها ترتيب النتائج.</li>
<li><strong>ادمج <code translate="no">fn.decay</code> بشكل صريح مع <code translate="no">$score</code></strong>: يقوم <a href="/docs/ar/decay-ranker-overview.md">مُصنِّف التناقص</a> المستقل بحساب عامل التناقص ودمجه مع تشابه المتجهات تلقائيًا. في سلسلة الوظائف، تُخرج <code translate="no">fn.decay(...)</code> عامل تناقص <code translate="no">[0, 1]</code> خالصًا تقوم بدمجه بشكل صريح مع <code translate="no">col(&quot;$score&quot;)</code> من خلال <code translate="no">fn.num_combine(...)</code>.</li>
<li><strong>تحقق من اتجاه الإشارة ومقياسها قبل « <code translate="no">fn.num_combine</code></strong> »: يقوم «Standalone Decay Ranker» تلقائيًا بتحويل مسافات « <code translate="no">L2</code> » و« <code translate="no">JACCARD</code> » إلى درجات « <code translate="no">[0, 1]</code> » التي تعني أن «الأعلى هو الأفضل» قبل الدمج. تقوم « <code translate="no">fn.num_combine(...)</code> » بدمج قيم الإدخال الأولية كما هي مقدمة — تحقق من قطبية الإشارة ومقياسها (انظر <a href="/docs/ar/metric.md">«أنواع المقاييس»</a>) قبل دمج الدرجات.</li>
</ul>
<h2 id="Convert-an-existing-rerank-function" class="common-anchor-header">تحويل دالة إعادة الترتيب الموجودة<button data-href="#Convert-an-existing-rerank-function" class="anchor-icon" translate="no">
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
    </button></h2><p>توضح أزواج «قبل» و«بعد» أدناه كيفية إعادة كتابة كل دالة إعادة ترتيب مستقلة كـ <code translate="no">FunctionChain</code> مكافئة. للحصول على تفاصيل كاملة عن العوامل والتعبيرات، راجع <a href="/docs/ar/function-chain-reference.md">مرجع سلسلة الدوال</a>.</p>
<h3 id="Weighted-Ranker-to-mergeweighted" class="common-anchor-header">Weighted Ranker إلى <code translate="no">merge(&quot;weighted&quot;)</code><button data-href="#Weighted-Ranker-to-mergeweighted" class="anchor-icon" translate="no">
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
    </button></h3><p>ينطبق على <a href="/docs/ar/multi-vector-search.md">البحث الهجين</a> (Milvus v3.0.3 أو أحدث).</p>
<p><strong>قبل ( <a href="/docs/ar/weighted-ranker.md">مُصنِّف مرجح</a> مستقل):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

weighted_ranker = Function(
    name=<span class="hljs-string">&quot;weight&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;weighted&quot;</span>,
        <span class="hljs-string">&quot;weights&quot;</span>: [<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>],
        <span class="hljs-string">&quot;norm_score&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=weighted_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>بعد (سلسلة الدوال):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">weighted_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weight&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>], norm_score=<span class="hljs-literal">True</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=weighted_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="RRF-Ranker-to-mergerrf" class="common-anchor-header">مُصنِّف RRF إلى <code translate="no">merge(&quot;rrf&quot;)</code><button data-href="#RRF-Ranker-to-mergerrf" class="anchor-icon" translate="no">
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
    </button></h3><p>ينطبق على <a href="/docs/ar/multi-vector-search.md">البحث الهجين</a> (Milvus v3.0.3 أو أحدث). كما تدعم سلسلة الوظائف <code translate="no">merge(&quot;rrf&quot;, ...)</code> ميزة " <code translate="no">weights</code> " الاختيارية لكل بحث فرعي في <code translate="no">[0, 1]</code>.</p>
<p><strong>قبل ( <a href="/docs/ar/rrf-ranker.md">مُصنِّف RRF</a> المستقل):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

rrf_ranker = Function(
    name=<span class="hljs-string">&quot;rrf&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;rrf&quot;</span>,
        <span class="hljs-string">&quot;k&quot;</span>: <span class="hljs-number">60</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=rrf_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>بعد (سلسلة الوظائف):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">rrf_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rrf&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=rrf_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Decay-Ranker-to-fndecay-and-fnnumcombine" class="common-anchor-header">مُصنِّف التناقص إلى <code translate="no">fn.decay</code> و <code translate="no">fn.num_combine</code><button data-href="#Decay-Ranker-to-fndecay-and-fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p>ينطبق على البحث العادي.</p>
<p><strong>قبل ( <a href="/docs/ar/decay-ranker-overview.md">مُصنِّف Decay</a> المستقل):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

decay_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;timestamp&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;exp&quot;</span>,
        <span class="hljs-string">&quot;origin&quot;</span>: <span class="hljs-number">1_767_225_600</span>,
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">0</span>,
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=decay_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>بعد (سلسلة الدوال):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">decay_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;time_decay&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;timestamp&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=<span class="hljs-number">1_767_225_600</span>,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(col(<span class="hljs-string">&quot;$score&quot;</span>), col(<span class="hljs-string">&quot;freshness&quot;</span>), mode=<span class="hljs-string">&quot;multiply&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=decay_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p>حافظ على توافق هذين التفصيلين أثناء التحويل:</p>
<ul>
<li><strong>وحدات الوقت</strong>: قم بمطابقة <code translate="no">origin</code> و <code translate="no">scale</code> و <code translate="no">offset</code> مع الوحدة المخزنة في الحقل الخاص بك (ثوانٍ للثواني الصحيحة من العصر، أو ميكروثوانٍ من العصر لحقول <code translate="no">TIMESTAMPTZ</code> ).</li>
<li><strong>وضع التوليف</strong>: يقوم Decay Ranker المستقل بضرب التشابه والتضاؤل افتراضيًا (<code translate="no">mode=&quot;multiply&quot;</code> للمقاييس التي يُفضل فيها أن تكون القيم أعلى، مثل <code translate="no">COSINE</code> أو <code translate="no">IP</code>). باستخدام Function Chain، يمكنك أيضًا التبديل إلى <code translate="no">mode=&quot;weighted&quot;</code> أو إضافة إشارات إضافية مثل <code translate="no">popularity</code> في نفس استدعاء <code translate="no">fn.num_combine(...)</code>.</li>
</ul>
<h3 id="Model-Ranker-to-fnrerankmodel" class="common-anchor-header">تصنيف النموذج إلى <code translate="no">fn.rerank_model</code><button data-href="#Model-Ranker-to-fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p>ينطبق على <code translate="no">L2_RERANK</code>.</p>
<p><strong>قبل ( <a href="/docs/ar/model-ranker-overview.md">Model Ranker</a> المستقل):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

model_ranker = Function(
    name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;text&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;model&quot;</span>,
        <span class="hljs-string">&quot;provider&quot;</span>: <span class="hljs-string">&quot;voyageai&quot;</span>,
        <span class="hljs-string">&quot;model&quot;</span>: <span class="hljs-string">&quot;rerank-lite-1&quot;</span>,
        <span class="hljs-string">&quot;queries&quot;</span>: [<span class="hljs-string">&quot;how to use function chains&quot;</span>],
        <span class="hljs-string">&quot;truncation&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=model_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>بعد (سلسلة الوظائف):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">model_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=model_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Verify-ranking-parity" class="common-anchor-header">تحقق من تطابق الترتيب<button data-href="#Verify-ranking-parity" class="anchor-icon" translate="no">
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
    </button></h2><p>قبل تحويل حركة مرور الإنتاج من <code translate="no">ranker</code> إلى <code translate="no">function_chains</code> ، تحقق من التوافق على مجموعة استعلامات تمثيلية:</p>
<ol>
<li>قم بتشغيل نفس الاستعلامات باستخدام <code translate="no">ranker</code> و <code translate="no">function_chains</code> المعاد كتابته على بيانات متطابقة و <code translate="no">limit</code>.</li>
<li>تأكد من أن ترتيب المرشحين يتوافق مع التوقعات — إذا تغيرت الدرجات بينما بقي الترتيب دون تغيير، فتأكد من أن سلسلة L2 تنتهي بـ <code translate="no">sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> صريح.</li>
<li>بالنسبة لمجموعات <code translate="no">L2</code> أو <code translate="no">JACCARD</code> التي تم تحويلها من Decay Ranker، تحقق من قطبية النقاط ومقياسها قبل دمج <code translate="no">$score</code> مع <code translate="no">fn.decay(...)</code>.</li>
<li>تأكد من أن <code translate="no">output_fields</code> تُرجع حقول المجموعة المتوقعة دون الاعتماد على مدخلات داخلية للسلسلة أو متغيرات وسيطة.</li>
</ol>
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
<li>ادمج البحث الهجين المدمج مع إعادة الترتيب متعدد الإشارات في «إعادة ترتيب <a href="/docs/ar/rerank-hybrid-search-with-function-chain.md">البحث الهجين باستخدام سلسلة الدوال» (Rerank Hybrid Search with Function Chain</a>).</li>
<li>أضف التقييم الجدولي لـ QueryNode في " <a href="/docs/ar/rerank-with-xgboost.md">إعادة الترتيب باستخدام XGBoost</a>".</li>
<li>راجع جميع العوامل والتعبيرات والحدود في <a href="/docs/ar/function-chain-reference.md">مرجع سلسلة الوظائف</a>.</li>
</ul>
