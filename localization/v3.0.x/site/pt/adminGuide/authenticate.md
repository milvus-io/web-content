---
id: authenticate.md
summary: Saiba como gerir a autenticação de utilizadores no Milvus.
title: Autenticar o acesso do utilizador
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">Autenticar o acesso do utilizador<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>Este guia explica como gerir a autenticação de utilizadores no Milvus, incluindo a ativação da autenticação, a ligação como utilizador e a alteração das credenciais de utilizador.</p>
<div class="alert note">
<ul>
<li><p>O TLS e a autenticação de utilizadores são duas abordagens de segurança distintas. Se tiver ativado tanto a autenticação de utilizadores como o TLS no seu sistema Milvus, deve fornecer um nome de utilizador, uma palavra-passe e os caminhos dos ficheiros de certificados. Para obter informações sobre como ativar o TLS, consulte <a href="/docs/pt/tls.md">«Encriptação em trânsito</a>».</p></li>
<li><p>Os trechos de código nesta página utilizam o `new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a> ` (Python) para interagir com o Milvus.</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">Ativar a autenticação de utilizadores<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>Para ativar a autenticação de utilizadores no seu servidor Milvus, defina `common.security.authorizationEnabled` como `true` no ficheiro de configuração do Milvus <code translate="no">milvus.yaml</code>. Para mais informações sobre configurações, consulte <a href="https://milvus.io/docs/configure-docker.md?tab=component">«Configurar o Milvus com o Docker Compose</a>».</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Para ativar a autenticação de utilizadores no seu servidor Milvus, defina `authorizationEnabled` como `true` no ficheiro de configuração do Milvus <code translate="no">values.yaml</code>. Para mais informações sobre configurações, consulte <a href="https://milvus.io/docs/configure-helm.md?tab=component">«Configurar o Milvus com Helm Charts</a>».</p>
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
<p>Para ativar a autenticação, defina ` <code translate="no">spec.config.common.security.authorizationEnabled</code> ` como ` <code translate="no">true</code> ` no CRD ` <code translate="no">Milvus</code> `. Para mais informações sobre o CRD do Milvus, consulte <a href="https://milvus.io/docs/configure_operator.md?tab=component">«Configurar o Milvus com o Milvus Operator</a>».</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">Ligar-se ao Milvus com autenticação<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>Após ativar a autenticação, terá de se ligar ao Milvus utilizando um nome de utilizador e uma palavra-passe. Por predefinição, o utilizador « <code translate="no">root</code> » é criado com a palavra-passe « <code translate="no">Milvus</code> » quando o Milvus é iniciado. Segue-se um exemplo de como se ligar ao Milvus com a autenticação ativada, utilizando o utilizador « <code translate="no">root</code> » predefinido:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Se não fornecer um token válido ao ligar-se ao Milvus com a autenticação ativada, receberá um erro gRPC.
</div>
<p>O Milvus utiliza a configuração <code translate="no">common.security.defaultRootPassword</code> apenas para criar o utilizador <code translate="no">root</code> quando não existe nenhum utilizador <code translate="no">root</code>. Alterar esta configuração posteriormente não altera a palavra-passe de um utilizador <code translate="no">root</code> já existente. Para alterar a palavra-passe <code translate="no">root</code>, chame <code translate="no">update_password()</code> enquanto estiver ligado como <code translate="no">root</code>:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Com <code translate="no">reset_connection=True</code>, o cliente utiliza a nova palavra-passe para os pedidos subsequentes.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">Criar um novo utilizador<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Enquanto estiver ligado como <code translate="no">root</code>, crie um utilizador com <code translate="no">create_user()</code>. Escolha uma palavra-passe com 6 a 72 bytes UTF-8, a menos que a sua implementação utilize <a href="/docs/pt/authenticate.md#Password-requirements">limites</a> personalizados <a href="/docs/pt/authenticate.md#Password-requirements">para o comprimento da palavra-passe</a>.</p>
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
<p>Para mais informações sobre a criação de utilizadores, consulte <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">Ligar-se ao Milvus com um novo utilizador<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Ligue-se utilizando as credenciais do utilizador recém-criado:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">Atualizar a palavra-passe do utilizador<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>Para alterar a palavra-passe de um utilizador, forneça a palavra-passe atual e uma nova palavra-passe que cumpra os mesmos <a href="/docs/pt/authenticate.md#Password-requirements">requisitos</a>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Para mais informações sobre a atualização de palavras-passe de utilizadores, consulte <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>.</p>
<p>Se se esquecer da sua palavra-passe antiga, o Milvus disponibiliza um item de configuração que lhe permite designar determinados utilizadores como superutilizadores. Isto elimina a necessidade de introduzir a palavra-passe antiga ao redefinir a palavra-passe.</p>
<p>Por predefinição, o campo « <code translate="no">common.security.superUsers</code> » no ficheiro de configuração do Milvus está vazio, o que significa que todos os utilizadores têm de fornecer a palavra-passe antiga ao redefinirem a sua palavra-passe. No entanto, pode designar utilizadores específicos como superutilizadores, que não precisam de fornecer a palavra-passe antiga. No trecho de código abaixo, « <code translate="no">root</code> » e « <code translate="no">foo</code> » são designados como superutilizadores.</p>
<p>Deve adicionar o item de configuração abaixo no ficheiro de configuração do Milvus que rege o funcionamento da sua instância do Milvus.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">Eliminar um utilizador<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Para eliminar um utilizador, utilize o método <code translate="no">drop_user()</code>.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Para eliminar um utilizador, não pode ser o próprio utilizador a ser eliminado. Caso contrário, será gerado um erro.
</div>
<h2 id="List-all-users" class="common-anchor-header">Listar todos os utilizadores<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>Listar todos os utilizadores.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">Proteger a porta de métricas<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>A porta de métricas (padrão <code translate="no">9091</code>) serve <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/telemetry</code>, <code translate="no">/debug/pprof/*</code> e a consola web. A definição <code translate="no">common.security.adminAuthEnabled</code> controla se estes pontos finais exigem autenticação HTTP Básica <code translate="no">root</code>. O valor predefinido é <code translate="no">false</code>. Para ativá-la, adicione o seguinte ao ficheiro de configuração do Milvus:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Com esta configuração, as verificações de integridade e a recolha de métricas permanecem abertas. Os pedidos que não incluam nem o cabeçalho « <code translate="no">Origin</code> » nem os cabeçalhos «Fetch Metadata» devem incluir o cabeçalho « <code translate="no">X-Milvus-Admin-Request: true</code> ». Atualize os clientes que acedem a estes pontos de extremidade, tais como scripts de encerramento gradual e de perfilagem, antes de ativar esta configuração. A porta de métricas continua a utilizar HTTP simples, pelo que deve expô-la apenas numa rede de confiança ou atrás de um proxy TLS. Esta configuração não pode ser alterada através de <code translate="no">/management/config/alter</code>.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">Autorização de diagnóstico do cluster<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>Alguns pontos de extremidade na porta de métricas, a operação gRPC « <code translate="no">GetMetrics</code> » e um ponto de extremidade RESTful de quota apresentam dados sobre todo o cluster: endereços e hardware dos nós, segmentos, tarefas e o tamanho e o número de linhas de cada coleção em cada base de dados.</p>
<table>
<thead>
<tr><th>Ponto de extremidade ou operação</th><th>O que devolve</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC), incluindo a métrica <code translate="no">system_info</code> </td><td>Informações sobre o cluster e os nós comunicadas através da estrutura de métricas</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful; o servidor suporta-o com um RPC interno « <code translate="no">GetQuotaMetrics</code> »)</td><td>Métricas de quota e limitação de taxa do cluster</td></tr>
<tr><td>Rotas de diagnóstico da consola Web na porta de métricas, em <code translate="no">/api/v1</code>: <code translate="no">/api/v1/_cluster/info</code>, <code translate="no">/api/v1/_qc/*</code>, <code translate="no">/api/v1/_qn/*</code>, <code translate="no">/api/v1/_dc/*</code>, <code translate="no">/api/v1/_dn/*</code>, <code translate="no">/api/v1/_index/list</code></td><td>Distribuições, destinos, réplicas, grupos de recursos, segmentos, tarefas e índices de QueryCoord, QueryNode, DataCoord e DataNode</td></tr>
</tbody>
</table>
<p>A partir do Milvus v3.0.8, quando <code translate="no">common.security.authorizationEnabled</code> é <code translate="no">true</code>, todas as ações acima requerem privilégios de administrador do cluster. Um chamador passa em qualquer um dos seguintes casos:</p>
<ul>
<li>O chamador é o « <code translate="no">root</code> » (com o valor predefinido « <code translate="no">common.security.rootShouldBindRole: false</code> »).</li>
<li>O chamador possui a função integrada « <code translate="no">admin</code> ».</li>
<li>O chamador possui uma função à qual foi concedido o grupo de privilégios « <code translate="no">ClusterAdmin</code> » ou o privilégio « <code translate="no">ManageOwnership</code> », com « <code translate="no">db_name</code> » e « <code translate="no">collection_name</code> » definidos como « <code translate="no">*</code> ».</li>
</ul>
<p>Esta verificação abrange apenas os pontos finais acima indicados.</p>
<p>Esta verificação é executada mesmo quando <code translate="no">adminAuthEnabled</code> é <code translate="no">false</code>. Com o gate de gestão desativado, a API da consola web (<code translate="no">/api/v1/_*</code>) na porta de métricas autentica qualquer utilizador configurado: um pedido que não contenha credenciais de utilizador válidas é recusado com um código HTTP 401 na camada de autenticação da porta, e um pedido que seja autenticado mas não possua a autorização «cluster-admin» é recusado com um código HTTP 403 por esta verificação. Com a opção « <code translate="no">adminAuthEnabled</code> » ativada, apenas <code translate="no">root</code> passa pelo gate de gestão inicialmente, e essas solicitações passam então por esta verificação. Quando a autorização está desativada, nada muda.</p>
<p>Os diagnósticos da consola web são independentes da recolha de dados pelo Prometheus: as sondas de integridade e a recolha de métricas da porta de métricas permanecem ativas, independentemente desta configuração.</p>
<h2 id="Limitations" class="common-anchor-header">Limitações<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">Requisitos relativos ao nome de utilizador<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Os nomes de utilizador não podem estar vazios nem exceder 32 caracteres. Devem começar por uma letra ou um sublinhado e conter apenas letras, números, sublinhados (<code translate="no">_</code>) e quaisquer caracteres adicionais configurados em <code translate="no">proxy.nameValidation.allowedChars</code> (<code translate="no">$</code> por predefinição).</p>
<h3 id="Password-requirements" class="common-anchor-header">Requisitos para as palavras-passe<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Por predefinição, as palavras-passe devem ter entre 6 e 72 bytes UTF-8. Cada carácter ASCII ocupa um byte; os caracteres multibyte ocupam mais do que um. O Milvus não exige uma combinação específica de letras maiúsculas, letras minúsculas, números ou caracteres especiais.</p>
<p>Para alterar os limites de comprimento, configure <code translate="no">proxy.minPasswordLength</code> e <code translate="no">proxy.maxPasswordLength</code>. O máximo não pode exceder 72 bytes. Um valor de <code translate="no">proxy.maxPasswordLength</code> igual a zero ou inferior, ou superior a 72, é tratado como 72. Para obter instruções de configuração, consulte <a href="/docs/pt/dynamic_config.md">«Configurar o Milvus em tempo real</a>».</p>
<h2 id="Whats-next" class="common-anchor-header">Próximos passos<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Também poderá querer aprender a:
<ul>
<li><a href="/docs/pt/scaleout.md">Dimensionar um cluster Milvus</a></li>
</ul></li>
<li>Se estiver pronto para implementar o seu cluster em nuvens:
<ul>
<li>Saiba como <a href="/docs/pt/eks.md">implementar o Milvus no Amazon EKS com o Terraform</a></li>
<li>Aprenda a <a href="/docs/pt/gcp.md">implementar um cluster Milvus no GCP com o Kubernetes</a></li>
<li>Aprenda a <a href="/docs/pt/azure.md">implementar o Milvus no Microsoft Azure com o Kubernetes</a></li>
</ul></li>
</ul>
