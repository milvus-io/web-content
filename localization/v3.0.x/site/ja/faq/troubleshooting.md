---
id: troubleshooting.md
summary: >-
  Milvus 3.0 の起動、Woodpecker WAL、StreamingNode、メモリ/mmap、RBAC、etcd、MinIO、および API
  に関する一般的なエラーを診断し、解決します。
title: トラブルシューティング
---
<h1 id="Troubleshooting" class="common-anchor-header">トラブルシューティング<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>このページでは、Milvusのデプロイおよび運用時に発生する一般的な問題と、診断コマンド、検証済みの設定キー、およびエラーコードの参照情報を一覧で示します。このページに記載されている問題は、以下のカテゴリに分類されます：</p>
<ul>
<li><a href="#boot-issues">起動に関する問題</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Woodpecker WALおよびStreamingNodeに関する問題</a></li>
<li><a href="#memory-oom-and-mmap-tuning">メモリ、OOM、およびmmapのチューニング</a></li>
<li><a href="#authentication-and-rbac-issues">認証およびRBACに関する問題</a></li>
<li><a href="#runtime-issues">実行時の問題</a></li>
<li><a href="#api-issues">APIに関する問題</a></li>
<li><a href="#etcd-crash-issues">etcd のクラッシュに関する問題</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO およびオブジェクトストレージとの接続性</a></li>
<li><a href="#common-error-codes">一般的なエラーコード</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">起動に関する問題<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>起動エラーは通常、致命的なものであり、初期化中にMilvusコンテナまたはポッドが終了する原因となります。まず、起動ログを確認してください:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">非rootコンテナボリュームの権限<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0のコンテナイメージは、非rootユーザー<code translate="no">milvus:milvus</code> として実行され、ローカル状態を<code translate="no">/var/lib/milvus</code> （<code translate="no">localStorage.path</code> を含む。デフォルトでは<code translate="no">/var/lib/milvus/data/</code> ）に書き込みます。バインドマウントされたホストディレクトリまたはPersistentVolumeの所有者が<code translate="no">root</code> であり、かつコンテナユーザーに書き込みアクセス権がない場合、起動は<code translate="no">permission denied</code> エラーで失敗します。</p>
<p>ボリュームの権限エラーを解決するには：</p>
<ol>
<li><p>Dockerのバインドマウントの場合、Milvusを起動する前に、ホストのデータディレクトリに対して所有権または書き込み権限を付与してください:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>KubernetesのHelmデプロイメントの場合、<code translate="no">values.yaml</code> で<code translate="no">securityContext.fsGroup</code> （およびクラスターポリシーで必要とされる場合は<code translate="no">runAsUser</code> /<code translate="no">runAsGroup</code> ）を設定し、マウントされたPersistentVolumeが<code translate="no">milvus</code> プロセスから書き込み可能になるようにします。</p></li>
<li><p><code translate="no">localStorage.path</code> が<strong>絶対</strong>ファイルシステムパスであることを確認してください（<a href="/docs/ja/configure_localstorage.md">localStorage 関連の設定を</a>参照）。<code translate="no">localStorage.path</code> が空または相対パスである場合、Milvus は起動を拒否します。</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">起動時のetcd認証の不一致<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 では、<code translate="no">etcd.auth.enabled</code> のデフォルト値は<code translate="no">true</code> であり、<code translate="no">etcd.auth.userName</code> および<code translate="no">etcd.auth.password</code> のデフォルト値は<code translate="no">etcdadmin</code> です（<a href="/docs/ja/configure_etcd.md">etcd 関連の設定を</a>参照）。認証を有効にしていない外部 etcd クラスタに対して Milvus を実行した場合、または<code translate="no">etcd.auth.enabled</code> が<code translate="no">true</code> のままである状態で認証情報をクリアした場合、起動に失敗するか、以下のエラーでパニックが発生します：</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>この問題を解決するには：</p>
<ul>
<li>外部の etcd クラスタで認証が強制されていない場合は、<code translate="no">user.yaml</code> または<code translate="no">milvus.yaml</code> 内の<code translate="no">etcd.auth.enabled: false</code> を設定してください。</li>
<li>外部の etcd クラスタで認証が強制されている場合は、<code translate="no">etcd.auth.userName</code> と<code translate="no">etcd.auth.password</code> の値を一致させるように設定してください（または、環境変数<code translate="no">etcd_auth_userName</code> および<code translate="no">etcd_auth_password</code> を設定してください）。</li>
<li>組み込みの etcd (<code translate="no">etcd.use.embed: true</code>) は認証をサポートしていません。組み込みの etcd がアクティブな場合、Milvus は警告ログを出力して<code translate="no">etcd.auth.enabled</code> を自動的に無効にします。</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Woodpecker WAL および StreamingNode に関する問題<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x では、デフォルトのクラウドネイティブ書き込み先行ログ（WAL）として<a href="/docs/ja/woodpecker.md">Woodpecker</a>を使用し、<code translate="no">streamingNode</code> を使用して追加処理および末尾読み取りを行います。アーキテクチャおよびパラメータの詳細については、「<a href="/docs/ja/mqtype-overview.md">メッセージキューの概要</a>」および<a href="/docs/ja/configure_streamingnode.md">streamingNode 関連の設定を</a>参照してください。</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">クラスタモードでのWoodpeckerローカルストレージの使用不可<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>分散（クラスタ）展開では、ノード間でローカルファイルシステムを共有することはできません。<code translate="no">woodpecker.storage.type: local</code> を使用してクラスタ展開を開始すると、起動時に以下のエラーが発生し、パニック状態になります。</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>このエラーを修正するには：</p>
<ul>
<li>分散デプロイメントでは、<code translate="no">woodpecker.storage.type: minio</code> （デフォルト、S3/MinIOオブジェクトストレージをバックエンドとする）または<code translate="no">woodpecker.storage.type: service</code> （専用のWoodpeckerログストアポッド）を設定してください。</li>
<li><code translate="no">woodpecker.storage.type: local</code> を使用するスタンドアロン展開の場合は、<code translate="no">woodpecker.storage.rootPath: default</code> （<code translate="no">&lt;localStorage.path&gt;/wp</code> に解決されます）をそのままにしておくか、起動前に任意のカスタムディレクトリを事前に作成してください。</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpeckerの書き込みタイムアウトとメッセージサイズ制限<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>WALへの追加中に書き込みがタイムアウトまたは失敗した場合：</p>
<ul>
<li>クライアント側のグループコミット制限を確認してください：<code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> （デフォルト：<code translate="no">2000000</code> バイト／2 MB）は、1つの結合されたWAL追加バッチの総ペイロードを制限し、<code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> （デフォルト：<code translate="no">1000</code> ）は、そのバッチに含まれる追加操作の数を制限します。いずれかの制限に達すると、バッチは1つのリクエストとしてフラッシュされます。</li>
<li>サービスモードでは、Woodpecker ログストア ポッドのヘルス状態、etcd への到達可能性 (<code translate="no">woodpecker.meta.type: etcd</code>)、およびクライアントのタイムアウト設定 (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code> 、デフォルト<code translate="no">2s</code>;<code translate="no">woodpecker.client.quorum.selectNodesTimeout</code> 、デフォルト<code translate="no">2s</code>;<code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code> 、デフォルト<code translate="no">3</code>) を確認してください。</li>
<li>ストレージ容量が増加したり、コンパクションが失敗したりした場合は、ログストアのコンパクション圧力を確認してください（<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code> 、デフォルト<code translate="no">300s</code>;<code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code> 、デフォルト<code translate="no">0.7</code> ）。</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">StreamingNodeの接続およびタイムティックによる停止<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>コード<code translate="no">11</code> (<code translate="no">time tick long delay</code>) や<code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) などのエラーは、<code translate="no">streamingNode</code> がWALへの書き込みやチャネルのタイムスタンプの更新ができないことを示しています:</p>
<ol>
<li><code translate="no">streamingNode</code> のポッドログを確認し、ポート<code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) がProxyおよびQueryNodeポッドから到達可能であることを確認してください。</li>
<li>gRPCメッセージの制限（<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> および<code translate="no">streamingNode.grpc.serverMaxSendSize</code> 、いずれもデフォルトは<code translate="no">268435456</code> バイト / 256 MiB）が、ワークロードおよびProxyの設定と一致していることを確認してください。</li>
<li>ログで WAL バランサーの健全性を確認し、<code translate="no">streaming.walBalancer.*</code> パラメータを確認してください（<a href="/docs/ja/configure_streaming.md">ストリーミング関連の構成を</a>参照）。</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">メモリ、OOM、およびmmapのチューニング<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>メモリ不足による強制終了（Kubernetes の<code translate="no">OOMKilled</code> ）、エラーコード<code translate="no">3</code> (<code translate="no">memory limit exceeded</code>)、またはエラーコード<code translate="no">605</code> (<code translate="no">segment request resource failed</code>) は、読み込まれたコレクションが利用可能な QueryNode または DataNode の RAM 容量を超えた場合に発生します。</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">メモリマッピング（mmap）を有効にする<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 では、<code translate="no">queryNode.mmap.vectorField</code> および<code translate="no">queryNode.mmap.jsonShredding</code> のデフォルト値は<code translate="no">true</code> であり、<code translate="no">queryNode.mmap.vectorIndex</code> 、<code translate="no">queryNode.mmap.scalarField</code> 、<code translate="no">queryNode.mmap.scalarIndex</code> 、および<code translate="no">queryNode.mmap.growingMmapEnabled</code> のデフォルト値は<code translate="no">false</code> です（<a href="/docs/ja/configure_querynode.md">queryNode 関連の設定</a>および<a href="/docs/ja/mmap.md">mmap の使用を</a>参照）。</p>
<p>QueryNodeのRAM消費量を削減するには：</p>
<ul>
<li><code translate="no">milvus.yaml</code> で、追加のデータ型に対してmmapを有効にします（または、コレクションプロパティを介してコレクションごと/フィールドごとに設定します）：
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> （これにより、growing-segmentのRAM使用量は削減されますが、その代償として、unsealedデータに対するクエリのレイテンシが高くなります）</li>
</ul></li>
<li>mmapが有効な場合、QueryNode上のローカルディスク容量を監視してください：<code translate="no">queryNode.maxDiskUsagePercentage</code> のデフォルト値は<code translate="no">95</code> 、<code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> のデフォルト値は<code translate="no">50</code> です。</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">クォータおよびメモリ保護による拒否<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0 では、<code translate="no">quotaAndLimits.enabled</code> および<code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> のデフォルト値は<code translate="no">true</code> です（<a href="/docs/ja/configure_quotaandlimits.md">quotaAndLimits 関連の設定を</a>参照）：</p>
<ul>
<li>DataNode または QueryNode のメモリ使用率が<code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> /<code translate="no">queryNodeMemoryLowWaterLevel</code>) を超えると、書き込みがスロットリングされ、<code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> /<code translate="no">queryNodeMemoryHighWaterLevel</code>) を超えると、コード<code translate="no">3</code> または<code translate="no">9</code> で拒否されます。</li>
<li><code translate="no">quotaAndLimits.limits.maxInsertSize</code> （デフォルトは<code translate="no">-1</code> 、つまりサイズ制限なし。<a href="/docs/ja/configure_quotaandlimits.md">quotaAndLimits関連の設定を</a>参照）または<code translate="no">proxy.grpc.serverMaxRecvSize</code> （デフォルトは<code translate="no">134217728</code> バイト／128 MiB。<a href="/docs/ja/configure_proxy.md">プロキシ関連の設定を</a>参照）を超える単一の挿入またはアップサートリクエストは拒否されます。 Milvus 3.0のデフォルトのデプロイ環境では、<code translate="no">proxy.grpc.serverMaxRecvSize</code> がリクエストごとの実質的な上限となります。大容量のアップロードは、より小さなバッチに分割するか、一括インポート機能をご利用ください。</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">認証およびRBACに関する問題<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>設定の詳細については、「<a href="/docs/ja/authenticate.md">ユーザーアクセスの認証</a>」および「<a href="/docs/ja/rbac.md">RBACの有効化</a>」を参照してください。</p>
<ul>
<li><strong>クライアントのリクエストが、コード<code translate="no">1400</code> (<code translate="no">not authenticated</code>) または<code translate="no">1800</code> (<code translate="no">user hasn't authenticated</code>) で失敗する場合：</strong> <code translate="no">common.security.authorizationEnabled</code> が<code translate="no">true</code> (デフォルト<code translate="no">false</code>;<a href="/docs/ja/configure_common.md">一般的な設定を</a>参照) の場合は、<code translate="no">MilvusClient</code> を初期化する際に有効な<code translate="no">token</code> (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) を指定してください。組み込みの root パスワードは、ローテーションが行われるまでデフォルトで<code translate="no">common.security.defaultRootPassword</code> (<code translate="no">Milvus</code>) になります。</li>
<li><strong>クライアントのリクエストがコード<code translate="no">1401</code> （<code translate="no">privilege not permitted</code> ）で失敗する場合：</strong>ユーザーに必要なクラスタ、データベース、またはコレクションの権限を持つロールが割り当てられていることを確認してください<strong>。</strong>パブリックロールの権限付与に依存している場合は、<code translate="no">common.security.enablePublicPrivilege</code> （デフォルト：<code translate="no">true</code> ）を確認してください。</li>
<li><strong>ポート<code translate="no">9091</code> 上の管理エンドポイントが<code translate="no">401</code> または<code translate="no">403</code> を返す場合：</strong> <code translate="no">common.security.adminAuthEnabled</code> が<code translate="no">true</code> （デフォルトは<code translate="no">false</code> ）に設定されている場合、<code translate="no">/management/*</code> 、<code translate="no">/log/level</code> 、<code translate="no">/eventlog</code> 、<code translate="no">/debug/pprof/*</code> 、および Web コンソールでは、<code translate="no">root</code> 形式の HTTP 基本認証が必要となります。また、<code translate="no">Origin</code> または Fetch Metadata ヘッダーを含まないリクエストには、<code translate="no">X-Milvus-Admin-Request: true</code> を必ず含める必要があります。</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">実行時の問題<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>実行時に発生するエラーは、クエリのパフォーマンス低下やサービスの中断を引き起こす可能性があります。クラスタの変更を行う前に：</p>
<ol>
<li>MilvusサーバーとSDKクライアント間のバージョン互換性を確認してください。</li>
<li><a href="/docs/ja/milvus-webui.md">Milvus WebUI</a>または<a href="/docs/ja/birdwatcher_overview.md">Birdwatcher</a> を使用して、クラスタおよびコンポーネントのステータスを確認してください。</li>
<li>コーディネーターおよびワーカーのログを調べて、ノードのオフライン（<code translate="no">902</code> ）、チャネルが利用できない（<code translate="no">503</code> ）、またはディスク制限（<code translate="no">7</code> ）のエラーがないか確認してください。</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API の問題<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API エラーは、クライアントと Milvus Proxy 間の RPC または RESTful 呼び出し中に発生し、同期または非同期で返されます。</p>
<p><code translate="no">pymilvus</code> において、<code translate="no">MilvusException</code> はサーバー<code translate="no">Status</code> から直接 3 つのフィールドを公開します：</p>
<ul>
<li><code translate="no">e.code</code>: 数値の Milvus エラーコード（「<a href="#common-error-codes">一般的なエラーコード</a>」を参照）。</li>
<li><code translate="no">e.is_input_error</code>: サーバーが失敗の原因を「無効な呼び出し元入力」と判定した場合（<code translate="no">True</code> ）。（リトライするのではなく、リクエストを修正してください）。</li>
<li><code translate="no">e.retriable</code>: バックオフを適用して同じリクエストを再試行すると成功する可能性がある場合（<code translate="no">True</code> ）。</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">etcdのクラッシュに関する問題<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd ポッドが保留中<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>etcd クラスタはデフォルトで PVC を使用します。Kubernetes クラスタに有効な<code translate="no">StorageClass</code> が事前に設定されており、ボリュームのバインドが可能であることを確認してください。</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd ポッドのクラッシュ<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> が発生した状態で etcd ポッドがクラッシュした場合は、ポッドにログインし、<code translate="no">/bitnami/etcd/data/member_id</code> ファイルを削除してください。</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3.<code translate="no">etcd-0</code> が稼働しているにもかかわらず、複数のポッドが繰り返しクラッシュする場合<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">etcd-0</code> が正常な状態のままで、複数のetcdポッドが繰り返しクラッシュする場合は、以下のコマンドを実行してください：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. すべてのポッドがクラッシュする場合<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>すべての etcd ポッドがクラッシュした場合は、<code translate="no">/bitnami/etcd/data/member/snap/db</code> ファイルをコピーし、 <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> を使用してデータベースを確認およびバックアップしてください。</p>
<p>Milvusのメタデータはすべて<code translate="no">key</code> バケットに格納されています。このバケット内のデータをバックアップし（<code translate="no">by-dev/meta/session</code> プレフィックス下のキーはバックアップする必要はありません）、StatefulSetをリセットしてください：</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO およびオブジェクトストレージとの接続<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>オブジェクトストレージのエラーは、通常、<code translate="no">1001</code> (<code translate="no">IO failed</code>)、<code translate="no">1005</code> (<code translate="no">permission denied</code>)、<code translate="no">1006</code> (<code translate="no">bucket not found</code>)、または<code translate="no">1007</code> (<code translate="no">invalid credentials</code>) といったコードとして表示されます。<code translate="no">milvus.yaml</code> 内の以下の設定を確認してください（<a href="/docs/ja/configure_minio.md">minio 関連の設定を</a>参照）：</p>
<ul>
<li><strong><code translate="no">minio.address</code> および<code translate="no">minio.port</code> ：</strong> <code translate="no">minio.address</code> のデフォルト値は<code translate="no">localhost:9000</code> です（<code translate="no">MINIO_ADDRESS</code> 環境変数によって上書きされます）。すべての DataNode、QueryNode、および StreamingNode ポッドから、DNS 解決とポートへの到達可能性を確認してください。</li>
<li><strong>認証情報とIAM：</strong> <code translate="no">minio.accessKeyID</code> /<code translate="no">minio.secretAccessKey</code> （または<code translate="no">MINIO_ACCESS_KEY_ID</code> /<code translate="no">MINIO_SECRET_ACCESS_KEY</code> ）を確認するか、<code translate="no">minio.useIAM: true</code> を、対応する<code translate="no">minio.cloudProvider</code> （<code translate="no">aws</code> 、<code translate="no">gcp</code> 、または<code translate="no">aliyun</code> ）で設定してください。</li>
<li><strong>TLS およびバケット：</strong> <code translate="no">minio.useSSL</code> （デフォルトは<code translate="no">false</code> ）および<code translate="no">minio.ssl.tlsCACert</code> がオブジェクトストアのエンドポイントと一致していることを確認し、<code translate="no">minio.bucketName</code> （デフォルトは<code translate="no">a-bucket</code> ）が存在し、設定された認証情報で書き込み可能であることを確認してください。</li>
<li><strong>タイムアウト：</strong>高遅延環境下で、大容量セグメントのアップロードや `<code translate="no">ListObjects</code> ` 呼び出しがタイムアウトする場合は、<code translate="no">minio.requestTimeoutMs</code> （デフォルト：<code translate="no">10000</code> ms）を確認してください。</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">一般的なエラーコード<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>以下の表は、<code translate="no">pkg/util/merr/errors.go</code> から確認された、Milvus 3.0 サーバーで頻繁に発生するエラーコードの一覧です。<code translate="no">retriable</code> および<code translate="no">is_input_error</code> を参照し、バックオフを適用して再試行するか、リクエストや設定を修正するかを判断してください:</p>
<table>
<thead>
<tr><th style="text-align:right">コード</th><th>エラー名</th><th style="text-align:center">再試行可能</th><th>原因と推奨される対処法</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">いいえ</td><td>操作は正常に完了しました。</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">はい</td><td>サービスの初期化がまだ進行中です。レディネス・プローブを待ってから再試行してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">はい</td><td>対象コンポーネントに一時的に接続できません。Pod の正常性を確認してから再試行してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">いいえ</td><td>DataNode または QueryNode でメモリ制限を超過しています。mmap を有効にするか、未使用のコレクションを解放するか、メモリをスケールアップしてください。</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">はい</td><td>同時リクエストキューが満杯です。クライアントのバックオフを適用するか、Proxy/QueryNode のレプリカをスケールアップしてください。</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">いいえ</td><td>ディスククォータまたはローカルディスクの制限を超えました。<code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> およびローカルボリュームの空き容量を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">はい</td><td>クォータ／レートリミタによってリクエストが制限されています。バックオフを行い、<code translate="no">quotaAndLimits.*</code> の設定を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">いいえハードクォータまたは強制拒否の制限に達しました（例：メモリのハイウォーターマークやディスクク</td><td>ハードクォータまたは強制拒否の制限に達しました（例：メモリのハイウォーターマークやディスククォータ）。<code translate="no">quotaAndLimits.*</code> を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">いいえ</td><td>WAL タイムティック遅延が<code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> を超えました（デフォルトは<code translate="no">1200</code> 秒）。Woodpecker/MQ および StreamingNode の正常性を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">はい</td><td>要求された操作を行うためのクラスタリソースが不足しています。ワーカーノードをスケールアップするか、負荷が低下してから再試行してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">いいえ選択したデータベースにコレクションが存在しません。コレクション名とデータベース名を確認してください。</td><td>選択したデータベースにコレクションが存在しません。コレクション名とデータベース名を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">いいえ</td><td>コレクションがメモリに読み込まれていません。検索またはクエリを実行する前に、<code translate="no">load_collection()</code> を呼び出してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">いいえ</td><td>コレクション数の制限を超えています。使用していないコレクションを削除するか、制限を調整してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">はい</td><td>コレクションの読み込みがまだ進行中、または一部が正常に動作していません。読み込みが完了するまで待ってから、再試行してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">いいえコレクションのカウント制限を超えています。使用していないコレクションを削除するか、制限を調整してください。はい</td><td>スキーマ定義が無効です（たとえば、<code translate="no">proxy.maxFieldNum</code> のデフォルト値<code translate="no">256</code> または<code translate="no">proxy.maxVectorFieldNum</code> のデフォルト値<code translate="no">10</code> を超えている場合など）。</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">いいえ</td><td>入力データがコレクションのスキーマと一致していません。フィールド名、型、およびディメンションを一致させてください。</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">いいえ</td><td>コレクションにパーティションが存在しません。パーティション名を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">いいえ指定されたリソースグループが存在しません。作成するか、名前を確認してください。</td><td>指定されたリソースグループが存在しません。リソースグループを作成するか、名前を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">いいえコレクションにパーティションが存在しません。パーティション名を確認してください。いいえ指定されたリソースグループ</td><td>StreamingNode/QueryNode でチャネルが利用できません。StreamingNode および WAL の正常性を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">はい</td><td><code translate="no">tSafe</code> のチャネルが進行しなくなりました。StreamingNode および WAL の消費遅延を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">いいえStreamingNode/QueryNode でチャネルが利用できません。StreamingNode および W</td><td>QueryNode がセグメントの読み込みに失敗しました。QueryNode のログを確認し、オブジェクト ストレージまたはインデックスの破損エラーがないか確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">いいえ</td><td>QueryNode にセグメントを読み込むためのメモリ、ディスク、または GPU リソースが不足しています。mmap を有効にするか、容量を追加してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">いいえ</td><td>指定されたインデックスが存在しません。読み込みまたは記述を行う前に、インデックスを作成してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">いいえQueryNode にセグメントを読み込むためのメモリ、ディスク、または GPU リソースが不足しています。</td><td>ターゲットデータベースが存在しません。<code translate="no">db_name</code> を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">いいえ要求されたインデックスが存在しません。読み込みまたは記述を行う前に、インデックスを作成してください。</td><td>ワーカーノードがオフラインになりました。ポッドの再起動、OOM イベント、および etcd セッションの健全性を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">いいえ</td><td>オブジェクトストレージの I/O 障害が発生しました。MinIO/S3 への接続および<code translate="no">minio.*</code> の設定を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">いいえ</td><td>オブジェクトストレージへのアクセスが拒否されました。バケットポリシー、IAMロール、または認証情報を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">いいえ</td><td>設定された<code translate="no">minio.bucketName</code> が存在しません。バケットを作成するか、<code translate="no">minio.bucketName</code> を修正してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">いいえ</td><td>オブジェクトストレージが認証情報を拒否しました。<code translate="no">minio.accessKeyID</code> および<code translate="no">minio.secretAccessKey</code> を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">いいえ</td><td>単一のペイロードがストレージ/リクエストの制限を超えています。バッチサイズを縮小してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">いいえオブジェクトストレージが認証情報を拒否しました。xml-ph-0000@deepl.internal および xml-ph-0001@deepl.internal を確認してください。いいえ</td><td>1 つ以上のリクエストパラメータが無効です。エラーメッセージを確認し、問題のあるフィールドを特定してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">いいえ単一のペイロードがストレージ/リクエストの制限を超えています。バッチサイズを縮小してください</td><td>必須のリクエストパラメータが欠落しています。</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">いいえ</td><td>リクエストまたはバッチがサイズ制限を超えています（例：<code translate="no">quotaAndLimits.limits.maxInsertSize</code> 、制限なしの場合はデフォルトで<code translate="no">-1</code> 、または<code translate="no">proxy.grpc.serverMaxRecvSize</code> 、デフォルトで 128 MiB）。リクエストを小さなバッチに分割してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">いいえ</td><td>クライアントが認証されていません。有効な<code translate="no">token</code> 認証情報を指定してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">いいえクライアントは認証されていません。有効な xml-ph-0000@deepl.internal 認証情報を指定してください。</td><td>認証済みユーザーに、この操作に必要な RBAC 権限がありません。</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">いいえクライアントは認証されていません。有効な xml-ph-0000@deepl.internal 認証情報を指定してください。いいえ認証済み</td><td>参照されたフィールドはコレクションスキーマに存在しません。</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">いいえRESTful APIリクエストに有効な認証資格情報が欠けています。</td><td>RESTful API リクエストに有効な認証情報がありません。</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">いいえ</td><td>入力ファイルの形式が不正であるか、スキーマが一致しないため、一括インポートに失敗しました。インポートジョブの詳細を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">いいえ</td><td>サーバー側の一括インポートのオーケストレーションまたはストレージに障害が発生しました。DataCoord/DataNodeのログおよびオブジェクトストレージの健全性を確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">いいえ</td><td>組み込みまたは外部の関数ランナー（BM25、埋め込み、再ランク付け、アナライザー、または PyUDF）が失敗しました。関数プロバイダーの認証情報とログを確認してください。</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">いいえ</td><td>リクエストコンテキストがクライアントまたは上流のプロキシによってキャンセルされました。</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">いいえ</td><td>リクエストがタイムアウトしました（<code translate="no">context.DeadlineExceeded</code> ）。再試行する前に、クライアントのタイムアウト時間を延長するか、サーバーの遅延を調査してください。</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">さらにサポートを受ける<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>それでも問題の解決にサポートが必要な場合は：</p>
<ul>
<li><a href="https://discord.com/invite/8uyFbECzPX">MilvusのDiscordチャンネル</a>に参加して、コミュニティやMilvusチームに質問してください。</li>
<li>GitHubに、お使いのMilvusのバージョン、デプロイモード、エラーコード、および関連するログを記載して、<a href="https://github.com/milvus-io/milvus/issues/new/choose">イシューを登録してください</a>。</li>
</ul>
