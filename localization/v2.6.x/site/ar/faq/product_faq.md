---
id: product_faq.md
summary: >-
  اطلع على إجابات الأسئلة الشائعة حول قاعدة بيانات المتجهات الأكثر تطوراً في
  العالم.
title: الأسئلة الشائعة حول المنتج
---
<h1 id="Product-FAQ" class="common-anchor-header">الأسئلة الشائعة حول المنتج<button data-href="#Product-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="How-much-does-Milvus-cost" class="common-anchor-header">كم تبلغ تكلفة Milvus؟</h4><p>Milvus هو مشروع مفتوح المصدر مجاني 100%.</p>
<p>يرجى الالتزام <a href="http://www.apache.org/licenses/LICENSE-2.0">بترخيص Apache 2.0</a> عند استخدام Milvus لأغراض الإنتاج أو التوزيع.</p>
<p>تقدم Zilliz، الشركة المطورة لـ Milvus، أيضًا إصدارًا سحابيًا مُدارًا بالكامل من المنصة لأولئك الذين لا يرغبون في إنشاء وصيانة مثيلهم الموزع الخاص. تحافظ <a href="https://zilliz.com/cloud">Zilliz Cloud</a> تلقائيًا على موثوقية البيانات وتتيح للمستخدمين الدفع مقابل ما يستخدمونه فقط.</p>
<h4 id="Does-Milvus-support-non-x86-architectures" class="common-anchor-header">هل يدعم Milvus البنى غير x86؟</h4><p>نعم، يدعم Milvus كل من بنى x86 وARM. يتوفر دعم ARM64 من خلال خيارات نشر متعددة، بما في ذلك صور Docker وحزم RPM/DEB وMilvus Lite.</p>
<p>بالنسبة لمنصات x86، يجب أن تدعم وحدة المعالجة المركزية (CPU) الخاصة بك إحدى مجموعات التعليمات التالية لتحقيق الأداء الأمثل: SSE4.2، AVX، AVX2، AVX512. بالنسبة لمنصات ARM، يمكن تشغيل Milvus على المعالجات القائمة على ARM64، بما في ذلك شرائح Apple M1/M2 وأنظمة ARM64 الأخرى.</p>
<h4 id="Where-does-Milvus-store-data" class="common-anchor-header">أين يخزن Milvus البيانات؟</h4><p>يتعامل Milvus مع نوعين من البيانات، وهما البيانات المُدرجة والبيانات الوصفية.</p>
<p>يتم تخزين البيانات المُدرجة، بما في ذلك البيانات المتجهة والبيانات القياسية والمخطط الخاص بالمجموعة، في وحدة تخزين دائمة كسجل تراكمي. يدعم Milvus العديد من الخلفيات لتخزين الكائنات، بما في ذلك <a href="https://min.io/">MinIO</a> و <a href="https://aws.amazon.com/s3/?nc1=h_ls">AWS S3</a> و <a href="https://cloud.google.com/storage?hl=en#object-storage-for-companies-of-all-sizes">Google Cloud Storage</a> (GCS) و <a href="https://azure.microsoft.com/en-us/products/storage/blobs">Azure Blob Storage</a> و <a href="https://www.alibabacloud.com/product/object-storage-service">Alibaba Cloud OSS</a> و <a href="https://www.tencentcloud.com/products/cos">Tencent Cloud Object Storage</a> (COS).</p>
<p>يتم إنشاء البيانات الوصفية داخل Milvus. كل وحدة Milvus لها بياناتها الوصفية الخاصة التي يتم تخزينها في etcd.</p>
<h4 id="Why-is-there-no-vector-data-in-etcd" class="common-anchor-header">لماذا لا توجد بيانات متجهة في etcd؟</h4><p>يخزن etcd البيانات الوصفية لوحدات Milvus؛ بينما يخزن MinIO الكيانات.</p>
<h4 id="Does-Milvus-support-inserting-and-searching-data-simultaneously" class="common-anchor-header">هل يدعم Milvus إدراج البيانات والبحث عنها في آن واحد؟</h4><p>نعم. تتم معالجة عمليات الإدراج وعمليات الاستعلام بواسطة وحدتين منفصلتين مستقلتين عن بعضهما البعض. من وجهة نظر العميل، تُعتبر عملية الإدراج مكتملة عندما تدخل البيانات المُدرجة إلى قائمة انتظار الرسائل. ومع ذلك، لا يمكن البحث عن البيانات المُدرجة حتى يتم تحميلها إلى عقدة الاستعلام. بالنسبة للقطاعات المتنامية ذات البيانات التراكمية، يقوم Milvus تلقائيًا بإنشاء فهارس مؤقتة لضمان أداء بحث فعال، حتى عندما لا يصل حجم القطاع إلى عتبة إنشاء الفهرس، التي تُحسب على النحو التالي: <code translate="no">dataCoord.segment.maxSize</code> × <code translate="no">dataCoord.segment.sealProportion</code>. يمكنك التحكم في هذا السلوك من خلال معلمة التكوين <code translate="no">queryNode.segcore.interimIndex.enableIndex</code> في <a href="https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml#L440">ملف تكوين Milvus</a> — حيث يؤدي تعيينها إلى <code translate="no">true</code> إلى تمكين الفهرسة المؤقتة (الافتراضي)، بينما يؤدي تعيينها إلى <code translate="no">false</code> إلى تعطيلها.</p>
<h4 id="Can-vectors-with-duplicate-primary-keys-be-inserted-into-Milvus" class="common-anchor-header">هل يمكن إدراج متجهات ذات مفاتيح أساسية مكررة في Milvus؟</h4><p>نعم. لا تتحقق عملية <a href="/docs/ar/v2.6.x/insert-update-delete.md">الإدراج</a> القياسية من وجود المفتاح الأساسي بالفعل. وقد يؤدي إدراج كيان بمفتاح موجود بالفعل إلى إنشاء كيان آخر بنفس المفتاح.</p>
<h4 id="When-vectors-with-duplicate-primary-keys-are-inserted-does-Milvus-treat-it-as-an-update-operation" class="common-anchor-header">عند إدراج متجهات ذات مفاتيح أساسية مكررة، هل يعاملها Milvus على أنها عملية تحديث؟</h4><p>تؤدي عملية الإدراج القياسية إلى إضافة كيان جديد. لتحديث كيان موجود باستخدام المفتاح الأساسي، استخدم <a href="/docs/ar/v2.6.x/upsert-entities.md">upsert</a>.</p>
<p>للتحقق من وجود مفاتيح مكررة في المجموعة بالفعل، راجع <a href="/docs/ar/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">كيف يمكنني تحديد الكيانات ذات المفاتيح الأساسية المكررة؟</a>.</p>
<h4 id="What-is-the-maximum-length-of-self-defined-entity-primary-keys" class="common-anchor-header">ما هو الحد الأقصى لطول مفاتيح الكيانات الأولية المحددة ذاتيًا؟</h4><p>يجب أن تكون المفاتيح الأساسية للكيانات أعدادًا صحيحة غير سالبة ذات 64 بت.</p>
<h4 id="What-is-the-maximum-amount-of-data-that-can-be-added-per-insert-operation" class="common-anchor-header">ما هو الحد الأقصى لحجم البيانات التي يمكن إضافتها في كل عملية إدراج؟</h4><p>يجب ألا يتجاوز حجم عملية الإدراج 1,024 ميغابايت. هذا حد يفرضه gRPC.</p>
<h4 id="Does-collection-size-impact-query-performance-when-searching-in-a-specific-partition" class="common-anchor-header">هل يؤثر حجم المجموعة على أداء الاستعلام عند البحث في قسم معين؟</h4><p>لا. إذا تم تحديد أقسام للبحث، فإن Milvus يبحث في الأقسام المحددة فقط.</p>
<h4 id="Does-Milvus-need-to-load-the-entire-collection-when-partitions-are-specified-for-a-search" class="common-anchor-header">هل يحتاج Milvus إلى تحميل المجموعة بأكملها عند تحديد أقسام للبحث؟</h4><p>يعتمد ذلك على البيانات المطلوبة للبحث. يجب تحميل جميع الأقسام التي من المحتمل ظهورها في نتائج البحث قبل إجراء البحث.</p>
<ul>
<li>على سبيل المثال، إذا كنت تريد البحث في قسم (أقسام) معينة فقط، فلست بحاجة إلى تحميلها جميعًا. استدعِ <code translate="no">load_partition()</code> لتحميل القسم (الأقسام) المقصودة، <em>ثم</em> حدد القسم (الأقسام) في استدعاء طريقة <code translate="no">search()</code>.</li>
<li>إذا كنت ترغب في البحث في جميع الأقسام، فاستدعِ <code translate="no">load_collection()</code> لتحميل المجموعة بأكملها بما في ذلك جميع الأقسام.</li>
<li>إذا فشلت في تحميل المجموعة أو الأقسام المحددة قبل البحث، فسيُرجع Milvus خطأً.</li>
</ul>
<h4 id="Can-indexes-be-created-after-inserting-vectors" class="common-anchor-header">هل يمكن إنشاء الفهارس بعد إدراج المتجهات؟</h4><p>نعم. إذا تم إنشاء فهرس لمجموعة ما مسبقًا بواسطة <code translate="no">create_index()</code> ، فسيقوم Milvus تلقائيًا بإنشاء فهرس للمتجهات التي يتم إدراجها لاحقًا. ومع ذلك، لا يقوم Milvus بإنشاء فهرس حتى تملأ المتجهات التي تم إدراجها حديثًا مقطعًا كاملاً ويكون ملف الفهرس الذي تم إنشاؤه حديثًا منفصلاً عن الملف السابق.</p>
<h4 id="How-are-the-FLAT-and-IVFFLAT-indexes-different" class="common-anchor-header">ما الفرق بين الفهرسين FLAT و IVF_FLAT؟</h4><p>يقسم فهرس IVF_FLAT فضاء المتجهات إلى مجموعات قائمة. عند القيمة الافتراضية للقائمة البالغة 16,384، يقارن Milvus المسافات بين المتجه الهدف ومراكز جميع المجموعات البالغ عددها 16,384 لتحديد أقرب المجموعات. ثم يقارن Milvus المسافات بين المتجه الهدف والمتجهات الموجودة في المجموعات المحددة للحصول على أقرب المتجهات. وعلى عكس IVF_FLAT، يقارن FLAT مباشرةً المسافات بين المتجه الهدف وكل متجه آخر.</p>
<p>عندما يساوي العدد الإجمالي للمتجهات تقريبًا nlist، يكون الفرق ضئيلًا بين IVF_FLAT وFLAT من حيث متطلبات الحساب وأداء البحث. ومع ذلك، عندما يتجاوز عدد المتجهات nlist بمعامل يبلغ اثنين أو أكثر، يبدأ IVF_FLAT في إظهار مزايا الأداء.</p>
<p>انظر <a href="/docs/ar/v2.6.x/index.md">«فهرس المتجهات</a> » لمزيد من المعلومات.</p>
<h4 id="How-does-Milvus-flush-data" class="common-anchor-header">كيف يقوم Milvus بتفريغ البيانات؟</h4><p>يعرض Milvus رسالة نجاح عندما يتم إدخال البيانات المُدرجة إلى قائمة انتظار الرسائل. ومع ذلك، لا يتم مسح البيانات إلى القرص بعد. ثم تقوم عقدة البيانات في Milvus بكتابة البيانات الموجودة في قائمة انتظار الرسائل إلى التخزين الدائم كسجلات تراكمية. إذا تم استدعاء ` <code translate="no">flush()</code> `، تُجبر عقدة البيانات على كتابة جميع البيانات الموجودة في قائمة انتظار الرسائل إلى التخزين الدائم على الفور.</p>
<h4 id="What-is-normalization-Why-is-normalization-needed" class="common-anchor-header">ما المقصود بالتطبيع؟ ولماذا يعد التطبيع ضروريًا؟</h4><p>يشير التطبيع إلى عملية تحويل متجه بحيث تساوي قاعدته 1. إذا تم استخدام الحاصل الداخلي لحساب تشابه المتجهات، فيجب تطبيع المتجهات. بعد التطبيع، يساوي الحاصل الداخلي تشابه جيب التمام.</p>
<p>انظر <a href="https://en.wikipedia.org/wiki/Unit_vector">ويكيبيديا</a> لمزيد من المعلومات.</p>
<h4 id="Why-do-Euclidean-distance-L2-and-inner-product-IP-return-different-results" class="common-anchor-header">لماذا تعطي المسافة الأوقليدية (L2) والحاصل الداخلي (IP) نتائج مختلفة؟</h4><p>بالنسبة للمتجهات المعيارية، فإن المسافة الأوقليدية (L2) تعادل رياضيًا الحاصل الداخلي (IP). إذا أعطت مقاييس التشابه هذه نتائج مختلفة، فتحقق مما إذا كانت متجهاتك قد تمت معايرتها</p>
<h4 id="Is-there-a-limit-to-the-total-number-of-collections-and-partitions-in-Milvus" class="common-anchor-header">هل هناك حد أقصى لعدد المجموعات والأقسام في Milvus؟</h4><p>نعم. يمكنك إنشاء ما يصل إلى 65,535 مجموعة في مثيل Milvus. عند حساب عدد المجموعات الموجودة، يحسب Milvus جميع المجموعات التي تحتوي على شظايا وأقسام.</p>
<p>على سبيل المثال، لنفترض أنك أنشأت بالفعل 100 مجموعة، تحتوي 60 منها على شاردين و4 أقسام، بينما تحتوي المجموعات الأربعين المتبقية على شارد واحد و12 قسمًا. يمكن حساب العدد الحالي للمجموعات على النحو التالي:</p>
<pre><code translate="no">60 * 2 * 4 + 40 * 1 * 12 = 960
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-do-I-get-fewer-than-k-vectors-when-searching-for-topk-vectors" class="common-anchor-header">لماذا أحصل على عدد أقل من k متجهات عند البحث عن متجهات « <code translate="no">topk</code> »؟</h4><p>من بين الفهارس التي يدعمها Milvus، يقوم كل من IVF_FLAT و IVF_SQ8 بتنفيذ طريقة التجميع k-means. يتم تقسيم مساحة البيانات إلى مجموعات <code translate="no">nlist</code> ، ويتم توزيع المتجهات التي تم إدخالها على هذه المجموعات. ثم يختار Milvus المجموعات الأقرب <code translate="no">nprobe</code> ، ويقارن المسافات بين المتجه المستهدف وجميع المتجهات في المجموعات المختارة لإرجاع النتائج النهائية.</p>
<p>إذا كانت القيمتان <code translate="no">nlist</code> و <code translate="no">topk</code> كبيرتين وكانت القيمة nprobe صغيرة، فقد يكون عدد المتجهات في مجموعات nprobe أقل من <code translate="no">k</code>. لذلك، عند البحث عن أقرب nprobe متجهات ( <code translate="no">topk</code> )، يكون عدد المتجهات التي يتم إرجاعها أقل من <code translate="no">k</code>.</p>
<p>لتجنب ذلك، حاول تعيين قيمة أكبر لـ <code translate="no">nprobe</code> وقيمتين أصغر لـ <code translate="no">nlist</code> و <code translate="no">k</code>.</p>
<p>انظر <a href="/docs/ar/v2.6.x/index.md">«فهرس المتجهات</a> » لمزيد من المعلومات.</p>
<h4 id="What-is-the-maximum-vector-dimension-supported-in-Milvus" class="common-anchor-header">ما هو الحد الأقصى لأبعاد المتجهات المدعومة في Milvus؟</h4><p>يمكن لـ Milvus إدارة المتجهات ذات الأبعاد التي تصل إلى 32,768 بشكل افتراضي. يمكنك زيادة قيمة <code translate="no">Proxy.maxDimension</code> للسماح بمتجه ذي أبعاد أكبر.</p>
<h4 id="Does-Milvus-support-Apple-M1-CPU" class="common-anchor-header">هل يدعم Milvus معالج Apple M1؟</h4><p>نعم، يدعم Milvus معالجات Apple M1/M2 ومعالجات Apple Silicon الأخرى. يتوفر دعم ARM64 من خلال صور Docker وحزم RPM/DEB وMilvus Lite، مما يجعله متوافقًا مع رقائق Apple Silicon بما في ذلك M1 وM2 والمعالجات الأحدث.</p>
<h4 id="What-data-types-does-Milvus-support-on-the-primary-key-field" class="common-anchor-header">ما أنواع البيانات التي يدعمها Milvus في حقل المفتاح الأساسي؟</h4><p>في الإصدار الحالي، يدعم Milvus كلاً من INT64 والسلسلة النصية.</p>
<h4 id="Is-Milvus-scalable" class="common-anchor-header">هل Milvus قابل للتوسع؟</h4><p>نعم. يمكنك نشر مجموعة Milvus ذات العقد المتعددة عبر Helm Chart على Kubernetes. راجع <a href="/docs/ar/v2.6.x/scaleout.md">دليل التوسع</a> للحصول على مزيد من الإرشادات.</p>
<h4 id="What-are-growing-segment-and-sealed-segment" class="common-anchor-header">ما المقصود بـ «الشريحة المتنامية» و«الشريحة المختومة»؟</h4><p>عند وصول طلب بحث، يقوم Milvus بالبحث في كل من البيانات التراكمية والبيانات التاريخية. البيانات التزايدية هي التحديثات الحديثة، ويتم تخزينها في المقاطع المتنامية، التي يتم تخزينها مؤقتًا في الذاكرة قبل أن تصل إلى الحد الأدنى المطلوب لتخزينها بشكل دائم في وحدة تخزين الكائنات، ويتم إنشاء فهرس أكثر كفاءة لها، بينما البيانات التاريخية هي التحديثات التي تمت منذ فترة. وهي موجودة في المقاطع المختومة التي تم تخزينها بشكل دائم في وحدة تخزين الكائنات. تشكل البيانات التزايدية والبيانات التاريخية معًا مجموعة البيانات الكاملة للبحث. يجعل هذا التصميم أي بيانات يتم استيعابها في Milvus قابلة للبحث على الفور. بالنسبة لـ Milvus Distributed، هناك عوامل أكثر تعقيدًا تحدد متى يمكن أن يظهر السجل الذي تم استيعابه للتو في نتائج البحث. تعرف على المزيد من التفاصيل الدقيقة حول ذلك في <a href="https://milvus.io/docs/tune_consistency.md">مستويات الاتساق</a>.</p>
<h4 id="Is-Milvus-available-for-concurrent-search" class="common-anchor-header">هل Milvus متاح للبحث المتزامن؟</h4><p>نعم. بالنسبة للاستعلامات على نفس المجموعة، يقوم Milvus بالبحث في الوقت نفسه في البيانات التزايدية والتاريخية. ومع ذلك، تُجرى الاستعلامات على المجموعات المختلفة بشكل متسلسل. ونظرًا لأن البيانات التاريخية قد تشكل مجموعة بيانات ضخمة للغاية، فإن عمليات البحث في البيانات التاريخية تستغرق وقتًا أطول نسبيًا وتُجرى بشكل أساسي بشكل متسلسل.</p>
<h4 id="Why-does-the-data-in-MinIO-remain-after-the-corresponding-collection-is-dropped" class="common-anchor-header">لماذا تبقى البيانات في MinIO بعد حذف المجموعة المقابلة؟</h4><p>تم تصميم البيانات في MinIO بحيث تبقى لفترة زمنية معينة لتسهيل عملية استعادة البيانات.</p>
<h4 id="Does-Milvus-support-message-engines-other-than-Pulsar" class="common-anchor-header">هل يدعم Milvus محركات الرسائل بخلاف Pulsar؟</h4><p>نعم. يدعم Milvus 2.1.0 محرك Kafka.</p>
<h4 id="Whats-the-difference-between-a-search-and-a-query" class="common-anchor-header">ما الفرق بين البحث والاستعلام؟</h4><p>في Milvus، يسترد البحث عن تشابه المتجهات المتجهات بناءً على حساب التشابه وتسريع فهرس المتجهات. وعلى عكس البحث عن تشابه المتجهات، يسترد استعلام المتجهات المتجهات عبر التصفية القياسية بناءً على تعبير منطقي. يقوم التعبير المنطقي بالتصفية على الحقول القياسية أو حقل المفتاح الأساسي، ويسترد جميع النتائج التي تتطابق مع المعايير. في الاستعلام، لا يتم استخدام مقاييس التشابه ولا فهرس المتجهات.</p>
<h4 id="Why-does-a-float-vector-value-have-a-precision-of-7-decimal-digits-in-Milvus" class="common-anchor-header">لماذا تبلغ دقة قيمة المتجه العائم 7 أرقام عشرية في Milvus؟</h4><p>يدعم Milvus تخزين المتجهات كمصفوفات Float32. تتمتع قيمة Float32 بدقة تبلغ 7 أرقام عشرية. حتى مع قيمة Float64، مثل 1.3476964684980388، يقوم Milvus بتخزينها على أنها 1.347696. لذلك، عند استرداد مثل هذا المتجه من Milvus، تُفقد دقة قيمة Float64.</p>
<h4 id="How-does-Milvus-handle-vector-data-types-and-precision" class="common-anchor-header">كيف يتعامل Milvus مع أنواع بيانات المتجهات ودقتها؟</h4><p>يدعم Milvus أنواع المتجهات الثنائية (Binary) و Float32 و Float16 و BFloat16.</p>
<ul>
<li>المتجهات الثنائية (Binary): تُخزّن البيانات الثنائية كسلاسل من الأصفار والآحاد، وتُستخدم في معالجة الصور واسترجاع المعلومات.</li>
<li>المتجهات Float32: التخزين الافتراضي بدقة تبلغ حوالي 7 أرقام عشرية. حتى قيم Float64 يتم تخزينها بدقة Float32، مما يؤدي إلى احتمال فقدان الدقة عند الاسترجاع.</li>
<li>المتجهات من نوع Float16 وBFloat16: توفر دقة أقل واستهلاكًا أقل للذاكرة. يُعد Float16 مناسبًا للتطبيقات ذات النطاق الترددي والسعة التخزينية المحدودة، بينما يوازن BFloat16 بين النطاق والكفاءة، ويُستخدم عادةً في التعلم العميق لتقليل المتطلبات الحسابية دون التأثير بشكل كبير على الدقة.</li>
</ul>
<h4 id="Does-Milvus-support-specifying-default-values-for-scalar-or-vector-fields" class="common-anchor-header">هل يدعم Milvus تحديد قيم افتراضية للحقول القياسية أو المتجهة؟</h4><p>حاليًّا، لا يدعم Milvus 2.4.x تحديد قيم افتراضية للحقول القياسية أو المتجهة. ومن المقرر توفير هذه الميزة في الإصدارات المستقبلية.</p>
<h4 id="Is-storage-space-released-right-after-data-deletion-in-Milvus" class="common-anchor-header">هل يتم تحرير مساحة التخزين فور حذف البيانات في Milvus؟</h4><p>لا، لن يتم تحرير مساحة التخزين فورًا عند حذف البيانات في Milvus. على الرغم من أن حذف البيانات يؤدي إلى وضع علامة «محذوف منطقيًا» على الكيانات، إلا أن المساحة الفعلية قد لا يتم تحريرها على الفور. وإليك السبب:</p>
<ul>
<li><strong>الضغط</strong>: يقوم Milvus تلقائيًا بضغط البيانات في الخلفية. تدمج هذه العملية شرائح البيانات الأصغر حجمًا في شرائح أكبر وتزيل البيانات المحذوفة منطقيًا (الكيانات المحددة للحذف) أو البيانات التي تجاوزت مدة صلاحيتها (TTL). ومع ذلك، يؤدي الضغط إلى إنشاء شرائح جديدة مع وضع علامة «Dropped» على الشرائح القديمة.</li>
<li><strong>جمع القمامة</strong>: تقوم عملية منفصلة تُسمى «جمع القمامة» (Garbage Collection أو GC) بإزالة هذه المقاطع «المسقطة» بشكل دوري، مما يحرر مساحة التخزين التي كانت تشغلها. وهذا يضمن الاستخدام الفعال لمساحة التخزين، ولكنه قد يؤدي إلى حدوث تأخير طفيف بين الحذف واستعادة المساحة.</li>
</ul>
<h4 id="Can-I-see-inserted-deleted-or-upserted-data-immediately-after-the-operation-without-waiting-for-a-flush" class="common-anchor-header">هل يمكنني رؤية البيانات التي تم إدراجها أو حذفها أو تحديثها فورًا بعد العملية دون انتظار عملية التفريغ؟</h4><p>نعم، في Milvus، لا ترتبط رؤية البيانات ارتباطًا مباشرًا بعمليات التفريغ نظرًا لهيكلية الفصل بين التخزين والحوسبة. يمكنك إدارة قابلية قراءة البيانات باستخدام مستويات الاتساق.</p>
<p>عند اختيار مستوى التناسق، ضع في اعتبارك المفاضلة بين التناسق والأداء. بالنسبة للعمليات التي تتطلب رؤية فورية، استخدم مستوى تناسق «قوي». ولعمليات الكتابة الأسرع، أعط الأولوية لمستوى تناسق أضعف (قد لا تكون البيانات مرئية على الفور). لمزيد من المعلومات، راجع <a href="/docs/ar/v2.6.x/tune_consistency.md">«التناسق</a>».</p>
<h4 id="After-enabling-the-partition-key-feature-what-is-the-default-value-of-numpartitions-in-Milvus-and-why" class="common-anchor-header">بعد تمكين ميزة مفتاح التقسيم، ما هي القيمة الافتراضية لـ « <code translate="no">num_partitions</code> » في Milvus، ولماذا؟</h4><p>عند تمكين ميزة مفتاح التقسيم، يتم تعيين القيمة الافتراضية لـ <code translate="no">num_partitions</code> في Milvus على <code translate="no">16</code>. يتم اختيار هذا الإعداد الافتراضي لأسباب تتعلق بالاستقرار والأداء. يمكنك تعديل قيمة <code translate="no">num_partitions</code> حسب الحاجة عن طريق تحديدها في الدالة <code translate="no">create_collection</code>.</p>
<h4 id="Is-there-a-maximum-length-limit-for-scalar-filtering-expressions" class="common-anchor-header">هل هناك حد أقصى لطول تعبيرات التصفية القياسية؟</h4><p>نعم، يقتصر الحد الأقصى لطول تعبير التصفية القياسي على حد نقل RPC، الذي يتم تعريفه في ملف التكوين <code translate="no">milvus.yaml</code>. وعلى وجه التحديد، يتم تعيين الحد بواسطة المعلمة <code translate="no">serverMaxRecvSize</code> ضمن قسم الوكيل:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>بشكل افتراضي، يبلغ الحد الأقصى لحجم كل طلب RPC 64 ميغابايت. لذلك، يجب أن يكون طول تعبير التصفية أقل من هذا الحد لضمان نجاح المعالجة.</p>
<h4 id="When-performing-a-bulk-vector-search-how-many-vectors-can-be-specified-at-once-Is-there-a-limit" class="common-anchor-header">عند إجراء بحث جماعي عن المتجهات، كم عدد المتجهات التي يمكن تحديدها دفعة واحدة؟ هل هناك حد أقصى؟</h4><p>نعم، عدد المتجهات التي يمكن تحديدها في البحث الجماعي عن المتجهات محدود بحجم نقل RPC، كما هو محدد في ملف التكوين <code translate="no">milvus.yaml</code>. يتم تحديد هذا الحد بواسطة المعلمة <code translate="no">serverMaxRecvSize</code> الموجودة ضمن قسم الوكيل:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>بشكل افتراضي، يبلغ الحد الأقصى لحجم كل طلب RPC 64 ميغابايت. لذلك، يجب أن يكون الحجم الإجمالي للمتجهات المدخلة، بما في ذلك بيانات أبعادها وبياناتها الوصفية، أقل من هذا الحد لضمان نجاح التنفيذ.</p>
<h4 id="How-can-I-get-all-the-unique-value-of-a-given-scalar-field-from-a-collection" class="common-anchor-header">كيف يمكنني الحصول على جميع القيم الفريدة لحقل سكالي معين من مجموعة؟</h4><p>حاليًا، لا توجد طريقة مباشرة لتحقيق ذلك. كحل بديل، نوصي باستخدام query_iterator لاسترداد جميع القيم لحقل معين، ثم إجراء إزالة التكرار يدويًّا. نخطط لإضافة دعم مباشر لهذه الميزة في Milvus 2.6. مثال على استخدام query_iterator:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># set up iterator</span>
iterator = client.query_iterator(
    collection_name=<span class="hljs-string">&quot;demo_collection&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;target&quot;</span>]
)
<span class="hljs-comment"># do iteration and store target values into value_set </span>
value_set = <span class="hljs-built_in">set</span>()
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    res = iterator.<span class="hljs-built_in">next</span>()
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(res) == <span class="hljs-number">0</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;query iteration finished, close&quot;</span>)
        iterator.close()
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(res)):
        value_set.add(res[i][<span class="hljs-string">&quot;target&quot;</span>])

<span class="hljs-comment"># value_set will contain unique values for target column    </span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-are-the-limitations-of-using-dynamic-fields-For-example-are-there-size-limits-modification-methods-or-indexing-restrictions" class="common-anchor-header">ما هي قيود استخدام الحقول الديناميكية؟ على سبيل المثال، هل هناك حدود للحجم، أو طرق تعديل، أو قيود على الفهرسة؟</h4><p>يتم تمثيل الحقول الديناميكية داخليًا باستخدام حقول JSON، مع حد أقصى للحجم يبلغ 65,536 بايت. وهي تدعم تعديلات upsert، مما يسمح لك بإضافة الحقول أو تحديثها. ومع ذلك، اعتبارًا من Milvus 2.5.1، لا تدعم الحقول الديناميكية الفهرسة. سيتم تقديم دعم لإضافة فهارس لـ JSON في الإصدارات المستقبلية.</p>
<h4 id="Does-Milvus-support-schema-changes" class="common-anchor-header">هل يدعم Milvus تغييرات المخطط؟</h4><p>اعتبارًا من الإصدار 2.5.0 من Milvus، تقتصر تغييرات المخطط على تعديلات محددة، مثل ضبط الخصائص مثل المعلمة <code translate="no">mmap</code>. يمكن للمستخدمين أيضًا تعديل <code translate="no">max_length</code> لحقول varchar و <code translate="no">max_capacity</code> لحقول المصفوفات. ومع ذلك، من المقرر توفير القدرة على إضافة الحقول أو إزالتها من المخططات في الإصدارات المستقبلية، مما يعزز مرونة إدارة المخططات داخل Milvus.</p>
<h4 id="Does-modifying-maxlength-for-VarChar-require-data-reorganization" class="common-anchor-header">هل يتطلب تعديل المعلمة max_length لحقول VarChar إعادة تنظيم البيانات؟</h4><p>لا، لا يتطلب تعديل المعلمة « <code translate="no">max_length</code> » لحقل «VarChar» إعادة تنظيم البيانات، مثل الضغط أو إعادة التنظيم. يعمل هذا التعديل في المقام الأول على تحديث معايير التحقق من صحة أي بيانات جديدة يتم إدراجها في الحقل، دون التأثير على البيانات الموجودة. ونتيجة لذلك، يُعتبر هذا التغيير خفيفًا ولا يفرض عبئًا كبيرًا على النظام.</p>
<h4 id="Still-have-questions" class="common-anchor-header">هل لا تزال لديك أسئلة؟</h4><p>يمكنك:</p>
<ul>
<li>تصفح <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> على GitHub. نرحب بك لطرح الأسئلة ومشاركة الأفكار ومساعدة الآخرين.</li>
<li>انضم إلى <a href="https://discord.com/invite/8uyFbECzPX">قناتنا على Discord</a> للحصول على الدعم والتفاعل مع مجتمعنا مفتوح المصدر.</li>
</ul>
