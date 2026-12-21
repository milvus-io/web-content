---
id: troubleshooting.md
summary: >-
  تشخيص وحل الأخطاء الشائعة المتعلقة بـ Milvus 3.0، مثل أخطاء التمهيد، و
  Woodpecker WAL، و StreamingNode، والذاكرة/mmap، و RBAC، و etcd، و MinIO،
  وواجهة برمجة التطبيقات (API).
title: استكشاف الأخطاء وإصلاحها
---
<h1 id="Troubleshooting" class="common-anchor-header">استكشاف الأخطاء وإصلاحها<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>تسرد هذه الصفحة المشكلات الشائعة التي تحدث عند نشر وتشغيل Milvus، إلى جانب أوامر التشخيص ومفاتيح التكوين التي تم التحقق منها ومراجع رموز الأخطاء. تنقسم المشكلات الواردة في هذه الصفحة إلى الفئات التالية:</p>
<ul>
<li><a href="#boot-issues">مشكلات التمهيد</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">مشكلات Woodpecker WAL وStreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">ضبط الذاكرة و OOM و mmap</a></li>
<li><a href="#authentication-and-rbac-issues">مشكلات المصادقة ونظام RBAC</a></li>
<li><a href="#runtime-issues">مشاكل وقت التشغيل</a></li>
<li><a href="#api-issues">مشاكل واجهة برمجة التطبيقات (API)</a></li>
<li><a href="#etcd-crash-issues">مشاكل تعطل etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">اتصال MinIO وتخزين الكائنات</a></li>
<li><a href="#common-error-codes">رموز الأخطاء الشائعة</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">مشاكل التمهيد<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>عادةً ما تكون أخطاء التمهيد خطيرة وتؤدي إلى خروج حاوية Milvus أو pod أثناء التهيئة. افحص سجلات بدء التشغيل أولاً:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">أذونات وحدة تخزين الحاوية غير الجذرية<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>تعمل صور حاويات Milvus 3.0 كمستخدم غير جذر <code translate="no">milvus:milvus</code> وتكتب الحالة المحلية تحت <code translate="no">/var/lib/milvus</code> (بما في ذلك <code translate="no">localStorage.path</code> ، الذي يكون افتراضيًا <code translate="no">/var/lib/milvus/data/</code>). يفشل التشغيل مع ظهور الخطأ <code translate="no">permission denied</code> إذا كان دليل المضيف المربوط أو PersistentVolume مملوكًا لـ <code translate="no">root</code> دون حق الوصول للكتابة لمستخدم الحاوية.</p>
<p>لحل أخطاء أذونات وحدة التخزين:</p>
<ol>
<li><p>بالنسبة لعمليات التثبيت المرتبطة في Docker، امنح الملكية أو أذونات الكتابة على دلائل بيانات المضيف قبل بدء تشغيل Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.7
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>بالنسبة لعمليات نشر Kubernetes Helm، قم بتعيين <code translate="no">securityContext.fsGroup</code> (و <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code> إذا تطلبت سياسة المجموعة الخاصة بك ذلك) في <code translate="no">values.yaml</code> بحيث تكون وحدات التخزين الدائمة (PersistentVolumes) المثبتة قابلة للكتابة بواسطة عملية <code translate="no">milvus</code>.</p></li>
<li><p>تأكد من أن <code translate="no">localStorage.path</code> هو مسار <strong>مطلق</strong> لنظام الملفات (انظر <a href="/docs/ar/configure_localstorage.md">التكوينات المتعلقة بـ localStorage</a>). يرفض Milvus التشغيل إذا كان <code translate="no">localStorage.path</code> فارغًا أو نسبيًا.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">عدم تطابق مصادقة etcd عند بدء التشغيل<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>في Milvus 3.0، يكون <code translate="no">etcd.auth.enabled</code> افتراضيًا هو <code translate="no">true</code> ، مع تعيين <code translate="no">etcd.auth.userName</code> و <code translate="no">etcd.auth.password</code> افتراضيًا إلى <code translate="no">etcdadmin</code> (انظر <a href="/docs/ar/configure_etcd.md">التكوينات المتعلقة بـ etcd</a>). إذا قمت بتشغيل Milvus على مجموعة etcd خارجية دون تمكين المصادقة، أو قمت بمسح بيانات الاعتماد بينما يظل <code translate="no">etcd.auth.enabled</code> هو <code translate="no">true</code> ، فسيفشل التشغيل أو سيحدث خطأ فادح مع ظهور الرسالة التالية:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>لحل هذه المشكلة:</p>
<ul>
<li>إذا كانت مجموعة etcd الخارجية لا تفرض المصادقة، فقم بتعيين <code translate="no">etcd.auth.enabled: false</code> في <code translate="no">user.yaml</code> أو <code translate="no">milvus.yaml</code>.</li>
<li>إذا كانت مجموعة etcd الخارجية تفرض المصادقة، فقم بتكوين قيم <code translate="no">etcd.auth.userName</code> و <code translate="no">etcd.auth.password</code> المتطابقة (أو متغيرات البيئة <code translate="no">etcd_auth_userName</code> و <code translate="no">etcd_auth_password</code>).</li>
<li>لا يدعم etcd المدمج (<code translate="no">etcd.use.embed: true</code>) المصادقة؛ يقوم Milvus تلقائيًا بتعطيل <code translate="no">etcd.auth.enabled</code> مع تسجيل تحذير في السجل عندما يكون etcd المدمج نشطًا.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">مشكلات Woodpecker WAL وStreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>يستخدم Milvus 3.x <a href="/docs/ar/woodpecker.md">Woodpecker</a> كسجل الكتابة المسبقة (WAL) الافتراضي الخاص بالسحابة، و <code translate="no">streamingNode</code> لتقديم عمليات القراءة الإضافية وقراءة النهاية. راجع <a href="/docs/ar/mqtype-overview.md">نظرة عامة على قائمة انتظار الرسائل</a> <a href="/docs/ar/configure_streamingnode.md">والتكوينات المتعلقة بـ streamingNode</a> للحصول على تفاصيل حول البنية والمعلمات.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">رفض التخزين المحلي لـ Woodpecker في وضع الكتلة<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>لا يمكن لعمليات النشر الموزعة (المجمعة) مشاركة نظام ملفات محلي عبر العقد. يؤدي بدء نشر المجموعة باستخدام <code translate="no">woodpecker.storage.type: local</code> إلى حدوث حالة ذعر عند بدء التشغيل مع ظهور الرسالة التالية:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>لإصلاح هذا الخطأ:</p>
<ul>
<li>قم بتعيين <code translate="no">woodpecker.storage.type: minio</code> (الافتراضي، المدعوم بتخزين الكائنات S3/MinIO) أو <code translate="no">woodpecker.storage.type: service</code> (وحدات pod مخصصة لتخزين سجلات Woodpecker) لعمليات النشر الموزعة.</li>
<li>بالنسبة لعمليات النشر المستقلة التي تستخدم <code translate="no">woodpecker.storage.type: local</code> ، اترك <code translate="no">woodpecker.storage.rootPath: default</code> (الذي يُحل إلى <code translate="no">&lt;localStorage.path&gt;/wp</code>) أو قم بإنشاء أي دليل مخصص مسبقًا قبل بدء التشغيل.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">مهلة الكتابة في Woodpecker وحدود حجم الرسائل<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>في حالة انتهاء مهلة الكتابة أو فشلها أثناء إضافة WAL:</p>
<ul>
<li>تحقق من حدود الالتزام الجماعي من جانب العميل: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (الافتراضي <code translate="no">2000000</code> بايت / 2 ميغابايت) يحدد الحد الأقصى للحمولة الإجمالية لدفعة واحدة مدمجة من عمليات إضافة WAL، و <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (الافتراضي <code translate="no">1000</code>) يحدد الحد الأقصى لعدد عمليات الإضافة التي قد تحتوي عليها. يتم مسح الدفعة كطلب واحد بمجرد الوصول إلى أي من الحدين.</li>
<li>في وضع الخدمة، تحقق من حالة بود مخزن سجلات Woodpecker، وإمكانية الوصول إلى etcd (<code translate="no">woodpecker.meta.type: etcd</code>)، وإعدادات مهلة العميل (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code> ، القيمة الافتراضية <code translate="no">2s</code> ؛ <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code> ، القيمة الافتراضية <code translate="no">2s</code> ؛ <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code> ، القيمة الافتراضية <code translate="no">3</code>).</li>
<li>افحص ضغط ضغط مخزن السجلات في حالة زيادة سعة التخزين أو فشل عمليات الضغط (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code> ، الافتراضي <code translate="no">300s</code> ؛ <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code> ، الافتراضي <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">توقف اتصال StreamingNode وتوقف علامات الوقت<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>تشير الأخطاء مثل الرمز <code translate="no">11</code> (<code translate="no">time tick long delay</code>) أو <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) إلى أن <code translate="no">streamingNode</code> لا يمكنه الإضافة إلى WAL أو تقدم طوابع وقت القناة:</p>
<ol>
<li>تحقق من سجلات حاويات <code translate="no">streamingNode</code> وتأكد من إمكانية الوصول إلى المنفذ <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) من حاويات Proxy و QueryNode.</li>
<li>تحقق من أن حدود رسائل gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> و <code translate="no">streamingNode.grpc.serverMaxSendSize</code> ، وكلاهما افتراضيًا يبلغ <code translate="no">268435456</code> بايت / 256 MiB) تتوافق مع حمل العمل وإعدادات الوكيل.</li>
<li>تحقق من حالة موازن WAL في السجلات وراجع معلمات <code translate="no">streaming.walBalancer.*</code> (انظر <a href="/docs/ar/configure_streaming.md">التكوينات المتعلقة بالبث</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">ضبط الذاكرة و OOM و mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>تحدث حالات الإنهاء بسبب نفاد الذاكرة (<code translate="no">OOMKilled</code> في Kubernetes)، أو رمز الخطأ <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>)، أو رمز الخطأ <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) عندما تتجاوز المجموعات المحملة ذاكرة الوصول العشوائي (RAM) المتاحة في QueryNode أو DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">تمكين تعيين الذاكرة (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>في Milvus 3.0، يتم تعيين القيم الافتراضية لـ <code translate="no">queryNode.mmap.vectorField</code> و <code translate="no">queryNode.mmap.jsonShredding</code> إلى <code translate="no">true</code> ، بينما يتم تعيين القيم الافتراضية لـ <code translate="no">queryNode.mmap.vectorIndex</code> و <code translate="no">queryNode.mmap.scalarField</code> و <code translate="no">queryNode.mmap.scalarIndex</code> و <code translate="no">queryNode.mmap.growingMmapEnabled</code> إلى <code translate="no">false</code> (انظر <a href="/docs/ar/configure_querynode.md">«التكوينات المتعلقة بـ queryNode»</a> <a href="/docs/ar/mmap.md">و«استخدام mmap»</a>).</p>
<p>لتقليل استهلاك ذاكرة الوصول العشوائي (RAM) لـ QueryNode:</p>
<ul>
<li>قم بتمكين mmap لأنواع البيانات الإضافية في <code translate="no">milvus.yaml</code> (أو لكل مجموعة/حقل عبر خصائص المجموعة):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (يقلل من ذاكرة الوصول العشوائي (RAM) للقطاعات المتنامية على حساب زيادة زمن استجابة الاستعلام على البيانات غير المختومة)</li>
</ul></li>
<li>راقب سعة القرص المحلي على عقد الاستعلام عند تمكين mmap: القيمة الافتراضية لـ <code translate="no">queryNode.maxDiskUsagePercentage</code> هي <code translate="no">95</code> ، والقيمة الافتراضية لـ <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> هي <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">حالات الرفض المتعلقة بالحصة وحماية الذاكرة<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>في Milvus 3.0، تكون القيم الافتراضية لـ <code translate="no">quotaAndLimits.enabled</code> و <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> هي <code translate="no">true</code> (انظر <a href="/docs/ar/configure_quotaandlimits.md">التكوينات المتعلقة بـ quotaAndLimits</a>):</p>
<ul>
<li>يتم تقييد عمليات الكتابة عندما يتجاوز استخدام ذاكرة DataNode أو QueryNode قيمة <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) ويتم رفضها برمز <code translate="no">3</code> أو <code translate="no">9</code> عند تجاوز <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>يتم رفض طلبات الإدراج الفردي أو الإدراج والتحديث التي يزيد حجمها عن <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (الافتراضي <code translate="no">-1</code> ، مما يعني عدم وجود حد للحجم؛ انظر <a href="/docs/ar/configure_quotaandlimits.md">التكوينات المتعلقة بـ quotaAndLimits</a>) أو <code translate="no">proxy.grpc.serverMaxRecvSize</code> (الافتراضي <code translate="no">134217728</code> بايت / 128 ميغابايت؛ انظر <a href="/docs/ar/configure_proxy.md">التكوينات المتعلقة بالوكيل</a>). في عمليات نشر Milvus 3.0 الافتراضية، يُعد <code translate="no">proxy.grpc.serverMaxRecvSize</code> الحد الأقصى الفعلي لكل طلب. قم بتقسيم عمليات التحميل الكبيرة إلى دفعات أصغر أو استخدم الاستيراد المجمع.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">مشكلات المصادقة ونظام RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>انظر <a href="/docs/ar/authenticate.md">«المصادقة على وصول المستخدم</a> » <a href="/docs/ar/rbac.md">و«تمكين RBAC»</a> للحصول على تفاصيل الإعداد.</p>
<ul>
<li><strong>تفشل طلبات العميل مع الرمز <code translate="no">1400</code> (<code translate="no">not authenticated</code>) أو <code translate="no">1800</code> (<code translate="no">user hasn't authenticated</code>):</strong> عندما يكون <code translate="no">common.security.authorizationEnabled</code> هو <code translate="no">true</code> (الافتراضي <code translate="no">false</code> ؛ انظر <a href="/docs/ar/configure_common.md">التكوينات ذات الصلة الشائعة</a>)، قم بتوفير <code translate="no">token</code> (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) صالح عند تهيئة <code translate="no">MilvusClient</code>. كلمة مرور الجذر المدمجة تكون افتراضيًا <code translate="no">common.security.defaultRootPassword</code> (<code translate="no">Milvus</code>) حتى يتم تغييرها.</li>
<li><strong>تفشل طلبات العميل مع الرمز <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> تحقق من أن المستخدم قد تم تعيين دور له مع امتيازات المجموعة أو قاعدة البيانات أو المجموعة المطلوبة. تحقق من <code translate="no">common.security.enablePublicPrivilege</code> (الافتراضي <code translate="no">true</code>) في حالة الاعتماد على منح الأدوار العامة.</li>
<li><strong>تُرجع نقاط نهاية الإدارة على المنفذ <code translate="no">9091</code> <code translate="no">401</code> أو <code translate="no">403</code>:</strong> عندما يكون <code translate="no">common.security.adminAuthEnabled</code> هو <code translate="no">true</code> (الافتراضي <code translate="no">false</code>)، فإن <code translate="no">/management/*</code> و <code translate="no">/log/level</code> و <code translate="no">/eventlog</code> و <code translate="no">/debug/pprof/*</code> ووحدة التحكم على الويب تتطلب مصادقة HTTP الأساسية على النحو التالي: <code translate="no">root</code> ، ويجب أن تتضمن الطلبات التي لا تحتوي على رؤوس <code translate="no">Origin</code> أو Fetch Metadata ما يلي: <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">مشكلات وقت التشغيل<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>قد تؤدي الأخطاء التي تحدث أثناء وقت التشغيل إلى تدهور أداء الاستعلامات أو انقطاع الخدمة. قبل إجراء تغييرات على المجموعة:</p>
<ol>
<li>تحقق من توافق الإصدارات بين خادم Milvus وعميل SDK الخاص بك.</li>
<li>تحقق من حالة المجموعة والمكونات باستخدام <a href="/docs/ar/milvus-webui.md">واجهة المستخدم على الويب لـ Milvus</a> أو <a href="/docs/ar/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>افحص سجلات المنسق والعامل بحثًا عن أخطاء مثل انقطاع اتصال العقدة (<code translate="no">902</code>)، أو عدم توفر القناة (<code translate="no">503</code>)، أو تجاوز سعة القرص (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">مشكلات واجهة برمجة التطبيقات (API)<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>تحدث أخطاء واجهة برمجة التطبيقات (API) أثناء استدعاءات RPC أو RESTful بين عميلك ووكيل Milvus، ويتم إرجاعها بشكل متزامن أو غير متزامن.</p>
<p>في <code translate="no">pymilvus</code> ، يعرض <code translate="no">MilvusException</code> ثلاثة حقول مباشرةً من الخادم <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: رمز خطأ Milvus رقمي (انظر <a href="#common-error-codes">رموز الأخطاء الشائعة</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> عندما يصنف الخادم الفشل على أنه إدخال غير صالح من المتصل (قم بإصلاح الطلب بدلاً من إعادة المحاولة).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> حيث قد تنجح إعادة محاولة نفس الطلب مع التراجع.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">مشكلات تعطل etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. بود etcd معلق<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>تستخدم مجموعة etcd PVC بشكل افتراضي. تأكد من تكوين <code translate="no">StorageClass</code> صالح مسبقًا في مجموعة Kubernetes الخاصة بك ومن إمكانية ربط وحدات التخزين.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. تعطل بود etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>عندما يتعطل بود etcd مع ظهور الخطأ <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> ، قم بتسجيل الدخول إلى البود وحذف الملف <code translate="no">/bitnami/etcd/data/member_id</code>.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. استمرار تعطل عدة وحدات pod بينما لا يزال <code translate="no">etcd-0</code> قيد التشغيل<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>قم بتشغيل الأوامر التالية إذا استمرت عدة وحدات etcd في التعطل بينما لا يزال <code translate="no">etcd-0</code> يعمل بشكل سليم:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. تعطل جميع وحدات pod<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>عندما تتعطل جميع وحدات etcd، انسخ ملف <code translate="no">/bitnami/etcd/data/member/snap/db</code> واستخدم <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> لفحص قاعدة البيانات ونسخها احتياطيًا.</p>
<p>يتم تخزين جميع بيانات Milvus الوصفية في دلو <code translate="no">key</code>. قم بعمل نسخة احتياطية من البيانات الموجودة في هذا الدلو (لا يلزم عمل نسخة احتياطية للمفاتيح الموجودة تحت البادئة <code translate="no">by-dev/meta/session</code> ) وأعد تعيين StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">اتصال MinIO وتخزين الكائنات<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>تظهر أخطاء تخزين الكائنات عادةً على شكل الرموز <code translate="no">1001</code> (<code translate="no">IO failed</code>)، و <code translate="no">1005</code> (<code translate="no">permission denied</code>)، و <code translate="no">1006</code> (<code translate="no">bucket not found</code>)، أو <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). تحقق من الإعدادات التالية في <code translate="no">milvus.yaml</code> (انظر <a href="/docs/ar/configure_minio.md">التكوينات المتعلقة بـ minio</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> و <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> يُعيَّن افتراضيًّا على <code translate="no">localhost:9000</code> (يتم تجاوزه بواسطة متغير البيئة <code translate="no">MINIO_ADDRESS</code> ). تحقق من تحليل DNS وإمكانية الوصول إلى المنفذ من كل بود من DataNode وQueryNode وStreamingNode.</li>
<li><strong>بيانات الاعتماد وIAM:</strong> تحقق من <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (أو <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>)، أو قم بتعيين <code translate="no">minio.useIAM: true</code> باستخدام <code translate="no">minio.cloudProvider</code> المطابق (<code translate="no">aws</code> ، <code translate="no">gcp</code> ، أو <code translate="no">aliyun</code>).</li>
<li><strong>TLS والمخزن:</strong> تأكد من أن <code translate="no">minio.useSSL</code> (الافتراضي <code translate="no">false</code>) و <code translate="no">minio.ssl.tlsCACert</code> يتطابقان مع نقطة نهاية مخزن الكائنات لديك، وتحقق من وجود <code translate="no">minio.bucketName</code> (الافتراضي <code translate="no">a-bucket</code>) ومن إمكانية الكتابة إليه باستخدام بيانات الاعتماد المُعدة.</li>
<li><strong>فترات الانتظار:</strong> إذا انتهت فترة الانتظار لعمليات تحميل المقاطع الكبيرة أو استدعاءات <code translate="no">ListObjects</code> في ظل زمن انتقال مرتفع، فافحص <code translate="no">minio.requestTimeoutMs</code> (الافتراضي <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">رموز الأخطاء الشائعة<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>يسرد الجدول أدناه رموز أخطاء خادم Milvus 3.0 الشائعة التي تم التحقق منها من <code translate="no">pkg/util/merr/errors.go</code>. استخدم <code translate="no">retriable</code> و <code translate="no">is_input_error</code> لتحديد ما إذا كنت ستعيد المحاولة مع التراجع (backoff) أو إصلاح الطلب/التكوين:</p>
<table>
<thead>
<tr><th style="text-align:right">الرمز</th><th>اسم الخطأ</th><th style="text-align:center">قابل لإعادة المحاولة</th><th>السبب والإجراء الموصى به</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">لا</td><td>تم إكمال العملية بنجاح.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">نعم</td><td>لا تزال الخدمة قيد التهيئة؛ انتظر اختبارات الجاهزية وأعد المحاولة.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">نعم</td><td>المكون المستهدف غير قابل للوصول مؤقتًا؛ تحقق من حالة الوحدة وأعد المحاولة.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">لا</td><td>تم تجاوز حد الذاكرة في DataNode أو QueryNode؛ قم بتمكين mmap، أو تحرير المجموعات غير المستخدمة، أو توسيع سعة الذاكرة.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">نعم</td><td>قائمة انتظار الطلبات المتزامنة ممتلئة؛ قم بتطبيق تأخير العميل أو قم بتوسيع نطاق نسخ Proxy/QueryNode المتماثلة.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">لا</td><td>تم تجاوز حصة القرص أو حد القرص المحلي؛ تحقق من <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> ومساحة وحدة التخزين المحلية.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">نعم</td><td>تم تقييد الطلب بواسطة محدد الحصة/المعدل؛ قم بالتأخير وتحقق من إعدادات <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">لا</td><td>تم الوصول إلى الحد الأقصى للحصة الثابتة أو حد الرفض القسري (على سبيل المثال، الحد الأقصى للذاكرة أو حصة القرص)؛ افحص <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">لا</td><td>تم تجاوز تأخير وحدة الوقت لـ WAL <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (القيمة الافتراضية <code translate="no">1200</code> ثانية)؛ تحقق من حالة Woodpecker/MQ و StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">نعم</td><td>موارد الكتلة غير كافية للعملية المطلوبة؛ قم بتوسيع نطاق العقد العاملة أو أعد المحاولة بعد انخفاض الحمل.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">لا</td><td>المجموعة غير موجودة في قاعدة البيانات المحددة؛ تحقق من أسماء المجموعة وقاعدة البيانات.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">لا</td><td>لم يتم تحميل المجموعة في الذاكرة؛ استدعِ <code translate="no">load_collection()</code> قبل البحث أو الاستعلام.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">لا</td><td>تم تجاوز الحد الأقصى لعدد المجموعات؛ قم بحذف المجموعات غير المستخدمة أو تعديل الحدود.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">نعم</td><td>لا يزال تحميل المجموعة جاريًا أو متدهورًا جزئيًا؛ انتظر حتى يكتمل التحميل ثم أعد المحاولة.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">لا</td><td>تعريف مخطط غير صالح (على سبيل المثال، تجاوز <code translate="no">proxy.maxFieldNum</code> الافتراضي <code translate="no">256</code> أو <code translate="no">proxy.maxVectorFieldNum</code> الافتراضي <code translate="no">10</code>).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">لا</td><td>لا تتطابق بيانات الإدخال مع مخطط المجموعة؛ قم بمواءمة أسماء الحقول وأنواعها وأبعادها.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">لا</td><td>القسم غير موجود في المجموعة؛ تحقق من اسم القسم.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">لا</td><td>مجموعة الموارد المحددة غير موجودة؛ قم بإنشائها أو تحقق من الاسم.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">لا</td><td>القناة غير متاحة على StreamingNode/QueryNode؛ تحقق من حالة StreamingNode وWAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">نعم</td><td>توقف تقدم القناة <code translate="no">tSafe</code> ؛ افحص تأخر الاستهلاك في StreamingNode وWAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">لا</td><td>فشل QueryNode في تحميل مقطع؛ افحص سجلات QueryNode بحثًا عن أخطاء تتعلق بتخزين الكائنات أو تلف الفهرس.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">لا</td><td>كان QueryNode يفتقر إلى موارد الذاكرة أو القرص أو وحدة معالجة الرسومات (GPU) لتحميل مقطع؛ قم بتمكين mmap أو أضف سعة.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">لا</td><td>الفهرس المطلوب غير موجود؛ قم بإنشاء الفهرس قبل تحميله أو وصفه.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">لا</td><td>قاعدة البيانات المستهدفة غير موجودة؛ تحقق من <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">لا</td><td>عُقدة العامل أصبحت غير متصلة بالإنترنت؛ تحقق من عمليات إعادة تشغيل البودات، وأحداث OOM، وصحة جلسة etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">لا</td><td>فشل إدخال/إخراج تخزين الكائنات؛ تحقق من اتصال MinIO/S3 وتكوين <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">لا</td><td>تم رفض الوصول إلى تخزين الكائنات؛ تحقق من سياسة الباكيت، ودور IAM، أو بيانات الاعتماد.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">لا</td><td><code translate="no">minio.bucketName</code> المُهيأ غير موجود؛ قم بإنشاء bucket أو أصلح <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">لا</td><td>رفض تخزين الكائنات بيانات الاعتماد؛ تحقق من <code translate="no">minio.accessKeyID</code> و <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">لا</td><td>تتجاوز الحمولة الفردية حدود التخزين/الطلب؛ قم بتقليل حجم الدفعة.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">لا</td><td>معلمة طلب واحدة أو أكثر غير صالحة؛ تحقق من رسالة الخطأ لمعرفة الحقل الذي يسبب المشكلة.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">لا</td><td>معلمة طلب مطلوبة مفقودة.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">لا</td><td>يتجاوز الطلب أو الدفعة حد الحجم (مثل <code translate="no">quotaAndLimits.limits.maxInsertSize</code> ، القيمة الافتراضية <code translate="no">-1</code> لعدم وجود حد، أو <code translate="no">proxy.grpc.serverMaxRecvSize</code> ، القيمة الافتراضية 128 MiB)؛ قم بتقسيم الطلب إلى دفعات أصغر.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">لا</td><td>لم تتم مصادقة العميل؛ أدخل بيانات اعتماد صالحة لـ <code translate="no">token</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">لا</td><td>يفتقر المستخدم المصادق عليه إلى امتياز RBAC المطلوب لهذه العملية.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">لا</td><td>الحقل المشار إليه غير موجود في مخطط المجموعة.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">لا</td><td>يفتقد طلب واجهة برمجة التطبيقات RESTful إلى بيانات اعتماد مصادقة صالحة.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">لا</td><td>فشل الاستيراد المجمع بسبب ملفات إدخال غير صحيحة أو عدم تطابق المخطط؛ راجع تفاصيل مهمة الاستيراد.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">لا</td><td>فشل في تنسيق الاستيراد المجمّع من جانب الخادم أو فشل في التخزين؛ تحقق من سجلات DataCoord/DataNode وحالة تخزين الكائنات.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">لا</td><td>فشل مشغل الوظائف المدمج أو الخارجي (BM25، أو التضمين، أو إعادة الترتيب، أو المحلل، أو PyUDF)؛ تحقق من بيانات اعتماد مزود الوظائف والسجلات.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">لا</td><td>تم إلغاء سياق الطلب من قبل العميل أو الوكيل الأعلى.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">لا</td><td>تجاوز الطلب المهلة المحددة (<code translate="no">context.DeadlineExceeded</code>)؛ قم بزيادة مهلة انتظار العميل أو تحقق من زمن انتقال الخادم قبل إعادة المحاولة.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">احصل على مساعدة إضافية<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>إذا كنت لا تزال بحاجة إلى المساعدة في حل مشكلة ما:</p>
<ul>
<li>انضم إلى <a href="https://discord.com/invite/8uyFbECzPX">قناة Milvus على Discord</a> لطرح أسئلتك على المجتمع وفريق Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">أبلغ عن المشكلة</a> على GitHub مع ذكر إصدار Milvus الخاص بك، ووضع النشر، ورمز الخطأ، والسجلات ذات الصلة.</li>
</ul>
