---
id: index.md
related_key: index
summary: آلية الفهرسة في Milvus.
title: الفهرس في الذاكرة
---
<h1 id="In-memory-Index" class="common-anchor-header">الفهرس في الذاكرة<button data-href="#In-memory-Index" class="anchor-icon" translate="no">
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
    </button></h1><div class="alert warning">
<p>هذه الصفحة لم تعد مستخدمة. للحصول على أحدث المحتوى، يرجى الرجوع إلى <a href="/docs/ar/index-explained.md">شرح الفهرس</a>.</p>
</div>
<p>يسرد هذا الموضوع الأنواع المختلفة من الفهارس الموجودة في الذاكرة التي يدعمها Milvus، والسيناريوهات التي يناسبها كل منها بشكل أفضل، والمعلمات التي يمكن للمستخدمين تكوينها لتحقيق أداء بحث أفضل. بالنسبة للفهارس الموجودة على القرص، راجع " <strong><a href="/docs/ar/disk_index.md">الفهرس الموجود على القرص</a></strong>".</p>
<p>الفهرسة هي عملية تنظيم البيانات بكفاءة، وتلعب دورًا رئيسيًا في جعل البحث عن التشابه مفيدًا من خلال تسريع عمليات الاستعلام التي تستغرق وقتًا طويلاً على مجموعات البيانات الكبيرة بشكل كبير.</p>
<p>لتحسين أداء الاستعلام، يمكنك <a href="/docs/ar/index-vector-fields.md">تحديد نوع الفهرس</a> لكل حقل متجه.</p>
<div class="alert note">
حاليًا، لا يدعم الحقل المتجه سوى نوع واحد من الفهارس. يقوم Milvus تلقائيًا بحذف الفهرس القديم عند تبديل نوع الفهرس.
</div>
<h2 id="ANNS-vector-indexes" class="common-anchor-header">فهارس المتجهات ANNS<button data-href="#ANNS-vector-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>تستخدم معظم أنواع الفهارس المتجهة التي يدعمها Milvus خوارزميات البحث التقريبي عن أقرب الجيران (ANNS). بالمقارنة مع الاسترجاع الدقيق، الذي يستغرق عادةً وقتًا طويلاً جدًّا، لم تعد الفكرة الأساسية لـ ANNS تقتصر على إرجاع النتيجة الأكثر دقة، بل تقتصر على البحث عن الجيران المستهدفين فقط. تعمل ANNS على تحسين كفاءة الاسترجاع عن طريق التضحية بالدقة ضمن نطاق مقبول.</p>
<p>وفقًا لطرق التنفيذ، يمكن تصنيف الفهرس المتجه ANNS إلى أربعة أنواع: القائم على الشجرة، والقائم على الرسم البياني، والقائم على التجزئة، والقائم على التكمية.</p>
<h2 id="Indexes-supported-in-Milvus" class="common-anchor-header">الفهارس المدعومة في Milvus<button data-href="#Indexes-supported-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>يدعم Milvus أنواعًا متنوعة من الفهارس، والتي تُصنف حسب نوع تضمينات المتجهات التي تتعامل معها: <strong>تضمينات النقطة العائمة</strong> (المعروفة أيضًا باسم متجهات النقطة العائمة أو المتجهات الكثيفة)، <strong>والتضمينات الثنائية</strong> (المعروفة أيضًا باسم المتجهات الثنائية)، <strong>والتضمينات المتفرقة</strong> (المعروفة أيضًا باسم المتجهات المتفرقة).</p>
<div class="filter">
 <a href="#floating">التضمينات ذات النقاط العائمة</a>
 <a href="#binary"> التضمينات الثنائية</a>
 <a href="#sparse"> التضمينات المتفرقة</a>
</div>
<div class="filter-floating">
<h3 id="Indexes-for-floating-point-embeddings" class="common-anchor-header">الفهارس الخاصة بالتضمينات ذات النقاط العائمة<button data-href="#Indexes-for-floating-point-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>بالنسبة للتضمينات ذات العلامات العائمة ذات الأبعاد الـ 128 (المتجهات)، فإن المساحة التخزينية التي تشغلها تساوي 128 * حجم العلامة العائمة = 512 بايت. <a href="/docs/ar/metric.md">ومقاييس المسافة</a> المستخدمة للتضمينات ذات العلامات العائمة هي المسافة الأوقليدية (<code translate="no">L2</code>) والحاصل الداخلي (<code translate="no">IP</code>).</p>
<p>وتشمل هذه الأنواع من الفهارس <code translate="no">FLAT</code> و <code translate="no">IVF_FLAT</code> و <code translate="no">IVF_PQ</code> و <code translate="no">IVF_SQ8</code> و <code translate="no">HNSW</code> و <code translate="no">HNSW_SQ</code> و <code translate="no">HNSW_PQ</code> و <code translate="no">HNSW_PRQ</code> و <code translate="no">SCANN</code> لعمليات البحث في الشبكات العصبية الاصطناعية (ANN) القائمة على وحدة المعالجة المركزية (CPU).</p>
</div>
<div class="filter-binary">
<h3 id="Indexes-for-binary-embeddings" class="common-anchor-header">فهارس التضمينات الثنائية<button data-href="#Indexes-for-binary-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>بالنسبة للتضمينات الثنائية ذات الأبعاد الـ 128، تبلغ المساحة التخزينية التي تشغلها 128 / 8 = 16 بايت. ومقاييس المسافة المستخدمة للتضمينات الثنائية هي <code translate="no">JACCARD</code> و <code translate="no">HAMMING</code>.</p>
<p>يشمل هذا النوع من الفهارس <code translate="no">BIN_FLAT</code> و <code translate="no">BIN_IVF_FLAT</code>.</p>
</div>
<div class="filter-sparse">
<h3 id="Indexes-for-sparse-embeddings" class="common-anchor-header">فهارس التضمينات المتفرقة<button data-href="#Indexes-for-sparse-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>تدعم الفهارس الخاصة بالتضمينات المتفرقة مقاييس <code translate="no">IP</code> و <code translate="no">BM25</code> (للبحث عن النص الكامل) فقط.</p>
<p>نوع الفهرس المدعوم للتضمينات المتفرقة: <code translate="no">SPARSE_INVERTED_INDEX</code>.</p>
<div class="alert note">
<p>اعتبارًا من الإصدار Milvus 2.5.4 فصاعدًا، تم إيقاف استخدام المقياس « <code translate="no">SPARSE_WAND</code> ». وبدلاً من ذلك، يُوصى باستخدام المقياس « <code translate="no">&quot;inverted_index_algo&quot;: &quot;DAAT_WAND&quot;</code> » لتحقيق التكافؤ مع الحفاظ على التوافق. لمزيد من المعلومات، راجع <a href="/docs/ar/sparse_vector.md#Set-Index-Parameters">«المتجه المتفرق</a>».</p>
</div>
</div>
<div class="filter-floating table-wrapper">
<table id="floating">
<thead>
  <tr>
    <th>الفهرس المدعوم</th>
    <th>التصنيف</th>
    <th>السيناريو</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>FLAT</td>
    <td>غير متوفر</td>
    <td>
      <ul>
        <li>مجموعة بيانات صغيرة نسبيًا</li>
        <li>يتطلب معدل استرجاع بنسبة 100%</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_FLAT</td>
    <td>غير متوفر</td>
    <td>
      <ul>
        <li>استعلام عالي السرعة</li>
        <li>يتطلب معدل استرجاع أعلى ما يمكن</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_SQ8</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام فائق السرعة</li>
        <li>موارد ذاكرة محدودة</li>
        <li>يقبل بتنازل طفيف في معدل الاسترجاع</li>
      </ul>
    </td>
  </tr>  
  <tr>
    <td>IVF_PQ</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام عالي السرعة</li>
        <li>موارد ذاكرة محدودة</li>
        <li>يقبل تنازلاً طفيفاً في معدل الاسترجاع</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW</td>
    <td>فهرس قائم على الرسم البياني</td>
    <td>
      <ul>
        <li>استعلام عالي السرعة للغاية</li>
        <li>يتطلب معدل استرجاع مرتفع قدر الإمكان</li>
        <li>موارد ذاكرة كبيرة</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW_SQ</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام فائق السرعة</li>
        <li>موارد ذاكرة محدودة</li>
        <li>يقبل بتنازل طفيف في معدل الاسترجاع</li>
      </ul>
    </td>
  </tr>
    <tr>
    <td>HNSW_PQ</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام متوسط السرعة</li>
        <li>موارد ذاكرة محدودة للغاية</li>
        <li>يقبل تنازلات طفيفة في معدل الاسترجاع</li>
      </ul>
    </td>
  </tr>
    </tr>
    <tr>
    <td>HNSW_PRQ</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام بسرعة متوسطة</li>
        <li>موارد ذاكرة محدودة للغاية</li>
        <li>يقبل تنازلاً طفيفاً في معدل الاسترجاع</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>SCANN</td>
    <td>فهرس قائم على التكمية</td>
    <td>
      <ul>
        <li>استعلام عالي السرعة للغاية</li>
        <li>يتطلب معدل استرجاع مرتفع قدر الإمكان</li>
        <li>موارد ذاكرة كبيرة</li>
      </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-binary table-wrapper">
<table id="binary">
<thead>
  <tr>
    <th>الفهرس المدعوم</th>
    <th>التصنيف</th>
    <th>السيناريو</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>BIN_FLAT</td>
    <td>فهرس قائم على التكمية</td>
    <td><ul>
      <li>يعتمد على مجموعات بيانات صغيرة نسبيًا.</li>
      <li>يتطلب دقة تامة.</li>
      <li>لا يتم تطبيق أي ضغط.</li>
      <li>يضمن نتائج بحث دقيقة.</li>
    </ul></td>
  </tr>
  <tr>
    <td>BIN_IVF_FLAT</td>
    <td>فهرس قائم على التكمية</td>
    <td><ul>
      <li>استعلام عالي السرعة</li>
      <li>يتطلب معدل استرجاع مرتفع قدر الإمكان</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-sparse table-wrapper">
<table id="sparse">
<thead>
  <tr>
    <th>الفهرس المدعوم</th>
    <th>التصنيف</th>
    <th>السيناريو</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>SPARSE_INVERTED_INDEX</td>
    <td>الفهرس المقلوب</td>
    <td><ul>
      <li>يعتمد على مجموعات بيانات صغيرة نسبيًا.</li>
      <li>يتطلب معدل استرجاع بنسبة 100%.</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-floating">
<h3 id="FLAT" class="common-anchor-header">FLAT<button data-href="#FLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>بالنسبة لتطبيقات البحث عن تشابه المتجهات التي تتطلب دقة مثالية وتعتمد على مجموعات بيانات صغيرة نسبيًا (بمقياس الملايين)، يُعد الفهرس FLAT خيارًا جيدًا. لا يقوم FLAT بضغط المتجهات، وهو الفهرس الوحيد الذي يمكنه ضمان نتائج بحث دقيقة. يمكن أيضًا استخدام نتائج FLAT كنقطة مقارنة للنتائج التي تنتجها الفهارس الأخرى التي تقل نسبة استرجاعها عن 100%.</p>
<p>يتميز FLAT بالدقة لأنه يتبع نهجًا شاملاً في البحث، مما يعني أنه بالنسبة لكل استعلام، تتم مقارنة المدخلات المستهدفة بكل مجموعة من المتجهات في مجموعة البيانات. وهذا يجعل FLAT أبطأ فهرس في قائمتنا، وغير مناسب تمامًا للاستعلام عن بيانات متجهات ضخمة. لا توجد معلمات مطلوبة لمؤشر FLAT في Milvus، ولا يتطلب استخدامه إنشاء مؤشر إضافي.</p>
<ul>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[اختياري] مقياس المسافة المختار.</td><td>انظر <a href="/docs/ar/metric.md">المقاييس المدعومة</a>.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>يقوم IVF_FLAT بتقسيم بيانات المتجهات إلى وحدات تجميعية <code translate="no">nlist</code> ، ثم يقارن المسافات بين متجه الإدخال المستهدف ومركز كل مجموعة. اعتمادًا على عدد المجموعات التي تم ضبط النظام على الاستعلام عنها (<code translate="no">nprobe</code>)، يتم إرجاع نتائج البحث عن التشابه بناءً على المقارنات بين المدخلات المستهدفة والمتجهات الموجودة في المجموعة (المجموعات) الأكثر تشابهًا فقط — مما يقلل بشكل كبير من وقت الاستعلام.</p>
<p>من خلال تعديل <code translate="no">nprobe</code> ، يمكن إيجاد التوازن المثالي بين الدقة والسرعة لسيناريو معين. تُظهر نتائج <a href="https://zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">اختبار أداء IVF_FLAT</a> أن وقت الاستعلام يزداد بشكل حاد مع زيادة كل من عدد متجهات الإدخال المستهدفة (<code translate="no">nq</code>) وعدد المجموعات المطلوب البحث فيها (<code translate="no">nprobe</code>).</p>
<p>يُعد IVF_FLAT الفهرس الأساسي لنظام IVF، وتكون البيانات المشفرة المخزنة في كل وحدة متسقة مع البيانات الأصلية.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>عدد وحدات المجموعة</td><td>[1، 65536]</td><td>128</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<ul>
<li><p>البحث العام</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>عدد الوحدات المطلوب الاستعلام عنها</td><td>[1، nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>البحث في النطاق</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>الحد الأقصى لعدد المجموعات التي لا تُرجع أي نتائج بحث.<br/>هذه معلمة للبحث عن النطاق وتُنهي عملية البحث عندما يصل عدد المجموعات الفارغة المتتالية إلى القيمة المحددة.<br/>يمكن أن يؤدي زيادة هذه القيمة إلى تحسين معدل الاسترجاع على حساب زيادة وقت البحث.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>لا يقوم IVF_FLAT بأي ضغط، لذا فإن ملفات الفهرس التي ينتجها تكون تقريبًا بنفس حجم البيانات المتجهة الأصلية الخام غير المفهرسة. على سبيل المثال، إذا كانت مجموعة بيانات SIFT الأصلية التي تبلغ 1B بحجم 476 جيجابايت، فستكون ملفات فهرس IVF_FLAT الخاصة بها أصغر قليلاً (~470 جيجابايت). سيستهلك تحميل جميع ملفات الفهرس في الذاكرة 470 جيجابايت من سعة التخزين.</p>
<p>عندما تكون موارد القرص أو وحدة المعالجة المركزية (CPU) أو ذاكرة وحدة معالجة الرسومات (GPU) محدودة، يُعد IVF_SQ8 خيارًا أفضل من IVF_FLAT. يمكن لهذا النوع من الفهرس تحويل كل قيمة FLOAT (4 بايت) إلى UINT8 (1 بايت) عن طريق إجراء التكمية القياسية (SQ). وهذا يقلل من استهلاك مساحة القرص ووحدة المعالجة المركزية وذاكرة وحدة معالجة الرسومات بنسبة 70–75%. بالنسبة لمجموعة بيانات SIFT التي تبلغ 1B، لا تتطلب ملفات الفهرس IVF_SQ8 سوى 140 جيجابايت من مساحة التخزين.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>عدد وحدات المجموعات</td><td>[1، 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<ul>
<li><p>البحث العام</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>عدد الوحدات المطلوب الاستعلام عنها</td><td>[1، nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>البحث في النطاق</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>الحد الأقصى لعدد المجموعات التي لا تُرجع أي نتائج بحث.<br/>هذه معلمة للبحث عن النطاق وتُنهي عملية البحث عندما يصل عدد المجموعات الفارغة المتتالية إلى القيمة المحددة.<br/>يمكن أن يؤدي زيادة هذه القيمة إلى تحسين معدل الاسترجاع على حساب زيادة وقت البحث.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">PQ</code> (تكمية المنتج) تقوم بتفكيك الفضاء المتجهي الأصلي عالي الأبعاد بشكل موحد إلى منتجات ديكارتية لـ <code translate="no">m</code> من الفضاءات المتجهة منخفضة الأبعاد، ثم تقوم بتكمية الفضاءات المتجهة منخفضة الأبعاد التي تم تفكيكها. بدلاً من حساب المسافات بين المتجه الهدف ومركز جميع الوحدات، تتيح تكمية المنتج حساب المسافات بين المتجه الهدف ومركز التجميع لكل فضاء منخفض الأبعاد، وتقلل بشكل كبير من تعقيد الوقت والمساحة للخوارزمية.</p>
<p>يقوم IVF_PQ بتنفيذ تجميع مؤشرات IVF قبل تكمية حاصل ضرب المتجهات. ويكون ملف المؤشرات الخاص به أصغر حجمًا حتى من ملف IVF_SQ8، ولكنه يتسبب أيضًا في فقدان الدقة أثناء البحث عن المتجهات.</p>
<div class="alert note">
<p>تختلف معلمات بناء الفهرس ومعلمات البحث باختلاف توزيع Milvus. حدد توزيع Milvus الخاص بك أولاً.</p>
</div>
<ul>
<li><p>معلمات بناء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>عدد وحدات المجموعة</td><td>[1، 65536]</td></tr>
<tr><td><code translate="no">m</code></td><td>عدد عوامل تكمية المنتج</td><td><code translate="no">dim mod m == 0</code></td></tr>
<tr><td><code translate="no">nbits</code></td><td>[اختياري] عدد البتات التي يتم تخزين كل متجه منخفض الأبعاد فيها.</td><td>[1، 24] (8 افتراضيًا)</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<ul>
<li><p>البحث العام</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>عدد الوحدات المطلوب الاستعلام عنها</td><td>[1، nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>البحث في النطاق</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>الحد الأقصى لعدد المجموعات التي لا تُرجع أي نتائج بحث.<br/>هذه معلمة للبحث عن النطاق وتُنهي عملية البحث عندما يصل عدد المجموعات الفارغة المتتالية إلى القيمة المحددة.<br/>يمكن أن يؤدي زيادة هذه القيمة إلى تحسين معدل الاسترجاع على حساب زيادة وقت البحث.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h3><p>يشبه ScaNN (Scalable Nearest Neighbors) IVF_PQ من حيث تجميع المتجهات وتكمية المنتج. ويكمن الاختلاف بينهما في تفاصيل تنفيذ تكمية المنتج واستخدام SIMD (تعليمة واحدة / بيانات متعددة) لإجراء الحسابات بكفاءة.</p>
<ul>
<li><p>معلمات بناء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>عدد وحدات التجميع</td><td>[1، 65536]</td></tr>
<tr><td><code translate="no">with_raw_data</code></td><td>ما إذا كان سيتم تضمين البيانات الأولية في الفهرس</td><td><code translate="no">True</code> أو <code translate="no">False</code>. القيمة الافتراضية هي <code translate="no">True</code>.</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>على عكس IVF_PQ، تنطبق القيم الافتراضية على كل من <code translate="no">m</code> و <code translate="no">nbits</code> لتحقيق الأداء الأمثل.</p>
  </div>
</li>
<li><p>معلمات البحث</p>
<ul>
<li><p>البحث العام</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>عدد الوحدات المطلوب الاستعلام عنها</td><td>[1، nlist]</td><td></td></tr>
<tr><td><code translate="no">reorder_k</code></td><td>عدد الوحدات المرشحة للاستعلام</td><td>[<code translate="no">top_k</code>, ∞]</td><td><code translate="no">top_k</code></td></tr>
</tbody>
</table>
</li>
<li><p>البحث في النطاق</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>الحد الأقصى لعدد المجموعات التي لا تُرجع أي نتائج بحث.<br/>هذه معلمة للبحث في النطاق وتُنهي عملية البحث عندما يصل عدد المجموعات الفارغة المتتالية إلى القيمة المحددة.<br/>يمكن أن يؤدي زيادة هذه القيمة إلى تحسين معدل الاسترجاع على حساب زيادة وقت البحث.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="HNSW" class="common-anchor-header">HNSW<button data-href="#HNSW" class="anchor-icon" translate="no">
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
    </button></h3><p>HNSW (Hierarchical Navigable Small World Graph) هي خوارزمية فهرسة قائمة على الرسوم البيانية. وهي تبني بنية تنقل متعددة الطبقات لصورة ما وفقًا لقواعد معينة. في هذه البنية، تكون الطبقات العليا أكثر تباعدًا والمسافات بين العقد أبعد؛ بينما تكون الطبقات السفلية أكثر كثافة والمسافات بين العقد أقرب. يبدأ البحث من الطبقة العليا، ويحدد العقدة الأقرب إلى الهدف في هذه الطبقة، ثم ينتقل إلى الطبقة التالية لبدء عملية بحث أخرى. وبعد عدة تكرارات، يمكنه الاقتراب بسرعة من الموقع المستهدف.</p>
<p>من أجل تحسين الأداء، تحدد HNSW الحد الأقصى لدرجة العقد في كل طبقة من طبقات الرسم البياني بـ <code translate="no">M</code>. بالإضافة إلى ذلك، يمكنك استخدام <code translate="no">efConstruction</code> (عند إنشاء الفهرس) أو <code translate="no">ef</code> (عند البحث عن الأهداف) لتحديد نطاق البحث.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>يحدد M الحد الأقصى لعدد الاتصالات الصادرة في الرسم البياني. كلما زاد M، زادت الدقة/وقت التشغيل عند قيم ثابتة لـ ef و efConstruction.</td><td>[2، 2048]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>يتحكم ef_construction في التوازن بين سرعة البحث في الفهرس وسرعة الإنشاء. قد تؤدي زيادة المعلمة efConstruction إلى تحسين جودة الفهرس، ولكنها تؤدي أيضًا إلى إطالة وقت الفهرسة.</td><td>[1، int_max]</td><td>لا شيء</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>معلمة تتحكم في التوازن بين وقت الاستعلام ودقته. كلما زاد <code translate="no">ef</code> ، زادت دقة البحث ولكن زادت بطئه.</td><td>[<code translate="no">top_k</code> ، int_max]</td><td>لا شيء</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWSQ" class="common-anchor-header">HNSW_SQ<button data-href="#HNSWSQ" class="anchor-icon" translate="no">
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
    </button></h3><p>التكمية القياسية (SQ) هي تقنية تُستخدم لتقسيم البيانات ذات العلامة العائمة إلى مجموعة محدودة من القيم بناءً على حجمها. على سبيل المثال، يمثل <strong>SQ6</strong> التكمية إلى (2^6 = 64) قيمة منفصلة، حيث يتم ترميز كل رقم ذي علامة عائمة باستخدام 6 بتات. وبالمثل، تقوم <strong>SQ8</strong> بتكمية البيانات إلى (2^8 = 256) قيمة منفصلة، حيث يُمثَّل كل رقم عائم بـ 8 بتات. تقلل هذه التكمية من حجم الذاكرة المستخدمة مع الحفاظ على البنية الأساسية للبيانات من أجل معالجة فعالة.</p>
<p>بالاقتران مع SQ، يوفر HNSW_SQ توازنًا قابلًا للتحكم بين حجم الفهرس والدقة، مع الحفاظ على أداء عالٍ في عدد الاستعلامات في الثانية (QPS). وبالمقارنة مع HNSW القياسي، يؤدي ذلك إلى زيادة طفيفة في وقت إنشاء الفهرس.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>يحدد M الحد الأقصى لعدد الاتصالات الصادرة في الرسم البياني. كلما زاد M، زادت الدقة/وقت التشغيل عند قيم ثابتة لـ ef و efConstruction.</td><td>[2، 2048]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>يتحكم ef_construction في التوازن بين سرعة البحث في الفهرس وسرعة الإنشاء. قد تؤدي زيادة المعلمة efConstruction إلى تحسين جودة الفهرس، ولكنها تؤدي أيضًا إلى إطالة وقت الفهرسة.</td><td>[1، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">sq_type</code></td><td>نوع المُقيِّس القياسي.</td><td><code translate="no">SQ6</code>،<code translate="no">SQ8</code> ، <code translate="no">BF16</code> ، <code translate="no">FP16</code></td><td><code translate="no">SQ8</code></td></tr>
<tr><td><code translate="no">refine</code></td><td>ما إذا كانت البيانات المُحسَّنة تُحتفظ بها أثناء إنشاء الفهرس.</td><td><code translate="no">true</code>، <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>نوع بيانات فهرس التحسين.</td><td><code translate="no">SQ6</code>، <code translate="no">SQ8</code> ، <code translate="no">BF16</code> ، <code translate="no">FP16</code> ، <code translate="no">FP32</code></td><td>لا شيء</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>معلمة تتحكم في التوازن بين وقت الاستعلام ودقته. كلما زاد <code translate="no">ef</code> ، زادت دقة البحث ولكن تباطأ.</td><td>[<code translate="no">top_k</code> ، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>عامل التكبير لـ refine مقارنةً بـ <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPQ" class="common-anchor-header">HNSW_PQ<button data-href="#HNSWPQ" class="anchor-icon" translate="no">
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
    </button></h3><p>تتمثل الفكرة الأساسية لـ PQ في تقسيم المتجه إلى <code translate="no">m</code> متجهات فرعية، سيحدد كل منها 2^{<em>nbits</em>} مراكز تجميع استنادًا إلى kmeans، وسيختار كل متجه فرعي أقرب مركز تجميع باعتباره المتجه الفرعي التقريبي الخاص به. ثم نقوم بتسجيل جميع النقاط المركزية، بحيث يمكن ترميز كل متجه فرعي على النحو التالي: <code translate="no">nbits</code> ، ويمكن ترميز متجه عائم بطول <code translate="no">dim</code> على أنه <em>m ⋅ nbits</em> بت.</p>
<p>بالاقتران مع PQ، يوفر HNSW_PQ توازنًا قابلًا للتحكم بين حجم الفهرس والدقة، ولكنه يتميز بقيمة QPS أقل ومعدل استرجاع أعلى مقارنةً بـ HNSW_SQ لنفس معدل الضغط. وبالمقارنة مع HNSW_SQ، يستغرق إنشاء الفهرس وقتًا أطول.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>يحدد M الحد الأقصى لعدد الاتصالات الصادرة في الرسم البياني. كلما زاد M، زادت الدقة/وقت التشغيل عند قيم ثابتة لـ ef و efConstruction.</td><td>[2، 2048]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>يتحكم ef_construction في التوازن بين سرعة البحث في الفهرس وسرعة الإنشاء. قد تؤدي زيادة المعلمة efConstruction إلى تحسين جودة الفهرس، ولكنها تؤدي أيضًا إلى إطالة وقت الفهرسة.</td><td>[1، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">m</code></td><td>عدد مجموعات المتجهات الفرعية التي سيتم تقسيم المتجه إليها.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>عدد البتات التي يتم تكمية كل مجموعة من المتجهات الفرعية إليها.</td><td>[1، 24]</td><td>8</td></tr>
<tr><td><code translate="no">refine</code></td><td>ما إذا كانت البيانات المُحسَّنة تُحتفظ بها أثناء إنشاء الفهرس.</td><td><code translate="no">true</code>، <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>نوع بيانات فهرس التحسين.</td><td><code translate="no">SQ6</code>، <code translate="no">SQ8</code> ، <code translate="no">BF16</code> ، <code translate="no">FP16</code> ، <code translate="no">FP32</code></td><td>لا شيء</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>معلمة تتحكم في التوازن بين وقت الاستعلام ودقته. كلما زاد <code translate="no">ef</code> ، زادت دقة البحث ولكن زادت بطئه.</td><td>[<code translate="no">top_k</code> ، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>عامل التكبير لـ refine مقارنةً بـ <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPRQ" class="common-anchor-header">HNSW_PRQ<button data-href="#HNSWPRQ" class="anchor-icon" translate="no">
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
    </button></h3><p>PRQ مشابه لـ PQ، ويقسم المتجه أيضًا إلى <code translate="no">m</code> مجموعات. سيتم ترميز كل متجه فرعي على النحو التالي: <code translate="no">nbits</code>. بعد إكمال تكمية pq، سيحسب الفرق بين المتجه والمتجه المكمَّى بـ pq، ويطبق تكمية pq على المتجه المتبقي. سيتم إجراء ما مجموعه <code translate="no">nrq</code> عملية تكمية pq كاملة، وبالتالي سيتم ترميز متجه عائم بطول <code translate="no">dim</code> على أنه <em>m ⋅ nbits ⋅ nrq</em> بت.</p>
<p>بالاقتران مع مُكمِّن البقايا الناتج عن الضرب (PRQ)، يوفر HNSW_PRQ توازنًا قابلًا للتحكم أعلى بين حجم الفهرس والدقة. وله قيمة QPS مكافئة تقريبًا ومعدل استرجاع أعلى من HNSW_PQ لنفس معدل الضغط. بالمقارنة مع HNSW_PQ، قد يزداد الوقت اللازم لإنشاء الفهرس عدة مرات.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>يحدد M الحد الأقصى لعدد الاتصالات الصادرة في الرسم البياني. كلما زاد M، زادت الدقة/وقت التشغيل عند قيم ثابتة لـ ef و efConstruction.</td><td>[2، 2048]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>يتحكم ef_construction في التوازن بين سرعة البحث في الفهرس وسرعة الإنشاء. قد تؤدي زيادة المعلمة efConstruction إلى تحسين جودة الفهرس، ولكنها تؤدي أيضًا إلى إطالة وقت الفهرسة.</td><td>[1، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">m</code></td><td>عدد مجموعات المتجهات الفرعية التي سيتم تقسيم المتجه إليها.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>عدد البتات التي يتم تكمية كل مجموعة من المتجهات الفرعية إليها.</td><td>[1، 24]</td><td>8</td></tr>
<tr><td><code translate="no">nrq</code></td><td>عدد أجهزة التكمية الفرعية المتبقية.</td><td>[1، 16]</td><td>2</td></tr>
<tr><td><code translate="no">refine</code></td><td>ما إذا كانت البيانات المُحسَّنة تُحتفظ بها أثناء إنشاء الفهرس.</td><td><code translate="no">true</code>، <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>نوع بيانات فهرس التحسين.</td><td><code translate="no">SQ6</code>، <code translate="no">SQ8</code> ، <code translate="no">BF16</code> ، <code translate="no">FP16</code> ، <code translate="no">FP32</code></td><td>لا شيء</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>معلمة تتحكم في التوازن بين وقت الاستعلام ودقته. كلما زاد <code translate="no">ef</code> ، زادت دقة البحث ولكن زادت بطئه.</td><td>[<code translate="no">top_k</code> ، int_max]</td><td>لا شيء</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>عامل التكبير لـ refine مقارنةً بـ <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<div class="filter-binary">
<h3 id="BINFLAT" class="common-anchor-header">BIN_FLAT<button data-href="#BINFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>هذا الفهرس مطابق تمامًا لـ FLAT باستثناء أنه لا يمكن استخدامه إلا للتضمينات الثنائية.</p>
<p>بالنسبة لتطبيقات البحث عن تشابه المتجهات التي تتطلب دقة مثالية وتعتمد على مجموعات بيانات صغيرة نسبيًا (بمقياس الملايين)، يُعد فهرس BIN_FLAT خيارًا جيدًا. لا يقوم BIN_FLAT بضغط المتجهات، وهو الفهرس الوحيد الذي يمكنه ضمان نتائج بحث دقيقة. يمكن أيضًا استخدام نتائج BIN_FLAT كنقطة مقارنة للنتائج التي تنتجها الفهارس الأخرى التي تقل نسبة استرجاعها عن 100%.</p>
<p>يتميز BIN_FLAT بالدقة لأنه يتبع نهجًا شاملاً في البحث، مما يعني أنه بالنسبة لكل استعلام، تتم مقارنة المدخلات المستهدفة بالمتجهات الموجودة في مجموعة البيانات. وهذا يجعل BIN_FLAT أبطأ فهرس في قائمتنا، وغير مناسب تمامًا لاستعلامات البيانات المتجهة الضخمة. لا توجد معلمات لفهرس BIN_FLAT في Milvus، ولا يتطلب استخدامه تدريبًا للبيانات أو مساحة تخزين إضافية.</p>
<ul>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[اختياري] مقياس المسافة المختار.</td><td>انظر <a href="/docs/ar/metric.md">المقاييس المدعومة</a>.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="BINIVFFLAT" class="common-anchor-header">BIN_IVF_FLAT<button data-href="#BINIVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>هذا المؤشر مطابق تمامًا لـ IVF_FLAT باستثناء أنه لا يمكن استخدامه إلا للتضمينات الثنائية.</p>
<p>يقسم BIN_IVF_FLAT بيانات المتجهات إلى <code translate="no">nlist</code> وحدة تجميع، ثم يقارن المسافات بين متجه الإدخال المستهدف ومركز كل مجموعة. اعتمادًا على عدد المجموعات التي تم ضبط النظام على الاستعلام عنها (<code translate="no">nprobe</code>)، يتم إرجاع نتائج البحث عن التشابه بناءً على المقارنات بين المدخلات المستهدفة والمتجهات الموجودة في المجموعة (المجموعات) الأكثر تشابهًا فقط — مما يقلل بشكل كبير من وقت الاستعلام.</p>
<p>من خلال تعديل <code translate="no">nprobe</code> ، يمكن إيجاد التوازن المثالي بين الدقة والسرعة لسيناريو معين. يزداد وقت الاستعلام بشكل حاد مع زيادة كل من عدد متجهات الإدخال المستهدفة (<code translate="no">nq</code>) وعدد المجموعات المطلوب البحث فيها (<code translate="no">nprobe</code>).</p>
<p>يُعد BIN_IVF_FLAT الفهرس الأساسي لـ BIN_IVF، وتكون البيانات المُشفَّرة المخزَّنة في كل وحدة متوافقة مع البيانات الأصلية.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>عدد وحدات المجموعات</td><td>[1، 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>معلمات البحث</p>
<ul>
<li><p>البحث العام</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>عدد الوحدات المطلوب الاستعلام عنها</td><td>[1، nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>البحث في النطاق</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th><th>القيمة الافتراضية</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>الحد الأقصى لعدد المجموعات التي لا تُرجع أي نتائج بحث.<br/>هذه معلمة للبحث عن النطاق وتُنهي عملية البحث عندما يصل عدد المجموعات الفارغة المتتالية إلى القيمة المحددة.<br/>يمكن أن يؤدي زيادة هذه القيمة إلى تحسين معدل الاسترجاع على حساب زيادة وقت البحث.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
</div>
<div class="filter-sparse">
<h3 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h3><p>يحتفظ كل بُعد بقائمة من المتجهات التي لها قيمة غير صفرية في ذلك البُعد. أثناء البحث، يقوم Milvus بالتكرار عبر كل بُعد من أبعاد متجه الاستعلام ويحسب الدرجات للمتجهات التي لها قيم غير صفرية في تلك الأبعاد.</p>
<ul>
<li><p>معلمات إنشاء الفهرس</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">inverted_index_algo</code></td><td>الخوارزمية المستخدمة لبناء الفهرس والاستعلام عنه. لمزيد من التفاصيل، راجع <a href="/docs/ar/sparse_vector.md#Set-Index-Parameters">«المتجه المتفرق</a>».</td><td><code translate="no">DAAT_MAXSCORE</code> (الافتراضي)، <code translate="no">DAAT_WAND</code> ، <code translate="no">TAAT_NAIVE</code></td></tr>
<tr><td><code translate="no">bm25_k1</code></td><td>يتحكم في تشبع تكرار المصطلحات. تزيد القيم الأعلى من أهمية تكرار المصطلحات في ترتيب المستندات.</td><td>[1.2، 2.0]</td></tr>
<tr><td><code translate="no">bm25_b</code></td><td>يتحكم في مدى تطبيع طول المستند. القيمة الافتراضية هي 0.75.</td><td>[0، 1]</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>تم إهمال المعلمة <code translate="no">drop_ratio_build</code> منذ إصدار Milvus v2.5.4، ويمكن قبولها أثناء إنشاء الفهرس، لكنها لن يكون لها تأثير فعلي على الفهرس بعد الآن.</p>
  </div>
</li>
<li><p>معلمات البحث</p>
<table>
<thead>
<tr><th>المعلمة</th><th>الوصف</th><th>النطاق</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">drop_ratio_search</code></td><td>نسبة قيم المتجهات الصغيرة التي يتم استبعادها أثناء عملية البحث. تتيح هذه الخيار ضبط عملية البحث بدقة من خلال تحديد نسبة أصغر القيم في متجه الاستعلام التي يجب تجاهلها. وتساعد هذه الخيار على تحقيق التوازن بين دقة البحث والأداء. كلما كانت القيمة المحددة لـ « <code translate="no">drop_ratio_search</code> » أصغر، قلّت مساهمة هذه القيم الصغيرة في النتيجة النهائية. ومن خلال تجاهل بعض القيم الصغيرة، يمكن تحسين أداء البحث مع تأثير ضئيل على الدقة.</td><td>[0, 1]</td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<h2 id="FAQ" class="common-anchor-header">الأسئلة الشائعة<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><p><details>
<summary><font color="#4fc4f9">ما الفرق بين فهرس FLAT وفهرس IVF_FLAT؟</font></summary></p>
<p>يقسم فهرس IVF_FLAT الفضاء المتجه إلى <code translate="no">nlist</code> مجموعة. إذا احتفظت بالقيمة الافتراضية لـ <code translate="no">nlist</code> وهي 16384، فإن Milvus يقارن المسافات بين المتجه الهدف ومراكز جميع المجموعات البالغ عددها 16384 للحصول على <code translate="no">nprobe</code> المجموعات الأقرب. ثم يقارن Milvus المسافات بين المتجه الهدف والمتجهات الموجودة في المجموعات المحددة للحصول على أقرب المتجهات. وعلى عكس IVF_FLAT، يقارن FLAT مباشرةً المسافات بين المتجه الهدف وكل متجه على حدة.
</p>
<p>
لذلك، عندما يساوي العدد الإجمالي للمتجهات تقريبًا <code translate="no">nlist</code> ، يكون هناك فرق ضئيل بين IVF_FLAT وFLAT في طريقة الحساب المطلوبة وأداء البحث. ولكن مع زيادة عدد المتجهات إلى ضعف أو ثلاثة أضعاف أو n أضعاف <code translate="no">nlist</code> ، يبدأ فهرس IVF_FLAT في إظهار مزايا أكبر بشكل متزايد.
</p>
<p>
انظر <a href="https://medium.com/unstructured-data-service/how-to-choose-an-index-in-milvus-4f3d15259212">«كيفية اختيار الفهرس في Milvus</a> » لمزيد من المعلومات.
</p>
</details>
<h2 id="Whats-next" class="common-anchor-header">ما هي الخطوة التالية<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>تعرف على المزيد حول <a href="/docs/ar/metric.md">مقاييس التشابه</a> المدعومة في Milvus.</li>
</ul>
