---
id: configure_localstorage.md
related_key: configure
group: system_configuration.md
summary: تعرف على كيفية تهيئة localStorage لـ Milvus.
---
<h1 id="localStorage-related-Configurations" class="common-anchor-header">الإعدادات المتعلقة بـ localStorage<button data-href="#localStorage-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><h2 id="localStoragepath" class="common-anchor-header"><code translate="no">localStorage.path</code><button data-href="#localStoragepath" class="anchor-icon" translate="no">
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
    </button></h2><table id="localStorage.path">
  <thead>
    <tr>
      <th class="width80">الوصف</th>
      <th class="width20">القيمة الافتراضية</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>المسار المحلي لمكان تخزين البيانات المتجهة أثناء البحث أو الاستعلام لتجنب الوصول المتكرر إلى خدمة MinIO أو S3.</li>      
        <li>يجب أن يكون مسارًا مطلقًا لنظام الملفات. يرفض Milvus التشغيل إذا كانت هذه القيمة نسبية أو فارغة.</li>      
        <li>لا يتم دعم ترحيل البيانات المكتوبة باستخدام مسار نسبي في الإصدارات الأقدم.</li>      
        <li>تحذير: سيؤثر تغيير هذا المعامل بعد استخدام Milvus لفترة من الوقت على وصولك إلى البيانات القديمة.</li>      
        <li>يُنصح بتغيير هذه المعلمة قبل تشغيل Milvus لأول مرة.</li>      </td>
      <td>/var/lib/milvus/data/</td>
    </tr>
  </tbody>
</table>
