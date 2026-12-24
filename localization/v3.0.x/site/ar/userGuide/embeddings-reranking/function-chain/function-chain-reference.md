---
id: function-chain-reference.md
title: مرجع سلسلة الوظائفCompatible with Milvus 3.0.0+
summary: >-
  مرجع لمراحل سلسلة الوظائف، والمشغلات، والتعبيرات المضمنة، وقواعد دمج البحث
  المختلط، وحدود التوافق.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">مرجع سلسلة الوظائف<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>استخدم سلسلة الوظائف لتخصيص كيفية دمج المرشحين <a href="/docs/ar/multi-vector-search.md">في البحث والبحث الهجين،</a> وتقييمهم، وترتيبهم، وتقليصهم. يوثق هذا المرجع بنية السلسلة، والمشغلات، والتعبيرات المضمنة، والسلوك الخاص بكل مرحلة، ومتطلبات الإصدار الدنيا، وحدود التوافق.</p>
<p>للحصول على دليل تفصيلي كامل وقابل للتنفيذ، راجع <a href="/docs/ar/get-started-with-function-chain.md">«البدء في استخدام سلسلة الوظائف</a>». وللحصول على أدلة موجهة نحو المهام، راجع <a href="/docs/ar/rerank-hybrid-search-with-function-chain.md">«إعادة ترتيب البحث الهجين باستخدام سلسلة الوظائف</a>»، <a href="/docs/ar/rerank-with-xgboost.md">و«إعادة الترتيب باستخدام XGBoost</a>»، <a href="/docs/ar/choose-between-function-chain-and-rerank-functions.md">و«الاختيار بين سلسلة الوظائف ووظائف إعادة الترتيب</a>». وللاطلاع على نموذج التنفيذ عبر QueryNodes وProxy، راجع <a href="/docs/ar/function-chain-overview.md">«نظرة عامة على سلسلة الوظائف</a>».</p>
<h2 id="Version-requirements" class="common-anchor-header">متطلبات الإصدار<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>الإصدار الأدنى للخادم حسب الإمكانية:</p>
<table>
<thead>
<tr><th style="text-align:left">القدرة</th><th style="text-align:left">الإصدار الأدنى للخادم</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">البحث العادي <code translate="no">L0_RERANK</code> و <code translate="no">L2_RERANK</code> ، بما في ذلك <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">البحث المختلط <code translate="no">merge</code> على المستوى الأعلى <code translate="no">L2_RERANK</code> وفي كل بحث فرعي <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">مسارات الحقول الديناميكية (<code translate="no">$meta[...]</code>) كمدخلات للتعبيرات</td><td style="text-align:left">Milvus الإصدار 3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">تركيب سلسلة الدوال<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>تتكون سلسلة الدوال من ثلاث طبقات: <strong>مرحلة</strong> التنفيذ، وتسلسل مرتب من <strong>العوامل،</strong> <strong>والتعبيرات</strong> التي يتم تقييمها داخل عوامل <code translate="no">map</code>.</p>
<p>المقتطف الهيكلي أدناه يغفل حجج التعبيرات (المملوءة تحت <a href="#operators">«المشغلات»</a> <a href="#built-in-expressions">و«التعبيرات المدمجة»</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>تؤدي كل طبقة دورًا متميزًا:</p>
<table>
<thead>
<tr><th style="text-align:left">الطبقة</th><th style="text-align:left">الدور</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>المرحلة</strong></td><td style="text-align:left">تحدد مكان تشغيل السلسلة: <code translate="no">FunctionChainStage.L0_RERANK</code> أو <code translate="no">L1_RERANK</code> أو <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>المشغلات</strong></td><td style="text-align:left">التحويلات المرتبة المطبقة على مجموعة المرشحين: <code translate="no">merge</code> (البحث الهجين L2 فقط)، <code translate="no">map</code> ، <code translate="no">sort</code> ، و <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>التعبيرات</strong></td><td style="text-align:left">الحسابات التي يتم تقييمها داخل <code translate="no">map</code>: <code translate="no">fn.decay(...)</code> ، <code translate="no">fn.num_combine(...)</code> ، <code translate="no">fn.round_decimal(...)</code> ، <code translate="no">fn.rerank_model(...)</code> ، و <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>قم بتمرير سلسلة واحدة أو قائمة بالسلاسل (بحد أقصى سلسلة واحدة لكل مرحلة) إلى <code translate="no">function_chains</code> في <code translate="no">search()</code> ، <code translate="no">hybrid_search()</code> ، أو <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">المشغلات<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>استخدم <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> كعامل الدمج <strong>الأول والوحيد</strong> في سلسلة <code translate="no">L2_RERANK</code> ذات المستوى الأعلى <a href="/docs/ar/multi-vector-search.md">للبحث الهجين</a>. يقوم <code translate="no">merge</code> بدمج مجموعات المرشحين من جميع عمليات البحث الفرعية <code translate="no">AnnSearchRequest</code> ، وإزالة التكرارات من النتائج حسب هوية المرشح، وحساب <code translate="no">$score</code> المدمج الأولي، وتمرير مجموعة مرشحين موحدة واحدة إلى عوامل <code translate="no">map</code> و <code translate="no">sort</code> و <code translate="no">limit</code> اللاحقة.</p>
<p>يُظهر المقتطف الهيكلي أدناه سلسلة L2 هجينة من المستوى الأعلى تبدأ بـ <code translate="no">merge</code> ، إلى جانب سلسلة <code translate="no">L0_RERANK</code> اختيارية لكل عملية بحث فرعية على <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>استراتيجيات ومعلمات <code translate="no">merge</code> المدعومة:</p>
<table>
<thead>
<tr><th style="text-align:left">الاستراتيجية</th><th style="text-align:left">المعلمات المقبولة</th><th style="text-align:left">السلوك</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (الافتراضي <code translate="no">60</code> ، محدود في <code translate="no">(0, 16384)</code>)، اختياري <code translate="no">weights</code> (رقم عائم واحد في <code translate="no">[0, 1]</code> لكل بحث فرعي)</td><td style="text-align:left">دمج الترتيب التبادلي عبر عمليات البحث الفرعية. يرفض <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">مطلوب <code translate="no">weights</code> (رقم عائم واحد في <code translate="no">[0, 1]</code> لكل بحث فرعي)، اختياري <code translate="no">norm_score</code> (الافتراضي هو <code translate="no">True</code> في PyMilvus؛ <code translate="no">false</code> على الخادم إذا تم حذفه)</td><td style="text-align:left">التركيبة الخطية المرجحة لنتائج عمليات البحث الفرعية. يرفض <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> اختياري (القيمة الافتراضية هي <code translate="no">True</code> في PyMilvus؛ و <code translate="no">false</code> على الخادم في حالة عدم ذكره)</td><td style="text-align:left">يحتفظ بالدرجة القصوى عبر عمليات البحث الفرعية. يرفض <code translate="no">weights</code> و <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">اختياري <code translate="no">norm_score</code> (القيمة الافتراضية هي <code translate="no">True</code> في PyMilvus؛ <code translate="no">false</code> على الخادم إذا تم تجاهلها)</td><td style="text-align:left">يجمع النتائج عبر عمليات البحث الفرعية. يرفض <code translate="no">weights</code> و <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">اختياري <code translate="no">norm_score</code> (القيمة الافتراضية هي <code translate="no">True</code> في PyMilvus؛ <code translate="no">false</code> على الخادم إذا تم تجاهلها)</td><td style="text-align:left">يحسب متوسط الدرجات عبر عمليات البحث الفرعية التي تطابقت مع المرشح. يرفض <code translate="no">weights</code> و <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>القيود المفروضة على <code translate="no">merge</code>:</p>
<ul>
<li>صالح فقط عند الفهرس <code translate="no">0</code> لسلسلة <code translate="no">L2_RERANK</code> من المستوى الأعلى في <code translate="no">hybrid_search()</code>.</li>
<li>يُرفض في <code translate="no">search()</code> العادي وداخل <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>عند تحديد <code translate="no">weights</code> ، يجب أن يتطابق طوله مع عدد عمليات البحث الفرعية <code translate="no">AnnSearchRequest</code> ، ويجب أن يكون كل وزن محدودًا وضمن <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> يقوم بتقييم تعبير لكل مرشح وكتابة القيمة المحسوبة إلى <code translate="no">output</code>. لا يغير <code translate="no">map</code> ترتيب المرشحين ولا عددهم، ولا يعدل الكيانات المخزنة.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>تحدد الوجهة <code translate="no">output</code> كيفية استخدام الخطوات اللاحقة للنتيجة:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> القيمة</th><th style="text-align:left">الدور</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">اسم محدد من قبل المستخدم (على سبيل المثال، <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">يخزن متغيرًا وسيطًا يمكن قراءته من خلال <code translate="no">col(&quot;freshness&quot;)</code> في العوامل اللاحقة من نفس السلسلة. لا يتم إرجاعه في <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">يستبدل حقل النظام الحالي للمرشح <code translate="no">$score</code> من أجل الحسابات اللاحقة، والفرز، وتقييم الاستجابة.</td></tr>
</tbody>
</table>
<p>من بين حقول النظام، يُعد <code translate="no">$score</code> هو الحقل الوحيد القابل للكتابة؛ أما <code translate="no">$id</code> فهو للقراءة فقط، ويتم رفض كتابة أي اسم نظام آخر مسبوق بـ <code translate="no">$</code>.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> يعيد ترتيب المرشحين بشكل مستقل لكل متجه استعلام دون تعديل الدرجات أو إزالة المرشحين.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">المعلمة</th><th style="text-align:left">الغرض</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">مفتاح الفرز الأساسي كاسم حقل أو مرجع <code translate="no">col(...)</code> إلى حقل مجموعة موجود أو حقل نظام أو متغير وسيط.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">اتجاه الفرز الأساسي: <code translate="no">True</code> (الافتراضي) يضع القيم الأكبر أولاً؛ <code translate="no">False</code> يضع القيم الأصغر أولاً.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">مفتاح ثانوي اختياري (اسم حقل أو <code translate="no">col(...)</code>) يُستخدم عندما تكون القيم الأولية متساوية. يتم الفرز دائمًا تصاعديًا.</td></tr>
</tbody>
</table>
<p>اختر <code translate="no">desc</code> بناءً على ما إذا كانت القيم الأعلى أو الأقل هي الأفضل — راجع <a href="/docs/ar/metric.md">أنواع المقاييس</a> للحصول على درجات البحث المتجهية الأصلية، أو قم بمطابقة قطبية درجتك المعاد كتابتها بعد <code translate="no">map</code>. يقبل <code translate="no">sort</code> مراجع الحقول بدلاً من تعبيرات الحساب؛ احسب القيم المشتقة أولاً في <code translate="no">map</code> السابق.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> يحتفظ بما يصل إلى <code translate="no">limit</code> من المرشحين من الترتيب الحالي لكل متجه استعلام بعد تخطي <code translate="no">offset</code> من المرشحين. ولا يقوم بفرز المرشحين أو حساب الدرجات.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">المعلمة</th><th style="text-align:left">الغرض</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">العدد الأقصى للمرشحين المراد الاحتفاظ بهم بعد <code translate="no">offset</code>. يجب أن يكون عددًا صحيحًا موجبًا.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">عدد المرشحين الأوائل الذين يجب تخطيهم قبل الاحتفاظ بالنتائج. يجب أن يكون عددًا صحيحًا غير سالب. القيمة الافتراضية هي <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>ضع <code translate="no">sort</code> قبل <code translate="no">limit</code> عند اختيار المرشحين الأعلى تصنيفًا. <code translate="no">limit</code> هو الحد الأعلى: إذا بقي عدد أقل من المرشحين بعد <code translate="no">offset</code> ، فإن Milvus يحتفظ فقط بالمرشحين المتاحين ولا يسترد كيانات إضافية.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">التعبيرات المدمجة<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بتمرير التعبيرات إلى <code translate="no">map(output, expr)</code> وأدخل حقول المجموعة المرجعية، أو حقول النظام (<code translate="no">$id</code> ، <code translate="no">$score</code>)، أو المتغيرات الوسيطة السابقة من خلال <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">مدخلات JSON والحقول الديناميكية<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>يمكن أن يكون إدخال التعبير أيضًا مسارًا بين قوسين يقرأ قيمة متداخلة داخل حقل JSON أو <a href="/docs/ar/enable-dynamic-field.md">الحقل الديناميكي</a>، باستخدام نفس صيغة المعرف المستخدمة في تعبيرات التصفية:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>يقوم Milvus بحل اسم المدخلات بالترتيب التالي: يُحل اسم حقل المخطط الدقيق إلى ذلك الحقل؛ ويُحل المرجع الموضوع بين قوسين والذي يكون بادئته حقل JSON كمسار داخل ذلك الحقل؛ ويُحل المرجع <code translate="no">$meta[...]</code> كمسار داخل الحقل الديناميكي. ويتم رفض كل ما عدا ذلك.</p>
<table>
<thead>
<tr><th style="text-align:left">مرجع الإدخال</th><th style="text-align:left">التحليل</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — اسم عادي يطابق حقل المخطط</td><td style="text-align:left">حقل المجموعة.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — البادئة عبارة عن حقل JSON</td><td style="text-align:left">المسار داخل حقل JSON هذا.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">المسار داخل الحقل الديناميكي.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — اسم عاري لا يتطابق مع أي حقل في المخطط</td><td style="text-align:left"><strong>مرفوض.</strong> يجب أن تستخدم مدخلات الحقول الديناميكية صيغة <code translate="no">$meta[...]</code> الصريحة.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> أو <code translate="no">col(&quot;$meta&quot;)</code> — جذر JSON بالكامل</td><td style="text-align:left"><strong>مرفوض.</strong> حدد مسارًا بدلاً من ذلك.</td></tr>
</tbody>
</table>
<p>قواعد إضافية:</p>
<ul>
<li>لا يمكن استخدام جذور JSON ومسارات JSON كمخرجات <code translate="no">map</code> ؛ فقط المخرجات المسماة و <code translate="no">$score</code> قابلة للكتابة.</li>
<li>يتطلب إدخال مسار JSON نوع بيانات إدخال صريحًا. التلميحات المدعومة هي <code translate="no">BOOL</code> و <code translate="no">INT64</code> و <code translate="no">DOUBLE</code> و <code translate="no">VARCHAR</code> ، ويجب أن يتطابق التلميح مع نوع قيمة JSON المخزنة (يتم رفض<code translate="no">JSON</code> نفسه). تقبل إدخالات الحقول العادية تلميحًا اختياريًا، والذي يجب أن يكون متوافقًا مع نوع بيانات الحقل.</li>
</ul>
<p>يتم توفير تلميحات أنواع البيانات لكل عامل من عوامل <code translate="no">map</code> من خلال المعلمة <code translate="no">$input_data_types</code> الخاصة بالعامل: وهي عبارة عن مصفوفة من قيم التعداد لأنواع البيانات، قيمة واحدة لكل مدخل تعبير حسب ترتيب الإدخال، ويجب أن يساوي طولها عدد مدخلات العامل.</p>
<div class="alert note">
<p><strong>دعم SDK</strong>: اعتبارًا من إصدارات SDK المقترنة بـ Milvus v3.0.8 (pymilvus 3.0.5، Java SDK 3.0.15، Node.js SDK 3.0.12)، لا يوفر أي SDK معلمة مخصصة لتلميح النوع — لا تقوم أدوات إنشاء pymilvus <code translate="no">map()</code> و <code translate="no">fn.*</code> بتمرير <code translate="no">$input_data_types</code> ، لذا لا يمكن استخدام مدخلات JSON-path وdynamic-path حتى الآن من خلال واجهات برمجة التطبيقات العامة لـ pymilvus. إلى أن يوفر SDK الخاص بك معلمة التلميح، قم بالإشارة إلى حقول المخطط العادي في التعبيرات بدلاً من ذلك.</p>
</div>
<p>ملخص التعبيرات المدمجة:</p>
<table>
<thead>
<tr><th style="text-align:left">التعبير</th><th style="text-align:left">المراحل المدعومة</th><th style="text-align:left">حقول الإدخال</th><th style="text-align:left">نوع المخرجات</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0، L1، L2</td><td style="text-align:left">حقل رقمي واحد أو حقل من نوع " <code translate="no">TIMESTAMPTZ</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code> في <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0، L1، L2</td><td style="text-align:left">حقلان رقميان أو أكثر</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0، L1، L2</td><td style="text-align:left">حقل واحد من نوع " <code translate="no">FLOAT</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">L2 فقط</td><td style="text-align:left">حقل واحد من نوع " <code translate="no">VARCHAR</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">حقل ميزة رقمي واحد أو أكثر</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> يحول المسافة من نقطة مرجعية إلى درجة تلاشي " <code translate="no">FLOAT</code> " في " <code translate="no">[0, 1]</code>".</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">المعلمة</th><th style="text-align:left">مطلوب</th><th style="text-align:left">القيود والسلوك</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">نعم</td><td style="text-align:left"><code translate="no">col(...)</code> يشير إلى حقل رقمي أو حقل <code translate="no">TIMESTAMPTZ</code> (يُقيَّم بالميكروثانية لكل حقبة).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">نعم</td><td style="text-align:left">منحنى التضاؤل: <code translate="no">&quot;gauss&quot;</code> أو <code translate="no">&quot;exp&quot;</code> أو <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">نعم</td><td style="text-align:left">نقطة مرجعية حيث تكون درجة التضاؤل مساوية لـ <code translate="no">1.0</code>. يجب استخدام نفس وحدة القياس المستخدمة في <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">نعم</td><td style="text-align:left">المسافة من <code translate="no">origin</code> (ما بعد <code translate="no">offset</code>) حيث تصل الدرجة إلى <code translate="no">decay</code>. يجب أن تكون <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">لا</td><td style="text-align:left">مسافة الهضبة ذات التلاشي الصفري حول <code translate="no">origin</code>. يجب أن تكون <code translate="no">&gt;= 0</code>. القيمة الافتراضية هي <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">لا</td><td style="text-align:left">النتيجة المستهدفة عند المسافة <code translate="no">origin ± (offset + scale)</code>. يجب أن تستوفي <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. القيمة الافتراضية هي <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> يجمع بين مدخلتين رقميتين أو أكثر في قيمة واحدة لـ <code translate="no">FLOAT</code>. إذا كانت أي قيمة مدخلة لأحد المرشحين NULL، فإن قيمة المخرجات المجمعة تكون NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">الحساب</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">يجمع جميع قيم المدخلات (الافتراضي).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">يضرب جميع قيم المدخلات.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">يختار أصغر قيمة من المدخلات.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">يختار أكبر قيمة من المدخلات.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">يحسب المتوسط الحسابي لجميع القيم المدخلة.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">يضرب كل قيمة مدخلة في الوزن المطابق لها في " <code translate="no">weights</code> " ويجمع النواتج.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> يُطلب عند استخدام " <code translate="no">mode=&quot;weighted&quot;</code> " (مع وزن رقمي واحد لكل قيمة مدخلة بترتيب مطابق) ويتم رفضه لجميع الأوضاع الأخرى. تعبر الأوزان عن الأهمية النسبية دون تطبيع نطاقات المدخلات — انظر <a href="/docs/ar/metric.md">"أنواع المقاييس</a> " لمعرفة دلالات درجات المسافة والتشابه.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> يقوم بتقريب حقل الإدخال <code translate="no">FLOAT</code> (32 بت عائم) إلى <code translate="no">decimal</code> من المنازل العشرية ويُخرج قيمة <code translate="no">FLOAT</code>. لا تُقبل المدخلات من نوع <code translate="no">DOUBLE</code> والأعداد الصحيحة. تظل القيم NULL على حالها.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> يجب أن تكون عددًا صحيحًا يتراوح من <code translate="no">0</code> إلى <code translate="no">6</code>. يؤدي التقريب إلى تعديل النتيجة الرقمية نفسها؛ إذا أدى التقريب إلى تعادل في النتائج، فقم بتمرير <code translate="no">tie_break_col</code> إلى <code translate="no">sort</code> لاحق.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> يتم تشغيله في <strong>المستوى L2 فقط</strong> ويستدعي خدمة نموذج إعادة الترتيب الخارجية لتقييم حقل نصي واحد <code translate="no">VARCHAR</code> مقابل سلاسل الاستعلام، مما ينتج عنه درجة <code translate="no">FLOAT</code>. يتم التعامل مع القيم النصية NULL على أنها سلاسل فارغة.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">المعلمة</th><th style="text-align:left">مطلوب</th><th style="text-align:left">القيود والسلوك</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">نعم</td><td style="text-align:left"><code translate="no">col(...)</code> تشير إلى حقل نصي واحد من نوع <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">نعم</td><td style="text-align:left">قائمة غير فارغة من سلاسل الاستعلام غير الفارغة. يجب أن يتطابق طول القائمة مع عدد متجهات الاستعلام (<code translate="no">nq</code>) في طلب البحث.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> وخيارات المزود</td><td style="text-align:left">نعم</td><td style="text-align:left">يتم توجيه معلمات مزود إعادة الترتيب الخارجي إلى المزود الذي تم تكوينه (<code translate="no">vllm</code> ، <code translate="no">tei</code> ، <code translate="no">siliconflow</code> ، <code translate="no">cohere</code> ، <code translate="no">voyageai</code> ، <code translate="no">ali</code> ، أو <code translate="no">huggingface</code>). راجع <a href="/docs/ar/model-ranker-overview.md">نظرة عامة على Model Ranker</a> للاطلاع على خيارات المزود وبيانات الاعتماد.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> يقوم بتقييم نموذج UBJ XGBoost مسجل على QueryNode (<strong>L0</strong>) ويُخرج درجة تنبؤ <code translate="no">FLOAT</code>. قم بتسجيل ملف نموذج UBJ أولاً باستخدام <a href="/docs/ar/manage-file-resources.md">«إدارة موارد الملفات</a>».</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">المعلمة</th><th style="text-align:left">مطلوب</th><th style="text-align:left">القيود والسلوك</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">نعم</td><td style="text-align:left">مدخلات ميزة رقمية موضعية واحدة أو أكثر من نوع " <code translate="no">col(...)</code> " تتطابق مع عدد الميزات وترتيبها في نموذج UBJ المدرب. لا يتم دعم الحجج الحرفية.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">نعم</td><td style="text-align:left">اسم غير فارغ لمورد الملف المسجل الذي يشير إلى نموذج UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">لا</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (يطبق تحويلات أهداف النموذج المدعومة مثل sigmoid لـ <code translate="no">binary:logistic</code> ، الافتراضي) أو <code translate="no">&quot;raw&quot;</code> (يعيد هامش الشجرة الخام).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> غير متاح في L2 لأن Proxy لا يقوم بمزامنة موارد الملفات.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">السلوك الخاص بالمرحلة<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>تتحكم المرحلة المعلنة في المشغلات والتعبيرات المسموح بها، ونطاق المرشح الذي تراه السلسلة، وما إذا كان Milvus يطبق العمليات اللاحقة التلقائية. للحصول على إرشادات مفاهيمية حول الاختيار بين L0 وL1 وL2، راجع <a href="/docs/ar/function-chain-overview.md">نظرة عامة على سلسلة الوظائف</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">مصفوفة قدرات المراحل<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>تدعم المراحل الثلاث جميعها « <code translate="no">fn.decay(...)</code> » و« <code translate="no">fn.num_combine(...)</code> » و« <code translate="no">fn.round_decimal(...)</code> ». تسرد المصفوفة توفر العوامل والتعبيرات الخاصة بكل مرحلة:</p>
<table>
<thead>
<tr><th style="text-align:left">نوع البحث</th><th style="text-align:left">المرحلة</th><th style="text-align:left">المشغلات المدعومة</th><th style="text-align:left">التعبيرات الخاصة بالمرحلة</th><th style="text-align:left">ترتيب ما بعد السلسلة وتقسيم الصفحات</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">البحث العادي</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">الفرز التلقائي حسب <code translate="no">$score</code> DESC، <code translate="no">$id</code> ASC.</td></tr>
<tr><td style="text-align:left">البحث العادي</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>، <code translate="no">sort</code> ، <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">الترتيب التلقائي حسب <code translate="no">$score</code> DESC، <code translate="no">$id</code> ASC بعد جميع عمليات L1.</td></tr>
<tr><td style="text-align:left">البحث العادي</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>، <code translate="no">sort</code> ، <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">لا يوجد فرز تلقائي وفقًا لـ <code translate="no">sort</code> أو <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">البحث المختلط (حسب <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">فرز تلقائي حسب <code translate="no">$score</code> DESC، و <code translate="no">$id</code> ASC ضمن ذلك البحث الفرعي.</td></tr>
<tr><td style="text-align:left">البحث المختلط (حسب <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>، <code translate="no">sort</code> ، <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">الترتيب التلقائي حسب <code translate="no">$score</code> DESC، <code translate="no">$id</code> ASC ضمن ذلك البحث الفرعي.</td></tr>
<tr><td style="text-align:left">البحث المختلط ( <code translate="no">hybrid_search</code> من المستوى الأعلى)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (مطلوب أولاً)، ثم <code translate="no">map</code> ، <code translate="no">sort</code> ، <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">لا يتم إجراء <code translate="no">sort</code> تلقائيًا بعد عمليات المستخدم؛ إذا لم يتم تحديد <code translate="no">limit</code> من المستوى الثاني، يتم تطبيق الطلب الهجين <code translate="no">limit</code> و <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">تفاصيل التنفيذ حسب المرحلة<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: يتم تشغيله لكل مقطع داخل كل QueryNode قبل تقليص المقطع المحلي. نظرًا لأن Milvus يقوم تلقائيًا بفرز المرشحين لكل مقطع حسب <code translate="no">$score</code> تنازليًا (يتم كسر التعادل بواسطة <code translate="no">$id</code> تصاعديًا) بعد L0، فإن إعادة كتابة <code translate="no">$score</code> تغير المرشحين الذين ينجون من تقليص المقطع. يتم رفض <code translate="no">sort</code> و <code translate="no">limit</code> في L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: يعمل على كل QueryNode بعد تقليص المقطع المحلي وقبل إعادة المرشحين إلى المنبع. يتم تشغيل <code translate="no">sort</code> و <code translate="no">limit</code> المحددين من قبل المستخدم محليًا على QueryNode تلك — لا يمكن للمرشحين الذين تمت إزالتهم بواسطة <code translate="no">limit</code> في L1 الوصول إلى عملية التقليص في المنبع أو L2 — ثم يقوم Milvus بتوحيد المرشحين الباقين حسب <code translate="no">$score</code> بالترتيب التنازلي، و <code translate="no">$id</code> بالترتيب التصاعدي قبل إعادتهم إلى المنبع.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: يعمل في الوكيل (Proxy) بعد عملية التخفيض عبر عقد الاستعلام (QueryNode) (وبعد <code translate="no">merge</code> في البحث الهجين). في البحث العادي، لا يضيف Milvus عملية تخفيض ضمنية <code translate="no">sort</code> أو <code translate="no">limit</code> ؛ أضف عملية تخفيض صريحة <code translate="no">sort</code> بعد إعادة كتابة <code translate="no">$score</code> بحيث تحكم النتيجة المعاد كتابتها ترتيب الاستجابة.</li>
</ul>
<p>يقتصر نطاق المتغيرات الوسيطة بشكل صارم على السلسلة التي أنشأتها. ولا تنتقل عبر المراحل (<code translate="no">L0 → L1 → L2</code>)، أو عبر عمليات البحث الفرعية الهجينة، أو من عمليات البحث الفرعية إلى سلسلة L2 هجينة من المستوى الأعلى.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">التوافق والقيود<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>راجع القواعد التالية على مستوى الطلب عند دمج «سلسلة الوظائف» مع ميزات البحث الأخرى:</p>
<table>
<thead>
<tr><th style="text-align:left">الميزة أو الإعداد</th><th style="text-align:left">التوافق مع سلسلة الوظائف</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> القديم (البحث العادي)</td><td style="text-align:left"><strong>غير متوافق.</strong> يرفض البحث العادي الطلبات التي تمر عبر كل من <code translate="no">function_chains</code> و <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> القديم (البحث المختلط)</td><td style="text-align:left"><strong>متنافية في المستوى الأعلى.</strong> لا يمكن دمج <code translate="no">function_chains</code> في المستوى الأعلى مع <code translate="no">ranker</code> القديم أو <code translate="no">function_score</code>. يمكن أن تتعايش سلاسل L0/L1 لكل بحث فرعي مع <code translate="no">ranker</code> القديم في المستوى الأعلى أو <code translate="no">function_chains</code> في المستوى L2، ولكن ليس مع <code translate="no">function_score</code> في المستوى الأعلى.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ar/with-iterators.md">مكررات البحث</a></td><td style="text-align:left"><strong>غير متوافق.</strong> لا يمكن استخدام سلسلة الوظائف مع مكررات البحث (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>غير متوافق.</strong> لا يمكن للطلبات تحديد كل من <code translate="no">order_by</code> و <code translate="no">function_chains</code> في آن واحد.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ar/search-aggregation.md">تجميع البحث</a></td><td style="text-align:left"><strong>L1 غير متوافق.</strong> لا يمكن استخدام سلاسل <code translate="no">L1_RERANK</code> مع <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ar/grouping-search.md">البحث التجميعي</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>مدعوم.</strong> في البحث العادي، تقبل سلاسل L1 وL2 <code translate="no">group_by_field</code>. في البحث المختلط، يتم تشغيل <code translate="no">group_by_field</code> على مستوى الطلب في كل بحث فرعي، بينما تتولى سلسلة L2 ذات المستوى الأعلى الترتيب النهائي والتشكيل بعد <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>مستقل.</strong> يقوم Milvus تلقائيًا بجلب حقول المجموعة المشار إليها بواسطة السلسلة دون إضافتها إلى الاستجابة؛ ولا تظهر في كل كيان مُرجع سوى الحقول المدرجة في <code translate="no">output_fields</code>. انظر <a href="/docs/ar/function-chain-overview.md">«نظرة عامة على سلسلة الوظائف» (Function Chain Overview</a> ) للاطلاع على تدفق الإسقاط بين المدخلات والمخرجات.</td></tr>
<tr><td style="text-align:left">حقول النظام</td><td style="text-align:left"><code translate="no">$id</code> هي للقراءة فقط؛ أما <code translate="no">$score</code> فهي قابلة للقراءة والكتابة. يتم رفض كتابة أي اسم نظام آخر مسبوق بـ <code translate="no">$</code>.</td></tr>
<tr><td style="text-align:left">عدد مراحل السلسلة</td><td style="text-align:left">سلسلة واحدة كحد أقصى لكل مرحلة في الطلب؛ ويتم رفض المراحل المكررة والسلاسل الفارغة (المشغلات الصفرية).</td></tr>
</tbody>
</table>
