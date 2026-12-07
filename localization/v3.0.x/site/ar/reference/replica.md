---
id: replica.md
summary: تعرف على النسخة المتماثلة في الذاكرة في Milvus.
title: النسخة المتماثلة في الذاكرة
---
<h1 id="In-Memory-Replica" class="common-anchor-header">النسخة المتماثلة في الذاكرة<button data-href="#In-Memory-Replica" class="anchor-icon" translate="no">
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
    </button></h1><p>يقدم هذا الموضوع آلية النسخة المتماثلة (التكرار) في الذاكرة في Milvus التي تتيح تكرار شرائح متعددة في ذاكرة العمل لتحسين الأداء والتوافر.</p>
<p>للحصول على معلومات حول كيفية تكوين النسخ المتماثلة في الذاكرة، راجع <a href="/docs/ar/configure_querynode.md">«التكوينات المتعلقة بعقدة الاستعلام</a>».</p>
<h2 id="Overview" class="common-anchor-header">نظرة عامة<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/replica_availability.jpg" alt="Replica_Availiability" class="doc-image" id="replica_availiability" /> 
   <span>توافر النسخ المتماثلة</span>
  
 </span></p>
<p>باستخدام النسخ المتماثلة في الذاكرة، يمكن لـ Milvus تحميل نفس المقطع على عدة عقد استعلام. إذا تعطلت إحدى عقد الاستعلام أو كانت مشغولة بطلب بحث حالي عند وصول طلب آخر، يمكن للنظام إرسال الطلبات الجديدة إلى عقدة استعلام خاملة تحتوي على نسخة متماثلة من نفس المقطع.</p>
<h3 id="Performance" class="common-anchor-header">الأداء<button data-href="#Performance" class="anchor-icon" translate="no">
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
    </button></h3><p>تتيح لك النسخ المتماثلة في الذاكرة الاستفادة من موارد إضافية من وحدة المعالجة المركزية (CPU) والذاكرة. وهذا مفيد جدًا إذا كانت لديك مجموعة بيانات صغيرة نسبيًا ولكنك ترغب في زيادة معدل نقل البيانات للقراءة باستخدام موارد أجهزة إضافية. يمكن تحسين معدل الاستعلامات في الثانية (QPS) ومعدل نقل البيانات بشكل عام بشكل كبير.</p>
<h3 id="Availability" class="common-anchor-header">التوافر<button data-href="#Availability" class="anchor-icon" translate="no">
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
    </button></h3><p>تساعد النسخ المتماثلة في الذاكرة Milvus على التعافي بشكل أسرع في حالة تعطل عقدة استعلام. عند تعطل عقدة استعلام، لا يلزم إعادة تحميل المقطع على عقدة استعلام أخرى. بدلاً من ذلك، يمكن إعادة إرسال طلب البحث إلى عقدة استعلام جديدة على الفور دون الحاجة إلى إعادة تحميل البيانات مرة أخرى. مع الحفاظ على نسخ متماثلة متعددة للشرائح في وقت واحد، يصبح النظام أكثر مرونة في مواجهة حالات التحويل التلقائي.</p>
<h2 id="Key-Concepts" class="common-anchor-header">المفاهيم الأساسية<button data-href="#Key-Concepts" class="anchor-icon" translate="no">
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
    </button></h2><p>يتم تنظيم النسخ المتماثلة في الذاكرة كمجموعات نسخ متماثلة. تحتوي كل مجموعة نسخ متماثلة على نسخ <a href="https://milvus.io/docs/v2.1.x/glossary.md#Sharding">متماثلة للشظايا</a>. تحتوي كل نسخة متماثلة للشظايا على نسخة متماثلة متدفقة ونسخة متماثلة تاريخية تتوافقان مع <a href="https://milvus.io/docs/v2.1.x/glossary.md#Segment">المقاطع</a> المتنامية والمختومة في الشظية (أي قناة DML).</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/replica_group.png" alt="An illustration of how in-memory replica works" class="doc-image" id="an-illustration-of-how-in-memory-replica-works" /> 
   <span>رسم توضيحي لكيفية عمل النسخة المتماثلة في الذاكرة</span>
  
 </span></p>
<h3 id="Replica-group" class="common-anchor-header">مجموعة النسخ المتماثلة<button data-href="#Replica-group" class="anchor-icon" translate="no">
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
    </button></h3><p>تتكون مجموعة النسخ المتماثلة من عدة <a href="https://milvus.io/docs/v2.1.x/four_layers.md#Query-node">عقد استعلام</a> مسؤولة عن معالجة البيانات التاريخية والنسخ المتماثلة.</p>
<h3 id="Shard-replica" class="common-anchor-header">نسخة الشارد<button data-href="#Shard-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>تتكون النسخة المتماثلة للشظية من نسخة متماثلة متدفقة ونسخة متماثلة تاريخية، وكلاهما ينتمي إلى نفس <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Shard">الشظية</a>. يتم تحديد عدد النسخ المتماثلة للشظية في مجموعة النسخ المتماثلة بناءً على عدد الشظايا في مجموعة محددة.</p>
<h3 id="Streaming-replica" class="common-anchor-header">نسخة متدفقة<button data-href="#Streaming-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>تحتوي النسخة المتدفقة على جميع <a href="https://milvus.io/docs/v2.1.x/glossary.md#Segment">المقاطع المتزايدة</a> من نفس قناة DML. من الناحية الفنية، يجب أن يتم تقديم النسخة المتدفقة بواسطة عقدة استعلام واحدة فقط في نسخة واحدة.</p>
<h3 id="Historical-replica" class="common-anchor-header">النسخة المتماثلة التاريخية<button data-href="#Historical-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>تحتوي النسخة المتماثلة التاريخية على جميع المقاطع المختومة من نفس قناة DML. يمكن توزيع المقاطع المختومة لنسخة متماثلة تاريخية واحدة على عدة عقد استعلام ضمن نفس مجموعة النسخ المتماثلة.</p>
<h3 id="Shard-leader" class="common-anchor-header">قائد الشظية<button data-href="#Shard-leader" class="anchor-icon" translate="no">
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
    </button></h3><p>قائد الشريحة هو عقدة الاستعلام التي تخدم النسخة المتدفقة في نسخة الشريحة.</p>
<h2 id="Design-Details" class="common-anchor-header">تفاصيل التصميم<button data-href="#Design-Details" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Balance" class="common-anchor-header">التوازن<button data-href="#Balance" class="anchor-icon" translate="no">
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
    </button></h3><p>سيتم تخصيص الجزء الجديد الذي يحتاج إلى التحميل لعدة عقد استعلام مختلفة. يمكن معالجة طلب البحث بمجرد تحميل نسخة واحدة على الأقل بنجاح.</p>
<h3 id="Search" class="common-anchor-header">البحث<button data-href="#Search" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Cache" class="common-anchor-header">ذاكرة التخزين المؤقت</h4><p>يحتفظ الوكيل بذاكرة تخزين مؤقتة تربط الشرائح بعقد الاستعلام وتقوم بتحديثها بشكل دوري. عندما يتلقى الوكيل طلبًا، يحصل Milvus على جميع الشرائح المختومة التي يجب البحث فيها من ذاكرة التخزين المؤقتة ويحاول توزيعها بالتساوي على عقد الاستعلام.</p>
<p>بالنسبة للأجزاء المتنامية، يحتفظ الوكيل أيضًا بذاكرة تخزين مؤقتة تربط القنوات بعقد الاستعلام ويرسل الطلبات إلى عقد الاستعلام المقابلة.</p>
<h4 id="Failover" class="common-anchor-header">التحويل التلقائي</h4><p>لا تكون ذاكرات التخزين المؤقتة على الوكيل محدثة دائمًا. فقد تكون بعض المقاطع أو القنوات قد نُقلت إلى عقد استعلام أخرى عند وصول الطلب. في هذه الحالة، سيتلقى الوكيل استجابة خطأ، ويقوم بتحديث ذاكرة التخزين المؤقتة ويحاول تخصيصها لعقدة استعلام أخرى.</p>
<p>سيتم تجاهل المقطع إذا لم يتمكن الوكيل من العثور عليه بعد تحديث ذاكرة التخزين المؤقت. قد يحدث هذا إذا تم ضغط المقطع.</p>
<p>إذا كانت ذاكرة التخزين المؤقت غير دقيقة، فقد يفوت الوكيل بعض المقاطع. تعرض عقد الاستعلام التي تحتوي على قنوات DML (مقاطع متنامية) استجابات البحث مع قائمة بالمقاطع الموثوقة التي يمكن للوكيل مقارنتها وتحديث ذاكرة التخزين المؤقت بها.</p>
<h3 id="Enhancement" class="common-anchor-header">التحسين<button data-href="#Enhancement" class="anchor-icon" translate="no">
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
    </button></h3><p>لا يمكن للوكيل توزيع طلبات البحث على عقد الاستعلام بشكل متساوٍ تمامًا، وقد تمتلك عقد الاستعلام موارد مختلفة لتلبية طلبات البحث. لتجنب التوزيع غير المتكافئ للموارد، سيقوم الوكيل بتخصيص المقاطع النشطة الموجودة على عقد الاستعلام الأخرى إلى عقدة استعلام خاملة تحتوي أيضًا على هذه المقاطع.</p>
