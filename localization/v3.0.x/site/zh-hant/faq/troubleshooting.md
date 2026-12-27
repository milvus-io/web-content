---
id: troubleshooting.md
summary: >-
  診斷並解決 Milvus 3.0 常見的開機、Woodpecker WAL、StreamingNode、記憶體／mmap、RBAC、etcd、MinIO 及
  API 錯誤。
title: 疑難排解
---
<h1 id="Troubleshooting" class="common-anchor-header">疑難排解<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>本頁列出部署與運作 Milvus 時可能發生的常見問題，並提供診斷指令、已驗證的設定金鑰以及錯誤代碼參考。本頁所列問題可歸類為以下幾類：</p>
<ul>
<li><a href="#boot-issues">啟動問題</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Woodpecker WAL 與 StreamingNode 問題</a></li>
<li><a href="#memory-oom-and-mmap-tuning">記憶體、OOM 及 mmap 調校</a></li>
<li><a href="#authentication-and-rbac-issues">身份驗證與 RBAC 問題</a></li>
<li><a href="#runtime-issues">執行時問題</a></li>
<li><a href="#api-issues">API 問題</a></li>
<li><a href="#etcd-crash-issues">etcd 當機問題</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO 與物件儲存連線問題</a></li>
<li><a href="#common-error-codes">常見錯誤代碼</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">啟動問題<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>啟動錯誤通常是致命的，並會導致 Milvus 容器或 Pod 在初始化過程中退出。請先檢查啟動日誌：</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">非 root 使用者之容器卷權限<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 容器映像會以非 root 使用者「<code translate="no">milvus:milvus</code> 」身分執行，並將本地狀態寫入<code translate="no">/var/lib/milvus</code> 目錄下（包含<code translate="no">localStorage.path</code> ，其預設路徑為<code translate="no">/var/lib/milvus/data/</code> ）。若綁定掛載的主機目錄或 PersistentVol 由<code translate="no">root</code> 擁有，且容器使用者無寫入權限，則會出現<code translate="no">permission denied</code> 錯誤導致啟動失敗。</p>
<p>要解決卷權限錯誤：</p>
<ol>
<li><p>對於 Docker 綁定掛載，請在啟動 Milvus 之前，授予主機資料目錄的所有權或寫入權限：</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>對於 Kubernetes Helm 部署，請在<code translate="no">values.yaml</code> 中設定<code translate="no">securityContext.fsGroup</code> （若您的叢集政策有要求，則需一併設定<code translate="no">runAsUser</code> /<code translate="no">runAsGroup</code> ），以確保已掛載的 PersistentVolumes 可被<code translate="no">milvus</code> 程序寫入。</p></li>
<li><p>請確認<code translate="no">localStorage.path</code> 為<strong>絕對</strong>檔案系統路徑（請參閱<a href="/docs/zh-hant/configure_localstorage.md">與 localStorage 相關的設定</a>）。若<code translate="no">localStorage.path</code> 為空或為相對路徑，Milvus 將拒絕啟動。</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">啟動時發生 etcd 驗證不符<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">etcd.auth.enabled</code> 預設為<code translate="no">true</code> ，而<code translate="no">etcd.auth.userName</code> 和<code translate="no">etcd.auth.password</code> 預設為<code translate="no">etcdadmin</code> （請參閱<a href="/docs/zh-hant/configure_etcd.md">與 etcd 相關的設定</a>）。若您在未啟用驗證的情況下，將 Milvus 連線至外部 etcd 叢集，或在<code translate="no">etcd.auth.enabled</code> 仍維持為<code translate="no">true</code> 的情況下清除憑證，啟動將失敗或發生驚慌錯誤，並顯示：</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>要解決此問題：</p>
<ul>
<li>若您的外部 etcd 叢集未強制執行身份驗證，請在<code translate="no">user.yaml</code> 或<code translate="no">milvus.yaml</code> 中設定<code translate="no">etcd.auth.enabled: false</code> 。</li>
<li>若您的外部 etcd 叢集強制執行身份驗證，請將<code translate="no">etcd.auth.userName</code> 與<code translate="no">etcd.auth.password</code> 的值設定為一致（或設定環境變數<code translate="no">etcd_auth_userName</code> 與<code translate="no">etcd_auth_password</code> 為一致）。</li>
<li>內嵌式 etcd（<code translate="no">etcd.use.embed: true</code> ）不支援身份驗證；當內嵌式 etcd 處於活躍狀態時，Milvus 會自動停用<code translate="no">etcd.auth.enabled</code> 並記錄警告日誌。</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Woodpecker WAL 與 StreamingNode 相關問題<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x 採用<a href="/docs/zh-hant/woodpecker.md">Woodpecker</a>作為預寫日誌（WAL）的預設雲原生解決方案，並透過<code translate="no">streamingNode</code> 提供追加寫入與尾部讀取服務。有關架構與參數的詳細資訊，請參閱《<a href="/docs/zh-hant/mqtype-overview.md">訊息佇列概覽</a>》及與<a href="/docs/zh-hant/configure_streamingnode.md">streamingNode 相關的《配置說明》</a>。</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">叢集模式下 Woodpecker 本地儲存被拒絕<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>分散式（叢集）部署無法在節點間共用本機檔案系統。若使用<code translate="no">woodpecker.storage.type: local</code> 啟動叢集部署，系統會在啟動時發生驚慌錯誤，並顯示：</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>要解決此錯誤：</p>
<ul>
<li>請將分散式部署的設定改為<code translate="no">woodpecker.storage.type: minio</code> （預設，由 S3/MinIO 物件儲存支援）或<code translate="no">woodpecker.storage.type: service</code> （專用的 Woodpecker 日誌儲存 pod）。</li>
<li>對於使用<code translate="no">woodpecker.storage.type: local</code> 的獨立部署，請在啟動前保留<code translate="no">woodpecker.storage.rootPath: default</code> （該路徑會解析為<code translate="no">&lt;localStorage.path&gt;/wp</code> ）或預先建立任何自訂目錄。</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpecker 寫入超時與訊息大小限制<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>若在 WAL 追加過程中發生寫入超時或失敗：</p>
<ul>
<li>請檢查客戶端側的群組提交限制：<code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> （預設值為<code translate="no">2000000</code> 位元組 / 2 MB）限制單個合併 WAL 追加批次總載荷大小，而<code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> （預設值為<code translate="no">1000</code> ）則限制該批次可包含的追加次數。一旦任一限制達到上限，該批次將作為單一請求進行沖洗。</li>
<li>在服務模式下，請檢查 Woodpecker 日誌儲存庫 Pod 的健康狀態、etcd 的可達性（<code translate="no">woodpecker.meta.type: etcd</code> ）以及客戶端超時設定（<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code> ，預設值<code translate="no">2s</code> ；<code translate="no">woodpecker.client.quorum.selectNodesTimeout</code> ，預設值<code translate="no">2s</code> ；<code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code> ，預設值<code translate="no">3</code> ）。</li>
<li>若儲存空間持續增長或壓縮作業失敗，請檢查日誌儲存區的壓縮壓力（<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code> ，預設值<code translate="no">300s</code> ；<code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code> ，預設值<code translate="no">0.7</code> ）。</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">StreamingNode 連線及時間標記停滯<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>出現代碼<code translate="no">11</code> （<code translate="no">time tick long delay</code> ）或<code translate="no">505</code> （<code translate="no">channel tsafe stalled</code> ）等錯誤，表示<code translate="no">streamingNode</code> 無法向 WAL 追加資料或推進通道時間戳記：</p>
<ol>
<li>檢查<code translate="no">streamingNode</code> 的 pod 日誌，並確認 Proxy 和 QueryNode pod 能否連通至<code translate="no">22222</code> （<code translate="no">streamingNode.port</code> ）埠。</li>
<li>請確認 gRPC 訊息限制（<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> 和<code translate="no">streamingNode.grpc.serverMaxSendSize</code> ，兩者預設值皆為<code translate="no">268435456</code> 位元組 / 256 MiB）是否符合您的工作負載及 Proxy 設定。</li>
<li>請在日誌中檢查 WAL 平衡器的運作狀態，並檢視<code translate="no">streaming.walBalancer.*</code> 參數（請參閱<a href="/docs/zh-hant/configure_streaming.md">與串流相關的配置</a>）。</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">記憶體、OOM 及 mmap 調校<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>當載入的集合超過 QueryNode 或 DataNode 的可用 RAM 時，會發生記憶體不足導致的終止（Kubernetes 中的<code translate="no">OOMKilled</code> ）、錯誤代碼<code translate="no">3</code> （<code translate="no">memory limit exceeded</code> ）或錯誤代碼<code translate="no">605</code> （<code translate="no">segment request resource failed</code> ）。</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">啟用記憶體映射 (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">queryNode.mmap.vectorField</code> 和<code translate="no">queryNode.mmap.jsonShredding</code> 的預設值為<code translate="no">true</code> ，而<code translate="no">queryNode.mmap.vectorIndex</code> 、<code translate="no">queryNode.mmap.scalarField</code> 、<code translate="no">queryNode.mmap.scalarIndex</code> 以及<code translate="no">queryNode.mmap.growingMmapEnabled</code> 的預設值則為<code translate="no">false</code> （請參閱<a href="/docs/zh-hant/configure_querynode.md">與 queryNode 相關的設定以及</a> <a href="/docs/zh-hant/mmap.md">「使用 mmap</a>」）。</p>
<p>若要降低 QueryNode 的 RAM 消耗：</p>
<ul>
<li>在<code translate="no">milvus.yaml</code> 中為其他資料類型啟用 mmap（或透過集合屬性針對每個集合／欄位進行設定）：
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> （此舉可減少成長區段的 RAM 佔用，但會導致未封存資料的查詢延遲增加）</li>
</ul></li>
<li>啟用 mmap 時，請監控 QueryNode 上的本地磁碟容量：<code translate="no">queryNode.maxDiskUsagePercentage</code> 的預設值為<code translate="no">95</code> ，而<code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> 的預設值為<code translate="no">50</code> 。</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">配額與記憶體保護拒絕<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>在 Milvus 3.0 中，<code translate="no">quotaAndLimits.enabled</code> 與<code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> 的預設值皆為<code translate="no">true</code> （請參閱與<a href="/docs/zh-hant/configure_quotaandlimits.md">quotaAndLimits 相關的設定</a>）：</p>
<ul>
<li>當 DataNode 或 QueryNode 的記憶體使用率超過<code translate="no">0.85</code> （<code translate="no">dataNodeMemoryLowWaterLevel</code> /<code translate="no">queryNodeMemoryLowWaterLevel</code> ）時，寫入操作將受到限流；若超過<code translate="no">0.95</code> （<code translate="no">dataNodeMemoryHighWaterLevel</code> /<code translate="no">queryNodeMemoryHighWaterLevel</code> ），則會以代碼<code translate="no">3</code> 或<code translate="no">9</code> 拒絕該請求。</li>
<li>單一插入或更新（upsert）請求若大於<code translate="no">quotaAndLimits.limits.maxInsertSize</code> （預設值為<code translate="no">-1</code> ，意即無大小限制；請參閱<a href="/docs/zh-hant/configure_quotaandlimits.md">quotaAndLimits 相關設定</a>）或<code translate="no">proxy.grpc.serverMaxRecvSize</code> （預設值為<code translate="no">134217728</code> 位元組 / 128 MiB；請參閱<a href="/docs/zh-hant/configure_proxy.md">proxy 相關設定</a>），將被拒絕。 在預設的 Milvus 3.0 部署中，<code translate="no">proxy.grpc.serverMaxRecvSize</code> 是每筆請求的實際上限。請將大型上傳檔案拆分為較小的批次，或使用批量匯入功能。</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">驗證與 RBAC 問題<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>有關設定詳情，請參閱《<a href="/docs/zh-hant/authenticate.md">驗證使用者存取權限</a>》與《<a href="/docs/zh-hant/rbac.md">啟用 RBAC</a>》。</p>
<ul>
<li><strong>客戶端請求因代碼<code translate="no">1400</code> (<code translate="no">not authenticated</code>) 或<code translate="no">1800</code> (<code translate="no">user hasn't authenticated</code>) 而失敗：</strong>當<code translate="no">common.security.authorizationEnabled</code> 設定為<code translate="no">true</code> （預設值<code translate="no">false</code> ；請參閱<a href="/docs/zh-hant/configure_common.md">常見相關設定</a>）時，請在初始化<code translate="no">MilvusClient</code> 時提供有效的<code translate="no">token</code> (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>)。內建的 root 密碼預設為<code translate="no">common.security.defaultRootPassword</code> (<code translate="no">Milvus</code>)，直到進行密碼輪替為止。</li>
<li><strong>客戶端請求失敗，錯誤代碼為<code translate="no">1401</code> (<code translate="no">privilege not permitted</code>)：</strong>請確認該使用者是否已被指派具備所需叢集、資料庫或集合權限的角色。若依賴公開角色的授權，請檢查<code translate="no">common.security.enablePublicPrivilege</code> (預設為<code translate="no">true</code>)。</li>
<li><strong>埠<code translate="no">9091</code> 上的管理端點回傳<code translate="no">401</code> 或<code translate="no">403</code> ：</strong>當<code translate="no">common.security.adminAuthEnabled</code> 設定為<code translate="no">true</code> （預設為<code translate="no">false</code> ）時，<code translate="no">/management/*</code> 、<code translate="no">/log/level</code> 、<code translate="no">/eventlog</code> 、<code translate="no">/debug/pprof/*</code> 以及網頁控制台均需使用 HTTP 基本驗證（格式為<code translate="no">root</code> ），且未包含<code translate="no">Origin</code> 或 Fetch Metadata 標頭的請求必須包含<code translate="no">X-Milvus-Admin-Request: true</code> 。</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">執行階段問題<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>執行期間發生的錯誤可能會導致查詢效能下降或服務中斷。在進行叢集變更之前：</p>
<ol>
<li>請確認 Milvus 伺服器與您的 SDK 客戶端之間的版本相容性。</li>
<li>請透過<a href="/docs/zh-hant/milvus-webui.md">Milvus WebUI</a>或<a href="/docs/zh-hant/birdwatcher_overview.md">Birdwatcher</a> 檢查叢集與元件的狀態。</li>
<li>檢查協調器與工作節點的日誌，以確認是否出現節點離線（<code translate="no">902</code> ）、通道不可用（<code translate="no">503</code> ）或磁碟空間限制（<code translate="no">7</code> ）等錯誤。</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API 問題<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API 錯誤發生於您的客戶端與 Milvus Proxy 之間的 RPC 或 RESTful 呼叫過程中，並會以同步或非同步方式返回。</p>
<p>在<code translate="no">pymilvus</code> 中，<code translate="no">MilvusException</code> 會直接從伺服器<code translate="no">Status</code> 擷取三個欄位：</p>
<ul>
<li><code translate="no">e.code</code>：數值型 Milvus 錯誤代碼（請參閱「<a href="#common-error-codes">常見錯誤代碼</a>」）。</li>
<li><code translate="no">e.is_input_error</code>:<code translate="no">True</code> — 當伺服器將失敗歸因於「呼叫者輸入無效」時（請修正請求內容，而非重新嘗試）。</li>
<li><code translate="no">e.retriable</code>：<code translate="no">True</code> ，此時若採用退避策略重新嘗試相同請求，可能會成功。</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">etcd 當機問題<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd Pod 處於待處理狀態<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>etcd 叢集預設使用 PVC。請確保您的 Kubernetes 叢集中已預先配置有效的<code translate="no">StorageClass</code> ，且卷宗能夠成功綁定。</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd Pod 當機<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>當 etcd Pod 因<code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> 而當機時，請登入該 Pod 並刪除<code translate="no">/bitnami/etcd/data/member_id</code> 檔案。</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. 當<code translate="no">etcd-0</code> 仍在運行時，多個 Pod 持續發生當機<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>若多個 etcd Pod 持續當機，而<code translate="no">etcd-0</code> 仍處於正常狀態，請執行以下指令：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. 所有 Pod 皆發生當機<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>當所有 etcd Pod 皆發生當機時，請複製<code translate="no">/bitnami/etcd/data/member/snap/db</code> 檔案，並使用 <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> 來檢視並備份資料庫。</p>
<p>所有 Milvus 元資料皆儲存於<code translate="no">key</code> 儲存桶中。請備份此儲存桶中的資料（<code translate="no">by-dev/meta/session</code> 前綴下的鍵無需備份），並重置 StatefulSet：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO 與物件儲存連線<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>物件儲存錯誤通常會以代碼<code translate="no">1001</code> (<code translate="no">IO failed</code>)、<code translate="no">1005</code> (<code translate="no">permission denied</code>)、<code translate="no">1006</code> (<code translate="no">bucket not found</code>) 或<code translate="no">1007</code> (<code translate="no">invalid credentials</code>) 呈現。請檢查<code translate="no">milvus.yaml</code> 中的以下設定（請參閱<a href="/docs/zh-hant/configure_minio.md">與 MinIO 相關的設定</a>）：</p>
<ul>
<li><strong><code translate="no">minio.address</code> 以及<code translate="no">minio.port</code> ：</strong> <code translate="no">minio.address</code> 的預設值為<code translate="no">localhost:9000</code> （可由<code translate="no">MINIO_ADDRESS</code> 環境變數覆寫）。請從每個 DataNode、QueryNode 和 StreamingNode 容器中驗證 DNS 解析及埠通達性。</li>
<li><strong>憑證與 IAM：</strong>驗證<code translate="no">minio.accessKeyID</code> /<code translate="no">minio.secretAccessKey</code> （或<code translate="no">MINIO_ACCESS_KEY_ID</code> /<code translate="no">MINIO_SECRET_ACCESS_KEY</code> ），或設定<code translate="no">minio.useIAM: true</code> 並搭配相應的<code translate="no">minio.cloudProvider</code> （<code translate="no">aws</code> 、<code translate="no">gcp</code> 或<code translate="no">aliyun</code> ）。</li>
<li><strong>TLS 與儲存桶：</strong>請確認<code translate="no">minio.useSSL</code> （預設為<code translate="no">false</code> ）與<code translate="no">minio.ssl.tlsCACert</code> 是否與您的物件儲存端點相符，並驗證<code translate="no">minio.bucketName</code> （預設為<code translate="no">a-bucket</code> ）是否存在，且已配置的憑證可對其進行寫入。</li>
<li><strong>超時：</strong>若在高延遲情況下，大型區段上傳或<code translate="no">ListObjects</code> 呼叫發生超時，請檢查<code translate="no">minio.requestTimeoutMs</code> （預設值為<code translate="no">10000</code> ms）。</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">常見錯誤代碼<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>下表列出經由<code translate="no">pkg/util/merr/errors.go</code> 驗證的 Milvus 3.0 伺服器常見錯誤代碼。請使用<code translate="no">retriable</code> 和<code translate="no">is_input_error</code> 來決定是否應採用退避策略重試，或是修正請求／設定：</p>
<table>
<thead>
<tr><th style="text-align:right">代碼</th><th>錯誤名稱</th><th style="text-align:center">可重試</th><th>原因與建議處理方式</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">否</td><td>操作已成功完成。</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">是</td><td>服務仍在初始化中；請等待就緒探測並重試。</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">是</td><td>目標元件暫時無法連線；請檢查 Pod 狀態並重試。</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">否</td><td>DataNode 或 QueryNode 的記憶體限制已超出；請啟用 mmap、釋放未使用的集合，或擴展記憶體。</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">是</td><td>並發請求佇列已滿；請對客戶端實施退避機制，或擴展 Proxy/QueryNode 的複本數量。</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">否</td><td>超過磁碟配額或本機磁碟限制；請檢查<code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> 及本機磁碟空間。</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">是</td><td>請求因配額／速率限制器而受限；請暫停並檢查<code translate="no">quotaAndLimits.*</code> 的設定。</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">否</td><td>已達到硬配額或強制拒絕限制（例如記憶體高水位線或磁碟配額）；請檢查<code translate="no">quotaAndLimits.*</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">否</td><td>WAL 時間戳延遲超過<code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> （預設值為<code translate="no">1200</code> 秒）；請檢查 Woodpecker/MQ 及 StreamingNode 的運作狀態。</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">是</td><td>叢集資源不足以執行所請求的操作；請擴展工作節點，或在負載降低後重試。</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">否</td><td>所選資料庫中不存在該集合；請驗證集合名稱與資料庫名稱。</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">否</td><td>集合尚未載入記憶體中；請在搜尋或查詢前呼叫 `<code translate="no">load_collection()</code> `。</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">否</td><td>超出集合數量限制；請刪除未使用的集合或調整限制。</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">是</td><td>集合載入仍在進行中或部分功能受限；請等待載入完成後再試。</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">否</td><td>模式定義無效（例如超過<code translate="no">proxy.maxFieldNum</code> 的預設值<code translate="no">256</code> 或<code translate="no">proxy.maxVectorFieldNum</code> 的預設值<code translate="no">10</code> ）。</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">否</td><td>輸入資料與集合模式不符；請調整欄位名稱、類型及維度。</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">否</td><td>該分區在集合中不存在；請驗證分區名稱。</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">否</td><td>指定的資源群組不存在；請建立該資源群組或檢查名稱。</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">否</td><td>StreamingNode/QueryNode 上的通道不可用；請檢查 StreamingNode 和 WAL 的運作狀態。</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">是</td><td>通道<code translate="no">tSafe</code> 停止推進；檢查 StreamingNode 及 WAL 消耗延遲。</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">否</td><td>QueryNode 無法載入某個區段；請檢查 QueryNode 日誌，確認是否存在物件儲存或索引損毀錯誤。</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">否</td><td>QueryNode 缺乏載入區段所需的記憶體、磁碟或 GPU 資源；請啟用 mmap 或增加容量。</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">否</td><td>所請求的索引不存在；請在載入或描述該索引之前先建立該索引。</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">否</td><td>目標資料庫不存在；請驗證<code translate="no">db_name</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">否</td><td>工作節點已離線；請檢查 Pod 重啟狀況、OOM 事件以及 etcd 連線狀態。</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">否</td><td>物件儲存 I/O 失敗；請檢查 MinIO/S3 連線狀態及<code translate="no">minio.*</code> 設定。</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">否</td><td>物件儲存存取遭拒絕；請檢查儲存桶政策、IAM 角色或憑證。</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">否</td><td>所設定的<code translate="no">minio.bucketName</code> 不存在；請建立該儲存桶或修正<code translate="no">minio.bucketName</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">否</td><td>物件儲存拒絕了憑證；請驗證<code translate="no">minio.accessKeyID</code> 及<code translate="no">minio.secretAccessKey</code> 。</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">否</td><td>單一有效載荷超過儲存/請求限制；請減少批次大小。</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">否</td><td>一個或多個請求參數無效；請檢查錯誤訊息以確認問題所在的欄位。</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">否單一有效載荷超過儲存/請求限制；請減少批次大小。否一個或多個請求</td><td>缺少必填的請求參數。</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">否</td><td>請求或批次超過大小限制（例如<code translate="no">quotaAndLimits.limits.maxInsertSize</code> ，預設值為<code translate="no">-1</code> 表示無限制，或<code translate="no">proxy.grpc.serverMaxRecvSize</code> ，預設值為 128 MiB）；請將請求拆分為較小的批次。</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">否</td><td>客戶端未經身份驗證；請提供有效的<code translate="no">token</code> 憑證。</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">否該用戶未通過驗證；請提供有效的 xml-ph-0000@deepl.internal 憑證。</td><td>已驗證的使用者缺乏執行此操作所需的 RBAC 權限。</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">否</td><td>集合架構中不存在所引用的欄位。</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">否</td><td>RESTful API 請求缺少有效的驗證憑證。</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">否</td><td>由於輸入檔案格式不正確或架構不符，批次匯入失敗；請檢查匯入工作詳情。</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">否</td><td>伺服器端批次匯入協調或儲存失敗；請檢查 DataCoord/DataNode 日誌及物件儲存狀態。</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">否</td><td>內建或外部函式執行器（BM25、嵌入式、重新排序、分析器或 PyUDF）發生錯誤；請檢查函式提供者的憑證及日誌。</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">否</td><td>請求上下文遭客戶端或上游代理伺服器取消。</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">否</td><td>請求超過了時限（<code translate="no">context.DeadlineExceeded</code> ）；在重試前，請增加客戶端超時設定或調查伺服器延遲。</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">取得更多協助<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>若您仍需協助解決問題：</p>
<ul>
<li>請加入<a href="https://discord.com/invite/8uyFbECzPX">Milvus Discord 頻道，</a>向社群及 Milvus 團隊尋求協助。</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">請</a>在 GitHub 上<a href="https://github.com/milvus-io/milvus/issues/new/choose">提交問題</a>，並附上您的 Milvus 版本、部署模式、錯誤代碼及相關日誌。</li>
</ul>
