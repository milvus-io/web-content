---
id: gcp_layer7.md
title: إعداد موزع تحميل من الطبقة السابعة لـ Milvus على GCP
related_key: cluster
summary: تعرف على كيفية نشر مجموعة Milvus خلف موزع تحميل من الطبقة السابعة على GCP.
---
<h1 id="Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="common-anchor-header">إعداد موزع تحميل من الطبقة السابعة لـ Milvus على GCP<button data-href="#Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="anchor-icon" translate="no">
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
    </button></h1><p>بالمقارنة مع موزع الحمل من الطبقة الرابعة، يوفر موزع الحمل من الطبقة السابعة إمكانيات ذكية لتوزيع الحمل والتخزين المؤقت، وهو خيار ممتاز للخدمات السحابية الأصلية.</p>
<p>يرشدك هذا الدليل خطوة بخطوة إلى إعداد موازن تحميل من الطبقة 7 لمجموعة Milvus تعمل بالفعل خلف موازن تحميل من الطبقة 4.</p>
<h3 id="Before-your-start" class="common-anchor-header">قبل البدء<button data-href="#Before-your-start" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><p>يوجد مشروع بالفعل في حساب GCP الخاص بك.</p>
<p>لإنشاء مشروع، راجع <a href="https://cloud.google.com/resource-manager/docs/creating-managing-projects">إنشاء المشاريع وإدارتها</a>. اسم المشروع المستخدم في هذا الدليل هو <strong>milvus-testing-nonprod</strong>.</p></li>
<li><p>لقد قمت بتثبيت <a href="https://cloud.google.com/sdk/docs/quickstart#installing_the_latest_version">gcloud CLI</a> و <a href="https://kubernetes.io/docs/tasks/tools/">kubectl</a> و <a href="https://helm.sh/docs/intro/install/">Helm</a> محليًا، أو قررت استخدام <a href="https://cloud.google.com/shell">Cloud Shell</a> المستند إلى المتصفح بدلاً من ذلك.</p></li>
<li><p>لقد قمت <a href="https://cloud.google.com/sdk/docs/install-sdk#initializing_the">بتهيئة واجهة gcloud CLI</a> باستخدام بيانات اعتماد حساب GCP الخاص بك.</p></li>
<li><p>لقد قمت <a href="/docs/ar/gcp.md">بنشر مجموعة Milvus خلف موزع تحميل من الطبقة الرابعة (Layer-4) على GCP</a>.</p></li>
</ul>
<h3 id="Tweak-Milvus-configurations" class="common-anchor-header">تعديل إعدادات Milvus<button data-href="#Tweak-Milvus-configurations" class="anchor-icon" translate="no">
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
    </button></h3><p>يفترض هذا الدليل أنك قمت بالفعل <a href="/docs/ar/gcp.md">بنشر مجموعة Milvus خلف موزع تحميل من الطبقة الرابعة على GCP</a>.</p>
<p>قبل إعداد موزع تحميل من الطبقة 7 لهذه المجموعة من Milvus، قم بتشغيل الأمر التالي لإزالة موزع التحميل من الطبقة 4.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus --<span class="hljs-built_in">set</span> service.type=ClusterIP
<button class="copy-code-btn"></button></code></pre>
<p>بصفته خدمة خلفية لموزع الحمل من الطبقة 7، يجب أن يفي Milvus <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/ingress-http2">بمتطلبات تشفير معينة</a> حتى يتمكن من فهم طلبات HTTP/2 الواردة من موزع الحمل. لذلك، تحتاج إلى تمكين TLS على مجموعة Milvus الخاصة بك على النحو التالي.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus -f tls.yaml
<button class="copy-code-btn"></button></code></pre>
<p>محتوى ملف tls.yaml:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        tlsMode: 1
</span><button class="copy-code-btn"></button></code></pre>
<h3 id="Set-up-a-health-check-endpoint" class="common-anchor-header">إعداد نقطة نهاية فحص الحالة<button data-href="#Set-up-a-health-check-endpoint" class="anchor-icon" translate="no">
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
    </button></h3><p>لضمان توفر الخدمة، يتطلب موازنة الحمل من الطبقة السابعة على GCP فحص حالة صحة الخدمة الخلفية. لذلك، نحتاج إلى إعداد BackendConfig لتغليف نقطة نهاية فحص الحالة وربط BackendConfig بخدمة Milvus من خلال التعليقات التوضيحية.</p>
<p>المقتطف التالي هو إعدادات BackendConfig. احفظه باسم <code translate="no">backendconfig.yaml</code> لاستخدامه لاحقًا.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">cloud.google.com/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">BackendConfig</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-backendconfig</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">healthCheck:</span>
    <span class="hljs-attr">port:</span> <span class="hljs-number">9091</span>
    <span class="hljs-attr">requestPath:</span> <span class="hljs-string">/healthz</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">HTTP</span>
<button class="copy-code-btn"></button></code></pre>
<p>ثم قم بتشغيل الأمر التالي لإنشاء نقطة نهاية فحص الحالة.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f backendconfig.yaml
<button class="copy-code-btn"></button></code></pre>
<p>أخيرًا، قم بتحديث التعليقات التوضيحية لخدمة Milvus لتوجيه موزع الحمل من الطبقة السابعة الذي سننشئه لاحقًا لإجراء فحوصات الحالة باستخدام نقطة النهاية التي تم إنشاؤها للتو.</p>
<pre><code translate="no" class="language-bash">kubectl annotate service my-release-milvus \
    cloud.google.com/app-protocols=<span class="hljs-string">&#x27;{&quot;milvus&quot;:&quot;HTTP2&quot;}&#x27;</span> \
    cloud.google.com/backend-config=<span class="hljs-string">&#x27;{&quot;default&quot;: &quot;my-release-backendconfig&quot;}&#x27;</span> \
    cloud.google.com/neg=<span class="hljs-string">&#x27;{&quot;ingress&quot;: true}&#x27;</span> --overwrite
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li><p>بالنسبة للتعليق التوضيحي الأول،</p>
<p>Milvus متوافق أصلاً مع gRPC، الذي يعتمد على HTTP/2. لذلك، يمكننا استخدام HTTP/2 كبروتوكول اتصال بين موزع الحمل من الطبقة السابعة وMilvus.</p></li>
<li><p>أما بالنسبة للتعليق التوضيحي الثاني،</p>
<p>لا توفر Milvus نقطة نهاية فحص الحالة إلا عبر gRPC وHTTP/1. نحتاج إلى إعداد BackendConfig لتغليف نقطة نهاية فحص الحالة وربطها بخدمة Milvus حتى يقوم موزع الحمل من الطبقة السابعة بفحص هذه النقطة لمعرفة حالة Milvus.</p></li>
<li><p>أما بالنسبة للتعليق الثالث،</p>
<p>يطلب إنشاء مجموعة نقاط نهاية الشبكة (NEG) بعد إنشاء Ingress. عند استخدام مجموعات NEG مع GKE Ingress، يسهل جهاز التحكم في Ingress إنشاء جميع جوانب موزع الحمل. ويشمل ذلك إنشاء عنوان IP الافتراضي، وقواعد إعادة التوجيه، وفحوصات الحالة، وقواعد جدار الحماية، والمزيد. للحصول على التفاصيل، راجع <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/container-native-load-balancing">وثائق Google Cloud</a>.</p></li>
</ul>
</div>
<h3 id="Prepare-TLS-certificates" class="common-anchor-header">تحضير شهادات TLS<button data-href="#Prepare-TLS-certificates" class="anchor-icon" translate="no">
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
    </button></h3><p>يتطلب TLS شهادات ليعمل. <strong>هناك طريقتان لإنشاء الشهادات، وهما الإدارة الذاتية والإدارة من قِبل Google.</strong></p>
<p>يستخدم هذا الدليل <strong>my-release.milvus.io</strong> كاسم نطاق للوصول إلى خدمة Milvus الخاصة بنا.</p>
<h4 id="Create-self-managed-certificates" class="common-anchor-header">إنشاء شهادات مُدارة ذاتيًا</h4><p>قم بتشغيل الأوامر التالية لإنشاء شهادة.</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Generates a tls.key.</span>
openssl genrsa -out tls.key 2048

<span class="hljs-comment"># Creates a certificate and signs it with the preceding key.</span>
openssl req -new -key tls.key -out tls.csr \
    -subj <span class="hljs-string">&quot;/CN=my-release.milvus.io&quot;</span>

openssl x509 -req -days 99999 -<span class="hljs-keyword">in</span> tls.csr -signkey tls.key \
    -out tls.crt
<button class="copy-code-btn"></button></code></pre>
<p>ثم قم بإنشاء سر في مجموعة GKE الخاصة بك باستخدام هذه الملفات لاستخدامها لاحقًا.</p>
<pre><code translate="no" class="language-bash">kubectl create secret tls my-release-milvus-tls --cert=./tls.crt --key=./tls.key
<button class="copy-code-btn"></button></code></pre>
<h4 id="Create-Google-managed-certificates" class="common-anchor-header">إنشاء شهادات مُدارة من قِبل Google</h4><p>المقتطف التالي هو إعداد ManagedCertificate. احفظه باسم <code translate="no">managed-crt.yaml</code> لاستخدامه لاحقًا.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.gke.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">ManagedCertificate</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus-tls</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">domains:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
<button class="copy-code-btn"></button></code></pre>
<p>قم بإنشاء شهادة مُدارة عن طريق تطبيق الإعداد على مجموعة GKE الخاصة بك على النحو التالي:</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ./managed-crt.yaml
<button class="copy-code-btn"></button></code></pre>
<p>قد يستغرق هذا بعض الوقت. يمكنك التحقق من التقدم عن طريق تشغيل</p>
<pre><code translate="no" class="language-bash">kubectl get -f ./managed-crt.yaml -o yaml -w
<button class="copy-code-btn"></button></code></pre>
<p>يجب أن تكون النتيجة مشابهة لما يلي:</p>
<pre><code translate="no" class="language-shell">status:
  certificateName: mcrt-34446a53-d639-4764-8438-346d7871a76e
  certificateStatus: Provisioning
  domainStatus:
  - domain: my-release.milvus.io
    status: Provisioning
<button class="copy-code-btn"></button></code></pre>
<p>بمجرد أن يتحول <strong>status الشهادة</strong> إلى <strong>Active</strong>، تكون جاهزًا لإعداد موزع الحمل.</p>
<h3 id="Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="common-anchor-header">قم بإنشاء Ingress لإنشاء موزع تحميل من الطبقة 7<button data-href="#Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="anchor-icon" translate="no">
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
    </button></h3><p>أنشئ ملف YAML باستخدام أحد المقتطفات التالية.</p>
<ul>
<li><p>استخدام الشهادات المدارة ذاتيًا</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">tls:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">hosts:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">secretName:</span> <span class="hljs-string">my-release-milvus-tls</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>استخدام الشهادات التي تديرها Google</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
  <span class="hljs-attr">annotations:</span>
    <span class="hljs-attr">networking.gke.io/managed-certificates:</span> <span class="hljs-string">&quot;my-release-milvus-tls&quot;</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
</ul>
<p>بعد ذلك، يمكنك إنشاء Ingress عن طريق تطبيق الملف على مجموعة GKE الخاصة بك.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ingress.yaml
<button class="copy-code-btn"></button></code></pre>
<p>الآن، انتظر حتى تقوم Google بإعداد موزع الحمل من الطبقة 7. يمكنك التحقق من التقدم المحرز عن طريق تشغيل</p>
<pre><code translate="no" class="language-bash">kubectl  -f ./config/samples/ingress.yaml get -w
<button class="copy-code-btn"></button></code></pre>
<p>يجب أن يكون الناتج مشابهًا لما يلي:</p>
<pre><code translate="no" class="language-shell">NAME                CLASS    HOSTS                  ADDRESS   PORTS   AGE
my-release-milvus   &lt;none&gt;   my-release.milvus.io             80      4s
my-release-milvus   &lt;none&gt;   my-release.milvus.io   34.111.144.65   80, 443   41m
<button class="copy-code-btn"></button></code></pre>
<p>بمجرد ظهور عنوان IP في حقل <strong>ADDRESS،</strong> يكون موزع الحمل من الطبقة 7 جاهزًا للاستخدام. يظهر كل من المنفذ 80 والمنفذ 443 في الناتج أعلاه. تذكر أنه يجب عليك دائمًا استخدام المنفذ 443 لمصلحتك.</p>
<h2 id="Verify-the-connection-through-the-Layer-7-load-balancer" class="common-anchor-header">تحقق من الاتصال عبر موزع الحمل من الطبقة 7<button data-href="#Verify-the-connection-through-the-Layer-7-load-balancer" class="anchor-icon" translate="no">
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
    </button></h2><p>يستخدم هذا الدليل PyMilvus للتحقق من الاتصال بخدمة Milvus الموجودة خلف موزع الحمل من الطبقة السابعة الذي أنشأناه للتو. للاطلاع على الخطوات التفصيلية، <a href="https://milvus.io/docs/v2.3.x/example_code.md">اقرأ هذا</a>.</p>
<p>لاحظ أن معلمات الاتصال تختلف باختلاف الطريقة التي تختارها لإدارة الشهادات في <a href="#prepare-tls-certificates">«إعداد شهادات TLS</a>».</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># For self-managed certificates, include the certificate path when initializing the client.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_pem_path=<span class="hljs-string">&quot;tls.crt&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)

<span class="hljs-comment"># For Google-managed certificates, omit server_pem_path.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li>يجب أن يتطابق عنوان IP ورقم المنفذ في <strong>uri</strong> مع تلك المدرجة في نهاية <a href="#create-an-ingress-to-generate-a-layer-7-load-balancer">«إنشاء مدخل (Ingress) لإنشاء موزع تحميل من الطبقة السابعة</a>».</li>
<li>إذا كنت قد قمت بإعداد سجل DNS لتعيين اسم نطاقك إلى عنوان IP للمضيف، فاستبدل عنوان IP في <strong>uri</strong> باسم النطاق وحذف <strong>server_name</strong>.</li>
</ul>
</div>
