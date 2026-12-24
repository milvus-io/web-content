---
id: configure_grpc.md
related_key: configure
group: system_configuration.md
summary: تعرف على كيفية تكوين grpc لـ Milvus.
---
<h1 id="grpc-related-Configurations" class="common-anchor-header">الإعدادات المتعلقة بـ gRPC<button data-href="#grpc-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><h2 id="grpcgracefulStopTimeout" class="common-anchor-header"><code translate="no">grpc.gracefulStopTimeout</code><button data-href="#grpcgracefulStopTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.gracefulStopTimeout">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ثانية، مدة الانتظار حتى الانتهاء من الإيقاف التدريجي      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionLevel" class="common-anchor-header"><code translate="no">grpc.client.compressionLevel</code><button data-href="#grpcclientcompressionLevel" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionLevel">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>مستوى ضغط رسائل gRPC: الأسرع، الافتراضي، الأفضل، الأمثل.</li>      
        <li>يحتوي كل من snappy و s2 على ثلاث مستويات بدلاً من أربع، لذا فإن "الأسرع" و"الافتراضي" يتصرفان بشكل متطابق بالنسبة لهما.</li>      </td>
      <td>افتراضي</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionAlgorithm" class="common-anchor-header"><code translate="no">grpc.client.compressionAlgorithm</code><button data-href="#grpcclientcompressionAlgorithm" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionAlgorithm">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>خوارزمية ضغط gRPC: zstd، snappy، أو s2.</li>      
        <li>لا تتعرف جميع إصدارات Milvus إلا على zstd. لا تحتوي العقدة التي لم يتم ترقيتها بعد على أداة فك ضغط snappy أو s2</li>      
        <li>وترفض تلك الترميزات، مما يؤدي إلى فشل كل طلب RPC يُرسل إليها، ولا يوجد حل بديل تلقائي.</li>      
        <li>لا تقم بتغيير هذا إلا بعد ترقية كل العقد في المجموعة.</li>      </td>
      <td>zstd</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionCRC" class="common-anchor-header"><code translate="no">grpc.client.compressionCRC</code><button data-href="#grpcclientcompressionCRC" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionCRC">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ما إذا كان مشفر zstd يضم مجموعًا اختباريًّا لكل إطار. معطّل افتراضيًّا: فهو يقلل من معدل النقل لكل رسالة،</li>      
        <li>في حين أن بروتوكول TCP يقوم بالفعل بحساب المجموع الاختباري للوصلة، كما أن عملية فك التشفير بالانتروبيا في zstd ترفض الإطار التالف بدلاً من</li>      
        <li>إرجاع بيانات غير صالحة. قم بتشغيله عندما يكون إجراء فحص سلامة من طرف إلى طرف مُثبت للحمولة يستحق التكلفة.</li>      
        <li>يتم التحقق من صحة الإطارات التي كتبها أحد الأقران مع مجموع اختباري في كلتا الحالتين.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionConcurrency" class="common-anchor-header"><code translate="no">grpc.client.compressionConcurrency</code><button data-href="#grpcclientcompressionConcurrency" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionConcurrency">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>حجم تجمع حالة مشفر zstd، كضرب في GOMAXPROCS (الافتراضي 2). كما أنه يحدد حجم</li>      
        <li>التي يضع فيها كل برنامج ترميز كُتّاب وقارئي الرسائل، لذا فهو الحد الأقصى لمقدار</li>      
        <li>يحتفظ به ضغط الذاكرة.</li>      
        <li>يتم تشغيل الضغط دائمًا بشكل مضمن في goroutine gRPC الذي يتعامل مع RPC؛ وهذا ليس عددًا للخيوط.</li>      
        <li>بالنسبة لمشفّر zstd، يمثل هذا الحد الأقصى لعدد عمليات RPC التي يمكن ضغطها في نفس الوقت: بمجرد استعارة كل حالة</li>      
        <li>، يتم حظر المتصلين الآخرين حتى يتم إرجاع واحدة، لذا فإن المجمع الصغير جدًّا يقلل من معدل النقل تحت الحمل.</li>      
        <li>لا يعتمد فك التشفير على هذه المجموعة — فالرسالة الواردة تستخدم بدلاً من ذلك مُفك تشفير تدفق مجمَّع.</li>      
        <li>يتم تخصيص تجمع المشفرات عند أول رسالة تقوم هذه العملية بضغطها — لا شيء عند بدء التشغيل، ثم يتم ضغط</li>      
        <li>دفعة واحدة — وتكلفتها تساوي هذه القيمة × GOMAXPROCS × حجم كل حالة: حوالي 2.6 ميغابايت في أسرع حالة، و3.6 ميغابايت في</li>      
        <li>الإعداد الافتراضي، و6.5 ميغابايت في الحالة «أفضل»، و36 ميغابايت في الحالة «الأفضل». يتكون معظم الحالة من مخزن التاريخ الخاص بها، والذي لا يتم تخصيصه</li>      
        <li>مرة واحدة فقط عندما تتلقى تلك الحالة رسالة يزيد حجمها عن 128 كيلوبايت، لذا يصل RSS إلى هذا الرقم في خطوتين.</li>      
        <li>لذلك، فإن رفع هذا الرقم عند مستوى ضغط عالٍ يعد مكلفًا.</li>      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
