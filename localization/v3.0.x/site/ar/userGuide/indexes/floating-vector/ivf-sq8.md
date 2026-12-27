---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  يُعد مؤشر IVF_SQ8 خوارزمية فهرسة قائمة على التكمية، مصممة للتصدي لتحديات البحث
  عن التشابه على نطاق واسع. ويحقق هذا النوع من المؤشرات عمليات بحث أسرع مع
  استهلاك أقل بكثير للذاكرة مقارنة بأساليب البحث الشامل.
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
    </button></h1><p>مؤشر <strong>IVF_SQ8</strong> هو خوارزمية فهرسة <strong>قائمة على التكمية،</strong> مصممة لمواجهة تحديات البحث عن التشابه على نطاق واسع. يحقق هذا النوع من الفهارس عمليات بحث أسرع مع استهلاك أقل بكثير للذاكرة مقارنة بأساليب البحث الشامل.</p>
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
    </button></h2><p>يعتمد فهرس IVF_SQ8 على مكونين رئيسيين:</p>
<ul>
<li><p><strong>الملف المقلوب (IVF)</strong>: ينظم البيانات في مجموعات، مما يمكّن خوارزمية البحث من التركيز فقط على المجموعات الفرعية الأكثر صلة من المتجهات.</p></li>
<li><p><strong>التكمية القياسية (SQ8)</strong>: تقوم بضغط المتجهات إلى شكل أكثر إيجازًا، مما يقلل بشكل كبير من استخدام الذاكرة مع الحفاظ على دقة كافية لحسابات التشابه السريعة.</p></li>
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
    </button></h3><p>يشبه IVF إنشاء فهرس في كتاب. فبدلاً من مسح كل صفحة (أو، في حالتنا، كل متجه)، تبحث عن كلمات رئيسية محددة (مجموعات) في الفهرس للعثور بسرعة على الصفحات ذات الصلة (المتجهات). في السيناريو الذي نتناوله، يتم تجميع المتجهات في مجموعات، وستقوم الخوارزمية بالبحث داخل عدد قليل من المجموعات القريبة من متجه الاستعلام.</p>
<p>وإليك كيفية عملها:</p>
<ol>
<li><p><strong>التجميع:</strong> يتم تقسيم مجموعة بيانات المتجهات الخاصة بك إلى عدد محدد من المجموعات، باستخدام خوارزمية تجميع مثل k-means. لكل مجموعة مركز (متجه يمثل المجموعة).</p></li>
<li><p><strong>التخصيص:</strong> يتم تخصيص كل متجه للمجموعة التي يكون مركزها الأقرب إليه.</p></li>
<li><p><strong>الفهرس المقلوب:</strong> يتم إنشاء فهرس، يربط مركز كل مجموعة بقائمة المتجهات المخصصة لتلك المجموعة.</p></li>
<li><p><strong>البحث:</strong> عند البحث عن أقرب الجيران، تقارن خوارزمية البحث متجه الاستعلام بمراكز المجموعات وتختار المجموعة (المجموعات) الأكثر احتمالًا. ثم يُضيق نطاق البحث ليقتصر على المتجهات الموجودة ضمن تلك المجموعات المختارة.</p></li>
</ol>
<p>لمعرفة المزيد عن التفاصيل الفنية، راجع <a href="/docs/ar/ivf-flat.md">IVF_FLAT</a>.</p>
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
    </button></h3><p>التكمية القياسية (SQ) هي تقنية تُستخدم لتقليل حجم المتجهات عالية الأبعاد عن طريق استبدال قيمها بتمثيلات أصغر حجمًا وأكثر إيجازًا. يستخدم متغير <strong>SQ8</strong> أعدادًا صحيحة ذات 8 بت بدلاً من الأرقام العائمة النموذجية ذات 32 بت لتخزين قيمة كل بُعد في المتجه. وهذا يقلل بشكل كبير من مقدار الذاكرة المطلوبة لتخزين البيانات.</p>
<p>يُطبق Milvus النسخة ذات 8 بت بشكل افتراضي. إذا كانت الذاكرة محدودة للغاية، فإن معلمة إنشاء الفهرس « <code translate="no">sq_type</code> » تتيح لك أيضًا التبديل إلى النسخ الأقل حجمًا « <code translate="no">SQ6</code> » أو « <code translate="no">SQ4</code> » مع بعض التنازلات في الدقة. لمزيد من التفاصيل، راجع <a href="/docs/ar/ivf-sq8.md#Index-building-params">معلمات إنشاء الفهرس</a>.</p>
<p>فيما يلي كيفية عمل SQ8:</p>
<ol>
<li><p><strong>تحديد النطاق:</strong> أولاً، حدد القيم الدنيا والقصوى داخل المتجه. يحدد هذا النطاق حدود التكمية.</p></li>
<li><p><strong>التطبيع:</strong> قم بتطبيع قيم المتجه إلى نطاق يتراوح بين 0 و1 باستخدام الصيغة:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>يضمن ذلك تعيين جميع القيم بشكل متناسب ضمن نطاق موحد، مما يجعلها جاهزة للضغط.</p></li>
<li><p><strong>الضغط بـ 8 بت:</strong> اضرب القيمة المعيارية في 255 (القيمة القصوى لعدد صحيح من 8 بت) وقرب النتيجة إلى أقرب عدد صحيح. يؤدي هذا فعليًّا إلى ضغط كل قيمة إلى تمثيل من 8 بت.</p></li>
</ol>
<p>لنفترض أن لديك قيمة بُعد تبلغ 1.2، مع قيمة دنيا تبلغ -1.7 وقيمة قصوى تبلغ 2.3. يوضح الشكل التالي كيفية تطبيق SQ8 لتحويل قيمة float32 إلى عدد صحيح من نوع int8.</p>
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
    </button></h3><p>يجمع مؤشر IVF_SQ8 بين IVF وSQ8 لإجراء عمليات البحث عن التشابه بكفاءة:</p>
<ol>
<li><p><strong>يضيق IVF نطاق البحث</strong>: يتم تقسيم مجموعة البيانات إلى مجموعات، وعند إصدار استعلام، يقارن IVF أولاً الاستعلام بمراكز المجموعات، ويختار المجموعات الأكثر صلة.</p></li>
<li><p><strong>تعمل SQ8 على تسريع حسابات المسافة</strong>: ضمن المجموعات المختارة، تقوم SQ8 بضغط المتجهات إلى أعداد صحيحة ذات 8 بت، مما يقلل من استخدام الذاكرة ويسرع حسابات المسافة.</p></li>
</ol>
<p>باستخدام IVF لتركيز البحث وSQ8 لتسريع الحسابات، يحقق IVF_SQ8 سرعة في البحث وكفاءة في استخدام الذاكرة.</p>
<h2 id="Build-index" class="common-anchor-header">إنشاء الفهرس<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>لبناء فهرس « <code translate="no">IVF_SQ8</code> » على حقل متجهات في Milvus، استخدم طريقة « <code translate="no">add_index()</code> »، مع تحديد « <code translate="no">index_type</code> » و« <code translate="no">metric_type</code> » والمعلمات الإضافية للفهرس.</p>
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
<p>في هذا التكوين:</p>
<ul>
<li><p><code translate="no">index_type</code>: نوع الفهرس المراد إنشاؤه. في هذا المثال، اضبط القيمة على <code translate="no">IVF_SQ8</code>.</p></li>
<li><p><code translate="no">metric_type</code>: الطريقة المستخدمة لحساب المسافة بين المتجهات. تشمل القيم المدعومة <code translate="no">COSINE</code> و <code translate="no">L2</code> و <code translate="no">IP</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/metric.md">أنواع المقاييس</a>.</p></li>
<li><p><code translate="no">params</code>: خيارات تكوين إضافية لإنشاء الفهرس.</p>
<ul>
<li><code translate="no">nlist</code>: عدد المجموعات المراد إنشاؤها باستخدام خوارزمية k-means أثناء إنشاء الفهرس.</li>
</ul>
<p>لمعرفة المزيد عن معلمات الإنشاء المتاحة لفهرس <code translate="no">IVF_SQ8</code> ، راجع <a href="/docs/ar/ivf-sq8.md#Index-building-params">معلمات إنشاء الفهرس</a>.</p></li>
</ul>
<p>بمجرد تكوين معلمات الفهرس، يمكنك إنشاء الفهرس باستخدام طريقة <code translate="no">create_index()</code> مباشرةً أو عن طريق تمرير معلمات الفهرس في طريقة <code translate="no">create_collection</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/create-collection.md">إنشاء مجموعة</a>.</p>
<h2 id="Search-on-index" class="common-anchor-header">البحث في الفهرس<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>بمجرد إنشاء الفهرس وإدراج الكيانات، يمكنك إجراء عمليات بحث عن التشابه في الفهرس.</p>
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
<p>في هذا التكوين:</p>
<ul>
<li><p><code translate="no">params</code>: خيارات تكوين إضافية للبحث في الفهرس.</p>
<ul>
<li><code translate="no">nprobe</code>: عدد المجموعات للبحث عن العناصر المرشحة.</li>
</ul>
<p>لمعرفة المزيد عن معلمات البحث المتاحة لفهرس " <code translate="no">IVF_SQ8</code> "، راجع <a href="/docs/ar/ivf-sq8.md#Index-specific-search-params">معلمات البحث الخاصة بالفهرس</a>.</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">معلمات الفهرس<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>يقدم هذا القسم نظرة عامة على المعلمات المستخدمة لإنشاء الفهرس وإجراء عمليات البحث فيه.</p>
<h3 id="Index-building-params" class="common-anchor-header">معلمات إنشاء الفهرس<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">params</code> عند <a href="/docs/ar/ivf-sq8.md#Build-index">إنشاء فهرس</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>عدد المجموعات التي سيتم إنشاؤها باستخدام خوارزمية k-means أثناء إنشاء الفهرس.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح
 <strong>النطاق</strong>: [1، 65536]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">128</code></p></td>
     <td><p>تؤدي القيم الأكبر لـ <code translate="no">nlist</code> إلى تحسين معدل الاسترجاع من خلال إنشاء مجموعات أكثر دقة، ولكنها تزيد من وقت إنشاء الفهرس. قم بالتحسين بناءً على حجم مجموعة البيانات والموارد المتاحة.
في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [32، 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>نوع التكمية القياسية المستخدم لضغط المتجهات. يقوم « <code translate="no">SQ8</code> » بتخزين كل قيمة بُعد كعدد صحيح مكون من 8 بت؛ بينما يقوم « <code translate="no">SQ6</code> » و« <code translate="no">SQ4</code> » بتخزين رموز مكونة من 6 و4 بت على التوالي لتقليل حجم الذاكرة المستخدمة على حساب الدقة.</p></td>
     <td><p><strong>النوع</strong>: سلسلة
 <strong>النطاق</strong>: [<code translate="no">SQ4</code> ، <code translate="no">SQ6</code> ، <code translate="no">SQ8</code>]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>يوفر الخيار الافتراضي <code translate="no">SQ8</code> توازنًا بين استخدام الذاكرة والدقة.
اختر <code translate="no">SQ6</code> أو <code translate="no">SQ4</code> فقط عندما يكون الضغط على الذاكرة شديدًا ويكون فقدان بسيط للدقة مقبولًا.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>علامة منطقية تتحكم في ما إذا كان سيتم تطبيق خطوة التحسين أثناء البحث. يتضمن التحسين إعادة ترتيب النتائج الأولية عن طريق حساب المسافات الدقيقة بين متجه الاستعلام والمرشحين.</p></td>
     <td><p><strong>النوع</strong>: منطقي
 <strong>النطاق</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">false</code></p></td>
     <td><p>اضبطه على <code translate="no">true</code> إذا كانت الدقة العالية أمرًا ضروريًا ويمكنك تحمل أوقات بحث أبطأ قليلاً. استخدم <code translate="no">false</code> إذا كانت السرعة أولوية وكان من المقبول التنازل قليلاً عن الدقة.</p>
<p>عند تعيين <code translate="no">refine</code> إلى <code translate="no">true</code> ، يجب أيضًا تعيين <code translate="no">refine_type</code> ؛ وإلا فلن يتم إجراء أي تحسين.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>يحدد دقة البيانات المستخدمة أثناء عملية التحسين. يجب أن تكون هذه الدقة أعلى من دقة المتجهات المضغوطة (كما هو محدد بواسطة المعلمة <code translate="no">sq_type</code> ). مطلوب عندما يتم تعيين <code translate="no">refine</code> إلى <code translate="no">true</code>.</p></td>
     <td><p><strong>النوع</strong>: سلسلة
 <strong>النطاق</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>القيمة الافتراضية</strong>: لا شيء</p></td>
     <td><p>استخدم <code translate="no">FP32</code> أو <code translate="no">FLAT</code> للحصول على أقصى دقة بتكلفة ذاكرة أعلى، أو <code translate="no">SQ6</code>/<code translate="no">SQ8</code> للحصول على ضغط أفضل. يوفر <code translate="no">BF16</code> و <code translate="no">FP16</code> بديلاً متوازناً.</p></td>
   </tr>
</table>
<p>بشكل افتراضي، يقوم IVF_SQ8 بتدريب تجميع k-means الذي ينشئ أقسام <code translate="no">nlist</code> باستخدام <strong>SuperKMeans،</strong> وهو تطبيق محسّن لـ k-means (<code translate="no">use_super_kmeans</code> ، والقيمة الافتراضية هي <code translate="no">true</code>). عندما يكون بُعد المتجه أقل من 32، يعود بناء الفهرس تلقائيًا إلى تجميع k-means القياسي. لتعطيل SuperKMeans، قم بتعيين <code translate="no">use_super_kmeans</code> إلى <code translate="no">false</code> في ملف <code translate="no">params</code> الخاص بإنشاء الفهرس.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">معلمات البحث الخاصة بالفهرس<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">search_params.params</code> عند <a href="/docs/ar/ivf-sq8.md#Search-on-index">البحث في الفهرس</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>عدد المجموعات التي سيتم البحث فيها عن المرشحين.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح
 <strong>النطاق</strong>: [1, <em>nlist</em>]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">8</code></p></td>
     <td><p>تسمح القيم الأعلى بالبحث في المزيد من المجموعات، مما يحسن معدل الاسترجاع من خلال توسيع نطاق البحث، ولكن على حساب زيادة زمن استجابة الاستعلام.
اضبط <code translate="no">nprobe</code> بشكل متناسب مع <code translate="no">nlist</code> لتحقيق التوازن بين السرعة والدقة.</p>
<p>في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [1، nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>عامل التكبير الذي يتحكم في عدد المرشحين الإضافيين الذين يتم فحصهم خلال مرحلة التحسين (إعادة الترتيب)، بالنسبة إلى أفضل K نتائج مطلوبة. ينطبق فقط عندما يتم إنشاء الفهرس مع تعيين <code translate="no">refine</code> على <code translate="no">true</code>.</p></td>
     <td><p><strong>النوع</strong>: عدد عائم
 <strong>النطاق</strong>: [1, <em>float_max</em>)</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">1</code></p></td>
     <td><p>يمكن أن تؤدي القيم الأعلى لـ <code translate="no">refine_k</code> إلى تحسين معدل الاسترجاع والدقة، ولكنها ستؤدي أيضًا إلى زيادة وقت البحث واستهلاك الموارد. تعني القيمة 1 أن عملية التحسين تأخذ في الاعتبار النتائج K الأولى فقط.</p></td>
   </tr>
</table>
