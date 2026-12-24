---
id: resource_group.md
related_key: Manage Resource Groups
summary: 瞭解如何管理資源群組。
title: 管理資源群組
---
<h1 id="Manage-Resource-Groups" class="common-anchor-header">管理資源群組<button data-href="#Manage-Resource-Groups" class="anchor-icon" translate="no">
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
    </button></h1><p>在 Milvus 中，您可以透過資源群組將某些查詢節點與其他節點進行物理隔離。本指南將引導您了解如何建立和管理自訂資源群組，以及如何在不同資源群組之間移轉節點。</p>
<h2 id="What-is-a-resource-group" class="common-anchor-header">何謂資源群組<button data-href="#What-is-a-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>一個資源群組可以包含 Milvus 叢集中的部分或所有查詢節點。 您可以根據自身需求，決定如何將查詢節點分配至各資源群組。例如，在多集合的場景中，您可以將適當數量的查詢節點分配給每個資源群組，並將集合載入至不同的資源群組，使每個集合內的操作在物理上獨立於其他集合的操作。</p>
<p>請注意，Milvus 實例在啟動時會維護一個預設資源群組來容納所有查詢節點，並將其命名為<strong>__default_resource_group</strong>。</p>
<p>自 2.4.1 版本起，Milvus 提供宣告式資源群組 API，而舊版資源群組 API 已宣告為過時。新的宣告式 API 讓使用者能夠實現冪等性，並更輕鬆地在雲原生環境中進行次級開發。</p>
<h2 id="Concepts-of-resource-group" class="common-anchor-header">資源群組的概念<button data-href="#Concepts-of-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>資源群組由資源群組配置來定義：</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;requests&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;limits&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_from&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg1&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_to&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg2&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<ul>
<li><strong>requests</strong>屬性指定資源群組必須滿足的條件。</li>
<li><strong>limits</strong>屬性指定資源群組的最大限制。</li>
<li><strong>transfer_from</strong>和<strong>transfer_to</strong>屬性分別描述該資源群組應優先從哪些資源群組獲取資源，以及應將資源轉移至哪些資源群組。</li>
</ul>
<p>一旦資源群組的配置發生變更，Milvus 將根據新配置盡可能調整當前的查詢節點資源，以確保所有資源群組最終皆符合以下條件：</p>
<p><code translate="no">.requests.nodeNum &lt; nodeNumOfResourceGroup &lt; .limits.nodeNum.</code></p>
<p>但以下情況除外：</p>
<ul>
<li>當 Milvus 叢集中的 QueryNodes 數量不足時，即<code translate="no">NumOfQueryNode &lt; sum(.requests.nodeNum)</code> ，總會存在某些資源群組的 QueryNodes 數量不足。</li>
<li>當 Milvus 叢集中的查詢節點數量過多時，即<code translate="no">NumOfQueryNode &gt; sum(.limits.nodeNum)</code> ，多餘的查詢節點將始終優先分配至<strong>__default_resource_group</strong>。</li>
</ul>
<p>當然，若叢集中的 QueryNodes 數量發生變化，Milvus 會持續嘗試進行調整以符合最終條件。因此，您可以先套用資源群組的配置變更，然後再執行 QueryNode 的擴展。</p>
<h2 id="Use-environment-variable-based-static-resource-groups" class="common-anchor-header">使用基於環境變數的靜態資源群組<button data-href="#Use-environment-variable-based-static-resource-groups" class="anchor-icon" translate="no">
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
<p>若要透過 Helm<a href="/docs/zh-hant/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">部署群組</a>設定 `<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> `，需使用 Milvus Helm Chart<code translate="no">5.0.36</code> 或更新版本。較早版本的 Chart 會靜默忽略 `<code translate="no">groups</code> ` 欄位。在其他 Kubernetes 環境中，請直接在 Pod 規格中設定環境變數。</p>
</div>
<p>在 Kubernetes 部署中，保持 QueryNode 和 StreamingNode 配置穩定性的建議方法，是透過環境變數指派靜態資源群組標籤。在 Pod 上設定<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> ，Milvus 便會將節點會話註冊至標有<code translate="no">RESOURCE_GROUP</code> 伺服器標籤的資源群組。</p>
<p>對於 QueryNodes，Milvus 會將此伺服器標籤用作節點的資源群組。若標記好的 QueryNode 加入叢集時，該命名資源群組尚不存在，Milvus 會自動建立該資源群組，並將<code translate="no">requests.nodeNum</code> 設定為<code translate="no">0</code> ，同時賦予較高的<code translate="no">limits.nodeNum</code> 值。您仍可日後使用宣告式資源群組 API 來調整資源群組設定。</p>
<p>對於 StreamingNodes，相同的標籤用以識別該 StreamingNode 的資源群組。此機制用於與串流相關的資源群組隔離，包括<code translate="no">streaming.primaryResourceGroup</code> 和<code translate="no">streaming.strictResourceGroupIsolation.enabled</code> 。</p>
<p>此模型特別適用於雲原生及多可用區 (multi-AZ) 部署，因為資源群組的成員資格會遵循 Pod 身分識別與排程規則。例如，若某個特定可用區的 Deployment 中所有 Pod 皆攜帶相同的資源群組環境變數，則替換的 Pod 將自動重新加入相同的 Milvus 資源群組，無需執行手動的節點轉移操作。</p>
<p>以下 Helm 值將 QueryNode 和 StreamingNode 劃分為兩個靜態資源群組。Kubernetes 標籤與<code translate="no">nodeSelector</code> 值用於控制配置位置，而<code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> 則用於控制 Milvus 資源群組的成員資格。</p>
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
<p>Pod 開始運行後，請透過 etcd 中的動態配置來設定負載計畫。請勿將 `<code translate="no">user.yaml</code> ` 用於藍綠切換或運行時負載計畫切換，因為 `<code translate="no">user.yaml</code> ` 由 Helm 渲染，且僅在 Milvus 重新啟動後才會生效。以下指令假設 Milvus 的根路徑為 `<code translate="no">by-dev</code>`，這是 Helm 安裝的預設值。 若您的發行版使用不同的根路徑，請將<code translate="no">by-dev</code> 替換為您所設定的根路徑。</p>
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
<p>在此範例中，Milvus 會載入兩個查詢複本，並將其配置於<code translate="no">rg-a</code> 和<code translate="no">rg-b</code> 。StreamingNode 的指派亦會透過資源群組進行隔離。若<code translate="no">streaming.strictResourceGroupIsolation.enabled</code> 設定為<code translate="no">true</code> ，則其資源群組中沒有相符 StreamingNode 資源群組的複本，將不會獲得 StreamingNode 指派，直到有相符的 StreamingNodes 可用為止。</p>
<p>如需更多 Helm 範例（包括多個 Deployment 以及藍綠資源群組切換），請參閱《<a href="/docs/zh-hant/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">配置多個 Deployment 及嚴格的資源群組隔離</a>》。</p>
<h2 id="Use-declarative-api-to-manage-resource-group" class="common-anchor-header">使用宣告式 API 管理資源群組<button data-href="#Use-declarative-api-to-manage-resource-group" class="anchor-icon" translate="no">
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
<p>本頁所有程式碼範例均基於 PyMilvus 3.0.5。執行前請先升級您的 PyMilvus 安裝版本。</p>
</div>
<ol>
<li><p>建立資源群組。</p>
<p>要建立資源群組，請在連線至 Milvus 實例後執行以下指令。以下程式碼片段假設<code translate="no">default</code> 是您的 Milvus 連線別名。</p>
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
<li><p>列出資源群組。</p>
<p>建立資源群組後，您即可在資源群組清單中看到該群組。</p>
<p>若要檢視 Milvus 實例中的資源群組清單，請依下列步驟操作：</p>
<pre><code translate="no" class="language-python">rgs = milvus_client.list_resource_groups()
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group list: <span class="hljs-subst">{rgs}</span>&quot;</span>)

<span class="hljs-comment"># Resource group list: [&#x27;__default_resource_group&#x27;, &#x27;rg&#x27;]</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>描述資源群組。</p>
<p>您可以透過以下方式讓 Milvus 描述特定資源群組：</p>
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
<li><p>在資源群組之間移動節點。</p>
<p>您可能會注意到，該資源群組目前尚未包含任何查詢節點。請依照以下步驟，將部分節點從預設資源群組移至您所建立的資源群組：
假設叢集的<strong>__default_resource_group</strong>中目前有 1 個 QueryNode，且我們希望將其中一個節點移至已建立的<strong>資源群組中</strong>。<code translate="no">update_resource_groups</code> 可確保多項配置變更的原子性，因此 Milvus 不會看到任何中間狀態。</p>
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
<li><p>將集合與分區載入至資源群組。</p>
<p>一旦資源群組中存在查詢節點，即可將集合載入至該資源群組。以下程式碼片段假設已存在一個名為<code translate="no">demo</code> 的集合。</p>
<pre><code translate="no" class="language-python">collection_name = <span class="hljs-string">&quot;demo&quot;</span>

<span class="hljs-comment"># Milvus loads the collection to the default resource group.</span>
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>)

<span class="hljs-comment"># Or, you can ask Milvus load the collection to the desired resource group.</span>
<span class="hljs-comment"># make sure that query nodes num should be greater or equal to replica_number</span>
resource_groups = [<span class="hljs-string">&#x27;rg&#x27;</span>]
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>此外，您也可以僅將一個分區載入至資源群組，並讓其副本分散於多個資源群組中。以下範例假設已存在名為<code translate="no">Books</code> 的集合，且該集合包含一個名為<code translate="no">Novels</code> 的分區。</p>
<pre><code translate="no" class="language-python">collection = <span class="hljs-string">&quot;Books&quot;</span>
partition = <span class="hljs-string">&quot;Novels&quot;</span>

<span class="hljs-comment"># Use the load method of a collection to load one of its partition</span>
milvus_client.load_partitions(collection, [partition], replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>請注意，<code translate="no">_resource_groups</code> 為可選參數；若未指定，Milvus 會將副本載入至預設資源群組中的查詢節點。</p>
<p>若要讓 Milvus 將集合的每個副本載入至不同的資源群組中，請確保資源群組的數量等於副本的數量。</p></li>
<li><p>在資源群組之間傳輸副本。</p>
<p>Milvus 透過<a href="/docs/zh-hant/replica.md">副本</a>在分佈於多個查詢節點<a href="/docs/zh-hant/glossary.md#Segment">的區段</a>之間實現負載平衡。您可以依照以下步驟，將集合的特定副本從一個資源群組移至另一個資源群組：</p>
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
<li><p>刪除資源群組。</p>
<p>您可以隨時刪除未包含任何查詢節點的資源群組（<code translate="no">limits.node_num = 0</code> ）。在本指南中，資源群組<code translate="no">rg</code> 目前包含一個查詢節點。您需要先將該資源群組的配置<code translate="no">limits.node_num</code> 修改為零。</p>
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
<p>如需更多詳細資訊，請參閱<a href="https://github.com/milvus-io/pymilvus/blob/v2.4.3/examples/resource_group_declarative_api.py">pymilvus 中的相關範例</a></p>
<h2 id="A-good-practice-to-manage-cluster-scaling" class="common-anchor-header">管理叢集擴展的良好實務<button data-href="#A-good-practice-to-manage-cluster-scaling" class="anchor-icon" translate="no">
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
    </button></h2><p>目前，Milvus 無法在雲原生環境中獨立進行擴展與縮減。然而，透過結合使用<strong>宣告式資源群組 API</strong>與容器調度，Milvus 能夠輕鬆實現對 QueryNodes 的資源隔離與管理。
以下是在雲端環境中管理 QueryNodes 的最佳實務：</p>
<div class="alert note">
<p>若已載入的集合需要不同的複本數或不同的主機資源群組，請呼叫 `<code translate="no">alter_collection_properties()</code> ` 並傳入 `<code translate="no">collection.replica.number</code> ` 和 `<code translate="no">collection.resource_groups</code> ` — Milvus 將在原地調整複本規模並重新分配，同時該集合仍會持續處理查詢。若再次呼叫 `<code translate="no">load_collection()</code> ` 來套用新設定，系統將重新執行整個載入流程，使該集合恢復至「<strong>載入中 (Loading)</strong>」狀態，並中斷正在進行的查詢。 詳情請參閱<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Collections/alter_collection_properties.md">alter_collection_properties()</a>。</p>
</div>
<ol>
<li><p>預設情況下，Milvus 會建立一個<strong>__default_resource_group</strong>。此資源群組無法刪除，同時也作為所有集合的預設載入資源群組，且冗餘的 QueryNode 總是會被指派至此群組。 因此，我們可以建立一個「待處理」資源群組來存放閒置的 QueryNode 資源，防止 QueryNode 資源被<strong>__default_resource_group</strong> 佔用。</p>
<p>此外，若嚴格執行<code translate="no">sum(.requests.nodeNum) &lt;= queryNodeNum</code> 的限制條件，即可精確控制叢集內 QueryNode 的分配。假設叢集中目前僅有一個 QueryNode，並初始化該叢集。
以下為設定範例：</p>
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
<p>利用上述範例程式碼，我們建立一個名為<strong>__pending_nodes 的</strong>資源群組，用以存放額外的 QueryNode。我們也建立兩個使用者專屬的資源群組，分別名為<strong>rg1</strong>和<strong>rg2</strong>。此外，我們確保其他資源群組會優先從<strong>__pending_nodes</strong> 中恢復缺失或冗餘的 QueryNode。</p></li>
<li><p>叢集水平擴展</p>
<p>假設我們有以下擴展函式：</p>
<pre><code translate="no" class="language-python">
<span class="hljs-keyword">def</span> <span class="hljs-title function_">scale_to</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-comment"># scale the querynode number in Milvus into node_num.</span>
    <span class="hljs-keyword">pass</span>
<button class="copy-code-btn"></button></code></pre>
<p>我們可以透過 API 將特定資源群組擴展至指定數量的 QueryNodes，且不會影響其他任何資源群組。</p>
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
<li><p>叢集縮減</p>
<p>同樣地，我們可以建立縮減規則，優先從<strong>__pending_nodes</strong>資源群組中選取查詢節點。此資訊可透過<code translate="no">describe_resource_group</code> API 取得，藉此達成縮減指定資源群組的目標。</p>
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
<h2 id="How-resource-groups-interacts-with-multiple-replicas" class="common-anchor-header">資源群組與多個複本的互動方式<button data-href="#How-resource-groups-interacts-with-multiple-replicas" class="anchor-icon" translate="no">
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
<li>單一集合的副本與資源群組之間具有 N 對 N 的關係。</li>
<li>當單一集合的多個副本被載入到同一個資源群組時，該資源群組的 QueryNodes 會均勻分佈於各副本之間，確保每個副本擁有的 QueryNodes 數量差異不超過 1。</li>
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
    </button></h1><p>若要部署多租戶 Milvus 實例，請參閱以下內容：</p>
<ul>
<li><a href="/docs/zh-hant/rbac.md">啟用 RBAC</a></li>
<li><a href="/docs/zh-hant/users_and_roles.md">使用者與角色</a></li>
</ul>
