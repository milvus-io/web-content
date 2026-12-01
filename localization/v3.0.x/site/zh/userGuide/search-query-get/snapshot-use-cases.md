---
id: snapshot-use-cases.md
title: 快照用例Compatible with Milvus 3.0.x
summary: 在本指南中，您将了解快照的常见使用场景。
beta: Milvus 3.0.x
---
<h1 id="Snapshot-Use-Cases" class="common-anchor-header">快照用例<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Snapshot-Use-Cases" class="anchor-icon" translate="no">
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
    </button></h1><p>在本指南中，您将了解快照的常见用例。</p>
<h2 id="Data-backup-and-restoration" class="common-anchor-header">数据备份与恢复<button data-href="#Data-backup-and-restoration" class="anchor-icon" translate="no">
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
    </button></h2><p>快照是数据的快速、特定时间点镜像，适用于快速回滚或测试（时间跨度为数天至数周）。与此同时，备份则是独立的完整副本，单独存储以用于长期灾难恢复（时间跨度为数周至数年），并能更好地防范存储系统完全故障。</p>
<p>下表对比了快照和备份。</p>
<table>
   <tr>
     <th></th>
     <th><p>备份</p></th>
     <th><p>快照</p></th>
   </tr>
   <tr>
     <td><p>备份创建</p></td>
     <td><p>复制所有数据文件（耗时）</p></td>
     <td><p>仅创建元数据（仅需几毫秒）</p></td>
   </tr>
   <tr>
     <td><p>还原</p></td>
     <td><p>导入数据并重建索引</p></td>
     <td><p>仅复制现有数据和索引文件</p></td>
   </tr>
   <tr>
     <td><p>性能</p></td>
     <td><p>速度慢且资源消耗大</p></td>
     <td><p>快速且轻量级（耗时仅需几秒到几分钟）</p></td>
   </tr>
   <tr>
     <td><p>对系统的影响</p></td>
     <td><p>I/O 和 CPU 使用率较高</p></td>
     <td><p>影响极小</p></td>
   </tr>
</table>
<p>创建快照通常只需几毫秒，而恢复快照则根据数据量不同，耗时从几秒到几分钟不等。</p>
<p>有关快照限制、约束及其对系统影响的更多详细信息，请参阅<a href="/docs/zh/snapshots.md">“快照”</a>。</p>
<h2 id="Cross-cluster-snapshot-transfer" class="common-anchor-header">跨集群快照传输<button data-href="#Cross-cluster-snapshot-transfer" class="anchor-icon" translate="no">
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
    </button></h2><p>快照清单位于与其源Collection相同的对象存储中，其他集群无法直接读取。要在集群之间移动快照数据，请先将其导出：导出操作会将快照及其引用的所有文件复制到对象存储路径下的一个自包含包中。 一旦目标集群可以访问导出的存储，即可通过其元数据 URI 在该处还原该包，从而重建 Collection。</p>
<p>有关导出和外部还原 API，请参阅《<a href="/docs/zh/manage-snapshots.md">管理快照</a>》。</p>
<h2 id="Data-processing-with-external-collections" class="common-anchor-header">使用外部Collection进行数据处理<button data-href="#Data-processing-with-external-collections" class="anchor-icon" translate="no">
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
    </button></h2><p>快照可为分析或验证工作负载提供稳定的、特定时间点的数据源。对于 Milvus 快照，请使用<code translate="no">milvus-table</code> 外部 Collection 格式，而非直接将快照文件作为通用 Spark 输入进行读取。 Milvus快照存储了Collection元数据、分段清单、删除日志和主键统计信息，因此Milvus需要快照元数据JSON以及<code translate="no">milvus-table</code> 读取器，以保留正确的Schema和删除语义。</p>
<p>此工作流会在快照数据上创建一个可查询的外部 Collection。主列数据仍从快照源引用，而刷新操作会将源 StorageV3 清单映射到目标外部分段。</p>
<h3 id="Step-1-Get-the-snapshot-metadata-path" class="common-anchor-header">步骤 1：获取快照元数据路径<button data-href="#Step-1-Get-the-snapshot-metadata-path" class="anchor-icon" translate="no">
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
    </button></h3><p>从常规 Milvus Collection 中创建或选择一个快照，然后对其进行描述以获取其对象存储位置。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
)

snapshot_info = client.describe_snapshot(
    snapshot_name=<span class="hljs-string">&quot;analytics_snapshot_20260321&quot;</span>,
    collection_name=<span class="hljs-string">&quot;my_collection&quot;</span>
)

external_source = <span class="hljs-string">f&quot;s3://bucket/<span class="hljs-subst">{snapshot_info.s3_location}</span>&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Step-2-Create-and-refresh-a-milvus-table-external-collection" class="common-anchor-header">步骤 2：创建并刷新<code translate="no">milvus-table</code> 外部 Collection<button data-href="#Step-2-Create-and-refresh-a-milvus-table-external-collection" class="anchor-icon" translate="no">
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
    </button></h3><p>创建一个Schema与快照源集合匹配的外部Collection。将<code translate="no">external_spec.format</code> 设置为<code translate="no">&quot;milvus-table&quot;</code> ，并将每个目标数据字段的<code translate="no">external_field</code> 设置为对应的源字段名称。</p>
<div class="alert note">
<p>从 Milvus 3.0.7 开始，外部 Schema 还可以包含 StructArray 字段和 Dynamic Field：</p>
<ul>
<li>StructArray 字段通过其<code translate="no">external_field</code> 映射到源快照的 Struct。父定义必须与源快照 Schema 匹配，而所选子字段可以是源子字段的子集。有关详细信息，请参阅<a href="/docs/zh/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">在外部 Collection 中使用 StructArray 字段</a>。</li>
<li>当源快照也启用了 Dynamic Field 时，请在外部 Collection 上启用该 Dynamic Field。Milvus 会自动映射快照中的隐藏动态列，您不应自行声明 `<code translate="no">$meta</code> ` 字段。</li>
</ul>
</div>
<pre><code translate="no" class="language-python">schema = client.create_schema(
    external_source=external_source,
    external_spec=<span class="hljs-string">&quot;&quot;&quot;{
        &quot;format&quot;: &quot;milvus-table&quot;,
        &quot;extfs&quot;: {
            &quot;cloud_provider&quot;: &quot;aws&quot;,
            &quot;region&quot;: &quot;us-west-2&quot;,
            &quot;access_key_id&quot;: &quot;YOUR_ACCESS_KEY&quot;,
            &quot;access_key_value&quot;: &quot;YOUR_SECRET_KEY&quot;
        }
    }&quot;&quot;&quot;</span>,
)

schema.add_field(
    field_name=<span class="hljs-string">&quot;id&quot;</span>,
    datatype=DataType.INT64,
    is_primary=<span class="hljs-literal">True</span>,
    external_field=<span class="hljs-string">&quot;id&quot;</span>,
)
schema.add_field(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    datatype=DataType.FLOAT_VECTOR,
    dim=<span class="hljs-number">768</span>,
    external_field=<span class="hljs-string">&quot;embedding&quot;</span>,
)

client.create_collection(
    collection_name=<span class="hljs-string">&quot;snapshot_external_collection&quot;</span>,
    schema=schema,
)

job_id = client.refresh_external_collection(
    collection_name=<span class="hljs-string">&quot;snapshot_external_collection&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>刷新完成后，您可以创建索引、加载外部Collection，并对基于快照的视图执行搜索或查询操作。</p>
