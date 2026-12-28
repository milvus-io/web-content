---
id: authenticate.md
summary: Découvrez comment gérer l'authentification des utilisateurs dans Milvus.
title: Authentification des utilisateurs
---
<h1 id="Authenticate-User-Access" class="common-anchor-header">Authentification des utilisateurs<button data-href="#Authenticate-User-Access" class="anchor-icon" translate="no">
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
    </button></h1><p>Ce guide explique comment gérer l'authentification des utilisateurs dans Milvus, notamment comment activer l'authentification, se connecter en tant qu'utilisateur et modifier les identifiants des utilisateurs.</p>
<div class="alert note">
<ul>
<li><p>Le protocole TLS et l’authentification des utilisateurs sont deux approches de sécurité distinctes. Si vous avez activé à la fois l’authentification des utilisateurs et le protocole TLS dans votre système Milvus, vous devez fournir un nom d’utilisateur, un mot de passe et les chemins d’accès aux fichiers de certificats. Pour plus d’informations sur l’activation du protocole TLS, reportez-vous à la section « <a href="/docs/fr/tls.md">Chiffrement en transit</a> ».</p></li>
<li><p>Les extraits de code présentés sur cette page utilisent `new <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/About.md">MilvusClient</a> ` (Python) pour interagir avec Milvus.</p></li>
</ul>
</div>
<h2 id="Enable-user-authentication" class="common-anchor-header">Activer l’authentification des utilisateurs<button data-href="#Enable-user-authentication" class="anchor-icon" translate="no">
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
<p>Pour activer l’authentification des utilisateurs sur votre serveur Milvus, définissez common.security.authorizationEnabled sur true dans le fichier de configuration Milvus <code translate="no">milvus.yaml</code>. Pour plus d’informations sur les configurations, consultez la section « <a href="https://milvus.io/docs/configure-docker.md?tab=component">Configurer Milvus avec Docker Compose</a> ».</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-string">...</span>
<span class="hljs-attr">common:</span>
<span class="hljs-string">...</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">authorizationEnabled:</span> <span class="hljs-literal">true</span>
<span class="hljs-string">...</span>
<button class="copy-code-btn"></button></code></pre>
</div>
<div class="filter-helm">
<p>Pour activer l’authentification des utilisateurs sur votre serveur Milvus, définissez authorizationEnabled sur « true » dans le fichier de configuration de Milvus <code translate="no">values.yaml</code>. Pour plus d’informations sur les configurations, consultez la section « <a href="https://milvus.io/docs/configure-helm.md?tab=component">Configurer Milvus avec Helm Charts</a> ».</p>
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
<p>Pour activer l’authentification, définissez ` <code translate="no">spec.config.common.security.authorizationEnabled</code> ` sur ` <code translate="no">true</code> ` dans le CRD « <code translate="no">Milvus</code> ». Pour plus d’informations sur le CRD Milvus, consultez la section « <a href="https://milvus.io/docs/configure_operator.md?tab=component">Configurer Milvus avec Milvus Operator</a> ».</p>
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
<h2 id="Connect-to-Milvus-with-authentication" class="common-anchor-header">Se connecter à Milvus avec l’authentification<button data-href="#Connect-to-Milvus-with-authentication" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois l’authentification activée, vous devez vous connecter à Milvus à l’aide d’un nom d’utilisateur et d’un mot de passe. Par défaut, l’utilisateur « <code translate="no">root</code> » est créé avec le mot de passe « <code translate="no">Milvus</code> » lors du démarrage de Milvus. Voici un exemple illustrant comment se connecter à Milvus avec l’authentification activée en utilisant l’utilisateur par défaut « <code translate="no">root</code> » :</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># use default `root` user to connect to Milvus</span>

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>, <span class="hljs-comment"># replace with your own Milvus server address</span>
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
) 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Si vous ne fournissez pas de jeton valide lors de la connexion à Milvus avec l’authentification activée, vous recevrez une erreur gRPC.
</div>
<p>Milvus utilise le paramètre <code translate="no">common.security.defaultRootPassword</code> uniquement pour créer l’utilisateur <code translate="no">root</code> lorsqu’aucun utilisateur <code translate="no">root</code> n’existe. La modification ultérieure de ce paramètre ne modifie pas le mot de passe d’un utilisateur <code translate="no">root</code> existant. Pour modifier le mot de passe <code translate="no">root</code>, appelez <code translate="no">update_password()</code> tout en étant connecté en tant que <code translate="no">root</code>:</p>
<pre><code translate="no" class="language-python">client.update_password(
    user_name=<span class="hljs-string">&quot;root&quot;</span>,
    old_password=<span class="hljs-string">&quot;Milvus&quot;</span>,
    new_password=<span class="hljs-string">&quot;&lt;your_new_password&gt;&quot;</span>,
    reset_connection=<span class="hljs-literal">True</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Avec <code translate="no">reset_connection=True</code>, le client utilise le nouveau mot de passe pour les requêtes suivantes.</p>
<h2 id="Create-a-new-user" class="common-anchor-header">Créer un nouvel utilisateur<button data-href="#Create-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois connecté en tant que <code translate="no">root</code>, créez un utilisateur à l’aide de la commande <code translate="no">create_user()</code>. Choisissez un mot de passe de 6 à 72 octets UTF-8, sauf si votre déploiement utilise <a href="/docs/fr/authenticate.md#Password-requirements">des limites de longueur de mot de passe</a> personnalisées.</p>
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
<p>Pour plus d’informations sur la création d’utilisateurs, consultez la fonction <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/create_user.md">create_user()</a>.</p>
<h2 id="Connect-to-Milvus-with-a-new-user" class="common-anchor-header">Se connecter à Milvus avec un nouvel utilisateur<button data-href="#Connect-to-Milvus-with-a-new-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Connectez-vous à l’aide des identifiants de l’utilisateur nouvellement créé :</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># connect to milvus with the newly created user</span>

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;user_1:P@ssw0rd&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Update-user-password" class="common-anchor-header">Mettre à jour le mot de passe d’un utilisateur<button data-href="#Update-user-password" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour modifier le mot de passe d’un utilisateur, indiquez le mot de passe actuel et un nouveau mot de passe répondant aux mêmes <a href="/docs/fr/authenticate.md#Password-requirements">exigences</a>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># update password</span>

client.update_password(
    user_name=<span class="hljs-string">&quot;user_1&quot;</span>,
    old_password=<span class="hljs-string">&quot;P@ssw0rd&quot;</span>,
    new_password=<span class="hljs-string">&quot;P@ssw0rd123&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Pour plus d'informations sur la mise à jour des mots de passe des utilisateurs, consultez la fonction <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Authentication/update_password.md">update_password()</a>.</p>
<p>Si vous oubliez votre ancien mot de passe, Milvus propose un paramètre de configuration qui vous permet de désigner certains utilisateurs comme super-utilisateurs. Cela évite d’avoir à saisir l’ancien mot de passe lors de la réinitialisation du mot de passe.</p>
<p>Par défaut, le champ « <code translate="no">common.security.superUsers</code> » du fichier de configuration de Milvus est vide, ce qui signifie que tous les utilisateurs doivent fournir l’ancien mot de passe lors de la réinitialisation de leur mot de passe. Cependant, vous pouvez désigner des utilisateurs spécifiques comme super-utilisateurs, qui n’auront pas besoin de fournir l’ancien mot de passe. Dans l’extrait de code ci-dessous, <code translate="no">root</code> et <code translate="no">foo</code> sont désignés comme super-utilisateurs.</p>
<p>Vous devez ajouter l'élément de configuration ci-dessous dans le fichier de configuration de Milvus qui régit le fonctionnement de votre instance Milvus.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
    <span class="hljs-attr">security:</span>
        <span class="hljs-attr">superUsers:</span> <span class="hljs-string">root,</span> <span class="hljs-string">foo</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Drop-a-user" class="common-anchor-header">Supprimer un utilisateur<button data-href="#Drop-a-user" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour supprimer un utilisateur, utilisez la méthode ` <code translate="no">drop_user()</code> `.</p>
<pre><code translate="no" class="language-python">client.drop_user(user_name=<span class="hljs-string">&quot;user_1&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
Pour supprimer un utilisateur, vous ne devez pas être l'utilisateur concerné. Sinon, une erreur sera générée.
</div>
<h2 id="List-all-users" class="common-anchor-header">Lister tous les utilisateurs<button data-href="#List-all-users" class="anchor-icon" translate="no">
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
    </button></h2><p>Répertorier tous les utilisateurs.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># list all users</span>

client.list_users()
<button class="copy-code-btn"></button></code></pre>
<h2 id="Protect-the-metrics-port" class="common-anchor-header">Protéger le port des métriques<button data-href="#Protect-the-metrics-port" class="anchor-icon" translate="no">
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
    </button></h2><p>Le port des métriques (par défaut <code translate="no">9091</code>) dessert <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/telemetry</code>, <code translate="no">/debug/pprof/*</code> et la console web. Le paramètre <code translate="no">common.security.adminAuthEnabled</code> détermine si ces points de terminaison nécessitent une authentification HTTP de base <code translate="no">root</code>. Sa valeur par défaut est <code translate="no">false</code>. Pour l’activer, ajoutez ce qui suit au fichier de configuration de Milvus :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">common:</span>
  <span class="hljs-attr">security:</span>
    <span class="hljs-attr">adminAuthEnabled:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Avec ce paramètre, les sondes de santé et la collecte de métriques restent accessibles. Les requêtes qui ne comportent ni en-tête « <code translate="no">Origin</code> » ni en-têtes « Fetch Metadata » doivent inclure l’en-tête « <code translate="no">X-Milvus-Admin-Request: true</code> ». Mettez à jour les clients qui appellent ces points de terminaison, tels que les scripts d’arrêt en douceur et de profilage, avant d’activer ce paramètre. Le port des métriques utilise toujours le protocole HTTP en clair ; ne l’exposez donc que sur un réseau de confiance ou derrière un proxy TLS. Ce paramètre ne peut pas être modifié via <code translate="no">/management/config/alter</code>.</p>
<h2 id="Cluster-diagnostics-authorization" class="common-anchor-header">Autorisation des diagnostics de cluster<button data-href="#Cluster-diagnostics-authorization" class="anchor-icon" translate="no">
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
    </button></h2><p>Certains points de terminaison sur le port des métriques, l’opération gRPC ` <code translate="no">GetMetrics</code> ` et un point de terminaison RESTful de quota fournissent des données sur l’ensemble du cluster : adresses et matériel des nœuds, segments, tâches, ainsi que la taille et le nombre de lignes de chaque collection dans chaque base de données.</p>
<table>
<thead>
<tr><th>Point de terminaison ou opération</th><th>Ce qu’il renvoie</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">GetMetrics</code> (gRPC), y compris la métrique <code translate="no">system_info</code> </td><td>Informations sur le cluster et les nœuds transmises via le framework de métriques</td></tr>
<tr><td><code translate="no">POST /v2/vectordb/quotacenter/describe</code> (RESTful ; le serveur s’appuie sur un RPC « <code translate="no">GetQuotaMetrics</code> » interne)</td><td>Métriques de quota et de limitation de débit du cluster</td></tr>
<tr><td>Les routes de diagnostic de la console Web sur le port des métriques, sous <code translate="no">/api/v1</code>: <code translate="no">/api/v1/_cluster/info</code>, <code translate="no">/api/v1/_qc/*</code>, <code translate="no">/api/v1/_qn/*</code>, <code translate="no">/api/v1/_dc/*</code>, <code translate="no">/api/v1/_dn/*</code>, <code translate="no">/api/v1/_index/list</code></td><td>Distributions, cibles, répliques, groupes de ressources, segments, tâches et index de QueryCoord, QueryNode, DataCoord et DataNode</td></tr>
</tbody>
</table>
<p>À partir de Milvus v3.0.8, lorsque ` <code translate="no">common.security.authorizationEnabled</code> ` est défini sur ` <code translate="no">true</code>`, toutes les opérations ci-dessus nécessitent des privilèges d’administrateur de cluster. Un appelant transmet l’une des valeurs suivantes :</p>
<ul>
<li>L'appelant est <code translate="no">root</code> (avec la valeur par défaut <code translate="no">common.security.rootShouldBindRole: false</code>).</li>
<li>L'appelant dispose du rôle intégré « <code translate="no">admin</code> ».</li>
<li>L'appelant dispose d'un rôle auquel a été attribué le groupe de privilèges « <code translate="no">ClusterAdmin</code> » ou le privilège « <code translate="no">ManageOwnership</code> », avec les paramètres « <code translate="no">db_name</code> » et « <code translate="no">collection_name</code> » tous deux définis sur « <code translate="no">*</code> ».</li>
</ul>
<p>Cette vérification ne concerne que les points de terminaison répertoriés ci-dessus.</p>
<p>Cette vérification s’effectue même lorsque <code translate="no">adminAuthEnabled</code> est <code translate="no">false</code>. Lorsque la passerelle de gestion est désactivée, l’API de la console Web (<code translate="no">/api/v1/_*</code>) sur le port des métriques authentifie tout utilisateur configuré : une requête ne comportant pas d’identifiants utilisateur valides est refusée avec un code HTTP 401 au niveau de la couche d’authentification du port, et une requête authentifiée mais ne disposant pas de l’autorisation « cluster-admin » est refusée avec un code HTTP 403 par ce contrôle. Lorsque l’option « <code translate="no">adminAuthEnabled</code> » est activée, seules les requêtes de type <code translate="no">root</code> franchissent la barrière de gestion dès le départ, et ces requêtes passent ensuite ce contrôle. Lorsque l’autorisation est désactivée, rien ne change.</p>
<p>Les diagnostics de la console web sont indépendants de la collecte de données par Prometheus : les sondes de santé et la collecte des métriques sur le port des métriques restent actives quel que soit ce paramètre.</p>
<h2 id="Limitations" class="common-anchor-header">Limitations<button data-href="#Limitations" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Username-requirements" class="common-anchor-header">Exigences relatives au nom d’utilisateur<button data-href="#Username-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Les noms d’utilisateur ne doivent pas être vides ni dépasser 32 caractères. Ils doivent commencer par une lettre ou un trait de soulignement et ne contenir que des lettres, des chiffres, des traits de soulignement (<code translate="no">_</code>) et tout caractère supplémentaire configuré dans <code translate="no">proxy.nameValidation.allowedChars</code> (<code translate="no">$</code> par défaut).</p>
<h3 id="Password-requirements" class="common-anchor-header">Exigences relatives aux mots de passe<button data-href="#Password-requirements" class="anchor-icon" translate="no">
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
    </button></h3><p>Par défaut, les mots de passe doivent comporter entre 6 et 72 octets UTF-8. Les caractères ASCII occupent chacun un octet ; les caractères multioctets en occupent plusieurs. Milvus n’impose pas de combinaison spécifique de lettres majuscules, de lettres minuscules, de chiffres ou de caractères spéciaux.</p>
<p>Pour modifier les limites de longueur, configurez les paramètres <code translate="no">proxy.minPasswordLength</code> et <code translate="no">proxy.maxPasswordLength</code>. La longueur maximale ne peut pas dépasser 72 octets. Une valeur de <code translate="no">proxy.maxPasswordLength</code> égale à zéro ou inférieure à zéro, ou supérieure à 72, est considérée comme égale à 72. Pour obtenir des instructions de configuration, consultez la section « <a href="/docs/fr/dynamic_config.md">Configurer Milvus à la volée</a> ».</p>
<h2 id="Whats-next" class="common-anchor-header">Et ensuite ?<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Vous souhaiterez peut-être également apprendre à :
<ul>
<li><a href="/docs/fr/scaleout.md">Faire évoluer un cluster Milvus</a></li>
</ul></li>
<li>Si vous êtes prêt à déployer votre cluster sur le cloud :
<ul>
<li>Découvrez comment <a href="/docs/fr/eks.md">déployer Milvus sur Amazon EKS avec Terraform</a></li>
<li>Découvrez comment <a href="/docs/fr/gcp.md">déployer un cluster Milvus sur GCP avec Kubernetes</a></li>
<li>Découvrez comment <a href="/docs/fr/azure.md">déployer Milvus sur Microsoft Azure avec Kubernetes</a></li>
</ul></li>
</ul>
