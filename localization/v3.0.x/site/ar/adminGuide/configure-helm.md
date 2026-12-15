---
id: configure-helm.md
label: Helm
related_key: configure
summary: تكوين Milvus باستخدام مخططات Helm.
title: تكوين Milvus باستخدام مخططات Helm
---
<h1 id="Configure-Milvus-with-Helm-Charts" class="common-anchor-header">تكوين Milvus باستخدام مخططات Helm<button data-href="#Configure-Milvus-with-Helm-Charts" class="anchor-icon" translate="no">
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
    </button></h1><p>يصف هذا الموضوع كيفية تكوين مكونات Milvus وتبعياته الخارجية باستخدام مخططات Helm.</p>
<div class="alert note">
في الإصدار الحالي، لا تصبح جميع المعلمات سارية المفعول إلا بعد إعادة تشغيل Milvus.
</div>
<h2 id="Configure-Milvus-via-configuration-file" class="common-anchor-header">تكوين Milvus عبر ملف التكوين<button data-href="#Configure-Milvus-via-configuration-file" class="anchor-icon" translate="no">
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
    </button></h2><p>يمكنك تكوين Milvus باستخدام ملف التكوين <code translate="no">values.yaml</code>.</p>
<h3 id="Download-a-configuration-file" class="common-anchor-header">تنزيل ملف التكوين<button data-href="#Download-a-configuration-file" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="https://raw.githubusercontent.com/zilliztech/milvus-helm/master/charts/milvus/values.yaml">قم بتنزيل</a> ملف <code translate="no">values.yaml</code> مباشرةً أو باستخدام الأمر التالي.</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>wget <span class="hljs-symbol">https:</span>/<span class="hljs-regexp">/raw.githubusercontent.com/milvus</span>-io/milvus-helm/master/charts/milvus/values.yaml
<button class="copy-code-btn"></button></code></pre>
<h3 id="Modify-the-configuration-file" class="common-anchor-header">تعديل ملف التكوين<button data-href="#Modify-the-configuration-file" class="anchor-icon" translate="no">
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
    </button></h3><p>قم بتكوين مثيل Milvus الخاص بك ليتناسب مع سيناريوهات التطبيق الخاصة بك عن طريق تعديل المعلمات المقابلة في <code translate="no">values.yaml</code>.</p>
<p>على وجه التحديد، ابحث عن <code translate="no">extraConfigFiles</code> في <code translate="no">values.yaml</code> وأدخل إعداداتك في هذا القسم على النحو التالي:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># Extra configs for milvus.yaml</span>
<span class="hljs-comment"># If set, this config will merge into milvus.yaml</span>
<span class="hljs-comment"># Please follow the config structure in the milvus.yaml</span>
<span class="hljs-comment"># at https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml</span>
<span class="hljs-comment"># <span class="hljs-doctag">Note:</span> this config will be the top priority which will override the config</span>
<span class="hljs-comment"># in the image and helm chart.</span>
<span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    #    For example to set the graceful time for query nodes
    #    queryNodes:
    #      gracefulTime: 10
</span><button class="copy-code-btn"></button></code></pre>
<p>راجع الروابط التالية للحصول على مزيد من المعلومات حول كل معلمة.</p>
<p>مرتبة حسب:</p>
<div class="filter">
<a href="#component">المكونات أو التبعيات</a> <a href="#purpose">أغراض التكوين</a> 
</div>
<div class="filter-component table-wrapper">
<table id="component">
<thead>
  <tr>
    <th>التبعيات</th>
    <th>المكونات</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
        <ul>
            <li><a href="/docs/ar/configure_etcd.md">etcd</a></li>
            <li><a href="/docs/ar/configure_minio.md">MinIO أو S3</a></li>
            <li><a href="/docs/ar/configure_pulsar.md">Pulsar</a></li>
            <li><a href="/docs/ar/configure_rocksmq.md">RocksMQ</a></li>
        </ul>
    </td>
    <td>
        <ul>
            <li><a href="/docs/ar/configure_rootcoord.md">Root coord</a></li>
            <li><a href="/docs/ar/configure_proxy.md">الوكيل</a></li>
            <li><a href="/docs/ar/configure_querycoord.md">تنسيق الاستعلام</a></li>
            <li><a href="/docs/ar/configure_querynode.md">عقدة الاستعلام</a></li>
            <li><a href="/docs/ar/configure_indexnode.md">عقدة الفهرس</a></li>
            <li><a href="/docs/ar/configure_datacoord.md">إحداثيات البيانات</a></li>
            <li><a href="/docs/ar/configure_datanode.md">عقدة البيانات</a></li>
            <li><a href="/docs/ar/configure_localstorage.md">التخزين المحلي</a></li>
            <li><a href="/docs/ar/configure_log.md">السجل</a></li>
            <li><a href="/docs/ar/configure_msgchannel.md">قناة الرسائل</a></li>
            <li><a href="/docs/ar/configure_common.md">عام</a></li>
            <li><a href="/docs/ar/configure_gpu.md">وحدة معالجة الرسومات (GPU)</a></li>
            <li><a href="/docs/ar/configure_grpc.md">GRPC</a></li>
            <li><a href="/docs/ar/configure_indexcoord.md">إحداثيات الفهرس</a></li>
            <li><a href="/docs/ar/configure_metastore.md">المخزن الفرعي</a></li>
            <li><a href="/docs/ar/configure_mq.md">قائمة انتظار الرسائل</a></li>
            <li><a href="/docs/ar/configure_tikv.md">Tikv</a></li>
            <li><a href="/docs/ar/configure_trace.md">التتبع</a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md">الحصص والحدود</a></li>
        </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-purpose table-wrapper">
<table id="purpose">
<thead>
  <tr>
    <th>الغرض</th>
    <th>المعلمات</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>ضبط الأداء</td>
    <td>
        <ul>
            <li><a href="/docs/ar/configure_common.md#commongracefulTime"><code translate="no">common.gracefulTime</code></a></li>
            <li><a href="/docs/ar/configure_rootcoord.md#rootCoordminSegmentSizeToEnableIndex"><code translate="no">rootCoord.minSegmentSizeToEnableIndex</code></a></li>
            <li><a href="/docs/ar/configure_datacoord.md#dataCoordsegmentmaxSize"><code translate="no">dataCoord.segment.maxSize</code></a></li>
            <li><a href="/docs/ar/configure_datacoord.md#dataCoordsegmentsealProportion"><code translate="no">dataCoord.segment.sealProportion</code></a></li>
            <li><a href="/docs/ar/configure_datanode.md#dataNodesegmentinsertBufSize"><code translate="no">dataNode.segment.insertBufSize</code></a></li>
            <li><a href="/docs/ar/configure_querycoord.md#queryCoordautoHandoff"><code translate="no">queryCoord.autoHandoff</code></a></li>
            <li><a href="/docs/ar/configure_querycoord.md#queryCoordautoBalance"><code translate="no">queryCoord.autoBalance</code></a></li>
            <li><code translate="no">localStorage.enabled</code></li>
        </ul>
    </td>
  </tr>
  <tr>
    <td>البيانات والمعلومات الوصفية</td>
    <td>
        <ul>
            <li><code translate="no">common.retentionDuration</code></li>
            <li><a href="/docs/ar/configure_rocksmq.md#rocksmqretentionTimeInMinutes"><code translate="no">rocksmq.retentionTimeInMinutes</code></a></li>
            <li><a href="/docs/ar/configure_datacoord.md#dataCoordenableCompaction"><code translate="no">dataCoord.enableCompaction</code></a></li>
            <li><a href="/docs/ar/configure_datacoord.md#dataCoordenableGarbageCollection"><code translate="no">dataCoord.enableGarbageCollection</code></a></li>
            <li><a href="/docs/ar/configure_datacoord.md#dataCoordgcdropTolerance"><code translate="no">dataCoord.gc.dropTolerance</code></a></li>
        </ul>
    </td>
  </tr>
  <tr>
    <td>الإدارة</td>
    <td>
        <ul>
            <li><a href="/docs/ar/configure_log.md#loglevel"><code translate="no">log.level</code></a></li>
            <li><a href="/docs/ar/configure_log.md#logfilerootPath"><code translate="no">log.file.rootPath</code></a></li>
            <li><a href="/docs/ar/configure_log.md#logfilemaxAge"><code translate="no">log.file.maxAge</code></a></li>
            <li><a href="/docs/ar/configure_minio.md#minioaccessKeyID"><code translate="no">minio.accessKeyID</code></a></li>
            <li><a href="/docs/ar/configure_minio.md#miniosecretAccessKey"><code translate="no">minio.secretAccessKey</code></a></li>
        </ul>
    </td>
  </tr>
  <tr>
    <td>الحصص والحدود</td>
    <td>
        <ul>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsddlenabled"><code translate="no">quotaAndLimits.ddl.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsddlcollectionRate"><code translate="no">quotaAndLimits.ddl.collectionRate</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsddlpartitionRate"><code translate="no">quotaAndLimits.ddl.partitionRate</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsindexRateenabled"><code translate="no">quotaAndLimits.indexRate.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsindexRatemax"><code translate="no">quotaAndLimits.indexRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsflushRateenabled"><code translate="no">quotaAndLimits.flushRate.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsflushRatemax"><code translate="no">quotaAndLimits.flushRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitscompactionRateenabled"><code translate="no">quotaAndLimits.compactionRate.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitscompactionRatemax"><code translate="no">quotaAndLimits.compactionRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdmlenabled"><code translate="no">quotaAndLimits.dml.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdmlinsertRatemax"><code translate="no">quotaAndLimits.dml.insertRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdmldeleteRatemax"><code translate="no">quotaAndLimits.dml.deleteRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdqlenabled"><code translate="no">quotaAndLimits.dql.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdqlsearchRatemax"><code translate="no">quotaAndLimits.dql.searchRate.max</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitsdqlqueryRatemax"><code translate="no">quotaAndLimits.dql.queryRate.max</code></a></li>
            <li><code translate="no">quotaAndLimits.limitWriting.ttProtection.enabled</code></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingttProtectionmaxTimeTickDelay"><code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingmemProtectionenabled"><code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingmemProtectiondataNodeMemoryLowWaterLevel"><code translate="no">quotaAndLimits.limitWriting.memProtection.dataNodeMemoryLowWaterLevel</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingmemProtectionqueryNodeMemoryLowWaterLevel"><code translate="no">quotaAndLimits.limitWriting.memProtection.queryNodeMemoryLowWaterLevel</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingmemProtectiondataNodeMemoryHighWaterLevel"><code translate="no">quotaAndLimits.limitWriting.memProtection.dataNodeMemoryHighWaterLevel</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingmemProtectionqueryNodeMemoryHighWaterLevel"><code translate="no">quotaAndLimits.limitWriting.memProtection.queryNodeMemoryHighWaterLevel</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingdiskProtectionenabled"><code translate="no">quotaAndLimits.limitWriting.diskProtection.enabled</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingdiskProtectiondiskQuota"><code translate="no">quotaAndLimits.limitWriting.diskProtection.diskQuota</code></a></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitWritingforceDeny"><code translate="no">quotaAndLimits.limitWriting.forceDeny</code></a></li>
            <li><code translate="no">quotaAndLimits.limitReading.queueProtection.enabled</code></li>
            <li><code translate="no">quotaAndLimits.limitReading.queueProtection.nqInQueueThreshold</code></li>
            <li><code translate="no">quotaAndLimits.limitReading.queueProtection.queueLatencyThreshold</code></li>
            <li><code translate="no">quotaAndLimits.limitReading.resultProtection.enabled</code></li>
            <li><code translate="no">quotaAndLimits.limitReading.resultProtection.maxReadResultRate</code></li>
            <li><a href="/docs/ar/configure_quotaandlimits.md#quotaAndLimitslimitReadingforceDeny"><code translate="no">quotaAndLimits.limitReading.forceDeny</code></a></li>
        </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<p>للاطلاع على المعلمات الأخرى الخاصة بتثبيت Kubernetes، انظر <a href="https://github.com/zilliztech/milvus-helm/tree/master/charts/milvus#configuration">تكوين مخطط Helm لـ Milvus</a>.</p>
<h3 id="Start-Milvus" class="common-anchor-header">تشغيل Milvus<button data-href="#Start-Milvus" class="anchor-icon" translate="no">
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
    </button></h3><p>بعد الانتهاء من تعديل ملف التكوين، يمكنك عندئذٍ تشغيل Milvus باستخدام هذا الملف.</p>
<pre><code translate="no"><span class="hljs-meta prompt_">$ </span><span class="language-bash">helm upgrade my-release milvus/milvus -f values.yaml</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Configure-multiple-Deployments-and-strict-resource-group-isolation" class="common-anchor-header">تكوين عمليات نشر متعددة وعزل صارم لمجموعات الموارد<button data-href="#Configure-multiple-Deployments-and-strict-resource-group-isolation" class="anchor-icon" translate="no">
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
    </button></h2><div class="alert note">
<p>تتطلب مجموعات النشر استخدام مخطط Milvus Helm <code translate="no">5.0.36</code> أو إصدار أحدث (من <a href="https://github.com/zilliztech/milvus-helm/tree/master/charts/milvus">zilliztech/milvus-helm</a>). تتجاهل الإصدارات السابقة من المخطط حقل <code translate="no">groups</code> دون إشعار وتقوم بإنشاء نشر واحد لكل مكون.</p>
</div>
<p>يمكن لمخططات Helm الخاصة بـ Milvus تقسيم مكونات Milvus المحددة إلى عمليات نشر متعددة في Kubernetes. وهذا مفيد عندما ترغب في وضع وحدات pod مختلفة في مناطق توفر (AZs) مختلفة، أو إرفاق تسميات Kubernetes مختلفة بكل عملية نشر، أو تخصيص وحدات pod من نوع QueryNode وStreamingNode لمجموعات موارد Milvus الثابتة.</p>
<p>تدعم المكونات التالية مجموعات نشر متعددة:</p>
<ul>
<li><code translate="no">proxy.groups</code></li>
<li><code translate="no">dataNode.groups</code></li>
<li><code translate="no">queryNode.groups</code></li>
<li><code translate="no">streamingNode.groups</code></li>
</ul>
<p>يُنشئ كل عنصر في قائمة « <code translate="no">groups</code> » عملية نشر واحدة. يُنشئ « <code translate="no">mixCoordinator</code> » دائمًا عملية نشر واحدة، ولكن لا يزال بإمكانك تكوين « <code translate="no">mixCoordinator.labels</code> » و« <code translate="no">mixCoordinator.extraEnv</code> » و« <code translate="no">mixCoordinator.nodeSelector</code> » و« <code translate="no">mixCoordinator.affinity</code> » و« <code translate="no">mixCoordinator.tolerations</code> » و« <code translate="no">mixCoordinator.topologySpreadConstraints</code> » لتلك العملية.</p>
<p>إذا كانت قائمة <code translate="no">groups</code> الخاصة بأحد المكونات فارغة، فإن Helm يحتفظ بالسلوك الأصلي ويعرض عملية نشر واحدة لهذا المكون. لا يزال الإعداد القديم <code translate="no">replicaResourceGroups</code> مدعومًا لأغراض التوافق، ولكن لا تخلطه مع <code translate="no">queryNode.groups</code> أو <code translate="no">streamingNode.groups</code> في نفس الإصدار. يعرض الإعداد <code translate="no">replicaResourceGroups</code> عمليات نشر QueryNode وStreamingNode الخاصة بمجموعة الموارد، كما يكتب إعدادات التحميل على مستوى المجموعة في تكوين Milvus الذي تم إنشاؤه، بينما يترك الإعداد <code translate="no">groups</code> خطة تحميل Milvus تحت سيطرتك.</p>
<p>الحقول الشائعة الاستخدام في مجموعة النشر هي:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">name:</span> <span class="hljs-string">az1</span>
<span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
<span class="hljs-attr">labels:</span> {}
<span class="hljs-attr">annotations:</span> {}
<span class="hljs-attr">extraEnv:</span> []
<span class="hljs-attr">nodeSelector:</span> {}
<span class="hljs-attr">affinity:</span> {}
<span class="hljs-attr">tolerations:</span> []
<span class="hljs-attr">topologySpreadConstraints:</span> []
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">labels</code> هي تسميات نشر Kubernetes وpod-template. وهي لا تخصص مجموعة موارد Milvus من تلقاء نفسها. لتخصيص QueryNode أو StreamingNode لمجموعة موارد Milvus، قم بتعيين متغير البيئة <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> من خلال <code translate="no">extraEnv</code>.</p>
<h3 id="Split-Deployments-by-AZ" class="common-anchor-header">تقسيم عمليات النشر حسب منطقة التوفر (AZ)<button data-href="#Split-Deployments-by-AZ" class="anchor-icon" translate="no">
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
    </button></h3><p>يقوم المثال التالي بتقسيم Proxy و DataNode عبر منطقتي AZ. يتيح حقل <code translate="no">replicas</code> على مستوى المجموعة أن يكون لكل منطقة AZ عدد مختلف من البودات.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>

<span class="hljs-attr">dataNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Split-QueryNode-and-StreamingNode-by-resource-group" class="common-anchor-header">تقسيم QueryNode وStreamingNode حسب مجموعة الموارد<button data-href="#Split-QueryNode-and-StreamingNode-by-resource-group" class="anchor-icon" translate="no">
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
    </button></h3><p>بالنسبة لـ QueryNode و StreamingNode، استخدم مجموعات نشر Helm لتخطيط Kubernetes واستخدم <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> لعضوية مجموعة موارد Milvus. وهذا يحافظ على استقلالية تقسيم نشر Kubernetes عن آلية مجموعة موارد Milvus.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">queryNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-blue-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-blue-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-blue-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-blue-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-b</span>

<span class="hljs-attr">streamingNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-blue-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-blue-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-blue-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-blue-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-b</span>
<button class="copy-code-btn"></button></code></pre>
<p>لعزل مجموعات الموارد بشكل صارم، قم بتكوين خطة تحميل Milvus من خلال التكوين الديناميكي في etcd بدلاً من <code translate="no">user.yaml</code>. تفترض الأوامر التالية أن مسار جذر Milvus هو <code translate="no">by-dev</code> ، وهو الإعداد الافتراضي لتثبيتات Helm. إذا كان الإصدار الخاص بك يستخدم مسار جذر مختلفًا، فاستبدل <code translate="no">by-dev</code> بمسار الجذر الذي قمت بتكوينه.</p>
<pre><code translate="no" class="language-bash">ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 2
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-blue-a,rg-blue-b
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadForceOverrideUserReplicaMode <span class="hljs-literal">true</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.primaryResourceGroup rg-blue-a
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.strictResourceGroupIsolation.enabled <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>في هذا النموذج، يتحكم <code translate="no">queryCoord.clusterLevelLoadReplicaNumber</code> في عدد نسخ تكرار تحميل المجموعة، بينما يتحكم <code translate="no">queryCoord.clusterLevelLoadResourceGroups</code> في مكان وضع تلك النسخ. لا يتحكم حقل مجموعة Helm <code translate="no">replicas</code> إلا في عدد وحدات Kubernetes pod في عملية النشر (Deployment) تلك.</p>
<h3 id="Run-a-blue-green-resource-group-switch" class="common-anchor-header">تنفيذ تبديل مجموعة الموارد بين الأزرق والأخضر<button data-href="#Run-a-blue-green-resource-group-switch" class="anchor-icon" translate="no">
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
    </button></h3><p>للتبديل من مجموعة من مجموعات الموارد إلى أخرى، قم أولاً بنشر مجموعتي QueryNode وStreamingNode الزرقاء والخضراء باستخدام Helm، ثم قم بتحديث التكوين الديناميكي في etcd.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">queryNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">blue-a</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">blue-b</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-b</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">green-a</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-green-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">green-b</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-green-b</span>

<span class="hljs-attr">streamingNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">blue-a</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">blue-b</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-blue-b</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">green-a</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-green-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">green-b</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-green-b</span>
<button class="copy-code-btn"></button></code></pre>
<p>ثم انقل خطة تحميل Milvus على مراحل:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Blue: two loaded replicas on the current resource groups.</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 2
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-blue-a,rg-blue-b
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadForceOverrideUserReplicaMode <span class="hljs-literal">true</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.primaryResourceGroup rg-blue-a

<span class="hljs-comment"># Overlap: load replicas on both blue and green resource groups.</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 4
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-blue-a,rg-blue-b,rg-green-a,rg-green-b

<span class="hljs-comment"># Green: serve from the new resource groups.</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.primaryResourceGroup rg-green-a
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 2
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-green-a,rg-green-b
<button class="copy-code-btn"></button></code></pre>
<p>قبل إزالة المجموعات الزرقاء، تحقق من توافق خطة التحميل الجديدة:</p>
<pre><code translate="no" class="language-bash">curl http://&lt;mixcoord-management-endpoint&gt;/management/replica/loadconfig/compliance
<button class="copy-code-btn"></button></code></pre>
<p>بعد أن تصبح خطة التحميل متوافقة، قم بإزالة مجموعات نشر QueryNode وStreamingNode الزرقاء باستخدام ترقية Helm أخرى.</p>
<h2 id="Configure-Milvus-via-command-line" class="common-anchor-header">تكوين Milvus عبر سطر الأوامر<button data-href="#Configure-Milvus-via-command-line" class="anchor-icon" translate="no">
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
    </button></h2><p>بدلاً من ذلك، يمكنك ترقية تكوينات Milvus مباشرةً باستخدام أمر Helm.</p>
<h3 id="Check-the-configurable-parameters" class="common-anchor-header">تحقق من المعلمات القابلة للتكوين<button data-href="#Check-the-configurable-parameters" class="anchor-icon" translate="no">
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
    </button></h3><p>قبل الترقية، يمكنك التحقق من المعلمات القابلة للتكوين باستخدام مخططات Helm.</p>
<pre><code translate="no"><span class="hljs-meta prompt_">$ </span><span class="language-bash">helm show values milvus/milvus</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Start-Milvus" class="common-anchor-header">بدء تشغيل Milvus<button data-href="#Start-Milvus" class="anchor-icon" translate="no">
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
    </button></h3><p>قم بتكوين Milvus وتشغيله عن طريق إضافة <code translate="no">--values</code> أو <code translate="no">--set</code> في الأمر الخاص بالترقية.</p>
<pre><code translate="no"><span class="hljs-meta prompt_"># </span><span class="language-bash">For instance, upgrade the Milvus cluster with compaction disabled</span>
<span class="hljs-meta prompt_">$ </span><span class="language-bash">helm upgrade my-release milvus/milvus --<span class="hljs-built_in">set</span> dataCoord.enableCompaction=<span class="hljs-literal">false</span></span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Whats-next" class="common-anchor-header">الخطوة التالية<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li><p>إذا كنت ترغب في معرفة كيفية مراقبة خدمات Milvus وإنشاء التنبيهات:</p>
<ul>
<li>تعلم <a href="/docs/ar/monitor.md">كيفية مراقبة Milvus باستخدام Prometheus Operator على Kubernetes</a></li>
<li>تعرف <a href="/docs/ar/visualize.md">على كيفية عرض مقاييس Milvus في Grafana</a>.</li>
</ul></li>
<li><p>إذا كنت تبحث عن إرشادات حول كيفية تخصيص الموارد:</p>
<ul>
<li><a href="/docs/ar/allocate.md#standalone">تخصيص الموارد على Kubernetes</a></li>
</ul></li>
</ul>
