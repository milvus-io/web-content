---
id: troubleshooting.md
summary: >-
  Diagnose and resolve common Milvus 3.0 boot, Woodpecker WAL, StreamingNode,
  memory/mmap, RBAC, etcd, MinIO, and API errors.
title: Troubleshooting
---
<h1 id="Troubleshooting" class="common-anchor-header">Troubleshooting<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>This page lists common issues that occur when deploying and operating Milvus, along with diagnostic commands, verified configuration keys, and error code references. Issues on this page fall into the following categories:</p>
<ul>
<li><a href="#boot-issues">Boot issues</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Woodpecker WAL and StreamingNode issues</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Memory, OOM, and mmap tuning</a></li>
<li><a href="#authentication-and-rbac-issues">Authentication and RBAC issues</a></li>
<li><a href="#runtime-issues">Runtime issues</a></li>
<li><a href="#api-issues">API issues</a></li>
<li><a href="#etcd-crash-issues">etcd crash issues</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO and object storage connectivity</a></li>
<li><a href="#common-error-codes">Common error codes</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Boot issues<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Boot errors are usually fatal and cause the Milvus container or pod to exit during initialization. Inspect startup logs first:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Non-root container volume permissions<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 container images run as the non-root <code translate="no">milvus:milvus</code> user and write local state under <code translate="no">/var/lib/milvus</code> (including <code translate="no">localStorage.path</code>, which defaults to <code translate="no">/var/lib/milvus/data/</code>). Startup fails with <code translate="no">permission denied</code> if a bind-mounted host directory or PersistentVolume is owned by <code translate="no">root</code> without write access for the container user.</p>
<p>To resolve volume permission errors:</p>
<ol>
<li><p>For Docker bind mounts, grant ownership or write permissions on the host data directories before starting Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.7
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>For Kubernetes Helm deployments, set <code translate="no">securityContext.fsGroup</code> (and <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code> if required by your cluster policy) in <code translate="no">values.yaml</code> so mounted PersistentVolumes are writable by the <code translate="no">milvus</code> process.</p></li>
<li><p>Verify that <code translate="no">localStorage.path</code> is an <strong>absolute</strong> filesystem path (see <a href="/docs/configure_localstorage.md">localStorage-related Configurations</a>). Milvus refuses to start if <code translate="no">localStorage.path</code> is empty or relative.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">etcd authentication mismatch at startup<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">etcd.auth.enabled</code> defaults to <code translate="no">true</code>, with <code translate="no">etcd.auth.userName</code> and <code translate="no">etcd.auth.password</code> defaulting to <code translate="no">etcdadmin</code> (see <a href="/docs/configure_etcd.md">etcd-related Configurations</a>). If you run Milvus against an external etcd cluster without authentication enabled, or clear the credentials while <code translate="no">etcd.auth.enabled</code> remains <code translate="no">true</code>, startup fails or panics with:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>To resolve this issue:</p>
<ul>
<li>If your external etcd cluster does not enforce authentication, set <code translate="no">etcd.auth.enabled: false</code> in <code translate="no">user.yaml</code> or <code translate="no">milvus.yaml</code>.</li>
<li>If your external etcd cluster enforces authentication, configure matching <code translate="no">etcd.auth.userName</code> and <code translate="no">etcd.auth.password</code> values (or environment variables <code translate="no">etcd_auth_userName</code> and <code translate="no">etcd_auth_password</code>).</li>
<li>Embedded etcd (<code translate="no">etcd.use.embed: true</code>) does not support authentication; Milvus automatically disables <code translate="no">etcd.auth.enabled</code> with a warning log when embedded etcd is active.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Woodpecker WAL and StreamingNode issues<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x uses <a href="/docs/woodpecker.md">Woodpecker</a> as its default cloud-native write-ahead log (WAL) and <code translate="no">streamingNode</code> to serve append and tail reads. See <a href="/docs/mqtype-overview.md">Message Queue Overview</a> and <a href="/docs/configure_streamingnode.md">streamingNode-related Configurations</a> for architecture and parameter details.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Woodpecker local storage rejected in cluster mode<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Distributed (cluster) deployments cannot share a local filesystem across nodes. Starting a cluster deployment with <code translate="no">woodpecker.storage.type: local</code> panics at startup with:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>To fix this error:</p>
<ul>
<li>Set <code translate="no">woodpecker.storage.type: minio</code> (default, backed by S3/MinIO object storage) or <code translate="no">woodpecker.storage.type: service</code> (dedicated Woodpecker logstore pods) for distributed deployments.</li>
<li>For standalone deployments using <code translate="no">woodpecker.storage.type: local</code>, leave <code translate="no">woodpecker.storage.rootPath: default</code> (which resolves to <code translate="no">&lt;localStorage.path&gt;/wp</code>) or pre-create any custom directory before startup.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpecker write timeouts and message size limits<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>If writes time out or fail during WAL append:</p>
<ul>
<li>Check the client-side group commit limits: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (default <code translate="no">2000000</code> bytes / 2 MB) caps the total payload of one coalesced WAL append batch, and <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (default <code translate="no">1000</code>) caps the number of appends it may contain. A batch is flushed as one request once either cap is reached.</li>
<li>In service mode, check Woodpecker logstore pod health, etcd reachability (<code translate="no">woodpecker.meta.type: etcd</code>), and client timeout settings (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, default <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, default <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, default <code translate="no">3</code>).</li>
<li>Inspect logstore compaction pressure if storage grows or compactions fail (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, default <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, default <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">StreamingNode connectivity and time-tick stalls<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Errors such as code <code translate="no">11</code> (<code translate="no">time tick long delay</code>) or <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) indicate that a <code translate="no">streamingNode</code> cannot append to the WAL or advance channel timestamps:</p>
<ol>
<li>Check <code translate="no">streamingNode</code> pod logs and verify port <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) is reachable from Proxy and QueryNode pods.</li>
<li>Verify gRPC message limits (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> and <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, both defaulting to <code translate="no">268435456</code> bytes / 256 MiB) match your workload and Proxy settings.</li>
<li>Check WAL balancer health in logs and review <code translate="no">streaming.walBalancer.*</code> parameters (see <a href="/docs/configure_streaming.md">streaming-related Configurations</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Memory, OOM, and mmap tuning<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>Out-of-memory kills (<code translate="no">OOMKilled</code> in Kubernetes), error code <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>), or error code <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) happen when loaded collections exceed available QueryNode or DataNode RAM.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Enable memory mapping (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">queryNode.mmap.vectorField</code> and <code translate="no">queryNode.mmap.jsonShredding</code> default to <code translate="no">true</code>, while <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code>, and <code translate="no">queryNode.mmap.growingMmapEnabled</code> default to <code translate="no">false</code> (see <a href="/docs/configure_querynode.md">queryNode-related Configurations</a> and <a href="/docs/mmap.md">Use mmap</a>).</p>
<p>To reduce QueryNode RAM consumption:</p>
<ul>
<li>Enable mmap for additional data types in <code translate="no">milvus.yaml</code> (or per collection/field via collection properties):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (reduces growing-segment RAM at the cost of higher query latency on unsealed data)</li>
</ul></li>
<li>Monitor local disk capacity on QueryNodes when mmap is enabled: <code translate="no">queryNode.maxDiskUsagePercentage</code> defaults to <code translate="no">95</code> and <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> defaults to <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Quota and memory protection rejections<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> and <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> default to <code translate="no">true</code> (see <a href="/docs/configure_quotaandlimits.md">quotaAndLimits-related Configurations</a>):</p>
<ul>
<li>Writes are throttled when DataNode or QueryNode memory utilization exceeds <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) and rejected with code <code translate="no">3</code> or <code translate="no">9</code> above <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Single insert or upsert requests larger than <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (default <code translate="no">-1</code>, meaning no size limit; see <a href="/docs/configure_quotaandlimits.md">quotaAndLimits-related Configurations</a>) or <code translate="no">proxy.grpc.serverMaxRecvSize</code> (default <code translate="no">134217728</code> bytes / 128 MiB; see <a href="/docs/configure_proxy.md">proxy-related Configurations</a>) are rejected. In default Milvus 3.0 deployments, <code translate="no">proxy.grpc.serverMaxRecvSize</code> is the effective per-request cap. Split large uploads into smaller batches or use bulk import.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Authentication and RBAC issues<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>See <a href="/docs/authenticate.md">Authenticate User Access</a> and <a href="/docs/rbac.md">Enable RBAC</a> for setup details.</p>
<ul>
<li><strong>Client requests fail with code <code translate="no">1400</code> (<code translate="no">not authenticated</code>) or <code translate="no">1800</code> (<code translate="no">user hasn't authenticated</code>):</strong> When <code translate="no">common.security.authorizationEnabled</code> is <code translate="no">true</code> (default <code translate="no">false</code>; see <a href="/docs/configure_common.md">common-related Configurations</a>), supply a valid <code translate="no">token</code> (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) when initializing <code translate="no">MilvusClient</code>. The built-in root password defaults to <code translate="no">common.security.defaultRootPassword</code> (<code translate="no">Milvus</code>) until rotated.</li>
<li><strong>Client requests fail with code <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> Verify the user is assigned a role with the required cluster, database, or collection privilege. Check <code translate="no">common.security.enablePublicPrivilege</code> (default <code translate="no">true</code>) if relying on public role grants.</li>
<li><strong>Management endpoints on port <code translate="no">9091</code> return <code translate="no">401</code> or <code translate="no">403</code>:</strong> When <code translate="no">common.security.adminAuthEnabled</code> is <code translate="no">true</code> (default <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code>, and the web console require HTTP Basic authentication as <code translate="no">root</code>, and requests without <code translate="no">Origin</code> or Fetch Metadata headers must include <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Runtime issues<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Errors that occur during runtime may cause degraded queries or service interruption. Before making cluster changes:</p>
<ol>
<li>Verify version compatibility between the Milvus server and your SDK client.</li>
<li>Check cluster and component status using <a href="/docs/milvus-webui.md">Milvus WebUI</a> or <a href="/docs/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Inspect coordinator and worker logs for node offline (<code translate="no">902</code>), channel not available (<code translate="no">503</code>), or disk limit (<code translate="no">7</code>) errors.</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API issues<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API errors occur during RPC or RESTful calls between your client and the Milvus Proxy and are returned synchronously or asynchronously.</p>
<p>In <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> exposes three fields directly from the server <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: numeric Milvus error code (see <a href="#common-error-codes">Common error codes</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> when the server classified the failure as invalid caller input (fix the request rather than retrying).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> when retrying the same request with backoff may succeed.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">etcd crash issues<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd pod pending<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>The etcd cluster uses a PVC by default. Ensure a valid <code translate="no">StorageClass</code> is preconfigured in your Kubernetes cluster and that volumes can bind.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd pod crash<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>When an etcd pod crashes with <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code>, log into the pod and delete the <code translate="no">/bitnami/etcd/data/member_id</code> file.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Multiple pods keep crashing while <code translate="no">etcd-0</code> is still running<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Run the following commands if multiple etcd pods keep crashing while <code translate="no">etcd-0</code> remains healthy:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. All pods crash<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>When all etcd pods crash, copy the <code translate="no">/bitnami/etcd/data/member/snap/db</code> file and use <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> to inspect and back up the database.</p>
<p>All Milvus metadata are stored in the <code translate="no">key</code> bucket. Back up the data in this bucket (keys under the <code translate="no">by-dev/meta/session</code> prefix do not need to be backed up) and reset the StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO and object storage connectivity<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Object storage errors typically appear as codes <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>), or <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Check the following settings in <code translate="no">milvus.yaml</code> (see <a href="/docs/configure_minio.md">minio-related Configurations</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> and <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> defaults to <code translate="no">localhost:9000</code> (overridden by the <code translate="no">MINIO_ADDRESS</code> environment variable). Verify DNS resolution and port reachability from every DataNode, QueryNode, and StreamingNode pod.</li>
<li><strong>Credentials and IAM:</strong> Verify <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (or <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), or set <code translate="no">minio.useIAM: true</code> with the matching <code translate="no">minio.cloudProvider</code> (<code translate="no">aws</code>, <code translate="no">gcp</code>, or <code translate="no">aliyun</code>).</li>
<li><strong>TLS and bucket:</strong> Confirm <code translate="no">minio.useSSL</code> (default <code translate="no">false</code>) and <code translate="no">minio.ssl.tlsCACert</code> match your object store endpoint, and verify <code translate="no">minio.bucketName</code> (default <code translate="no">a-bucket</code>) exists and is writable by the configured credentials.</li>
<li><strong>Timeouts:</strong> If large segment uploads or <code translate="no">ListObjects</code> calls time out under high latency, inspect <code translate="no">minio.requestTimeoutMs</code> (default <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Common error codes<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>The table below lists frequently encountered Milvus 3.0 server error codes verified from <code translate="no">pkg/util/merr/errors.go</code>. Use <code translate="no">retriable</code> and <code translate="no">is_input_error</code> to decide whether to retry with backoff or fix the request/configuration:</p>
<table>
<thead>
<tr><th style="text-align:right">Code</th><th>Error name</th><th style="text-align:center">Retryable</th><th>Cause and recommended action</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">No</td><td>Operation completed successfully.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Yes</td><td>Service is still initializing; wait for readiness probes and retry.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Yes</td><td>Target component is temporarily unreachable; check pod health and retry.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">No</td><td>Memory limit exceeded on DataNode or QueryNode; enable mmap, free unused collections, or scale memory.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Yes</td><td>Concurrent request queue is full; apply client backoff or scale Proxy/QueryNode replicas.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">No</td><td>Disk quota or local disk limit exceeded; check <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> and local volume space.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Yes</td><td>Request throttled by quota/rate limiter; back off and check <code translate="no">quotaAndLimits.*</code> settings.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">No</td><td>Hard quota or force-deny limit reached (for example memory high watermark or disk quota); inspect <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">No</td><td>WAL time-tick lag exceeded <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (default <code translate="no">1200</code> s); check Woodpecker/MQ and StreamingNode health.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Yes</td><td>Insufficient cluster resources for the requested operation; scale worker nodes or retry after load drops.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">No</td><td>Collection does not exist in the selected database; verify collection and database names.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">No</td><td>Collection is not loaded into memory; call <code translate="no">load_collection()</code> before searching or querying.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">No</td><td>Collection count limit exceeded; drop unused collections or adjust limits.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Yes</td><td>Collection load is still in progress or partially degraded; wait for load completion and retry.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">No</td><td>Invalid schema definition (for example exceeding <code translate="no">proxy.maxFieldNum</code> default <code translate="no">256</code> or <code translate="no">proxy.maxVectorFieldNum</code> default <code translate="no">10</code>).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">No</td><td>Input data does not match the collection schema; align field names, types, and dimensions.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">No</td><td>Partition does not exist in the collection; verify the partition name.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">No</td><td>Specified resource group does not exist; create it or check the name.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">No</td><td>Channel is unavailable on StreamingNode/QueryNode; check StreamingNode and WAL health.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Yes</td><td>Channel <code translate="no">tSafe</code> stopped advancing; inspect StreamingNode and WAL consumption lag.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">No</td><td>QueryNode failed to load a segment; inspect QueryNode logs for object storage or index corruption errors.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">No</td><td>QueryNode lacked memory, disk, or GPU resources to load a segment; enable mmap or add capacity.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">No</td><td>Requested index does not exist; create the index before loading or describing it.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">No</td><td>Target database does not exist; verify <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">No</td><td>Worker node went offline; check pod restarts, OOM events, and etcd session health.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">No</td><td>Object storage I/O failure; check MinIO/S3 connectivity and <code translate="no">minio.*</code> configuration.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">No</td><td>Object storage denied access; check bucket policy, IAM role, or credentials.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">No</td><td>Configured <code translate="no">minio.bucketName</code> does not exist; create the bucket or fix <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">No</td><td>Object storage rejected credentials; verify <code translate="no">minio.accessKeyID</code> and <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">No</td><td>Single payload exceeds storage/request limits; reduce batch size.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">No</td><td>One or more request parameters are invalid; check the error message for the offending field.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">No</td><td>Required request parameter is missing.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">No</td><td>Request or batch exceeds a size limit (such as <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, default <code translate="no">-1</code> for no limit, or <code translate="no">proxy.grpc.serverMaxRecvSize</code>, default 128 MiB); split the request into smaller batches.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">No</td><td>Client is not authenticated; provide valid <code translate="no">token</code> credentials.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">No</td><td>Authenticated user lacks the required RBAC privilege for this operation.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">No</td><td>Referenced field does not exist in the collection schema.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">No</td><td>RESTful API request missing valid authentication credentials.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">No</td><td>Bulk import failed due to malformed input files or schema mismatch; inspect import job details.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">No</td><td>Server-side bulk import orchestration or storage failure; check DataCoord/DataNode logs and object storage health.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">No</td><td>Built-in or external function runner (BM25, embedding, rerank, analyzer, or PyUDF) failed; check function provider credentials and logs.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">No</td><td>Request context was canceled by the client or upstream proxy.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">No</td><td>Request exceeded its deadline (<code translate="no">context.DeadlineExceeded</code>); increase client timeout or investigate server latency before retrying.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Get additional help<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>If you still need help resolving an issue:</p>
<ul>
<li>Join the <a href="https://discord.com/invite/8uyFbECzPX">Milvus Discord channel</a> to ask the community and Milvus team.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">File an issue</a> on GitHub with your Milvus version, deployment mode, error code, and relevant logs.</li>
</ul>
