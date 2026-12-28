---
id: authenticate.md
summary: Milvus でのユーザー認証の管理方法について学びましょう。
title: ユーザーアクセスの認証
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">ユーザーアクセスの認証<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>このガイドでは、Milvus におけるユーザー認証の管理方法について説明します。これには、認証の有効化、ユーザーとしての接続、およびユーザー認証情報の変更が含まれます。</p>
<div class="alert note">
<ul>
<li><p>TLSとユーザー認証は、それぞれ異なるセキュリティ対策です。Milvusシステムでユーザー認証とTLSの両方を有効にしている場合は、ユーザー名、パスワード、および証明書ファイルのパスを指定する必要があります。TLSを有効にする方法については、「<a href="/docs/ja/tls.md">転送中の暗号化</a>」を参照してください。</p></li>
<li><p>このページに掲載されているコードスニペットでは、Milvusとのやり取りに `new<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a>(Python)` を使用しています。</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">ユーザー認証を有効にする<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
    </button></h2><div class="filter">
 <a href="#docker">Docker Compose</a>
 <a href="#helm"> Helm</a>
 <a href="#operator"> Milvus Operator</a>
</div>
<div class="filter-docker">
<p>Milvus サーバーでユーザー認証を有効にするには、Milvus 設定ファイル `<code translate="no">milvus.yaml</code>` 内で `common.security.authorizationEnabled` を `true` に設定します。設定に関する詳細については、「<a href="https://milvus.io/docs/configure-docker.md?tab=component">Docker Compose を使用した Milvus の設定</a>」を参照してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Milvus サーバーでユーザー認証を有効にするには、Milvus 設定ファイル<code translate="no">values.yaml</code> 内で authorizationEnabled を true に設定してください。設定の詳細については、「<a href="https://milvus.io/docs/configure-helm.md?tab=component">Helm チャートを使用した Milvus の設定</a>」を参照してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        authorizationEnabled: true
</span><span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-operator">
<p>認証を有効にするには、<code translate="no">Milvus</code> CRD 内で `<code translate="no">spec.config.common.security.authorizationEnabled</code> ` を `<code translate="no">true</code> ` に設定してください。Milvus CRD の詳細については、「<a href="https://milvus.io/docs/configure_operator.md?tab=component">Milvus Operator を使用した Milvus の設定</a>」を参照してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">milvus.io/v1beta1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Milvus</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release</span>
  <span class="hljs-attr">labels:</span>
    <span class="hljs-attr">app:</span> <span class="hljs-string">milvus</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-comment"># Omit other fields ...</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">common:</span>
      <span class="hljs-attr">security:</span>
        <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">認証を使用して Milvus に接続する<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>認証を有効にした後は、ユーザー名とパスワードを使用してMilvusに接続する必要があります。デフォルトでは、Milvusの起動時に<code translate="no">root</code> というユーザーが、パスワード<code translate="no">Milvus</code> で作成されます。以下は、デフォルトの<code translate="no">root</code> ユーザーを使用して、認証を有効にした状態でMilvusに接続する方法の例です。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
認証を有効にした状態でMilvusに接続する際、有効なトークンを指定できなかった場合、gRPCエラーが発生します。
</div>
<p>Milvusは、<code translate="no">root</code> ユーザーが存在しない場合にのみ、設定<code translate="no">common.security.defaultRootPassword</code> を使用して<code translate="no">root</code> ユーザーを作成します。後でこの設定を変更しても、既存の<code translate="no">root</code> ユーザーのパスワードは変更されません。<code translate="no">root</code> のパスワードを変更するには、<code translate="no">root</code> として接続した状態で<code translate="no">update_password()</code> を呼び出します：</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">reset_connection=True</code> を実行すると、クライアントはそれ以降のリクエストで新しいパスワードを使用します。</p>
<h2 id="Create-a-new-user" class="common-anchor-header">新しいユーザーの作成<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">root</code> として接続した状態で、<code translate="no">create_user()</code> を使用してユーザーを作成します。デプロイメントでカスタム<a href="/docs/ja/authenticate.md#Password-requirements">パスワード長制限が</a>設定されていない限り、6～72 UTF-8バイトのパスワードを選択してください。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># create a user</span>
client.create_user(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
)

<span class="hljs-comment"># verify the user has been created</span>

client.describe_user(<span class="hljs-string">&quot;user_1&quot;</span>)

<span class="hljs-comment"># output</span>
<span class="hljs-comment"># {&#x27;user_name&#x27;: &#x27;user_1&#x27;, &#x27;roles&#x27;: ()}</span>
<button class="copy-code-btn"></button></code></pre>
<p>ユーザーの作成に関する詳細については、<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a> を参照してください。</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">新しいユーザーで Milvus に接続する<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>新しく作成したユーザーの認証情報を使用して接続します:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">ユーザーのパスワードを更新する<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>ユーザーのパスワードを変更するには、現在のパスワードと、同じ<a href="/docs/ja/authenticate.md#Password-requirements">パスワード要件</a>を満たす新しいパスワードを指定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>ユーザーのパスワード更新に関する詳細については、<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a> を参照してください。</p>
<p>以前のパスワードを忘れた場合、Milvusには特定のユーザーをスーパーユーザーとして指定できる設定項目が用意されています。これにより、パスワードをリセットする際に以前のパスワードを入力する必要がなくなります。</p>
<p>デフォルトでは、Milvus設定ファイルの<code translate="no">common.security.superUsers</code> フィールドは空になっており、すべてのユーザーがパスワードをリセットする際に旧パスワードを入力する必要があります。ただし、特定のユーザーをスーパーユーザーとして指定することで、旧パスワードの入力を不要にすることができます。以下のスニペットでは、<code translate="no">root</code> と<code translate="no">foo</code> がスーパーユーザーとして指定されています。</p>
<p>Milvus インスタンスの実行を管理する Milvus 設定ファイルに、以下の設定項目を追加してください。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">ユーザーの削除<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>ユーザーを削除するには、<code translate="no">drop_user()</code> メソッドを使用します。</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
ユーザーを削除する際、削除対象のユーザー自身であることはできません。そうした場合、エラーが発生します。
</div>
<h2 id="List-all-users" class="common-anchor-header">すべてのユーザーの一覧表示<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>すべてのユーザーを一覧表示します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">メトリクスポートを保護する<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>メトリクスポート（デフォルトは<code translate="no">9091</code> ）は、<code translate="no">/management/*</code> 、<code translate="no">/log/level</code> 、<code translate="no">/eventlog</code> 、<code translate="no">/telemetry</code> 、<code translate="no">/debug/pprof/*</code> 、および Web コンソールにサービスを提供します。<code translate="no">common.security.adminAuthEnabled</code> 設定は、これらのエンドポイントで<code translate="no">root</code> の HTTP 基本認証を必要とするかどうかを制御します。デフォルトは<code translate="no">false</code> です。これを有効にするには、Milvus の設定ファイルに以下を追加してください:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>この設定を有効にしても、ヘルスプローブとメトリクスの収集は引き続き利用可能です。<code translate="no">Origin</code> ヘッダーもFetch Metadataヘッダーも含まないリクエストには、<code translate="no">X-Milvus-Admin-Request: true</code> ヘッダーを含める必要があります。設定を有効にする前に、グレースフルシャットダウンやプロファイリングスクリプトなど、これらのエンドポイントを呼び出すクライアントを更新してください。 メトリクスポートは依然としてプレーンHTTPを使用しているため、信頼できるネットワーク上、またはTLSプロキシの背後で公開してください。この設定は、<code translate="no">/management/config/alter</code> を通じて変更することはできません。</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">クラスタ診断の認証<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>メトリクスポート上の一部のエンドポイント、<code translate="no">GetMetrics</code> gRPC 操作、および RESTful クォータエンドポイントは、クラスタ全体に関するデータ（ノードのアドレスやハードウェア、セグメント、タスク、および各データベース内のすべてのコレクションのサイズと行数）を報告します。</p>
<table>
<thead>
<tr><th>エンドポイントまたは操作</th><th>返される内容</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> （gRPC）、<code translate="no">system_info</code> メトリクスを含む</td><td>メトリクスフレームワークを通じて報告されるクラスタおよびノード情報</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful; サーバーは内部の<code translate="no">GetQuotaMetrics</code> RPC によってこれをサポートしています)</td><td>クラスタのクォータおよびレート制限メトリクス</td></tr>
<tr><td>Webコンソールの診断機能は、メトリクスポート上の<code translate="no">/api/v1</code> 配下で以下のURLを経由します：<code translate="no">/api/v1/_cluster/info</code> 、<code translate="no">/api/v1/_qc/*</code> 、<code translate="no">/api/v1/_qn/*</code> 、<code translate="no">/api/v1/_dc/*</code> 、<code translate="no">/api/v1/_dn/*</code> 、<code translate="no">/api/v1/_index/list</code></td><td>QueryCoord、QueryNode、DataCoord、およびDataNodeのディストリビューション、ターゲット、レプリカ、リソースグループ、セグメント、タスク、インデックス</td></tr>
</tbody>
</table>
<p>Milvus v3.0.8以降、<code translate="no">common.security.authorizationEnabled</code> が<code translate="no">true</code> に設定されている場合、上記のすべてに対してcluster-admin権限が必要となります。呼び出し元は、以下のいずれかのケースに該当します：</p>
<ul>
<li>呼び出し元が<code translate="no">root</code> である場合（デフォルトは<code translate="no">common.security.rootShouldBindRole: false</code> ）。</li>
<li>呼び出し元が組み込みの「<code translate="no">admin</code> 」ロールを持っている場合。</li>
<li>呼び出し元が、<code translate="no">ClusterAdmin</code> 権限グループまたは<code translate="no">ManageOwnership</code> 権限を付与されたロールを持ち、かつ<code translate="no">db_name</code> および<code translate="no">collection_name</code> の両方が<code translate="no">*</code> に設定されている場合。</li>
</ul>
<p>このチェックは、上記に列挙されたエンドポイントのみを対象とします。</p>
<p>このチェックは、<code translate="no">adminAuthEnabled</code> が<code translate="no">false</code> の場合でも実行されます。 管理ゲートがオフの場合、メトリクスポート上の Web コンソール API (<code translate="no">/api/v1/_*</code>) は、設定済みのユーザーをすべて認証します。有効なユーザー認証情報を含まないリクエストは、ポートの認証レイヤーで HTTP 401 として拒否され、認証は通ったものの cluster-admin 権限を持たないリクエストは、このチェックによって HTTP 403 として拒否されます。<code translate="no">adminAuthEnabled</code> が有効な場合、そもそも<code translate="no">root</code> のみが管理ゲートを通過し、そのようなリクエストはこのチェックを通過します。認証が無効な場合、何も変わりません。</p>
<p>Webコンソールの診断機能はPrometheusによるスクレイピングとは別個に動作します。この設定にかかわらず、メトリクスポートへのヘルスプローブおよびメトリクスのスクレイピングは引き続き有効です。</p>
<h2 id="Limitations" class="common-anchor-header">制限事項<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">ユーザー名の要件<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>ユーザー名は空にしてはならず、32 文字を超えてはなりません。ユーザー名は、文字またはアンダースコアで始まり、文字、数字、アンダースコア (<code translate="no">_</code>)、および<code translate="no">proxy.nameValidation.allowedChars</code> で設定された追加の文字（デフォルトは<code translate="no">$</code> ）のみを含む必要があります。</p>
<h3 id="Password-requirements" class="common-anchor-header">パスワードの要件<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>パスワードの長さは、デフォルトで 6 ～ 72 UTF-8 バイトでなければなりません。ASCII 文字は 1 文字につき 1 バイトを占有し、マルチバイト文字は 1 バイト以上を占有します。Milvus では、大文字、小文字、数字、特殊文字の特定の組み合わせは必須ではありません。</p>
<p>長さの制限を変更するには、<code translate="no">proxy.minPasswordLength</code> および<code translate="no">proxy.maxPasswordLength</code> を設定してください。最大長は 72 バイトを超えてはなりません。<code translate="no">proxy.maxPasswordLength</code> の値が 0 以下、または 72 を超える場合は、72 として扱われます。設定手順については、<a href="/docs/ja/dynamic_config.md">「Configure Milvus on the Fly</a>」を参照してください。</p>
<h2 id="Whats-next" class="common-anchor-header">次のステップ<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>以下の操作方法についても確認することをお勧めします：
<ul>
<li><a href="/docs/ja/scaleout.md">Milvusクラスタのスケーリング</a></li>
</ul></li>
<li>クラウド上にクラスターをデプロイする準備ができている場合は：
<ul>
<li><a href="/docs/ja/eks.md">Terraform を使用して Amazon EKS に Milvus をデプロイ</a>する方法</li>
<li><a href="/docs/ja/gcp.md">Kubernetes を使用して GCP に Milvus クラスターをデプロイ</a>する方法</li>
<li><a href="/docs/ja/azure.md">Kubernetes を使用して Microsoft Azure に Milvus をデプロイ</a>する方法</li>
</ul></li>
</ul>
