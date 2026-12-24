---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  يُعد الفهرس SPARSE_INVERTED_INDEX نوعًا من الفهارس يستخدمه Milvus لتخزين
  المتجهات المتفرقة والبحث فيها بكفاءة. ويستفيد هذا النوع من الفهارس من مبادئ
  الفهرسة المعكوسة لإنشاء بنية بحث عالية الكفاءة للبيانات المتفرقة.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>فهرس <code translate="no">SPARSE_INVERTED_INDEX</code> هو نوع من الفهارس يستخدمه Milvus لتخزين المتجهات المتفرقة والبحث فيها بكفاءة. وهو يبني بنية معكوسة من الأبعاد غير الصفرية في المتجهات المتفرقة. يمكنك استخدام هذا الفهرس للبحث عن النص الكامل باستخدام BM25 وللبحث عن التضمين المتفرق استنادًا إلى حاصل الضرب الداخلي.</p>
<p>لمزيد من المعلومات حول حقول المتجهات المتفرقة وأنواع المقاييس والبحث عن النص الكامل، راجع <a href="/docs/ar/sparse_vector.md">«المتجهات المتفرقة</a>» <a href="/docs/ar/metric.md">و«أنواع المقاييس</a>» <a href="/docs/ar/full-text-search.md">و«البحث عن النص الكامل</a>».</p>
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
    </button></h2><p>لإنشاء فهرس " <code translate="no">SPARSE_INVERTED_INDEX</code> " على حقل متجهات متفرقة في Milvus، استخدم طريقة " <code translate="no">add_index()</code> " وحدد المعلمات " <code translate="no">index_type</code>" و" <code translate="no">metric_type</code>" و"index".</p>
<p>بالنسبة للبحث عن النص الكامل باستخدام BM25، قم بإنشاء الفهرس على حقل المتجهات المتفرقة الذي تم إنشاؤه بواسطة دالة BM25. اضبط <code translate="no">metric_type</code> على <code translate="no">BM25</code>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>بالنسبة للبحث باستخدام التضمين المتفرق، قم بإنشاء الفهرس على حقل متجهات متفرقة يخزن متجهات متفرقة تم إنشاؤها خارجيًا. اضبط <code translate="no">metric_type</code> على <code translate="no">IP</code>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>في التكوينات السابقة:</p>
<ul>
<li><p><code translate="no">index_type</code>: نوع الفهرس المراد إنشاؤه. اضبط هذه القيمة على <code translate="no">SPARSE_INVERTED_INDEX</code>.</p></li>
<li><p><code translate="no">metric_type</code>: المقياس المستخدم لحساب التشابه بين المتجهات المتفرقة. القيم الصالحة:</p>
<ul>
<li><p><code translate="no">BM25</code>: يستخدم نظام تقييم الصلة BM25 للبحث عن النص الكامل.</p></li>
<li><p><code translate="no">IP</code> (المنتج الداخلي): يقيس تشابه المتجهات المتفرقة باستخدام المنتج النقطي.</p></li>
</ul>
<p>للحصول على التفاصيل، راجع <a href="/docs/ar/metric.md">«أنواع المقاييس</a> » <a href="/docs/ar/full-text-search.md">و«البحث</a> عن <a href="/docs/ar/full-text-search.md">النص الكامل</a>».</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: الخوارزمية المستخدمة لإنشاء الفهرس والاستعلام عنه. القيم الصالحة:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: معالجة الاستعلامات بنظام «المستند الواحد في كل مرة» (Document-at-a-Time) باستخدام MaxScore. هذا هو الإعداد الافتراضي لـ «الاستعلامات ذات عدد محدد من المستندات» ( <code translate="no">BM25</code>). لمزيد من المعلومات الأساسية، راجع <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">«تقييم الاستعلامات: الاستراتيجيات والتحسينات</a>».</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: معالجة استعلامات WAND بنظام «مستند واحد في كل مرة». هذه الخوارزمية مناسبة لقيم topK الأصغر أو الاستعلامات الأقصر. لمزيد من المعلومات الأساسية، راجع <a href="https://dl.acm.org/doi/10.1145/956863.956944">«تقييم الاستعلامات بكفاءة باستخدام عملية استرجاع ذات مستويين</a>».</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: معالجة الاستعلام «مصطلح واحد في كل مرة» (Term-at-a-Time) الأساسية. استخدم هذا الخيار كخط أساس أو عندما تحتاج إلى أن تتكيف عملية التقييم ديناميكيًا مع إحصائيات المجموعة الشاملة مثل متوسط طول المستند.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: معالجة استعلامات MaxScore باستخدام بيانات تعريفية للدرجة القصوى على مستوى الكتلة. للحصول على معلومات أساسية، راجع <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«استرجاع أسرع للوثائق Top-k باستخدام فهارس Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: معالجة الاستعلامات باستخدام طريقة WAND مع بيانات تعريفية للدرجة القصوى على مستوى الكتلة. لمزيد من المعلومات الأساسية، راجع <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«استرجاع المستندات Top-k بشكل أسرع باستخدام فهارس Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: فهرس معكوس متفرق يعتمد على نوافذ ثابتة لمعرفات المستندات، مع تسريع SIMD للبحث. هذا هو الإعداد الافتراضي لـ <code translate="no">IP</code>. لمزيد من التفاصيل، راجع <a href="https://arxiv.org/abs/2509.08395">ورقة SINDI البحثية</a>.</p></li>
</ul>
<p>إذا لم تحدد <code translate="no">inverted_index_algo</code> ، فسيختار Milvus الخوارزمية الافتراضية بناءً على <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> لـ <code translate="no">BM25</code> ، و <code translate="no">SINDI</code> لـ <code translate="no">IP</code>.</p>
<p>لمعرفة المزيد عن معلمات الإنشاء المتاحة لمؤشر <code translate="no">SPARSE_INVERTED_INDEX</code> ، راجع <a href="/docs/ar/sparse-inverted-index.md#Index-building-params">معلمات إنشاء المؤشر</a>.</p></li>
</ul>
<p>بمجرد تكوين معلمات الفهرس، يمكنك إنشاء الفهرس باستخدام الطريقة <code translate="no">create_index()</code> مباشرةً أو عن طريق تمرير معلمات الفهرس في الطريقة <code translate="no">create_collection</code>. لمزيد من التفاصيل، راجع <a href="/docs/ar/create-collection.md">إنشاء مجموعة</a>.</p>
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
<p>بالنسبة للبحث عن النص الكامل باستخدام BM25، استخدم النص الخام كاستعلام. يقوم Milvus بتحويل نص الاستعلام إلى متجه متفرق من خلال دالة BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>بالنسبة للبحث باستخدام التضمين المتفرق، استخدم قاموس المتجهات المتفرقة كمتجه الاستعلام.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>بشكل افتراضي، يستخدم Milvus خوارزمية البحث التي تم تكوينها للفهرس.</p>
<p>لمعرفة المزيد عن معلمات البحث المتاحة لفهرس <code translate="no">SPARSE_INVERTED_INDEX</code> ، راجع <a href="/docs/ar/sparse-inverted-index.md#Index-specific-search-params">معلمات البحث الخاصة بالفهرس</a>.</p>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">params</code> عند <a href="/docs/ar/sparse-inverted-index.md#Build-index">إنشاء فهرس</a>.</p>
<table>
   <tr>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>الخوارزمية المستخدمة لإنشاء الفهرس والاستعلام عنه. وهي تحدد كيفية معالجة الفهرس للاستعلامات.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>، <code translate="no">"DAAT_WAND"</code> ، <code translate="no">"TAAT_NAIVE"</code> ، <code translate="no">"BLOCK_MAX_MAXSCORE"</code> ، <code translate="no">"BLOCK_MAX_WAND"</code> ، <code translate="no">"SINDI"</code></p><p>القيمة الافتراضية: <code translate="no">"DAAT_MAXSCORE"</code> لـ <code translate="no">BM25</code> ؛ <code translate="no">"SINDI"</code> لـ <code translate="no">IP</code>.</p></td>
     <td><p>استخدم <code translate="no">"DAAT_MAXSCORE"</code> لأحمال عمل البحث عن النص الكامل في BM25 ذات قيم k العالية أو الاستعلامات التي تحتوي على العديد من المصطلحات.</p><p>استخدم <code translate="no">"DAAT_WAND"</code> لأحمال عمل BM25 ذات قيم k صغيرة أو الاستعلامات القصيرة.</p><p>استخدم <code translate="no">"TAAT_NAIVE"</code> كخط أساس، أو عندما تحتاج إلى أن تتكيف عملية التقييم ديناميكيًا مع إحصائيات المجموعة الشاملة مثل متوسط طول المستند.</p><p>استخدم <code translate="no">"BLOCK_MAX_MAXSCORE"</code> أو <code translate="no">"BLOCK_MAX_WAND"</code> لاستخدام بيانات التعريف ذات الدرجة القصوى على مستوى الكتلة لتقليص الاستعلامات.</p><p>استخدم <code translate="no">"SINDI"</code> للبحث عن التضمين المتفرق باستخدام <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>يتحكم في دقة تخزين قيم قائمة النشر في الفهرس. تقلل الأنواع ذات الدقة الأقل من استخدام الذاكرة وتسرع عملية البحث، ربما على حساب معدل الاسترجاع. يتم الاحتفاظ بالنوع المختار في الفهرس واستعادته تلقائيًا عند التحميل.</p></td>
     <td><p>بالنسبة لـ <code translate="no">IP</code>: <code translate="no">fp16</code> (الافتراضي)، <code translate="no">fp32</code> ، <code translate="no">e5m7</code></p><p>بالنسبة لـ <code translate="no">BM25</code>: <code translate="no">u16</code> (الافتراضي)، <code translate="no">u8</code> ، <code translate="no">u32</code> ، <code translate="no">u4_lut</code> ، <code translate="no">u4_lut_u12</code> ، <code translate="no">u4_lut_u16</code> ، <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> هو اسم مستعار لـ <code translate="no">u4_lut_u12</code>. لمزيد من التفاصيل، راجع [ملاحظات التكمية](#Quantization-quant_type).</p></td>
     <td><p>استخدم الإعدادات الافتراضية ما لم تكن بحاجة إلى تعديل التوازن بين الذاكرة والدقة.</p><p>بالنسبة لـ <code translate="no">IP</code> ، استخدم <code translate="no">fp32</code> لاستعادة التقييم بدقة كاملة، أو <code translate="no">e5m7</code> للحصول على أصغر حجم ممكن (يتطلب SINDI مع <code translate="no">sindi_window_size</code> 4096، وإصدار محرك الفهرسة 11 أو أحدث، وعدم استخدام برنامج ترميز الكتل).</p><p>بالنسبة لـ <code translate="no">BM25</code> ، يتطلب <code translate="no">u8</code> فهرس SINDI مغلقًا (إصدار محرك الفهرسة 11 أو أحدث)؛ ويختار <code translate="no">auto</code> <code translate="no">u8</code> أو <code translate="no">u16</code> لفهارس SINDI المغلقة استنادًا إلى <code translate="no">bm25_u8_max_overflow_ratio</code> ، و <code translate="no">u16</code> للفهارس الأخرى.</p><p>تتطلب أنواع U4 LUT فهرس SINDI BM25 مغلقًا تم إنشاؤه بدون تحسين وبدون برنامج ترميز للكتل (<code translate="no">u4_lut_u12</code> يحدد الحد الأقصى لـ <code translate="no">sindi_window_size</code> بـ 4096؛ بينما <code translate="no">u4_lut_u16</code> يسمح بما يصل إلى 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>برنامج الترميز المستخدم لضغط قوائم النشر للخوارزميات غير SINDI. تستخدم فهارس SINDI بدلاً من ذلك الترميز القائم على النوافذ الخاص بها، وتتطلب قيم <code translate="no">quant_type</code> <code translate="no">e5m7</code> و U4 LUT صراحةً ترك هذه المعلمة غير محددة.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>، <code translate="no">block_maskedvbyte</code> ، <code translate="no">block_adaptive</code></p><p>القيمة الافتراضية: <code translate="no">block_adaptive</code> في إصدار محرك الفهرسة 11 أو الأحدث؛ <code translate="no">block_streamvbyte</code> في المحركات الأقدم.</p></td>
     <td><p>اتركها غير محددة ما لم تكن بحاجة إلى برنامج ترميز معين. عادةً ما يوفر <code translate="no">block_adaptive</code> أفضل توازن بين الضغط والسرعة.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>حجم الكتل المستخدمة بواسطة خوارزميات block-max <code translate="no">BLOCK_MAX_MAXSCORE</code> و <code translate="no">BLOCK_MAX_WAND</code>. ينطبق فقط عندما تكون قيمة <code translate="no">inverted_index_algo</code> إحدى هاتين القيمتين.</p></td>
     <td><p>النطاق: [1، 2147483647]</p><p>القيمة الافتراضية: 128</p></td>
     <td><p>تسمح الكتل الأصغر بتقليص الاستعلامات بشكل أكثر دقة على حساب فهرس أكبر. احتفظ بالقيمة الافتراضية ما لم تشر اختبارات الأداء على حمل العمل الخاص بك إلى خلاف ذلك.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>حجم نوافذ معرّف المستند (document-id) التي تستخدمها خوارزمية SINDI. ينطبق فقط عندما تكون قيمة <code translate="no">inverted_index_algo</code> هي <code translate="no">SINDI</code>.</p></td>
     <td><p>النطاق: [1024، 65535]</p><p>القيمة الافتراضية: 4096</p></td>
     <td><p>تعمل النوافذ الأصغر على تحسين دقة عملية تقليص الاستعلامات وسرعة البحث، ولكنها تزيد من حجم الفهرس؛ بينما تعمل النوافذ الأكبر على العكس من ذلك. احتفظ بالقيمة الافتراضية ما لم تشر اختبارات الأداء إلى خلاف ذلك. تتطلب ميزة " <code translate="no">e5m7</code> " أن تكون هذه القيمة 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>ينشئ فهرس SINDI IP مع دعم كامل لتحسين الاستعلام، مما يتيح إعادة ترتيب دقيقة للمرشحين الأوليين بدقة منخفضة في وقت البحث من خلال <code translate="no">refine_k</code> و <code translate="no">refine_query_mass_percentage</code>. ينطبق فقط على فهارس SINDI في حقول <code translate="no">IP</code> مع تكمية <code translate="no">fp16</code> أو <code translate="no">e5m7</code>. يتطلب إصدار محرك الفهرس 11 أو أحدث. متاح بدءًا من Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>، <code translate="no">false</code></p><p>القيمة الافتراضية: <code translate="no">false</code></p></td>
     <td><p>اضبط على <code translate="no">true</code> عندما يحتاج البحث المتفرق في IP إلى استرجاع أعلى ويمكنك تحمل وقت إنشاء إضافي وذاكرة إضافية. لا يمكن للبحث في الفهارس المُحسّنة ضبط <code translate="no">drop_ratio_search</code> ؛ قم بضبط <code translate="no">refine_k</code> و <code translate="no">refine_query_mass_percentage</code> للتحكم في التحسين.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>إعادة ترتيب المستندات داخل فهرس SINDI مغلق لتحسين محلية البيانات وتقليص الاستعلامات. تحتفظ نتائج البحث بمعرفات الصفوف الأصلية. ينطبق فقط على فهارس SINDI المغلقة (يتم تجاهله أثناء استمرار نمو البيانات). يتطلب إصدار محرك الفهرس 11 أو أحدث. متاح بدءًا من Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (افتراضي)، <code translate="no">bp_kmeans</code> (التقسيم التكراري مع مكاسب BP و k-means)</p></td>
     <td><p>استخدم <code translate="no">bp_kmeans</code> للمجموعات الكبيرة التي تكون في الغالب ثابتة حيث تكون سرعة البحث في SINDI مهمة. يضيف وقتًا إضافيًا لعملية الإنشاء.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>تجريبي.</b> يتيح حدود التقييم المحلية للنافذة لفهارس SINDI المختومة؛ ويتم إعادة اشتقاق الحدود عند التحميل باستخدام أداة التقييم المستخدمة. ينطبق على فهارس SINDI المختومة باستخدام تكمية <code translate="no">IP</code> (<code translate="no">fp16</code>) أو <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). يتطلب الإصدار 10 أو أحدث من محرك الفهرسة. متاح بدءًا من Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>، <code translate="no">false</code></p><p>القيمة الافتراضية: <code translate="no">false</code></p></td>
     <td><p>اترك « <code translate="no">false</code> ». هذا الخيار تجريبي: قم بتمكينه فقط عندما تشير اختبارات الأداء أو إرشادات الدعم إلى وجود فائدة لحمل العمل الخاص بك.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>عندما تكون قيمة BM25 <code translate="no">quant_type</code> هي <code translate="no">auto</code> ، فإن النسبة القصوى لعمليات النشر الزائدة التي يتجاوزها الفهرس تختار <code translate="no">u16</code> بدلاً من <code translate="no">u8</code>. ينطبق فقط على فهارس BM25 التي تم تعيين <code translate="no">quant_type</code> فيها على <code translate="no">auto</code>. متاح بدءًا من Milvus 3.0.3.</p></td>
     <td><p>النطاق: [0, 1]</p><p>القيمة الافتراضية: 0.0001 (0.01%)</p></td>
     <td><p>ارفع هذه القيمة لتفضيل استخدام " <code translate="no">u16</code> " بشكل أكثر تكرارًا (تقييم أكثر أمانًا، واستهلاك أكبر للذاكرة)؛ وخفضها لتفضيل استخدام " <code translate="no">u8</code>".</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>يتحكم في تشبع تكرار المصطلحات في تقييم BM25. لا تنطبق هذه المعلمة إلا عندما يكون <code translate="no">metric_type</code> هو <code translate="no">BM25</code>.</p></td>
     <td><p>النطاق الموصى به: [1.2، 2.0]</p><p>القيمة الافتراضية: 1.2</p></td>
     <td><p>قم بزيادة هذه القيمة لإعطاء تردد المصطلح وزنًا أكبر في ترتيب المستندات.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>يتحكم في قوة تطبيع طول المستند لتقييم BM25. لا تنطبق هذه المعلمة إلا عندما تكون قيمة <code translate="no">metric_type</code> هي <code translate="no">BM25</code>.</p></td>
     <td><p>النطاق: [0, 1]</p><p>القيمة الافتراضية: 0.75</p></td>
     <td><p>استخدم قيمة أعلى لتطبيق تطبيع أقوى لطول المستند. استخدم قيمة أقل لتقليل تأثير طول المستند على الترتيب.</p></td>
   </tr>
</table>
<p><strong>المعلمات المهملة</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: تم إهمالها. يقبل Milvus هذه المعلمة من أجل التوافق مع الإصدارات السابقة، لكنها لم تعد تؤثر على كيفية بناء الفهرس المتفرق. استخدم <code translate="no">drop_ratio_search</code> لتقليل الضوضاء عند إجراء الاستعلام.</p></li>
<li><p><code translate="no">refine_factor</code>: مضاعف صحيح قديم تم الاحتفاظ به من أجل التوافق. لا يستخدم البحث المتفرق الحالي هذه المعلمة؛ حيث يتم التحكم في تحسين SINDI بواسطة <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">التكمية (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>يخزن Milvus قيم قائمة النشر لفهرس متفرق بدقة قابلة للتكوين. يقلل النوع ذو الدقة الأقل من استخدام الذاكرة ويحسن سرعة البحث، ربما على حساب الاسترجاع:</p>
<ul>
<li><p><strong>حقول IP</strong>: <code translate="no">fp16</code> (الافتراضي)، <code translate="no">fp32</code> ، و <code translate="no">e5m7</code>. استخدم <code translate="no">fp32</code> عندما تحتاج إلى تقييم المنتج الداخلي بدقة كاملة، أو <code translate="no">e5m7</code> عندما تكون الذاكرة هي الشاغل الرئيسي. يتطلب <code translate="no">e5m7</code> خوارزمية SINDI مع <code translate="no">sindi_window_size</code> 4096، وإصدار محرك الفهرس 11 أو أحدث، وعدم وجود برنامج ترميز الكتل.</p></li>
<li><p><strong>حقول BM25</strong>: <code translate="no">u16</code> (الافتراضي)، <code translate="no">u8</code> ، <code translate="no">u32</code> ، <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code> ، <code translate="no">u4_lut_u16</code> ، و <code translate="no">auto</code>. تتطلب أنواع <code translate="no">u8</code> وأنواع U4 LUT فهرس SINDI مغلقًا على محرك الفهرس الإصدار 11 أو أحدث؛ يتم تحويل <code translate="no">auto</code> إلى <code translate="no">u8</code> أو <code translate="no">u16</code> بالنسبة لفهارس SINDI المغلقة (استنادًا إلى <code translate="no">bm25_u8_max_overflow_ratio</code>) وإلى <code translate="no">u16</code> بالنسبة للفهارس الأخرى.</p></li>
</ul>
<p>يتم حفظ نوع التكمية المحدد في الفهرس واستعادته تلقائيًا عند تحميل الفهرس، لذا لا تحتاج إلى تكراره عند التحميل.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">ضغط قائمة النشر (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>بالنسبة للخوارزميات غير SINDI، يتم ضغط قوائم النشر باستخدام برنامج ترميز الكتل: <code translate="no">block_streamvbyte</code> أو <code translate="no">block_maskedvbyte</code> أو <code translate="no">block_adaptive</code>. في الإصدار 11 أو الأحدث من محرك الفهرس، يكون الإعداد الافتراضي هو <code translate="no">block_adaptive</code> ؛ أما المحركات الأقدم، فيكون الإعداد الافتراضي هو <code translate="no">block_streamvbyte</code>. تستخدم فهارس SINDI الترميز الخاص بها القائم على النوافذ، وتتطلب أنواع التكمية <code translate="no">e5m7</code> وU4 LUT صراحةً ترك هذه المعلمة غير محددة. في معظم الحالات، لا تحتاج إلى تعيين هذه المعلمة.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">ضبط SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (الخوارزمية الافتراضية لـ <code translate="no">IP</code>) تقوم بتجميع معرّفات المستندات في نوافذ ذات حجم ثابت، مما يتيح التقييم المعجل بواسطة SIMD والتشذيب على مستوى النافذة. المعلمات التي من المرجح أن تقوم بضبطها هي:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: يتحكم في التوازن بين دقة عملية التقليم (نوافذ أصغر) وحجم الفهرس (نوافذ أكبر). القيمة الافتراضية 4096 تناسب معظم أحمال العمل.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: يعيد ترتيب المستندات داخل فهرس SINDI مغلق لتحسين التوطين والتشذيب. استخدم <code translate="no">bp_kmeans</code> على المجموعات الكبيرة التي تكون في الغالب ثابتة.</p></li>
<li><p><code translate="no">refine</code>: يتيح تحسين الاستعلام الكامل لمؤشرات SINDI IP. قم بالبناء مع ضبط « <code translate="no">refine</code> » على « <code translate="no">true</code> » وقم بضبط « <code translate="no">refine_k</code> » و« <code translate="no">refine_query_mass_percentage</code> » في وقت البحث لتحسين معدل الاسترجاع.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> و <code translate="no">sindi_bm25_filter_threshold</code>: حدود زمنية للبحث على نسبة المرور المحلي للنافذة في التصفية المسبقة لنشر SINDI. اترك الإعدادات الافتراضية ما لم تشر اختبارات الأداء إلى خلاف ذلك.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> هو خيار تجريبي في وقت البناء لفهارس SINDI المختومة ويتم تعطيله افتراضيًا.</p>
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
    </button></h3><p>يسرد الجدول التالي المعلمات التي يمكن تكوينها في <code translate="no">search_params.params</code> عند <a href="/docs/ar/sparse-inverted-index.md#Search-on-index">البحث في الفهرس</a>.</p>
<table>
   <tr>
     <th><p>المعلمة</p></th>
     <th><p>الوصف</p></th>
     <th><p>نطاق القيمة</p></th>
     <th><p>اقتراح الضبط</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>نسبة القيم الأصغر التي يجب تجاهلها أثناء البحث، مما يساعد على تقليل التشويش.</p></td>
     <td><p>النطاق: [0.0، 1.0) (على سبيل المثال، القيمة 0.2 تتجاهل أصغر 20% من القيم)</p></td>
     <td><p>اضبط هذا المعامل بناءً على مستوى التباعد ومستوى الضوضاء في متجهات الاستعلام الخاصة بك.</p><p>يتحكم هذا المعامل في نسبة القيم ذات المقدار المنخفض التي يتم استبعادها أثناء البحث. يمكن أن تؤدي زيادة هذه القيمة (على سبيل المثال، إلى <code translate="no">0.2</code>) إلى تقليل الضوضاء وتركيز البحث على المكونات الأكثر أهمية، مما قد يحسن الدقة والكفاءة. ومع ذلك، فإن استبعاد المزيد من القيم يمكن أن يقلل أيضًا من معدل الاسترجاع عن طريق استبعاد الإشارات التي قد تكون ذات صلة. اختر قيمة تحقق التوازن بين معدل الاسترجاع والدقة لحمل العمل الخاص بك.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>يتجاوز خوارزمية معالجة الاستعلام المستخدمة في وقت البحث. بشكل افتراضي، يرث البحث الخوارزمية التي تم إنشاء الفهرس بها.</p></td>
     <td><p><code translate="no">INHERIT</code> (افتراضي)، <code translate="no">DAAT_MAXSCORE</code> ، <code translate="no">DAAT_WAND</code> ، <code translate="no">TAAT_NAIVE</code> ، <code translate="no">BLOCK_MAX_MAXSCORE</code> ، <code translate="no">BLOCK_MAX_WAND</code> ، <code translate="no">SINDI</code></p></td>
     <td><p>اتركه غير محدد في معظم الحالات. يدعم فهرس SINDI فقط <code translate="no">SINDI</code> أو <code translate="no">INHERIT</code> ؛ ولا يمكن للفهرس الأخرى استخدام <code translate="no">SINDI</code> أثناء البحث.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>يضبط الدرجات القصوى لكل بُعد المخزنة مؤقتًا في الفهرس، ويتحكم في مدى قوة خوارزميات معالجة الاستعلامات في استبعاد المرشحين.</p></td>
     <td><p>النطاق: [0.5، 1.3]</p><p>القيمة الافتراضية: 1.05</p></td>
     <td><p>تؤدي القيم التي تزيد عن 1.0 إلى تقليص أقل صرامة (استرجاع أكثر أمانًا، سرعة أقل)؛ بينما تؤدي القيم التي تقل عن 1.0 إلى تقليص أكثر صرامة. اترك القيمة الافتراضية ما لم تشر اختبارات الأداء إلى خلاف ذلك.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>الحد الأدنى الفعلي لعدد إدخالات الاستعلام غير الصفرية (NNZ) الذي يتم عنده استخدام مسار التقييم MaxScore الخاص بالنافذة المجمعة. متاح بدءًا من Milvus 3.0.3.</p></td>
     <td><p>النطاق: [0، 2147483647]</p><p>القيمة الافتراضية: 20</p></td>
     <td><p>اترك الإعداد الافتراضي.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>الحد الأقصى لنسبة المرور المحلية للنافذة للتصفية المسبقة لنشر SINDI IP. يؤدي تعيين هذه القيمة على « <code translate="no">0</code> » إلى تعطيل التصفية المسبقة. ينطبق فقط عندما يستخدم الفهرس SINDI مع « <code translate="no">IP</code> ». متاح بدءًا من Milvus 3.0.5.</p></td>
     <td><p>النطاق: [0, 1]</p><p>القيمة الافتراضية: 1/512 (≈ 0.002)</p></td>
     <td><p>اترك الإعداد الافتراضي. تؤدي القيم الأقل إلى جعل التصفية المسبقة أكثر قوة، مما يضحي بالاسترجاع مقابل السرعة.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>الحد الأقصى لنسبة المرور المحلية للنافذة للتصفية المسبقة لـ SINDI BM25. يؤدي تعيين هذه القيمة إلى <code translate="no">0</code> إلى تعطيل التصفية المسبقة. ينطبق فقط عندما يستخدم الفهرس SINDI مع <code translate="no">BM25</code>. متاح بدءًا من Milvus 3.0.5.</p></td>
     <td><p>النطاق: [0, 1]</p><p>القيمة الافتراضية: 1/64 (≈ 0.0156)</p></td>
     <td><p>اترك الإعداد الافتراضي. تؤدي القيم الأقل إلى جعل التصفية المسبقة أكثر قوة، مما يضحي بالاسترجاع مقابل السرعة.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>المضاعف لمجموعة المرشحين الأولية المستخدمة في تحسين SINDI: حجم المجموعة هو <code translate="no">ceil(k × refine_k)</code>. لا يسري إلا على الفهارس التي تم إنشاؤها مع تعيين <code translate="no">refine</code> على <code translate="no">true</code> ؛ ولا يمكن للبحث في هذه الفهارس تعيين <code translate="no">drop_ratio_search</code>. يدعم البحث top-k فقط (يتطلب البحث عن النطاق والمكررات القيمة الافتراضية). متاح بدءًا من Milvus 3.0.5.</p></td>
     <td><p>النطاق: [1.0, +∞)</p><p>القيمة الافتراضية: 1.0</p></td>
     <td><p>قم بزيادة القيمة (على سبيل المثال، من 2.0 إلى 5.0) لتحسين معدل الاسترجاع في الفهارس المُحسّنة على حساب زمن استجابة البحث.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>نسبة وزن الاستعلام المحتفظ بها في المرحلة الأولية من تحسين SINDI، والتي تُطبق على الأبعاد المفهرسة. لا يسري مفعولها إلا على الفهارس التي تم إنشاؤها مع تعيين <code translate="no">refine</code> على <code translate="no">true</code>. يدعم البحث top-k فقط (يتطلب البحث النطاقي والمكررات القيمة الافتراضية). متاح بدءًا من Milvus 3.0.5.</p></td>
     <td><p>النطاق: (0, 1]</p><p>القيمة الافتراضية: 1.0</p></td>
     <td><p>اخفض القيمة إلى أقل من 1.0 لتقليل تكلفة المرحلة الأولية في الاستعلامات الطويلة جدًّا؛ احتفظ بالقيمة 1.0 ما لم تكن خسارة الاسترجاع مقبولة.</p></td>
   </tr>
</table>
