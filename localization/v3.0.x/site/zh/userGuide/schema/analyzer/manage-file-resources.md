---
id: manage-file-resources.md
title: 管理文件资源
summary: 注册和管理 Milvus 文本分析器可在运行时加载的外部词典文件。
---
<h1 id="Manage-File-Resources" class="common-anchor-header">管理文件资源<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>文件资源</strong>是服务器注册的、指向外部词典文件的引用，文本分析器在运行时会使用该文件。在 Milvus 3.0 中，有四个分析器组件可以从文件资源加载其词典，而不是从内联数组加载：</p>
<table>
   <tr>
     <th><p><strong>分析器组件</strong></p></th>
     <th><p><strong>接受文件资源的参数</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/zh/jieba-tokenizer.md">Jieba 分词器</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh/stop-filter.md">停用词过滤器</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh/decompounder-filter.md">拆词过滤器</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/zh/synonym-filter.md">同义词过滤器</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>文件资源解决了内联词典数组存在的两个实际问题：</p>
<ul>
<li><p>真正的词典体积庞大。一个中文Jieba词汇表可能包含数万行；同义词表通常包含数千条规则。将它们内联到分析器配置中并不现实。</p></li>
<li><p>同一词典通常在多个Collection间共享。只需注册一次，随后通过名称引用，既能保持Schema小巧，又能使词典更新仅需一次操作。</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">文件资源类型<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 支持两种管理职责不同的文件资源类型：</p>
<table>
   <tr>
     <th><p><strong>类型</strong></p></th>
     <th><p><strong>文件存储位置</strong></p></th>
     <th><p><strong>文件的管理者</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>远程</strong></p></td>
     <td><p>位于您的 Milvus 集群已配置使用的对象存储（MinIO / S3 / GCS / Azure）中</p></td>
     <td><p>Milvus 通过<code translate="no">add_file_resource</code> /<code translate="no">remove_file_resource</code> /<code translate="no">list_file_resources</code> 客户端 API 进行管理</p></td>
     <td><p>推荐用于大多数部署。</p></td>
   </tr>
   <tr>
     <td><p><strong>本地</strong></p></td>
     <td><p>位于每个 Milvus 组件（DataNode、QueryNode、StreamingNode）本地文件系统上的同一绝对路径下</p></td>
     <td><p>您需自行挂载该文件，例如通过 Kubernetes 卷</p></td>
     <td><p>适用于开源/自托管场景，您希望在 Milvus 外部管理字典文件。</p></td>
   </tr>
</table>
<p>本页的其余部分将详细介绍这两种类型，首先从更常见的远程类型开始。</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">允许的目录及大小限制<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 引入了适用于<strong>新创建</strong>资源和分析器词典的准入限制：</p>
<table>
   <tr>
     <th><p><strong>您放置的内容</strong></p></th>
     <th><p><strong>默认存放位置</strong></p></th>
     <th><p><strong>由以下内容配置</strong></p></th>
   </tr>
   <tr>
     <td><p>远程文件资源（已注册对象）</p></td>
     <td><p>以<code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> 开头的对象键 — 例如<code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> （完整的对象键前缀；若为空，则使用存储根目录加上<code translate="no">file_resource</code> ；需重启）</p></td>
   </tr>
   <tr>
     <td><p>本地磁盘部署中的文件资源</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/file_resource</code> 下的绝对路径（默认<code translate="no">/var/lib/milvus/data/file_resource</code> ）</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> （绝对目录；本地请求路径可相对于该目录）</p></td>
   </tr>
   <tr>
     <td><p>本地分析器词典（<code translate="no">"type": "local"</code> ）</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/analyzer</code> 下的路径（默认<code translate="no">/var/lib/milvus/data/analyzer</code> ）</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> （绝对目录；相对词典路径将以此为基准；需重启）</p></td>
   </tr>
</table>
<p>大小限制，均默认值为<strong>64 MiB</strong>：</p>
<ul>
<li>已注册的文件资源：<code translate="no">common.fileResource.maxFileSize</code> （默认<code translate="no">64m</code> ）。Milvus 会在<code translate="no">add_file_resource</code> 期间读取该对象，并拒绝大于该限制的文件。</li>
<li>分析器词典：<code translate="no">function.analyzer.max_dict_size</code> （默认<code translate="no">67108864</code> 字节），在新的或已修改的分析器加载其词典时应用。</li>
</ul>
<p>兼容性规则：<strong>现有注册项和现有Schema不会被重新检查。</strong>在边界存在之前注册的资源仍可正常工作，且在Schema创建时解析的字典路径会被持久化，因此如果后续更改了基目录，早期创建的Schema也不会被重新定位。对<code translate="no">common.fileResource.allowedPath</code> 、<code translate="no">function.analyzer.local_resource_path</code> 和<code translate="no">function.analyzer.max_dict_size</code> 的更改需要重启。</p>
<h2 id="Prerequisites" class="common-anchor-header">先决条件<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p><strong>对于远程文件</strong>资源，您的 Milvus 部署必须配置了对象存储。大多数部署已配置完毕——请检查<code translate="no">milvus.yaml</code> 中的<code translate="no">minio:</code> 部分（或等效的 Helm 图表值）。请注意<code translate="no">bucketName</code> 和<code translate="no">rootPath</code> 的值；在注册文件资源时您将需要它们。 新注册的资源必须将对象放置在允许的对象键前缀之下——默认情况下，存储根目录加上<code translate="no">file_resource/</code> （<a href="#allowed-directories-and-size-limits">参见“允许的目录和大小限制”</a>）。</p></li>
<li><p><strong>对于本地</strong>文件资源，您必须能够将文件放置在每个 Milvus Pod/容器的相同绝对路径下。具体实现方式取决于您的部署方案（绑定挂载、基于 ConfigMap 的卷、初始化容器等）。</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">注册远程文件资源<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>注册远程文件资源是一个三步工作流：<strong>将</strong>文件<strong>上传</strong>到对象存储，以选定名称在 Milvus 中<strong>注册</strong>该文件，然后从任何需要该文件的分析器中<strong>引用</strong>它。</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">步骤 1. 将词典文件上传至对象存储<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>使用您自己的工具（<code translate="no">mc</code> 、<code translate="no">aws s3 cp</code> 、<code translate="no">boto3</code> 或任何兼容 S3 的客户端）将文件放入 Milvus 配置中指定的存储桶中。</p>
<p>例如，如果<code translate="no">milvus.yaml</code> 包含：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>将名为<code translate="no">chinese_terms.txt</code> 的文件上传到默认的<code translate="no">file_resource</code> 子目录下，该对象将存储在<code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code> 。</p>
<p>您将在第 2 步中传递给<code translate="no">add_file_resource</code> 的<code translate="no">path</code> 参数即<strong>为完整的对象键，其中包含 rootPath 前缀和<code translate="no">file_resource</code> 目录</strong>——以上例而言，即<code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code> 。前缀下的嵌套子目录是被允许的，例如<code translate="no">file/file_resource/dicts/chinese_terms.txt</code> 。以下两种情况可能会导致失败：</p>
<ul>
<li>位于允许前缀范围之外的键（例如，仅为<code translate="no">&quot;file/chinese_terms.txt&quot;</code> 或<code translate="no">&quot;chinese_terms.txt&quot;</code> ）将被拒绝，并返回错误<code translate="no">file resource path is outside the configured directory</code> 。</li>
<li>前缀下的键若其对象不存在，将被拒绝并返回错误<code translate="no">file resource path not exist</code> — 请先上传文件，然后重试。</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">步骤 2. 使用<code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> 会同步进行验证：只有在 Milvus 确认该对象确实存在于<code translate="no">path</code> （位于配置的对象存储中<strong>）且</strong>其大小未超出限制后，调用才会返回（Milvus 会在注册时读取该对象；通过<code translate="no">common.fileResource.maxFileSize</code> 设置的默认上限为 64 MiB）。 如果对象不存在，调用将抛出<code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> 异常；如果对象过大，调用将因<code translate="no">size ... exceeds common.fileResource.maxFileSize</code> 错误而失败——请缩小文件大小或提高限制后再重试。</p>
<p>对于未更改的注册，该调用具有幂等性：使用相同的<code translate="no">name</code> 和<code translate="no">path</code> 调用两次<code translate="no">add_file_resource</code> 不会创建重复项，且不会重新检查未更改的注册。使用不同的<code translate="no">path</code> 注册相同的<code translate="no">name</code> 将导致<code translate="no">file resource &lt;name&gt; already exists</code> 错误——若需将该名称指向另一个文件，请先删除该资源。</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">步骤 3. 从分析器引用文件资源<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>凡是分析器参数接受文件引用（<code translate="no">extra_dict_file</code> 、<code translate="no">stop_words_file</code> 、<code translate="no">word_list_file</code> 、<code translate="no">synonyms_file</code> ）的地方，请使用规范的远程形式：</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>这四个分析器参数的结构完全相同，仅周围的分析器键不同。有关各分析器的具体示例，请参阅 Jieba 分词器、停用词过滤器、复合词拆分过滤器和同义词过滤器。</p>
<p>参数名称应为<code translate="no">resource_name</code> 和<code translate="no">file_name</code> —— 而非<code translate="no">name</code> 和<code translate="no">file</code> 。若使用<code translate="no">name</code> /<code translate="no">file</code> （或使用<code translate="no">&quot;type&quot;: &quot;resource&quot;</code> 代替<code translate="no">&quot;type&quot;: &quot;remote&quot;</code> ），则在创建分析器时会引发<code translate="no">MilvusException</code> 异常，并显示类似<code translate="no">resource name of remote file ... must be set</code> 的错误信息。</p>
<h2 id="List-file-resources" class="common-anchor-header">列出文件资源<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> 返回一个<code translate="no">FileResourceInfo</code> 对象列表，每个对象都具有<code translate="no">.name</code> 和<code translate="no">.path</code> 属性。空集群返回<code translate="no">[]</code> 。不存在针对单个资源的<code translate="no">get</code> ；<code translate="no">list_file_resources</code> 是唯一的读取API。</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">删除文件资源<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> 是幂等的：对不存在的名称调用该操作会返回<code translate="no">None</code> ，且不会引发异常。</p>
<p>在删除文件资源之前，请先删除或修改所有分析器配置中引用该资源的 Collections。在确保没有任何 Collection 依赖该文件资源之前保留它，可以避免资源删除后分析器查找失败的风险。</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">使用本地文件资源<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>本地</strong>文件资源直接指向每个 Milvus 组件本地文件系统上的路径。此处不涉及<code translate="no">add_file_resource</code> 调用——Milvus 不跟踪本地资源。您需自行将文件放置在每个相关 Pod 或容器的相同路径下，然后通过路径引用它：</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>本地字典路径会根据分析器字典目录（<code translate="no">function.analyzer.local_resource_path</code> ，默认<code translate="no">&lt;localStorage.path&gt;/analyzer</code> ，即<code translate="no">/var/lib/milvus/data/analyzer</code> ）进行解析。<strong>相对</strong>路径<code translate="no">path</code> 会与该目录拼接，解析后的绝对路径将与Schema一同持久化，因此后续对基目录的更改不会影响已存在的Schema。<strong>绝对</strong>路径必须位于该目录之下；位于该目录之外的路径将被拒绝，包含符号链接（<code translate="no">file path is outside the configured directory or contains a symbolic link</code> ）的路径同样会被拒绝。文件本身必须是普通文件，当新建或修改后的分析器加载该文件时，其大小受<code translate="no">function.analyzer.max_dict_size</code> （默认 64 MiB）的限制。</p>
<p>请注意目录的区别：本地分析器词典位于<code translate="no">&lt;localStorage.path&gt;/analyzer</code> 之下，而<a href="#allowed-directories-and-size-limits">“允许的目录和大小限制</a>”中描述的<code translate="no">&lt;localStorage.path&gt;/file_resource</code> 目录适用于通过<code translate="no">add_file_resource</code> 在本地磁盘部署中管理的资源。</p>
<p>本地文件资源仅在您能够控制 DataNodes、QueryNodes 和 StreamingNodes 文件系统的部署环境中有效——通常是部署在裸机上的自托管 Milvus，或可在其中添加卷挂载的 Kubernetes 集群。 该文件在每个组件上必须位于完全相同的绝对路径下；否则，某些节点在加载分析器时会失败。</p>
<p>该文件在分析器首次创建时会被打开。如果此时该路径不存在，分析器创建将因<code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> 而失败。</p>
<h2 id="Considerations" class="common-anchor-header">注意事项<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>集群范围内的可用性并非即时生效。</strong>在 `<code translate="no">add_file_resource</code> ` 返回后，Milvus 会将该文件同步到每个需要它的组件。在此短暂的时间窗口内，引用该资源的 Collection 可能无法在尚未同步的节点上创建。通常的解决方法是在几秒钟后重试创建调用。</p></li>
<li><p><strong>仅在没有任何 Collection 依赖该资源时才进行删除。</strong>在调用<code translate="no">remove_file_resource</code> 之前，请先删除或修改任何分析器配置中引用该资源的 Collection，以避免分析器查找时因无法找到文件而失败。</p></li>
<li><p><strong>仅限元数据。</strong> <code translate="no">list_file_resources()</code> 返回<code translate="no">name</code> 和<code translate="no">path</code> —— 不包含大小、校验和、上传时间或其他元数据。如有需要，请使用您自己的命名约定来跟踪词典版本。</p></li>
</ul>
