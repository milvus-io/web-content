---
id: integrate_with_llamaindex.md
summary: >-
  يوضح هذا الدليل كيفية إنشاء نظام «التوليد المعزز بالاسترجاع» (RAG) باستخدام
  LlamaIndex وMilvus.
title: التوليد المعزز بالاسترجاع (RAG) باستخدام Milvus و LlamaIndex
---
<h1 id="Retrieval-Augmented-Generation-RAG-with-Milvus-and-LlamaIndex" class="common-anchor-header">التوليد المعزز بالاسترجاع (RAG) باستخدام Milvus و LlamaIndex<button data-href="#Retrieval-Augmented-Generation-RAG-with-Milvus-and-LlamaIndex" class="anchor-icon" translate="no">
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
    </button></h1><p><a href="https://colab.research.google.com/github/milvus-io/bootcamp/blob/master/integration/llamaindex/rag_with_milvus_and_llamaindex.ipynb" target="_parent"><img translate="no" src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab"/></a>
<a href="https://github.com/milvus-io/bootcamp/blob/master/integration/llamaindex/rag_with_milvus_and_llamaindex.ipynb" target="_blank"><img translate="no" src="https://img.shields.io/badge/View%20on%20GitHub-555555?style=flat&logo=github&logoColor=white" alt="GitHub Repository"/></a></p>
<p>يوضح هذا الدليل كيفية بناء نظام التوليد المعزز بالاسترجاع (RAG) باستخدام LlamaIndex و Milvus.</p>
<p>يجمع نظام RAG بين نظام الاسترجاع ونموذج توليدي لإنشاء نص جديد بناءً على موجه معين. يقوم النظام أولاً باسترجاع المستندات ذات الصلة من مجموعة نصوص باستخدام Milvus، ثم يستخدم نموذجًا توليديًا لإنشاء نص جديد بناءً على المستندات المسترجعة.</p>
<p><a href="https://www.llamaindex.ai/">LlamaIndex</a> هو إطار عمل بيانات بسيط ومرن لربط مصادر البيانات المخصصة بنماذج اللغة الكبيرة (LLMs). <a href="https://milvus.io/">Milvus</a> هي قاعدة البيانات المتجهة مفتوحة المصدر الأكثر تقدمًا في العالم، والتي تم إنشاؤها لدعم البحث عن التشابه في التضمين وتطبيقات الذكاء الاصطناعي.</p>
<p>في هذا الدفتر، سنقدم عرضًا توضيحيًّا سريعًا لاستخدام MilvusVectorStore.</p>
<h2 id="Before-you-begin" class="common-anchor-header">قبل البدء<button data-href="#Before-you-begin" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Install-dependencies" class="common-anchor-header">تثبيت التبعيات<button data-href="#Install-dependencies" class="anchor-icon" translate="no">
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
    </button></h3><p>تتطلب مقتطفات الكود في هذه الصفحة التبعيات pymilvus و llamaindex. يمكنك تثبيتها باستخدام الأوامر التالية:</p>
<pre><code translate="no" class="language-python">$ pip install pymilvus&gt;=<span class="hljs-number">2.4</span><span class="hljs-number">.2</span> milvus-lite
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-python">$ pip install llama-index-vector-stores-milvus
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-python">$ pip install llama-index
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>إذا كنت تستخدم Google Colab، فقد تحتاج إلى <strong>إعادة تشغيل بيئة التشغيل</strong> لتمكين التبعيات التي تم تثبيتها للتو. (انقر على قائمة «Runtime» في أعلى الشاشة، واختر «Restart session» من القائمة المنسدلة).</p>
</div>
<h3 id="Setup-OpenAI" class="common-anchor-header">إعداد OpenAI<button data-href="#Setup-OpenAI" class="anchor-icon" translate="no">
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
    </button></h3><p>لنبدأ أولاً بإضافة مفتاح واجهة برمجة تطبيقات OpenAI. سيسمح لنا ذلك بالوصول إلى ChatGPT.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> openai

openai.api_key = <span class="hljs-string">&quot;sk-***********&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Prepare-data" class="common-anchor-header">تحضير البيانات<button data-href="#Prepare-data" class="anchor-icon" translate="no">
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
    </button></h3><p>يمكنك تنزيل بيانات نموذجية باستخدام الأوامر التالية:</p>
<pre><code translate="no" class="language-python">! mkdir -p <span class="hljs-string">&#x27;data/&#x27;</span>
! wget <span class="hljs-string">&#x27;https://raw.githubusercontent.com/run-llama/llama_index/main/docs/examples/data/paul_graham/paul_graham_essay.txt&#x27;</span> -O <span class="hljs-string">&#x27;data/paul_graham_essay.txt&#x27;</span>
! wget <span class="hljs-string">&#x27;https://raw.githubusercontent.com/run-llama/llama_index/main/docs/examples/data/10k/uber_2021.pdf&#x27;</span> -O <span class="hljs-string">&#x27;data/uber_2021.pdf&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Getting-Started" class="common-anchor-header">البدء<button data-href="#Getting-Started" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Generate-our-data" class="common-anchor-header">إنشاء البيانات<button data-href="#Generate-our-data" class="anchor-icon" translate="no">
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
    </button></h3><p>كمثال أول، دعونا ننشئ مستندًا من الملف <code translate="no">paul_graham_essay.txt</code>. إنه مقال واحد لـ Paul Graham بعنوان <code translate="no">What I Worked On</code>. لإنشاء المستندات، سنستخدم SimpleDirectoryReader.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> llama_index.core <span class="hljs-keyword">import</span> SimpleDirectoryReader

<span class="hljs-comment"># load documents</span>
documents = SimpleDirectoryReader(
    input_files=[<span class="hljs-string">&quot;./data/paul_graham_essay.txt&quot;</span>]
).load_data()

<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Document ID:&quot;</span>, documents[<span class="hljs-number">0</span>].doc_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">Document ID: 95f25e4d-f270-4650-87ce-006d69d82033
</code></pre>
<h3 id="Create-an-index-across-the-data" class="common-anchor-header">إنشاء فهرس للبيانات<button data-href="#Create-an-index-across-the-data" class="anchor-icon" translate="no">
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
    </button></h3><p>الآن بعد أن أصبح لدينا مستند، يمكننا إنشاء فهرس وإدراج المستند فيه. بالنسبة للفهرس، سنستخدم MilvusVectorStore. يتطلب MilvusVectorStore بعض الوسيطات:</p>
<h4 id="basic-args" class="common-anchor-header">المعلمات الأساسية</h4><ul>
<li><code translate="no">uri (str, optional)</code>: عنوان URI الذي سيتم الاتصال به، ويأتي في صيغة «https://address:port» لخدمة Milvus أو Zilliz Cloud، أو «path/to/local/milvus.db» لـ Milvus المحلي الخفيف. القيمة الافتراضية هي «./milvus_llamaindex.db».</li>
<li><code translate="no">token (str, optional)</code>: الرمز المميز لتسجيل الدخول. يُترك فارغًا في حالة عدم استخدام rbac، أما في حالة استخدام rbac فسيكون على الأرجح "username:password".</li>
<li><code translate="no">collection_name (str, optional)</code>: اسم المجموعة التي سيتم تخزين البيانات فيها. القيمة الافتراضية هي "llamalection".</li>
<li><code translate="no">overwrite (bool, optional)</code>: تحديد ما إذا كان سيتم استبدال المجموعة الموجودة التي تحمل الاسم نفسه. القيمة الافتراضية هي False.</li>
</ul>
<h4 id="scalar-fields-including-doc-id--text" class="common-anchor-header">الحقول القياسية بما في ذلك معرف المستند والنص</h4><ul>
<li><code translate="no">doc_id_field (str, optional)</code>: اسم حقل معرّف المستند (doc_id) للمجموعة. القيمة الافتراضية هي DEFAULT_DOC_ID_KEY.</li>
<li><code translate="no">text_key (str, optional)</code>: نص المفتاح الذي يتم تخزينه في المجموعة التي تم تمريرها. يُستخدم عند إحضار مجموعتك الخاصة. القيمة الافتراضية هي DEFAULT_TEXT_KEY.</li>
<li><code translate="no">scalar_field_names (list, optional)</code>: أسماء الحقول القياسية الإضافية التي سيتم تضمينها في مخطط المجموعة.</li>
<li><code translate="no">scalar_field_types (list, optional)</code>: أنواع الحقول القياسية الإضافية.</li>
</ul>
<h4 id="dense-field" class="common-anchor-header">الحقل الكثيف</h4><ul>
<li><code translate="no">enable_dense (bool)</code>: علامة منطقية لتمكين أو تعطيل التضمين الكثيف. القيمة الافتراضية هي True.</li>
<li><code translate="no">dim (int, optional)</code>: بُعد متجهات التضمين للمجموعة. مطلوب عند إنشاء مجموعة جديدة مع تعيين enable_sparse على False.</li>
<li><code translate="no">embedding_field (str, optional)</code>: اسم حقل التضمين الكثيف للمجموعة، والقيمة الافتراضية هي DEFAULT_EMBEDDING_KEY.</li>
<li><code translate="no">index_config (dict, optional)</code>: التكوين المستخدم لإنشاء فهرس التضمين الكثيف. القيمة الافتراضية هي None.</li>
<li><code translate="no">search_config (dict, optional)</code>: التكوين المستخدم للبحث في فهرس Milvus الكثيف. لاحظ أن هذا يجب أن يكون متوافقًا مع نوع الفهرس المحدد بواسطة <code translate="no">index_config</code>. القيمة الافتراضية هي None.</li>
<li><code translate="no">similarity_metric (str, optional)</code>: مقياس التشابه الذي سيتم استخدامه للتضمين الكثيف، ويدعم حاليًا IP و COSINE و L2.</li>
</ul>
<h4 id="sparse-field" class="common-anchor-header">الحقل المتفرق</h4><ul>
<li><code translate="no">enable_sparse (bool)</code>: علامة منطقية لتمكين أو تعطيل التضمين المتفرق. القيمة الافتراضية هي False.</li>
<li><code translate="no">sparse_embedding_field (str)</code>: اسم حقل التضمين المتفرق، والقيمة الافتراضية هي DEFAULT_SPARSE_EMBEDDING_KEY.</li>
<li><code translate="no">sparse_embedding_function (Union[BaseSparseEmbeddingFunction, BaseMilvusBuiltInFunction], optional)</code>: إذا كانت قيمة enable_sparse هي True، فيجب توفير هذا الكائن لتحويل النص إلى تضمين متفرق. إذا كانت القيمة None، فسيتم استخدام دالة التضمين المتفرق الافتراضية (BGEM3SparseEmbeddingFunction).</li>
<li><code translate="no">sparse_index_config (dict, optional)</code>: التكوين المستخدم لإنشاء فهرس التضمين المتفرق. القيمة الافتراضية هي None.</li>
</ul>
<h4 id="hybrid-ranker" class="common-anchor-header">مُصنِّف هجين</h4><ul>
<li><p><code translate="no">hybrid_ranker (str)</code>: يحدد نوع أداة الترتيب المستخدمة في استعلامات البحث الهجينة. لا يدعم حاليًا سوى ["RRFRanker"، “WeightedRanker”]. القيمة الافتراضية هي "RRFRanker".</p></li>
<li><p><code translate="no">hybrid_ranker_params (dict, optional)</code>: معلمات التكوين لمُصنِّف هجين. تعتمد بنية هذا القاموس على المُصنِّف المحدد المستخدم:</p>
<ul>
<li>بالنسبة لـ "RRFRanker"، يجب أن يتضمن:
<ul>
<li>“k” (عدد صحيح): معلمة تُستخدم في دمج الترتيب التبادلي (RRF). تُستخدم هذه القيمة لحساب درجات الترتيب كجزء من خوارزمية RRF، التي تجمع بين استراتيجيات ترتيب متعددة في درجة واحدة لتحسين ملاءمة البحث.</li>
</ul></li>
<li>بالنسبة لـ "WeightedRanker"، يتوقع ما يلي:
<ul>
<li>“weights” (قائمة من الأعداد العائمة): قائمة تتكون من وزنين بالضبط:
<ol>
<li>الوزن الخاص بمكون التضمين الكثيف.</li>
<li>الوزن الخاص بمكون التضمين المتفرق.
تُستخدم هذه الأوزان لضبط أهمية مكونات التضمين الكثيفة والمتفرقة في عملية الاسترجاع الهجينة.
القيمة الافتراضية هي قاموس فارغ، مما يعني أن أداة الترتيب ستعمل بإعداداتها الافتراضية المحددة مسبقًا.</li>
</ol></li>
</ul></li>
</ul></li>
</ul>
<h4 id="others" class="common-anchor-header">أخرى</h4><ul>
<li><code translate="no">collection_properties (dict, optional)</code>: خصائص المجموعة مثل TTL (Time-To-Live) و MMAP (تعيين الذاكرة). القيمة الافتراضية هي None. وقد تشمل:
<ul>
<li>“collection.ttl.seconds” (int): بمجرد تعيين هذه الخاصية، تنتهي صلاحية البيانات الموجودة في المجموعة الحالية في الوقت المحدد. سيتم مسح البيانات منتهية الصلاحية في المجموعة ولن يتم تضمينها في عمليات البحث أو الاستعلامات.</li>
<li>“mmap.enabled” (bool): تحديد ما إذا كان سيتم تمكين التخزين المُخَطَّط في الذاكرة على مستوى المجموعة.</li>
</ul></li>
<li><code translate="no">index_management (IndexManagement)</code>: يحدد استراتيجية إدارة الفهرس المطلوب استخدامها. القيمة الافتراضية هي "create_if_not_exists".</li>
<li><code translate="no">batch_size (int)</code>: يحدد عدد المستندات التي تتم معالجتها في دفعة واحدة عند إدراج البيانات في Milvus. القيمة الافتراضية هي DEFAULT_BATCH_SIZE.</li>
<li><code translate="no">consistency_level (str, optional)</code>: مستوى الاتساق المطلوب استخدامه للمجموعة التي تم إنشاؤها حديثًا. القيمة الافتراضية هي "Session".</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Create an index over the documents</span>
<span class="hljs-keyword">from</span> llama_index.core <span class="hljs-keyword">import</span> VectorStoreIndex, StorageContext
<span class="hljs-keyword">from</span> llama_index.vector_stores.milvus <span class="hljs-keyword">import</span> MilvusVectorStore


vector_store = MilvusVectorStore(uri=<span class="hljs-string">&quot;./milvus_demo.db&quot;</span>, dim=<span class="hljs-number">1536</span>, overwrite=<span class="hljs-literal">True</span>)
storage_context = StorageContext.from_defaults(vector_store=vector_store)
index = VectorStoreIndex.from_documents(documents, storage_context=storage_context)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>بالنسبة لمعلمات ملف التكوين ( <code translate="no">MilvusVectorStore</code>):</p>
<ul>
<li>يُعد تعيين ملف التكوين ( <code translate="no">uri</code> ) كملف محلي، على سبيل المثال<code translate="no">./milvus.db</code> ، الطريقة الأكثر ملاءمة، حيث يستخدم تلقائيًا <a href="https://milvus.io/docs/milvus_lite.md">Milvus Lite</a> لتخزين جميع البيانات في هذا الملف.</li>
<li>إذا كانت لديك بيانات ضخمة الحجم، فيمكنك إعداد خادم Milvus أكثر كفاءة على <a href="https://milvus.io/docs/quickstart.md">Docker أو Kubernetes</a>. في هذا الإعداد، يرجى استخدام عنوان URI للخادم، على سبيل المثال<code translate="no">http://localhost:19530</code> ، كـ <code translate="no">uri</code>.</li>
<li>إذا كنت ترغب في استخدام <a href="https://zilliz.com/cloud">Zilliz Cloud،</a> وهي الخدمة السحابية المُدارة بالكامل لـ Milvus، فقم بتعديل <code translate="no">uri</code> و <code translate="no">token</code> ، اللذين يتوافقان مع <a href="https://docs.zilliz.com/docs/on-zilliz-cloud-console#free-cluster-details">«نقطة النهاية العامة» و«مفتاح API»</a> في Zilliz Cloud.</li>
</ul>
</div>
<h3 id="Query-the-data" class="common-anchor-header">الاستعلام عن البيانات<button data-href="#Query-the-data" class="anchor-icon" translate="no">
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
    </button></h3><p>الآن بعد أن تم تخزين المستند في الفهرس، يمكننا طرح الأسئلة على الفهرس. سيستخدم الفهرس البيانات المخزنة فيه كقاعدة معرفية لـ chatgpt.</p>
<pre><code translate="no" class="language-python">query_engine = index.as_query_engine()
res = query_engine.query(<span class="hljs-string">&quot;What did the author learn?&quot;</span>)
<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The author learned that philosophy courses in college were boring to him, leading him to switch his focus to studying AI.
</code></pre>
<pre><code translate="no" class="language-python">res = query_engine.query(<span class="hljs-string">&quot;What challenges did the disease pose for the author?&quot;</span>)
<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The disease posed challenges for the author as it affected his mother's health, leading to a stroke caused by colon cancer. This resulted in her losing her balance and needing to be placed in a nursing home. The author and his sister were determined to help their mother get out of the nursing home and back to her house.
</code></pre>
<p>يُظهر الاختبار التالي أن الكتابة فوق البيانات تؤدي إلى إزالة البيانات السابقة.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> llama_index.core <span class="hljs-keyword">import</span> Document


vector_store = MilvusVectorStore(uri=<span class="hljs-string">&quot;./milvus_demo.db&quot;</span>, dim=<span class="hljs-number">1536</span>, overwrite=<span class="hljs-literal">True</span>)
storage_context = StorageContext.from_defaults(vector_store=vector_store)
index = VectorStoreIndex.from_documents(
    [Document(text=<span class="hljs-string">&quot;The number that is being searched for is ten.&quot;</span>)],
    storage_context,
)
query_engine = index.as_query_engine()
res = query_engine.query(<span class="hljs-string">&quot;Who is the author?&quot;</span>)
<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The author is the individual who created the context information.
</code></pre>
<p>يُظهر الاختبار التالي إضافة بيانات إضافية إلى فهرس موجود بالفعل.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">del</span> index, vector_store, storage_context, query_engine

vector_store = MilvusVectorStore(uri=<span class="hljs-string">&quot;./milvus_demo.db&quot;</span>, overwrite=<span class="hljs-literal">False</span>)
storage_context = StorageContext.from_defaults(vector_store=vector_store)
index = VectorStoreIndex.from_documents(documents, storage_context=storage_context)
query_engine = index.as_query_engine()
res = query_engine.query(<span class="hljs-string">&quot;What is the number?&quot;</span>)
<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The number is ten.
</code></pre>
<pre><code translate="no" class="language-python">res = query_engine.query(<span class="hljs-string">&quot;Who is the author?&quot;</span>)
<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">Paul Graham
</code></pre>
<h2 id="Metadata-filtering" class="common-anchor-header">تصفية البيانات الوصفية<button data-href="#Metadata-filtering" class="anchor-icon" translate="no">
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
    </button></h2><p>يمكننا الحصول على نتائج من خلال تصفية مصادر محددة. يوضح المثال التالي تحميل جميع المستندات من الدليل ثم تصفية هذه المستندات بناءً على البيانات الوصفية.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> llama_index.core.vector_stores <span class="hljs-keyword">import</span> ExactMatchFilter, MetadataFilters

<span class="hljs-comment"># Load all the two documents loaded before</span>
documents_all = SimpleDirectoryReader(<span class="hljs-string">&quot;./data/&quot;</span>).load_data()

vector_store = MilvusVectorStore(uri=<span class="hljs-string">&quot;./milvus_demo.db&quot;</span>, dim=<span class="hljs-number">1536</span>, overwrite=<span class="hljs-literal">True</span>)
storage_context = StorageContext.from_defaults(vector_store=vector_store)
index = VectorStoreIndex.from_documents(documents_all, storage_context)
<button class="copy-code-btn"></button></code></pre>
<p>نريد استرداد المستندات من الملف <code translate="no">uber_2021.pdf</code> فقط.</p>
<pre><code translate="no" class="language-python">filters = MetadataFilters(
    filters=[ExactMatchFilter(key=<span class="hljs-string">&quot;file_name&quot;</span>, value=<span class="hljs-string">&quot;uber_2021.pdf&quot;</span>)]
)
query_engine = index.as_query_engine(filters=filters)
res = query_engine.query(<span class="hljs-string">&quot;What challenges did the disease pose for the author?&quot;</span>)

<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The disease posed challenges related to the adverse impact on the business and operations, including reduced demand for Mobility offerings globally, affecting travel behavior and demand. Additionally, the pandemic led to driver supply constraints, impacted by concerns regarding COVID-19, with uncertainties about when supply levels would return to normal. The rise of the Omicron variant further affected travel, resulting in advisories and restrictions that could adversely impact both driver supply and consumer demand for Mobility offerings.
</code></pre>
<p>نحصل على نتيجة مختلفة هذه المرة عند الاسترجاع من الملف <code translate="no">paul_graham_essay.txt</code>.</p>
<pre><code translate="no" class="language-python">filters = MetadataFilters(
    filters=[ExactMatchFilter(key=<span class="hljs-string">&quot;file_name&quot;</span>, value=<span class="hljs-string">&quot;paul_graham_essay.txt&quot;</span>)]
)
query_engine = index.as_query_engine(filters=filters)
res = query_engine.query(<span class="hljs-string">&quot;What challenges did the disease pose for the author?&quot;</span>)

<span class="hljs-built_in">print</span>(res)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no">The disease posed challenges for the author as it affected his mother's health, leading to a stroke caused by colon cancer. This resulted in his mother losing her balance and needing to be placed in a nursing home. The author and his sister were determined to help their mother get out of the nursing home and back to her house.
</code></pre>
