---
id: fmindex.md
title: FMINDEX
summary: >-
  استخدم FMINDEX لإجراء مطابقة LIKE محددة الموضع وتصفية معجلة باستخدام التعبيرات
  النمطية في حقول VARCHAR.
---
<h1 id="FMINDEX" class="common-anchor-header">FMINDEX<button data-href="#FMINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p><code translate="no">FMINDEX</code> هو فهرس دقيق لسلسلة فرعية على مستوى البايت لحقول <code translate="no">VARCHAR</code> ، متوفر في Milvus 3.0.7 أو أحدث. وهو يستجيب لاستعلامات <code translate="no">LIKE</code> المثبتة (البادئة واللاحقة والداخلية) مباشرةً من الفهرس دون إعادة فحص المرشحين، ويُنشئ صفوفًا مرشحة لتسريع عمليات البحث العامة <code translate="no">LIKE</code> وفلاتر التعبيرات النمطية RE2 المؤهلة.</p>
<p>استخدم <code translate="no">FMINDEX</code> لفلاتر السلاسل الفرعية والتعبيرات النمطية في حقول <code translate="no">VARCHAR</code> ، مثل <code translate="no">title LIKE &quot;vector%&quot;</code> أو <code translate="no">title LIKE &quot;%database&quot;</code> أو <code translate="no">title LIKE &quot;%vector database%&quot;</code> أو <code translate="no">message =~ &quot;error.*timeout&quot;</code>. للاطلاع على قواعد الصياغة، راجع <a href="/docs/ar/pattern-matching.md">«مطابقة الأنماط</a>».</p>
<h2 id="Overview" class="common-anchor-header">نظرة عامة<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Supported-data-types" class="common-anchor-header">أنواع البيانات المدعومة<button data-href="#Supported-data-types" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="/docs/ar/string.md">حقول VARCHAR</a> فقط. لا يدعم <code translate="no">FMINDEX</code> حقول <code translate="no">JSON</code> أو مسارات JSON أو حقول <code translate="no">ARRAY</code> أو حقول <code translate="no">TEXT</code> أو الحقول الفرعية StructArray.</p>
<p>يتطلب إنشاء فهرس <code translate="no">FMINDEX</code> وجود Milvus 3.0.7 أو إصدار أحدث (الإصدار 5 من محرك الفهرس القياسي). أثناء الترقية التدريجية من إصدار سابق، يتم رفض إنشاء <code translate="no">FMINDEX</code> حتى تدعم جميع QueryNodes الإصدار 5 من محرك الفهرس القياسي.</p>
<p><a id="Queries-accelerated-by-FMINDEX"></a></p>
<p><a id="Supported-filters"></a></p>
<h3 id="Filter-acceleration" class="common-anchor-header">تسريع التصفية<button data-href="#Filter-acceleration" class="anchor-icon" translate="no">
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
    </button></h3><p>يجب أن يستهدف الاستعلام حقل « <code translate="no">VARCHAR</code> » المفهرس. توضح الأمثلة كل نمط؛ ويعتمد التسريع على الشروط الواردة في العمود الأخير:</p>
<table>
<thead>
<tr><th>النمط</th><th>تعبير مثال</th><th>شروط التسريع وسلوكه</th></tr>
</thead>
<tbody>
<tr><td>البادئة الحرفية</td><td><code translate="no">text LIKE &quot;vector%&quot;</code></td><td>يعيد التطابقات الدقيقة مباشرةً من الفهرس دون إعادة فحص المرشحين، مع مراعاة حارس التكلفة.</td></tr>
<tr><td>القيمة الثابتة اللاحقة</td><td><code translate="no">text LIKE &quot;%database&quot;</code></td><td>تُرجع التطابقات الدقيقة مباشرةً من الفهرس دون إعادة فحص المرشحين، مع مراعاة حارس التكلفة.</td></tr>
<tr><td>السلسلة الفرعية / القيمة الثابتة الموسوعة</td><td><code translate="no">text LIKE &quot;%vector database%&quot;</code></td><td>تُرجع التطابقات الدقيقة مباشرةً من الفهرس دون إعادة فحص المرشحين، مع مراعاة حدود التكلفة.</td></tr>
<tr><td>LIKE عام</td><td><code translate="no">text LIKE &quot;req-%error%&quot;</code> أو <code translate="no">text LIKE &quot;req-_-error-_&quot;</code></td><td>يُنشئ صفوفًا مرشحة من أجزاء ثابتة مختارة في المقاطع المختومة، ثم يتحقق من القيم الأصلية.</td></tr>
<tr><td>Regex</td><td><code translate="no">text =~ &quot;error.*timeout&quot;</code></td><td>يستخرج الذرات الحرفية الإلزامية الحساسة لحالة الأحرف (2–64 بايت) من نمط RE2، ويولد صفوف مرشحة على المقاطع المختومة، ويتحقق من كل مرشح باستخدام RE2.</td></tr>
</tbody>
</table>
<p><code translate="no">FMINDEX</code> هو فهرس نمطي ولا يسرع مرشحات المساواة (<code translate="no">==</code> ، <code translate="no">!=</code>)، أو العضوية (<code translate="no">in</code> ، <code translate="no">not in</code>)، أو النطاق (<code translate="no">&lt;</code> ، <code translate="no">&lt;=</code> ، <code translate="no">&gt;</code> ، <code translate="no">&gt;=</code>). تعود هذه التعبيرات إلى المسح أو إلى فهرس آخر. تنطبق هذه القواعد بعد <a href="/docs/ar/pattern-matching.md#Accelerate-pattern-matching-with-indexes">تبسيطات تخطيط الاستعلام</a>.</p>
<div class="alert note">
<blockquote>
<p>هذه هي إمكانيات الفهرس، وليست قيودًا على تعبيرات التصفية الصالحة. انظر <a href="/docs/ar/scalar_index.md#Filter-execution">«الفهرس القياسي» (Scalar Index)</a> للاطلاع على قيود البحث المشتركة. بالنسبة لاختبارات « <code translate="no">AND</code> » و« <code translate="no">OR</code> » و« <code translate="no">NOT</code> » و«NULL» (<code translate="no">IS NULL</code> و <code translate="no">IS NOT NULL</code>)، انظر <a href="/docs/ar/basic-operators.md">«المشغلات الأساسية» (Basic Operators</a>).</p>
</blockquote>
</div>
<h3 id="Usage-notes" class="common-anchor-header">ملاحظات الاستخدام<button data-href="#Usage-notes" class="anchor-icon" translate="no">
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
<li><strong>الرجوع إلى البديل بناءً على التكلفة:</strong> قبل تعداد المطابقات، يقوم Milvus بحساب عدد مرات الظهور في الفهرس والتحقق من حارس التكلفة (<code translate="no">queryNode.fmindexCostRatio</code> ، الافتراضي <code translate="no">0.001</code>). بالنسبة للأنماط ذات عدد مرات الظهور المرتفع حيث قد يكلف تعداد مرات الظهور أكثر من مسح البايتات الخام، يلجأ Milvus تلقائيًا إلى المسح مع إرجاع النتائج نفسها بالضبط.</li>
<li><strong>أهلية التعبيرات النمطية:</strong> يتطلب تسريع المرشحين للتعبيرات النمطية وجود ذرات حرفية إلزامية حساسة لحالة الأحرف تتراوح من 2 إلى 64 بايت. أما الأنماط التي تخلو من العناصر الحرفية القابلة للاستخدام — مثل <code translate="no">[a-z]+</code> ، و <code translate="no">(?i)</code> غير الحساسة لحالة الأحرف، والأنماط التي تتطابق مع سلاسل فارغة، أو البدائل <code translate="no">OR</code> التي يفتقر فيها أي فرع إلى عنصر حرفي مكون من بايتين — فتلجأ إلى المسح. يستخدم التحقق من المرشحين نمط RE2 الكامل، مع الحفاظ على دلالات RE2 الدقيقة.</li>
<li><strong>المطابقة على مستوى البايت:</strong> يعمل <code translate="no">FMINDEX</code> على بايتات UTF-8 الأولية ويحافظ على التمييز بين الأحرف الكبيرة والصغيرة.</li>
<li><strong>تعيين الذاكرة:</strong> يدعم <code translate="no">FMINDEX</code> <a href="/docs/ar/mmap.md">mmap</a> لتقليل استخدام الكومة المقيمة عند تحميل الفهارس الكبيرة.</li>
<li><strong>الثبات:</strong> لا يمكن تغيير <code translate="no">fm_sa_sample_rate</code> و <code translate="no">fm_block_bytes</code> في مكانهما؛ قم بإعادة بناء الفهرس لتعديلهما.</li>
<li><strong>الاختيار بين FMINDEX وNGRAM:</strong> استخدم <code translate="no">FMINDEX</code> لأحمال عمل سلاسل فرعية <code translate="no">VARCHAR</code> والتعبيرات النمطية (regex) حيث يكون التثبيت الدقيق <code translate="no">LIKE</code> دون إعادة التحقق أو استخراج القيم الثابتة ذات الطول المتغير أمرًا مهمًا؛ استخدم <a href="/docs/ar/ngram.md">NGRAM</a> عندما تحتاج إلى فهرسة مسارات سلاسل JSON.</li>
<li><strong>دعم SDK:</strong> مدعوم في Python (<code translate="no">pymilvus</code>)، وJava (الإصدار 3.0.13 أو الأحدث)، وGo (<code translate="no">client/v3.0.1</code> أو الأحدث)، وC++ (الإصدار 3.0.5 أو الأحدث)، وNode.js (الإصدار 3.0.11 أو الأحدث)، وواجهة برمجة التطبيقات RESTful.</li>
</ul>
<p><a id="How-it-works"></a></p>
<h3 id="How-FMINDEX-works" class="common-anchor-header">كيف يعمل FMINDEX<button data-href="#How-FMINDEX-works" class="anchor-icon" translate="no">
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
    </button></h3><p><details>
<summary><strong>عرض عملية الإنشاء والاستعلام</strong></summary></p>
<p><code translate="no">FMINDEX</code> هو فهرس نص كامل مضغوط تم إنشاؤه من تحويل Burrows-Wheeler (BWT) لقيم الحقول المربوطة، مقترنًا بمصفوفة لاحقة عينة ودليل ترتيب. يدعم هذا التخطيط <em>البحث العكسي</em>: عند وجود نمط بايت، يتتبع Milvus النمط من آخر بايت إلى أول بايت لحساب عدد مرات التكرار في وقت " <code translate="no">O(|pattern|)</code> " قبل اتخاذ قرار بشأن تعداد التطابقات.</p>
<p>في وقت الاستعلام، يستخدم Milvus الفهرس على النحو التالي:</p>
<ol>
<li><strong> <code translate="no">LIKE</code> المثبت (البادئة، اللاحقة، الوسيطة):</strong> يحسب عدد مرات التكرار أولاً. إذا اجتاز النمط حاجز التكلفة، فإن Milvus يحدد مواقع معرّفات الكيانات المطابقة مباشرةً من الفهرس دون إعادة فحص المرشحين.</li>
<li><strong> <code translate="no">LIKE</code> العام والتعبير العادي RE2 (<code translate="no">=~</code>):</strong> يستخرج الذرات الحرفية الإلزامية من النمط، ويقدّر تكلفة تحديد الموقع لكل مقطع، ويعدد معرّفات الكيانات المرشحة من الفهرس عند الانتقائية، ويتحقق من كل مرشح مقابل القيمة الأصلية لـ <code translate="no">VARCHAR</code>.</li>
</ol>
<p></details></p>
<h2 id="Create-an-FMINDEX-index" class="common-anchor-header">إنشاء فهرس FMINDEX<button data-href="#Create-an-FMINDEX-index" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بإنشاء فهرس <code translate="no">FMINDEX</code> في حقل <code translate="no">VARCHAR</code>. كلا معلمتي الإنشاء اختياريتان؛ قم بحذفهما لاستخدام الإعدادات الافتراضية للخادم:</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>القيم المسموح بها</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">fm_sa_sample_rate</code></td><td>معدل أخذ العينات لمصفوفة اللاحقة. تعمل القيم الأقل على تحسين زمن استجابة تحديد الموقع على حساب زيادة حجم الفهرس؛ بينما تعمل القيم الأعلى على تقليل حجم الفهرس. لا يؤثر على عمليات الفحص التي تعتمد على العد فقط.</td><td>عدد صحيح من 4 إلى 256</td><td><code translate="no">8</code></td></tr>
<tr><td><code translate="no">fm_block_bytes</code></td><td>دقة كتلة دليل الترتيب بالبايت. تؤدي الكتل الأكبر إلى تقليص حجم الدليل المقيم.</td><td>قوة اثنين من 8 إلى 128 (<code translate="no">8</code> ، <code translate="no">16</code> ، <code translate="no">32</code> ، <code translate="no">64</code> ، أو <code translate="no">128</code>)</td><td><code translate="no">64</code></td></tr>
</tbody>
</table>
<p>يُنشئ المثال أدناه فهرسًا من نوع <code translate="no">FMINDEX</code> في حقل من نوع <code translate="no">VARCHAR</code>:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Assume you have defined a VARCHAR field named &quot;text&quot; in your collection schema</span>

<span class="hljs-comment"># Prepare index parameters</span>
index_params = client.prepare_index_params()

<span class="hljs-comment"># Add FMINDEX index on the &quot;text&quot; field</span>
<span class="highlighted-comment-line">index_params.add_index(</span>
<span class="highlighted-comment-line">    field_name=<span class="hljs-string">&quot;text&quot;</span>,           <span class="hljs-comment"># Target VARCHAR field</span></span>
<span class="highlighted-comment-line">    index_type=<span class="hljs-string">&quot;FMINDEX&quot;</span>,        <span class="hljs-comment"># Index type is FMINDEX</span></span>
<span class="highlighted-comment-line">    index_name=<span class="hljs-string">&quot;fmindex_index&quot;</span>,  <span class="hljs-comment"># Custom name for the index</span></span>
<span class="highlighted-comment-line">    fm_sa_sample_rate=<span class="hljs-number">8</span>,         <span class="hljs-comment"># Optional: suffix-array sampling rate (4-256, default 8)</span></span>
<span class="highlighted-comment-line">    fm_block_bytes=<span class="hljs-number">64</span>            <span class="hljs-comment"># Optional: block granularity in bytes (8/16/32/64/128, default 64)</span></span>
<span class="highlighted-comment-line">)</span>

<span class="hljs-comment"># Create the index on the collection</span>
client.create_index(
    collection_name=<span class="hljs-string">&quot;log_catalog&quot;</span>,
    index_params=index_params
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.HashMap;
<span class="hljs-keyword">import</span> java.util.Map;

<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .build());

Map&lt;String, Object&gt; params = <span class="hljs-keyword">new</span> <span class="hljs-title class_">HashMap</span>&lt;&gt;();
params.put(<span class="hljs-string">&quot;fm_sa_sample_rate&quot;</span>, <span class="hljs-string">&quot;8&quot;</span>);
params.put(<span class="hljs-string">&quot;fm_block_bytes&quot;</span>, <span class="hljs-string">&quot;64&quot;</span>);

client.createIndex(CreateIndexReq.builder()
        .collectionName(<span class="hljs-string">&quot;log_catalog&quot;</span>)
        .indexParams(Arrays.asList(
                IndexParam.builder().fieldName(<span class="hljs-string">&quot;text&quot;</span>).indexType(IndexParam.IndexType.FMINDEX)
                        .indexName(<span class="hljs-string">&quot;fmindex_index&quot;</span>)
                        .extraParams(params)
                        .build()))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

cli, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
})

<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(<span class="hljs-string">&quot;failed to connect to milvus server: &quot;</span>, err.Error())
}

idx := index.NewFMIndex().WithSaSampleRate(<span class="hljs-number">8</span>).WithBlockBytes(<span class="hljs-number">64</span>)

_, err = cli.CreateIndex(ctx, milvusclient.NewCreateIndexOption(<span class="hljs-string">&quot;log_catalog&quot;</span>, <span class="hljs-string">&quot;text&quot;</span>, idx).WithIndexName(<span class="hljs-string">&quot;fmindex_index&quot;</span>))

<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(<span class="hljs-string">&quot;failed to create index: &quot;</span>, err.Error())
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();

<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>));

<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-function">milvus::IndexDesc <span class="hljs-title">fmindex_index</span><span class="hljs-params">(<span class="hljs-string">&quot;text&quot;</span>, <span class="hljs-string">&quot;fmindex_index&quot;</span>, milvus::IndexType::FMINDEX)</span></span>;
fmindex_index.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;fm_sa_sample_rate&quot;</span>, <span class="hljs-string">&quot;8&quot;</span>);
fmindex_index.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;fm_block_bytes&quot;</span>, <span class="hljs-string">&quot;64&quot;</span>);

status = client-&gt;<span class="hljs-built_in">CreateIndex</span>(milvus::<span class="hljs-built_in">CreateIndexRequest</span>().<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;log_catalog&quot;</span>)
        .<span class="hljs-built_in">AddIndex</span>(fmindex_index));

<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;http://localhost:19530&quot;</span> });

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createIndex</span>({
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;log_catalog&quot;</span>,
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;text&quot;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;FMINDEX&quot;</span>,
    <span class="hljs-attr">index_name</span>: <span class="hljs-string">&quot;fmindex_index&quot;</span>,
    <span class="hljs-attr">params</span>: { <span class="hljs-attr">fm_sa_sample_rate</span>: <span class="hljs-number">8</span>, <span class="hljs-attr">fm_block_bytes</span>: <span class="hljs-number">64</span> },
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/indexes/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;log_catalog&quot;,
    &quot;indexParams&quot;: [
        {
            &quot;fieldName&quot;: &quot;text&quot;,
            &quot;indexName&quot;: &quot;fmindex_index&quot;,
            &quot;indexType&quot;: &quot;FMINDEX&quot;,
            &quot;params&quot;: {
                &quot;fm_sa_sample_rate&quot;: 8,
                &quot;fm_block_bytes&quot;: 64
            }
        }
    ]
}&#x27;</span>

<span class="hljs-comment"># {</span>
<span class="hljs-comment">#     &quot;code&quot;: 0,</span>
<span class="hljs-comment">#     &quot;data&quot;: {}</span>
<span class="hljs-comment"># }</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-an-index" class="common-anchor-header">إزالة فهرس<button data-href="#Drop-an-index" class="anchor-icon" translate="no">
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
    </button></h2><p>استخدم الطريقة <code translate="no">drop_index()</code> لإزالة فهرس موجود من مجموعة.</p>
<div class="alert note">
<blockquote>
<p>للاطلاع على متطلبات الإصدار عند حذف فهرس سكالي، راجع <a href="/docs/ar/scalar_index.md#Drop-index-compatibility">«الفهرس السكالي</a>».</p>
</blockquote>
</div>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">client.drop_index(
    collection_name=<span class="hljs-string">&quot;log_catalog&quot;</span>,   <span class="hljs-comment"># Name of the collection</span>
    index_name=<span class="hljs-string">&quot;fmindex_index&quot;</span>       <span class="hljs-comment"># Name of the index to drop</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.DropIndexReq;

<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .build());

client.dropIndex(DropIndexReq.builder()
        .collectionName(<span class="hljs-string">&quot;log_catalog&quot;</span>)
        .indexName(<span class="hljs-string">&quot;fmindex_index&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

cli, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
})

<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(<span class="hljs-string">&quot;failed to connect to milvus server: &quot;</span>, err.Error())
}

err = cli.DropIndex(ctx, milvusclient.NewDropIndexOption(<span class="hljs-string">&quot;log_catalog&quot;</span>, <span class="hljs-string">&quot;fmindex_index&quot;</span>))

<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(<span class="hljs-string">&quot;failed to drop index: &quot;</span>, err.Error())
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();

<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>));

<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

status = client-&gt;<span class="hljs-built_in">DropIndex</span>(milvus::<span class="hljs-built_in">DropIndexRequest</span>()
        .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;log_catalog&quot;</span>)
        .<span class="hljs-built_in">WithIndexName</span>(<span class="hljs-string">&quot;fmindex_index&quot;</span>));

<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;http://localhost:19530&quot;</span> });

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">dropIndex</span>({
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;log_catalog&quot;</span>,
    <span class="hljs-attr">index_name</span>: <span class="hljs-string">&quot;fmindex_index&quot;</span>,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/indexes/drop&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;log_catalog&quot;,
    &quot;indexName&quot;: &quot;fmindex_index&quot;
}&#x27;</span>

<span class="hljs-comment"># {</span>
<span class="hljs-comment">#     &quot;code&quot;: 0,</span>
<span class="hljs-comment">#     &quot;data&quot;: {}</span>
<span class="hljs-comment"># }</span>
<button class="copy-code-btn"></button></code></pre>
