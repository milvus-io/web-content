---
id: import-data.md
order: 1
title: استيراد البيانات
summary: توضح هذه الصفحة الإجراءات اللازمة لاستيراد البيانات المعدة مسبقًا.
---
<h1 id="Import-data" class="common-anchor-header">استيراد البيانات<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>توضح هذه الصفحة إجراءات استيراد البيانات المعدة مسبقًا.</p>
<h2 id="Before-you-start" class="common-anchor-header">قبل البدء<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>لقد قمت بالفعل بإعداد بياناتك وإتاحتها لـ Milvus بإحدى الطرق التالية:</p>
<ul>
<li><p>وضعها في دلو Milvus.</p>
<p>وإذا لم تكن قد قمت بذلك، فيجب عليك استخدام <strong>RemoteBulkWriter</strong> لإعداد بياناتك أولاً، والتأكد من أن البيانات المعدة قد تم نقلها بالفعل إلى دلو Milvus على مثيل MinIO الذي تم تشغيله مع مثيل Milvus الخاص بك. لمزيد من التفاصيل، راجع " <a href="/docs/ar/prepare-source-data.md">إعداد البيانات المصدر</a>".</p></li>
<li><p>احتفظ بها في سلة خارجية متوافقة مع S3 ودع مهمة الاستيراد تقرأها مباشرةً.</p>
<p>يمكن لعملية الاستيراد المجمّع العادية قراءة ملفات JSON وJSONL وCSV وParquet وNumPy مباشرةً من سلة خارجية متوافقة مع S3 باستخدام خيارات الاستيراد " <code translate="no">storage.*</code> " لكل طلب، دون الحاجة إلى نسخ الملفات إلى سلة Milvus أولاً. لمزيد من التفاصيل، راجع " <a href="#Import-from-an-external-S3-compatible-bucket">الاستيراد من سلة خارجية متوافقة مع S3</a>".</p></li>
</ul></li>
<li><p>لقد قمت بالفعل بإنشاء مجموعة بالمخطط الذي تستخدمه لإعداد بياناتك. إذا لم تكن قد قمت بذلك، فراجع <a href="/docs/ar/manage-collections.md">إدارة المجموعات</a>.</p></li>
</ul>
<div class="language-python">
<p>يُنشئ مقتطف الشفرة التالي مجموعة بسيطة باستخدام المخطط المحدد. لمزيد من المعلومات حول المعلمات، راجع <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> و <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> في مرجع SDK.</p>
</div>
<div class="language-java">
<p>يُنشئ المقتطف البرمجي التالي مجموعة بسيطة باستخدام المخطط المحدد. لمزيد من المعلومات حول المعلمات، راجع <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> في مرجع SDK.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">استيراد البيانات<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>إذا كان مسار العمل الخاص بك قد يعيد محاولة طلب استيراد فاشل أو انتهت مهلته، فقم بتمييز المهمة بمفتاح التكرار؛ انظر <a href="/docs/ar/idempotent-import.md">الاستيراد المجمّع القابل للتكرار</a>.</p>
<p>لاستيراد البيانات المعدة، يجب عليك إنشاء مهمة استيراد على النحو التالي:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>يحتوي نص الطلب على حقلين:</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>اسم المجموعة المستهدفة.</p></li>
<li><p><code translate="no">files</code></p>
<p>قائمة من قوائم مسارات الملفات النسبية لمسار الجذر لحاوية Milvus على مثيل MinIO الذي تم تشغيله مع مثيل Milvus الخاص بك. القوائم الفرعية المحتملة هي كما يلي:</p>
<ul>
<li><p><strong>ملفات JSON</strong></p>
<p>إذا كان الملف المُعد بتنسيق JSON، <strong>فيجب أن تحتوي كل قائمة فرعية على مسار ملف JSON واحد مُعد</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>ملفات Parquet</strong></p>
<p>إذا كان الملف المُعد بتنسيق Parquet، <strong>فيجب أن تحتوي كل قائمة فرعية على مسار ملف Parquet واحد مُعد</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>النتائج المحتملة هي كما يلي:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">الاستيراد من دلو خارجي متوافق مع S3<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>بدلاً من نسخ الملفات إلى دلو Milvus، يمكنك توجيه مهمة الاستيراد مباشرةً إلى دلو خارجي متوافق مع S3 عن طريق تمرير خيارات <code translate="no">storage.*</code> في خريطة <code translate="no">options</code> الخاصة بجسم الطلب. وبذلك تمتلك مهمة الاستيراد اتصالًا مخصصًا بالمصدر: حيث تُقرأ جميع ملفات البيانات من الحاوية المصدر التي تحددها، بينما تظل المقاطع والفهارس والملفات الوسيطة ونتائج الاستيراد تُكتب إلى وحدة التخزين المُعدة الخاصة بالمجموعة.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>الخيار</th><th>المتطلبات / الإعداد الافتراضي</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>اختياري. يُدعم <code translate="no">remote</code> فقط وهو الإعداد الافتراضي.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>مطلوب. مضيف أو <code translate="no">host:port</code> ، بدون مخطط أو بيانات اعتماد أو مسار أو استعلام أو جزء، على سبيل المثال <code translate="no">s3.us-east-1.amazonaws.com</code>.</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>مطلوب. اسم دلو S3 صالح.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>مطلوب. مفتاح وصول ثابت لحاوية المصدر.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>مطلوب. مفتاح سري ثابت يطابق مفتاح الوصول.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>قيمة منطقية اختيارية، <code translate="no">true</code> بشكل افتراضي.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>اختياري. عند حذفه، يتم تطبيق اكتشاف المنطقة من خلال SDK للتخزين.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>قيمة منطقية اختيارية، <code translate="no">false</code> بشكل افتراضي.</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>أسماء الخيارات حساسة لحالة الأحرف. يتطلب توفير أي خيار <code translate="no">storage.*</code> تكوينًا كاملاً ومستقلاً للمصدر: لا يرث المصدر أبدًا بيانات اعتماد المجموعة أو إعدادات IAM أو الحاوية أو المسار الجذري. تؤدي الخيارات المفقودة أو المكررة أو غير المعروفة أو غير الصحيحة إلى فشل الطلب قبل جدولة المهمة.</li>
<li><code translate="no">files</code> هي مفاتيح كائنات كاملة <strong>بالنسبة لحاوية المصدر</strong>، مثل <code translate="no">exports/part-000.parquet</code>. يتم رفض <code translate="no">/</code> وأنظمة URI (<code translate="no">s3://</code> ، <code translate="no">https://</code>) في بداية العنوان، ويتم تمرير المفاتيح إلى حاوية المصدر كما هي: لا يتم إضافة مسار جذر في البداية، ولا يتم توحيد مكونات النقطة أو الفواصل المتكررة. تظل المفاتيح التي تحتوي على فاصلة صالحة.</li>
<li>تُعد أذونات قراءة الكائنات (GET/HEAD) كافية عند توفير <code translate="no">storage.region</code> ؛ وقد يتطلب حذف المنطقة اكتشاف موقع الحاوية. يقتصر الاستيراد على القراءة من الحاوية المصدر — ولا يتم اللجوء أبدًا إلى قراءة حاوية Milvus في حالة فشل المصدر.</li>
<li><code translate="no">storage.*</code> يتم حجب القيم، بما في ذلك بيانات الاعتماد، في السجلات وإزالتها من مهمة الاستيراد بمجرد وصولها إلى حالة نهائية.</li>
</ul>
</div>
<p><strong>قيود عمليات الاستيراد من الدلاء الخارجية</strong></p>
<ul>
<li><code translate="no">storage.*</code> يتم دعم الخيارات فقط لعمليات استيراد الملفات العادية (JSON، JSONL، CSV، Parquet، NumPy). ولا يمكن دمجها مع عمليات استعادة النسخ الاحتياطية، أو عمليات الاستيراد المستندة إلى اللقطات، أو عمليات استيراد المقاطع المخصصة للحذف فقط.</li>
<li>يتم رفض عمليات الاستيراد من الحاويات الخارجية في المجموعة التي تتميز بتوبولوجيا النسخ المتماثل (CDC)، حتى عند تمكين عمليات الاستيراد العادية في المجموعات التي تتميز بالنسخ المتماثل باستخدام الالتزام اليدوي.</li>
<li>يجب ترقية جميع الوكلاء والمنسقين وعمال الاستيراد في المجموعة إلى إصدار يدعم هذه الخيارات قبل استخدامها. يتجاهل العمال الأقدم الخيارات غير المعروفة بصمت ويقرؤون من تخزين المجموعة بدلاً من ذلك.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> المعلمات<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> هي غلاف بسيط حول <code translate="no">POST /v2/vectordb/jobs/import/create</code>. بالإضافة إلى
المثال أعلاه، فإنها تكشف عن المعلمات التالية (PyMilvus 2.6 والإصدارات الأحدث).</p>
<table>
<thead>
<tr><th>المعلمة</th><th>النوع</th><th>الوصف</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>عنوان الخادم، على سبيل المثال <code translate="no">http://127.0.0.1:19530</code> أو <code translate="no">https://api.cloud.zilliz.com</code>.</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>المجموعة المستهدفة.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>قاعدة البيانات المستهدفة. يتم إرسالها كرأس <code translate="no">DB-Name</code> لـ RBAC.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>الملفات المتاحة بالفعل لمثيل Milvus، على سبيل المثال على MinIO. هذه <strong>مسارات من جانب الخادم، وليست عناوين URL للكائنات</strong>. كل قائمة فرعية عبارة عن ملف JSON أو Parquet واحد، أو مجموعة واحدة من ملفات NumPy. عندما يحمل <code translate="no">options</code> إعدادات المصدر <code translate="no">storage.*</code> ، يكون كل إدخال بدلاً من ذلك مفتاح كائن نسبي إلى دلو المصدر الخارجي؛ انظر <a href="#Import-from-an-external-S3-compatible-bucket">الاستيراد من دلو خارجي متوافق مع S3</a>.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>قسم الهدف. يتم تمريره عبر حجج كلمات رئيسية إضافية بدلاً من معلمة مُعلنة، لذا من السهل تجاهله في التوقيع. اتركه فارغًا للمجموعات التي تستخدم مفتاح تقسيم.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>عنوان URL لكائن واحد على تخزين الكائنات السحابي. تم استبداله بـ <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>عناوين URL للكائنات في تخزين الكائنات السحابي، على سبيل المثال <code translate="no">s3://bucket/prefix/1.parquet</code>. كل قائمة فرعية تمثل كائنًا واحدًا أو بادئة واحدة تنتهي بـ <code translate="no">/</code>. استخدم هذا <strong>بدلاً من</strong> <code translate="no">files</code> ؛ فهما وسيلتا نقل مختلفتان، وليستا مترادفتين.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>معرف مجموعة Zilliz Cloud.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>معرف مشروع Zilliz Cloud، لقواعد بيانات المشروع.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>منطقة قاعدة بيانات المشروع.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>مفتاح واجهة برمجة التطبيقات (API)، أو <code translate="no">username:password</code> للمثيل الذي يتم استضافته ذاتيًا.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td>بيانات اعتماد تخزين الكائنات لـ <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>رمز الجلسة لبيانات اعتماد تخزين الكائنات قصيرة الأجل.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>وحدة تخزين Zilliz Cloud المراد الاستيراد منها. يتطلب <code translate="no">data_paths</code>.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td>المسارات داخل <code translate="no">volume_name</code>. كل قائمة فرعية تمثل ملفًا واحدًا أو بادئة واحدة تنتهي بـ <code translate="no">/</code>.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> أو <code translate="no">str</code></td><td>التحقق من شهادة TLS الخاصة بالخادم؛ <code translate="no">True</code> بشكل افتراضي. يتم التعامل مع السلسلة على أنها مسار حزمة CA.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> أو <code translate="no">tuple</code></td><td>شهادة العميل لـ TLS المتبادل: مسار ملف، أو زوج <code translate="no">('cert', 'key')</code>.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>رؤوس HTTP إضافية مدمجة في الطلب؛ وتكون لقيم المتصل الأسبقية. استخدمها لإرسال مفتاح التماثل، على سبيل المثال <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code> ؛ انظر <a href="/docs/ar/idempotent-import.md">الاستيراد المجمّع المتماثل</a>.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>يتم توجيه خيارات الاستيراد الإضافية إلى الخادم في نص الطلب، مثل <code translate="no">auto_commit</code> ، أو مفاتيح <code translate="no">storage.*</code> التي تقرأ الملفات المصدرية من دلو خارجي متوافق مع S3؛ انظر <a href="#Import-from-an-external-S3-compatible-bucket">الاستيراد من دلو خارجي متوافق مع S3</a>.</td></tr>
</tbody>
</table>
<p>يتم توجيه أي حجج كلمات رئيسية متبقية إلى <code translate="no">requests.post</code> ، لذا فإن <code translate="no">timeout</code> و <code translate="no">proxies</code>
تعملان كما هو الحال هناك. يرسل الغلاف مهلة انتظار مدتها 20 ثانية بشكل افتراضي.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">عمليات الاستيراد من اللقطات في تكرار CDC<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>تدعم عمليات الاستيراد القائمة على اللقطات خيارًا إضافيًا يقوم بقص ذيل اللقطة عند نقطة التفريغ لكل قناة في المجموعة المصدرية بحيث لا يقوم إعادة تشغيل CDC بتكرارها. تعد عمليات الاستيراد القائمة على اللقطات إلى مجموعة موجودة بالفعل جزءًا من أدوات النسخ الاحتياطي والاستعادة بدلاً من تدفق الاستيراد العادي؛ لمزيد من التفاصيل، راجع <a href="/docs/ar/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">وثائق Milvus CDC</a>.</p>
<h2 id="Check-import-progress" class="common-anchor-header">التحقق من تقدم عملية الاستيراد<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>بمجرد الحصول على معرّف مهمة الاستيراد، يمكنك التحقق من تقدم عملية الاستيراد على النحو التالي:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>الاستجابة المحتملة هي كما يلي:</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">سرد مهام الاستيراد<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>يمكنك عرض قائمة بجميع مهام الاستيراد المتعلقة بمجموعة معينة على النحو التالي:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>القيم المحتملة هي كما يلي:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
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
    </button></h2><ul>
<li><p>يجب ألا يتجاوز حجم كل ملف استيراد <strong>16 جيجابايت</strong>.</p></li>
<li><p>يجب ألا يتجاوز الحد الأقصى لعدد الملفات لكل طلب استيراد <strong>1024 ملفًا</strong>. يمكن أن يحتوي كل طلب استيراد على 16 جيجابايت كحد أقصى لكل ملف * 1024 ملفًا = 16 تيرابايت من البيانات.</p></li>
<li><p>يقتصر الحد الأقصى لعدد طلبات الاستيراد المتزامنة على <strong>1024</strong> طلبًا.</p></li>
</ul>
<ul>
<li><p>يمكن تحديد اسم قسم واحد فقط في طلب الاستيراد. إذا لم يتم تحديد اسم قسم، فسيتم إدراج البيانات في القسم الافتراضي. بالإضافة إلى ذلك، لا يمكنك تعيين اسم قسم في طلب الاستيراد إذا كنت قد قمت بتعيين مفتاح القسم في المجموعة الهدف.</p></li>
<li><p>تنطبق خيارات « <code translate="no">storage.*</code> » التي تقرأ الملفات المصدرية من دلو خارجي على عمليات استيراد الملفات العادية فقط. ولا يمكن دمجها مع عمليات استعادة النسخ الاحتياطية، أو عمليات الاستيراد المستندة إلى اللقطات، أو عمليات استيراد المقاطع المخصصة للحذف فقط، أو طوبولوجيات النسخ المتماثل (CDC). لمزيد من التفاصيل، راجع <a href="#Import-from-an-external-S3-compatible-bucket">«الاستيراد من دلو خارجي متوافق مع S3</a>».</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">القيود<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>قبل استيراد البيانات، تأكد من أنك قد أخذت في الاعتبار القيود المتعلقة بسلوكيات Milvus التالية:</p>
<ul>
<li><p>القيود المتعلقة بسلوك التحميل:</p>
<ul>
<li>إذا تم تحميل مجموعة بالفعل قبل الاستيراد، فيمكنك استخدام وظيفة « <code translate="no">refresh_load</code> » لتحميل البيانات المستوردة حديثًا بعد اكتمال عملية الاستيراد.</li>
</ul></li>
<li><p>القيود المتعلقة بسلوكيات الاستعلام والبحث:</p>
<ul>
<li><p>قبل أن تصبح حالة مهمة الاستيراد " <strong>مكتملة" (Completed</strong>)، من المؤكد أن البيانات المستوردة حديثًا لن تظهر في عمليات الاستعلام والبحث.</p></li>
<li><p>بمجرد أن تصبح حالة المهمة " <strong>مكتملة</strong>"،</p>
<ul>
<li><p>وإذا لم تكن المجموعة محملة، يمكنك استخدام الدالة <code translate="no">load</code> لتحميل البيانات المستوردة حديثًا.</p></li>
<li><p>وإذا كانت المجموعة قد تم تحميلها بالفعل، فيمكنك استدعاء الدالة <code translate="no">load(is_refresh=True)</code> لتحميل البيانات المستوردة.</p></li>
</ul></li>
</ul></li>
<li><p>القيود المتعلقة بسلوك الحذف:</p>
<ul>
<li><p>قبل أن تصبح حالة مهمة الاستيراد <strong>"مكتملة</strong>"، لا يُضمن نجاح الحذف وقد ينجح أو لا ينجح.</p></li>
<li><p>يُضمن نجاح الحذف بعد أن تصبح حالة المهمة " <strong>مكتملة</strong> ".</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">التوصيات<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>نوصي بشدة باستخدام ميزة الاستيراد متعدد الملفات، والتي تتيح لك تحميل عدة ملفات في طلب واحد. لا تعمل هذه الطريقة على تبسيط عملية الاستيراد فحسب، بل تعزز أيضًا أداء الاستيراد بشكل كبير. وفي الوقت نفسه، من خلال دمج عمليات التحميل، يمكنك تقليل الوقت المستغرق في إدارة البيانات وجعل سير عملك أكثر كفاءة.</p>
