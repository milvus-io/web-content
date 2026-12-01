---
id: function-chain-overview.md
title: نظرة عامة على سلسلة الوظائفCompatible with Milvus 3.0.0+
summary: >-
  تعرف على كيفية قيام «Function Chain» بتحديد مسارات إعادة الترتيب المنظمة
  والمراعية للمراحل عبر المستويات L0 وL1 وL2 للبحث والبحث الهجين.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">نظرة عامة على سلسلة الوظائف<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>تُعرّف سلسلة الوظائف خط أنابيب مرتبًا يُعاد ترتيبه لكل طلب على المرشحين الناتجين عن البحث Milvus <a href="/docs/ar/multi-vector-search.md">والبحث الهجين</a>. ونظرًا لأن كل عملية يمكن أن تستهلك القيم الناتجة سابقًا في نفس السلسلة، يمكنك التعبير صراحةً عن سياسات الدمج متعدد الخطوات، والتقييم، والترتيب، وتقليص المرشحين.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">لماذا توجد سلاسل الوظائف<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>لنفترض وجود تطبيق للبحث عن المحتوى. يقوم البحث المتجه بترتيب المقالات حسب التشابه الدلالي، لكن التشابه وحده نادرًا ما يعكس سياسة الترتيب بالكامل. قد يحتاج التطبيق أيضًا إلى إعطاء الأفضلية للمقالات الحديثة والمحتوى الذي حظي بشعبية بين القراء.</p>
<p>سياسة الترتيب هذه ليست عملية حسابية واحدة: فكل خطوة تعتمد على القيم الناتجة عن الخطوات السابقة. تنمذج سلسلة الوظائف هذه التبعية كسلسلة عمليات مرتبة:</p>
<ol>
<li>تحويل وقت نشر كل مقال إلى درجة حداثة.</li>
<li>دمج التشابه المتجه، والحداثة، والشعبية المعيارية في درجة تصنيف واحدة.</li>
<li>فرز المرشحين حسب النتيجة المجمعة.</li>
<li>الاحتفاظ بأفضل المرشحين.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">كيف تعمل سلسلة الوظائف<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>تقوم سلسلة الدوال بمعالجة المرشحين للبحث من خلال تسلسل مرتب من <strong>العوامل</strong>— وهي خطوات فردية تعمل على تحويل مجموعة المرشحين، مثل حساب القيم (<code translate="no">map</code>)، وإعادة ترتيب النتائج (<code translate="no">sort</code>)، وتقليص النتائج (<code translate="no">limit</code>)، أو دمج عمليات البحث الفرعية المختلطة (<code translate="no">merge</code>). يتبع مثال البحث عن المقالات أدناه سلسلة واحدة بدءًا من مدخلاته، مرورًا بكل عامل، وصولًا إلى استجابة البحث النهائية.</p>
<h3 id="Inputs" class="common-anchor-header">المدخلات<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>قبل تشغيل أي عامل، يقارن البحث المتجهي متجه الاستعلام بحقل « <code translate="no">embedding</code> » المخزن ويُنتج مجموعة مرشحة أولية. يوضح الرسم التخطيطي كيفية دخول الحقول من المجموعة والقيم من البحث المتجهي إلى السلسلة:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>مدخلات المرشحين التي تدخل سلسلة الوظائف</span>
  
 </span></p>
<p>يدخل كل مرشح السلسلة بثلاث فئات من القيم:</p>
<ul>
<li><strong>حقول النظام</strong>: يوفر Milvus المفتاح الأساسي في <code translate="no">$id</code> (للقراءة فقط) ونتيجة البحث المتجه الأولية في <code translate="no">$score</code> (قابلة للقراءة والكتابة).</li>
<li><strong>حقول إدخال المجموعة</strong>: يقوم Milvus تلقائيًا بجلب أي حقول مجموعة تشير إليها تعبيرات السلسلة — هنا، <code translate="no">published_at</code> و <code translate="no">popularity</code>.</li>
<li><strong>الإشارات المشتقة</strong>: <code translate="no">published_at</code> هي قيمة <code translate="no">TIMESTAMPTZ</code> تمثل وقتًا مطلقًا بدلاً من إشارة ترتيب قابلة للمقارنة، لذا تقوم السلسلة بتحويلها إلى درجة رقمية. في المقابل، <code translate="no">popularity</code> تخزن بالفعل درجة محسوبة مسبقًا، حيث كلما ارتفعت الدرجة كان ذلك أفضل، ومُعَدَّلة وفقًا لـ <code translate="no">[0, 1]</code> ، لذا تستخدمها السلسلة مباشرةً.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">التنفيذ خطوة بخطوة<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>يقوم كل عامل بتحويل مجموعة المرشحين ويمرر المرشحين المحدثين إلى العامل التالي. يتتبع الرسم البياني نفس المرشحين الخمسة عبر أربعة عوامل:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>تدفق المرشحين خطوة بخطوة عبر map و sort و limit</span>
  
 </span></p>
<p>تعالج السلسلة المرشحات بالترتيب:</p>
<ol>
<li><strong>استنباط <code translate="no">freshness</code></strong>: يقوم المشغل الأول <code translate="no">map</code> بتقييم تعبير التناقص على <code translate="no">published_at</code> وكتابة درجة الحداثة إلى متغير وسيط يُسمى <code translate="no">freshness</code>. المتغيرات الوسيطة موجودة فقط أثناء تنفيذ الطلب.</li>
<li><strong>إعادة كتابة <code translate="no">$score</code></strong>: يقوم المشغل الثاني <code translate="no">map</code> بحساب تركيبة مرجحة (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) وكتابة النتيجة مرة أخرى إلى <code translate="no">$score</code>. يؤدي تحديث <code translate="no">$score</code> إلى تغيير درجات المرشحين دون تغيير ترتيبهم أو عددهم.</li>
<li><strong>فرز المرشحين</strong>: يعيد عامل <code translate="no">sort</code> ترتيب المرشحين حسب <code translate="no">$score</code> المعاد كتابته بترتيب تنازلي، ويستخدم <code translate="no">$id</code> بترتيب تصاعدي كمعيار حاسم في حالة التعادل.</li>
<li><strong>الاحتفاظ بأفضل المرشحين</strong>: يحتفظ عامل " <code translate="no">limit(3)</code> " بالمرشحين الثلاثة الأوائل بهذا الترتيب ويزيل الباقي.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>تحقق من اتجاه الإشارة ومقياسها قبل دمج المدخلات.</strong> يطبق الدمج المرجح الأوزان الخاصة بك مباشرةً على قيم المدخلات الأولية دون تطبيعها. قبل دمج <code translate="no">$score</code> مع إشارات الأعمال، تحقق من أن كل إشارة تشير إلى نفس الاتجاه وتمتد على نطاق قابل للمقارنة — على سبيل المثال، لا يُضمن أن تقع درجات <code translate="no">COSINE</code> ضمن <code translate="no">[0, 1]</code> لكل مجموعة بيانات. راجع <a href="/docs/ar/metric.md">أنواع المقاييس</a> لمعرفة دلالات درجات المسافة والتشابه.</p>
</blockquote>
</div>
<p>عندما يحتوي طلب البحث على متجهات استعلام متعددة، يطبق Milvus السلسلة بشكل مستقل على المرشحين لكل متجه استعلام.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">ما يعرضه البحث<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>لا تغير سلسلة الوظائف الحقول التي تظهر في استجابة البحث، ولا تقوم أبدًا بتعديل الكيانات المخزنة. يوضح الرسم البياني هذا الفصل باستخدام مثال المقالة مع <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>مدخلات سلسلة الوظائف مقابل إسقاط مخرجات استجابة البحث</span>
  
 </span></p>
<ul>
<li><strong>يتم جلب مدخلات الترتيب داخليًا</strong>: يقرأ Milvus <code translate="no">published_at</code> و <code translate="no">popularity</code> لأن تعبيرات السلسلة تشير إليهما، دون إضافتهما إلى الاستجابة.</li>
<li><strong>تظل المتغيرات الوسيطة داخلية</strong>: لا توجد قيم مثل <code translate="no">freshness</code> إلا أثناء تنفيذ السلسلة ولا تظهر أبدًا في <code translate="no">output_fields</code>.</li>
<li><strong>تظل حقول الاستجابة خاضعة لسيطرة <code translate="no">output_fields</code></strong>: تتضمن كل نتيجة مُرجعة معرّفها ودرجتها النهائية وحقول المجموعة المطلوبة في <code translate="no">output_fields</code> فقط (هنا، <code translate="no">title</code>). قم بتضمين <code translate="no">published_at</code> أو <code translate="no">popularity</code> في <code translate="no">output_fields</code> فقط إذا كانت تطبيقك بحاجة إلى إرجاعها.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">اختيار المرحلة: L0 وL1 وL2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>يُعلن كل <code translate="no">FunctionChain</code> عن مرحلة تنفيذ (<code translate="no">L0_RERANK</code> ، أو <code translate="no">L1_RERANK</code> ، أو <code translate="no">L2_RERANK</code>). في Milvus، يتم تنفيذ البحث على مراحل عبر QueryNodes و Proxy: حيث يقوم كل QueryNode بالبحث في المقاطع المحملة لديه ودمج نتائجها، بينما يقوم Proxy بدمج النتائج من جميع QueryNodes المشاركة قبل إرجاع الاستجابة.</p>
<p>يوضح الرسم البياني مكان المراحل الثلاث في هذا التدفق. تمثل «QueryNode × N» عقد «QueryNode» المشاركة، بينما يُعد «Proxy» مكونًا منفصلاً:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>مراحل تنفيذ سلسلة الوظائف عبر عقد الاستعلام (QueryNodes) والوكيل (Proxy)</span>
  
 </span></p>
<p>اختر المرحلة التي تتوافق مع نطاق المرشحين والقدرات التي تتطلبها سياسة التصنيف الخاصة بك:</p>
<table>
<thead>
<tr><th style="text-align:left">المرحلة</th><th style="text-align:left">مكان التنفيذ</th><th style="text-align:left">متى يتم اختيارها</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">لكل شريحة على عقدة الاستعلام (QueryNode)، قبل دمج نتائج الشرائح</td><td style="text-align:left">أعد تقييم المرشحين مبكرًا حتى يتجاوزوا عملية تقليص الشرائح، أو قم بتشغيل التقييم المحلي لـ QueryNode مثل <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">لكل QueryNode بعد تقليص الشرائح محليًا، قبل إرجاع المرشحين إلى المنبع</td><td style="text-align:left">أعد ترتيب المرشحين أو قم بتقليصهم محليًا على كل QueryNode لتقليل ما يتم إرساله إلى المنبع.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">بشكل شامل في الوكيل بعد دمج النتائج من جميع عقد الاستعلام</td><td style="text-align:left"><strong>الخيار الافتراضي</strong> للترتيب النهائي متعدد الإشارات، أو إعادة ترتيب النموذج الخارجي (<code translate="no">fn.rerank_model(...)</code>)، أو دمج عمليات البحث الفرعية الهجينة (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>ضع ثلاث قواعد عملية في اعتبارك عند تعيين المراحل في الكود:</p>
<ul>
<li><strong>قم بتكوين المراحل التي تحتاجها فقط</strong>: تحتاج معظم سير العمل إلى سلسلة واحدة فقط من <code translate="no">L2_RERANK</code>. عندما يتضمن الطلب مراحل متعددة، يقوم Milvus دائمًا بتنفيذها بترتيب <strong>L0 → L1 → L2</strong> بغض النظر عن ترتيب الطلب؛ ولا تنتقل المتغيرات الوسيطة عبر المراحل، ولا يمكن للمرحلة اللاحقة استعادة المرشحين الذين تم استبعادهم في وقت سابق.</li>
<li><strong>يتم الفرز تلقائيًا في L0 و L1؛ بينما لا يتم الفرز في L2</strong>: بعد انتهاء سلسلة L0 أو L1، يقوم Milvus تلقائيًا بترتيب المرشحين الباقين حسب الترتيب التنازلي لـ <code translate="no">$score</code> (مع استخدام الترتيب التصاعدي لـ <code translate="no">$id</code> كمعيار فاصل في حالة التعادل) من أجل التخفيض في المراحل السابقة. في L2، لا تؤدي إعادة كتابة <code translate="no">$score</code> إلى إعادة ترتيب النتائج ما لم تضف <code translate="no">sort</code> بشكل صريح.</li>
<li><strong>البحث العادي مقابل البحث الهجين</strong>: في البحث العادي، ترتبط L0 وL1 وL2 جميعها بطلب بحث واحد. في <a href="/docs/ar/multi-vector-search.md">البحث الهجين،</a> يمكن لكل بحث فرعي تشغيل سلسلة L0 أو L1 الخاصة به اختياريًا قبل الدمج، بينما تبدأ سلسلة L2 ذات المستوى الأعلى بـ <code translate="no">merge</code> لدمج عمليات البحث الفرعية وتطبيق إعادة الترتيب النهائية.</li>
</ul>
<p>لا يمكن دمج «سلسلة الوظائف» (Function Chain) في نفس الطلب مع أدوات إعادة الترتيب القديمة (<code translate="no">ranker</code> / <code translate="no">function_score</code>)، أو <a href="/docs/ar/with-iterators.md">مكررات البحث</a>، أو <a href="/docs/ar/with-iterators.md">«البحث الموسع</a>» ( <code translate="no">order_by</code>). للاطلاع على قوائم المشغلات المسموح بها بدقة، ومتطلبات الإصدار، وحدود التوافق، راجع <a href="/docs/ar/function-chain-reference.md">مرجع «سلسلة الوظائف» (Function Chain Reference)</a>.</p>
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
<li>اتبع <a href="/docs/ar/get-started-with-function-chain.md">دليل «البدء في استخدام سلسلة الوظائف»</a> لإنشاء وتشغيل مثال ترتيب المقالات من البداية إلى النهاية.</li>
<li>ادمج الاستعلامات متعددة المتجهات وأعد ترتيبها في <a href="/docs/ar/rerank-hybrid-search-with-function-chain.md">البحث الهجين لإعادة الترتيب باستخدام سلسلة الوظائف</a>.</li>
<li>قم بتقييم السمات الجدولية على QueryNode في <a href="/docs/ar/rerank-with-xgboost.md">Rerank باستخدام XGBoost</a>.</li>
<li>قارن بين الأساليب وقم بتحويل أدوات الترتيب الحالية في <a href="/docs/ar/choose-between-function-chain-and-rerank-functions.md">«الاختيار بين سلسلة الوظائف ووظائف إعادة الترتيب</a>».</li>
<li>راجع <a href="/docs/ar/function-chain-reference.md">مرجع Function Chain</a> للاطلاع على جميع المراحل المدعومة، والمشغلات (<code translate="no">merge</code> ، <code translate="no">map</code> ، <code translate="no">sort</code> ، <code translate="no">limit</code>)، والتعبيرات المدمجة (<code translate="no">decay</code> ، <code translate="no">num_combine</code> ، <code translate="no">round_decimal</code> ، <code translate="no">rerank_model</code> ، <code translate="no">xgboost</code>)، والإصدارات الدنيا، وقواعد التوافق.</li>
</ul>
