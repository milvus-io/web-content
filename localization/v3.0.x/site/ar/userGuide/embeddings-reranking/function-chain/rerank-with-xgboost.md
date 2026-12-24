---
id: rerank-with-xgboost.md
title: إعادة الترتيب باستخدام XGBoostCompatible with Milvus 3.0.0+
summary: >-
  قم بتسجيل نموذج UBJ XGBoost المدرب كمورد ملف واستخدمه في سلسلة وظائف لإعادة
  ترتيب المرشحين للبحث في QueryNode.
beta: Milvus 3.0.0+
---
<h1 id="Rerank-with-XGBoost" class="common-anchor-header">إعادة الترتيب باستخدام XGBoost<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Rerank-with-XGBoost" class="anchor-icon" translate="no">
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
    </button></h1><p>غالبًا ما تستدعي مسارات التوصيات والتعلم من أجل الترتيب المرشحين بناءً على تشابه المتجهات، ثم تُقيّمهم باستخدام نموذج شجرة قرار معززة بالتدرج الجدولي استنادًا إلى سمات الأعمال القياسية مثل السعر أو معدل النقرات أو الشعبية. باستخدام Function Chain، يقوم Milvus بتقييم نموذج XGBoost المدرب الخاص بك مباشرةً داخل QueryNode أثناء البحث، مما يتجنب الحاجة إلى إعادة الاستعلام الخارجي وعملية إعادة الترتيب ذهابًا وإيابًا.</p>
<p>يوضح هذا الدليل كيفية تصدير نموذج XGBoost بتنسيق UBJ، وتسجيله <a href="/docs/ar/manage-file-resources.md">كمورد ملف</a>، واستخدامه لإعادة ترتيب نتائج البحث المرشحة.</p>
<h2 id="Limits" class="common-anchor-header">القيود<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>قبل نشر نموذج XGBoost لإعادة الترتيب باستخدام Function Chain، تأكد من أن النموذج والمخطط الخاصين بك يستوفيان القيود التالية:</p>
<ul>
<li><strong>تنسيق النموذج</strong>: Universal Binary JSON (<strong>UBJ</strong>، <code translate="no">.ubj</code>) فقط. لا يتم دعم تنسيقات JSON وتنسيقات XGBoost الثنائية القديمة.</li>
<li><strong>المعزز والأشجار</strong>: يدعم <code translate="no">gbtree</code> مع <code translate="no">num_parallel_tree=1</code> وتقسيمات السمات الرقمية فقط. يتم رفض التقسيمات التصنيفية و <code translate="no">gblinear</code> و <code translate="no">dart</code>.</li>
<li><strong>الأهداف المدعومة</strong>: يدعم <code translate="no">reg:squarederror</code> و <code translate="no">binary:logistic</code> فقط.</li>
<li><strong>حقول السمات</strong>: حقول عددية موضعية فقط (<code translate="no">INT8</code> ، <code translate="no">INT16</code> ، <code translate="no">INT32</code> ، <code translate="no">INT64</code> ، <code translate="no">FLOAT</code> ، <code translate="no">DOUBLE</code>). يجب أن يتطابق عدد الحجج وترتيبها مع النموذج المدرب. لا يتم دعم الحجج الحرفية. يتم تقييم قيم السمات <code translate="no">NULL</code> على أنها مفقودة (<code translate="no">NaN</code>) وتتبع اتجاه التقسيم الافتراضي المدرب لكل عقدة.</li>
<li><strong>توافر المرحلة</strong>: يتم تشغيل « <code translate="no">fn.xgboost(...)</code> » على « <code translate="no">L0_RERANK</code> » (تقييم كل مقطع على «QueryNode») ولا تتوفر على « <code translate="no">L2_RERANK</code> » لأن «Proxy» لا يقوم بمزامنة موارد الملفات. إذا كنت جديدًا على مراحل L0 وL1 وL2، فراجع <a href="/docs/ar/function-chain-overview.md">«نظرة عامة على سلسلة الوظائف</a>».</li>
</ul>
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
    </button></h2><p>قم بإعداد التكوين التالي لتصدير ملف النموذج وتسجيله:</p>
<ul>
<li>تخزين كائنات عن بُعد مُهيأ <a href="/docs/ar/manage-file-resources.md">لموارد الملفات</a>، إلى جانب اسم الحاوية الخاصة بك وبادئة <code translate="no">rootPath</code> (على سبيل المثال، <code translate="no">minio.bucketName</code> و <code translate="no">minio.rootPath</code>).</li>
<li>حزم Python لتدريب نموذج UBJ نموذجي، وتحميله إلى S3/MinIO، واستدعاء SDK العميل:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus xgboost minio numpy
<button class="copy-code-btn"></button></code></pre>
<h2 id="Train-and-export-a-UBJ-model" class="common-anchor-header">تدريب نموذج UBJ وتصديره<button data-href="#Train-and-export-a-UBJ-model" class="anchor-icon" translate="no">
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
    </button></h2><p>تدريب نموذج XGBoost صغير من <code translate="no">binary:logistic</code> على ميزتين رقميتين (<code translate="no">price_score</code> و <code translate="no">popularity</code>) وحفظه بتنسيق <code translate="no">.ubj</code>. يحدد ترتيب الميزات المستخدم أثناء التدريب (<code translate="no">[price_score, popularity]</code>) الترتيب الموضعي الدقيق الذي تمرره إلى <code translate="no">fn.xgboost(...)</code> في وقت البحث:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">import</span> xgboost <span class="hljs-keyword">as</span> xgb

X_train = np.array(
    [
        [<span class="hljs-number">0.10</span>, <span class="hljs-number">0.15</span>],
        [<span class="hljs-number">0.20</span>, <span class="hljs-number">0.25</span>],
        [<span class="hljs-number">0.35</span>, <span class="hljs-number">0.20</span>],
        [<span class="hljs-number">0.45</span>, <span class="hljs-number">0.70</span>],
        [<span class="hljs-number">0.65</span>, <span class="hljs-number">0.35</span>],
        [<span class="hljs-number">0.72</span>, <span class="hljs-number">0.68</span>],
        [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.85</span>],
        [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.92</span>],
    ],
    dtype=np.float32,
)
y_train = np.array([<span class="hljs-number">0.0</span>, <span class="hljs-number">0.0</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>, <span class="hljs-number">0.95</span>, <span class="hljs-number">1.0</span>], dtype=np.float32)

dtrain = xgb.DMatrix(X_train, label=y_train)
booster = xgb.train(
    params={
        <span class="hljs-string">&quot;booster&quot;</span>: <span class="hljs-string">&quot;gbtree&quot;</span>,
        <span class="hljs-string">&quot;objective&quot;</span>: <span class="hljs-string">&quot;binary:logistic&quot;</span>,
        <span class="hljs-string">&quot;max_depth&quot;</span>: <span class="hljs-number">2</span>,
        <span class="hljs-string">&quot;min_child_weight&quot;</span>: <span class="hljs-number">0.1</span>,
        <span class="hljs-string">&quot;eta&quot;</span>: <span class="hljs-number">0.5</span>,
        <span class="hljs-string">&quot;base_score&quot;</span>: <span class="hljs-number">0.5</span>,
    },
    dtrain=dtrain,
    num_boost_round=<span class="hljs-number">6</span>,
)

<span class="highlighted-wrapper-line">booster.save_model(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Upload-and-register-the-model-as-a-file-resource" class="common-anchor-header">قم بتحميل النموذج وتسجيله كمورد ملف<button data-href="#Upload-and-register-the-model-as-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بتحميل <code translate="no">product_ranker.ubj</code> إلى دلو تخزين الكائنات الذي يستخدمه Milvus، ثم قم بتسجيل مفتاح الكائن باستخدام <code translate="no">add_file_resource()</code>.</p>
<p>استبدل نقطة نهاية MinIO وبيانات الاعتماد واسم سلة التخزين وبادئة <code translate="no">remote_path</code> لتتوافق مع تكوين تخزين الكائنات في عملية النشر الخاصة بك. يجب أن يكون مفتاح الكائن مفتاحًا كاملاً يبدأ بالدليل الفرعي <code translate="no">file_resource</code> الخاص بـ <code translate="no">rootPath</code> الذي قمت بتكوينه — بالنسبة لعملية نشر باستخدام <code translate="no">rootPath: file</code> ، فهذا يعني <code translate="no">file/file_resource/...</code> — ويجب ألا يتجاوز ملف النموذج الحد الأقصى للتسجيل البالغ 64 ميغابايت (<code translate="no">common.fileResource.maxFileSize</code>). انظر <a href="/docs/ar/manage-file-resources.md">«إدارة موارد الملفات</a> » للاطلاع على القواعد الكاملة لبادئة مفتاح الكائن:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pathlib <span class="hljs-keyword">import</span> Path
<span class="hljs-keyword">from</span> minio <span class="hljs-keyword">import</span> Minio
<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># 1. Upload the UBJ file to the object store configured for your deployment.</span>
minio_client = Minio(
    <span class="hljs-string">&quot;localhost:9000&quot;</span>,
    access_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secret_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secure=<span class="hljs-literal">False</span>,
)
bucket_name = <span class="hljs-string">&quot;milvus-bucket&quot;</span>
remote_path = <span class="hljs-string">&quot;file/file_resource/xgboost/product_ranker.ubj&quot;</span>

minio_client.fput_object(bucket_name, remote_path, <span class="hljs-built_in">str</span>(Path(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)))

<span class="hljs-comment"># 2. Register the uploaded object as a named file resource.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
resource_name = <span class="hljs-string">&quot;product_xgb_ranker&quot;</span>

<span class="highlighted-comment-line">client.add_file_resource(</span>
<span class="highlighted-comment-line">    name=resource_name,</span>
<span class="highlighted-comment-line">    path=remote_path,</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource()</code> يتحقق بشكل متزامن من وجود الكائن على <code translate="no">remote_path</code> في الحاوية المُعدة. تقوم QueryNodes بتحميل نموذج UBJ بشكل مؤجل إلى ذاكرة التخزين المؤقتة عند أول طلب بحث يشير إلى <code translate="no">product_xgb_ranker</code>.</p>
<h2 id="Run-L0-reranking-with-fnxgboost" class="common-anchor-header">قم بتشغيل إعادة الترتيب L0 باستخدام <code translate="no">fn.xgboost</code><button data-href="#Run-L0-reranking-with-fnxgboost" class="anchor-icon" translate="no">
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
    </button></h2><p>لنفترض وجود كتالوج مكون من أربعة منتجات، حيث يتطابق المنتج <code translate="no">1</code> (<code translate="no">Budget cable</code>) تمامًا مع متجه الاستعلام <code translate="no">[1.0, 0.0]</code> ، ولكنه يتمتع بدرجات منخفضة في مقياس « <code translate="no">price_score</code> » (<code translate="no">0.15</code>) و« <code translate="no">popularity</code> » (<code translate="no">0.20</code>)، في حين أن المنتجين <code translate="no">2</code> (<code translate="no">Flagship headphones</code>) و <code translate="no">4</code> (<code translate="no">Studio microphone</code>) يتمتعان بدرجات ميزات أعلى بكثير، ويقع المنتج <code translate="no">3</code> (<code translate="no">Travel adapter</code>) في الوسط.</p>
<p>قم بإنشاء المجموعة، وأدخل المنتجات الأربعة، وأعد ترتيب المرشحين المسترجعين على الرابط <code translate="no">L0_RERANK</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

collection_name = <span class="hljs-string">&quot;function_chain_xgboost_demo&quot;</span>
<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;price_score&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;embedding&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

products = [
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">1</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Budget cable&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.15</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">2</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Flagship headphones&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.90</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.88</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.31</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">3</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Travel adapter&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.50</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.65</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.90</span>, <span class="hljs-number">0.44</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Studio microphone&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.75</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.72</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.80</span>, <span class="hljs-number">0.60</span>]},
]

client.insert(collection_name=collection_name, data=products)
client.load_collection(collection_name=collection_name)

<span class="highlighted-comment-line">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_product_rerank&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price_score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=resource_name,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=xgb_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>النتيجة المتوقعة (المطابقة لاحتمالات <code translate="no">binary:logistic</code> المحلية):</p>
<pre><code translate="no" class="language-plaintext">2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>ينخفض المنتج <code translate="no">1</code> من المركز الأول (بناءً على تشابه المتجهات البحت) إلى المركز الرابع، بينما ينتقل المنتجان <code translate="no">2</code> و <code translate="no">4</code> إلى المركزين الأولين بناءً على احتمالات <code translate="no">binary:logistic</code> المتوقعة.</p>
<p>نظرًا لأن <code translate="no">xgb_chain</code> يعمل على <code translate="no">L0_RERANK</code> ، يقوم Milvus تلقائيًا بفرز المرشحين لكل مقطع حسب الترتيب التنازلي لـ <code translate="no">$score</code> المتنبأ به بواسطة XGBoost (مع استخدام <code translate="no">$id</code> بالترتيب التصاعدي كمعيار فاصل في حالة التعادل) قبل تقليص المقاطع. لا تضيف عامل <code translate="no">sort</code> في L0.</p>
<div class="alert note">
<blockquote>
<p>يمكنك أيضًا تمرير <code translate="no">col(&quot;$score&quot;)</code> كإحدى السمات الموضعية إلى <code translate="no">fn.xgboost(...)</code> إذا تم تدريب نموذجك باستخدام درجة تشابه المتجهات كسمة إدخال. حافظ على الموضع الدقيق للسمة المستخدم أثناء التدريب.</p>
</blockquote>
</div>
<h2 id="Choose-between-default-and-raw-output" class="common-anchor-header">اختر بين مخرجات <code translate="no">default</code> و <code translate="no">raw</code> <button data-href="#Choose-between-default-and-raw-output" class="anchor-icon" translate="no">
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
    </button></h2><p>اضبط المعلمة <code translate="no">output</code> بناءً على ما إذا كان التقييم اللاحق يتوقع احتمالات محولة أم هوامش شجرة أولية:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code></th><th style="text-align:left"><code translate="no">binary:logistic</code></th><th style="text-align:left"><code translate="no">reg:squarederror</code></th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (الافتراضي)</td><td style="text-align:left">يطبق التحويل السيغمويدي ويعيد احتمالية في <code translate="no">(0, 1)</code>.</td><td style="text-align:left">يعيد التنبؤ الأولي بالانحدار.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;raw&quot;</code></td><td style="text-align:left">يعيد هامش لوغاريتم الاحتمالات الخام قبل التحويل السيغمويدي.</td><td style="text-align:left">يعيد التنبؤ الأولي بالانحدار.</td></tr>
</tbody>
</table>
<p>لفحص هوامش الشجرة الأولية بدلاً من احتمالات سيغمويد، قم بتعيين <code translate="no">output=&quot;raw&quot;</code>:</p>
<pre><code translate="no" class="language-python">xgb_raw_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_raw_margin&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
    fn.xgboost(
        col(<span class="hljs-string">&quot;price_score&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
        model_resource=resource_name,
<span class="highlighted-wrapper-line">        output=<span class="hljs-string">&quot;raw&quot;</span>,</span>
    ),
)

raw_results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=xgb_raw_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> raw_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>الناتج المتوقع (هوامش لوغاريتم الاحتمالات الأولية قبل تطبيق التحويل السيغمويدي):</p>
<pre><code translate="no" class="language-plaintext">2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>يظل ترتيب التصنيف كما هو لأن دالة سيغمويد أحادية الاتجاه، بينما تعكس الدرجات المُرجعة هوامش لوغ الأرجحية الأولية (موجبة للمنتجات ذات الترتيب الأعلى، وسالبة للمنتجات ذات الترتيب الأدنى).</p>
<h2 id="Update-or-remove-a-model-resource" class="common-anchor-header">تحديث أو إزالة مورد نموذج<button data-href="#Update-or-remove-a-model-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>لنشر نموذج UBJ الذي تمت إعادة تدريبه دون إعادة تشغيل QueryNodes، قم بتحميل كائن <code translate="no">.ubj</code> الجديد إلى مفتاح كائن جديد وقم بتسجيله تحت اسم <code translate="no">model_resource</code> جديد (أو قم بإزالة اسم المورد وإعادة إضافته). تقوم QueryNodes بإزالة معالجات النماذج المخزنة مؤقتًا القديمة تلقائيًا عند مزامنة موارد الملفات.</p>
<p>إزالة مورد نموذج بعد أن لا تشير إليه أي عمليات بحث نشطة:</p>
<pre><code translate="no" class="language-python">client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">التنظيف<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>قم بإسقاط مجموعة العينات وإزالة مورد ملف العينات عند الانتهاء:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">الخطوات التالية<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>راجع جميع معلمات <code translate="no">fn.xgboost</code> وقواعد المراحل في <a href="/docs/ar/function-chain-reference.md">مرجع سلسلة الوظائف</a>.</li>
<li>دمج تقييم L0 XGBoost مع الدمج عالي المستوى في " <a href="/docs/ar/rerank-hybrid-search-with-function-chain.md">إعادة ترتيب البحث الهجين باستخدام سلسلة الوظائف</a>".</li>
<li>قم بإدارة موارد الملفات البعيدة عبر عمليات النشر في " <a href="/docs/ar/manage-file-resources.md">إدارة موارد الملفات</a>".</li>
</ul>
