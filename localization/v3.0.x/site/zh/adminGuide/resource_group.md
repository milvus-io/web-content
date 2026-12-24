---
id: resource_group.md
related_key: Manage Resource Groups
summary: 了解如何管理资源组。
title: 管理资源组
---
<h1 id="Manage-Resource-Groups" class="common-anchor-header">管理资源组<button data-href="#Manage-Resource-Groups" class="anchor-icon" translate="no">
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
    </button></h1><p>在 Milvus 中，您可以使用资源组将某些查询节点与其他节点进行物理隔离。本指南将向您详细介绍如何创建和管理自定义资源组，以及如何在资源组之间迁移节点。</p>
<h2 id="What-is-a-resource-group" class="common-anchor-header">什么是资源组<button data-href="#What-is-a-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>一个资源组可以包含 Milvus 集群中的部分或全部查询节点。 您可以根据自身需求，灵活决定如何在资源组之间分配查询节点。例如，在多集合场景中，您可以为每个资源组分配适当数量的查询节点，并将Collection加载到不同的资源组中，从而使每个Collection内的操作在物理上与其他Collection中的操作相互独立。</p>
<p>请注意，Milvus 实例在启动时会维护一个默认资源组来容纳所有查询节点，并将其命名为<strong>__default_resource_group</strong>。</p>
<p>从 2.4.1 版本开始，Milvus 提供了声明式资源组 API，而旧版资源组 API 已被废弃。新的声明式 API 使用户能够实现幂等性，从而更轻松地在云原生环境中进行二次开发。</p>
<h2 id="Concepts-of-resource-group" class="common-anchor-header">资源组的概念<button data-href="#Concepts-of-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>资源组通过资源组配置进行描述：</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;requests&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;limits&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_from&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg1&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_to&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg2&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<ul>
<li><strong>requests</strong>属性指定了资源组必须满足的条件。</li>
<li><strong>limits</strong>属性指定了资源组的最大限制。</li>
<li><strong>transfer_from</strong>和<strong>transfer_to</strong>属性分别描述了该资源组应优先从哪些资源组获取资源，以及应将资源转移到哪些资源组。</li>
</ul>
<p>一旦资源组的配置发生变化，Milvus 将根据新配置尽可能调整当前查询节点的资源，以确保所有资源组最终满足以下条件：</p>
<p><code translate="no">.requests.nodeNum &lt; nodeNumOfResourceGroup &lt; .limits.nodeNum.</code></p>
<p>以下情况除外：</p>
<ul>
<li>当 Milvus 集群中的查询节点数量不足时，即<code translate="no">NumOfQueryNode &lt; sum(.requests.nodeNum)</code> ，总会存在某些资源组无法获得足够的查询节点。</li>
<li>当 Milvus 集群中的查询节点数量过多时，即<code translate="no">NumOfQueryNode &gt; sum(.limits.nodeNum)</code> ，冗余的查询节点将始终首先被分配到<strong>__default_resource_group</strong>中。</li>
</ul>
<p>当然，如果集群中的 QueryNodes 数量发生变化，Milvus 会持续尝试调整以满足最终条件。因此，您可以先应用资源组配置更改，然后执行 QueryNode 扩展。</p>
<h2 id="Use-environment-variable-based-static-resource-groups" class="common-anchor-header">使用基于环境变量的静态资源组<button data-href="#Use-environment-variable-based-static-resource-groups" class="anchor-icon" translate="no">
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
<p>通过 Helm<a href="/docs/zh/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">部署组</a>设置<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> 需要使用 Milvus Helm Chart<code translate="no">5.0.36</code> 或更高版本。较早版本的 Chart 会默认忽略<code translate="no">groups</code> 字段。在其他 Kubernetes 环境中，请直接在 Pod 规范中设置该环境变量。</p>
</div>
<p>在 Kubernetes 部署中，保持 QueryNode 和 StreamingNode 放置稳定的推荐方法是通过环境变量分配一个静态资源组标签。在 Pod 上设置<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> ，Milvus 便会将节点会话注册到<code translate="no">RESOURCE_GROUP</code> 服务器标签下。</p>
<p>对于 QueryNodes，Milvus 将此服务器标签用作节点的资源组。如果带标签的 QueryNode 加入集群时指定的资源组不存在，Milvus 会自动创建该资源组，并将<code translate="no">requests.nodeNum</code> 设置为<code translate="no">0</code> ，同时赋予较高的<code translate="no">limits.nodeNum</code> 值。您仍可后续使用声明式资源组 API 调整资源组配置。</p>
<p>对于 StreamingNode，相同的标签用于标识其所属的资源组。该标签用于流式处理相关的资源组隔离机制，包括<code translate="no">streaming.primaryResourceGroup</code> 和<code translate="no">streaming.strictResourceGroupIsolation.enabled</code> 。</p>
<p>对于云原生和多可用区（multi-AZ）部署，这种模型更为推荐，因为资源组的成员资格遵循 Pod 身份和调度规则。例如，如果某个特定于可用区的 Deployment 中的所有 Pod 都携带相同的资源组环境变量，则替换 Pod 会自动重新加入相同的 Milvus 资源组，而无需手动执行节点迁移操作。</p>
<p>以下 Helm 值将 QueryNode 和 StreamingNode 划分为两个静态资源组。Kubernetes 标签和<code translate="no">nodeSelector</code> 值控制部署位置，而<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> 则控制 Milvus 资源组的成员关系。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">queryNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-a-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-b-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-b</span>

<span class="hljs-attr">streamingNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-a-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-b-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-b</span>
<button class="copy-code-btn"></button></code></pre>
<p>Pod 运行后，请通过 etcd 中的动态配置来配置负载计划。请勿将 `<code translate="no">user.yaml</code> ` 用于蓝绿切换或运行时负载计划切换，因为 `<code translate="no">user.yaml</code> ` 由 Helm 生成，且仅在 Milvus 重启后才生效。以下命令假设 Milvus 的根路径为 `<code translate="no">by-dev</code>`，这是 Helm 安装的默认路径。 如果您的发布版本使用的是其他根路径，请将<code translate="no">by-dev</code> 替换为您配置的根路径。</p>
<pre><code translate="no" class="language-bash">ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 2
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-a,rg-b
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadForceOverrideUserReplicaMode <span class="hljs-literal">true</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.primaryResourceGroup rg-a
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.strictResourceGroupIsolation.enabled <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>在此示例中，Milvus 加载了两个查询副本，并将其部署在<code translate="no">rg-a</code> 和<code translate="no">rg-b</code> 上。StreamingNode 的分配也通过资源组进行隔离。如果<code translate="no">streaming.strictResourceGroupIsolation.enabled</code> 设置为<code translate="no">true</code> ，则其资源组中没有匹配的 StreamingNode 资源组的副本将无法获得 StreamingNode 分配，直到有匹配的 StreamingNodes 可用为止。</p>
<p>有关更多 Helm 示例（包括多个 Deployment 以及蓝绿资源组切换），请参阅《<a href="/docs/zh/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">配置多个 Deployment 和严格的资源组隔离</a>》。</p>
<h2 id="Use-declarative-api-to-manage-resource-group" class="common-anchor-header">使用声明式 API 管理资源组<button data-href="#Use-declarative-api-to-manage-resource-group" class="anchor-icon" translate="no">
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
<p>本页面上的所有代码示例均基于 PyMilvus 3.0.5。运行前请先升级您的 PyMilvus 安装版本。</p>
</div>
<ol>
<li><p>创建资源组。</p>
<p>要创建资源组，请在连接到 Milvus 实例后运行以下命令。以下代码片段假设<code translate="no">default</code> 是您的 Milvus 连接别名。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> pymilvus

<span class="hljs-comment"># A resource group name should be a string of 1 to 255 characters, starting with a letter or an underscore (_) and containing only numbers, letters, and underscores (_).</span>
name = <span class="hljs-string">&quot;rg&quot;</span>
node_num = <span class="hljs-number">0</span>

<span class="hljs-comment"># create a resource group that exactly hold no query node.</span>
<span class="hljs-keyword">try</span>:
    milvus_client.create_resource_group(name, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
    ))
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in creating resource group <span class="hljs-subst">{name}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Failed to create the resource group.&quot;</span>)
<button class="copy-code-btn"></button></code></pre></li>
<li><p>列出资源组。</p>
<p>创建资源组后，您可以在资源组列表中看到它。</p>
<p>要查看 Milvus 实例中的资源组列表，请执行以下操作：</p>
<pre><code translate="no" class="language-python">rgs = milvus_client.list_resource_groups()
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group list: <span class="hljs-subst">{rgs}</span>&quot;</span>)

<span class="hljs-comment"># Resource group list: [&#x27;__default_resource_group&#x27;, &#x27;rg&#x27;]</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>描述资源组。</p>
<p>您可以按照以下方式让 Milvus 描述目标资源组：</p>
<pre><code translate="no" class="language-python">info = milvus_client.describe_resource_group(name)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group description: <span class="hljs-subst">{info}</span>&quot;</span>)

<span class="hljs-comment"># Resource group description: </span>
<span class="hljs-comment"># ResourceGroupInfo:</span>
<span class="hljs-comment">#   &lt;name:rg1&gt;,     // resource group name</span>
<span class="hljs-comment">#   &lt;capacity:0&gt;,   // resource group capacity</span>
<span class="hljs-comment">#   &lt;num_available_node:1&gt;,  // resource group node num</span>
<span class="hljs-comment">#   &lt;num_loaded_replica:{}&gt;, // collection loaded replica num in resource group</span>
<span class="hljs-comment">#   &lt;num_outgoing_node:{}&gt;, // node num which still in use by replica in other resource group</span>
<span class="hljs-comment">#   &lt;num_incoming_node:{}&gt;, // node num which is in use by replica but belong to other resource group </span>
<span class="hljs-comment">#   &lt;config:{}&gt;,            // resource group config</span>
<span class="hljs-comment">#   &lt;nodes:[]&gt;              // node detail info</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>在资源组之间迁移节点。</p>
<p>您可能会注意到，该资源组目前尚无任何查询节点。请按以下步骤将部分节点从默认资源组迁移到您创建的资源组中：
假设集群的<strong>__default_resource_group</strong>中目前有 1 个 QueryNode，我们希望将其中一个节点转移到新创建的<strong>资源组中</strong>。<code translate="no">update_resource_groups</code> 确保了多个配置更改的原子性，因此 Milvus 不会看到任何中间状态。</p>
<pre><code translate="no" class="language-python">source = <span class="hljs-string">&#x27;__default_resource_group&#x27;</span>
target = <span class="hljs-string">&#x27;rg&#x27;</span>
expected_num_nodes_in_default = <span class="hljs-number">0</span>
expected_num_nodes_in_rg = <span class="hljs-number">1</span>

<span class="hljs-keyword">try</span>:
    milvus_client.update_resource_groups({
        source: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_default},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_default},
        ),
        target: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_rg},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_rg},
        )
    })
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in move 1 node(s) from <span class="hljs-subst">{source}</span> to <span class="hljs-subst">{target}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went wrong while moving nodes.&quot;</span>)

<span class="hljs-comment"># After a while, succeeded in moving 1 node(s) from __default_resource_group to rg.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>将Collection和分区加载到资源组中。</p>
<p>一旦资源组中存在查询节点，即可将Collection加载到该资源组中。以下代码片段假设名为<code translate="no">demo</code> 的Collection已存在。</p>
<pre><code translate="no" class="language-python">collection_name = <span class="hljs-string">&quot;demo&quot;</span>

<span class="hljs-comment"># Milvus loads the collection to the default resource group.</span>
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>)

<span class="hljs-comment"># Or, you can ask Milvus load the collection to the desired resource group.</span>
<span class="hljs-comment"># make sure that query nodes num should be greater or equal to replica_number</span>
resource_groups = [<span class="hljs-string">&#x27;rg&#x27;</span>]
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>此外，您也可以仅将一个分区加载到某个资源组中，并将其副本分布在多个资源组中。以下示例假设已存在一个名为<code translate="no">Books</code> 的 Collection，且该 Collection 包含一个名为<code translate="no">Novels</code> 的分区。</p>
<pre><code translate="no" class="language-python">collection = <span class="hljs-string">&quot;Books&quot;</span>
partition = <span class="hljs-string">&quot;Novels&quot;</span>

<span class="hljs-comment"># Use the load method of a collection to load one of its partition</span>
milvus_client.load_partitions(collection, [partition], replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>请注意，<code translate="no">_resource_groups</code> 是可选参数，若未指定，Milvus 会将副本加载到默认资源组中的查询节点上。</p>
<p>若要让 Milvus 将 Collections 的每个副本加载到不同的资源组中，请确保资源组的数量等于副本的数量。</p></li>
<li><p>在资源组之间转移副本。</p>
<p>Milvus 利用<a href="/docs/zh/replica.md">副本</a>在分布于多个查询节点<a href="/docs/zh/glossary.md#Segment">的分段之间</a>实现负载均衡。您可以按照以下步骤将 Collection 的某些副本从一个资源组移动到另一个资源组：</p>
<pre><code translate="no" class="language-python">source = <span class="hljs-string">&#x27;__default_resource_group&#x27;</span>
target = <span class="hljs-string">&#x27;rg&#x27;</span>
collection_name = <span class="hljs-string">&#x27;c&#x27;</span>
num_replicas = <span class="hljs-number">1</span>

<span class="hljs-keyword">try</span>:
    milvus_client.transfer_replica(source, target, collection_name, num_replicas)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in moving <span class="hljs-subst">{num_replicas}</span> replica(s) of <span class="hljs-subst">{collection_name}</span> from <span class="hljs-subst">{source}</span> to <span class="hljs-subst">{target}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went wrong while moving replicas.&quot;</span>)

<span class="hljs-comment"># Succeeded in moving 1 replica(s) of c from __default_resource_group to rg.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>删除资源组。</p>
<p>您可以随时删除不包含任何查询节点的资源组（<code translate="no">limits.node_num = 0</code> ）。在本指南中，资源组<code translate="no">rg</code> 目前包含一个查询节点。您需要先将该资源组的配置<code translate="no">limits.node_num</code> 修改为零。</p>
<pre><code translate="no" class="language-python">resource_group = <span class="hljs-string">&quot;rg
try:
    milvus_client.update_resource_groups({
        resource_group: ResourceGroupConfig(
            requests={&quot;</span>node_num<span class="hljs-string">&quot;: 0},
            limits={&quot;</span>node_num<span class="hljs-string">&quot;: 0},
        ),
    })
    milvus_client.drop_resource_group(resource_group)
    print(f&quot;</span>Succeeded <span class="hljs-keyword">in</span> dropping {resource_group}.<span class="hljs-string">&quot;)
except Exception:
    print(f&quot;</span>Something went wrong <span class="hljs-keyword">while</span> dropping {resource_group}.<span class="hljs-string">&quot;)
</span><button class="copy-code-btn"></button></code></pre></li>
</ol>
<p>更多详细信息，请参阅<a href="https://github.com/milvus-io/pymilvus/blob/v2.4.3/examples/resource_group_declarative_api.py">pymilvus 中的相关示例</a></p>
<h2 id="A-good-practice-to-manage-cluster-scaling" class="common-anchor-header">管理集群扩展的最佳实践<button data-href="#A-good-practice-to-manage-cluster-scaling" class="anchor-icon" translate="no">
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
    </button></h2><p>目前，Milvus 无法在云原生环境中独立进行扩展和缩减。但是，通过结合使用<strong>声明式资源组 API</strong>和容器编排，Milvus 可以轻松实现对查询节点的资源隔离和管理。
以下是在云环境中管理查询节点的最佳实践：</p>
<div class="alert note">
<p>如果已加载的 Collection 需要不同的副本数量或不同的主机资源组，请调用 `<code translate="no">alter_collection_properties()</code> ` 并传入 `<code translate="no">collection.replica.number</code> ` 和 `<code translate="no">collection.resource_groups</code> ` —— Milvus 将在不影响 Collection 持续处理查询的情况下，就地调整副本规模并重新分配副本。若再次调用 `<code translate="no">load_collection()</code> ` 应用新设置，将重新运行整个加载过程，导致 Collection 恢复到<strong>“加载中”</strong>状态，并中断正在进行的查询。 有关详细信息，请参阅<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Collections/alter_collection_properties.md">alter_collection_properties()</a>。</p>
</div>
<ol>
<li><p>默认情况下，Milvus 会创建一个<strong>__default_resource_group</strong>。该资源组无法被删除，同时作为所有 Collections 的默认加载资源组，冗余的 QueryNode 总是被分配到该资源组中。 因此，我们可以创建一个待处理资源组来存放闲置的 QueryNode 资源，从而防止这些资源被<strong>__default_resource_group</strong> 占用。</p>
<p>此外，如果严格执行约束条件 `<code translate="no">sum(.requests.nodeNum) &lt;= queryNodeNum</code>`，我们可以精确控制集群中 QueryNode 的分配。假设当前集群中仅有一个 QueryNode，并初始化该集群。
以下是一个示例配置：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.client.types <span class="hljs-keyword">import</span> ResourceGroupConfig

_PENDING_NODES_RESOURCE_GROUP=<span class="hljs-string">&quot;__pending_nodes&quot;</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">init_cluster</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Init cluster with <span class="hljs-subst">{node_num}</span> nodes, all nodes will be put in default resource group&quot;</span>)
    <span class="hljs-comment"># create a pending resource group, which can used to hold the pending nodes that do not hold any data.</span>
    milvus_client.create_resource_group(name=_PENDING_NODES_RESOURCE_GROUP, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>}, <span class="hljs-comment"># this resource group can hold 0 nodes, no data will be load on it.</span>
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">10000</span>}, <span class="hljs-comment"># this resource group can hold at most 10000 nodes </span>
    ))

    <span class="hljs-comment"># update default resource group, which can used to hold the nodes that all initial node in it.</span>
    milvus_client.update_resource_groups({
        <span class="hljs-string">&quot;__default_resource_group&quot;</span>: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
            transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], <span class="hljs-comment"># recover missing node from pending resource group at high priority.</span>
            transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], <span class="hljs-comment"># recover redundant node to pending resource group at low priority.</span>
        )})
    milvus_client.create_resource_group(name=<span class="hljs-string">&quot;rg1&quot;</span>, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], 
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ))
    milvus_client.create_resource_group(name=<span class="hljs-string">&quot;rg2&quot;</span>, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], 
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ))

init_cluster(<span class="hljs-number">1</span>)
<button class="copy-code-btn"></button></code></pre>
<p>利用上面的示例代码，我们创建了一个名为<strong>__pending_nodes 的</strong>资源组来存放额外的 QueryNode。我们还创建了两个用户专属的资源组，分别命名为<strong>rg1</strong>和<strong>rg2</strong>。此外，我们确保其他资源组优先从<strong>__pending_nodes</strong> 中恢复缺失或冗余的 QueryNode。</p></li>
<li><p>集群横向扩展</p>
<p>假设我们有以下扩展函数：</p>
<pre><code translate="no" class="language-python">
<span class="hljs-keyword">def</span> <span class="hljs-title function_">scale_to</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-comment"># scale the querynode number in Milvus into node_num.</span>
    <span class="hljs-keyword">pass</span>
<button class="copy-code-btn"></button></code></pre>
<p>我们可以使用 API 将特定资源组扩展到指定数量的 QueryNodes，而不会影响其他任何资源组。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># scale rg1 into 3 nodes, rg2 into 1 nodes</span>
milvus_client.update_resource_groups({
    <span class="hljs-string">&quot;rg1&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">3</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">3</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
    <span class="hljs-string">&quot;rg2&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">1</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">1</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
})
scale_to(<span class="hljs-number">5</span>)
<span class="hljs-comment"># rg1 has 3 nodes, rg2 has 1 node, __default_resource_group has 1 node.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>集群缩容</p>
<p>同样地，我们可以建立缩容规则，优先从<strong>__pending_nodes</strong>资源组中选择查询节点。可通过<code translate="no">describe_resource_group</code> API 获取此信息，从而实现指定资源组的缩容目标。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># scale rg1 from 3 nodes into 2 nodes</span>
milvus_client.update_resource_groups({
    <span class="hljs-string">&quot;rg1&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">2</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">2</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
})

<span class="hljs-comment"># rg1 has 2 nodes, rg2 has 1 node, __default_resource_group has 1 node, __pending_nodes has 1 node.</span>
scale_to(<span class="hljs-number">4</span>)
<span class="hljs-comment"># scale the node in __pending_nodes</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol>
<h2 id="How-resource-groups-interacts-with-multiple-replicas" class="common-anchor-header">资源组与多个副本的交互方式<button data-href="#How-resource-groups-interacts-with-multiple-replicas" class="anchor-icon" translate="no">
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
<li>单个 Collection 的副本与资源组之间存在 N 对 N 的关系。</li>
<li>当单个 Collection 的多个副本被加载到同一个资源组中时，该资源组的查询节点会在各副本之间均匀分布，确保每个副本拥有的查询节点数量差异不超过 1。</li>
</ul>
<h1 id="Whats-next" class="common-anchor-header">下一步<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h1><p>要部署多租户 Milvus 实例，请阅读以下内容：</p>
<ul>
<li><a href="/docs/zh/rbac.md">启用 RBAC</a></li>
<li><a href="/docs/zh/users_and_roles.md">用户和角色</a></li>
</ul>
