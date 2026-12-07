---
id: diskann.md
title: DISKANN
summary: >-
  في السيناريوهات واسعة النطاق، حيث قد تتضمن مجموعات البيانات مليارات أو حتى
  تريليونات من المتجهات، غالبًا ما تفشل طرق الفهرسة القياسية داخل الذاكرة (مثل
  HNSW و IVF_FLAT) في مواكبة هذه الكميات بسبب قيود الذاكرة. يقدم DISKANN نهجًا
  قائمًا على القرص يتصدى لهذه التحديات من خلال الحفاظ على دقة وسرعة بحث عاليتين
  عندما يتجاوز حجم مجموعة البيانات سعة ذاكرة الوصول العشوائي (RAM) المتاحة.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>في السيناريوهات واسعة النطاق، حيث يمكن أن تتضمن مجموعات البيانات مليارات أو حتى تريليونات من المتجهات، غالبًا ما تفشل طرق الفهرسة القياسية داخل الذاكرة (مثل <a href="/docs/ar/hnsw.md">HNSW</a> و <a href="/docs/ar/ivf-flat.md">IVF_FLAT</a>) في مواكبة هذه الكميات بسبب محدودية سعة الذاكرة. يقدم <strong>DISKANN</strong> نهجًا قائمًا على القرص يتصدى لهذه التحديات من خلال الحفاظ على دقة وسرعة بحث عاليتين عندما يتجاوز حجم مجموعة البيانات سعة ذاكرة الوصول العشوائي (RAM) المتاحة.</p>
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
    </button></h2><p>يجمع<strong>DISKANN</strong> بين تقنيتين رئيسيتين للبحث الفعال عن المتجهات:</p>
<ul>
<li><p><strong>Vamana Graph</strong> – فهرس <strong>قائم على القرص</strong> <strong>وعلى الرسم البياني</strong> يربط نقاط البيانات (أو المتجهات) من أجل التنقل الفعال أثناء البحث.</p></li>
<li><p><strong>تكمية المنتج (PQ)</strong> – طريقة ضغط <strong>داخل الذاكرة</strong> تقلل من حجم المتجهات، مما يتيح إجراء حسابات سريعة للمسافات التقريبية بين المتجهات.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">بناء الفهرس<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">مخطط Vamana</h4><p>يعد مخطط Vamana Graph عنصراً أساسياً في استراتيجية DISKANN القائمة على القرص. ويمكنه معالجة مجموعات بيانات ضخمة للغاية لأنه لا يحتاج إلى التواجد بالكامل في الذاكرة أثناء الإنشاء أو بعده.</p>
<p>يوضح الشكل التالي كيفية بناء مخطط فامانا.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>الوصلات العشوائية الأولية:</strong> يتم تمثيل كل نقطة بيانات (متجه) كعقدة في الرسم البياني. يتم ربط هذه العقد في البداية بشكل عشوائي، لتشكل شبكة كثيفة. عادةً ما تبدأ العقدة بحوالي 500 حافة (أو وصلة) لتوفير اتصال واسع النطاق.</p></li>
<li><p><strong>التحسين من أجل الكفاءة:</strong> يخضع الرسم البياني العشوائي الأولي لعملية تحسين لجعله أكثر كفاءة في البحث. ويتضمن ذلك خطوتين رئيسيتين:</p>
<ul>
<li><p><strong>تقليم الحواف الزائدة:</strong> تتخلص الخوارزمية من الوصلات غير الضرورية بناءً على المسافات بين العقد. تعطي هذه الخطوة الأولوية للحواف ذات الجودة الأعلى.</p>
<p>يحدد المعامل « <code translate="no">max_degree</code> » الحد الأقصى لعدد الحواف لكل عقدة. ويؤدي ارتفاع قيمة « <code translate="no">max_degree</code> » إلى رسم بياني أكثر كثافة، مما قد يؤدي إلى العثور على جيران أكثر صلة (ارتفاع معدل الاسترجاع)، ولكنه يزيد أيضًا من استخدام الذاكرة ووقت البحث.</p></li>
<li><p><strong>إضافة اختصارات استراتيجية:</strong> يقدم Vamana حواف بعيدة المدى، تربط بين نقاط البيانات البعيدة عن بعضها في الفضاء المتجه. تسمح هذه الاختصارات لعمليات البحث بالانتقال بسرعة عبر الرسم البياني، متجاوزة العقد الوسيطة ومُسرعة التنقل بشكل كبير.</p>
<p>يحدد المعامل « <code translate="no">search_list_size</code> » نطاق عملية تحسين الرسم البياني. يؤدي ارتفاع قيمة « <code translate="no">search_list_size</code> » إلى توسيع نطاق البحث عن الجيران أثناء الإنشاء ويمكن أن يحسّن الدقة النهائية، ولكنه يزيد من وقت إنشاء الفهرس.</p></li>
</ul></li>
</ol>
<p>لمعرفة المزيد عن ضبط المعلمات، راجع <a href="/docs/ar/diskann.md#DISKANN-params">معلمات DISKANN</a>.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>يستخدم DISKANN <strong>PQ</strong> لضغط المتجهات عالية الأبعاد إلى تمثيلات أصغر (<strong>رموز PQ</strong>)، والتي يتم تخزينها في الذاكرة لإجراء حسابات سريعة للمسافات التقريبية.</p>
<p>تدير المعلمة « <code translate="no">pq_code_budget_gb_ratio</code> » حجم الذاكرة المخصص لتخزين رموز PQ هذه. وهي تمثل النسبة بين الحجم الإجمالي للمتجهات (بالجيجابايت) والمساحة المخصصة لتخزين رموز PQ. يمكنك حساب الميزانية الفعلية لرموز PQ (بالجيجابايت) باستخدام هذه الصيغة:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>حيث:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> هو الحجم الإجمالي للمتجهات (بالجيجابايت).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> هي نسبة يحددها المستخدم، وتمثل الجزء من الحجم الإجمالي للبيانات المخصص لرموز PQ. تتيح هذه المعلمة تحقيق توازن بين دقة البحث وموارد الذاكرة. لمزيد من المعلومات حول ضبط المعلمات، راجع <a href="/docs/ar/diskann.md#Configure-DISKANN">إعدادات DISKANN</a>.</p></li>
</ul>
<p>للحصول على التفاصيل الفنية حول طريقة PQ الأساسية، راجع <a href="/docs/ar/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h3 id="Search-process" class="common-anchor-header">عملية البحث<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>بمجرد إنشاء الفهرس (رسم Vamana البياني على القرص ورموز PQ في الذاكرة)، يقوم DISKANN بإجراء عمليات البحث باستخدام الشبكات العصبية الاصطناعية (ANN) على النحو التالي:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>الاستعلام ونقطة الدخول:</strong> يتم توفير متجه استعلام لتحديد أقرب جيرانه. يبدأ DISKANN من نقطة دخول محددة في مخطط Vamana، وغالبًا ما تكون عقدة قريبة من المركز الكلي لمجموعة البيانات. يمثل المركز الكلي متوسط جميع المتجهات، مما يساعد على تقليل مسافة العبور عبر المخطط للعثور على الجيران المطلوبين.</p></li>
<li><p><strong>استكشاف الجوار:</strong> تجمع الخوارزمية الجيران المرشحين المحتملين (الدوائر باللون الأحمر في الشكل) من حواف العقدة الحالية، مستفيدةً من رموز PQ الموجودة في الذاكرة لتقدير المسافات بين هؤلاء المرشحين ومتجه الاستعلام. هؤلاء الجيران المرشحون المحتملون هم العقد المرتبطة مباشرةً بنقطة الدخول المحددة عبر حواف في مخطط فامانا.</p></li>
<li><p><strong>اختيار العقد لحساب المسافة بدقة:</strong> من النتائج التقريبية، يتم اختيار مجموعة فرعية من الجيران الأكثر واعدة (الدوائر الخضراء في الشكل) لإجراء تقييمات دقيقة للمسافة باستخدام متجهاتهم الأصلية غير المضغوطة. يتطلب هذا قراءة البيانات من القرص، وهو ما قد يستغرق وقتًا طويلاً. تستخدم DISKANN معلمتين للتحكم في هذا التوازن الدقيق بين الدقة والسرعة:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: نسبة تتحكم في نطاق البحث، وتحدد عدد الجيران المرشحين الذين يتم اختيارهم بالتوازي لاستكشاف جيرانهم. تؤدي زيادة قيمة « <code translate="no">beam_width_ratio</code> » إلى استكشاف أوسع نطاقًا، مما قد يؤدي إلى دقة أعلى ولكنه يزيد أيضًا من التكلفة الحسابية وعمليات الإدخال/الإخراج للقرص. يتم تحديد عرض الحزمة، أو عدد العقد المختارة، باستخدام الصيغة: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: نسبة الذاكرة المخصصة لتخزين بيانات القرص التي يتم الوصول إليها بشكل متكرر في ذاكرة التخزين المؤقت. يساعد هذا التخزين المؤقت على تقليل عمليات الإدخال/الإخراج للقرص إلى الحد الأدنى، مما يجعل عمليات البحث المتكررة أسرع لأن البيانات موجودة بالفعل في الذاكرة.</p></li>
</ul>
<p>لمعرفة المزيد عن ضبط المعلمات، راجع <a href="/docs/ar/diskann.md#Configure-DISKANN">إعدادات DISKANN</a>.</p></li>
<li><p><strong>الاستكشاف التكراري:</strong> يقوم البحث بتحسين مجموعة المرشحين بشكل تكراري، حيث يُجري تقييمات تقريبية متكررة (باستخدام PQ) تليها فحوصات دقيقة (باستخدام المتجهات الأصلية من القرص) حتى يتم العثور على عدد كافٍ من الجيران.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">تمكين DISKANN في Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>بشكل افتراضي، يتم تعطيل <strong>DISKANN</strong> في Milvus لإعطاء الأولوية لسرعة الفهارس الموجودة في الذاكرة لمجموعات البيانات التي تتسع بسهولة في ذاكرة الوصول العشوائي (RAM). ومع ذلك، إذا كنت تعمل مع مجموعات بيانات ضخمة أو ترغب في الاستفادة من قابلية التوسع <strong>في DISKANN</strong> وتحسين SSD، فيمكنك تمكينه بسهولة.</p>
<p>فيما يلي كيفية تمكين DISKANN في Milvus:</p>
<ol>
<li><p><strong>تحديث ملف تكوين Milvus</strong></p>
<ol>
<li><p>حدد موقع ملف تكوين Milvus الخاص بك<strong>.</strong> (راجع وثائق Milvus الخاصة بالتكوين للحصول على تفاصيل حول كيفية العثور على هذا الملف.)</p></li>
<li><p>ابحث عن المعلمة <code translate="no">queryNode.enableDisk</code> وقم بتعيين قيمتها إلى <code translate="no">true</code>:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>تحسين التخزين لـ DISKANN</strong></p></li>
</ol>
<p>لضمان أفضل أداء مع DISKANN، يُنصح بتخزين بيانات Milvus على محرك أقراص SSD NVMe سريع. إليك كيفية القيام بذلك لكل من عمليات نشر Milvus المستقلة وعمليات نشر الكتلة:</p>
<ul>
<li><p><strong>Milvus المستقل</strong></p>
<ul>
<li><p>قم بتركيب دليل بيانات Milvus على محرك أقراص SSD NVMe داخل حاوية Milvus. يمكنك القيام بذلك في ملف <code translate="no">docker-compose.yml</code> أو باستخدام أدوات إدارة الحاويات الأخرى.</p></li>
<li><p>على سبيل المثال، إذا تم تثبيت محرك الأقراص الصلبة SSD NVMe الخاص بك في <code translate="no">/mnt/nvme</code> ، فستقوم بتحديث قسم <code translate="no">volumes</code>في ملف <code translate="no">docker-compose.yml</code> الخاص بك على النحو التالي:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>مجموعة Milvus</strong></p>
<ul>
<li><p>قم بتركيب دليل بيانات Milvus على محرك أقراص SSD NVMe في كل من حاويات QueryNode و IndexNode. يمكنك تحقيق ذلك من خلال إعدادات تنسيق الحاويات.</p></li>
<li><p>من خلال تثبيت البيانات على محرك أقراص SSD من نوع NVMe في كلا النوعين من العقد، فإنك تضمن سرعات قراءة وكتابة عالية لكل من عمليات البحث والفهرسة.</p></li>
</ul></li>
</ul>
<p>بمجرد إجراء هذه التغييرات، أعد تشغيل مثيل Milvus الخاص بك حتى تصبح الإعدادات سارية المفعول. الآن، سيستفيد Milvus من إمكانيات DISKANN للتعامل مع مجموعات البيانات الكبيرة، مما يوفر بحثًا متجهًا فعالًا وقابلًا للتوسع.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">تكوين DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>لا يمكن تكوين المعلمات المتعلقة بـ DISKANN إلا عبر ملف تكوين Milvus الخاص بك (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>للحصول على تفاصيل حول أوصاف المعلمات، راجع <a href="/docs/ar/diskann.md#DISKANN-params">معلمات DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">معلمات DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>يتيح لك ضبط معلمات DISKANN بشكل دقيق تخصيص سلوكه وفقًا لمجموعة البيانات الخاصة بك وحجم عمل البحث، مما يحقق التوازن المناسب بين السرعة والدقة واستخدام الذاكرة.</p>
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
    </button></h3><p>تؤثر هذه المعلمات على كيفية إنشاء فهرس DISKANN. وقد يؤثر تعديلها على حجم الفهرس ووقت إنشائه وجودة البحث.</p>
<div class="alert note">
<p>لا يمكن تكوين جميع معلمات بناء الفهرس الواردة في القائمة أدناه إلا من خلال ملف تكوين Milvus الخاص بك (<code translate="no">milvus.yaml</code>)</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيم</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>يتحكم في الحد الأقصى لعدد الوصلات (الحواف) التي يمكن أن تحتوي عليها كل نقطة بيانات في مخطط فامانا.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح
 <strong>النطاق</strong>: [1، 512]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">56</code></p></td>
     <td><p>تؤدي القيم الأعلى إلى إنشاء مخططات أكثر كثافة، مما قد يزيد من معدل الاسترجاع (العثور على نتائج أكثر صلة)، ولكنه يزيد أيضًا من استخدام الذاكرة ووقت الإنشاء. 
 في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [10، 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>أثناء إنشاء الفهرس، تحدد هذه المعلمة حجم مجموعة المرشحين المستخدمة عند البحث عن أقرب الجيران لكل عقدة. لكل عقدة تُضاف إلى الرسم البياني، تحتفظ الخوارزمية بقائمة بأفضل المرشحين <code translate="no">search_list_size</code> الذين تم العثور عليهم حتى الآن. يتوقف البحث عن الجيران عندما يصبح من غير الممكن تحسين هذه القائمة. من مجموعة المرشحين النهائية هذه، يتم اختيار العقد الـ <code translate="no">max_degree</code> الأفضل لتشكيل الحواف النهائية.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح
 <strong>النطاق</strong>: [1, <em>int_max</em>]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">100</code></p></td>
     <td><p>كلما زاد <code translate="no">search_list_size</code> ، زادت احتمالية العثور على أقرب الجيران الحقيقيين لكل عقدة، مما قد يؤدي إلى رسم بياني عالي الجودة وأداء بحث أفضل (استرجاع). ومع ذلك، يأتي ذلك على حساب وقت أطول بكثير لبناء الفهرس. يجب دائمًا تعيينه على قيمة أكبر من أو تساوي <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>يتحكم في مقدار الذاكرة المخصصة لتخزين الأجزاء التي يتم الوصول إليها بشكل متكرر من الرسم البياني مؤقتًا أثناء إنشاء الفهرس.</p></td>
     <td><p><strong>النوع</strong>: عدد عائم
 <strong>النطاق</strong>: [0.0, 0.3)</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">0.10</code></p></td>
     <td><p>تؤدي القيمة الأعلى إلى تخصيص ذاكرة أكبر للتخزين المؤقت، مما يقلل بشكل كبير من عمليات الإدخال/الإخراج على القرص ولكنه يستهلك المزيد من ذاكرة النظام. أما القيمة الأقل فتستخدم ذاكرة أقل للتخزين المؤقت، مما قد يزيد من الحاجة إلى الوصول إلى القرص.
في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [0.0, 0.3).</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>يتحكم في حجم رموز PQ (التمثيلات المضغوطة لنقاط البيانات) مقارنةً بحجم البيانات غير المضغوطة.</p></td>
     <td><p><strong>النوع</strong>: عدد عائم
 <strong>النطاق</strong>: (0.0، 0.25]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">0.125</code></p></td>
     <td><p>تؤدي النسبة الأعلى إلى نتائج بحث أكثر دقة من خلال تخصيص نسبة أكبر من الذاكرة لرموز PQ، مما يؤدي فعليًّا إلى تخزين المزيد من المعلومات حول المتجهات الأصلية. ومع ذلك، يتطلب هذا المزيد من الذاكرة، مما يحد من القدرة على معالجة مجموعات البيانات الكبيرة.
 تقلل النسبة الأقل من استخدام الذاكرة، ولكنها قد تؤدي إلى التضحية بالدقة، حيث تحتفظ رموز PQ الأصغر بمعلومات أقل. يناسب هذا النهج السيناريوهات التي تشكل فيها قيود الذاكرة مصدر قلق، مما قد يتيح فهرسة مجموعات البيانات الأكبر حجمًا.</p>
<p>في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: (0.0625، 0.25]</p></td>
   </tr>
</table>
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
    </button></h3><p>تؤثر هذه المعلمات على كيفية قيام DISKANN بإجراء عمليات البحث. وقد يؤثر تعديلها على سرعة البحث وزمن الاستجابة واستخدام الموارد.</p>
<div class="alert note">
<p>لا يمكن تكوين المعلمات " <code translate="no">BeamWidthRatio</code> " الواردة في القائمة أدناه إلا من خلال ملف تكوين Milvus الخاص بك (<code translate="no">milvus.yaml</code>)</p>
<p>لا يمكن تكوين المعلمات <code translate="no">search_list</code> الواردة في القائمة أدناه إلا في معلمات البحث في SDK.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيم</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>يتحكم في درجة التوازي أثناء البحث عن طريق تحديد الحد الأقصى لعدد طلبات الإدخال/الإخراج المتوازية للقرص بالنسبة لعدد نوى وحدة المعالجة المركزية المتاحة.</p></td>
     <td><p><strong>النوع</strong>: عدد عائم
 <strong>النطاق</strong>: [1، max(128 / عدد وحدات المعالجة المركزية، 16)]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">4.0</code></p></td>
     <td><p>تؤدي القيم الأعلى إلى زيادة التوازي، مما قد يسرع عملية البحث على الأنظمة المزودة بوحدات معالجة مركزية (CPU) ومحركات أقراص SSD قوية. ومع ذلك، قد يؤدي ضبطها على قيمة عالية جدًا إلى تنافس مفرط على الموارد.
في معظم الحالات، نوصي بضبط قيمة ضمن هذا النطاق: [1.0، 4.0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>أثناء عملية البحث، تحدد هذه المعلمة حجم مجموعة المرشحين التي تحتفظ بها الخوارزمية أثناء تجولها في الرسم البياني. تزيد القيمة الأكبر من فرص العثور على أقرب الجيران الحقيقيين (استرجاع أعلى)، ولكنها تزيد أيضًا من زمن استجابة البحث.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح
 <strong>النطاق</strong>: [1, <em>int_max</em>]</p>
<p><strong>القيمة الافتراضية</strong>: <code translate="no">100</code></p></td>
     <td><p>لتحقيق توازن جيد بين الأداء والدقة، يُوصى بتعيين هذه القيمة بحيث تكون مساوية لعدد النتائج التي تريد استردادها (top_k) أو أكبر منها بقليل.</p></td>
   </tr>
</table>
