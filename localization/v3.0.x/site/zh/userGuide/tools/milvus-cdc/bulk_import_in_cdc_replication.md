---
id: bulk_import_in_cdc_replication.md
summary: 了解如何对使用 CDC 复制的 Milvus 集群执行批量导入。
title: CDC 复制中的批量导入
---
<h1 id="Bulk-Import-in-CDC-Replication" class="common-anchor-header">CDC 复制中的批量导入<button data-href="#Bulk-Import-in-CDC-Replication" class="anchor-icon" translate="no">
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
    </button></h1><p>本指南介绍了如何针对属于 CDC 复制拓扑的 Milvus 集群执行批量导入。在复制集群中，批量导入必须使用两阶段提交（2PC），以确保导入操作在主集群和备用集群上作为单个有序点被提交。</p>
<p>在本指南中，主集群指源 Milvus 集群，备集群指目标 Milvus 集群。</p>
<p>开始之前，请确保各集群之间已配置好 CDC 复制。有关详细信息，请参阅《<a href="/docs/zh/set_up_cdc_replication.md">设置 CDC 复制</a>》。</p>
<h2 id="Why-2PC-is-required" class="common-anchor-header">为何需要 2PC<button data-href="#Why-2PC-is-required" class="anchor-icon" translate="no">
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
    </button></h2><p>通常情况下，批量导入会在导入任务完成时自动提交，这会使导入的数据立即可见。但在 CDC 复制拓扑中，这种行为是不被允许的，因为主集群和备用集群必须在同一个逻辑点上使导入的数据可见。</p>
<p>因此，请通过设置 `<code translate="no">auto_commit=false</code>` 将导入任务设为两阶段提交模式：</p>
<ol>
<li><p><strong>导入阶段</strong>：Milvus 在主集群上加载数据并将导入任务复制到备用集群，但导入的数据仍不可见。导入任务停留在“<code translate="no">Uncommitted</code> ”状态并进入等待状态。</p></li>
<li><p><strong>提交阶段</strong>：您在主集群上显式提交导入任务。该提交将作为单个有序屏障复制到备用集群，因此两个集群都在同一逻辑点上使导入的数据可见。</p></li>
</ol>
<h2 id="Step-1-Enable-import-in-a-replicating-cluster" class="common-anchor-header">步骤 1：在复制集群中启用导入<button data-href="#Step-1-Enable-import-in-a-replicating-cluster" class="anchor-icon" translate="no">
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
    </button></h2><p>在复制集群中，导入功能默认处于禁用状态。请在主集群和备集群上将 `<code translate="no">dataCoord.import.enableInReplicatingCluster</code> ` 设置为 `<code translate="no">true</code> ` 以启用该功能。</p>
<p>如果您使用 Milvus Operator 部署 Milvus，请在每个 `<code translate="no">Milvus</code> ` 资源的 `<code translate="no">spec.config</code> ` 中添加以下设置：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">spec:</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">dataCoord:</span>
      <span class="hljs-attr">import:</span>
        <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>如果您直接通过<code translate="no">milvus.yaml</code> 配置 Milvus，请添加以下设置：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">dataCoord:</span>
  <span class="hljs-attr">import:</span>
    <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>此设置支持热更新，因此无需完全重启即可生效。</p>
<p>启用此设置后，复制集群仅接受带有 `<code translate="no">auto_commit=false</code>` 的导入请求。下表列出了常见的被拒绝的请求：</p>
<table>
<thead>
<tr><th>情况</th><th>错误信息</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">dataCoord.import.enableInReplicatingCluster</code> 未启用</td><td><code translate="no">import in replicating cluster is not supported yet</code></td></tr>
<tr><td><code translate="no">auto_commit=true</code> 已提交</td><td><code translate="no">auto_commit=true import in replicating cluster is not supported</code></td></tr>
</tbody>
</table>
<h2 id="Step-2-Run-a-2PC-import" class="common-anchor-header">步骤 2：运行 2PC 导入<button data-href="#Step-2-Run-a-2PC-import" class="anchor-icon" translate="no">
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
    </button></h2><p>请在主集群上执行所有导入调用。导入的数据和提交决策会自动复制到备用集群，因此请勿在备用集群上自行提交或确认导入操作。</p>
<p>每个集群都会从各自的对象存储中读取导入文件。请确保待导入的文件同时存在于主集群和备用集群的对象存储中。您可以将文件上传到两个集群，或者使用两个集群均可读取的对象存储。如果备用集群上缺少文件，则该集群上的复制导入将因“对象未找到”错误而失败。</p>
<p>以下示例使用了来自<code translate="no">pymilvus.bulk_writer</code> 的基于 REST 的导入辅助程序。<code translate="no">url</code> 中的值即为您在其他 API 调用中使用的 Milvus 地址。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import, commit_import, get_import_progress

primary_url = <span class="hljs-string">&quot;http://127.0.0.1:19530&quot;</span>
standby_url = <span class="hljs-string">&quot;http://127.0.0.1:19531&quot;</span>

collection_name = <span class="hljs-string">&quot;demo_collection&quot;</span>

<span class="hljs-comment"># Object-storage paths of the files to import. Prepare these files the same</span>
<span class="hljs-comment"># way as a normal bulk import, for example by using BulkWriter.</span>
files = [
    [<span class="hljs-string">&quot;import-data/part-1.parquet&quot;</span>],
]


<span class="hljs-keyword">def</span> <span class="hljs-title function_">wait_for_state</span>(<span class="hljs-params">url, job_id, target_state, timeout=<span class="hljs-number">600</span></span>):
    deadline = time.time() + timeout
    <span class="hljs-keyword">while</span> time.time() &lt; deadline:
        resp = get_import_progress(url=url, job_id=job_id)
        data = resp.json().get(<span class="hljs-string">&quot;data&quot;</span>, {})
        state = data.get(<span class="hljs-string">&quot;state&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;[<span class="hljs-subst">{url}</span>] job <span class="hljs-subst">{job_id}</span> state=<span class="hljs-subst">{state}</span>, progress=<span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;progress&#x27;</span>)}</span>&quot;</span>)

        <span class="hljs-keyword">if</span> state == target_state:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> state == <span class="hljs-string">&quot;Failed&quot;</span>:
            <span class="hljs-keyword">raise</span> RuntimeError(
                <span class="hljs-string">f&quot;import job <span class="hljs-subst">{job_id}</span> failed on <span class="hljs-subst">{url}</span>: <span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;reason&#x27;</span>)}</span>&quot;</span>
            )

        time.sleep(<span class="hljs-number">3</span>)

    <span class="hljs-keyword">raise</span> TimeoutError(<span class="hljs-string">f&quot;job <span class="hljs-subst">{job_id}</span> did not reach <span class="hljs-subst">{target_state}</span> on <span class="hljs-subst">{url}</span>&quot;</span>)


<span class="hljs-comment"># Start a 2PC import on the primary cluster. In a replicating cluster,</span>
<span class="hljs-comment"># auto_commit=false is required, and the job stops at the Uncommitted state.</span>
resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=files,
    options={<span class="hljs-string">&quot;auto_commit&quot;</span>: <span class="hljs-string">&quot;false&quot;</span>},
)
job_id = resp.json()[<span class="hljs-string">&quot;data&quot;</span>][<span class="hljs-string">&quot;jobId&quot;</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;started 2PC import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until both clusters report Uncommitted. The same job ID is used on the</span>
<span class="hljs-comment"># primary and standby clusters because the import is replicated through CDC.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)

<span class="hljs-comment"># Commit once on the primary cluster. Do not commit on the standby cluster.</span>
commit_import(url=primary_url, job_id=job_id)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;committed import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until the import is completed and visible on both clusters.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;import committed and visible on both clusters&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Why-wait-for-Uncommitted-on-both-clusters" class="common-anchor-header">为何要在两个集群上都等待<code translate="no">Uncommitted</code> <button data-href="#Why-wait-for-Uncommitted-on-both-clusters" class="anchor-icon" translate="no">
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
    </button></h3><p>在备用集群完成导入之前进行提交不会导致数据损坏，但当提交被应用时，备用集群仍在进行数据同步。等待主集群和备用集群均报告<code translate="no">Uncommitted</code> ，可确保导入的数据已完全复制，且两个集群都已准备好共同显示该数据。</p>
<h2 id="Step-3-Verify-the-data" class="common-anchor-header">步骤 3：验证数据<button data-href="#Step-3-Verify-the-data" class="anchor-icon" translate="no">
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
    </button></h2><p>当作业达到<code translate="no">Completed</code> 状态后，导入的实体在两个集群上均可见。在主集群上加载并查询该Collection，然后在备集群上运行相同的查询（无需在备集群上手动加载该Collection），并确认导入的实体在两个集群上均存在。</p>
<p>在处于备用状态期间，备用集群为只读模式。请勿直接在备用集群上提交导入、提交或其他 DDL 或 DCL 操作。应在主集群上执行这些操作，并让 CDC 复制将其应用到备用集群。</p>
<h2 id="Snapshot-sourced-imports-and-the-CDC-time-boundary" class="common-anchor-header">基于快照的导入与 CDC 时间边界<button data-href="#Snapshot-sourced-imports-and-the-CDC-time-boundary" class="anchor-icon" translate="no">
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
    </button></h2><p>当您<a href="/docs/zh/manage-snapshots.md">通过从快照</a>（而非 Parquet 文件）<a href="/docs/zh/manage-snapshots.md">导入数据来</a>为 CDC 复制集群初始化数据时，会出现一个额外的边界问题：快照包在源集群刷新后立即被冻结，但该包可能包含在 CDC 复制锚定位置（即刷新位置）<em>之后</em>写入的行。 如果在 CDC 从该位置回放的同时导入整个数据包，将在备用集群上重复生成快照的尾部数据。</p>
<p>对于基于快照的导入，请传递<code translate="no">snapshot_pch_end_ts</code> 选项以在源集群刷新点截断数据包。该选项在Milvus 3.0.8及3.0.5热修复版本中可用：</p>
<pre><code translate="no" class="language-python">resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=[[<span class="hljs-string">&quot;snapshots/demo_collection/metadata.json&quot;</span>]],  <span class="hljs-comment"># exact snapshot metadata path</span>
    options={
        <span class="hljs-string">&quot;backup&quot;</span>: <span class="hljs-string">&quot;true&quot;</span>,
        <span class="hljs-string">&quot;source_type&quot;</span>: <span class="hljs-string">&quot;snapshot&quot;</span>,
<span class="highlighted-wrapper-line">        <span class="hljs-string">&quot;snapshot_pch_end_ts&quot;</span>: <span class="hljs-string">&#x27;{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}&#x27;</span>,</span>
    },
)
<button class="copy-code-btn"></button></code></pre>
<p>该值是一个 JSON 对象，将源 Collection 的每个写入通道映射到该通道已刷新数据的时间戳，例如<code translate="no">{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}</code> 。行为说明：</p>
<ul>
<li>边界值<strong>包含边界本身</strong>：时间戳等于边界值的行将被导入，且由于它们符合 CDC 去重规则（<code translate="no">TimeTick &lt;= checkpoint</code> ），因此不会被重放。超过边界的行将从导入中剔除，并交由 CDC 重放处理。</li>
<li>每个源文件将读取至其通道边界与作业的<code translate="no">end_ts</code> 范围中的较小值为止。超过该边界的删除操作也将交由 CDC 重放处理，而非提前应用。</li>
<li>快照数据中出现的每个写入通道都必须在映射中命名。如果任务的映射遗漏了快照所使用的通道，该任务将在扩展过程中失败，从而防止未裁剪的通道被静默导入。</li>
<li>该选项仅在与<code translate="no">source_type=snapshot</code> 配合使用时有效；任何其他包含该选项的导入作业都将被拒绝。该值必须是一个将通道名称映射到时间戳的JSON对象，大小不超过64 KiB，且每个通道名称最多出现一次。格式错误的值、空映射以及不属于快照数据的通道名称都将被拒绝。</li>
</ul>
<p>请从源集群上的同一<code translate="no">FlushAll</code> 调用中同时获取映射和CDC复制检查点：FlushAll会按各自位置刷新每个写入通道，并在响应中报告这些位置，因此使用这些位置作为边界可确保导入与检查点精确对齐。 若下限低于检查点，将无提示地丢失两者之间间隙中的行；若上限高于检查点，则会重复包含重叠部分。如快照导入流程所述，在生成快照期间及直至其截断点确定之前，应暂停源集群上的导入任务。</p>
<h2 id="FAQ" class="common-anchor-header">常见问题<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Which-cluster-should-I-run-the-import-and-commit-on" class="common-anchor-header">我应该在哪个集群上运行导入和提交操作？<button data-href="#Which-cluster-should-I-run-the-import-and-commit-on" class="anchor-icon" translate="no">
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
    </button></h3><p>应在主集群上执行导入和提交操作。备用集群将通过 CDC 复制接收导入的数据和提交操作。</p>
<h3 id="Do-I-need-to-commit-on-the-standby-cluster" class="common-anchor-header">是否需要在备用集群上提交？<button data-href="#Do-I-need-to-commit-on-the-standby-cluster" class="anchor-icon" translate="no">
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
    </button></h3><p>不需要。在主集群上提交会将该提交作为单个有序栅栏复制到备用集群。</p>
<h3 id="Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="common-anchor-header">为什么我的导入操作会因“<code translate="no">import in replicating cluster is not supported yet</code> ”而失败？<button data-href="#Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">dataCoord.import.enableInReplicatingCluster</code> 该集群未启用此功能。请在主集群和备集群上均将其设置为“<code translate="no">true</code> ”。</p>
<h3 id="Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="common-anchor-header">为什么我的导入在启用<code translate="no">auto_commit=true import in replicating cluster is not supported</code> 时会失败？<button data-href="#Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="anchor-icon" translate="no">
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
    </button></h3><p>在复制集群中，仅接受带有<code translate="no">auto_commit=false</code> 的2PC导入操作。请在导入请求中设置<code translate="no">options={&quot;auto_commit&quot;: &quot;false&quot;}</code> 。</p>
<h3 id="Where-do-I-get-the-timestamps-for-snapshotpchendts" class="common-anchor-header"><code translate="no">snapshot_pch_end_ts</code> 的时间戳从何处获取？<button data-href="#Where-do-I-get-the-timestamps-for-snapshotpchendts" class="anchor-icon" translate="no">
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
    </button></h3><p>来自锚定 CDC 复制的同一源集群的 `<code translate="no">FlushAll</code> ` 调用。`FlushAll` 会按各自的位置刷新每个写入通道，并在响应中报告各通道的位置；请将这些值用作包含边界，并从同一响应中衍生的检查点处恢复复制。 在<code translate="no">FlushAll</code> 响应中，各通道的位置即为<code translate="no">flush_all_msgs</code> 中消息的刷新时间戳，该字段是一个将物理通道映射到已刷新消息的映射表；而旧版<code translate="no">flush_all_ts</code> 字段则报告跨所有通道的最大位置。</p>
