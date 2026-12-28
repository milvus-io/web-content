---
id: authenticate.md
summary: 'Узнайте, как настроить аутентификацию пользователей в Milvus.'
title: Аутентификация доступа пользователей
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">Аутентификация доступа пользователей<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>В данном руководстве объясняется, как управлять аутентификацией пользователей в Milvus, включая включение аутентификации, вход в систему от имени пользователя и изменение учетных данных пользователя.</p>
<div class="alert note">
<ul>
<li><p>TLS и аутентификация пользователей — это два разных подхода к обеспечению безопасности. Если в вашей системе Milvus включены как аутентификация пользователей, так и TLS, необходимо указать имя пользователя, пароль и пути к файлам сертификатов. Информацию о том, как включить TLS, см. в разделе <a href="/docs/ru/tls.md">«Шифрование при передаче данных</a>».</p></li>
<li><p>В фрагментах кода на этой странице для взаимодействия с Milvus используется класс new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a> (Python).</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">Включение аутентификации пользователей<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>Чтобы включить аутентификацию пользователей для вашего сервера Milvus, установите значение common.security.authorizationEnabled равным true в файле конфигурации Milvus <code translate="no">milvus.yaml</code>. Дополнительную информацию о конфигурациях см. в разделе <a href="https://milvus.io/docs/configure-docker.md?tab=component">«Настройка Milvus с помощью Docker Compose</a>».</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Чтобы включить аутентификацию пользователей на вашем сервере Milvus, установите для параметра authorizationEnabled значение true в файле конфигурации Milvus <code translate="no">values.yaml</code>. Дополнительную информацию о конфигурациях см. в разделе <a href="https://milvus.io/docs/configure-helm.md?tab=component">«Настройка Milvus с помощью Helm Charts</a>».</p>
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
<p>Чтобы включить аутентификацию, в CRD « <code translate="no">Milvus</code> » установите значение параметра ` <code translate="no">spec.config.common.security.authorizationEnabled</code> ` равным ` <code translate="no">true</code> `. Дополнительную информацию о CRD Milvus см. в разделе <a href="https://milvus.io/docs/configure_operator.md?tab=component">«Настройка Milvus с помощью Milvus Operator</a>».</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">Подключение к Milvus с аутентификацией<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>После включения аутентификации необходимо подключиться к Milvus, используя имя пользователя и пароль. По умолчанию при запуске Milvus создаётся пользователь <code translate="no">root</code> с паролем <code translate="no">Milvus</code>. Ниже приведён пример подключения к Milvus с включенной аутентификацией с использованием пользователя <code translate="no">root</code> по умолчанию:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Если при подключении к Milvus с включенной аутентификацией вы не предоставите действительный токен, вы получите ошибку gRPC.
</div>
<p>Milvus использует настройку <code translate="no">common.security.defaultRootPassword</code> только для создания пользователя <code translate="no">root</code>, если пользователь <code translate="no">root</code> отсутствует. Изменение этой настройки впоследствии не изменяет пароль существующего пользователя <code translate="no">root</code>. Чтобы изменить пароль <code translate="no">root</code>, выполните вызов <code translate="no">update_password()</code>, будучи подключенным как <code translate="no">root</code>:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>С помощью команды ` <code translate="no">reset_connection=True</code>` клиент будет использовать новый пароль для последующих запросов.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">Создание нового пользователя<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Во время подключения в качестве <code translate="no">root</code> создайте пользователя с помощью <code translate="no">create_user()</code>. Выберите пароль длиной 6–72 байта в кодировке UTF-8, если в вашей среде развертывания не используются пользовательские <a href="/docs/ru/authenticate.md#Password-requirements">ограничения на длину пароля</a>.</p>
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
<p>Дополнительную информацию о создании пользователей см. в описании функции <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">Подключение к Milvus с новым пользователем<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Подключитесь, используя учетные данные вновь созданного пользователя:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">Изменение пароля пользователя<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>Чтобы изменить пароль пользователя, укажите текущий пароль и новый пароль, соответствующий тем же <a href="/docs/ru/authenticate.md#Password-requirements">требованиям к паролям</a>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Для получения дополнительной информации об обновлении паролей пользователей см. <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>.</p>
<p>Если вы забыли старый пароль, Milvus предоставляет элемент конфигурации, позволяющий назначить определенных пользователей суперпользователями. Это устраняет необходимость в старом пароле при сбросе пароля.</p>
<p>По умолчанию поле ` <code translate="no">common.security.superUsers</code> ` в конфигурационном файле Milvus пусто, что означает, что все пользователи должны вводить старый пароль при сбросе пароля. Однако вы можете назначить определённых пользователей суперпользователями, которым не нужно вводить старый пароль. В приведённом ниже фрагменте кода <code translate="no">root</code> и <code translate="no">foo</code> назначены суперпользователями.</p>
<p>Вам необходимо добавить приведённый ниже элемент конфигурации в файл настроек Milvus, который регулирует работу вашего экземпляра Milvus.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">Удаление пользователя<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Чтобы удалить пользователя, используйте метод ` <code translate="no">drop_user()</code> `.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Для удаления пользователя вы не можете быть тем пользователем, которого удаляете. В противном случае будет вызвана ошибка.
</div>
<h2 id="List-all-users" class="common-anchor-header">Вывод списка всех пользователей<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>Вывести список всех пользователей.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">Защита порта метрик<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>Порт метрик (по умолчанию <code translate="no">9091</code>) обслуживает <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/telemetry</code>, <code translate="no">/debug/pprof/*</code> и веб-консоль. Параметр <code translate="no">common.security.adminAuthEnabled</code> определяет, требуют ли эти конечные точки HTTP-аутентификацию по методу Basic с использованием <code translate="no">root</code>. По умолчанию установлено значение <code translate="no">false</code>. Чтобы включить его, добавьте следующее в файл конфигурации Milvus:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>При этом параметре проверки работоспособности и сбор метрик остаются открытыми. Запросы, не содержащие ни заголовка <code translate="no">Origin</code>, ни заголовков Fetch Metadata, должны включать заголовок <code translate="no">X-Milvus-Admin-Request: true</code>. Перед включением этого параметра обновите клиенты, которые вызывают эти конечные точки, например скрипты плавного завершения работы и профилирования. Порт метрик по-прежнему использует простой HTTP, поэтому открывайте его доступ только в доверенной сети или за TLS-прокси. Этот параметр нельзя изменить через <code translate="no">/management/config/alter</code>.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">Авторизация диагностики кластера<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>Некоторые конечные точки на порте метрик, операция gRPC ` <code translate="no">GetMetrics</code> ` и конечная точка RESTful для квот предоставляют данные обо всем кластере: адреса и аппаратное обеспечение узлов, сегменты, задачи, а также размер и количество строк каждой коллекции в каждой базе данных.</p>
<table>
<thead>
<tr><th>Конечная точка или операция</th><th>Что возвращается</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC), включая метрику <code translate="no">system_info</code> </td><td>Информация о кластере и узлах, передаваемая через инфраструктуру метрик</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful; сервер реализует его с помощью внутреннего RPC-вызова <code translate="no">GetQuotaMetrics</code> )</td><td>Метрики квот кластера и ограничения скорости</td></tr>
<tr><td>Диагностические маршруты веб-консоли на порту метрик, в разделе <code translate="no">/api/v1</code>: <code translate="no">/api/v1/_cluster/info</code>, <code translate="no">/api/v1/_qc/*</code>, <code translate="no">/api/v1/_qn/*</code>, <code translate="no">/api/v1/_dc/*</code>, <code translate="no">/api/v1/_dn/*</code>, <code translate="no">/api/v1/_index/list</code></td><td>Распределения, цели, реплики, группы ресурсов, сегменты, задачи и индексы QueryCoord, QueryNode, DataCoord и DataNode</td></tr>
</tbody>
</table>
<p>Начиная с Milvus v3.0.8, если <code translate="no">common.security.authorizationEnabled</code> установлено в значение <code translate="no">true</code>, для всех вышеперечисленных операций требуются права кластерного администратора. Вызывающая сторона передаёт параметр в любом из следующих случаев:</p>
<ul>
<li>Вызывающий пользователь является <code translate="no">root</code> (по умолчанию <code translate="no">common.security.rootShouldBindRole: false</code>).</li>
<li>Вызывающий пользователь имеет встроенную роль <code translate="no">admin</code>.</li>
<li>Вызывающий пользователь имеет роль, которой была предоставлена группа привилегий « <code translate="no">ClusterAdmin</code> » или привилегия « <code translate="no">ManageOwnership</code> », при этом значения параметров « <code translate="no">db_name</code> » и « <code translate="no">collection_name</code> » установлены в « <code translate="no">*</code> ».</li>
</ul>
<p>Эта проверка охватывает только перечисленные выше конечные точки.</p>
<p>Эта проверка выполняется даже в том случае, если <code translate="no">adminAuthEnabled</code> имеет значение <code translate="no">false</code>. Если шлюз управления отключен, API веб-консоли (<code translate="no">/api/v1/_*</code>) на порте метрик аутентифицирует любого настроенного пользователя: запрос, не содержащий действительных учетных данных пользователя, отклоняется с кодом HTTP 401 на уровне аутентификации порта, а запрос, прошедший аутентификацию, но не имеющий прав кластерного администратора, отклоняется с кодом HTTP 403 данной проверкой. Если включена опция « <code translate="no">adminAuthEnabled</code> », только запросы <code translate="no">root</code> изначально проходят шлюз управления, и такие запросы затем проходят эту проверку. При отключенной авторизации ничего не меняется.</p>
<p>Диагностика веб-консоли не связана со сбором данных Prometheus: проверки работоспособности и сбор метрик через порт метрик остаются открытыми независимо от этого параметра.</p>
<h2 id="Limitations" class="common-anchor-header">Ограничения<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">Требования к имени пользователя<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Имя пользователя не должно быть пустым или превышать 32 символа. Оно должно начинаться с буквы или подчеркивания и содержать только буквы, цифры, подчеркивания (<code translate="no">_</code>) и любые дополнительные символы, настроенные в <code translate="no">proxy.nameValidation.allowedChars</code> (по умолчанию —<code translate="no">$</code> ).</p>
<h3 id="Password-requirements" class="common-anchor-header">Требования к паролям<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>По умолчанию длина паролей должна составлять от 6 до 72 байтов в кодировке UTF-8. Каждый символ ASCII занимает один байт; многобайтовые символы занимают более одного байта. Milvus не требует определённого сочетания заглавных букв, строчных букв, цифр или специальных символов.</p>
<p>Чтобы изменить ограничения по длине, настройте параметры <code translate="no">proxy.minPasswordLength</code> и <code translate="no">proxy.maxPasswordLength</code>. Максимальная длина не может превышать 72 байта. Значение <code translate="no">proxy.maxPasswordLength</code>, равное нулю или меньше, либо превышающее 72, интерпретируется как 72. Инструкции по настройке см. в разделе <a href="/docs/ru/dynamic_config.md">«Настройка Milvus на лету</a>».</p>
<h2 id="Whats-next" class="common-anchor-header">Что дальше<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Возможно, вам также будет интересно узнать, как:
<ul>
<li><a href="/docs/ru/scaleout.md">Масштабировать кластер Milvus</a></li>
</ul></li>
<li>Если вы готовы развернуть кластер в облаке:
<ul>
<li>Узнайте, как <a href="/docs/ru/eks.md">развернуть Milvus на Amazon EKS с помощью Terraform</a></li>
<li>Узнайте, как <a href="/docs/ru/gcp.md">развернуть кластер Milvus на GCP с помощью Kubernetes</a></li>
<li>Узнайте, как <a href="/docs/ru/azure.md">развернуть Milvus на Microsoft Azure с помощью Kubernetes</a></li>
</ul></li>
</ul>
