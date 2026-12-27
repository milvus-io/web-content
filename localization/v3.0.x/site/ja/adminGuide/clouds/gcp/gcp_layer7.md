---
id: gcp_layer7.md
title: GCP上でMilvus用のレイヤー7ロードバランサーを設定する
related_key: cluster
summary: GCP上で、レイヤー7ロードバランサーの背後にMilvusクラスターをデプロイする方法について学びましょう。
---
<h1 id="Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="common-anchor-header">GCP上でMilvus用のレイヤー7ロードバランサーを設定する<button data-href="#Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="anchor-icon" translate="no">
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
    </button></h1><p>レイヤー4ロードバランサーと比較して、レイヤー7ロードバランサーは高度な負荷分散機能とキャッシュ機能を備えており、クラウドネイティブサービスに最適な選択肢です。</p>
<p>このガイドでは、すでにレイヤー4ロードバランサーの背後で稼働しているMilvusクラスター向けに、レイヤー7ロードバランサーを設定する手順を解説します。</p>
<h3 id="Before-your-start" class="common-anchor-header">開始する前に<button data-href="#Before-your-start" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><p>GCP アカウントにプロジェクトがすでに存在していること。</p>
<p>プロジェクトを作成するには、「<a href="https://cloud.google.com/resource-manager/docs/creating-managing-projects">プロジェクトの作成と管理</a>」を参照してください。このガイドで使用するプロジェクト名は<strong>milvus-testing-nonprod</strong> です。</p></li>
<li><p><a href="https://cloud.google.com/sdk/docs/quickstart#installing_the_latest_version">gcloud CLI</a>、<a href="https://kubernetes.io/docs/tasks/tools/">kubectl</a>、および<a href="https://helm.sh/docs/intro/install/">Helm</a> をローカルにインストールしているか、あるいは代わりにブラウザベースの<a href="https://cloud.google.com/shell">Cloud Shell</a>を使用することにしていること。</p></li>
<li><p>GCP アカウントの認証情報を使用して<a href="https://cloud.google.com/sdk/docs/install-sdk#initializing_the">gcloud CLI を初期化</a>済みであること。</p></li>
<li><p><a href="/docs/ja/gcp.md">GCP上のレイヤー4ロードバランサーの背後にMilvusクラスターをデプロイ済み</a>です。</p></li>
</ul>
<h3 id="Tweak-Milvus-configurations" class="common-anchor-header">Milvus の設定を調整する<button data-href="#Tweak-Milvus-configurations" class="anchor-icon" translate="no">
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
    </button></h3><p>このガイドでは、<a href="/docs/ja/gcp.md">GCP上のレイヤー4ロードバランサーの背後にMilvusクラスターが</a>すでに<a href="/docs/ja/gcp.md">デプロイされている</a>ことを前提としています。</p>
<p>この Milvus クラスタ用にレイヤー 7 ロードバランサーを設定する前に、次のコマンドを実行してレイヤー 4 ロードバランサーを削除してください。</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus --<span class="hljs-built_in">set</span> service.type=ClusterIP
<button class="copy-code-btn"></button></code></pre>
<p>レイヤー7ロードバランサーのバックエンドサービスとして、MilvusはロードバランサーからのHTTP/2リクエストを正しく処理するために、<a href="https://cloud.google.com/kubernetes-engine/docs/how-to/ingress-http2">特定の暗号化要件</a>を満たす必要があります。そのため、次のようにMilvusクラスターでTLSを有効にする必要があります。</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus -f tls.yaml
<button class="copy-code-btn"></button></code></pre>
<p>tls.yaml の内容：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        tlsMode: 1
</span><button class="copy-code-btn"></button></code></pre>
<h3 id="Set-up-a-health-check-endpoint" class="common-anchor-header">ヘルスチェックエンドポイントの設定<button data-href="#Set-up-a-health-check-endpoint" class="anchor-icon" translate="no">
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
    </button></h3><p>サービスの可用性を確保するため、GCP でのレイヤー 7 ロードバランシングでは、バックエンドサービスの健全性をプローブする必要があります。そのため、ヘルスチェックエンドポイントをラップする BackendConfig を設定し、アノテーションを通じてその BackendConfig を Milvus サービスに関連付ける必要があります。</p>
<p>以下のスニペットは BackendConfig の設定です。後で使用できるように、<code translate="no">backendconfig.yaml</code> という名前で保存してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">cloud.google.com/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">BackendConfig</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-backendconfig</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">healthCheck:</span>
    <span class="hljs-attr">port:</span> <span class="hljs-number">9091</span>
    <span class="hljs-attr">requestPath:</span> <span class="hljs-string">/healthz</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">HTTP</span>
<button class="copy-code-btn"></button></code></pre>
<p>次に、以下のコマンドを実行してヘルスチェックエンドポイントを作成します。</p>
<pre><code translate="no" class="language-bash">kubectl apply -f backendconfig.yaml
<button class="copy-code-btn"></button></code></pre>
<p>最後に、Milvus サービスのアノテーションを更新し、後で作成するレイヤー 7 ロードバランサーに対して、先ほど作成したエンドポイントを使用してヘルスチェックを実行するよう指示します。</p>
<pre><code translate="no" class="language-bash">kubectl annotate service my-release-milvus \
    cloud.google.com/app-protocols=<span class="hljs-string">&#x27;{&quot;milvus&quot;:&quot;HTTP2&quot;}&#x27;</span> \
    cloud.google.com/backend-config=<span class="hljs-string">&#x27;{&quot;default&quot;: &quot;my-release-backendconfig&quot;}&#x27;</span> \
    cloud.google.com/neg=<span class="hljs-string">&#x27;{&quot;ingress&quot;: true}&#x27;</span> --overwrite
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li><p>最初のアノテーションについては、</p>
<p>MilvusはHTTP/2を基盤とするgRPCネイティブです。したがって、レイヤー7ロードバランサーとMilvus間の通信プロトコルとしてHTTP/2を使用できます。</p></li>
<li><p>2つ目のアノテーションについては、</p>
<p>Milvusは、gRPCおよびHTTP/1経由でのヘルスチェックエンドポイントのみを提供します。レイヤー7ロードバランサーがMilvusの健全性を確認するためにこのエンドポイントをプローブできるよう、ヘルスチェックエンドポイントをラップし、Milvusサービスに関連付けるBackendConfigを設定する必要があります。</p></li>
<li><p>3つ目の注釈についてですが、</p>
<p>これは、Ingressの作成後にネットワークエンドポイントグループ（NEG）を作成するよう求めています。GKE IngressでNEGを使用する場合、Ingressコントローラーがロードバランサーのあらゆる側面の作成を支援します。これには、仮想IPアドレスの作成、転送ルール、ヘルスチェック、ファイアウォールルールなどが含まれます。 詳細については、<a href="https://cloud.google.com/kubernetes-engine/docs/how-to/container-native-load-balancing">Google Cloud ドキュメント</a>を参照してください。</p></li>
</ul>
</div>
<h3 id="Prepare-TLS-certificates" class="common-anchor-header">TLS 証明書の準備<button data-href="#Prepare-TLS-certificates" class="anchor-icon" translate="no">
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
    </button></h3><p>TLS を機能させるには証明書が必要です。<strong>証明書の作成方法には、自己管理型と Google 管理型の 2 つの方法があります。</strong></p>
<p>このガイドでは、Milvus サービスにアクセスするためのドメイン名として<strong>my-release.milvus.io</strong>を使用します。</p>
<h4 id="Create-self-managed-certificates" class="common-anchor-header">自己管理型証明書の作成</h4><p>以下のコマンドを実行して、証明書を作成します。</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Generates a tls.key.</span>
openssl genrsa -out tls.key 2048

<span class="hljs-comment"># Creates a certificate and signs it with the preceding key.</span>
openssl req -new -key tls.key -out tls.csr \
    -subj <span class="hljs-string">&quot;/CN=my-release.milvus.io&quot;</span>

openssl x509 -req -days 99999 -<span class="hljs-keyword">in</span> tls.csr -signkey tls.key \
    -out tls.crt
<button class="copy-code-btn"></button></code></pre>
<p>その後、後で使用するために、これらのファイルを使用してGKEクラスター内にシークレットを作成します。</p>
<pre><code translate="no" class="language-bash">kubectl create secret tls my-release-milvus-tls --cert=./tls.crt --key=./tls.key
<button class="copy-code-btn"></button></code></pre>
<h4 id="Create-Google-managed-certificates" class="common-anchor-header">Google管理の証明書を作成する</h4><p>以下のスニペットは ManagedCertificate の設定です。後で使用できるよう、<code translate="no">managed-crt.yaml</code> という名前で保存してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.gke.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">ManagedCertificate</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus-tls</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">domains:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
<button class="copy-code-btn"></button></code></pre>
<p>次のように、GKE クラスタにこの設定を適用して、管理型証明書を作成します。</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ./managed-crt.yaml
<button class="copy-code-btn"></button></code></pre>
<p>処理にはしばらく時間がかかる場合があります。進捗状況は、次のコマンドを実行して確認できます。</p>
<pre><code translate="no" class="language-bash">kubectl get -f ./managed-crt.yaml -o yaml -w
<button class="copy-code-btn"></button></code></pre>
<p>出力は次のようなものになるはずです：</p>
<pre><code translate="no" class="language-shell">status:
  certificateName: mcrt-34446a53-d639-4764-8438-346d7871a76e
  certificateStatus: Provisioning
  domainStatus:
  - domain: my-release.milvus.io
    status: Provisioning
<button class="copy-code-btn"></button></code></pre>
<p><strong>certificateStatusが</strong>「<strong>Active</strong>」になったら、ロードバランサーの設定準備が整います。</p>
<h3 id="Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="common-anchor-header">Layer-7 ロードバランサーを生成するために Ingress を作成します<button data-href="#Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="anchor-icon" translate="no">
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
    </button></h3><p>以下のスニペットのいずれかを使用して YAML ファイルを作成します。</p>
<ul>
<li><p>自己管理型証明書を使用する場合</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">tls:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">hosts:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">secretName:</span> <span class="hljs-string">my-release-milvus-tls</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Google管理の証明書を使用する場合</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
  <span class="hljs-attr">annotations:</span>
    <span class="hljs-attr">networking.gke.io/managed-certificates:</span> <span class="hljs-string">&quot;my-release-milvus-tls&quot;</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
</ul>
<p>その後、そのファイルを GKE クラスタに適用して Ingress を作成できます。</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ingress.yaml
<button class="copy-code-btn"></button></code></pre>
<p>次に、Google によるレイヤー 7 ロードバランサーの設定が完了するまで待ちます。進捗状況は、次のコマンドを実行して確認できます。</p>
<pre><code translate="no" class="language-bash">kubectl  -f ./config/samples/ingress.yaml get -w
<button class="copy-code-btn"></button></code></pre>
<p>出力は次のようになります。</p>
<pre><code translate="no" class="language-shell">NAME                CLASS    HOSTS                  ADDRESS   PORTS   AGE
my-release-milvus   &lt;none&gt;   my-release.milvus.io             80      4s
my-release-milvus   &lt;none&gt;   my-release.milvus.io   34.111.144.65   80, 443   41m
<button class="copy-code-btn"></button></code></pre>
<p>「<strong>ADDRESS</strong>」フィールドに IP アドレスが表示されれば、レイヤー 7 ロードバランサーの使用準備が整いました。上記の出力には、ポート 80 とポート 443 の両方が表示されています。セキュリティ上の理由から、常にポート 443 を使用するようにしてください。</p>
<h2 id="Verify-the-connection-through-the-Layer-7-load-balancer" class="common-anchor-header">レイヤー7ロードバランサー経由の接続を確認する<button data-href="#Verify-the-connection-through-the-Layer-7-load-balancer" class="anchor-icon" translate="no">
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
    </button></h2><p>このガイドでは、PyMilvus を使用して、先ほど作成したレイヤー 7 ロードバランサーの背後にある Milvus サービスへの接続を確認します。詳細な手順については、<a href="https://milvus.io/docs/v2.3.x/example_code.md">こちらをご覧ください</a>。</p>
<p>なお、接続パラメータは、「<a href="#prepare-tls-certificates">TLS 証明書の準備</a>」で選択した証明書の管理方法によって異なります。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># For self-managed certificates, include the certificate path when initializing the client.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_pem_path=<span class="hljs-string">&quot;tls.crt&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)

<span class="hljs-comment"># For Google-managed certificates, omit server_pem_path.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li><strong>uri内の</strong>IPアドレスとポート番号は、「<a href="#create-an-ingress-to-generate-a-layer-7-load-balancer">Ingressを作成してレイヤー7ロードバランサーを生成する</a>」の最後にある情報と一致している必要があります。</li>
<li>ドメイン名をホストのIPアドレスにマッピングするDNSレコードを設定している場合は、<strong>uri</strong>内のIPアドレスをドメイン名に置き換え、<strong>server_nameを</strong>省略してください。</li>
</ul>
</div>
