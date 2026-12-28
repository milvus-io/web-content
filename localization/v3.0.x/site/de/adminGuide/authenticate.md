---
id: authenticate.md
summary: 'Erfahren Sie, wie Sie die Benutzerauthentifizierung in Milvus verwalten.'
title: Benutzerzugriff authentifizieren
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">Benutzerzugriff authentifizieren<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>In dieser Anleitung wird erläutert, wie Sie die Benutzerauthentifizierung in Milvus verwalten, einschließlich der Aktivierung der Authentifizierung, der Anmeldung als Benutzer und der Änderung von Benutzeranmeldedaten.</p>
<div class="alert note">
<ul>
<li><p>TLS und die Benutzerauthentifizierung sind zwei unterschiedliche Sicherheitsansätze. Wenn Sie in Ihrem Milvus-System sowohl die Benutzerauthentifizierung als auch TLS aktiviert haben, müssen Sie einen Benutzernamen, ein Passwort und die Pfade zu den Zertifikatsdateien angeben. Informationen zum Aktivieren von TLS finden Sie unter <a href="/docs/de/tls.md">„Verschlüsselung während der Übertragung</a>“.</p></li>
<li><p>Die Codeausschnitte auf dieser Seite verwenden „new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient“</a> (Python) für die Interaktion mit Milvus.</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">Benutzerauthentifizierung aktivieren<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>Um die Benutzerauthentifizierung für Ihren Milvus-Server zu aktivieren, setzen Sie `common.security.authorizationEnabled` in der Milvus-Konfigurationsdatei ` <code translate="no">milvus.yaml</code>` auf `true`. Weitere Informationen zu Konfigurationen finden Sie unter <a href="https://milvus.io/docs/configure-docker.md?tab=component">„Milvus mit Docker Compose konfigurieren</a>“.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Um die Benutzerauthentifizierung für Ihren Milvus-Server zu aktivieren, setzen Sie „authorizationEnabled“ in der Milvus-Konfigurationsdatei „ <code translate="no">values.yaml</code> “ auf „true“. Weitere Informationen zu Konfigurationen finden Sie unter <a href="https://milvus.io/docs/configure-helm.md?tab=component">„Milvus mit Helm-Charts konfigurieren</a>“.</p>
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
<p>Um die Authentifizierung zu aktivieren, setzen Sie „ <code translate="no">spec.config.common.security.authorizationEnabled</code> “ im CRD „ <code translate="no">Milvus</code> “ auf „ <code translate="no">true</code> “. Weitere Informationen zu Milvus-CRDs finden Sie unter <a href="https://milvus.io/docs/configure_operator.md?tab=component">„Milvus mit Milvus Operator konfigurieren</a>“.</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">Verbindung zu Milvus mit Authentifizierung herstellen<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>Nachdem Sie die Authentifizierung aktiviert haben, müssen Sie sich mit einem Benutzernamen und einem Passwort bei Milvus anmelden. Standardmäßig wird beim Start von Milvus der Benutzer „ <code translate="no">root</code> “ mit dem Passwort „ <code translate="no">Milvus</code> “ angelegt. Hier ist ein Beispiel dafür, wie Sie sich mit aktiviertem Authentifizierungsmodus unter Verwendung des Standardbenutzers „ <code translate="no">root</code> “ bei Milvus anmelden:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Wenn Sie bei der Verbindung mit Milvus bei aktivierter Authentifizierung kein gültiges Token angeben, erhalten Sie einen gRPC-Fehler.
</div>
<p>Milvus verwendet die Einstellung „ <code translate="no">common.security.defaultRootPassword</code> “ ausschließlich dazu, den Benutzer „ <code translate="no">root</code> “ anzulegen, wenn noch kein Benutzer „ <code translate="no">root</code> “ existiert. Eine spätere Änderung dieser Einstellung hat keinen Einfluss auf das Passwort eines bereits vorhandenen Benutzers „ <code translate="no">root</code> “. Um das Passwort für „ <code translate="no">root</code> “ zu ändern, rufen Sie „ <code translate="no">update_password()</code> “ auf, während Sie als „ <code translate="no">root</code> “ verbunden sind:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Mit dem Befehl „ <code translate="no">reset_connection=True</code> “ verwendet der Client das neue Passwort für nachfolgende Anfragen.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">Neuen Benutzer anlegen<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Erstellen Sie, während Sie als <code translate="no">root</code> angemeldet sind, einen Benutzer mit <code translate="no">create_user()</code>. Wählen Sie ein Passwort mit einer Länge von 6–72 UTF-8-Bytes, sofern Ihre Bereitstellung keine benutzerdefinierten <a href="/docs/de/authenticate.md#Password-requirements">Beschränkungen für die Passwortlänge</a> vorsieht.</p>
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
<p>Weitere Informationen zum Anlegen von Benutzern finden Sie unter <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">Verbindung zu Milvus mit einem neuen Benutzer herstellen<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Stellen Sie die Verbindung mit den Anmeldedaten des neu erstellten Benutzers her:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">Benutzerpasswort aktualisieren<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>Um das Passwort eines Benutzers zu ändern, geben Sie das aktuelle Passwort und ein neues Passwort ein, das denselben <a href="/docs/de/authenticate.md#Password-requirements">Passwortanforderungen</a> entspricht.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Weitere Informationen zum Aktualisieren von Benutzerkennwörtern finden Sie unter <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>.</p>
<p>Falls Sie Ihr altes Passwort vergessen haben, bietet Milvus eine Konfigurationsoption, mit der Sie bestimmte Benutzer als Superuser festlegen können. Dadurch entfällt die Notwendigkeit, das alte Passwort anzugeben, wenn Sie das Passwort zurücksetzen.</p>
<p>Standardmäßig ist das Feld „ <code translate="no">common.security.superUsers</code> “ in der Milvus-Konfigurationsdatei leer, was bedeutet, dass alle Benutzer beim Zurücksetzen ihres Passworts das alte Passwort angeben müssen. Sie können jedoch bestimmte Benutzer als Superuser festlegen, die das alte Passwort nicht angeben müssen. Im folgenden Codeausschnitt werden „ <code translate="no">root</code> “ und „ <code translate="no">foo</code> “ als Superuser festgelegt.</p>
<p>Sie sollten den folgenden Konfigurationspunkt in die Milvus-Konfigurationsdatei einfügen, die den Betrieb Ihrer Milvus-Instanz regelt.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">Einen Benutzer löschen<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Um einen Benutzer zu löschen, verwenden Sie die Methode „ <code translate="no">drop_user()</code> “.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Sie dürfen nicht der Benutzer sein, der gelöscht werden soll. Andernfalls wird ein Fehler ausgelöst.
</div>
<h2 id="List-all-users" class="common-anchor-header">Alle Benutzer auflisten<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>Alle Benutzer auflisten.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">Metrik-Port schützen<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>Der Metrik-Port (Standard: <code translate="no">9091</code>) bedient <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/telemetry</code>, <code translate="no">/debug/pprof/*</code> sowie die Webkonsole. Die Einstellung „ <code translate="no">common.security.adminAuthEnabled</code> “ legt fest, ob für diese Endpunkte eine HTTP-Basic-Authentifizierung ( <code translate="no">root</code> ) erforderlich ist. Die Standardeinstellung lautet „ <code translate="no">false</code> “. Um diese Funktion zu aktivieren, fügen Sie Folgendes zur Milvus-Konfigurationsdatei hinzu:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Mit dieser Einstellung bleiben Zustandsprüfungen und Metrik-Abrufe weiterhin offen. Anfragen, die weder einen „ <code translate="no">Origin</code> “-Header noch „Fetch Metadata“-Header enthalten, müssen den Header „ <code translate="no">X-Milvus-Admin-Request: true</code> “ enthalten. Aktualisieren Sie die Clients, die diese Endpunkte aufrufen – beispielsweise Skripte für das ordnungsgemäße Herunterfahren und zur Profilerstellung –, bevor Sie die Einstellung aktivieren. Der Metrik-Port verwendet weiterhin reines HTTP; stellen Sie ihn daher nur in einem vertrauenswürdigen Netzwerk oder hinter einem TLS-Proxy bereit. Diese Einstellung kann nicht über <code translate="no">/management/config/alter</code> geändert werden.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">Autorisierung für die Clusterdiagnose<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>Einige Endpunkte am Metrik-Port, die gRPC-Operation „ <code translate="no">GetMetrics</code> “ sowie ein RESTful-Quota-Endpunkt melden Daten über den gesamten Cluster: Knotenadressen und Hardware, Segmente, Aufgaben sowie die Größe und Zeilenanzahl jeder Sammlung in jeder Datenbank.</p>
<table>
<thead>
<tr><th>Endpunkt oder Operation</th><th>Was wird zurückgegeben</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC), einschließlich der Metrik „ <code translate="no">system_info</code> “</td><td>Über das Metrik-Framework gemeldete Cluster- und Knoteninformationen</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful; der Server nutzt im Hintergrund einen internen „ <code translate="no">GetQuotaMetrics</code> “-RPC)</td><td>Metriken zu Cluster-Quoten und Ratenbegrenzung</td></tr>
<tr><td>Diagnose-Routen der Webkonsole am Metrik-Port unter <code translate="no">/api/v1</code>: <code translate="no">/api/v1/_cluster/info</code>, <code translate="no">/api/v1/_qc/*</code>, <code translate="no">/api/v1/_qn/*</code>, <code translate="no">/api/v1/_dc/*</code>, <code translate="no">/api/v1/_dn/*</code>, <code translate="no">/api/v1/_index/list</code></td><td>QueryCoord-, QueryNode-, DataCoord- und DataNode-Verteilungen, Ziele, Replikate, Ressourcengruppen, Segmente, Aufgaben und Indizes</td></tr>
</tbody>
</table>
<p>Ab Milvus v3.0.8 sind für alle oben genannten Elemente Cluster-Admin-Rechte erforderlich, wenn „ <code translate="no">common.security.authorizationEnabled</code> “ auf „ <code translate="no">true</code> “ gesetzt ist. Ein Aufrufer übergibt in einem der folgenden Fälle:</p>
<ul>
<li>Der Aufrufer ist „ <code translate="no">root</code> “ (mit dem Standardwert „ <code translate="no">common.security.rootShouldBindRole: false</code> “).</li>
<li>Der Aufrufer verfügt über die integrierte Rolle „ <code translate="no">admin</code> “.</li>
<li>Der Aufrufer verfügt über eine Rolle, der die Berechtigungsgruppe „ <code translate="no">ClusterAdmin</code> “ oder die Berechtigung „ <code translate="no">ManageOwnership</code> “ zugewiesen wurde, wobei sowohl „ <code translate="no">db_name</code> “ als auch „ <code translate="no">collection_name</code> “ auf „ <code translate="no">*</code> “ gesetzt sind.</li>
</ul>
<p>Diese Prüfung umfasst nur die oben aufgeführten Endpunkte.</p>
<p>Diese Prüfung wird auch dann ausgeführt, wenn <code translate="no">adminAuthEnabled</code> auf <code translate="no">false</code> gesetzt ist. Bei deaktiviertem Management-Gate authentifiziert die Webkonsole-API (<code translate="no">/api/v1/_*</code>) am Metrik-Port jeden konfigurierten Benutzer: Eine Anfrage ohne gültige Benutzeranmeldedaten wird mit einem HTTP-401-Fehler auf der Authentifizierungsebene des Ports abgelehnt, und eine Anfrage, die zwar authentifiziert ist, aber nicht über die Berechtigung „cluster-admin“ verfügt, wird von dieser Überprüfung mit einem HTTP-403-Fehler abgelehnt. Ist „ <code translate="no">adminAuthEnabled</code> “ aktiviert, passieren zunächst nur Anfragen an <code translate="no">root</code> das Management-Gate, und solche Anfragen durchlaufen anschließend diese Prüfung. Wenn die Autorisierung deaktiviert ist, ändert sich nichts.</p>
<p>Die Diagnosen der Webkonsole sind vom Prometheus-Scraping getrennt: Health-Probes und das Abrufen von Metriken über den Metrik-Port bleiben unabhängig von dieser Einstellung aktiv.</p>
<h2 id="Limitations" class="common-anchor-header">Einschränkungen<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">Anforderungen an den Benutzernamen<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Benutzernamen dürfen nicht leer sein und nicht mehr als 32 Zeichen umfassen. Sie müssen mit einem Buchstaben oder einem Unterstrich beginnen und dürfen nur Buchstaben, Zahlen, Unterstriche (<code translate="no">_</code>) sowie zusätzliche Zeichen enthalten, die unter „ <code translate="no">proxy.nameValidation.allowedChars</code> “ konfiguriert wurden (standardmäßig „<code translate="no">$</code> “).</p>
<h3 id="Password-requirements" class="common-anchor-header">Anforderungen an Passwörter<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Passwörter müssen standardmäßig 6–72 UTF-8-Bytes lang sein. ASCII-Zeichen belegen jeweils ein Byte; Multibyte-Zeichen belegen mehr als ein Byte. Milvus schreibt keine bestimmte Kombination aus Großbuchstaben, Kleinbuchstaben, Zahlen oder Sonderzeichen vor.</p>
<p>Um die Längenbeschränkungen zu ändern, konfigurieren Sie „ <code translate="no">proxy.minPasswordLength</code> “ und „ <code translate="no">proxy.maxPasswordLength</code> “. Der Maximalwert darf 72 Bytes nicht überschreiten. Ein Wert von „ <code translate="no">proxy.maxPasswordLength</code> “ von null oder weniger bzw. über 72 wird als 72 behandelt. Anweisungen zur Konfiguration finden Sie unter <a href="/docs/de/dynamic_config.md">„Milvus on the Fly konfigurieren</a>“.</p>
<h2 id="Whats-next" class="common-anchor-header">Was kommt als Nächstes?<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Möglicherweise möchten Sie auch erfahren, wie Sie:
<ul>
<li><a href="/docs/de/scaleout.md">einen Milvus-Cluster skalieren</a></li>
</ul></li>
<li>Wenn Sie bereit sind, Ihren Cluster in der Cloud bereitzustellen:
<ul>
<li>Erfahren Sie, wie Sie <a href="/docs/de/eks.md">Milvus mit Terraform auf Amazon EKS bereitstellen</a></li>
<li>Erfahren Sie, wie Sie <a href="/docs/de/gcp.md">einen Milvus-Cluster auf GCP mit Kubernetes bereitstellen</a></li>
<li>Erfahren Sie, wie Sie <a href="/docs/de/azure.md">Milvus auf Microsoft Azure mit Kubernetes bereitstellen</a></li>
</ul></li>
</ul>
