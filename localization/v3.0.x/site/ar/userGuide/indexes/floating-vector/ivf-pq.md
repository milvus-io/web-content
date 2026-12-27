---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  مؤشر IVF_PQ هو خوارزمية فهرسة قائمة على التكمية، تُستخدم للبحث التقريبي عن
  أقرب جار في الفضاءات عالية الأبعاد. ورغم أنه ليس بنفس سرعة بعض الطرق القائمة
  على الرسوم البيانية، إلا أن IVF_PQ غالبًا ما يتطلب ذاكرة أقل بكثير، مما يجعله
  خيارًا عمليًّا لمجموعات البيانات الكبيرة.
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
    </button></h1><p>مؤشر <strong>IVF_PQ</strong> هو خوارزمية فهرسة <strong>قائمة على التكمية</strong> للبحث التقريبي عن أقرب جار في الفضاءات عالية الأبعاد. وعلى الرغم من أنه ليس بنفس سرعة بعض الطرق القائمة على الرسوم البيانية، إلا أن <strong>IVF_PQ</strong> غالبًا ما يتطلب ذاكرة أقل بكثير، مما يجعله خيارًا عمليًا لمجموعات البيانات الكبيرة.</p>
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
    </button></h2><p>يُشير الاختصار <strong>IVF_PQ</strong> إلى <strong>«الملف المقلوب مع تكمية المنتج» (Inverted File with Product Quantization</strong>)، وهو نهج هجين يجمع بين الفهرسة والضغط من أجل البحث عن المتجهات واسترجاعها بكفاءة. ويستفيد هذا النهج من مكونين أساسيين هما: <strong>الملف المقلوب (IVF)</strong> <strong>وتكمية المنتج (PQ)</strong>.</p>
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
    </button></h3><p>يشبه ملف IVF إنشاء فهرس في كتاب. فبدلاً من مسح كل صفحة (أو، في حالتنا، كل متجه)، تبحث عن كلمات رئيسية محددة (مجموعات) في الفهرس للعثور بسرعة على الصفحات ذات الصلة (المتجهات). في السيناريو الذي نتناوله، يتم تجميع المتجهات في مجموعات، وستقوم الخوارزمية بالبحث داخل عدد قليل من المجموعات القريبة من متجه الاستعلام.</p>
<p>وإليك كيفية عملها:</p>
<ol>
<li><p><strong>التجميع:</strong> يتم تقسيم مجموعة بيانات المتجهات الخاصة بك إلى عدد محدد من المجموعات، باستخدام خوارزمية تجميع مثل k-means. لكل مجموعة مركز (متجه يمثل المجموعة).</p></li>
<li><p><strong>التخصيص:</strong> يتم تخصيص كل متجه للمجموعة التي يكون مركزها الأقرب إليه.</p></li>
<li><p><strong>الفهرس المقلوب:</strong> يتم إنشاء فهرس، يربط مركز كل مجموعة بقائمة المتجهات المخصصة لتلك المجموعة.</p></li>
<li><p><strong>البحث:</strong> عند البحث عن أقرب الجيران، تقارن خوارزمية البحث متجه الاستعلام بمراكز المجموعات وتختار المجموعة (المجموعات) الأكثر احتمالًا. ثم يُضيق نطاق البحث ليقتصر على المتجهات الموجودة ضمن تلك المجموعات المختارة.</p></li>
</ol>
<p>لمعرفة المزيد عن التفاصيل الفنية، راجع <a href="/docs/ar/ivf-flat.md">IVF_FLAT</a>.</p>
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
    </button></h3><p><strong>تكمية المنتج (PQ)</strong> هي طريقة ضغط للمتجهات عالية الأبعاد تقلل بشكل كبير من متطلبات التخزين مع تمكين عمليات بحث سريعة عن التشابه.</p>
<p>تتضمن عملية PQ المراحل الرئيسية التالية:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>تفكيك الأبعاد</strong>: تبدأ الخوارزمية بتفكيك كل متجه عالي الأبعاد إلى <code translate="no">m</code> متجهات فرعية متساوية الحجم. يحول هذا التفكيك الفضاء الأصلي ذي الأبعاد D إلى <code translate="no">m</code> فضاءات فرعية منفصلة، حيث يحتوي كل فضاء فرعي على أبعاد <em>D/m</em>. يتحكم المعامل <code translate="no">m</code> في دقة التفكيك ويؤثر بشكل مباشر على نسبة الضغط.</p></li>
<li><p><strong>إنشاء دفتر الترميز للفضاء الجزئي</strong>: داخل كل فضاء جزئي، تطبق الخوارزمية <a href="https://en.wikipedia.org/wiki/K-means_clustering">تجميع k-means</a> لتعلم مجموعة من المتجهات التمثيلية (المراكز). تشكل هذه المراكز مجتمعةً دفتر ترميزًا لذلك الفضاء الجزئي. يتم تحديد عدد النقاط المركزية في كل دفتر رموز بواسطة المعلمة <code translate="no">nbits</code> ، حيث يحتوي كل دفتر رموز على<sup>2nbits من</sup> النقاط المركزية. على سبيل المثال، إذا كان <code translate="no">nbits = 8</code> ، فسيحتوي كل دفتر رموز على 256 نقطة مركزية. يتم تعيين فهرس فريد لكل نقطة مركزية مكون من <code translate="no">nbits</code> بت.</p></li>
<li><p><strong>تكمية</strong><strong>المتجهات</strong>: بالنسبة لكل متجه فرعي في المتجه الأصلي، يحدد PQ المركز الأقرب له داخل الفضاء الجزئي المقابل باستخدام نوع معياري محدد. تعمل هذه العملية بشكل فعال على ربط كل متجه فرعي بأقرب متجه ممثل له في دفتر الترميز. وبدلاً من تخزين إحداثيات المتجه الفرعي بالكامل، يتم الاحتفاظ فقط بفهرس المركز المطابق.</p></li>
<li><p><strong>التمثيل المضغوط</strong>: يتكون التمثيل المضغوط النهائي من <code translate="no">m</code> مؤشرًا، واحد من كل فضاء جزئي، ويُشار إليها مجتمعةً باسم <strong>رموز PQ</strong>. يقلل هذا الترميز متطلبات التخزين من <em>D × 32</em> بت (بافتراض أرقام عائمة ذات 32 بت) إلى <em>m</em> × <em>n</em> بت، مما يحقق ضغطًا كبيرًا مع الحفاظ على القدرة على تقريب مسافات المتجهات.</p></li>
</ol>
<p>لمزيد من التفاصيل حول ضبط المعلمات وتحسينها، راجع <a href="/docs/ar/ivf-pq.md#Index-params">معلمات الفهرس</a>.</p>
<div class="alert note">
<p>لنفترض وجود متجه ذي أبعاد <em>D = 128</em> يستخدم أرقامًا ذات نقطة عائمة 32 بت. مع معلمات PQ <em>m = 64</em> (متجهات فرعية) و <em>nbits = 8</em> (وبالتالي <em>k =</em><sup>28</sup> <em>= 256</em> مركزًا لكل فضاء جزئي)، يمكننا مقارنة متطلبات التخزين:</p>
<ul>
<li><p>المتجه الأصلي: 128 بُعدًا × 32 بت = 4,096 بت</p></li>
<li><p>المتجه المضغوط باستخدام PQ: 64 متجهًا فرعيًا × 8 بت = 512 بت</p></li>
</ul>
<p>وهذا يمثل انخفاضًا بمقدار 8 أضعاف في متطلبات التخزين.</p>
</div>
<p><strong>حساب المسافة باستخدام PQ</strong></p>
<p>عند إجراء بحث التشابه باستخدام متجه الاستعلام، يتيح PQ حساب المسافة بكفاءة من خلال الخطوات التالية:</p>
<ol>
<li><p><strong>المعالجة المسبقة للاستعلام</strong></p>
<ul>
<li><p>يتم تفكيك متجه الاستعلام إلى <code translate="no">m</code> متجه فرعي، بما يتوافق مع بنية التفكيك الأصلية لـ PQ.</p></li>
<li><p>بالنسبة لكل متجه فرعي للاستعلام ودفتر الترميز المقابل له (الذي يحتوي على<sup>2nbits</sup> من النقاط المركزية)، يتم حساب وتخزين المسافات إلى جميع النقاط المركزية.</p></li>
<li><p>يؤدي ذلك إلى إنشاء <code translate="no">m</code> جداول بحث، حيث يحتوي كل جدول على<sup>2nbits</sup> مسافات.</p></li>
</ul></li>
<li><p><strong>تقريب المسافة</strong></p>
<p>بالنسبة لأي متجه قاعدة بيانات ممثّل برموز PQ، تُحسب المسافة التقريبية له إلى متجه الاستعلام على النحو التالي:</p>
<ul>
<li><p>بالنسبة لكل من المتجهات الفرعية <code translate="no">m</code> ، يتم استرداد المسافة المحسوبة مسبقًا من جدول البحث المقابل باستخدام فهرس المركز المخزن.</p></li>
<li><p>يتم جمع مسافات <code translate="no">m</code> هذه للحصول على المسافة التقريبية بناءً على نوع معياري محدد (مثل المسافة الأوقليدية).</p></li>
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
    </button></h3><p>يجمع فهرس <strong>IVF_PQ</strong> بين مزايا <strong>IVF</strong> و <strong>PQ</strong> لتسريع عمليات البحث. تعمل العملية على خطوتين:</p>
<ol>
<li><p><strong>التصفية الأولية باستخدام IVF</strong>: يقسم IVF الفضاء المتجهي إلى مجموعات، مما يقلل من نطاق البحث. وبدلاً من تقييم مجموعة البيانات بأكملها، تركز الخوارزمية فقط على المجموعات الأقرب إلى متجه الاستعلام.</p></li>
<li><p><strong>المقارنة الدقيقة باستخدام PQ</strong>: ضمن المجموعات المحددة، يستخدم PQ تمثيلات متجهة مضغوطة ومكمّنة لحساب المسافات التقريبية بسرعة.</p></li>
</ol>
<p>يتأثر أداء فهرس <strong>IVF_PQ</strong> بشكل كبير بالمعلمات التي تتحكم في كل من خوارزميتي IVF وPQ. يعد ضبط هذه المعلمات أمرًا بالغ الأهمية لتحقيق النتائج المثلى لمجموعة بيانات وتطبيق معينين. يمكن العثور على معلومات أكثر تفصيلًا حول هذه المعلمات وكيفية ضبطها في <a href="/docs/ar/ivf-pq.md#Index-params">معلمات الفهرس</a>.</p>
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
    </button></h2><p>لإنشاء فهرس « <code translate="no">IVF_PQ</code> » على حقل متجهات في Milvus، استخدم طريقة « <code translate="no">add_index()</code> »، مع تحديد « <code translate="no">index_type</code> » و« <code translate="no">metric_type</code> » والمعلمات الإضافية للفهرس.</p>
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
<p>في هذا التكوين:</p>
<ul>
<li><p><code translate="no">index_type</code>: نوع الفهرس المراد إنشاؤه. في هذا المثال، اضبط القيمة على <code translate="no">IVF_PQ</code>.</p></li>
<li><p><code translate="no">metric_type</code>: الطريقة المستخدمة لحساب المسافة بين المتجهات. تشمل القيم المدعومة <code translate="no">COSINE</code> و <code translate="no">L2</code> و <code translate="no">IP</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/metric.md">أنواع المقاييس</a>.</p></li>
<li><p><code translate="no">params</code>: خيارات تكوين إضافية لإنشاء الفهرس.</p>
<ul>
<li><code translate="no">m</code>: عدد المتجهات الفرعية التي سيتم تقسيم المتجه إليها.</li>
</ul>
<p>لمعرفة المزيد عن معلمات الإنشاء المتاحة لمؤشر <code translate="no">IVF_PQ</code> ، راجع <a href="/docs/ar/ivf-pq.md#Index-building-params">معلمات إنشاء المؤشر</a>.</p></li>
</ul>
<p>بمجرد تكوين معلمات الفهرس، يمكنك إنشاء الفهرس باستخدام الطريقة <code translate="no">create_index()</code> مباشرةً أو بتمرير معلمات الفهرس في الطريقة <code translate="no">create_collection</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/create-collection.md">إنشاء المجموعة</a>.</p>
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
<p>في هذا التكوين:</p>
<ul>
<li><p><code translate="no">params</code>: خيارات تكوين إضافية للبحث في الفهرس.</p>
<ul>
<li><code translate="no">nprobe</code>: عدد المجموعات المطلوب البحث عنها.</li>
</ul>
<p>لمعرفة المزيد عن معلمات البحث المتاحة لفهرس " <code translate="no">IVF_PQ</code> "، راجع <a href="/docs/ar/ivf-pq.md#Index-specific-search-params">معلمات البحث الخاصة بالفهرس</a>.</p></li>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">params</code> عند <a href="/docs/ar/ivf-pq.md#Build-index">إنشاء فهرس</a>.</p>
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
     <td><p><strong>النوع</strong>: عدد صحيح <strong>النطاق</strong>: [1، 65536]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">128</code></p></td>
     <td><p>تؤدي القيم الأكبر لـ <code translate="no">nlist</code> إلى تحسين معدل الاسترجاع من خلال إنشاء مجموعات أكثر دقة، ولكنها تزيد من وقت إنشاء الفهرس. قم بالتحسين بناءً على حجم مجموعة البيانات والموارد المتاحة. في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [32، 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>عدد المتجهات الفرعية (المستخدمة في التكمية) التي يتم تقسيم كل متجه عالي الأبعاد إليها أثناء عملية التكمية.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح <strong>النطاق</strong>: [1، 65536]</p><p><strong>القيمة الافتراضية</strong>: لا شيء</p></td>
     <td><p>يمكن أن تؤدي القيمة الأعلى لـ <code translate="no">m</code> إلى تحسين الدقة، ولكنها تزيد أيضًا من التعقيد الحسابي واستخدام الذاكرة. يجب أن يكون <code translate="no">m</code> قاسمًا لبُعد المتجه (<em>D</em>) لضمان التفكيك الصحيح. القيمة الموصى بها عادةً هي <em>m = D/2</em>.</p><p>في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [D/8، D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>عدد البتات المستخدمة لتمثيل مؤشر مركز كل متجه فرعي في الشكل المضغوط. وهو يحدد بشكل مباشر حجم كل دفتر تشفير. سيحتوي كل دفتر رموز على<sup>2n بت من</sup> مراكز الثقل. على سبيل المثال، إذا تم تعيين <code translate="no">nbits</code> على 8، فسيتم تمثيل كل متجه فرعي بفهرس مركز ثقل مكون من 8 بت. وهذا يسمح بوجود<sup>28</sup> (256) مركز ثقل محتمل في دفتر الرموز لهذا المتجه الفرعي.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح <strong>النطاق</strong>: [1، 24]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">8</code></p></td>
     <td><p>تسمح قيمة <code translate="no">nbits</code> الأعلى بإنشاء دفاتر ترميز أكبر، مما قد يؤدي إلى تمثيلات أكثر دقة للمتجهات الأصلية. ومع ذلك، فإن هذا يعني أيضًا استخدام المزيد من البتات لتخزين كل مؤشر، مما يؤدي إلى انخفاض معدل الضغط. في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [1، 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>علامة منطقية تتحكم في ما إذا كانت خطوة التحسين تُطبق أثناء البحث. يتضمن التحسين إعادة ترتيب النتائج الأولية عن طريق حساب المسافات الدقيقة بين متجه الاستعلام والمرشحين.</p></td>
     <td><p><strong>النوع</strong>: منطقية <strong>النطاق</strong>: [<code translate="no">true</code> ، <code translate="no">false</code>]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">false</code></p></td>
     <td><p>اضبطه على <code translate="no">true</code> إذا كانت الدقة العالية أمرًا ضروريًا ويمكنك تحمل أوقات بحث أبطأ قليلاً. استخدم <code translate="no">false</code> إذا كانت السرعة أولوية وكان التنازل الطفيف في الدقة مقبولاً.</p><p>عند تعيين <code translate="no">refine</code> إلى <code translate="no">true</code> ، يجب أيضًا تعيين <code translate="no">refine_type</code> ؛ وإلا فلن يتم إجراء أي تحسين.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>يحدد دقة البيانات المستخدمة أثناء عملية التحسين. يجب أن تكون هذه الدقة أعلى من دقة المتجهات المضغوطة (كما هو محدد بواسطة المعلمتين <code translate="no">m</code> و <code translate="no">nbits</code> ). مطلوب عندما يتم تعيين <code translate="no">refine</code> إلى <code translate="no">true</code>.</p></td>
     <td><p><strong>النوع</strong>: سلسلة <strong>النطاق</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>القيمة الافتراضية</strong>: لا شيء</p></td>
     <td><p>استخدم <code translate="no">FP32</code> أو <code translate="no">FLAT</code> للحصول على أقصى دقة بتكلفة ذاكرة أعلى، أو <code translate="no">SQ6</code>/<code translate="no">SQ8</code> للحصول على ضغط أفضل. يوفر <code translate="no">BF16</code> و <code translate="no">FP16</code> بديلاً متوازناً.</p></td>
   </tr>
</table>
<p>بشكل افتراضي، يقوم IVF_PQ بتدريب تجميع k-means الذي ينشئ أقسام <code translate="no">nlist</code> باستخدام <strong>SuperKMeans،</strong> وهو تطبيق مُحسّن لـ k-means (<code translate="no">use_super_kmeans</code> يُستخدم <code translate="no">true</code> بشكل افتراضي). عندما يكون بُعد المتجه أقل من 32، يعود بناء الفهرس تلقائيًا إلى تجميع k-means القياسي. لتعطيل SuperKMeans، قم بتعيين <code translate="no">use_super_kmeans</code> إلى <code translate="no">false</code> في ملف <code translate="no">params</code> الخاص بإنشاء الفهرس.</p>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">search_params.params</code> عند <a href="/docs/ar/ivf-pq.md#Search-on-index">البحث في الفهرس</a>.</p>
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
     <td><p><strong>النوع</strong>: عدد صحيح <strong>النطاق</strong>: [1، <em>nlist</em>]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">8</code></p></td>
     <td><p>تسمح القيم الأعلى بالبحث في المزيد من المجموعات، مما يحسن معدل الاسترجاع من خلال توسيع نطاق البحث، ولكن على حساب زيادة زمن استجابة الاستعلام. اضبط <code translate="no">nprobe</code> بشكل متناسب مع <code translate="no">nlist</code> لتحقيق التوازن بين السرعة والدقة.</p><p>في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>عامل التكبير الذي يتحكم في عدد المرشحين الإضافيين الذين يتم فحصهم خلال مرحلة التحسين (إعادة الترتيب)، بالنسبة إلى أفضل K نتائج مطلوبة. ينطبق فقط عندما يتم إنشاء الفهرس مع تعيين <code translate="no">refine</code> على <code translate="no">true</code>.</p></td>
     <td><p><strong>النوع</strong>: عدد عائم <strong>النطاق</strong>: [1, <em>float_max</em>)</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">1</code></p></td>
     <td><p>يمكن أن تؤدي القيم الأعلى لـ <code translate="no">refine_k</code> إلى تحسين معدل الاسترجاع والدقة، ولكنها ستؤدي أيضًا إلى زيادة وقت البحث واستخدام الموارد. تعني القيمة 1 أن عملية التحسين تأخذ في الاعتبار النتائج K الأولى فقط.</p></td>
   </tr>
</table>
