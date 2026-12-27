---
id: operational_faq.md
summary: اطلع على إجابات الأسئلة الشائعة حول العمليات في Milvus.
title: الأسئلة الشائعة المتعلقة بالتشغيل
---
<h1 id="Operational-FAQ" class="common-anchor-header">الأسئلة الشائعة المتعلقة بالتشغيل<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">ما هو مفوض QueryNode، وما هي مسؤولياته؟</h4><p>عند تحميل مجموعة، يقوم QueryNode بالاشتراك في قنوات DML لتلقي رسائل الإدراج والحذف الواردة من قائمة انتظار الرسائل. ويكون QueryNode الذي يشترك في هذه القنوات، والمعروف باسم "المفوض"، مسؤولاً عن:</p>
<ul>
<li>إدارة المقاطع المتزايدة التي تتطلب ذاكرة إضافية بسبب عمليات الإدراج المستمرة.</li>
<li>استلام رسائل الحذف وتمريرها إلى عقد QueryNode الأخرى التي تحتفظ بالشرائح ذات الصلة.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">كيف يمكن تحديد عقد التفويض لمجموعة ما؟</h4><p>استخدم Birdwatcher.</p>
<p>قم بتثبيت Birdwatcher باتباع <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">هذه الخطوات</a>، ثم قم بتشغيل الأمر التالي:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">ما هي المعلمات التي يمكن تعديلها إذا كان استخدام ذاكرة عقدة الاستعلام غير متوازن؟</h4><p>في بعض الأحيان، تتفاوت ذاكرة عقدة الاستعلام لأن بعضها يعمل كعقد تفويض وتستهلك المزيد من ذاكرة الوصول العشوائي (RAM). إذا كانت ذاكرة عقدة التفويض مرتفعة، فاضبط queryCoord.delegatorMemoryOverloadFactor لتفريغ المقاطع المختومة إلى عقد أخرى وتقليل استخدام ذاكرة الوصول العشوائي (RAM).</p>
<ul>
<li>القيمة الافتراضية هي 0.1.</li>
<li>سيؤدي زيادة هذه القيمة (على سبيل المثال، إلى 0.3 أو أعلى) إلى قيام النظام بتفريغ المزيد من المقاطع المختومة من المفوض المثقل إلى عقد الاستعلام الأخرى، مما يساعد على تحقيق التوازن في استخدام الذاكرة. ويمكنك أيضًا محاولة زيادة القيمة إلى 1، مما يعني أنه لن يتم تحميل أي مقاطع مختومة في عقد المفوضين.</li>
</ul>
<p>إذا كنت لا ترغب في إعادة تشغيل المجموعة، فيمكنك تعديل تكوين milvus باستخدام birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">كيفية تعيين shard_num لمجموعة؟</h4><p>كأفضل ممارسة، بالنسبة لمجموعة تحتوي على متجهات ذات بُعد 768، يُوصى باستخدام شارد واحد على الأقل لكل ~100 مليون متجه. بالنسبة لحالات الاستخدام التي تتطلب كتابة مكثفة، استخدم 4 شاردات لكل ~100 مليون متجه.</p>
<p>على سبيل المثال، إذا كان لديك 100 مليون متجه، فاستخدم 1-4 شاردات. وإذا كان لديك 500 مليون متجه، فاستخدم 5-10 شاردات.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">ماذا لو فشلت في سحب صورة Milvus Docker من Docker Hub؟</h4><p>إذا فشلت في سحب صورة Milvus Docker من Docker Hub، فحاول إضافة مرايا تسجيل أخرى.</p>
<p>يمكن للمستخدمين من الصين القارية إضافة عنوان URL «https://registry.docker-cn.com» إلى مصفوفة registry-mirrors في <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">هل Docker هو الطريقة الوحيدة لتثبيت Milvus وتشغيله؟</h4><p>يُعد Docker طريقة فعالة لنشر Milvus، ولكنه ليس الطريقة الوحيدة. يمكنك أيضًا نشر Milvus من شفرة المصدر. يتطلب ذلك نظام Ubuntu (الإصدار 18.04 أو أعلى) أو CentOS (الإصدار 7 أو أعلى). راجع <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">«بناء Milvus من شفرة المصدر»</a> لمزيد من المعلومات.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">ما هي العوامل الرئيسية التي تؤثر على معدل الاسترجاع؟</h4><p>يتأثر معدل الاسترجاع بشكل أساسي بنوع الفهرس ومعلمات البحث.</p>
<p>بالنسبة لفهرس FLAT، يقوم Milvus بإجراء مسح شامل داخل المجموعة، مع عائد يبلغ 100%.</p>
<p>بالنسبة لمؤشرات IVF، تحدد معلمة nprobe نطاق البحث داخل المجموعة. تؤدي زيادة قيمة nprobe إلى زيادة نسبة المتجهات التي يتم البحث عنها ومعدل الاسترجاع، ولكنها تقلل من أداء الاستعلام.</p>
<p>بالنسبة لمؤشر HNSW، تحدد المعلمة ef نطاق البحث في الرسم البياني. تؤدي زيادة قيمة ef إلى زيادة عدد النقاط التي يتم البحث عنها في الرسم البياني ومعدل الاسترجاع، ولكنها تقلل من أداء الاستعلام.</p>
<p>لمزيد من المعلومات، راجع <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">فهرسة المتجهات</a>.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">لماذا لم تدخل التغييرات التي أجريتها على ملفات التكوين حيز التنفيذ؟</h4><p>لا يدعم Milvus تعديل ملفات التكوين أثناء وقت التشغيل. يجب إعادة تشغيل Milvus Docker حتى تصبح تغييرات ملفات التكوين سارية المفعول.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">كيف أعرف ما إذا كان Milvus قد بدأ بنجاح؟</h4><p>إذا تم تشغيل Milvus باستخدام Docker Compose، فقم بتشغيل الأمر <code translate="no">docker ps</code> لمراقبة عدد حاويات Docker قيد التشغيل والتحقق من بدء تشغيل خدمات Milvus بشكل صحيح.</p>
<p>بالنسبة لـ Milvus المستقل، يجب أن تتمكن من ملاحظة ما لا يقل عن ثلاث حاويات Docker قيد التشغيل، إحداها هي خدمة Milvus والأخريان هما خدمة إدارة etcd وخدمة التخزين. لمزيد من المعلومات، راجع <a href="/docs/ar/v2.6.x/install_standalone-docker.md">تثبيت Milvus المستقل</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">لماذا يختلف الوقت في ملفات السجل عن وقت النظام؟</h4><p>عادةً ما يرجع الفارق الزمني إلى أن الجهاز المضيف لا يستخدم التوقيت العالمي المنسق (UTC).</p>
<p>تستخدم ملفات السجل داخل صورة Docker التوقيت العالمي المنسق (UTC) بشكل افتراضي. إذا كان الجهاز المضيف لا يستخدم التوقيت العالمي المنسق (UTC)، فقد تحدث هذه المشكلة.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">كيف أعرف ما إذا كانت وحدة المعالجة المركزية (CPU) الخاصة بي تدعم Milvus؟</h4><p>تعتمد عمليات الحوسبة في Milvus على دعم وحدة المعالجة المركزية لمجموعة تعليمات التمديد SIMD (تعليمة واحدة، بيانات متعددة). يعد دعم وحدة المعالجة المركزية لمجموعة تعليمات التمديد SIMD أمرًا بالغ الأهمية لإنشاء الفهرس والبحث عن تشابه المتجهات داخل Milvus. تأكد من أن وحدة المعالجة المركزية تدعم مجموعة تعليمات SIMD واحدة على الأقل من المجموعات التالية:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>قم بتشغيل الأمر lscpu للتحقق مما إذا كانت وحدة المعالجة المركزية (CPU) الخاصة بك تدعم مجموعات تعليمات SIMD المذكورة أعلاه:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">لماذا يعرض Milvus رسالة " <code translate="no">illegal instruction</code> " أثناء بدء التشغيل؟</h4><p>يتطلب Milvus أن تدعم وحدة المعالجة المركزية (CPU) مجموعة تعليمات SIMD: SSE4.2 أو AVX أو AVX2 أو AVX512. يجب أن تدعم وحدة المعالجة المركزية (CPU) واحدة على الأقل من هذه المجموعات لضمان تشغيل Milvus بشكل طبيعي. يشير ظهور خطأ " <code translate="no">illegal instruction</code> " أثناء بدء التشغيل إلى أن وحدة المعالجة المركزية (CPU) لا تدعم أيًا من مجموعات التعليمات الأربع المذكورة أعلاه.</p>
<p>انظر <a href="/docs/ar/v2.6.x/prerequisite-docker.md">دعم وحدة المعالجة المركزية لمجموعة تعليمات SIMD</a>.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">هل يمكنني تثبيت Milvus على نظام Windows؟</h4><p>نعم. يمكنك تثبيت Milvus على نظام Windows إما عن طريق التجميع من شفرة المصدر أو من حزمة ثنائية.</p>
<p>انظر <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">«تشغيل Milvus على نظام Windows</a> » لمعرفة كيفية تثبيت Milvus على نظام Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">ظهرت لي رسالة خطأ عند تثبيت pymilvus على نظام ويندوز. ماذا عليّ أن أفعل؟</h4><p>يرجى محاولة استخدام الأمر التالي لتحديث pymilvus إلى أحدث إصدار.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">هل يمكنني نشر Milvus في حالة انقطاع الاتصال بالإنترنت؟</h4><p>نعم. يمكنك تثبيت Milvus في بيئة غير متصلة بالإنترنت. راجع " <a href="/docs/ar/v2.6.x/install_offline-helm.md">تثبيت Milvus دون اتصال بالإنترنت</a> " لمزيد من المعلومات.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">أين يمكنني العثور على السجلات التي ينشئها Milvus؟</h4><p>يتم إخراج سجل Milvus إلى stout (الإخراج القياسي) و stderr (الخطأ القياسي) بشكل افتراضي، ولكننا نوصي بشدة بإعادة توجيه السجل إلى وحدة تخزين دائمة في بيئة الإنتاج. للقيام بذلك، قم بتحديث <code translate="no">log.file.rootPath</code> في <strong>ملف milvus.yaml</strong>. وإذا قمت بنشر Milvus باستخدام مخطط <code translate="no">milvus-helm</code> ، فستحتاج أيضًا إلى تمكين استمرارية السجل أولاً عبر <code translate="no">--set log.persistence.enabled=true</code>.</p>
<p>إذا لم تقم بتغيير التكوين، فيمكن أن يساعدك أيضًا استخدام kubectl logs <pod-name> أو docker logs CONTAINER في العثور على السجل.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">هل يمكنني إنشاء فهرس لمقطع قبل إدخال البيانات فيه؟</h4><p>نعم، يمكنك ذلك. لكننا نوصي بإدراج البيانات على دفعات، بحيث لا يتجاوز حجم كل دفعة 256 ميغابايت، قبل فهرسة كل مقطع.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">هل يمكنني مشاركة مثيل etcd بين عدة مثيلات Milvus؟</h4><p>نعم، يمكنك مشاركة مثيل etcd بين عدة مثيلات Milvus. للقيام بذلك، تحتاج إلى تغيير <code translate="no">etcd.rootPath</code> إلى قيمة منفصلة لكل مثيل Milvus في ملفات التكوين الخاصة بكل منها قبل بدء تشغيلها.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">هل يمكنني مشاركة مثيل Pulsar بين عدة مثيلات Milvus؟</h4><p>نعم، يمكنك مشاركة مثيل Pulsar بين عدة مثيلات Milvus. للقيام بذلك، يمكنك</p>
<ul>
<li>إذا تم تمكين الاستخدام المتعدد (multi-tenancy) على مثيل Pulsar الخاص بك، ففكر في تخصيص مستأجر أو مساحة أسماء منفصلة لكل مثيل من مثيلات Milvus. للقيام بذلك، تحتاج إلى تغيير <code translate="no">pulsar.tenant</code> أو <code translate="no">pulsar.namespace</code> في ملفات التكوين الخاصة بمثيلات Milvus الخاصة بك إلى قيمة فريدة لكل منها قبل بدء تشغيلها.</li>
<li>إذا كنت لا تخطط لتمكين الاستخدام المتعدد على مثيل Pulsar الخاص بك، ففكر في تغيير <code translate="no">msgChannel.chanNamePrefix.cluster</code> في ملفات التكوين الخاصة بمثيلات Milvus الخاصة بك إلى قيمة فريدة لكل منها قبل بدء تشغيلها.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">هل يمكنني مشاركة مثيل MinIO بين عدة مثيلات Milvus؟</h4><p>نعم، يمكنك مشاركة مثيل MinIO بين عدة مثيلات Milvus. للقيام بذلك، تحتاج إلى تغيير <code translate="no">minio.rootPath</code> إلى قيمة فريدة لكل مثيل Milvus في ملفات التكوين الخاصة بكل منها قبل بدء تشغيلها.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">كيف أتعامل مع رسالة الخطأ " <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>"؟</h4><p>تشير رسالة الخطأ <code translate="no">Illegal uri [example.db]</code> إلى أنك تحاول الاتصال بـ Milvus Lite باستخدام إصدار أقدم من PyMilvus لا يدعم هذا النوع من الاتصال. لحل هذه المشكلة، قم بترقية تثبيت PyMilvus إلى الإصدار 2.4.2 على الأقل، والذي يتضمن دعمًا للاتصال بـ Milvus Lite.</p>
<p>يمكنك ترقية PyMilvus باستخدام الأمر التالي:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">لماذا أحصل على نتائج أقل من " <code translate="no">limit</code> " التي حددتها في بحثي/استعلامي؟</h4><p>هناك عدة أسباب قد تجعلك تحصل على نتائج أقل من الحد الأقصى لعدد الكيانات ( <code translate="no">limit</code> ) الذي حددته:</p>
<ul>
<li><p><strong>البيانات المحدودة</strong>: قد لا تحتوي المجموعة على كيانات كافية لتلبية الحد الذي طلبته. إذا كان العدد الإجمالي للكيانات في المجموعة أقل من الحد، فستحصل بطبيعة الحال على نتائج أقل.</p></li>
<li><p><strong>المفاتيح الأساسية المكررة</strong>: قد تحتوي نتائج البحث أو الاستعلام على مفاتيح أساسية مميزة أقل مما هو مطلوب عندما تشترك عدة كيانات في مفتاح واحد. راجع <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">كيف يمكنني تحديد الكيانات ذات المفاتيح الأساسية المكررة؟</a>.</p></li>
<li><p><strong>عدم كفاية التطابقات</strong>: قد تكون تعبيرات تصفية البحث صارمة للغاية، مما يؤدي إلى وجود عدد أقل من الكيانات التي تستوفي عتبة التشابه. إذا كانت الشروط المحددة للبحث مقيدة للغاية، فلن تتطابق كيانات كافية، مما يؤدي إلى الحصول على نتائج أقل من المتوقع.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">كيف يمكنني تحديد الكيانات ذات المفاتيح الأساسية المكررة؟</h4><p>قد تتجاهل نتائج الاستعلام والبحث المتجه الكيانات التي تشترك في مفتاح أساسي واحد. وقد يؤدي زيادة حد البحث أو تصفح نتائج الاستعلام باستخدام مكرر الاستعلام إلى عدم اكتشاف السجلات المكررة.</p>
<p>لإجراء تدقيق على مستوى المجموعة بأكملها، استخدم <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">موصل Milvus Spark</a> متوافقًا. أولاً، اختبر عملية المسح باستخدام نفس إصدار Milvus وإصدار الموصل وتكوين التخزين. أدخل صفين يشتركان في مفتاح أساسي ويختلفان في حقل آخر، وتأكد من أن عملية المسح تعرض كلا الصفين.</p>
<p>قم بمسح المجموعة المستهدفة إلى إطار بيانات Spark (DataFrame). قم بتجميع الصفوف حسب المفتاح الأساسي، واحتفظ بالمفاتيح التي يزيد عددها عن واحد، وقم بدمج تلك المفاتيح مرة أخرى في نفس إطار البيانات لاسترداد الصفوف المطابقة. إذا لم تتمكن من التحقق من أن عملية المسح تغطي السجلات التي تريد تدقيقها، فاعتبر النتائج جردًا جزئيًا.</p>
<p>للاطلاع على أمثلة التكامل، راجع <a href="/docs/ar/v2.6.x/integrate_with_spark.md">«استخدام Apache Spark مع Milvus</a>».</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. ما سبب حدوث هذا وكيف يمكن حله؟</h4><p>يحدث هذا الخطأ عند محاولة استخدام Milvus Lite على نظام تشغيل Windows. تم تصميم Milvus Lite في المقام الأول لبيئات Linux وقد لا يدعم نظام Windows بشكل أصلي.</p>
<p>الحل هو استخدام بيئة Linux:</p>
<ul>
<li>استخدم نظام تشغيل قائم على Linux أو جهازًا افتراضيًا لتشغيل Milvus Lite.</li>
<li>سيضمن هذا النهج التوافق مع تبعيات المكتبة ووظائفها.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">ما هي أخطاء «الطول يتجاوز الحد الأقصى» في Milvus، وكيف يمكن فهمها ومعالجتها؟</h4><p>تحدث أخطاء «الطول يتجاوز الحد الأقصى» في Milvus عندما يتجاوز حجم عنصر البيانات الحد الأقصى المسموح به لمجموعة أو حقل. فيما يلي بعض الأمثلة والتفسيرات:</p>
<ul>
<li><p>خطأ في حقل JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>خطأ طول السلسلة: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>خطأ في حقل VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>لفهم هذه الأخطاء ومعالجتها:</p>
<ul>
<li>يجب أن تعلم أن <code translate="no">len(str)</code> في لغة Python تمثل عدد الأحرف، وليس الحجم بالبايت.</li>
<li>بالنسبة لأنواع البيانات القائمة على السلاسل مثل VARCHAR و JSON، استخدم <code translate="no">len(bytes(str, encoding='utf-8'))</code> لتحديد الحجم الفعلي بالبايت، وهو ما يستخدمه Milvus لـ "max-length".</li>
</ul>
<p>مثال في لغة Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. ما سبب هذا الخطأ وكيف يمكن حله؟</h4><p>يشير هذا الخطأ إلى أنك تحاول الاتصال بـ Milvus Lite باستخدام إصدار أقدم من pymilvus لا يدعمه. لحل هذه المشكلة، قم بترقية تثبيت pymilvus إلى الإصدار 2.4.2 على الأقل. يدعم هذا الإصدار الاتصال بـ Milvus Lite. للترقية، استخدم الأمر التالي:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">هل لا تزال لديك أسئلة؟</h4><p>يمكنك:</p>
<ul>
<li>تصفح <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> على GitHub. لا تتردد في طرح الأسئلة ومشاركة الأفكار ومساعدة الآخرين.</li>
<li>انضم إلى <a href="https://discuss.milvus.io/">منتدى Milvus</a> أو <a href="https://discord.com/invite/8uyFbECzPX">قناة Discord</a> للحصول على الدعم والتفاعل مع مجتمعنا مفتوح المصدر.</li>
</ul>
