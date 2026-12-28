---
id: authenticate.md
summary: تعرف على كيفية إدارة مصادقة المستخدمين في Milvus.
title: المصادقة على وصول المستخدم
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">المصادقة على وصول المستخدم<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>يشرح هذا الدليل كيفية إدارة مصادقة المستخدم في Milvus، بما في ذلك تمكين المصادقة، وتسجيل الدخول كمستخدم، وتعديل بيانات اعتماد المستخدم.</p>
<div class="alert note">
<ul>
<li><p>يُعد كل من TLS ومصادقة المستخدم نهجين أمنيين متميزين. إذا قمت بتمكين كل من مصادقة المستخدم وTLS في نظام Milvus الخاص بك، فيجب عليك توفير اسم المستخدم وكلمة المرور ومسارات ملفات الشهادات. للحصول على معلومات حول كيفية تمكين TLS، راجع <a href="/docs/ar/tls.md">التشفير أثناء النقل</a>.</p></li>
<li><p>تستخدم مقتطفات الكود الواردة في هذه الصفحة <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">كائن MilvusClient</a> (Python) الجديد للتفاعل مع Milvus.</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">تمكين مصادقة المستخدم<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
    </button></h2><div class="filter">
 <a href="#docker">Docker Compose</a>
 <a href="#helm"> Helm</a>
 <a href="#operator"> Milvus Operator</a>
</div>
<div class="filter-docker">
<p>لتمكين مصادقة المستخدم لخادم Milvus الخاص بك، اضبط common.security.authorizationEnabled على true في ملف تكوين Milvus <code translate="no">milvus.yaml</code>. لمزيد من المعلومات حول ملفات التكوين، راجع <a href="https://milvus.io/docs/configure-docker.md?tab=component">«تكوين Milvus باستخدام Docker Compose</a>».</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>لتمكين مصادقة المستخدم لخادم Milvus الخاص بك، اضبط authorizationEnabled على true في ملف تكوين Milvus <code translate="no">values.yaml</code>. لمزيد من المعلومات حول ملفات التكوين، راجع <a href="https://milvus.io/docs/configure-helm.md?tab=component">«تكوين Milvus باستخدام مخططات Helm</a>».</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        authorizationEnabled: true
</span><span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-operator">
<p>لتمكين المصادقة، اضبط <code translate="no">spec.config.common.security.authorizationEnabled</code> على <code translate="no">true</code> في CRD الخاص بـ <code translate="no">Milvus</code>. لمزيد من المعلومات حول CRD الخاص بـ Milvus، راجع <a href="https://milvus.io/docs/configure_operator.md?tab=component">تكوين Milvus باستخدام Milvus Operator</a>.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">milvus.io/v1beta1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Milvus</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release</span>
  <span class="hljs-attr">labels:</span>
    <span class="hljs-attr">app:</span> <span class="hljs-string">milvus</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-comment"># Omit other fields ...</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">common:</span>
      <span class="hljs-attr">security:</span>
        <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">الاتصال بـ Milvus باستخدام المصادقة<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>بعد تمكين المصادقة، تحتاج إلى الاتصال بـ Milvus باستخدام اسم مستخدم وكلمة مرور. بشكل افتراضي، يتم إنشاء المستخدم <code translate="no">root</code> بكلمة المرور <code translate="no">Milvus</code> عند بدء تشغيل Milvus. فيما يلي مثال على كيفية الاتصال بـ Milvus مع تمكين المصادقة باستخدام المستخدم الافتراضي <code translate="no">root</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
إذا فشلت في تقديم رمز مصادقة صالح عند الاتصال بـ Milvus مع تمكين المصادقة، فستتلقى خطأ gRPC.
</div>
<p>يستخدم Milvus الإعداد <code translate="no">common.security.defaultRootPassword</code> فقط لإنشاء المستخدم <code translate="no">root</code> في حالة عدم وجود مستخدم <code translate="no">root</code>. لا يؤدي تغيير هذا الإعداد لاحقًا إلى تغيير كلمة مرور المستخدم <code translate="no">root</code> الموجود بالفعل. لتغيير كلمة مرور <code translate="no">root</code> ، قم باستدعاء <code translate="no">update_password()</code> أثناء الاتصال بـ <code translate="no">root</code>:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>باستخدام الأمر <code translate="no">reset_connection=True</code> ، يستخدم العميل كلمة المرور الجديدة في الطلبات اللاحقة.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">إنشاء مستخدم جديد<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>أثناء الاتصال بـ <code translate="no">root</code> ، قم بإنشاء مستخدم باستخدام <code translate="no">create_user()</code>. اختر كلمة مرور تتراوح بين 6 و72 بايت UTF-8، ما لم يستخدم النشر الخاص بك <a href="/docs/ar/authenticate.md#Password-requirements">حدودًا</a> مخصصة <a href="/docs/ar/authenticate.md#Password-requirements">لطول كلمة المرور</a>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># create a user</span>
client.create_user(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
)

<span class="hljs-comment"># verify the user has been created</span>

client.describe_user(<span class="hljs-string">&quot;user_1&quot;</span>)

<span class="hljs-comment"># output</span>
<span class="hljs-comment"># {&#x27;user_name&#x27;: &#x27;user_1&#x27;, &#x27;roles&#x27;: ()}</span>
<button class="copy-code-btn"></button></code></pre>
<p>لمزيد من المعلومات حول إنشاء المستخدمين، راجع <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">الاتصال بـ Milvus باستخدام مستخدم جديد<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بالاتصال باستخدام بيانات اعتماد المستخدم الذي تم إنشاؤه حديثًا:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">تحديث كلمة مرور المستخدم<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>لتغيير كلمة مرور المستخدم، أدخل كلمة المرور الحالية وكلمة مرور جديدة تستوفي نفس <a href="/docs/ar/authenticate.md#Password-requirements">متطلبات كلمة المرور</a>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>لمزيد من المعلومات حول تحديث كلمات مرور المستخدمين، راجع <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>.</p>
<p>إذا نسيت كلمة المرور القديمة، يوفر Milvus عنصر تكوين يتيح لك تعيين مستخدمين معينين كمستخدمين متميزين. وهذا يلغي الحاجة إلى كلمة المرور القديمة عند إعادة تعيين كلمة المرور.</p>
<p>بشكل افتراضي، يكون حقل « <code translate="no">common.security.superUsers</code> » في ملف تكوين Milvus فارغًا، مما يعني أن جميع المستخدمين يجب أن يدخلوا كلمة المرور القديمة عند إعادة تعيين كلمة مرورهم. ومع ذلك، يمكنك تعيين مستخدمين محددين كمستخدمين متميزين لا يحتاجون إلى إدخال كلمة المرور القديمة. في المقتطف أدناه، تم تعيين <code translate="no">root</code> و <code translate="no">foo</code> كمستخدمين متميزين.</p>
<p>يجب عليك إضافة عنصر التكوين التالي إلى ملف تكوين Milvus الذي يتحكم في تشغيل مثيل Milvus الخاص بك.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">حذف مستخدم<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>لحذف مستخدم، استخدم طريقة <code translate="no">drop_user()</code>.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
لإزالة مستخدم، لا يجوز أن تكون أنت المستخدم المراد إزالته. وإلا، فسيتم إصدار خطأ.
</div>
<h2 id="List-all-users" class="common-anchor-header">سرد جميع المستخدمين<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>عرض قائمة بجميع المستخدمين.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">حماية منفذ المقاييس<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>يعمل منفذ المقاييس (الافتراضي <code translate="no">9091</code>) على تقديم الخدمات التالية: <code translate="no">/management/*</code> و <code translate="no">/log/level</code> و <code translate="no">/eventlog</code> و <code translate="no">/telemetry</code> و <code translate="no">/debug/pprof/*</code> ووحدة التحكم على الويب. يتحكم الإعداد <code translate="no">common.security.adminAuthEnabled</code> في ما إذا كانت نقاط النهاية هذه تتطلب مصادقة HTTP الأساسية <code translate="no">root</code>. القيمة الافتراضية هي <code translate="no">false</code>. لتشغيله، أضف ما يلي إلى ملف تكوين Milvus:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>مع هذا الإعداد، تظل اختبارات الصحة وعمليات استخراج المقاييس مفتوحة. يجب أن تتضمن الطلبات التي لا تحمل رأس « <code translate="no">Origin</code> » ولا رؤوس «Fetch Metadata» رأس « <code translate="no">X-Milvus-Admin-Request: true</code> ». قم بتحديث العملاء الذين يستدعون نقاط النهاية هذه، مثل نصوص الإغلاق السلس ونصوص تحليل الأداء، قبل تشغيل الإعداد. لا يزال منفذ المقاييس يستخدم بروتوكول HTTP العادي، لذا لا تكشف عنه إلا على شبكة موثوقة أو خلف وكيل TLS. لا يمكن تغيير هذا الإعداد من خلال <code translate="no">/management/config/alter</code>.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">تفويض تشخيص المجموعة<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>تقوم بعض نقاط النهاية على منفذ المقاييس، وعملية gRPC <code translate="no">GetMetrics</code> ، ونقطة نهاية الحصة RESTful بالإبلاغ عن بيانات تتعلق بالمجموعة بأكملها: عناوين العقد والأجهزة، والشرائح، والمهام، وحجم وعدد الصفوف لكل مجموعة في كل قاعدة بيانات.</p>
<table>
<thead>
<tr><th>نقطة النهاية أو العملية</th><th>ما الذي تعيده</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC)، بما في ذلك المقياس <code translate="no">system_info</code> </td><td>معلومات المجموعة والعقد التي يتم الإبلاغ عنها من خلال إطار عمل المقاييس</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful؛ يدعمها الخادم بواسطة RPC داخلي لـ <code translate="no">GetQuotaMetrics</code> )</td><td>مقاييس حصة المجموعة والحد من المعدل</td></tr>
<tr><td>مسارات تشخيص وحدة التحكم على الويب على منفذ المقاييس، ضمن <code translate="no">/api/v1</code>: <code translate="no">/api/v1/_cluster/info</code> ، <code translate="no">/api/v1/_qc/*</code> ، <code translate="no">/api/v1/_qn/*</code> ، <code translate="no">/api/v1/_dc/*</code> ، <code translate="no">/api/v1/_dn/*</code> ، <code translate="no">/api/v1/_index/list</code></td><td>توزيعات QueryCoord وQueryNode وDataCoord وDataNode، والأهداف، والنسخ المتماثلة، ومجموعات الموارد، والشرائح، والمهام، والفهارس</td></tr>
</tbody>
</table>
<p>ابتداءً من Milvus الإصدار 3.0.8، عندما تكون قيمة <code translate="no">common.security.authorizationEnabled</code> هي <code translate="no">true</code> ، فإن جميع العناصر المذكورة أعلاه تتطلب امتيازات مسؤول المجموعة (cluster-admin). يقوم المستدعي بتمرير أي من الحالات التالية:</p>
<ul>
<li>المستدعي هو « <code translate="no">root</code> » (مع القيمة الافتراضية <code translate="no">common.security.rootShouldBindRole: false</code>).</li>
<li>يتمتع المتصل بالدور المدمج « <code translate="no">admin</code> ».</li>
<li>المتصل لديه دور مُنح مجموعة امتيازات <code translate="no">ClusterAdmin</code> أو امتياز <code translate="no">ManageOwnership</code> ، مع تعيين كل من <code translate="no">db_name</code> و <code translate="no">collection_name</code> إلى <code translate="no">*</code>.</li>
</ul>
<p>يغطي هذا الفحص نقاط النهاية المذكورة أعلاه فقط.</p>
<p>يتم تشغيل هذا الفحص حتى عندما تكون قيمة <code translate="no">adminAuthEnabled</code> هي <code translate="no">false</code>. عند إيقاف تشغيل بوابة الإدارة، تقوم واجهة برمجة تطبيقات وحدة التحكم على الويب (<code translate="no">/api/v1/_*</code>) الموجودة على منفذ المقاييس بمصادقة أي مستخدم تم تكوينه: يتم رفض الطلب الذي لا يحمل بيانات اعتماد مستخدم صالحة برمز HTTP 401 في طبقة المصادقة الخاصة بالمنفذ، ويتم رفض الطلب الذي يتم مصادقته ولكنه لا يحمل امتياز cluster-admin برمز HTTP 403 بواسطة هذا الفحص. عند تمكين خيار « <code translate="no">adminAuthEnabled</code> »، لا يمر عبر بوابة الإدارة في المقام الأول سوى <code translate="no">root</code> ، ومن ثم تمر هذه الطلبات عبر هذا الفحص. وعند تعطيل التفويض، لا يحدث أي تغيير.</p>
<p>تكون تشخيصات وحدة التحكم على الويب منفصلة عن عملية استخراج البيانات بواسطة Prometheus: تظل اختبارات الحالة وعمليات استخراج المقاييس من منفذ المقاييس مفتوحة بغض النظر عن هذا الإعداد.</p>
<h2 id="Limitations" class="common-anchor-header">القيود<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">متطلبات اسم المستخدم<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>يجب ألا تكون أسماء المستخدمين فارغة أو تتجاوز 32 حرفًا. يجب أن تبدأ بحرف أو شرطة سفلية وأن تحتوي فقط على أحرف وأرقام وشرطات سفلية (<code translate="no">_</code>)، وأي أحرف إضافية تم تكوينها في <code translate="no">proxy.nameValidation.allowedChars</code> (<code translate="no">$</code> بشكل افتراضي).</p>
<h3 id="Password-requirements" class="common-anchor-header">متطلبات كلمة المرور<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>يجب أن يتراوح طول كلمات المرور بين 6 و72 بايت UTF-8 بشكل افتراضي. تشغل كل حرف من أحرف ASCII بايتًا واحدًا؛ بينما تشغل الأحرف متعددة البايتات أكثر من بايت واحد. لا يتطلب Milvus مزيجًا محددًا من الأحرف الكبيرة أو الأحرف الصغيرة أو الأرقام أو الأحرف الخاصة.</p>
<p>لتغيير حدود الطول، قم بتكوين <code translate="no">proxy.minPasswordLength</code> و <code translate="no">proxy.maxPasswordLength</code>. لا يمكن أن يتجاوز الحد الأقصى 72 بايت. يتم التعامل مع قيمة <code translate="no">proxy.maxPasswordLength</code> التي تساوي صفرًا أو أقل، أو تزيد عن 72، على أنها 72. للحصول على إرشادات التكوين، راجع <a href="/docs/ar/dynamic_config.md">«تكوين Milvus أثناء التشغيل</a>».</p>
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
    </button></h2><ul>
<li>قد ترغب أيضًا في معرفة كيفية:
<ul>
<li><a href="/docs/ar/scaleout.md">توسيع نطاق مجموعة Milvus</a></li>
</ul></li>
<li>إذا كنت مستعدًا لنشر مجموعتك على السحابة:
<ul>
<li>تعرف على كيفية <a href="/docs/ar/eks.md">نشر Milvus على Amazon EKS باستخدام Terraform</a></li>
<li>تعرف على كيفية <a href="/docs/ar/gcp.md">نشر مجموعة Milvus على GCP باستخدام Kubernetes</a></li>
<li>تعرف على كيفية <a href="/docs/ar/azure.md">نشر Milvus على Microsoft Azure باستخدام Kubernetes</a></li>
</ul></li>
</ul>
