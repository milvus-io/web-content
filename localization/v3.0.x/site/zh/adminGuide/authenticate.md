---
id: authenticate.md
summary: 了解如何在 Milvus 中管理用户身份验证。
title: 验证用户访问权限
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">验证用户访问权限<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>本指南介绍了如何在 Milvus 中管理用户身份验证，包括启用身份验证、以用户身份登录以及修改用户凭据。</p>
<div class="alert note">
<ul>
<li><p>TLS 和用户身份验证是两种不同的安全机制。如果您在 Milvus 系统中同时启用了用户身份验证和 TLS，则必须提供用户名、密码以及证书文件路径。有关如何启用 TLS 的信息，请参阅<a href="/docs/zh/tls.md">“传输过程中的加密”</a>。</p></li>
<li><p>本页面的代码片段使用 new<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a>（Python）与 Milvus 进行交互。</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">启用用户身份验证<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>要为您的 Milvus 服务器启用用户身份验证，请在 Milvus 配置文件<code translate="no">milvus.yaml</code> 中将 common.security.authorizationEnabled 设置为 true。有关配置的更多信息，请参阅《<a href="https://milvus.io/docs/configure-docker.md?tab=component">使用 Docker Compose 配置 Milvus</a>》。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>若要为您的 Milvus 服务器启用用户身份验证，请在 Milvus 配置文件<code translate="no">values.yaml</code> 中将 authorizationEnabled 设置为 true。有关配置的更多信息，请参阅《<a href="https://milvus.io/docs/configure-helm.md?tab=component">使用 Helm Charts 配置 Milvus</a>》。</p>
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
<p>要启用身份验证，请在 `<code translate="no">Milvus</code> ` CRD 中将 `<code translate="no">spec.config.common.security.authorizationEnabled</code> ` 设置为 `<code translate="no">true</code> `。有关 Milvus CRD 的更多信息，请参阅《<a href="https://milvus.io/docs/configure_operator.md?tab=component">使用 Milvus Operator 配置 Milvus</a>》。</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">使用身份验证连接到 Milvus<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>启用身份验证后，您需要使用用户名和密码连接到 Milvus。默认情况下，在启动 Milvus 时会创建名为<code translate="no">root</code> 的用户，其密码为<code translate="no">Milvus</code> 。以下是一个示例，演示如何使用默认的<code translate="no">root</code> 用户在启用身份验证的情况下连接到 Milvus：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
如果在启用身份验证的情况下连接 Milvus 时未能提供有效的令牌，您将收到一个 gRPC 错误。
</div>
<p>Milvus 仅在不存在<code translate="no">root</code> 用户时，才使用<code translate="no">common.security.defaultRootPassword</code> 设置来创建<code translate="no">root</code> 用户。后续更改此设置不会更改现有<code translate="no">root</code> 用户的密码。若要更改<code translate="no">root</code> 的密码，请以<code translate="no">root</code> 身份连接后调用<code translate="no">update_password()</code> ：</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>使用<code translate="no">reset_connection=True</code> 后，客户端将在后续请求中使用新密码。</p>
<h2 id="Create-a-new-user" class="common-anchor-header">创建新用户<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>以<code translate="no">root</code> 身份登录后，使用<code translate="no">create_user()</code> 创建用户。密码长度应为 6–72 个 UTF-8 字节，除非您的部署使用了自定义的<a href="/docs/zh/authenticate.md#Password-requirements">密码长度限制</a>。</p>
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
<p>有关创建用户的更多信息，请参阅<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>。</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">使用新用户连接到 Milvus<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>使用新创建用户的凭据进行连接：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">更新用户密码<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>要更改用户的密码，请提供当前密码和符合相同<a href="/docs/zh/authenticate.md#Password-requirements">密码要求</a>的新密码。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>有关更新用户密码的更多信息，请参阅<a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>。</p>
<p>如果您忘记了旧密码，Milvus 提供了一个配置项，允许您将某些用户指定为超级用户。这样在重置密码时，就无需提供旧密码了。</p>
<p>默认情况下，Milvus 配置文件中的 `<code translate="no">common.security.superUsers</code> ` 字段为空，这意味着所有用户在重置密码时都必须提供旧密码。不过，您可以将特定用户指定为超级用户，这些用户无需提供旧密码。在下面的代码片段中，<code translate="no">root</code> 和<code translate="no">foo</code> 被指定为超级用户。</p>
<p>您应在管理 Milvus 实例运行的 Milvus 配置文件中添加以下配置项。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">删除用户<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>要删除用户，请使用<code translate="no">drop_user()</code> 方法。</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
删除用户时，您不能是即将被删除的用户。否则，将引发错误。
</div>
<h2 id="List-all-users" class="common-anchor-header">列出所有用户<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>列出所有用户。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">保护指标端口<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>指标端口（默认<code translate="no">9091</code> ）提供<code translate="no">/management/*</code> 、<code translate="no">/log/level</code> 、<code translate="no">/eventlog</code> 、<code translate="no">/telemetry</code> 、<code translate="no">/debug/pprof/*</code> 以及 Web 控制台的服务。<code translate="no">common.security.adminAuthEnabled</code> 设置控制这些端点是否需要<code translate="no">root</code> HTTP 基本身份验证。其默认值为<code translate="no">false</code> 。要启用该功能，请在 Milvus 配置文件中添加以下内容：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>启用此设置后，健康检查和指标抓取仍保持开放。既不携带<code translate="no">Origin</code> 头也不携带 Fetch Metadata 头的请求必须包含<code translate="no">X-Milvus-Admin-Request: true</code> 头。在启用该设置之前，请更新调用这些端点的客户端，例如优雅关闭和性能分析脚本。 指标端口仍使用明文 HTTP，因此请仅在可信网络中或通过 TLS 代理进行暴露。此设置无法通过<code translate="no">/management/config/alter</code> 进行更改。</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">集群诊断授权<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>指标端口上的某些端点、<code translate="no">GetMetrics</code> gRPC 操作以及一个 RESTful 配额端点会报告有关整个集群的数据：节点地址和硬件信息、分段、任务，以及每个数据库中每个 Collection 的大小和行数。</p>
<table>
<thead>
<tr><th>端点或操作</th><th>返回内容</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> （gRPC），包括<code translate="no">system_info</code> 指标</td><td>通过指标框架报告的集群和节点信息</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful；服务器通过内部<code translate="no">GetQuotaMetrics</code> RPC 提供支持)</td><td>集群配额和速率限制指标</td></tr>
<tr><td>Web控制台的诊断路由位于指标端口上，路径为<code translate="no">/api/v1</code> ：<code translate="no">/api/v1/_cluster/info</code> 、<code translate="no">/api/v1/_qc/*</code> 、<code translate="no">/api/v1/_qn/*</code> 、<code translate="no">/api/v1/_dc/*</code> 、<code translate="no">/api/v1/_dn/*</code> 、<code translate="no">/api/v1/_index/list</code></td><td>QueryCoord、QueryNode、DataCoord 和 DataNode 的分布、目标、副本、资源组、分段、任务和索引</td></tr>
</tbody>
</table>
<p>从 Milvus v3.0.8 开始，当<code translate="no">common.security.authorizationEnabled</code> 设置为<code translate="no">true</code> 时，上述所有操作均需要 cluster-admin 权限。调用方在以下任一情况下都会通过：</p>
<ul>
<li>调用者是<code translate="no">root</code> （默认值为<code translate="no">common.security.rootShouldBindRole: false</code> ）。</li>
<li>调用者拥有内置的<code translate="no">admin</code> 角色。</li>
<li>调用者拥有被授予“<code translate="no">ClusterAdmin</code> ”权限组或“<code translate="no">ManageOwnership</code> ”权限的角色，且其“<code translate="no">db_name</code> ”和“<code translate="no">collection_name</code> ”均设置为“<code translate="no">*</code> ”。</li>
</ul>
<p>此检查仅涵盖上述列出的端点。</p>
<p>即使<code translate="no">adminAuthEnabled</code> 的值为<code translate="no">false</code> ，此检查仍会运行。 如果管理网关关闭，指标端口上的 Web 控制台 API（<code translate="no">/api/v1/_*</code> ）将对任何已配置的用户进行身份验证：不包含有效用户凭据的请求将在该端口的身份验证层被 HTTP 401 拒绝，而通过身份验证但未获得 cluster-admin 授权的请求将由此检查以 HTTP 403 拒绝。 当启用“<code translate="no">adminAuthEnabled</code> ”时，只有<code translate="no">root</code> 请求才能首先通过管理网关，此类请求随后才能通过此检查。当授权被禁用时，情况保持不变。</p>
<p>Web 控制台的诊断功能与 Prometheus 抓取功能相互独立：无论此设置如何，针对指标端口的健康探针和指标抓取始终保持开放。</p>
<h2 id="Limitations" class="common-anchor-header">限制<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">用户名要求<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>用户名不能为空，且长度不得超过 32 个字符。用户名必须以字母或下划线开头，且仅包含字母、数字、下划线（<code translate="no">_</code> ）以及在<code translate="no">proxy.nameValidation.allowedChars</code> 中配置的任何额外字符（默认值为<code translate="no">$</code> ）。</p>
<h3 id="Password-requirements" class="common-anchor-header">密码要求<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>默认情况下，密码长度必须为 6–72 个 UTF-8 字节。ASCII 字符每个占用 1 个字节；多字节字符则占用多个字节。Milvus 不要求大写字母、小写字母、数字或特殊字符必须以特定比例混合使用。</p>
<p>若要更改长度限制，请配置<code translate="no">proxy.minPasswordLength</code> 和<code translate="no">proxy.maxPasswordLength</code> 。最大长度不得超过 72 字节。若<code translate="no">proxy.maxPasswordLength</code> 的值为零或更小，或大于 72，则视为 72。有关配置说明，请参阅<a href="/docs/zh/dynamic_config.md">《动态配置 Milvus</a>》。</p>
<h2 id="Whats-next" class="common-anchor-header">下一步<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>您可能还想了解如何：
<ul>
<li><a href="/docs/zh/scaleout.md">扩展 Milvus 集群</a></li>
</ul></li>
<li>如果您已准备好在云端部署集群：
<ul>
<li>了解如何<a href="/docs/zh/eks.md">使用 Terraform 在 Amazon EKS 上部署 Milvus</a></li>
<li>了解如何<a href="/docs/zh/gcp.md">使用 Kubernetes 在 GCP 上部署 Milvus 集群</a></li>
<li>了解如何<a href="/docs/zh/azure.md">使用 Kubernetes 在 Microsoft Azure 上部署 Milvus</a></li>
</ul></li>
</ul>
