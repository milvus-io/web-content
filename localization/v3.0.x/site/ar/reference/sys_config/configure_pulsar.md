---
id: configure_pulsar.md
related_key: configure
group: system_configuration.md
summary: تعرف على كيفية تهيئة برنامج Pulsar لاستخدامه مع Milvus.
---
<h1 id="pulsar-related-Configurations" class="common-anchor-header">الإعدادات المتعلقة بـ «بولسار»<button data-href="#pulsar-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>تكوينات ذات صلة بـ Pulsar، تُستخدم لإدارة سجلات Milvus الخاصة بعمليات التغيير الأخيرة، وسجل تدفق المخرجات، وتوفير خدمات نشر السجلات والاشتراك فيها.</p>
<h2 id="pulsaraddress" class="common-anchor-header"><code translate="no">pulsar.address</code><button data-href="#pulsaraddress" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.address">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>عنوان IP لخدمة Pulsar.</li>      
        <li>متغير البيئة: PULSAR_ADDRESS</li>      
        <li>يُنشئ كل من pulsar.address و pulsar.port معًا وصولًا صالحًا إلى Pulsar.</li>      
        <li>يُفضل Pulsar الحصول على عنوان IP الصحيح من متغير البيئة PULSAR_ADDRESS عند بدء تشغيل Milvus.</li>      
        <li>يتم تطبيق القيمة الافتراضية عندما يعمل Pulsar على نفس الشبكة مع Milvus.</li>      </td>
      <td>localhost</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarport" class="common-anchor-header"><code translate="no">pulsar.port</code><button data-href="#pulsarport" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.port">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        منفذ خدمة Pulsar.      </td>
      <td>6650</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarwebport" class="common-anchor-header"><code translate="no">pulsar.webport</code><button data-href="#pulsarwebport" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.webport">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        منفذ الويب لخدمة Pulsar. إذا كنت تتصل مباشرةً دون استخدام وكيل، فيجب استخدام 8080.      </td>
      <td>80</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarmaxMessageSize" class="common-anchor-header"><code translate="no">pulsar.maxMessageSize</code><button data-href="#pulsarmaxMessageSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.maxMessageSize">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>الحجم الأقصى لكل رسالة في Pulsar. الوحدة: بايت.</li>      
        <li>بشكل افتراضي، يمكن لـ Pulsar إرسال ما لا يزيد عن 2 ميغابايت من البيانات في رسالة واحدة. عندما يكون حجم البيانات المدخلة أكبر من هذه القيمة، يقوم الوكيل بتقسيم البيانات إلى عدة رسائل لضمان إمكانية إرسالها بشكل صحيح.</li>      
        <li>إذا بقيت المعلمة المقابلة في Pulsar دون تغيير، فإن زيادة هذه القيمة ستؤدي إلى فشل Milvus، بينما لا ينتج عن تقليلها أي فائدة.</li>      </td>
      <td>2097152</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsartenant" class="common-anchor-header"><code translate="no">pulsar.tenant</code><button data-href="#pulsartenant" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.tenant">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>يمكن توفير Pulsar لمستأجرين محددين مع تخصيص السعة المناسبة لكل مستأجر.</li>      
        <li>لمشاركة مثيل Pulsar بين عدة مثيلات Milvus، يمكنك تغيير هذا إلى مستأجر Pulsar بدلاً من القيمة الافتراضية لكل مثيل Milvus قبل بدء تشغيلها. ومع ذلك، إذا كنت لا ترغب في تعدد المستأجرين في Pulsar، يُنصح بتغيير msgChannel.chanNamePrefix.cluster إلى قيمة مختلفة.</li>      </td>
      <td>public</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarnamespace" class="common-anchor-header"><code translate="no">pulsar.namespace</code><button data-href="#pulsarnamespace" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.namespace">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        مساحة اسم Pulsar هي تسمية الوحدة الإدارية داخل المستأجر.      </td>
      <td>الافتراضي</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarrequestTimeout" class="common-anchor-header"><code translate="no">pulsar.requestTimeout</code><button data-href="#pulsarrequestTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.requestTimeout">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        مهلة انتظار الطلبات العامة لعميل Pulsar بالثواني      </td>
      <td>60</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarenableClientMetrics" class="common-anchor-header"><code translate="no">pulsar.enableClientMetrics</code><button data-href="#pulsarenableClientMetrics" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.enableClientMetrics">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ما إذا كان سيتم تسجيل مقاييس عميل Pulsar في مسار مقاييس Milvus أم لا.      </td>
      <td>صحيح</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarbacklogAutoClearBytes" class="common-anchor-header"><code translate="no">pulsar.backlogAutoClearBytes</code><button data-href="#pulsarbacklogAutoClearBytes" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.backlogAutoClearBytes">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>تنفيذ عملية تنظيف قائمة الانتظار في كل مرة يتم فيها كتابة البيانات ذات الحجم المحدد بالبايت.</li>      
        <li>نظرًا لأن Milvus يستخدم قارئ Pulsar لقراءة الرسائل، فإنه في حالة عدم وجود مشترك في Pulsar أثناء تشغيل Milvus.</li>      
        <li>إذا قامت مجموعة Pulsar بتفعيل حماية قائمة الانتظار (backlogQuotaDefaultLimitBytes)، فسيتم الإبلاغ عن تجاوز سعة قائمة الانتظار مما يؤدي إلى فشل عملية الكتابة</li>      
        <li>تعيين هذا الخيار على قيمة غير صفرية سيؤدي إلى إنشاء اشتراك يبحث عن أحدث موضع لمسح قائمة الانتظار المتراكمة في Pulsar. </li>      
        <li>إذا كانت هذه الخيارات غير صفرية، فإن بيانات wal في Pulsar محمية بالكامل بواسطة سياسة الاحتفاظ، </li>      
        <li>لذلك يجب على مسؤول Pulsar توفير فترة احتفاظ كافية لتجنب فقدان رسائل سجل الأحداث (WAL).</li>      
        <li>إذا كانت هذه الخيارات تساوي صفرًا، فلن يتم إنشاء أي اشتراك، لذا يجب على مجموعة Pulsar إغلاق حماية التراكم، وإلا فلن يتمكن Milvus من الاسترداد في حالة تجاوز التراكم.</li>      
        <li>إذا كان هذا الخيار صفرًا أو سالبًا، فسيتم تجاهله وسيتم استخدام القيمة الافتراضية (100m).</li>      </td>
      <td>100m</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarproducerAccessMode" class="common-anchor-header"><code translate="no">pulsar.producerAccessMode</code><button data-href="#pulsarproducerAccessMode" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.producerAccessMode">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>وضع الوصول لمنتج Pulsar الذي تنشئه عقدة البث لموضوع wal، سواء كان مشتركًا أو حصريًا.</li>      
        <li>حصري: يفشل إنشاء المنتج أثناء اتصال منتج آخر بالموضوع، وتقوم عقدة البث بإعادة المحاولة.</li>      
        <li>مشترك: يمكن لعدة منتجين الكتابة إلى الموضوع في نفس الوقت.</li>      
        <li>يتم فرض الوصول الحصري بواسطة Pulsar Broker 2.8.0 أو إصدار أحدث.</li>      </td>
      <td>حصري</td>
    </tr>
  </tbody>
</table>
<h2 id="pulsarproducerCreateTimeout" class="common-anchor-header"><code translate="no">pulsar.producerCreateTimeout</code><button data-href="#pulsarproducerCreateTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="pulsar.producerCreateTimeout">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>الحد الأقصى للوقت الذي تعيد فيه عقدة البث محاولة إنشاء منتج Pulsar عند فتح سجل أحداث (WAL)، وهو 1 دقيقة بشكل افتراضي.</li>      
        <li>يمكن تعيينه كسلسلة مدة، مثل 30 ثانية أو 1 دقيقة و30 ثانية، انظر time.ParseDuration</li>      
        <li>عند تجاوز هذه المدة، يفشل فتح سجل الأحداث (wal) وتقوم وحدة تنسيق البث بإعادة محاولة التعيين لاحقًا. القيمة 0 تعطل هذا الحد.</li>      </td>
      <td>1m</td>
    </tr>
  </tbody>
</table>
