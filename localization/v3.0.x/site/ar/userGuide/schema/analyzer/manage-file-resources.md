---
id: manage-file-resources.md
title: إدارة موارد الملفات
summary: >-
  تسجيل وإدارة ملفات القواميس الخارجية التي يمكن لمحللات النصوص في Milvus
  تحميلها أثناء التشغيل.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">إدارة موارد الملفات<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>مورد الملف</strong> هو مرجع مسجل على الخادم لملف قاموس خارجي تستخدمه أدوات تحليل النصوص أثناء وقت التشغيل. في Milvus 3.0، يمكن لأربعة مكونات تحليلية تحميل قواميسها من مورد ملف بدلاً من مصفوفة مضمنة:</p>
<table>
   <tr>
     <th><p><strong>مكون المحلل</strong></p></th>
     <th><p><strong>المعلمة التي تقبل مورد ملف</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/ar/jieba-tokenizer.md">مُجزئ Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ar/stop-filter.md">مرشح التوقف</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ar/decompounder-filter.md">مرشح تفكيك المركبات</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ar/synonym-filter.md">مرشح المرادفات</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>تحل موارد الملفات مشكلتين عمليتين تتعلقان بمصفوفات القواميس المضمنة:</p>
<ul>
<li><p>القواميس الحقيقية كبيرة الحجم. قد يتكون مفردات Jieba الصينية من عشرات الآلاف من الأسطر؛ وعادةً ما تتكون جداول المرادفات من آلاف القواعد. ومن غير العملي تضمينها في تكوين المحلل.</p></li>
<li><p>وعادةً ما يتم مشاركة القاموس نفسه عبر المجموعات. ويؤدي تسجيله مرة واحدة، ثم الإشارة إليه بالاسم، إلى الحفاظ على صغر حجم المخططات وجعل تحديثات القاموس عملية واحدة.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">أنواع موارد الملفات<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>يدعم Milvus نوعين من موارد الملفات مع مسؤوليات إدارة مختلفة:</p>
<table>
   <tr>
     <th><p><strong>النوع</strong></p></th>
     <th><p><strong>مكان وجود الملف</strong></p></th>
     <th><p><strong>من يدير الملف</strong></p></th>
     <th><p><strong>الملاءمة</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>عن بُعد</strong></p></td>
     <td><p>في مخزن الكائنات (MinIO / S3 / GCS / Azure) الذي تم تكوين مجموعة Milvus الخاصة بك بالفعل لاستخدامه</p></td>
     <td><p>Milvus، عبر واجهات برمجة تطبيقات العميل <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>موصى به لمعظم عمليات النشر.</p></td>
   </tr>
   <tr>
     <td><p><strong>محلي</strong></p></td>
     <td><p>في نفس المسار المطلق على نظام الملفات المحلي لكل مكون من مكونات Milvus (DataNode، QueryNode، StreamingNode)</p></td>
     <td><p>تقوم أنت بتحميل الملف بنفسك، على سبيل المثال عبر وحدة تخزين Kubernetes</p></td>
     <td><p>سيناريوهات مفتوحة المصدر / ذاتية الاستضافة حيث تفضل إدارة ملفات القاموس خارج Milvus.</p></td>
   </tr>
</table>
<p>تستعرض بقية هذه الصفحة كلا النوعين، بدءًا من النوع البعيد الأكثر شيوعًا.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">الدلائل المسموح بها وحدود الحجم<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>يقدم Milvus 3.0.8 حدود قبول تنطبق على الموارد وقواميس المحلل التي <strong>تم إنشاؤها حديثًا</strong>:</p>
<table>
   <tr>
     <th><p><strong>ما تقوم بوضعه</strong></p></th>
     <th><p><strong>المكان الذي يجب أن يوجد فيه افتراضيًا</strong></p></th>
     <th><p><strong>يتم تكوينه بواسطة</strong></p></th>
   </tr>
   <tr>
     <td><p>موارد الملفات البعيدة (الكائنات المسجلة)</p></td>
     <td><p>مفاتيح الكائنات التي تبدأ بـ <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — على سبيل المثال <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (بادئة مفتاح الكائن الكاملة؛ في حالة تركها فارغة، يتم استخدام جذر التخزين بالإضافة إلى <code translate="no">file_resource</code> ؛ تتطلب إعادة التشغيل)</p></td>
   </tr>
   <tr>
     <td><p>موارد الملفات في عمليات النشر على القرص المحلي</p></td>
     <td><p>المسارات المطلقة تحت <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (الافتراضي <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (دليل مطلق؛ قد تكون مسارات الطلبات المحلية نسبية بالنسبة له)</p></td>
   </tr>
   <tr>
     <td><p>قواميس المحلل المحلية (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>المسارات الموجودة ضمن <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (الافتراضي <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (دليل مطلق؛ يتم ربط مسارات القواميس النسبية به؛ يلزم إعادة التشغيل)</p></td>
   </tr>
</table>
<p>حدود الحجم، وكلاهما افتراضيًا <strong>64 ميغابايت</strong>:</p>
<ul>
<li>موارد الملفات المسجلة: <code translate="no">common.fileResource.maxFileSize</code> (الافتراضي <code translate="no">64m</code>). يقرأ Milvus الكائن أثناء <code translate="no">add_file_resource</code> ويرفض الملفات الأكبر حجمًا.</li>
<li>قواميس المحلل: <code translate="no">function.analyzer.max_dict_size</code> (الافتراضي <code translate="no">67108864</code> بايت)، تُطبق عندما يقوم محلل جديد أو تم تغييره بتحميل قاموسه.</li>
</ul>
<p>قواعد التوافق: <strong>لا تتم إعادة فحص التسجيلات الحالية والمخططات الحالية.</strong> تستمر الموارد المسجلة قبل وجود الحد في العمل، ويتم الاحتفاظ بمسارات القواميس التي تم تحديدها عند إنشاء المخطط، لذلك لا يتم إعادة توجيه المخططات التي تم إنشاؤها مسبقًا إذا قمت لاحقًا بتغيير الدلائل الأساسية. تتطلب التغييرات التي يتم إجراؤها على <code translate="no">common.fileResource.allowedPath</code> و <code translate="no">function.analyzer.local_resource_path</code> و <code translate="no">function.analyzer.max_dict_size</code> إعادة التشغيل.</p>
<h2 id="Prerequisites" class="common-anchor-header">المتطلبات الأساسية<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>بالنسبة لموارد الملفات <strong>البعيدة،</strong> يجب تكوين نشر Milvus الخاص بك باستخدام مخزن كائنات. معظم عمليات النشر مكونة بالفعل — تحقق من قسم <code translate="no">minio:</code> في ملف <code translate="no">milvus.yaml</code> (أو قيم مخطط Helm المكافئة). لاحظ قيم <code translate="no">bucketName</code> و <code translate="no">rootPath</code> ؛ ستحتاج إليها عند تسجيل موارد الملفات. يجب أن تضع عمليات التسجيل الجديدة الكائن تحت بادئة مفتاح الكائن المسموح بها — بشكل افتراضي، جذر التخزين بالإضافة إلى <code translate="no">file_resource/</code> (انظر <a href="#allowed-directories-and-size-limits">الدلائل المسموح بها وحدود الحجم</a>).</p></li>
<li><p>بالنسبة لموارد الملفات <strong>المحلية،</strong> يجب أن تكون قادرًا على وضع الملفات في كل بود/حاوية Milvus في نفس المسار المطلق. تعتمد طريقة القيام بذلك على طريقة النشر الخاصة بك (الربط المباشر، وحدة التخزين المدعومة بـ ConfigMap، حاوية التهيئة، إلخ).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">تسجيل مورد ملف بعيد<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>يتكون تسجيل مورد ملف بعيد من ثلاث خطوات: <strong>تحميل</strong> الملف إلى تخزين الكائنات، <strong>وتسجيله</strong> في Milvus باسم محدد، ثم <strong>الإشارة</strong> إليه من أي محلل يحتاج إليه.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">الخطوة 1. تحميل ملف القاموس إلى التخزين الكائني<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>استخدم أدواتك الخاصة (<code translate="no">mc</code> ، <code translate="no">aws s3 cp</code> ، <code translate="no">boto3</code> ، أو أي عميل متوافق مع S3) لوضع الملف في الحاوية التي تم تكوين Milvus لاستخدامها.</p>
<p>على سبيل المثال، إذا كان <code translate="no">milvus.yaml</code> يحتوي على:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>يؤدي تحميل ملف باسم <code translate="no">chinese_terms.txt</code> ضمن الدليل الفرعي الافتراضي <code translate="no">file_resource</code> إلى وضع الكائن في <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>الحجة <code translate="no">path</code> التي ستمررها إلى <code translate="no">add_file_resource</code> في الخطوة 2 هي <strong>مفتاح الكائن الكامل، بما في ذلك البادئة rootPath والدليل <code translate="no">file_resource</code> </strong> — بالنسبة للمثال أعلاه، <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. يُسمح بوجود أدلة فرعية متداخلة تحت البادئة، على سبيل المثال <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. هناك حالتان من الفشل المتوقع:</p>
<ul>
<li>يتم رفض أي مفتاح خارج البادئة المسموح بها (على سبيل المثال، <code translate="no">&quot;file/chinese_terms.txt&quot;</code> أو <code translate="no">&quot;chinese_terms.txt&quot;</code> فقط) مع ظهور الخطأ <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>يتم رفض المفتاح الموجود تحت البادئة الذي لا يوجد كائن له مع ظهور الخطأ <code translate="no">file resource path not exist</code> — قم بتحميل الملف أولاً، ثم أعد المحاولة.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">الخطوة 2. قم بتسجيل الملف باستخدام <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> يتم التحقق من صحة التسجيل بشكل متزامن: لا يُرجع الاستدعاء النتيجة إلا بعد أن يتأكد Milvus من وجود الكائن على الرابط <code translate="no">path</code> في مخزن الكائنات المُهيأ <strong>، وأن</strong> حجمه لا يتجاوز الحد الأقصى (يقوم Milvus بقراءة الكائن عند التسجيل؛ والحد الأقصى الافتراضي هو 64 ميغابايت عبر <code translate="no">common.fileResource.maxFileSize</code>). إذا كان الكائن مفقودًا، فإن الاستدعاء يثير استثناءً من نوع « <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> »؛ وإذا كان حجمه كبيرًا جدًّا، يفشل الاستدعاء مع ظهور خطأ « <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> » — قم بتقليص حجم الملف أو رفع الحد الأقصى قبل إعادة المحاولة.</p>
<p>يُعد الاستدعاء متماثلًا بالنسبة للتسجيل الذي لم يتغير: لا يؤدي استدعاء <code translate="no">add_file_resource</code> مرتين باستخدام نفس <code translate="no">name</code> و <code translate="no">path</code> إلى إنشاء نسخ مكررة، ولا يتم إعادة فحص التسجيل الذي لم يتغير. يؤدي تسجيل نفس <code translate="no">name</code> باستخدام <code translate="no">path</code> مختلف إلى فشل العملية مع ظهور الخطأ <code translate="no">file resource &lt;name&gt; already exists</code> — قم بإزالة المورد أولاً إذا كنت بحاجة إلى توجيه الاسم إلى ملف آخر.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">الخطوة 3. الإشارة إلى مورد الملف من محلل<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>أينما تقبل معلمة محلل إشارة إلى ملف (<code translate="no">extra_dict_file</code> ، <code translate="no">stop_words_file</code> ، <code translate="no">word_list_file</code> ، <code translate="no">synonyms_file</code>)، استخدم الصيغة البعيدة القياسية:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>تستخدم معلمات المحلل الأربعة نفس الشكل؛ ويختلف فقط مفتاح المحلل المحيط بها. للحصول على أمثلة محددة لكل محلل، راجع مُجزئ Jieba، ومرشح Stop، ومرشح Decompounder، ومرشح Synonym.</p>
<p>أسماء المعلمات هي <code translate="no">resource_name</code> و <code translate="no">file_name</code> — وليست <code translate="no">name</code> و <code translate="no">file</code>. يؤدي استخدام <code translate="no">name</code> / <code translate="no">file</code> (أو <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> بدلاً من <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) إلى إثارة استثناء <code translate="no">MilvusException</code> عند إنشاء المحلل مع ظهور رسالة مثل <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">قائمة موارد الملفات<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> تُرجع قائمة من كائنات <code translate="no">FileResourceInfo</code> ، يحتوي كل منها على سمات <code translate="no">.name</code> و <code translate="no">.path</code>. تُرجع المجموعة الفارغة <code translate="no">[]</code>. لا توجد <code translate="no">get</code> لكل مورد؛ <code translate="no">list_file_resources</code> هي واجهة برمجة التطبيقات الوحيدة للقراءة.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">إزالة مورد ملف<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> هي عملية متجانسة: يؤدي استدعاؤها لاسم غير موجود إلى إرجاع <code translate="no">None</code> دون إثارة استثناء.</p>
<p>قبل إزالة مورد ملف، قم بإسقاط أو تعديل أي مجموعات تشير إليها تكوينات المحلل. إن الاحتفاظ بمورد ملف حتى لا تعتمد عليه أي مجموعة يتجنب خطر فشل عمليات البحث في المحلل بعد زوال المورد.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">استخدام مورد ملف محلي<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>يشير مورد الملف <strong>المحلي</strong> مباشرةً إلى مسار في نظام الملفات المحلي لكل مكون من مكونات Milvus. لا يوجد استدعاء لـ <code translate="no">add_file_resource</code> — لا يتتبع Milvus الموارد المحلية. يمكنك وضع الملف بنفس المسار في كل بود أو حاوية ذات صلة بنفسك، ثم الإشارة إليه حسب المسار:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>يتم تحليل مسارات القاموس المحلية مقابل دليل قاموس المحلل — <code translate="no">function.analyzer.local_resource_path</code> ، الافتراضي <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (أي <code translate="no">/var/lib/milvus/data/analyzer</code>). يتم ربط المسار <strong>النسبي</strong> <code translate="no">path</code> بهذا الدليل، ويتم حفظ المسار المطلق الذي تم تحليله مع المخطط، بحيث لا تؤدي التغييرات اللاحقة على الدليل الأساسي إلى إعادة توجيه المخططات الموجودة بالفعل. يجب أن يقع المسار <strong>المطلق</strong> ضمن هذا الدليل؛ ويتم رفض المسارات الموجودة خارجه، وكذلك المسارات التي تحتوي على رابط رمزي (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). يجب أن يكون الملف نفسه ملفًا عاديًا، ويكون حجمه محددًا بـ <code translate="no">function.analyzer.max_dict_size</code> (الافتراضي 64 MiB) عند تحميله بواسطة محلل جديد أو معدل.</p>
<p>لاحظ التمييز بين الدلائل: توجد قواميس المحلل المحلية ضمن <code translate="no">&lt;localStorage.path&gt;/analyzer</code> ، بينما ينطبق الدليل <code translate="no">&lt;localStorage.path&gt;/file_resource</code> الموصوف في <a href="#allowed-directories-and-size-limits">«الدلائل المسموح بها وحدود الحجم»</a> على الموارد التي تُدار عبر <code translate="no">add_file_resource</code> في عمليات النشر على الأقراص المحلية.</p>
<p>تكون موارد الملفات المحلية صالحة فقط في عمليات النشر التي تتحكم فيها في أنظمة ملفات DataNodes وQueryNodes وStreamingNodes — وعادةً ما يكون ذلك في Milvus المُستضاف ذاتيًا على أجهزة عارية أو على مجموعة Kubernetes حيث يمكنك إضافة تثبيت وحدة تخزين. يجب أن يكون الملف موجودًا في نفس المسار المطلق تمامًا على كل مكون؛ وإلا فستفشل بعض العقد عند تحميل أداة التحليل.</p>
<p>يتم فتح الملف عند إنشاء المحلل لأول مرة. إذا لم يكن المسار موجودًا في تلك المرحلة، يفشل إنشاء المحلل مع ظهور الخطأ « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">اعتبارات<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>لا تتوفر الموارد على مستوى المجموعة بشكل فوري.</strong> بعد إرجاع <code translate="no">add_file_resource</code> ، يقوم Milvus بمزامنة الملف مع كل مكون يحتاج إليه. خلال هذه الفترة القصيرة، قد تفشل عملية إنشاء المجموعة التي تشير إلى المورد على العقد التي لم تتم مزامنتها بعد. الحل المعتاد هو إعادة محاولة استدعاء الإنشاء بعد بضع ثوانٍ.</p></li>
<li><p><strong>لا تقم بالإزالة إلا عندما لا تعتمد أي مجموعة على المورد.</strong> قم بإزالة أو تعديل أي مجموعة يشير تكوين محللها إلى المورد قبل استدعاء <code translate="no">remove_file_resource</code> ، لتجنب عمليات البحث التي يقوم بها المحلل والتي تفشل في العثور على الملف.</p></li>
<li><p><strong>البيانات الوصفية فقط.</strong> تُرجع الدالة <code translate="no">list_file_resources()</code> القيم <code translate="no">name</code> و <code translate="no">path</code> — ولا تتوفر أي بيانات وصفية أخرى مثل الحجم أو المجموع الاختباري أو وقت التحميل. قم بتتبع إصدارات القاموس باستخدام قواعد التسمية الخاصة بك إذا لزم الأمر.</p></li>
</ul>
