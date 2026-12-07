---
id: knowhere.md
summary: تعرف على «نوهير» في «ميلفوس».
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
    </button></h1><p>يقدم هذا الموضوع Knowhere، محرك تنفيذ المتجهات الأساسي في Milvus.</p>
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
    </button></h2><p>Knowhere هو محرك التنفيذ المتجه الأساسي لـ Milvus، والذي يضم عدة مكتبات للبحث عن التشابه المتجه، بما في ذلك <a href="https://github.com/facebookresearch/faiss">Faiss</a> و <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> و <a href="https://github.com/spotify/annoy">Annoy</a>. كما تم تصميم Knowhere لدعم الحوسبة غير المتجانسة. فهو يتحكم في الأجهزة (CPU أو GPU) التي يتم عليها تنفيذ عمليات إنشاء الفهرس وطلبات البحث. ومن هنا جاء اسم Knowhere - معرفة مكان تنفيذ العمليات. وسيتم دعم المزيد من أنواع الأجهزة، بما في ذلك DPU وTPU، في الإصدارات المستقبلية.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere في بنية Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>يوضح الشكل أدناه موقع Knowhere في بنية Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>الطبقة السفلية هي أجهزة النظام. وفوقها توجد مكتبات الفهرسة التابعة لجهات خارجية. وفي الطبقة العليا، يتفاعل Knowhere مع عقدة الفهرس وعقدة الاستعلام عبر CGO، مما يسمح لحزم Go باستدعاء كود C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">مزايا Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>فيما يلي مزايا Knowhere مقارنةً بـ Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">دعم BitsetView</h4><p>يقدم Milvus آلية مجموعة البتات (bitset) لتحقيق "الحذف المؤقت". لا يزال المتجه المحذوف مؤقتًا موجودًا في قاعدة البيانات، ولكنه لن يتم حسابه أثناء البحث عن تشابه المتجهات أو الاستعلام.</p>
<p>يتوافق كل بت في مجموعة البتات مع متجه مفهرس. إذا تم تمييز متجه بـ «1» في مجموعة البتات، فهذا يعني أن هذا المتجه محذوف بشكل مؤقت ولن يتم تضمينه أثناء البحث عن المتجهات. يتم تطبيق معلمة مجموعة البتات على جميع واجهات برمجة تطبيقات استعلام الفهرس Faiss المكشوفة في Knowhere، بما في ذلك فهارس وحدة المعالجة المركزية (CPU) ووحدة معالجة الرسومات (GPU).</p>
<p>لمزيد من المعلومات حول آلية مجموعة البتات، راجع <a href="/docs/ar/bitset.md">مجموعة البتات</a>.</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">دعم مقاييس تشابه متعددة لفهرسة المتجهات الثنائية</h4><p>يدعم Knowhere <a href="/docs/ar/metric.md#HAMMING-distance">مقاييس Hamming</a> <a href="/docs/ar/metric.md#JACCARD-distance">وJaccard</a> وTanimoto وSuperstructure وSubstructure. يمكن استخدام Jaccard وTanimoto لقياس التشابه بين مجموعتين من العينات، بينما يمكن استخدام Superstructure وSubstructure لقياس التشابه بين الهياكل الكيميائية.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">دعم مجموعة تعليمات AVX512</h4><p>بالإضافة إلى <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a> <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">وSSE4.</a> <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">2 وAVX2</a>، وهي مجموعات التعليمات التي يدعمها Faiss بالفعل، يدعم Knowhere أيضًا <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512،</a> والتي يمكنها <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">تحسين أداء إنشاء الفهرس والاستعلام بنسبة 20% إلى 30%</a> مقارنةً بـ AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">الاختيار التلقائي لتعليمات SIMD</h4><p>يدعم Knowhere الاستدعاء التلقائي لتعليمات SIMD المناسبة (مثل SIMD SSE وAVX و AVX2، و AVX512) على أي معالج CPU (سواء على المنصات المحلية أو السحابية)، بحيث لا يحتاج المستخدمون إلى تحديد علامة SIMD يدويًا (مثل “-msse4”) أثناء التحويل البرمجي.</p>
<p>تم بناء Knowhere من خلال إعادة هيكلة قاعدة كود Faiss. تم فصل الوظائف الشائعة (مثل حساب التشابه) التي تعتمد على تسريع SIMD. ثم يتم تنفيذ أربعة إصدارات لكل دالة (أي SSE، AVX، AVX2، AVX512) ووضع كل منها في ملف مصدر منفصل. بعد ذلك، يتم ترجمة ملفات المصدر بشكل فردي باستخدام علامة SIMD المقابلة. وبالتالي، في وقت التشغيل، يمكن لـ Knowhere اختيار تعليمات SIMD الأنسب تلقائيًا استنادًا إلى علامات وحدة المعالجة المركزية (CPU) الحالية، ثم ربط مؤشرات الوظائف الصحيحة باستخدام تقنية hooking.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">تحسينات أخرى في الأداء</h4><p>اقرأ <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">«Milvus: نظام إدارة البيانات المتجهة المصمم خصيصًا»</a> لمعرفة المزيد عن تحسين أداء Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">هيكل كود Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>تتضمن العمليات الحسابية في Milvus بشكل أساسي عمليات متجهة وعلمية. يتعامل Knowhere فقط مع العمليات المتعلقة بفهرسة المتجهات.</p>
<p>الفهرس هو بنية بيانات مستقلة عن البيانات المتجهة الأصلية. بشكل عام، تتطلب الفهرسة أربع خطوات: إنشاء فهرس، وتدريب البيانات، وإدراج البيانات، وبناء فهرس. في بعض تطبيقات الذكاء الاصطناعي، يتم فصل تدريب مجموعة البيانات عن البحث المتجه. يتم تدريب البيانات من مجموعات البيانات أولاً ثم إدراجها في قاعدة بيانات متجهة مثل Milvus للبحث عن التشابه. على سبيل المثال، تميز مجموعات البيانات المفتوحة sift1M و sift1B بين البيانات المخصصة للتدريب والبيانات المخصصة للاختبار.</p>
<p>ومع ذلك، في Knowhere، تكون البيانات المخصصة للتدريب والبيانات المخصصة للبحث هي نفسها. يقوم Knowhere بتدريب جميع البيانات في <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">مقطع</a> ما، ثم يُدرج جميع البيانات المدربة ويبني فهرسًا لها.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: الفئة الأساسية</h4><p><code translate="no">DataObj</code> هي الفئة الأساسية لجميع هياكل البيانات في Knowhere. <code translate="no">Size()</code> هي الطريقة الافتراضية الوحيدة في <code translate="no">DataObj</code>. ترث فئة Index من <code translate="no">DataObj</code> بحقل يُسمى "size_". تحتوي فئة Index أيضًا على طريقتين افتراضيتين - <code translate="no">Serialize()</code> و <code translate="no">Load()</code>. فئة <code translate="no">VecIndex</code> المشتقة من <code translate="no">Index</code> هي الفئة الأساسية الافتراضية لجميع فهارس المتجهات. توفر <code translate="no">VecIndex</code> طرقًا تشمل <code translate="no">Train()</code> و <code translate="no">Query()</code> و <code translate="no">GetStatistics()</code> و <code translate="no">ClearStatistics()</code>.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>الفئة الأساسية</span>
  
 </span></p>
<p>ترد بعض أنواع الفهارس الأخرى على الجانب الأيمن من الشكل أعلاه.</p>
<ul>
<li><p>يحتوي فهرس Faiss على فئتين أساسيتين: <code translate="no">FaissBaseIndex</code> لجميع الفهارس على متجهات العدد العائم، و <code translate="no">FaissBaseBinaryIndex</code> لجميع الفهارس على المتجهات الثنائية.</p></li>
<li><p><code translate="no">GPUIndex</code> هي الفئة الأساسية لجميع فهارس Faiss GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> هي الفئة الأساسية لجميع الفهارس المطورة ذاتيًا. وبالنظر إلى أنه يتم تخزين معرّفات المتجهات فقط في ملف الفهرس، يمكن تقليل حجم الملف للمتجهات ذات الأبعاد الـ 128 بمقدار مرتبتين من حيث الحجم.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: البحث بالقوة الغاشمة</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>من الناحية الفنية، لا يُعد <code translate="no">IDMAP</code> فهرسًا، بل يُستخدم للبحث بالقوة الغاشمة. عند إدراج المتجهات في قاعدة البيانات، لا يلزم تدريب البيانات ولا إنشاء الفهرس. ستُجرى عمليات البحث مباشرةً على بيانات المتجهات المُدرجة.</p>
<p>ومع ذلك، من أجل اتساق الكود، يرث <code translate="no">IDMAP</code> أيضًا من فئة <code translate="no">VecIndex</code> مع جميع واجهاتها الافتراضية. استخدام <code translate="no">IDMAP</code> هو نفسه مثل الفهارس الأخرى.</p>
<h4 id="IVF-indices" class="common-anchor-header">فهارس IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>تعد فهارس IVF (الملف المقلوب) الأكثر استخدامًا. تُشتق فئة <code translate="no">IVF</code> من <code translate="no">VecIndex</code> و <code translate="no">FaissBaseIndex</code> ، وتمتد أيضًا إلى <code translate="no">IVFSQ</code> و <code translate="no">IVFPQ</code>. تُشتق <code translate="no">GPUIVF</code> من <code translate="no">GPUIndex</code> و <code translate="no">IVF</code>. ثم تمتد <code translate="no">GPUIVF</code> أيضًا إلى <code translate="no">GPUIVFSQ</code> و <code translate="no">GPUIVFPQ</code>.</p>
<p><code translate="no">IVFSQHybrid</code> هو فهرس هجين تم تطويره داخليًا. يتم تنفيذ عملية التكمية الخشنة على وحدة معالجة الرسومات (GPU) بينما يتم البحث في المجموعة على وحدة المعالجة المركزية (CPU). يمكن لهذا النوع من الفهارس تقليل حدوث نسخ الذاكرة بين وحدة المعالجة المركزية ووحدة معالجة الرسومات من خلال الاستفادة من قوة الحوسبة لوحدة معالجة الرسومات. يتمتع <code translate="no">IVFSQHybrid</code> بنفس معدل الاسترجاع مثل <code translate="no">GPUIVFSQ</code> ولكنه يأتي بأداء أفضل.</p>
<p>تعتبر بنية الفئة الأساسية للفهارس الثنائية أبسط نسبيًا. يُشتق كل من <code translate="no">BinaryIDMAP</code> و <code translate="no">BinaryIVF</code> من <code translate="no">FaissBaseBinaryIndex</code> و <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">المؤشرات الخارجية</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>فهارس الجهات الخارجية</span>
  
 </span></p>
<p>حاليًا، لا يُدعم سوى نوعين من الفهارس الخارجية بخلاف Faiss: الفهرس القائم على الشجرة <code translate="no">Annoy</code> ، والفهرس القائم على الرسم البياني <code translate="no">HNSW</code>. هذان الفهارسان الشائعان والمستخدمان بكثرة مستمدان كلاهما من <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">إضافة فهارس إلى Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>إذا كنت ترغب في إضافة فهارس جديدة إلى Knowhere، فيمكنك أولاً الرجوع إلى الفهارس الموجودة:</p>
<ul>
<li><p>لإضافة فهارس قائمة على التكمية، راجع <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>لإضافة فهارس قائمة على الرسوم البيانية، راجع <code translate="no">HNSW</code>.</p></li>
<li><p>لإضافة فهارس قائمة على الشجرة، راجع <code translate="no">Annoy</code>.</p></li>
</ul>
<p>بعد الرجوع إلى الفهرس الموجود، يمكنك اتباع الخطوات التالية لإضافة فهرس جديد إلى Knowhere.</p>
<ol>
<li><p>أضف اسم الفهرس الجديد في <code translate="no">IndexEnum</code>. نوع البيانات هو سلسلة.</p></li>
<li><p>أضف فحص التحقق من صحة البيانات على الفهرس الجديد في الملف <code translate="no">ConfAdapter.cpp</code>. يهدف فحص التحقق من الصحة بشكل أساسي إلى التحقق من صحة المعلمات الخاصة بتدريب البيانات والاستعلام.</p></li>
<li><p>قم بإنشاء ملف جديد للفهرس الجديد. يجب أن تتضمن الفئة الأساسية للفهرس الجديد <code translate="no">VecIndex</code> ، والواجهة الافتراضية الضرورية لـ <code translate="no">VecIndex</code>.</p></li>
<li><p>أضف منطق إنشاء الفهرس للفهرس الجديد في <code translate="no">VecIndexFactory::CreateVecIndex()</code>.</p></li>
<li><p>أضف اختبار الوحدة ضمن دليل <code translate="no">unittest</code>.</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">الخطوة التالية<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>بعد التعرف على كيفية عمل Knowhere في Milvus، قد ترغب أيضًا في:</p>
<ul>
<li><p>التعرف على <a href="/docs/ar/index.md">الأنواع المختلفة من الفهارس التي يدعمها Milvus</a>.</p></li>
<li><p>التعرف على <a href="/docs/ar/bitset.md">آلية bitset</a>.</p></li>
<li><p>فهم <a href="/docs/ar/data_processing.md">كيفية معالجة البيانات</a> في Milvus.</p></li>
</ul>
