---
id: manage-file-resources.md
title: Gérer les ressources de fichiers
summary: >-
  Enregistrer et gérer les fichiers de dictionnaires externes que les analyseurs
  de texte Milvus peuvent charger lors de l'exécution.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Gérer les ressources de fichiers<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p>Une <strong>ressource de fichier</strong> est une référence enregistrée sur le serveur vers un fichier de dictionnaire externe que les analyseurs de texte utilisent lors de l'exécution. Dans Milvus 3.0, quatre composants d'analyse peuvent charger leurs dictionnaires à partir d'une ressource de fichier plutôt qu'à partir d'un tableau intégré :</p>
<table>
   <tr>
     <th><p><strong>Composant d'analyse</strong></p></th>
     <th><p><strong>Paramètre acceptant une ressource de fichier</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/fr/jieba-tokenizer.md">Tokeniseur Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/fr/stop-filter.md">Filtre d'arrêt</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/fr/decompounder-filter.md">Filtre de décomposition</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/fr/synonym-filter.md">Filtre de synonymes</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Les ressources de fichiers résolvent deux problèmes pratiques liés aux tableaux de dictionnaires intégrés :</p>
<ul>
<li><p>Les véritables dictionnaires sont volumineux. Un vocabulaire Jieba en chinois peut compter des dizaines de milliers de lignes ; les tables de synonymes comportent généralement des milliers de règles. Les intégrer directement dans la configuration de l'analyseur n'est pas envisageable.</p></li>
<li><p>Un même dictionnaire est généralement partagé entre plusieurs collections. L’enregistrer une seule fois, puis le référencer par son nom, permet de limiter la taille des schémas et de réduire les mises à jour du dictionnaire à une seule opération.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Types de ressources de fichiers<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus prend en charge deux types de ressources de fichiers avec des responsabilités de gestion différentes :</p>
<table>
   <tr>
     <th><p><strong>Type</strong></p></th>
     <th><p><strong>Emplacement du fichier</strong></p></th>
     <th><p><strong>Qui gère le fichier</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>À distance</strong></p></td>
     <td><p>Dans le magasin d’objets (MinIO / S3 / GCS / Azure) que votre cluster Milvus est déjà configuré pour utiliser</p></td>
     <td><p>Milvus, via les API client <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Recommandé pour la plupart des déploiements.</p></td>
   </tr>
   <tr>
     <td><p><strong>Local</strong></p></td>
     <td><p>Au même chemin absolu sur le système de fichiers local de chaque composant Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>Vous montez le fichier vous-même, par exemple via un volume Kubernetes</p></td>
     <td><p>Scénarios open source / auto-hébergés où vous préférez gérer les fichiers de dictionnaires en dehors de Milvus.</p></td>
   </tr>
</table>
<p>La suite de cette page présente ces deux types, en commençant par le type « à distance », le plus courant.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Répertoires autorisés et limites de taille<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 introduit des contraintes d’admission qui s’appliquent aux ressources <strong>nouvellement créées</strong> et aux dictionnaires d’analyseurs :</p>
<table>
   <tr>
     <th><p><strong>Ce que vous placez</strong></p></th>
     <th><p><strong>Où cela doit se trouver par défaut</strong></p></th>
     <th><p><strong>Configuré par</strong></p></th>
   </tr>
   <tr>
     <td><p>Ressources de fichiers distants (objets enregistrés)</p></td>
     <td><p>Clés d’objet commençant par <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — par exemple <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (préfixe complet de la clé d’objet ; si vide, utilise la racine du stockage suivie de <code translate="no">file_resource</code>; redémarrage requis)</p></td>
   </tr>
   <tr>
     <td><p>Ressources de fichiers sur les déploiements sur disque local</p></td>
     <td><p>Chemins absolus sous <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (par défaut <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (répertoire absolu ; les chemins de requête locaux peuvent être relatifs à celui-ci)</p></td>
   </tr>
   <tr>
     <td><p>Dictionnaires d’analyseurs locaux (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Chemins sous <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (par défaut <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (répertoire absolu ; les chemins relatifs des dictionnaires y sont rattachés ; redémarrage requis)</p></td>
   </tr>
</table>
<p>Limites de taille, toutes deux fixées par défaut à <strong>64 Mio</strong>:</p>
<ul>
<li>Ressources de fichiers enregistrées : <code translate="no">common.fileResource.maxFileSize</code> (par défaut <code translate="no">64m</code>). Milvus lit l’objet lors de l’ <code translate="no">add_file_resource</code> et rejette les fichiers plus volumineux.</li>
<li>Dictionnaires d’analyseurs : <code translate="no">function.analyzer.max_dict_size</code> (par défaut <code translate="no">67108864</code> octets), appliqués lorsqu’un analyseur nouveau ou modifié charge son dictionnaire.</li>
</ul>
<p>Règles de compatibilité : <strong>les enregistrements et les schémas existants ne sont pas revérifiés.</strong> Les ressources enregistrées avant l’entrée en vigueur de la limite continuent de fonctionner, et les chemins d’accès aux dictionnaires résolus lors de la création du schéma sont conservés ; ainsi, les schémas créés antérieurement ne sont pas réorientés si vous modifiez ultérieurement les répertoires de base. Les modifications apportées à <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> et <code translate="no">function.analyzer.max_dict_size</code> nécessitent un redémarrage.</p>
<h2 id="Prerequisites" class="common-anchor-header">Prérequis<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Pour les ressources de fichiers <strong>distants</strong>, votre déploiement Milvus doit être configuré avec un magasin d’objets. C’est déjà le cas pour la plupart des déploiements — consultez la section <code translate="no">minio:</code> de votre fichier <code translate="no">milvus.yaml</code> (ou les valeurs équivalentes du Helm chart). Notez les valeurs <code translate="no">bucketName</code> et <code translate="no">rootPath</code>; vous en aurez besoin lors de l’enregistrement des ressources de fichiers. Les nouveaux enregistrements doivent placer l’objet sous le préfixe de clé d’objet autorisé — par défaut, la racine du stockage suivie de <code translate="no">file_resource/</code> (voir <a href="#allowed-directories-and-size-limits">Répertoires autorisés et limites de taille</a>).</p></li>
<li><p>Pour les ressources de fichiers <strong>locaux</strong>, vous devez pouvoir placer les fichiers sur chaque pod / conteneur Milvus au même chemin absolu. La manière de procéder dépend de votre déploiement (montage lié, volume basé sur ConfigMap, conteneur d’initialisation, etc.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Enregistrer une ressource de fichier distante<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>L’enregistrement d’une ressource de fichier distante se déroule en trois étapes : <strong>téléverser</strong> le fichier vers le stockage d’objets, <strong>l’enregistrer</strong> auprès de Milvus sous un nom de votre choix, puis le <strong>référencer</strong> depuis n’importe quel analyseur qui en a besoin.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Étape 1. Télécharger le fichier de dictionnaire vers le stockage objet<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilisez vos propres outils (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> ou tout autre client compatible S3) pour placer le fichier dans le compartiment que Milvus est configuré pour utiliser.</p>
<p>Par exemple, si <code translate="no">milvus.yaml</code> contient :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Le téléchargement d’un fichier nommé <code translate="no">chinese_terms.txt</code> dans le sous-répertoire par défaut <code translate="no">file_resource</code> place l’objet à l’adresse <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>L’argument <code translate="no">path</code> que vous transmettrez à <code translate="no">add_file_resource</code> à l’étape 2 correspond à la <strong>clé d’objet complète, incluant le préfixe rootPath et le répertoire <code translate="no">file_resource</code> </strong> — pour l’exemple ci-dessus, <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. Les sous-répertoires imbriqués sous le préfixe sont autorisés, par exemple <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. Deux cas d’échec à prévoir :</p>
<ul>
<li>Une clé ne figurant pas dans le préfixe autorisé (par exemple, simplement <code translate="no">&quot;file/chinese_terms.txt&quot;</code> ou <code translate="no">&quot;chinese_terms.txt&quot;</code>) est rejetée avec l'erreur <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Une clé sous le préfixe dont l’objet n’existe pas est rejetée avec le message d’erreur « <code translate="no">file resource path not exist</code> » — téléchargez d’abord le fichier, puis réessayez.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Étape 2. Enregistrez le fichier avec <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> effectue une validation synchrone : l’appel ne renvoie une réponse qu’après que Milvus a confirmé que l’objet existe à l’adresse <code translate="no">path</code> dans le magasin d’objets configuré <strong>et</strong> que sa taille ne dépasse pas la limite (Milvus lit l’objet au moment de l’enregistrement ; la limite par défaut est de 64 Mio via <code translate="no">common.fileResource.maxFileSize</code>). Si l’objet est manquant, l’appel lève une exception « <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> » ; s’il est trop volumineux, l’appel échoue avec une erreur « <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> » — réduisez la taille du fichier ou augmentez la limite avant de réessayer.</p>
<p>L'appel est idempotent pour un enregistrement inchangé : appeler deux fois ` <code translate="no">add_file_resource</code> ` avec les mêmes paramètres ` <code translate="no">name</code> ` et ` <code translate="no">path</code> ` ne crée pas de doublons, et un enregistrement inchangé n'est pas revérifié. L'enregistrement de la même ressource ` <code translate="no">name</code> ` avec une valeur différente pour ` <code translate="no">path</code> ` échoue avec l'erreur ` <code translate="no">file resource &lt;name&gt; already exists</code> ` — supprimez d'abord la ressource si vous devez faire pointer le nom vers un autre fichier.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Étape 3. Référencer la ressource de fichier depuis un analyseur<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Partout où un paramètre d’analyseur accepte une référence de fichier (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), utilisez la forme canonique à distance :</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Ces quatre paramètres d’analyseur ont la même structure ; seule la clé d’analyseur qui les entoure diffère. Pour des exemples concrets par analyseur, voir le tokeniseur Jieba, le filtre Stop, le filtre Decompounder et le filtre Synonym.</p>
<p>Les noms des paramètres sont <code translate="no">resource_name</code> et <code translate="no">file_name</code> — et non <code translate="no">name</code> et <code translate="no">file</code>. L’utilisation de <code translate="no">name</code> / <code translate="no">file</code> (ou <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> au lieu de <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) provoque une exception de type « <code translate="no">MilvusException</code> » lors de la création de l’analyseur, accompagnée d’un message du type « <code translate="no">resource name of remote file ... must be set</code> ».</p>
<h2 id="List-file-resources" class="common-anchor-header">Liste des ressources de fichiers<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> renvoie une liste d’objets ` <code translate="no">FileResourceInfo</code> `, chacun doté des attributs ` <code translate="no">.name</code> ` et ` <code translate="no">.path</code> `. Le cluster vide renvoie ` <code translate="no">[]</code>`. Il n’existe pas d’API de gestion des ressources individuelles ( <code translate="no">get</code>) ; ` <code translate="no">list_file_resources</code> ` est la seule API de lecture.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Supprimer une ressource de type fichier<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> est idempotente : l’appeler pour un nom qui n’existe pas renvoie <code translate="no">None</code> sans déclencher d’exception.</p>
<p>Avant de supprimer une ressource de fichier, supprimez ou modifiez toutes les collections dont les configurations d’analyseur y font référence. Conserver une ressource de fichier tant qu’aucune collection n’en dépend évite le risque d’échec des recherches de l’analyseur une fois la ressource supprimée.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Utiliser une ressource de fichier locale<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Une ressource de fichier <strong>locale</strong> pointe directement vers un chemin d’accès sur le système de fichiers local de chaque composant Milvus. Il n’y a pas d’appel à ` <code translate="no">add_file_resource</code> ` — Milvus ne suit pas les ressources locales. Vous placez vous-même le fichier au même chemin d’accès sur chaque pod ou conteneur concerné, puis vous le référencez par son chemin d’accès :</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Les chemins d’accès aux dictionnaires locaux sont résolus par rapport au répertoire des dictionnaires de l’analyseur — <code translate="no">function.analyzer.local_resource_path</code>, par défaut <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (c’est-à-dire <code translate="no">/var/lib/milvus/data/analyzer</code>). Un <strong>chemin relatif</strong> <code translate="no">path</code> est ajouté à ce répertoire, et le chemin absolu ainsi résolu est enregistré avec le schéma ; ainsi, les modifications ultérieures apportées au répertoire de base n’affectent pas les schémas déjà existants. Un chemin <strong>absolu</strong> doit se trouver dans ce répertoire ; les chemins situés en dehors de celui-ci sont rejetés, tout comme les chemins contenant un lien symbolique (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). Le fichier lui-même doit être un fichier ordinaire, et sa taille est plafonnée à <code translate="no">function.analyzer.max_dict_size</code> (64 Mio par défaut) lorsqu’un analyseur nouveau ou modifié le charge.</p>
<p>Notez la distinction entre les répertoires : les dictionnaires d’analyseurs locaux se trouvent sous <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, tandis que le répertoire <code translate="no">&lt;localStorage.path&gt;/file_resource</code>, décrit dans la section « <a href="#allowed-directories-and-size-limits">Répertoires autorisés et limites de taille</a> », s’applique aux ressources gérées via <code translate="no">add_file_resource</code> sur les déploiements sur disque local.</p>
<p>Les ressources de fichiers locales ne sont valides que dans les déploiements où vous contrôlez les systèmes de fichiers des DataNodes, QueryNodes et StreamingNodes — généralement Milvus auto-hébergé sur un serveur physique ou sur un cluster Kubernetes où vous pouvez ajouter un montage de volume. Le fichier doit se trouver exactement au même chemin absolu sur chaque composant ; sinon, certains nœuds échoueront lors du chargement de l’analyseur.</p>
<p>Le fichier est ouvert lors de la première création de l’analyseur. Si le chemin d’accès n’existe pas à ce moment-là, la création de l’analyseur échoue avec l’erreur « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">Considérations<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>La disponibilité à l’échelle du cluster n’est pas instantanée.</strong> Une fois la méthode ` <code translate="no">add_file_resource</code> ` renvoyée, Milvus synchronise le fichier vers tous les composants qui en ont besoin. Pendant ce bref intervalle, la création d’une collection faisant référence à la ressource peut échouer sur les nœuds qui ne sont pas encore synchronisés<strong>.</strong> La solution habituelle consiste à réessayer l’appel de création après quelques secondes.</p></li>
<li><p><strong>Ne supprimez la ressource que lorsqu’aucune collection ne dépend de celle-ci.</strong> Supprimez ou modifiez toute collection dont la configuration de l’analyseur fait référence à la ressource avant d’appeler ` <code translate="no">remove_file_resource</code>`, afin d’éviter que l’analyseur ne trouve pas le fichier lors de ses recherches.</p></li>
<li><p><strong>Métadonnées uniquement.</strong> La commande ` <code translate="no">list_file_resources()</code> ` renvoie ` <code translate="no">name</code> ` et ` <code translate="no">path</code> ` — il n’y a pas de taille, de somme de contrôle, d’heure de téléchargement ni d’autres métadonnées. Si nécessaire, assurez le suivi des versions du dictionnaire à l’aide de votre propre convention de nommage.</p></li>
</ul>
