---
id: scann.md
title: SCANN
summary: >-
  مدعومًا بمكتبة ScaNN من Google، صُمم فهرس SCANN في Milvus لمواجهة تحديات توسيع
  نطاق البحث عن التشابه المتجهي، محققًا توازنًا بين السرعة والدقة، حتى في
  مجموعات البيانات الضخمة التي عادةً ما تشكل تحديات لمعظم خوارزميات البحث.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>مدعومًا بمكتبة <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> من Google، تم تصميم فهرس " <code translate="no">SCANN</code> " في Milvus لمواجهة تحديات توسيع نطاق البحث عن تشابه المتجهات، وتحقيق التوازن بين السرعة والدقة، حتى في مجموعات البيانات الكبيرة التي كانت تشكل في الماضي تحديات لمعظم خوارزميات البحث.</p>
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
    </button></h2><p>تم تصميم ScaNN لحل أحد أكبر التحديات في البحث المتجهي: العثور بكفاءة على المتجهات الأكثر صلة في الفضاءات عالية الأبعاد، حتى مع تزايد حجم مجموعات البيانات وتعقيدها. تقسم بنيته عملية البحث المتجهي إلى مراحل متميزة:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>المسح</span>
  
 </span></p>
<ol>
<li><p><strong>التقسيم</strong>: يقسم مجموعة البيانات إلى مجموعات. تضيق هذه الطريقة نطاق البحث بالتركيز فقط على مجموعات فرعية ذات صلة من البيانات بدلاً من مسح مجموعة البيانات بأكملها، مما يوفر الوقت وموارد المعالجة. غالبًا ما يستخدم ScaNN خوارزميات التجميع، مثل <a href="https://zilliz.com/blog/k-means-clustering">k-means،</a> لتحديد المجموعات، مما يتيح له إجراء عمليات البحث عن التشابه بكفاءة أكبر.</p></li>
<li><p><strong>التكمية</strong>: يطبق ScaNN عملية تكمية تُعرف باسم <a href="https://arxiv.org/abs/1908.10396">«تكمية المتجهات غير المتناحية»</a> بعد التقسيم. تركز التكمية التقليدية على تقليل المسافة الإجمالية بين المتجهات الأصلية والمتجهات المضغوطة إلى أدنى حد، وهو ما لا يُعد مثاليًّا لمهام مثل <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">«البحث عن الحد الأقصى للمنتج الداخلي» (MIPS)</a>، حيث يتم تحديد التشابه من خلال المنتج الداخلي للمتجهات بدلاً من المسافة المباشرة. أما التكمية غير المتناحية، فتعطي الأولوية للحفاظ على المكونات المتوازية بين المتجهات، أو الأجزاء الأكثر أهمية لحساب الحاصل الداخلي بدقة. يتيح هذا النهج لـ ScaNN الحفاظ على دقة عالية في MIPS من خلال محاذاة المتجهات المضغوطة بعناية مع الاستعلام، مما يتيح عمليات بحث عن التشابه أسرع وأكثر دقة.</p></li>
<li><p><strong>إعادة الترتيب</strong>: تعد مرحلة إعادة الترتيب هي الخطوة الأخيرة، حيث يقوم ScaNN بضبط نتائج البحث الناتجة عن مرحلتي التقسيم والتكمية. وتطبق عملية إعادة الترتيب هذه حسابات دقيقة للمنتج الداخلي على المتجهات المرشحة الأعلى، مما يضمن دقة عالية للنتائج النهائية. تعد إعادة الترتيب أمرًا بالغ الأهمية في محركات التوصيات عالية السرعة أو تطبيقات البحث عن الصور، حيث يعمل التصفية والتجميع الأوليان كطبقة تقريبية، وتضمن المرحلة النهائية عرض النتائج الأكثر صلة فقط للمستخدم.</p></li>
</ol>
<p>يتم التحكم في أداء « <code translate="no">SCANN</code> » من خلال معلمتين رئيسيتين تتيحان لك ضبط التوازن بين السرعة والدقة:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: يتحكم في ما إذا كانت بيانات المتجهات الأصلية تُخزَّن جنبًا إلى جنب مع التمثيلات المُكمَّنة. يؤدي تمكين هذه المعلمة إلى تحسين الدقة أثناء إعادة الترتيب، ولكنه يزيد من متطلبات التخزين.</p></li>
<li><p><code translate="no">reorder_k</code>: تحدد عدد المرشحين الذين يتم تنقيحهم خلال مرحلة إعادة الترتيب النهائية. تؤدي القيم الأعلى إلى تحسين الدقة، لكنها تزيد من زمن استجابة البحث.</p></li>
</ul>
<p>للحصول على إرشادات مفصلة حول تحسين هذه المعلمات لحالة الاستخدام الخاصة بك، راجع <a href="/docs/ar/scann.md#Index-params">معلمات الفهرس</a>.</p>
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
    </button></h2><p>لبناء فهرس « <code translate="no">SCANN</code> » على حقل متجه في Milvus، استخدم طريقة « <code translate="no">add_index()</code> »، مع تحديد « <code translate="no">index_type</code> » و« <code translate="no">metric_type</code> » والمعلمات الإضافية للفهرس.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>في هذا التكوين:</p>
<ul>
<li><p><code translate="no">index_type</code>: نوع الفهرس المراد إنشاؤه. في هذا المثال، اضبط القيمة على <code translate="no">SCANN</code>.</p></li>
<li><p><code translate="no">metric_type</code>: الطريقة المستخدمة لحساب المسافة بين المتجهات. تشمل القيم المدعومة <code translate="no">COSINE</code> و <code translate="no">L2</code> و <code translate="no">IP</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/metric.md">أنواع المقاييس</a>.</p></li>
<li><p><code translate="no">params</code>: خيارات تكوين إضافية لإنشاء الفهرس.</p>
<ul>
<li><code translate="no">with_raw_data</code>: تحديد ما إذا كان سيتم تخزين بيانات المتجه الأصلية جنبًا إلى جنب مع التمثيل المُكمَّل.</li>
</ul>
<p>لمعرفة المزيد عن معلمات الإنشاء المتاحة لمؤشر <code translate="no">SCANN</code> ، راجع <a href="/docs/ar/scann.md#Index-building-params">معلمات إنشاء المؤشر</a>.</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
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
<li><code translate="no">reorder_k</code>: عدد المرشحين المراد تضييق نطاقهم خلال مرحلة إعادة الترتيب.</li>
<li><code translate="no">nprobe</code>: عدد المجموعات المطلوب البحث عنها.</li>
</ul>
<p>لمعرفة المزيد عن معلمات البحث المتاحة لمؤشر " <code translate="no">SCANN</code> "، راجع <a href="/docs/ar/scann.md#Index-specific-search-params">معلمات البحث الخاصة بالمؤشر</a>.</p></li>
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
    </button></h2><p>يقدم هذا القسم نظرة عامة على المعلمات المستخدمة لإنشاء فهرس وإجراء عمليات البحث فيه.</p>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">params</code> عند <a href="/docs/ar/scann.md#Build-index">إنشاء فهرس</a>.</p>
<table>
   <tr>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>عدد وحدات المجموعة</p></td>
     <td><p>[1، 65536]</p></td>
     <td><p>كلما زاد <em>nlist،</em> زادت كفاءة عملية التقليم وعادةً ما تسرع عملية البحث التقريبي، ولكن قد تصبح الأقسام صغيرة جدًا، مما قد يقلل من معدل الاسترجاع؛ أما كلما انخفض <em>nlist،</em> تم مسح مجموعات أكبر، مما يحسن معدل الاسترجاع ولكنه يبطئ عملية البحث.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>ما إذا كان سيتم استخدام SuperKMeans، وهو تطبيق مُحسّن لخوارزمية k-means، لتدريب المُقيِّس التقريبي القائم على IVF الذي ينشئ أقسام <code translate="no">nlist</code> أثناء إنشاء الفهرس.</p></td>
     <td><p><strong>النوع</strong>: منطقي</p><p><strong>النطاق</strong>: <code translate="no">true</code> ، <code translate="no">false</code></p><p><strong>القيمة الافتراضية</strong>: <code translate="no">true</code></p></td>
     <td><p>في معظم الحالات، احتفظ بالقيمة الافتراضية <code translate="no">true</code>. عندما يكون بُعد المتجه أقل من 32، يعود بناء الفهرس تلقائيًا إلى التجميع القياسي k-means بغض النظر عن هذا الإعداد.</p><p>اضبطه على <code translate="no">false</code> فقط إذا كنت بحاجة إلى إعادة إنتاج سلوك التدريب في الإصدارات السابقة من Milvus أو إذا لاحظت مشكلات في التدريب مع الإعداد الافتراضي.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>تحديد ما إذا كان سيتم تخزين بيانات المتجهات الأصلية جنبًا إلى جنب مع التمثيل المُكمَّن. عند تمكين هذه الخيار، يتيح ذلك إجراء حسابات تشابه أكثر دقة خلال مرحلة إعادة الترتيب باستخدام المتجهات الأصلية بدلاً من التقديرات المُكمَّنة.</p></td>
     <td><p><strong>النوع</strong>: منطقية</p><p><strong>النطاق</strong>: <code translate="no">true</code> ، <code translate="no">false</code></p><p><strong>القيمة الافتراضية</strong>: <code translate="no">true</code></p></td>
     <td><p>اضبطه على <code translate="no">true</code> للحصول على <strong>دقة بحث أعلى</strong> وعندما لا تكون مساحة التخزين مصدر قلق رئيسي. تتيح بيانات المتجهات الأصلية إجراء حسابات تشابه أكثر دقة أثناء إعادة الترتيب.</p><p>اضبطه على <code translate="no">false</code> <strong>لتقليل عبء التخزين</strong> واستخدام الذاكرة، خاصةً بالنسبة لمجموعات البيانات الكبيرة. ومع ذلك، قد يؤدي هذا إلى انخفاض طفيف في دقة البحث حيث ستستخدم مرحلة إعادة الترتيب المتجهات المقيسة.</p><p><strong>موصى به</strong>: استخدم <code translate="no">true</code> للتطبيقات الإنتاجية التي تكون الدقة فيها أمرًا بالغ الأهمية.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>بُعد كل فضاء جزئي في مرحلة التكمية. يساوي عدد المُكمِّيات الفرعية بُعد المتجه مقسومًا على <code translate="no">sub_dim</code>. يجب أن يكون بُعد المتجه (<em>dim</em>) من مضاعفات <code translate="no">sub_dim</code> ؛ وإلا فسيفشل إنشاء الفهرس.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح</p><p><strong>النطاق</strong>: [1, 65536]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">2</code></p></td>
     <td><p>في معظم الحالات، احتفظ بالقيمة الافتراضية لـ <code translate="no">2</code>. كلما زاد <code translate="no">sub_dim</code> ، قل عدد أجهزة التكمية الفرعية، مما يقلل من حجم الفهرس ودقة البحث؛ وكلما انخفض <code translate="no">sub_dim</code> ، تحسنت دقة التكمية على حساب زيادة حجم الفهرس وإبطاء عملية البحث.</p><p>تأكد من أن بُعد المتجه هو مضاعف لـ <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>بشكل افتراضي، يقوم SCANN بتدريب المُكمِّلة الخشنة القائمة على IVF التي تنشئ أقسام <code translate="no">nlist</code> باستخدام <strong>SuperKMeans،</strong> وهو تطبيق مُحسَّن لخوارزمية k-means (يُعيَّن<code translate="no">use_super_kmeans</code> افتراضيًّا على <code translate="no">true</code>). عندما يكون بُعد المتجه أقل من 32، يعود بناء الفهرس تلقائيًّا إلى التجميع القياسي باستخدام خوارزمية k-means. لتعطيل SuperKMeans، قم بتعيين <code translate="no">use_super_kmeans</code> إلى <code translate="no">false</code> في ملف <code translate="no">params</code> الخاص بإنشاء الفهرس.</p>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">search_params.params</code> عند <a href="/docs/ar/scann.md#Search-on-index">البحث في الفهرس</a>.</p>
<table>
   <tr>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>يتحكم في عدد المتجهات المرشحة التي يتم تحسينها خلال مرحلة إعادة الترتيب. تحدد هذه المعلمة عدد المرشحين الأوائل من مراحل التقسيم والتكمية الأولية التي يتم إعادة تقييمها باستخدام حسابات تشابه أكثر دقة. إذا لم يتم تعيينها، فإن <code translate="no">reorder_k</code> يعتمد افتراضيًا على <em>الحد</em> (عدد نتائج TopK المطلوبة).</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح</p><p><strong>النطاق</strong>: [1، <em>int_max</em>]</p><p><strong>القيمة الافتراضية</strong>: <em>limit</em></p></td>
     <td><p>عادةً ما يؤدي زيادة قيمة <code translate="no">reorder_k</code> إلى <strong>دقة بحث أعلى</strong> ، حيث يتم أخذ المزيد من المرشحين في الاعتبار خلال مرحلة التحسين النهائية. ومع ذلك، <strong>يؤدي</strong> هذا أيضًا <strong>إلى زيادة وقت البحث</strong> بسبب الحسابات الإضافية.</p><p>يجب أن تكون قيمته أكبر من أو تساوي <em>limit</em>؛ وإلا فإن البحث سيعرض خطأً.</p><p>فكر في زيادة القيمة الحدية ( <code translate="no">reorder_k</code> ) عندما يكون تحقيق نسبة استرجاع عالية أمرًا بالغ الأهمية ولا تشكل سرعة البحث مصدر قلق كبير. وتعد القيمة التي تتراوح بين 2 و5 أضعاف القيمة المطلوبة لـ " <code translate="no">limit</code> " (عدد نتائج TopK المطلوب إرجاعها) نقطة انطلاق جيدة.</p><p>فكر في تقليل قيمة « <code translate="no">reorder_k</code> » لإعطاء الأولوية لعمليات البحث الأسرع، خاصة في السيناريوهات التي يكون فيها الانخفاض الطفيف في الدقة مقبولًا.</p><p>في معظم الحالات، نوصيك بتعيين قيمة ضمن هذا النطاق: [<em>limit</em>, <em>limit</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>عدد المجموعات التي سيتم البحث فيها عن المرشحين.</p></td>
     <td><p><strong>النوع</strong>: عدد صحيح</p><p><strong>النطاق</strong>: [1، <em>nlist</em>]</p><p><strong>القيمة الافتراضية</strong>: <code translate="no">8</code></p></td>
     <td><p>تسمح القيم الأعلى بالبحث في المزيد من المجموعات، مما يحسّن معدل الاسترجاع من خلال توسيع نطاق البحث، ولكن على حساب زيادة زمن استجابة الاستعلام.</p><p>اضبط <code translate="no">nprobe</code> بشكل متناسب مع <code translate="no">nlist</code> لتحقيق التوازن بين السرعة والدقة.</p><p>في معظم الحالات، نوصي بتعيين قيمة ضمن هذا النطاق: [1، nlist].</p></td>
   </tr>
</table>
