---
id: alter-external-collection-schema.md
title: تعديل مخطط المجموعة الخارجيةCompatible with Milvus 3.0.x
summary: >-
  تعرف على كيفية عرض حقل إضافي من مصدر بيانات خارجي في مجموعة خارجية موجودة
  بالفعل.
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">تعديل مخطط المجموعة الخارجية<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>غالبًا ما تتطور مصادر البيانات الخارجية بعد إنشاء مجموعة خارجية. على سبيل المثال، قد تتضمن جدول Lakehouse الذي يخزن بالفعل التضمينات في وقت لاحق حقلًا عدديًا جديدًا، مثل النتيجة أو الفئة أو الطابع الزمني، الذي تريد إرجاعه في نتائج الاستعلام أو استخدامه في عوامل التصفية.</p>
<p>بدلاً من إعادة إنشاء المجموعة الخارجية أو نسخ البيانات المصدر إلى Milvus، أضف حقل Milvus يرتبط بالحقل الموجود في مصدر البيانات الخارجي. بعد إضافة الحقل، قم بتحديث المجموعة الخارجية حتى يمكن استخدام الحقل الجديد في الاستعلامات وعمليات البحث. يمكنك أيضًا إضافة حقل فرعي إلى حقل StructArray موجود لإظهار عمود فرعي توفره البيانات المصدر.</p>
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
    </button></h2><ul>
<li>تدعم المجموعات الخارجية حاليًا إضافة الحقول بعد إنشائها. ولا يتم دعم التغييرات الأخرى في المخطط، مثل حذف الحقول أو إعادة تسميتها أو تغيير أنواع بيانات الحقول أو تغيير أبعاد المتجهات أو إعادة تعيين <code translate="no">external_field</code>.</li>
<li>يمكنك فقط إضافة حقل مدعوم بعمود في مصدر البيانات الخارجي. تعمل هذه العملية على تعيين حقل خارجي موجود إلى حقل Milvus. ولا تؤدي إلى إنشاء حقل جديد في مصدر البيانات الخارجي أو ملء البيانات المصدر بأثر رجعي. يمكنك تعريف الحقل قبل أن توفر بيانات المصدر العمود. بالنسبة لحقل فرعي StructArray مضاف، يقوم التحديث بالتحقق من صحة كل ملف مصدر بحثًا عن عمود فرعي متوافق قبل نشر التعيين، ويفشل في حالة عدم وجوده. بالنسبة للحقل المضاف من المستوى الأعلى، يتحقق التحديث من صحة الملف المصدر الأول فقط: تأكد من أن كل ملف مصدر يحتوي على عمود من المستوى الأعلى متوافق قبل إجراء التحديث، لأن التحديث قد ينشئ شرائح جديدة لا يحمل سوى أولها بيانات للحقل المضاف.</li>
<li>يمكنك إضافة حقل متجه متفرق محسوب مسبقًا إلى مجموعة خارجية موجودة: قم بتعريفه على أنه قابل للفراغ، وقم بتعيينه إلى العمود المصدر باستخدام <code translate="no">external_field</code> ، ثم قم بتحديث المجموعة. لا يمكنك إضافة دالة BM25 وحقل الإخراج الخاص بها بعد الإنشاء، على الرغم من أنه يمكن للمجموعة الخارجية تعريف دالة BM25 وحقل الإخراج المتفرق الخاص بها عند إنشائها (على سبيل المثال، في تنسيق Parquet).</li>
<li>لا يتم دعم إضافة حقل StructArray كامل إلى مجموعة خارجية موجودة إلا في المجموعات التي تستخدم تنسيق <code translate="no">milvus-table</code> ، بدءًا من Milvus 3.0.7. لا يلزم أن يكون الحقل موجودًا في لقطة المصدر بعد: يمكنك تعريفه قبل بيانات المصدر، ويقوم التحديث بربطه بعمود المصدر والتحقق من صحة ملفات المصدر. لا تدعم المجموعات الخارجية ذات التنسيقات الأخرى إضافة حقل StructArray كامل: قم بتعريفه في مخطط المجموعة عند إنشاء المجموعة. لمزيد من التفاصيل، راجع <a href="#Add-a-whole-StructArray-field">إضافة حقل StructArray كامل</a>.</li>
<li>بدءًا من Milvus 3.0.8، تدعم المجموعات الخارجية التي تستخدم تنسيقات <code translate="no">parquet</code> أو <code translate="no">lance-table</code> أو <code translate="no">vortex</code> أو <code translate="no">iceberg-table</code> أيضًا إضافة حقل فرعي إلى حقل StructArray موجود (يدعم<code translate="no">milvus-table</code> هذا الأمر منذ Milvus 3.0.7). تتبع عملية إضافة حقل فرعي نفس القواعد المتبعة في المجموعات المُدارة: استخدم المسار <code translate="no">structArray[subfield]</code> كاسم للحقل، وأعلن أن الحقل الفرعي قابل للتعريف بقيمة null، وقم بتعيينه إلى العنصر الفرعي المصدر الذي يحمل نفس الاسم. لا يتم دعم إعادة تسمية الحقول الفرعية. لمزيد من التفاصيل، راجع <a href="#Add-a-subfield-to-an-existing-StructArray-field">إضافة حقل فرعي إلى حقل StructArray موجود</a>.</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">إضافة حقل<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>قبل إضافة حقل إلى مجموعة خارجية، تحقق من أن الحقل موجود بالفعل في مصدر البيانات الخارجي. ثم استدعِ <code translate="no">add_collection_field()</code> لعرض هذا الحقل في Milvus عن طريق تعيين <code translate="no">external_field</code> إلى اسم الحقل في مصدر البيانات الخارجي. عيّن <code translate="no">data_type</code> إلى نوع بيانات Milvus الذي يطابق الحقل في مصدر البيانات الخارجي. على سبيل المثال، إذا كان الحقل المُعيّن يخزن قيمًا ذات دقة مزدوجة، فاستخدم <code translate="no">DataType.DOUBLE</code>.</p>
<p>على عكس المجموعات المُدارة، تُقرأ قيم الحقل المضاف من مصدر البيانات الخارجي بعد تحديث المجموعة الخارجية.</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">إضافة حقل قياسي<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>استخدم <code translate="no">add_collection_field()</code> لإضافة حقل قياسي عندما تريد إرجاع الحقل في نتائج الاستعلام أو استخدامه في عوامل التصفية. يضيف المثال التالي حقل <code translate="no">score</code> الذي يتم تعيينه إلى الحقل <code translate="no">score</code> في مصدر البيانات الخارجي.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
from pymilvus import DataType, MilvusClient
<p>client = MilvusClient(
uri="http://localhost:19530",
token="root:Milvus",
)</p>
<p>client.add_collection_field(
collection_name="product_embeddings",
field_name="score",
data_type=DataType.DOUBLE,
nullable=True,
# highlight-next-line
external_field="score",
)</p>
<pre><code translate="no">
```java
<span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2 <span class="hljs-keyword">as</span> sdk;
<span class="hljs-keyword">use</span> milvus::v2::error::<span class="hljs-type">Result</span>;
<span class="hljs-keyword">use</span> milvus::v2::prelude::*;

<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(
    &amp;ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>),
).<span class="hljs-keyword">await</span>?;

client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;score&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::Double)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;score&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>);

<span class="hljs-keyword">const</span> address = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>;
<span class="hljs-keyword">const</span> token = <span class="hljs-string">&quot;root:Milvus&quot;</span>;
<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({address, token});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Double</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table. To add a</span>
<span class="hljs-comment"># StructArray field to a milvus-table external collection, use</span>
<span class="hljs-comment"># POST /v2/vectordb/collections/struct_fields/add instead. See</span>
<span class="hljs-comment"># Add a StructArray field for details.</span>
<button class="copy-code-btn"></button></code></pre>
<p>في هذا المثال، يُعد « <code translate="no">score</code> » اسم الحقل في Milvus، بينما يقوم « <code translate="no">external_field=&quot;score&quot;</code> » بربطه بحقل « <code translate="no">score</code> » في مصدر البيانات الخارجي. قم بتعيين « <code translate="no">nullable=True</code> » لأن الحقل تمت إضافته بعد إنشاء المجموعة بالفعل.</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">إضافة حقل متجه<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>يمكنك أيضًا إضافة حقل متجه إذا كان مصدر البيانات الخارجي يحتوي بالفعل على قيم متجهة. اضبط المتجه <code translate="no">data_type</code> و <code translate="no">dim</code> بحيث يتطابقان مع الحقل المتجه في مصدر البيانات الخارجي.</p>
<p>يضيف المثال التالي حقل متجه كثيفًا باسم <code translate="no">image_embedding_v2</code>.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
client.add_collection_field(
    collection_name="product_embeddings",
    field_name="image_embedding_v2",
    data_type=DataType.FLOAT_VECTOR,
    dim=768,
    nullable=True,
    # highlight-next-line
    external_field="image_embedding_v2",
)
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::FloatVector)
                .<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">768</span>)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">FloatVector</span>,
     <span class="hljs-attr">dim</span>: <span class="hljs-number">768</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table.</span>
<button class="copy-code-btn"></button></code></pre>
<p>إذا كنت تخطط لإجراء بحث متجهي على الحقل المتجهي المضاف، فقم بإنشاء فهرس لهذا الحقل قبل تحديث المجموعة الخارجية.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
index_params = client.prepare_index_params()
<p>index_params.add_index(
field_name="image_embedding_v2",
index_type="AUTOINDEX",
metric_type="COSINE",
)</p>
<p>client.create_index(
collection_name="product_embeddings",
index_params=index_params,
)</p>
<pre><code translate="no">
```java
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);

<span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
client.createIndex(CreateIndexReq.builder()
        .collectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .indexParams(Collections.singletonList(indexParam))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()
client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;root:Milvus&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<span class="hljs-keyword">defer</span> client.Close(ctx)

_, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption(
    <span class="hljs-string">&quot;product_embeddings&quot;</span>, <span class="hljs-string">&quot;image_embedding_v2&quot;</span>,
    index.NewAutoIndex(index.MetricType(entity.COSINE))))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">create_index</span>(
    sdk::request::index::CreateIndexRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">index_param</span>(
            sdk::IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">index_type</span>(sdk::IndexType::AutoIndex)
                .<span class="hljs-title function_ invoke__">metric_type</span>(sdk::MetricType::Cosine),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> </span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>).<span class="hljs-built_in">WithToken</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">CreateIndex</span><span class="hljs-params">(milvus::CreateIndexRequest()
                                 .WithCollectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
                                 .AddIndex(std::move(index_desc)))</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">RefreshExternalCollection</span><span class="hljs-params">(request, response)</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">refreshExternalCollection</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">RefreshExternalCollectionResp resp = <span class="hljs-keyword">await</span> client.RefreshExternalCollectionAsync(
    <span class="hljs-keyword">new</span> RefreshExternalCollectionReq
    {
        CollectionName = <span class="hljs-string">&quot;product_embeddings&quot;</span>
    });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/external_collection/refresh&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;product_embeddings&quot;
}&#x27;</span> 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>إذا تم تحميل المجموعة الخارجية، فقم بإلغاء تحميلها وإعادة تحميلها بعد اكتمال عملية التحديث حتى يصبح الحقل المضاف قابلاً للاستعلام.</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">إضافة حقل StructArray<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>يمكنك توسيع مخطط StructArray لمجموعة خارجية بعد إنشائها بطريقتين، اعتمادًا على تنسيق المصدر:</p>
<ul>
<li><strong>أضف حقل StructArray كاملًا</strong> عن طريق ربطه بحقل StructArray في مخطط اللقطة المصدرية من خلال <code translate="no">external_field</code>. لا يُدعم هذا إلا في المجموعات الخارجية التي تستخدم ميزة "التحويل التلقائي" ( <code translate="no">milvus-table</code> )، بدءًا من الإصدار Milvus 3.0.7.</li>
<li><strong>إضافة حقل فرعي إلى حقل StructArray موجود</strong> باستخدام المسار <code translate="no">structArray[subfield]</code> كاسم للحقل. يتم ربط الحقل الفرعي بالعنصر التابع في المصدر الذي يحمل نفس الاسم ويجب أن يكون قابلاً للقيمة الفارغة. بدءًا من الإصدار Milvus 3.0.8، يتم دعم هذه الميزة في المجموعات الخارجية التي تستخدم التنسيقات <code translate="no">parquet</code> أو <code translate="no">lance-table</code> أو <code translate="no">vortex</code> أو <code translate="no">iceberg-table</code> ، بالإضافة إلى <code translate="no">milvus-table</code>.</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">إضافة حقل StructArray كامل<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>في مجموعة خارجية من نوع « <code translate="no">milvus-table</code> »، يمكنك إضافة حقل StructArray كامل بعد الإنشاء، بدءًا من الإصدار Milvus 3.0.7، عن طريق ربطه بحقل StructArray في مخطط اللقطة المصدرية من خلال <code translate="no">external_field</code>. ولا يلزم أن يكون الحقل موجودًا في اللقطة المصدرية بعد: يمكنك إعلانه قبل البيانات المصدرية. عند التحديث، يقوم عملية التحديث بربط الحقل بالعمود المصدر والتحقق من صحة الملفات المصدر؛ وإذا كانت اللقطة المصدرية لا تزال لا توفر العمود، تفشل مهمة التحديث وتبقى النسخة السابقة سارية. بعد إضافة الحقل، قم بتحديث المجموعة الخارجية ثم حظرها وإعادة تحميلها، كما هو موضح أعلاه.</p>
<p>يضيف المثال التالي حقل StructArray كاملًا باسم <code translate="no">extra</code> يتم تعيينه إلى الحقل <code translate="no">extra</code> في اللقطة المصدرية.</p>
<div class="multipleCode">
   <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/struct_fields/add&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;snapshot_external_collection&quot;,
    &quot;schema&quot;: {
        &quot;fieldName&quot;: &quot;extra&quot;,
        &quot;dataType&quot;: &quot;Array&quot;,
        &quot;elementDataType&quot;: &quot;Struct&quot;,
        &quot;externalField&quot;: &quot;extra&quot;,
        &quot;nullable&quot;: true,
        &quot;fields&quot;: [
            {&quot;fieldName&quot;: &quot;weight&quot;, &quot;dataType&quot;: &quot;Array&quot;, &quot;elementDataType&quot;: &quot;Double&quot;, &quot;elementTypeParams&quot;: {&quot;max_capacity&quot;: &quot;8&quot;}}
        ]
    }
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">إضافة حقل فرعي إلى حقل StructArray موجود<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>بدءًا من الإصدار Milvus 3.0.8، تدعم المجموعات الخارجية المدعومة بمصادر Parquet وLance وVortex وIceberg إضافة حقل فرعي إلى حقل StructArray موجود بالفعل في مخطط المجموعة. وقد دعم تنسيق <code translate="no">milvus-table</code> هذه الميزة منذ الإصدار Milvus 3.0.7.</p>
<p>كما هو الحال في المجموعات المُدارة، استدعِ ` <code translate="no">add_collection_field()</code> ` مع مسار ` <code translate="no">structArray[subfield]</code> ` كاسم للحقل، وأعلن أن الحقل الفرعي قابل للتعريف بقيمة `null`. يقرأ الحقل الفرعي العنصر التابع في المصدر الذي يحمل نفس الاسم تحت العمود المُعيّن في المصدر لحقل `StructArray` الأصلي. في المجموعات الخارجية التي تستخدم تنسيقًا بخلاف <code translate="no">milvus-table</code> ، قم بتعيين <code translate="no">external_field</code> في الحقل الفرعي الجديد إما على اسم العمود الفرعي أو مساره الكامل <code translate="no">parent_external_field[child]</code>. يؤدي حذف <code translate="no">external_field</code> أيضًا إلى حل التعيين إلى العنصر الفرعي الذي يحمل نفس الاسم في العمود المصدر للأصل. لا يتم دعم إعادة تسمية الحقول الفرعية. في واجهة برمجة التطبيقات RESTful، استخدم <code translate="no">POST /v2/vectordb/collections/fields/add</code> مع نفس مسار الأقواس مثل اسم الحقل (على سبيل المثال <code translate="no">metadata[tag]</code>) وقم بتعيين <code translate="no">externalField</code> إلى العمود الفرعي المصدر. لا يحتوي الطلب RESTful على ميزات SDK، لذا قم بتعريف نوع الحقل الفرعي بشكل صريح: قم بتعيين <code translate="no">dataType</code> إلى <code translate="no">Array</code> مع تعيين <code translate="no">elementDataType</code> إلى نوع بيانات العمود الفرعي (على سبيل المثال <code translate="no">VarChar</code>)، وقم بتعيين <code translate="no">elementNullable</code> إلى <code translate="no">true</code>. تجاهل <code translate="no">nullable</code>: يأخذ الخادم قابلية الحقل الفرعي للقيمة الفارغة على مستوى الصف من الحقل StructArray الأصلي، ويرفض أي طلب يضبط <code translate="no">nullable</code> على حقل فرعي تابع لحقل أصلي غير قابل للقيمة الفارغة.</p>
<p>في مجموعة خارجية من نوع « <code translate="no">milvus-table</code> »، لا يلزم أن يكون الحقل الفرعي موجودًا في اللقطة المصدرية بعد: يمكنك إعلانه قبل البيانات المصدرية، ويقوم التحديث بربطه بالعمود الفرعي في المصدر والتحقق من صحة الملفات المصدرية، ويفشل إذا لم يوفر المصدر العمود الفرعي. يضيف المثال التالي حقلًا فرعيًا <code translate="no">tag</code> إلى حقل StructArray الموجود <code translate="no">metadata</code>.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;snapshot_external_collection&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>بعد إضافة الحقل الفرعي، قم بتحديث المجموعة الخارجية، ثم حظرها وإعادة تحميلها، كما هو موضح أعلاه.</p>
<p>في المجموعات الخارجية التي تستخدم تنسيقات أخرى، قد يصل العمود الفرعي لاحقًا مع تحديث المصدر: ينجح تغيير المخطط حتى إذا لم يوفر المصدر العمود بعد. يضيف المثال التالي حقلًا فرعيًّا قابلًا للقيمة الفارغة (nullable) من نوع « <code translate="no">tag</code> » من نوع « <code translate="no">VARCHAR</code> » إلى الحقل « <code translate="no">metadata</code> » الموجود من نوع «StructArray» في مجموعة خارجية مدعومة بمصدر Parquet.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;product_embeddings&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
<span class="highlighted-wrapper-line">    external_field=<span class="hljs-string">&quot;tag&quot;</span>,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>هنا، يمثل « <code translate="no">metadata[tag]</code> » مسار الحقل الفرعي في Milvus، ويقوم « <code translate="no">external_field=&quot;tag&quot;</code> » بتعيينه إلى العمود الفرعي « <code translate="no">tag</code> » التابع للعمود المصدر الذي يتم تعيين حقل StructArray « <code translate="no">metadata</code> » إليه. إذا تم تعيين الحقل الأصلي إلى عمود مصدر أعيدت تسميته، مثل <code translate="no">doc_meta</code> ، فإن التعيين يُحل إلى <code translate="no">doc_meta[tag]</code> ، ويجب أن يوفر المصدر <code translate="no">tag</code> ضمن <code translate="no">doc_meta</code>. إلى أن يتم نشر التعيين الجديد بنجاح بعد التحديث، ستفشل الاستعلامات وعمليات البحث التي تشير إلى <code translate="no">metadata[tag]</code> مع ظهور خطأ يطلب منك تحديث المجموعة الخارجية وإعادة تحميلها، بينما تستمر الحقول الفرعية الحالية لـ <code translate="no">metadata</code> في العمل.</p>
<p>اجعل الحقل الفرعي الجديد قابلاً للاستعلام كما يلي:</p>
<ol>
<li>قم بتحديث المجموعة الخارجية كما هو موضح أعلاه. قبل نشر مراجعة جديدة، يقوم التحديث بالتحقق من صحة كل ملف مصدر مقابل مخطط StructArray. إذا كان ملف المصدر لا يحتوي على العمود الفرعي، أو كان نوع بياناته غير متوافق مع الحقل الفرعي المعلن، تفشل مهمة التحديث وتبلغ عن السبب، وتبقى المراجعة السابقة سارية: تستمر الحقول الفرعية الحالية في العمل، ويمكنك إصلاح البيانات المصدرية وإجراء التحديث مرة أخرى. عندما تحتوي الملفات المصدرية لجزء محفوظ بالفعل على العمود الفرعي، فإن عملية التحديث تقوم فقط بتحديث ارتباطات الحقول لذلك الجزء.</li>
<li>قم بإطلاق المجموعة وإعادة تحميلها إذا كانت محملة، كما هو موضح أعلاه، حتى تصبح النسخة المحدثة مرئية.</li>
</ol>
<div class="alert note">
<p>إذا كنت تخطط لتشغيل البحث المتجه على حقل فرعي متجه، مثل الحقل الفرعي « <code translate="no">ArrayOfVector</code> »، فأنشئ فهرسًا له بعد نجاح عملية التحديث وقبل إعادة تحميل المجموعة.</p>
</div>
<p>بالنسبة للمجموعات الخارجية من نوع <code translate="no">parquet</code> و <code translate="no">lance-table</code> و <code translate="no">vortex</code> و <code translate="no">iceberg-table</code> ، لا يزال إضافة حقل StructArray كامل غير مدعوم: قم بتعريف حقل StructArray في مخطط المجموعة عند إنشاء المجموعة. لمزيد من التفاصيل، راجع <a href="/docs/ar/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">استخدام حقل StructArray في مجموعة خارجية</a>.</p>
