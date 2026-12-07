---
id: coordinator_ha.md
summary: 了解 Milvus 协调员采用“主动待命”模式工作的动机和流程。
title: 协调器 HA
---
<h1 id="Coordinator-HA" class="common-anchor-header">协调器 HA<button data-href="#Coordinator-HA" class="anchor-icon" translate="no">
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
    </button></h1><p>如<a href="/docs/zh/architecture_overview.md">Milvus 架构</a>所示，Milvus 由众多组件构成，并采用分布式方式运行。在所有组件中，Milvus 通过节点的<a href="/docs/zh/scaleout.md">纵向扩展和横向扩展来</a>确保工作节点的高可用性，这使得协调器成为整个链条中唯一的薄弱环节。</p>
<h2 id="Overview" class="common-anchor-header">概述<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>在 2.2.3 版本中，Milvus 为协调器实现了高可用性，使其以主备模式运行，从而缓解了可能导致服务不可用的单点故障（SPoF）。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/coordinator_ha.png" alt="Coordinator HA" class="doc-image" id="coordinator-ha" /> 
   <span>协调器高可用性</span>
  
 </span></p>
<p>上图展示了协调器在主-备模式下的工作原理。当一对协调器启动时，它们会使用各自的服务器 ID 向 etcd 注册，并竞争主角色。 成功从 etcd 租用活动角色的协调器将开始提供服务，而该对中的其他一台协调器将保持待机状态，监视活动角色，并在活动协调器发生故障时随时准备接管服务。</p>
<h2 id="Enable-coordinator-HA" class="common-anchor-header">启用协调器高可用性<button data-href="#Enable-coordinator-HA" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="With-Helm" class="common-anchor-header">使用 Helm<button data-href="#With-Helm" class="anchor-icon" translate="no">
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
    </button></h3><p>若要启动多个协调器并使其以主-备模式运行，您需要对<code translate="no">values.yaml</code> 文件进行以下修改。</p>
<ul>
<li>将<code translate="no">xxxCoordinator.replicas</code> 设置为<code translate="no">2</code> 。</li>
<li>将<code translate="no">xxxCoordinator.activeStandby.enabled</code> 设置为<code translate="no">true</code> 。</li>
</ul>
<p>以下代码片段以 RootCoord 为例。您也可以对其他类型的协调器进行同样的操作。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">rootCoordinator:</span>
  <span class="hljs-attr">enabled:</span> <span class="hljs-literal">true</span>
  <span class="hljs-comment"># You can set the number of replicas greater than 1 only if you also need to set activeStandby.enabled to true.</span>
  <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>  <span class="hljs-comment"># Otherwise, remove this configuration item.</span>
  <span class="hljs-attr">resources:</span> {}
  <span class="hljs-attr">nodeSelector:</span> {}
  <span class="hljs-attr">affinity:</span> {}
  <span class="hljs-attr">tolerations:</span> []
  <span class="hljs-attr">extraEnv:</span> []
  <span class="hljs-attr">heaptrack:</span>
    <span class="hljs-attr">enabled:</span> <span class="hljs-literal">false</span>
  <span class="hljs-attr">profiling:</span>
    <span class="hljs-attr">enabled:</span> <span class="hljs-literal">false</span>  <span class="hljs-comment"># Enable live profiling</span>
  <span class="hljs-attr">activeStandby:</span>
    <span class="hljs-attr">enabled:</span> <span class="hljs-literal">true</span>  <span class="hljs-comment"># Set this to true to have RootCoordinators work in active-standby mode.</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="With-Docker" class="common-anchor-header">使用 Docker<button data-href="#With-Docker" class="anchor-icon" translate="no">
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
    </button></h3><p>若要启动多个协调器并使其以主备模式运行，您可以在用于启动 Milvus 集群的 `<code translate="no">docker-compose</code> ` 文件中添加一些配置。</p>
<p>以下代码片段以 RootCoord 为例。您可对其他类型的协调器采用相同方法。</p>
<pre><code translate="no" class="language-yaml">  <span class="hljs-attr">rootcoord:</span>
    <span class="hljs-attr">container_name:</span> <span class="hljs-string">milvus-rootcoord</span>
    <span class="hljs-attr">image:</span> <span class="hljs-string">milvusdb/milvus:v2.2.3</span>
    <span class="hljs-attr">command:</span> [<span class="hljs-string">&quot;milvus&quot;</span>, <span class="hljs-string">&quot;run&quot;</span>, <span class="hljs-string">&quot;rootcoord&quot;</span>]
    <span class="hljs-attr">environment:</span>
      <span class="hljs-attr">ETCD_ENDPOINTS:</span> <span class="hljs-string">etcd:2379</span>
      <span class="hljs-attr">MINIO_ADDRESS:</span> <span class="hljs-string">minio:9000</span>
      <span class="hljs-attr">PULSAR_ADDRESS:</span> <span class="hljs-string">pulsar://pulsar:6650</span>
      <span class="hljs-attr">ROOT_COORD_ADDRESS:</span> <span class="hljs-string">rootcoord:53100</span>
      <span class="hljs-comment"># add ROOT_COORD_ENABLE_ACTIVE_STANDBY to enable active standby</span>
      <span class="hljs-attr">ROOT_COORD_ENABLE_ACTIVE_STANDBY:</span> <span class="hljs-literal">true</span>
    <span class="hljs-attr">depends_on:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">&quot;etcd&quot;</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">&quot;pulsar&quot;</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">&quot;minio&quot;</span>

<span class="hljs-comment">#   add the following to have RootCoords work in active-standby mode</span>
<span class="hljs-comment">#   rootcoord-1:</span>
<span class="hljs-comment">#    container_name: milvus-rootcoord-1</span>
<span class="hljs-comment">#    image: milvusdb/milvus:v2.2.3</span>
<span class="hljs-comment">#    command: [&quot;milvus&quot;, &quot;run&quot;, &quot;rootcoord&quot;]</span>
<span class="hljs-comment">#    environment:</span>
<span class="hljs-comment">#      ETCD_ENDPOINTS: etcd:2379</span>
<span class="hljs-comment">#      MINIO_ADDRESS: minio:9000</span>
<span class="hljs-comment">#      PULSAR_ADDRESS: pulsar://pulsar:6650</span>
<span class="hljs-comment">#      ROOT_COORD_ADDRESS: rootcoord-1:53100</span>
<span class="hljs-comment">#      # add ROOT_COORD_ENABLE_ACTIVE_STANDBY to enable active standby</span>
<span class="hljs-comment">#      ROOT_COORD_ENABLE_ACTIVE_STANDBY: true</span>
<span class="hljs-comment">#    depends_on:</span>
<span class="hljs-comment">#      - &quot;etcd&quot;</span>
<span class="hljs-comment">#      - &quot;pulsar&quot;</span>
<span class="hljs-comment">#      - &quot;minio&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="With-MacLinux-shell" class="common-anchor-header">使用 Mac/Linux 命令行<button data-href="#With-MacLinux-shell" class="anchor-icon" translate="no">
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
    </button></h3><p>要启动多个协调器并使其以主备模式运行，您可以</p>
<ol>
<li><p>将 Milvus 源代码下载到本地磁盘，并按以下步骤<a href="https://github.com/milvus-io/milvus/blob/master/DEVELOPMENT.md">从源代码启动 Milvus 集群</a>：</p>
<pre><code translate="no" class="language-shell">sudo ./scripts/start_cluster.sh
<button class="copy-code-btn"></button></code></pre>
<p>完成此步骤后，Milvus 每种类型的协调器仅运行一个。</p></li>
<li><p>编辑<code translate="no">milvus.yaml</code> 文件，修改每种类型的协调器端口号。以下以<strong>rootCoord</strong>为例。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">rootCoord:</span>
  <span class="hljs-attr">address:</span> <span class="hljs-string">localhost</span>
  <span class="hljs-attr">port:</span> <span class="hljs-number">53100</span> <span class="hljs-comment"># change to 53001</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>启动备用协调器。</p>
<pre><code translate="no" class="language-shell">sudo nohup ./bin/milvus run rootcoord &gt; /tmp/rootcoord2.log 2&gt;&amp;1 &amp;
<button class="copy-code-btn"></button></code></pre>
<p>完成此步骤后，运行以下命令以验证是否存在两个协调器进程。</p>
<pre><code translate="no" class="language-shell">ps aux|grep milvus
<button class="copy-code-btn"></button></code></pre>
<p>输出应类似于</p>
<pre><code translate="no" class="language-shell"><span class="hljs-meta prompt_">&gt; </span><span class="language-bash">ps aux|grep milvus</span>
root        12813   0.7 0.2 410709648   82432   ??  S   5:18PM  0:33.28 ./bin/milvus run rootcoord
root        12816   0.5 0.2 409487968   62352   ??  S   5:18PM  0:22.69 ./bin/milvus run proxy
root        17739   0.1 0.3 410289872   91792 s003  SN  6:01PM  0:00.30 ./bin/milvus run rootcoord
...
<button class="copy-code-btn"></button></code></pre>
<p>此外，备用协调器每十秒会输出如下日志条目：</p>
<pre><code translate="no" class="language-shell">[INFO] [sessionutil/session_util.go:649] [&quot;serverName: rootcoord is in STANDBY ...&quot;]
<button class="copy-code-btn"></button></code></pre></li>
<li><p>终止一对中的活动协调器，并观察备用协调器的行为。</p>
<p>您会发现，备用协调器需要 60 秒才能接管活动角色。</p>
<pre><code translate="no" class="language-shell">[2022/09/21 11:58:33.855 +08:00] [DEBUG] [sessionutil/session_util.go:677] [&quot;watch the ACTIVE key&quot;] [DELETE=&quot;key:\&quot;by-dev/meta/session/rootcoord\&quot; mod_revision:167 &quot;]
[2022/09/21 11:58:33.856 +08:00] [DEBUG] [sessionutil/session_util.go:677] [&quot;watch the ACTIVE key&quot;] [DELETE=&quot;key:\&quot;by-dev/meta/session/rootcoord-15\&quot; mod_revision:167 &quot;]
[2022/09/21 11:58:33.856 +08:00] [INFO] [sessionutil/session_util.go:683] [&quot;stop watching ACTIVE key&quot;]
[2022/09/21 11:58:33.856 +08:00] [INFO] [sessionutil/session_util.go:655] [&quot;start retrying to register as ACTIVE service...&quot;]
[2022/09/21 11:58:33.859 +08:00] [INFO] [sessionutil/session_util.go:641] [&quot;register ACTIVE service successfully&quot;] [ServerID=19]
[2022/09/21 11:58:33.859 +08:00] [INFO] [sessionutil/session_util.go:690] [&quot;quit STANDBY mode, this node will become ACTIVE&quot;]
[2022/09/21 11:58:33.859 +08:00] [INFO] [rootcoord/root_coord.go:638] [&quot;rootcoord switch from standby to active, activating&quot;]
[2022/09/21 11:58:33.859 +08:00] [INFO] [rootcoord/root_coord.go:306] [&quot;RootCoord Register Finished&quot;]
[2022/09/21 11:58:33.859 +08:00] [DEBUG] [rootcoord/service.go:148] [&quot;RootCoord start done ...&quot;]
[2022/09/21 11:58:33.859 +08:00] [DEBUG] [components/root_coord.go:58] [&quot;RootCoord successfully started&quot;]
<button class="copy-code-btn"></button></code></pre></li>
</ol>
<h2 id="Related-configuration-items" class="common-anchor-header">相关配置项<button data-href="#Related-configuration-items" class="anchor-icon" translate="no">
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
    </button></h2><p>协调器高可用性（Coordinator HA）默认处于禁用状态。您可以通过在 Milvus 配置文件中修改以下项来手动启用此功能。</p>
<ul>
<li><code translate="no">rootCoord.activeStandby.enabled</code></li>
<li><code translate="no">queryCoord.activeStandby.enabled</code></li>
<li><code translate="no">dataCoord.activeStandby.enabled</code></li>
</ul>
<h2 id="Limits" class="common-anchor-header">限制<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>目前，主服务和备服务之间没有强一致性保证。因此，备协调器在接管主角色时需要重新加载元数据。</p>
<p>Etcd 仅在当前会话超时后才会释放租约。会话超时默认值为 60 秒。因此，从活动协调器宕机到备用协调器接管活动角色之间存在 60 秒的间隔。</p>
