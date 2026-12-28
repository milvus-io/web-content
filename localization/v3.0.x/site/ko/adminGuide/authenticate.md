---
id: authenticate.md
summary: Milvus에서 사용자 인증을 관리하는 방법을 알아보세요.
title: 사용자 액세스 인증
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">사용자 액세스 인증<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>이 가이드에서는 Milvus에서 사용자 인증을 활성화하고, 사용자로 로그인하며, 사용자 자격 증명을 수정하는 방법을 포함하여 사용자 인증을 관리하는 방법을 설명합니다.</p>
<div class="alert note">
<ul>
<li><p>TLS와 사용자 인증은 서로 다른 두 가지 보안 방식입니다. Milvus 시스템에서 사용자 인증과 TLS를 모두 활성화한 경우, 사용자 이름, 비밀번호 및 인증서 파일 경로를 반드시 지정해야 합니다. TLS 활성화 방법에 대한 자세한 내용은 <a href="/docs/ko/tls.md">‘전송 중 암호화’를</a> 참조하십시오.</p></li>
<li><p>이 페이지의 코드 예제는 new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a> (Python)를 사용하여 Milvus와 상호작용합니다.</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">사용자 인증 활성화<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>Milvus 서버에서 사용자 인증을 활성화하려면 Milvus 구성 파일 <code translate="no">milvus.yaml</code> 에서 common.security.authorizationEnabled를 true로 설정하십시오. 구성에 대한 자세한 내용은 <a href="https://milvus.io/docs/configure-docker.md?tab=component">‘Docker Compose를 사용하여 Milvus 구성</a>’을 참조하십시오.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Milvus 서버에서 사용자 인증을 활성화하려면 Milvus 구성 파일 <code translate="no">values.yaml</code> 에서 authorizationEnabled를 true로 설정하십시오. 구성에 대한 자세한 내용은 <a href="https://milvus.io/docs/configure-helm.md?tab=component">Helm 차트를 사용하여 Milvus 구성하기를</a> 참조하십시오.</p>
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
<p>인증을 활성화하려면 <code translate="no">Milvus</code> CRD에서 ` <code translate="no">spec.config.common.security.authorizationEnabled</code> `를 ` <code translate="no">true</code> `로 설정하십시오. Milvus CRD에 대한 자세한 내용은 <a href="https://milvus.io/docs/configure_operator.md?tab=component">‘Milvus Operator를 사용하여 Milvus 구성’을</a> 참조하십시오.</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">인증하여 Milvus에 연결하기<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>인증 기능을 활성화한 후에는 사용자 이름과 비밀번호를 사용하여 Milvus에 연결해야 합니다. 기본적으로 Milvus가 시작될 때 <code translate="no">root</code> 사용자가 비밀번호 <code translate="no">Milvus</code> 로 생성됩니다. 다음은 기본 <code translate="no">root</code> 사용자를 사용하여 인증이 활성화된 상태에서 Milvus에 연결하는 방법의 예시입니다.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
인증이 활성화된 상태에서 Milvus에 연결할 때 유효한 토큰을 제공하지 못하면 gRPC 오류가 발생합니다.
</div>
<p>Milvus는 <code translate="no">root</code> 사용자가 존재하지 않을 때만 <code translate="no">common.security.defaultRootPassword</code> 설정을 사용하여 <code translate="no">root</code> 사용자를 생성합니다. 나중에 이 설정을 변경하더라도 기존 <code translate="no">root</code> 사용자의 비밀번호는 변경되지 않습니다. <code translate="no">root</code> 비밀번호를 변경하려면 <code translate="no">root</code> 로 연결된 상태에서 <code translate="no">update_password()</code> 를 호출하십시오:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">reset_connection=True</code> 를 사용하면 클라이언트는 이후 요청에 새 비밀번호를 사용합니다.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">새 사용자 생성<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">root</code> 로 연결된 상태에서 <code translate="no">create_user()</code> 를 사용하여 사용자를 생성합니다. 배포 환경에서 사용자 정의된 <a href="/docs/ko/authenticate.md#Password-requirements">비밀번호 길이 제한을</a> 사용하지 않는 한, 6~72 UTF-8 바이트 길이의 비밀번호를 선택하십시오.</p>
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
<p>사용자 생성에 대한 자세한 내용은 <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>를 참조하십시오.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">새 사용자로 Milvus에 연결<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>새로 생성된 사용자의 자격 증명을 사용하여 연결합니다:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">사용자 비밀번호 업데이트<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>사용자의 비밀번호를 변경하려면 현재 비밀번호와 동일한 <a href="/docs/ko/authenticate.md#Password-requirements">비밀번호 요구 사항을</a> 충족하는 새 비밀번호를 입력하십시오.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>사용자 비밀번호 업데이트에 대한 자세한 내용은 <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>를 참조하십시오.</p>
<p>기존 비밀번호를 잊어버린 경우, Milvus는 특정 사용자를 슈퍼 유저로 지정할 수 있는 구성 항목을 제공합니다. 이를 통해 비밀번호를 재설정할 때 기존 비밀번호가 필요하지 않게 됩니다.</p>
<p>기본적으로 Milvus 구성 파일의 ` <code translate="no">common.security.superUsers</code> ` 필드는 비어 있으므로, 모든 사용자는 비밀번호를 재설정할 때 기존 비밀번호를 입력해야 합니다. 그러나 기존 비밀번호를 입력할 필요가 없는 특정 사용자를 슈퍼 유저로 지정할 수 있습니다. 아래 코드 예시에서 <code translate="no">root</code> 및 <code translate="no">foo</code> 는 슈퍼 유저로 지정되어 있습니다.</p>
<p>Milvus 인스턴스의 실행을 관리하는 Milvus 구성 파일에 아래 구성 항목을 추가해야 합니다.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">사용자 삭제<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>사용자를 삭제하려면 <code translate="no">drop_user()</code> 메서드를 사용하십시오.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
사용자를 삭제할 때는 삭제 대상 사용자가 되어서는 안 됩니다. 그렇지 않으면 오류가 발생합니다.
</div>
<h2 id="List-all-users" class="common-anchor-header">모든 사용자 나열<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>모든 사용자를 나열합니다.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">메트릭 포트 보호<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>메트릭 포트(기본값: <code translate="no">9091</code>)는 <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/telemetry</code>, <code translate="no">/debug/pprof/*</code> 및 웹 콘솔을 제공합니다. <code translate="no">common.security.adminAuthEnabled</code> 설정은 이러한 엔드포인트에 <code translate="no">root</code> HTTP 기본 인증이 필요한지 여부를 제어합니다. 기본값은 <code translate="no">false</code> 입니다. 이 기능을 활성화하려면 Milvus 구성 파일에 다음을 추가하십시오.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>이 설정을 적용해도 상태 확인(health probe) 및 메트릭 수집(metrics scrape)은 계속 허용됩니다. <code translate="no">Origin</code> 헤더나 Fetch Metadata 헤더를 포함하지 않는 요청은 반드시 <code translate="no">X-Milvus-Admin-Request: true</code> 헤더를 포함해야 합니다. 이 설정을 활성화하기 전에, 정상 종료(graceful shutdown) 및 프로파일링 스크립트와 같이 해당 엔드포인트를 호출하는 클라이언트를 업데이트하십시오. 메트릭 포트는 여전히 일반 HTTP를 사용하므로, 신뢰할 수 있는 네트워크에서만 노출하거나 TLS 프록시 뒤에서만 노출하십시오. 이 설정은 <code translate="no">/management/config/alter</code> 를 통해 변경할 수 없습니다.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">클러스터 진단 권한<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>메트릭 포트의 일부 엔드포인트, ` <code translate="no">GetMetrics</code> ` gRPC 연산 및 RESTful 할당량 엔드포인트는 전체 클러스터에 대한 데이터(노드 주소 및 하드웨어, 세그먼트, 태스크, 모든 데이터베이스 내 각 컬렉션의 크기 및 행 수)를 보고합니다.</p>
<table>
<thead>
<tr><th>엔드포인트 또는 연산</th><th>반환 내용</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC), <code translate="no">system_info</code> 메트릭 포함</td><td>메트릭 프레임워크를 통해 보고되는 클러스터 및 노드 정보</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful; 서버는 내부 <code translate="no">GetQuotaMetrics</code> RPC를 통해 이를 지원함)</td><td>클러스터 할당량 및 속도 제한 메트릭</td></tr>
<tr><td>웹 콘솔 진단 경로는 메트릭 포트에서 <code translate="no">/api/v1</code> 하위에 위치합니다: <code translate="no">/api/v1/_cluster/info</code>, <code translate="no">/api/v1/_qc/*</code>, <code translate="no">/api/v1/_qn/*</code>, <code translate="no">/api/v1/_dc/*</code>, <code translate="no">/api/v1/_dn/*</code>, <code translate="no">/api/v1/_index/list</code></td><td>QueryCoord, QueryNode, DataCoord 및 DataNode의 배포, 대상, 복제본, 리소스 그룹, 세그먼트, 작업 및 인덱스</td></tr>
</tbody>
</table>
<p>Milvus v3.0.8부터 <code translate="no">common.security.authorizationEnabled</code> 가 <code translate="no">true</code> 인 경우, 위의 모든 작업에는 클러스터 관리자 권한이 필요합니다. 호출자는 다음 경우 중 하나에 해당할 때 이 권한을 전달합니다:</p>
<ul>
<li>호출자가 <code translate="no">root</code> 인 경우(기본값: <code translate="no">common.security.rootShouldBindRole: false</code>).</li>
<li>호출자가 내장된 <code translate="no">admin</code> 역할을 가지고 있는 경우.</li>
<li>호출자가 ‘ <code translate="no">ClusterAdmin</code> ’ 권한 그룹 또는 ‘ <code translate="no">ManageOwnership</code> ’ 권한을 부여받은 역할을 가지고 있으며, ‘ <code translate="no">db_name</code> ’과 ‘ <code translate="no">collection_name</code> ’이 모두 ‘ <code translate="no">*</code> ’로 설정된 경우.</li>
</ul>
<p>이 검사는 위에 나열된 엔드포인트에만 적용됩니다.</p>
<p>이 검사는 <code translate="no">adminAuthEnabled</code> 가 <code translate="no">false</code> 인 경우에도 실행됩니다. 관리 게이트가 꺼져 있는 경우, 메트릭 포트의 웹 콘솔 API(<code translate="no">/api/v1/_*</code>)는 구성된 모든 사용자를 인증합니다. 유효한 사용자 자격 증명을 포함하지 않는 요청은 포트의 인증 계층에서 HTTP 401 오류로 거부되며, 인증은 되었지만 cluster-admin 권한이 없는 요청은 이 검사에서 HTTP 403 오류로 거부됩니다. <code translate="no">adminAuthEnabled</code> 가 켜져 있는 경우, 애초에 <code translate="no">root</code> 만 관리 게이트를 통과하며, 이러한 요청은 이후 이 검사를 통과합니다. 권한 부여가 비활성화된 경우, 아무런 변화가 없습니다.</p>
<p>웹 콘솔 진단 기능은 Prometheus 스크래핑과 별개입니다. 이 설정과 관계없이 메트릭 포트에 대한 상태 확인 및 메트릭 수집은 계속 진행됩니다.</p>
<h2 id="Limitations" class="common-anchor-header">제한 사항<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">사용자 이름 요구 사항<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>사용자 이름은 비어 있거나 32자를 초과해서는 안 됩니다. 사용자 이름은 문자나 밑줄(_)로 시작해야 하며, 문자, 숫자, 밑줄(<code translate="no">_</code>) 및 <code translate="no">proxy.nameValidation.allowedChars</code> 에서 구성된 추가 문자(기본값:<code translate="no">$</code> )만 포함해야 합니다.</p>
<h3 id="Password-requirements" class="common-anchor-header">비밀번호 요구 사항<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>비밀번호는 기본적으로 6~72 UTF-8 바이트 길이여야 합니다. ASCII 문자는 각각 1바이트를 차지하며, 멀티바이트 문자는 1바이트 이상을 차지합니다. Milvus는 대문자, 소문자, 숫자 또는 특수 문자의 특정 조합을 요구하지 않습니다.</p>
<p>길이 제한을 변경하려면 <code translate="no">proxy.minPasswordLength</code> 및 <code translate="no">proxy.maxPasswordLength</code> 를 구성하십시오. 최대 길이는 72바이트를 초과할 수 없습니다. <code translate="no">proxy.maxPasswordLength</code> 의 값이 0 이하이거나 72를 초과하는 경우, 72로 처리됩니다. 구성 방법에 대한 지침은 <a href="/docs/ko/dynamic_config.md">‘실시간 Milvus 구성’을</a> 참조하십시오.</p>
<h2 id="Whats-next" class="common-anchor-header">다음 단계<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>다음과 같은 내용도 알아보시기 바랍니다:
<ul>
<li><a href="/docs/ko/scaleout.md">Milvus 클러스터 확장하기</a></li>
</ul></li>
<li>클라우드에 클러스터를 배포할 준비가 되셨다면:
<ul>
<li><a href="/docs/ko/eks.md">Terraform을 사용하여 Amazon EKS에 Milvus를 배포하는</a> 방법 알아보기</li>
<li><a href="/docs/ko/gcp.md">Kubernetes를 사용하여 GCP에 Milvus 클러스터를 배포하는</a> 방법 알아보기</li>
<li><a href="/docs/ko/azure.md">Kubernetes를 사용하여 Microsoft Azure에 Milvus를 배포하는</a> 방법 알아보기</li>
</ul></li>
</ul>
