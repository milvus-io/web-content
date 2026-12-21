---
id: troubleshooting.md
summary: >-
  诊断并解决 Milvus 3.0 中的常见启动错误、Woodpecker WAL 错误、StreamingNode 错误、内存/mmap 错误、RBAC
  错误、etcd 错误、MinIO 错误以及 API 错误。
title: 故障排除
---
<h1 id="Troubleshooting" class="common-anchor-header">故障排除<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>本页面列出了在部署和运行 Milvus 时可能出现的常见问题，并提供了诊断命令、经过验证的配置键以及错误代码参考。本页面中的问题分为以下几类：</p>
<ul>
<li><a href="#boot-issues">启动问题</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Woodpecker WAL 和 StreamingNode 问题</a></li>
<li><a href="#memory-oom-and-mmap-tuning">内存、OOM 及 mmap 调优</a></li>
<li><a href="#authentication-and-rbac-issues">身份验证和 RBAC 问题</a></li>
<li><a href="#runtime-issues">运行时问题</a></li>
<li><a href="#api-issues">API 问题</a></li>
<li><a href="#etcd-crash-issues">etcd 崩溃问题</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO 和对象存储连接</a></li>
<li><a href="#common-error-codes">常见错误代码</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">启动问题<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>启动错误通常是致命的，会导致 Milvus 容器或 Pod 在初始化过程中退出。请首先检查启动日志：</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">非 root 用户容器卷权限<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 容器镜像以非 root 用户 `<code translate="no">milvus:milvus</code> ` 身份运行，并将本地状态写入 `<code translate="no">/var/lib/milvus</code> ` 目录下（包括 `<code translate="no">localStorage.path</code>`，其默认路径为 `<code translate="no">/var/lib/milvus/data/</code>`）。如果绑定挂载的主机目录或持久卷（PersistentVolume）的所有者为 `<code translate="no">root</code> `，且容器用户无写入权限，则启动将因 `<code translate="no">permission denied</code> ` 错误而失败。</p>
<p>要解决卷权限错误：</p>
<ol>
<li><p>对于 Docker 绑定挂载，请在启动 Milvus 之前授予主机数据目录的所有权或写入权限：</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.7
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>对于 Kubernetes Helm 部署，请在<code translate="no">values.yaml</code> 中设置<code translate="no">securityContext.fsGroup</code> （以及若集群策略要求，还需设置<code translate="no">runAsUser</code> /<code translate="no">runAsGroup</code> ），以确保已挂载的 PersistentVolumes 可被<code translate="no">milvus</code> 进程写入。</p></li>
<li><p>请确认<code translate="no">localStorage.path</code> 是一个<strong>绝对文件系统</strong>路径（参见<a href="/docs/zh/configure_localstorage.md">与 localStorage 相关的配置</a>）。如果<code translate="no">localStorage.path</code> 为空或为相对路径，Milvus 将拒绝启动。</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">启动时 etcd 身份验证不匹配<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">etcd.auth.enabled</code> 的默认值为<code translate="no">true</code> ，而<code translate="no">etcd.auth.userName</code> 和<code translate="no">etcd.auth.password</code> 的默认值均为<code translate="no">etcdadmin</code> （参见<a href="/docs/zh/configure_etcd.md">与 etcd 相关的配置</a>）。如果您在未启用身份验证的情况下将 Milvus 连接到外部 etcd 集群，或者在<code translate="no">etcd.auth.enabled</code> 仍为<code translate="no">true</code> 的情况下清除了凭据，则启动将失败或引发以下错误：</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>要解决此问题：</p>
<ul>
<li>如果您的外部 etcd 集群不强制执行身份验证，请在<code translate="no">user.yaml</code> 或<code translate="no">milvus.yaml</code> 中设置<code translate="no">etcd.auth.enabled: false</code> 。</li>
<li>如果您的外部 etcd 集群强制执行身份验证，请配置匹配的<code translate="no">etcd.auth.userName</code> 和<code translate="no">etcd.auth.password</code> 值（或环境变量<code translate="no">etcd_auth_userName</code> 和<code translate="no">etcd_auth_password</code> ）。</li>
<li>嵌入式 etcd（<code translate="no">etcd.use.embed: true</code> ）不支持身份验证；当嵌入式 etcd 处于活动状态时，Milvus 会自动禁用<code translate="no">etcd.auth.enabled</code> 并记录警告日志。</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Woodpecker WAL 和 StreamingNode 相关问题<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x 使用<a href="/docs/zh/woodpecker.md">Woodpecker</a>作为其默认的云原生预写日志（WAL），并使用<code translate="no">streamingNode</code> 来处理追加和尾部读取操作。有关架构和参数的详细信息，请参阅《<a href="/docs/zh/mqtype-overview.md">消息队列概述</a>》和<a href="/docs/zh/configure_streamingnode.md">与 streamingNode 相关的配置</a>。</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">集群模式下 Woodpecker 本地存储被拒绝<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>分布式（集群）部署无法在节点间共享本地文件系统。使用<code translate="no">woodpecker.storage.type: local</code> 启动集群部署时，会在启动时发生 panic 错误，提示如下：</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>要修复此错误：</p>
<ul>
<li>对于分布式部署，请将<code translate="no">woodpecker.storage.type: minio</code> （默认，基于 S3/MinIO 对象存储）或<code translate="no">woodpecker.storage.type: service</code> （专用的 Woodpecker 日志存储 Pod）作为配置。</li>
<li>对于使用<code translate="no">woodpecker.storage.type: local</code> 的独立部署，请在启动前保留<code translate="no">woodpecker.storage.rootPath: default</code> （该路径将解析为<code translate="no">&lt;localStorage.path&gt;/wp</code> ）或预先创建任何自定义目录。</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpecker 写入超时和消息大小限制<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>如果在 WAL 追加过程中写入超时或失败：</p>
<ul>
<li>请检查客户端侧的组提交限制：<code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> （默认值为<code translate="no">2000000</code> 字节 / 2 MB）限制单个合并 WAL 追加批处理的总有效载荷，而<code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> （默认值为<code translate="no">1000</code> ）限制该批处理可能包含的追加操作数量。一旦任一限制被达到，该批处理将作为单个请求被刷新。</li>
<li>在服务模式下，请检查 Woodpecker 日志存储 pod 的健康状态、etcd 的可达性（<code translate="no">woodpecker.meta.type: etcd</code> ）以及客户端超时设置（<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code> ，默认值<code translate="no">2s</code> ；<code translate="no">woodpecker.client.quorum.selectNodesTimeout</code> ，默认值<code translate="no">2s</code> ；<code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code> ，默认值<code translate="no">3</code> ）。</li>
<li>若存储空间持续增长或压缩操作失败，请检查日志存储库的压缩压力（<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code> ，默认值<code translate="no">300s</code> ；<code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code> ，默认值<code translate="no">0.7</code> ）。</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">StreamingNode 连接及时间 tick 停滞<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>诸如代码<code translate="no">11</code> （<code translate="no">time tick long delay</code> ）或<code translate="no">505</code> （<code translate="no">channel tsafe stalled</code> ）之类的错误表明，<code translate="no">streamingNode</code> 无法向 WAL 追加数据或推进通道时间戳：</p>
<ol>
<li>检查<code translate="no">streamingNode</code> 的 pod 日志，并验证 Proxy 和 QueryNode pod 能否访问端口<code translate="no">22222</code> （<code translate="no">streamingNode.port</code> ）。</li>
<li>请确认 gRPC 消息限制（<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> 和<code translate="no">streamingNode.grpc.serverMaxSendSize</code> ，两者默认均为<code translate="no">268435456</code> 字节 / 256 MiB）与您的工作负载及 Proxy 设置相匹配。</li>
<li>在日志中检查 WAL 平衡器的健康状态，并审查<code translate="no">streaming.walBalancer.*</code> 参数（参见<a href="/docs/zh/configure_streaming.md">与流式传输相关的配置</a>）。</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">内存、OOM 和 mmap 调优<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>当加载的 Collections 超过 QueryNode 或 DataNode 的可用 RAM 时，会发生内存不足导致的终止（Kubernetes 中的<code translate="no">OOMKilled</code> ）、错误代码<code translate="no">3</code> （<code translate="no">memory limit exceeded</code> ）或错误代码<code translate="no">605</code> （<code translate="no">segment request resource failed</code> ）。</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">启用内存映射（mmap）<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">queryNode.mmap.vectorField</code> 和<code translate="no">queryNode.mmap.jsonShredding</code> 的默认值为<code translate="no">true</code> ，而<code translate="no">queryNode.mmap.vectorIndex</code> 、<code translate="no">queryNode.mmap.scalarField</code> 、<code translate="no">queryNode.mmap.scalarIndex</code> 以及<code translate="no">queryNode.mmap.growingMmapEnabled</code> 的默认值为<code translate="no">false</code> （参见与<a href="/docs/zh/configure_querynode.md">queryNode 相关的</a> <a href="/docs/zh/mmap.md">配置和使用 mmap</a>）。</p>
<p>要减少 QueryNode 的内存消耗：</p>
<ul>
<li>在<code translate="no">milvus.yaml</code> 中为更多数据类型启用mmap（或通过Collection属性按Collection/字段启用）：
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> （这会减少增长段的内存占用，但会导致未密封数据的查询延迟增加）</li>
</ul></li>
<li>启用 mmap 时，请监控 QueryNode 上的本地磁盘容量：<code translate="no">queryNode.maxDiskUsagePercentage</code> 的默认值为<code translate="no">95</code> ，<code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> 的默认值为<code translate="no">50</code> 。</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">配额和内存保护拒绝<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">quotaAndLimits.enabled</code> 和<code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> 的默认值为<code translate="no">true</code> （参见与<a href="/docs/zh/configure_quotaandlimits.md">quotaAndLimits 相关的配置</a>）：</p>
<ul>
<li>当 DataNode 或 QueryNode 的内存利用率超过<code translate="no">0.85</code> （<code translate="no">dataNodeMemoryLowWaterLevel</code> /<code translate="no">queryNodeMemoryLowWaterLevel</code> ）时，写入操作将被限流；当超过<code translate="no">0.95</code> （<code translate="no">dataNodeMemoryHighWaterLevel</code> /<code translate="no">queryNodeMemoryHighWaterLevel</code> ）时，写入请求将被拒绝，并返回代码<code translate="no">3</code> 或<code translate="no">9</code> 。</li>
<li>单个插入或更新请求若超过<code translate="no">quotaAndLimits.limits.maxInsertSize</code> （默认值为<code translate="no">-1</code> ，即无大小限制；<a href="/docs/zh/configure_quotaandlimits.md">参见quotaAndLimits相关的配置</a>）或<code translate="no">proxy.grpc.serverMaxRecvSize</code> （默认值为<code translate="no">134217728</code> 字节/128 MiB；<a href="/docs/zh/configure_proxy.md">参见代理相关的配置</a>），将被拒绝。 在默认的 Milvus 3.0 部署中，<code translate="no">proxy.grpc.serverMaxRecvSize</code> 是每请求的有效上限。请将大型上传文件拆分为较小的批次，或使用批量导入功能。</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">身份验证和 RBAC 问题<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>有关设置的详细信息，请参阅《<a href="/docs/zh/authenticate.md">验证用户访问</a>》和《<a href="/docs/zh/rbac.md">启用 RBAC</a>》。</p>
<ul>
<li><strong>客户端请求因代码<code translate="no">1400</code> （<code translate="no">not authenticated</code> ）或<code translate="no">1800</code> （<code translate="no">user hasn't authenticated</code> ）而失败：</strong>当<code translate="no">common.security.authorizationEnabled</code> 为<code translate="no">true</code> （默认值为<code translate="no">false</code> ；参见<a href="/docs/zh/configure_common.md">“常见配置”</a>）时，在初始化<code translate="no">MilvusClient</code> 时请提供有效的<code translate="no">token</code> （<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code> ）。内置root密码在轮换前默认为<code translate="no">common.security.defaultRootPassword</code> （<code translate="no">Milvus</code> ）。</li>
<li><strong>客户端请求失败，返回代码<code translate="no">1401</code> (<code translate="no">privilege not permitted</code>)：</strong>请确认该用户已被分配具有所需集群、数据库或Collection权限的角色。若依赖公共角色授权，请检查<code translate="no">common.security.enablePublicPrivilege</code> （默认<code translate="no">true</code> ）。</li>
<li><strong>端口<code translate="no">9091</code> 上的管理端点返回<code translate="no">401</code> 或<code translate="no">403</code> ：</strong>当<code translate="no">common.security.adminAuthEnabled</code> 为<code translate="no">true</code> （默认<code translate="no">false</code> ）时，<code translate="no">/management/*</code> 、<code translate="no">/log/level</code> 、<code translate="no">/eventlog</code> 、<code translate="no">/debug/pprof/*</code> 以及 Web 控制台均要求使用 HTTP 基本身份验证（格式为<code translate="no">root</code> ），且不包含<code translate="no">Origin</code> 或 Fetch Metadata 头部的请求必须包含<code translate="no">X-Milvus-Admin-Request: true</code> 。</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">运行时问题<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>运行时发生的错误可能会导致查询性能下降或服务中断。在对集群进行更改之前：</p>
<ol>
<li>请验证 Milvus 服务器与您的 SDK 客户端之间的版本兼容性。</li>
<li>使用<a href="/docs/zh/milvus-webui.md">Milvus WebUI</a>或<a href="/docs/zh/birdwatcher_overview.md">Birdwatcher</a> 检查集群和组件状态。</li>
<li>检查协调器和工作者日志，查看是否存在节点离线（<code translate="no">902</code> ）、通道不可用（<code translate="no">503</code> ）或磁盘限制（<code translate="no">7</code> ）等错误。</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API 问题<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API 错误发生在客户端与 Milvus Proxy 之间的 RPC 或 RESTful 调用过程中，并以同步或异步方式返回。</p>
<p>在<code translate="no">pymilvus</code> 中，<code translate="no">MilvusException</code> 直接从服务器<code translate="no">Status</code> 暴露了三个字段：</p>
<ul>
<li><code translate="no">e.code</code>：Milvus 数字错误代码（参见<a href="#common-error-codes">“常见错误代码”</a>）。</li>
<li><code translate="no">e.is_input_error</code>:<code translate="no">True</code> ——当服务器将失败归因于调用方输入无效时（应修正请求而非重试）。</li>
<li><code translate="no">e.retriable</code>:<code translate="no">True</code> ，此时使用退避策略重试同一请求可能会成功。</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">etcd 崩溃问题<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd Pod 处于待处理状态<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>etcd 集群默认使用 PVC。请确保在 Kubernetes 集群中预先配置了有效的<code translate="no">StorageClass</code> ，并且卷能够成功绑定。</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd Pod 崩溃<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>当 etcd Pod 因<code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> 而崩溃时，请登录该 Pod 并删除<code translate="no">/bitnami/etcd/data/member_id</code> 文件。</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3.<code translate="no">etcd-0</code> 仍在运行时，多个 Pod 持续崩溃<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>如果多个 etcd Pod 持续崩溃，而<code translate="no">etcd-0</code> 仍处于正常状态，请运行以下命令：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. 所有 pod 均发生崩溃<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>当所有 etcd Pod 均发生崩溃时，请复制<code translate="no">/bitnami/etcd/data/member/snap/db</code> 文件，并使用 <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> 检查并备份数据库。</p>
<p>所有 Milvus 元数据均存储在<code translate="no">key</code> 存储桶中。请备份该存储桶中的数据（<code translate="no">by-dev/meta/session</code> 前缀下的键无需备份），并重置 StatefulSet：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO 和对象存储连接<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>对象存储错误通常表现为代码<code translate="no">1001</code> (<code translate="no">IO failed</code>)、<code translate="no">1005</code> (<code translate="no">permission denied</code>)、<code translate="no">1006</code> (<code translate="no">bucket not found</code>) 或<code translate="no">1007</code> (<code translate="no">invalid credentials</code>)。请检查<code translate="no">milvus.yaml</code> 中的以下设置（参见与<a href="/docs/zh/configure_minio.md">MinIO 相关的配置</a>）：</p>
<ul>
<li><strong><code translate="no">minio.address</code> 以及<code translate="no">minio.port</code> ：</strong> <code translate="no">minio.address</code> 的默认值为<code translate="no">localhost:9000</code> （可被<code translate="no">MINIO_ADDRESS</code> 环境变量覆盖）。请从每个 DataNode、QueryNode 和 StreamingNode Pod 验证 DNS 解析和端口可达性。</li>
<li><strong>凭据和 IAM：</strong>验证<code translate="no">minio.accessKeyID</code> /<code translate="no">minio.secretAccessKey</code> （或<code translate="no">MINIO_ACCESS_KEY_ID</code> /<code translate="no">MINIO_SECRET_ACCESS_KEY</code> ），或设置<code translate="no">minio.useIAM: true</code> 并使用匹配的<code translate="no">minio.cloudProvider</code> （<code translate="no">aws</code> 、<code translate="no">gcp</code> 或<code translate="no">aliyun</code> ）。</li>
<li><strong>TLS 和存储桶：</strong>确认<code translate="no">minio.useSSL</code> （默认<code translate="no">false</code> ）和<code translate="no">minio.ssl.tlsCACert</code> 与您的对象存储端点匹配，并验证<code translate="no">minio.bucketName</code> （默认<code translate="no">a-bucket</code> ）是否存在且可被配置的凭据写入。</li>
<li><strong>超时：</strong>如果在大延迟情况下，大段上传或<code translate="no">ListObjects</code> 调用发生超时，请检查<code translate="no">minio.requestTimeoutMs</code> （默认值为<code translate="no">10000</code> ms）。</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">常见错误代码<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>下表列出了从<code translate="no">pkg/util/merr/errors.go</code> 验证过的 Milvus 3.0 服务器常见错误代码。请使用<code translate="no">retriable</code> 和<code translate="no">is_input_error</code> 来决定是采用退避策略重试，还是修复请求/配置：</p>
<table>
<thead>
<tr><th style="text-align:right">代码</th><th>错误名称</th><th style="text-align:center">可重试</th><th>原因及建议措施</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">否</td><td>操作已成功完成。</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">是</td><td>服务仍在初始化中；请等待就绪探测，然后重试。</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">是</td><td>目标组件暂时无法访问；请检查 Pod 健康状态并重试。</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">否</td><td>DataNode 或 QueryNode 内存限制已超限；请启用 mmap、释放未使用的 Collections，或扩展内存。</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">是</td><td>并发请求队列已满；请对客户端应用退避策略，或扩展 Proxy/QueryNode 的副本数量。</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">否</td><td>超过磁盘配额或本地磁盘限制；请检查<code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> 和本地卷空间。</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">是</td><td>请求因配额/速率限制器而受限；请进行退避并检查<code translate="no">quotaAndLimits.*</code> 的设置。</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">否</td><td>已达到硬配额或强制拒绝限制（例如内存高水位线或磁盘配额）；请检查<code translate="no">quotaAndLimits.*</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">否</td><td>WAL 时间戳延迟超过了<code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> （默认值为<code translate="no">1200</code> 秒）；请检查 Woodpecker/MQ 和 StreamingNode 的运行状态。</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">是</td><td>集群资源不足，无法执行所请求的操作；请扩展工作节点，或在负载降低后重试。</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">否</td><td>所选数据库中不存在该Collection；请验证Collection和数据库名称。</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">否</td><td>Collection未加载到内存中；在搜索或查询前请调用<code translate="no">load_collection()</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">否</td><td>超出了 Collection 数量限制；请删除未使用的 Collection 或调整限制。</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">是</td><td>Collection加载仍在进行中或部分受损；请等待加载完成并重试。</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">否</td><td>Schema定义无效（例如超过<code translate="no">proxy.maxFieldNum</code> 的默认值<code translate="no">256</code> 或<code translate="no">proxy.maxVectorFieldNum</code> 的默认值<code translate="no">10</code> ）。</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">否</td><td>输入数据与Collection Schema不匹配；请调整字段名称、类型和维度。</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">否</td><td>该分区在Collection中不存在；请验证分区名称。</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">否</td><td>指定的资源组不存在；请创建该资源组或检查其名称。</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">否</td><td>StreamingNode/QueryNode 上无法使用该通道；请检查 StreamingNode 和 WAL 的运行状态。</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">是</td><td>通道<code translate="no">tSafe</code> 停止推进；检查 StreamingNode 和 WAL 消耗延迟。</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">否</td><td>QueryNode 无法加载某个分段；请检查 QueryNode 日志中是否存在对象存储或索引损坏错误。</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">否</td><td>QueryNode 缺乏加载分段所需的内存、磁盘或 GPU 资源；请启用 mmap 或增加容量。</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">否</td><td>请求的索引不存在；请在加载或描述该索引之前先创建它。</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">否</td><td>目标数据库不存在；请验证<code translate="no">db_name</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">否</td><td>工作节点已离线；请检查 Pod 重启情况、OOM 事件以及 etcd 会话健康状态。</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">否</td><td>对象存储 I/O 失败；请检查 MinIO/S3 连接状况及<code translate="no">minio.*</code> 的配置。</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">否</td><td>对象存储访问被拒绝；请检查存储桶策略、IAM角色或凭据。</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">否</td><td>配置的<code translate="no">minio.bucketName</code> 不存在；请创建该存储桶或修复<code translate="no">minio.bucketName</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">否</td><td>对象存储拒绝了凭据；请验证<code translate="no">minio.accessKeyID</code> 和<code translate="no">minio.secretAccessKey</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">否</td><td>单个有效负载超过存储/请求限制；请减少批处理大小。</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">否</td><td>一个或多个请求参数无效；请检查错误消息以确定出错的字段。</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">否简体中文（大陆）</td><td>缺少必填请求参数。</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">否</td><td>请求或批次超出了大小限制（例如<code translate="no">quotaAndLimits.limits.maxInsertSize</code> ，默认值为<code translate="no">-1</code> 表示无限制，或<code translate="no">proxy.grpc.serverMaxRecvSize</code> ，默认值为 128 MiB）；请将请求拆分为较小的批次。</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">否</td><td>客户端未通过身份验证；请提供有效的<code translate="no">token</code> 凭据。</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">否简体中文（大陆）</td><td>已认证用户缺乏执行此操作所需的 RBAC 权限。</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">否</td><td>Collection Schema中不存在所引用的字段。</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">否</td><td>RESTful API 请求缺少有效的身份验证凭据。</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">否</td><td>由于输入文件格式错误或Schema不匹配，批量导入失败；请检查导入任务的详细信息。</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">否</td><td>服务器端批量导入协调或存储故障；请检查 DataCoord/DataNode 日志及对象存储健康状况。</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">否</td><td>内置或外部函数运行器（BM25、Embeddings、重新排序、分析器或 PyUDF）失败；请检查函数提供商的凭据和日志。</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">否</td><td>请求上下文被客户端或上游代理取消。</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">否</td><td>请求超时（<code translate="no">context.DeadlineExceeded</code> ）；在重试前请延长客户端超时时间或排查服务器延迟问题。</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">获取更多帮助<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>如果您仍需帮助解决问题：</p>
<ul>
<li>加入<a href="https://discord.com/invite/8uyFbECzPX">Milvus Discord 频道，</a>向社区和 Milvus 团队寻求帮助。</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">请</a>在 GitHub 上<a href="https://github.com/milvus-io/milvus/issues/new/choose">提交问题</a>，并附上您的 Milvus 版本、部署模式、错误代码及相关日志。</li>
</ul>
