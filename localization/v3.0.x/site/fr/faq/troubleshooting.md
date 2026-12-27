---
id: troubleshooting.md
summary: >-
  Diagnostiquer et résoudre les erreurs courantes liées au démarrage de Milvus
  3.0, à Woodpecker WAL, à StreamingNode, à la mémoire/mmap, à RBAC, à etcd, à
  MinIO et aux API.
title: Dépannage
---
<h1 id="Troubleshooting" class="common-anchor-header">Dépannage<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>Cette page répertorie les problèmes courants rencontrés lors du déploiement et de l'exploitation de Milvus, ainsi que les commandes de diagnostic, les clés de configuration vérifiées et les références aux codes d'erreur. Les problèmes présentés sur cette page se répartissent dans les catégories suivantes :</p>
<ul>
<li><a href="#boot-issues">Problèmes de démarrage</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Problèmes liés à Woodpecker WAL et StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Réglage de la mémoire, OOM et mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Problèmes d’authentification et de RBAC</a></li>
<li><a href="#runtime-issues">Problèmes d'exécution</a></li>
<li><a href="#api-issues">Problèmes liés à l'API</a></li>
<li><a href="#etcd-crash-issues">Problèmes de plantage d'etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Connectivité MinIO et stockage d'objets</a></li>
<li><a href="#common-error-codes">Codes d'erreur courants</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Problèmes de démarrage<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Les erreurs de démarrage sont généralement fatales et entraînent la fermeture du conteneur ou du pod Milvus lors de l’initialisation. Vérifiez d’abord les journaux de démarrage :</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Droits d’accès aux volumes des conteneurs non-root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Les images de conteneur Milvus 3.0 s’exécutent sous l’utilisateur non-root <code translate="no">milvus:milvus</code> et écrivent l’état local sous <code translate="no">/var/lib/milvus</code> (y compris <code translate="no">localStorage.path</code>, dont la valeur par défaut est <code translate="no">/var/lib/milvus/data/</code>). Le démarrage échoue avec l’erreur « <code translate="no">permission denied</code> » si un répertoire hôte monté en bind ou un PersistentVolume appartient à <code translate="no">root</code> sans droit d’écriture pour l’utilisateur du conteneur.</p>
<p>Pour résoudre les erreurs de droits d’accès aux volumes :</p>
<ol>
<li><p>Pour les montages en bind Docker, attribuez la propriété ou les droits d’écriture sur les répertoires de données de l’hôte avant de démarrer Milvus :</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Pour les déploiements Helm sur Kubernetes, définissez <code translate="no">securityContext.fsGroup</code> (et <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code> si requis par la politique de votre cluster) dans <code translate="no">values.yaml</code> afin que les PersistentVolumes montés soient accessibles en écriture par le processus <code translate="no">milvus</code>.</p></li>
<li><p>Vérifiez que <code translate="no">localStorage.path</code> est un chemin <strong>absolu</strong> du système de fichiers (voir <a href="/docs/fr/configure_localstorage.md">les configurations relatives au stockage local</a>). Milvus refuse de démarrer si <code translate="no">localStorage.path</code> est vide ou s’il s’agit d’un chemin relatif.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Incohérence d’authentification etcd au démarrage<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans Milvus 3.0, <code translate="no">etcd.auth.enabled</code> est défini par défaut sur <code translate="no">true</code>, tandis que <code translate="no">etcd.auth.userName</code> et <code translate="no">etcd.auth.password</code> sont définis par défaut sur <code translate="no">etcdadmin</code> (voir <a href="/docs/fr/configure_etcd.md">les configurations liées à etcd</a>). Si vous exécutez Milvus sur un cluster etcd externe sans authentification activée, ou si vous effacez les identifiants alors que <code translate="no">etcd.auth.enabled</code> reste défini sur <code translate="no">true</code>, le démarrage échoue ou génère une erreur avec le message suivant :</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Pour résoudre ce problème :</p>
<ul>
<li>Si votre cluster etcd externe n’impose pas d’authentification, définissez <code translate="no">etcd.auth.enabled: false</code> dans <code translate="no">user.yaml</code> ou <code translate="no">milvus.yaml</code>.</li>
<li>Si votre cluster etcd externe impose l’authentification, configurez des valeurs correspondantes pour <code translate="no">etcd.auth.userName</code> et <code translate="no">etcd.auth.password</code> (ou les variables d’environnement <code translate="no">etcd_auth_userName</code> et <code translate="no">etcd_auth_password</code>).</li>
<li>L’etcd intégré (<code translate="no">etcd.use.embed: true</code>) ne prend pas en charge l’authentification ; Milvus désactive automatiquement <code translate="no">etcd.auth.enabled</code> en enregistrant un message d’avertissement dans le journal lorsque l’etcd intégré est actif.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Problèmes liés à Woodpecker WAL et StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x utilise <a href="/docs/fr/woodpecker.md">Woodpecker</a> comme journal d’écriture anticipée (WAL) cloud-native par défaut et <code translate="no">streamingNode</code> pour gérer les lectures en ajout et en fin de flux. Consultez <a href="/docs/fr/mqtype-overview.md">la présentation de la file d’attente de messages</a> et <a href="/docs/fr/configure_streamingnode.md">les configurations liées à streamingNode</a> pour plus de détails sur l’architecture et les paramètres.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Stockage local Woodpecker rejeté en mode cluster<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Les déploiements distribués (en cluster) ne peuvent pas partager un système de fichiers local entre les nœuds. Le démarrage d’un déploiement en cluster avec <code translate="no">woodpecker.storage.type: local</code> provoque une erreur au démarrage avec le message suivant :</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Pour corriger cette erreur :</p>
<ul>
<li>Configurez <code translate="no">woodpecker.storage.type: minio</code> (par défaut, s’appuyant sur le stockage d’objets S3/MinIO) ou <code translate="no">woodpecker.storage.type: service</code> (pods dédiés au stockage des journaux Woodpecker) pour les déploiements distribués.</li>
<li>Pour les déploiements autonomes utilisant <code translate="no">woodpecker.storage.type: local</code>, conservez <code translate="no">woodpecker.storage.rootPath: default</code> (qui redirige vers <code translate="no">&lt;localStorage.path&gt;/wp</code>) ou créez au préalable tout répertoire personnalisé avant le démarrage.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Délais d’écriture et limites de taille des messages de Woodpecker<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Si les écritures expirent ou échouent lors de l’ajout au WAL :</p>
<ul>
<li>Vérifiez les limites de validation groupée côté client : <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (par défaut <code translate="no">2000000</code> octets / 2 Mo) limite la charge utile totale d’un lot fusionné d’ajouts au WAL, et <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (par défaut <code translate="no">1000</code>) limite le nombre d’ajouts qu’il peut contenir. Un lot est validé en une seule requête dès qu’une de ces limites est atteinte.</li>
<li>En mode de service, vérifiez l’état de santé du pod du logstore Woodpecker, l’accessibilité d’etcd (<code translate="no">woodpecker.meta.type: etcd</code>) et les paramètres de délai d’expiration des clients (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, valeur par défaut <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, valeur par défaut <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, valeur par défaut <code translate="no">3</code>).</li>
<li>Vérifiez la pression de compaction du logstore si l'espace de stockage augmente ou si les compactions échouent (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, par défaut <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, par défaut <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Problèmes de connectivité et de blocage des ticks temporels de StreamingNode<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Des erreurs telles que le code <code translate="no">11</code> (<code translate="no">time tick long delay</code>) ou <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) indiquent qu’un <code translate="no">streamingNode</code> ne peut pas ajouter d’entrées au WAL ni faire avancer les horodatages des canaux :</p>
<ol>
<li>Vérifiez les journaux des pods « <code translate="no">streamingNode</code> » et assurez-vous que le port <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) est accessible depuis les pods « Proxy » et « QueryNode ».</li>
<li>Vérifiez que les limites des messages gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> et <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, toutes deux définies par défaut à <code translate="no">268435456</code> octets / 256 Mio) correspondent à votre charge de travail et aux paramètres du proxy.</li>
<li>Vérifiez l’état du balancier WAL dans les journaux et examinez les paramètres <code translate="no">streaming.walBalancer.*</code> (voir <a href="/docs/fr/configure_streaming.md">les configurations liées au streaming</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Réglage de la mémoire, de l’OOM et du mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>Les interruptions dues à un manque de mémoire (<code translate="no">OOMKilled</code> dans Kubernetes), le code d’erreur <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) ou le code d’erreur <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) se produisent lorsque les collections chargées dépassent la mémoire RAM disponible sur les nœuds QueryNode ou DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Activer le mappage mémoire (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans Milvus 3.0, les paramètres « <code translate="no">queryNode.mmap.vectorField</code> » et « <code translate="no">queryNode.mmap.jsonShredding</code> » sont définis par défaut sur « <code translate="no">true</code> », tandis que « <code translate="no">queryNode.mmap.vectorIndex</code> », « <code translate="no">queryNode.mmap.scalarField</code> », « <code translate="no">queryNode.mmap.scalarIndex</code> » et « <code translate="no">queryNode.mmap.growingMmapEnabled</code> » sont définis par défaut sur « <code translate="no">false</code> » (voir <a href="/docs/fr/configure_querynode.md">les configurations liées à queryNode</a> et la section <a href="/docs/fr/mmap.md">« Utiliser mmap</a> »).</p>
<p>Pour réduire la consommation de RAM de QueryNode :</p>
<ul>
<li>Activez mmap pour des types de données supplémentaires dans <code translate="no">milvus.yaml</code> (ou par collection/champ via les propriétés de collection) :
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (réduit la RAM allouée aux segments en croissance, au prix d’une latence de requête plus élevée sur les données non scellées)</li>
</ul></li>
<li>Surveillez la capacité du disque local sur les QueryNodes lorsque mmap est activé : la valeur par défaut de ` <code translate="no">queryNode.maxDiskUsagePercentage</code> ` est ` <code translate="no">95</code> ` et celle de ` <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> ` est ` <code translate="no">50</code>`.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Rejets liés aux quotas et à la protection de la mémoire<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> et <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> sont définies par défaut sur <code translate="no">true</code> (voir <a href="/docs/fr/configure_quotaandlimits.md">les configurations liées à quotaAndLimits</a>) :</p>
<ul>
<li>Les écritures sont limitées lorsque l’utilisation de la mémoire du DataNode ou du QueryNode dépasse <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) et rejetées avec le code <code translate="no">3</code> ou <code translate="no">9</code> au-delà de <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Les requêtes d’insertion ou d’upsert uniques dont la taille dépasse <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (valeur par défaut : <code translate="no">-1</code>, ce qui signifie qu’il n’y a pas de limite de taille ; voir <a href="/docs/fr/configure_quotaandlimits.md">les configurations liées à quotaAndLimits</a>) ou <code translate="no">proxy.grpc.serverMaxRecvSize</code> (valeur par défaut : <code translate="no">134217728</code> octets / 128 Mio ; voir <a href="/docs/fr/configure_proxy.md">les configurations liées au proxy</a>) sont rejetées. Dans les déploiements par défaut de Milvus 3.0, <code translate="no">proxy.grpc.serverMaxRecvSize</code> constitue la limite effective par requête. Divisez les gros fichiers à télécharger en lots plus petits ou utilisez l’importation en masse.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Problèmes d’authentification et de RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Consultez les sections « <a href="/docs/fr/authenticate.md">Authentifier l’accès des utilisateurs</a> » et « <a href="/docs/fr/rbac.md">Activer le RBAC</a> » pour plus de détails sur la configuration.</p>
<ul>
<li><strong>Les requêtes client échouent avec le code « <code translate="no">1400</code> » (<code translate="no">not authenticated</code>) ou « <code translate="no">1800</code> » (<code translate="no">user hasn't authenticated</code>) :</strong> lorsque « <code translate="no">common.security.authorizationEnabled</code> » est défini sur « <code translate="no">true</code> » (par défaut : <code translate="no">false</code>; voir <a href="/docs/fr/configure_common.md">les configurations associées</a>), fournissez une valeur valide pour « <code translate="no">token</code> » (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) lors de l’initialisation de « <code translate="no">MilvusClient</code> ». Le mot de passe root intégré est par défaut « <code translate="no">common.security.defaultRootPassword</code> » (<code translate="no">Milvus</code>) jusqu’à ce qu’il soit modifié.</li>
<li><strong>Les requêtes client échouent avec le code « <code translate="no">1401</code> » (<code translate="no">privilege not permitted</code>) :</strong> vérifiez que l’utilisateur dispose d’un rôle lui attribuant les privilèges requis pour le cluster, la base de données ou la collection. Consultez <code translate="no">common.security.enablePublicPrivilege</code> (par défaut <code translate="no">true</code>) si vous vous appuyez sur des autorisations de rôle publiques.</li>
<li><strong>Les points de terminaison de gestion sur le port <code translate="no">9091</code> renvoient <code translate="no">401</code> ou <code translate="no">403</code>:</strong> lorsque <code translate="no">common.security.adminAuthEnabled</code> est <code translate="no">true</code> (par défaut <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> et la console Web exigent une authentification HTTP de base sous la forme <code translate="no">root</code>, et les requêtes sans en-têtes <code translate="no">Origin</code> ou Fetch Metadata doivent inclure <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Problèmes d'exécution<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Les erreurs survenant lors de l’exécution peuvent entraîner une dégradation des requêtes ou une interruption du service. Avant d’apporter des modifications au cluster :</p>
<ol>
<li>Vérifiez la compatibilité des versions entre le serveur Milvus et votre client SDK.</li>
<li>Vérifiez l’état du cluster et des composants à l’aide de <a href="/docs/fr/milvus-webui.md">l’interface Web de Milvus</a> ou de <a href="/docs/fr/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Inspectez les journaux du coordinateur et des nœuds de travail à la recherche d’erreurs de nœud hors ligne (<code translate="no">902</code>), de canal indisponible (<code translate="no">503</code>) ou de limite de disque (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Problèmes liés à l’API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Les erreurs d’API surviennent lors d’appels RPC ou RESTful entre votre client et le proxy Milvus et sont renvoyées de manière synchrone ou asynchrone.</p>
<p>Dans <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> expose trois champs provenant directement du serveur <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: code d’erreur Milvus numérique (voir <a href="#common-error-codes">Codes d’erreur courants</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> lorsque le serveur a classé l’échec comme une entrée invalide de l’appelant (corrigez la requête plutôt que de réessayer).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code>: la nouvelle tentative de la même requête avec un délai d’attente peut aboutir.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Problèmes liés à un plantage d’etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Pod etcd en attente<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>Le cluster etcd utilise un PVC par défaut. Assurez-vous qu’un <code translate="no">StorageClass</code> valide est préconfiguré dans votre cluster Kubernetes et que les volumes peuvent être montés.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Plantage du pod etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Lorsqu’un pod etcd plante avec l’erreur « <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> », connectez-vous au pod et supprimez le fichier « <code translate="no">/bitnami/etcd/data/member_id</code> ».</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Plusieurs pods continuent de planter alors que <code translate="no">etcd-0</code> est toujours en cours d'exécution<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Exécutez les commandes suivantes si plusieurs pods etcd continuent de planter alors que le service « <code translate="no">etcd-0</code> » reste opérationnel :</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Tous les pods plantent<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Lorsque tous les pods etcd plantent, copiez le fichier <code translate="no">/bitnami/etcd/data/member/snap/db</code> et utilisez <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> pour inspecter et sauvegarder la base de données.</p>
<p>Toutes les métadonnées Milvus sont stockées dans le compartiment « <code translate="no">key</code> ». Sauvegardez les données de ce compartiment (il n’est pas nécessaire de sauvegarder les clés situées sous le préfixe « <code translate="no">by-dev/meta/session</code> ») et réinitialisez le StatefulSet :</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO et connectivité au stockage d’objets<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Les erreurs de stockage objet se manifestent généralement sous la forme des codes <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) ou <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Vérifiez les paramètres suivants dans <code translate="no">milvus.yaml</code> (voir <a href="/docs/fr/configure_minio.md">les configurations liées à MinIO</a>) :</p>
<ul>
<li><strong><code translate="no">minio.address</code> et <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> est défini par défaut sur <code translate="no">localhost:9000</code> (remplacé par la variable d’environnement <code translate="no">MINIO_ADDRESS</code> ). Vérifiez la résolution DNS et l’accessibilité du port depuis chaque pod DataNode, QueryNode et StreamingNode.</li>
<li><strong>Identifiants et IAM :</strong> vérifiez <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (ou <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), ou définissez <code translate="no">minio.useIAM: true</code> avec l’ <code translate="no">minio.cloudProvider</code> correspondant (<code translate="no">aws</code>, <code translate="no">gcp</code> ou <code translate="no">aliyun</code>).</li>
<li><strong>TLS et compartiment :</strong> vérifiez que <code translate="no">minio.useSSL</code> (par défaut <code translate="no">false</code>) et <code translate="no">minio.ssl.tlsCACert</code> correspondent à votre point de terminaison de stockage d’objets, et assurez-vous que <code translate="no">minio.bucketName</code> (par défaut <code translate="no">a-bucket</code>) existe et est accessible en écriture par les identifiants configurés.</li>
<li><strong>Délais d’expiration :</strong> si les téléchargements de segments volumineux ou les appels ` <code translate="no">ListObjects</code> ` expirent en cas de latence élevée, vérifiez la valeur de <code translate="no">minio.requestTimeoutMs</code> (par défaut : <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Codes d’erreur courants<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>Le tableau ci-dessous répertorie les codes d’erreur du serveur Milvus 3.0 fréquemment rencontrés, vérifiés à partir de <code translate="no">pkg/util/merr/errors.go</code>. Utilisez <code translate="no">retriable</code> et <code translate="no">is_input_error</code> pour déterminer s’il faut réessayer avec un délai d’attente ou corriger la requête/configuration :</p>
<table>
<thead>
<tr><th style="text-align:right">Code</th><th>Nom de l'erreur</th><th style="text-align:center">Réessai possible</th><th>Cause et action recommandée</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">Non</td><td>Opération terminée avec succès.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Oui</td><td>Le service est toujours en cours d'initialisation ; attendez les tests de disponibilité et réessayez.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Oui</td><td>Le composant cible est temporairement inaccessible ; vérifiez l'état du pod et réessayez.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">Non</td><td>Limite de mémoire dépassée sur le DataNode ou le QueryNode ; activez mmap, libérez les collections inutilisées ou augmentez la mémoire.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Oui</td><td>La file d'attente des requêtes simultanées est pleine ; appliquez un délai d'attente côté client ou adaptez la capacité des répliques du Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">Non</td><td>Quota de disque ou limite de disque local dépassé ; vérifiez l'espace sur <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> et sur le volume local.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Oui</td><td>Requête limitée par le quota ou le limiteur de débit ; réduisez la fréquence des requêtes et vérifiez les paramètres d'<code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">Non</td><td>Limite de quota absolue ou de refus forcé atteinte (par exemple, seuil maximal de mémoire ou quota de disque) ; vérifiez l'<code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">Non</td><td>Le délai d'intervalle de synchronisation WAL a dépassé la valeur définie dans ` <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> ` ( <code translate="no">1200</code> s par défaut) ; vérifiez l'état de Woodpecker/MQ et de StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Oui</td><td>Ressources du cluster insuffisantes pour l’opération demandée ; augmentez le nombre de nœuds de travail ou réessayez lorsque la charge diminue.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">Non</td><td>La collection n'existe pas dans la base de données sélectionnée ; vérifiez les noms de la collection et de la base de données.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">Non</td><td>La collection n'est pas chargée en mémoire ; appelez ` <code translate="no">load_collection()</code> ` avant d'effectuer une recherche ou une requête.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">Non</td><td>Limite du nombre de collections dépassée ; supprimez les collections inutilisées ou ajustez les limites.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Oui</td><td>Le chargement de la collection est toujours en cours ou partiellement interrompu ; attendez la fin du chargement et réessayez.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">Non</td><td>Définition de schéma non valide (par exemple, dépassement de la valeur par défaut de <code translate="no">proxy.maxFieldNum</code> <code translate="no">256</code> ou de <code translate="no">proxy.maxVectorFieldNum</code> <code translate="no">10</code> ).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">Non</td><td>Les données d’entrée ne correspondent pas au schéma de la collection ; harmonisez les noms de champs, les types et les dimensions.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">Non</td><td>La partition n'existe pas dans la collection ; vérifiez le nom de la partition.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">Non</td><td>Le groupe de ressources spécifié n'existe pas ; créez-le ou vérifiez son nom.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">Non</td><td>Le canal n'est pas disponible sur StreamingNode/QueryNode ; vérifiez l'état de StreamingNode et du WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Oui</td><td>L'<code translate="no">tSafe</code> du canal ne progresse plus ; vérifiez le décalage de consommation de StreamingNode et du WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">Non</td><td>QueryNode n'a pas réussi à charger un segment ; vérifiez les journaux de QueryNode pour détecter d'éventuelles erreurs liées au stockage des objets ou à la corruption des index.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">Non</td><td>QueryNode manquait de mémoire, d’espace disque ou de ressources GPU pour charger un segment ; activez mmap ou augmentez la capacité.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">Non</td><td>L'index demandé n'existe pas ; créez l'index avant de le charger ou de le décrire.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">Non</td><td>La base de données cible n'existe pas ; vérifiez <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">Non</td><td>Le nœud de travail s'est déconnecté ; vérifiez les redémarrages des pods, les événements OOM et l'état de santé de la session etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">Non</td><td>Échec d'E/S du stockage d'objets ; vérifiez la connectivité MinIO/S3 et la configuration d'<code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">Non</td><td>Accès au stockage d'objets refusé ; vérifiez la politique du compartiment, le rôle IAM ou les informations d'identification.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">Non</td><td>L'<code translate="no">minio.bucketName</code> configurée n'existe pas ; créez le compartiment ou corrigez l'<code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">Non</td><td>Le stockage d'objets a rejeté les informations d'identification ; vérifiez <code translate="no">minio.accessKeyID</code> et <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">Non</td><td>Une charge utile unique dépasse les limites de stockage/de requête ; réduisez la taille du lot.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">Non</td><td>Un ou plusieurs paramètres de requête sont invalides ; vérifiez le message d’erreur pour identifier le champ concerné.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">Non</td><td>Un paramètre de requête obligatoire est manquant.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">Non</td><td>La requête ou le lot dépasse la limite de taille (par exemple <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, valeur par défaut <code translate="no">-1</code> pour aucune limite, ou <code translate="no">proxy.grpc.serverMaxRecvSize</code>, valeur par défaut 128 Mio) ; divisez la requête en lots plus petits.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">Non</td><td>Le client n'est pas authentifié ; fournissez des identifiants <code translate="no">token</code> valides.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">Non</td><td>L’utilisateur authentifié ne dispose pas des privilèges RBAC requis pour cette opération.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">Non</td><td>Le champ référencé n'existe pas dans le schéma de la collection.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">Non</td><td>La requête API RESTful ne contient pas d'informations d'authentification valides.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">Non</td><td>Échec de l'importation en masse en raison de fichiers d'entrée mal formés ou d'une incompatibilité de schéma ; vérifiez les détails de la tâche d'importation.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">Non</td><td>Échec de l'orchestration de l'importation en masse côté serveur ou de la mise en stockage ; vérifiez les journaux DataCoord/DataNode et l'état de santé du stockage d'objets.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">Non</td><td>Échec du moteur de fonctions intégré ou externe (BM25, intégration, reclassement, analyseur ou PyUDF) ; vérifiez les informations d'identification du fournisseur de fonctions et les journaux.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">Non</td><td>Le contexte de la requête a été annulé par le client ou le proxy en amont.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">Non</td><td>La requête a dépassé son délai d'expiration (<code translate="no">context.DeadlineExceeded</code>) ; augmentez le délai d'expiration du client ou vérifiez la latence du serveur avant de réessayer.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Obtenir de l'aide supplémentaire<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Si vous avez toujours besoin d'aide pour résoudre un problème :</p>
<ul>
<li>Rejoignez le <a href="https://discord.com/invite/8uyFbECzPX">canal Discord de Milvus</a> pour poser vos questions à la communauté et à l'équipe Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Créez un ticket</a> sur GitHub en indiquant votre version de Milvus, le mode de déploiement, le code d'erreur et les journaux pertinents.</li>
</ul>
