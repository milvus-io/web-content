---
id: woodpecker.md
title: Woodpecker
related_key: Woodpecker
summary: >-
  Découvrez comment Woodpecker fonctionne en tant que file d'attente de messages
  par défaut (WAL) dans Milvus, et comment l'exécuter en mode intégré ou en mode
  service.
---
<h1 id="Woodpecker" class="common-anchor-header">Woodpecker<button data-href="#Woodpecker" class="anchor-icon" translate="no">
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
    </button></h1><p>Woodpecker est la <strong>file d’attente de messages (journal d’écriture anticipée, WAL) par défaut</strong> dans Milvus 3.x. Il s’agit d’un WAL natif du cloud conçu pour le stockage d’objets, offrant un débit élevé, une faible charge opérationnelle et une évolutivité transparente. Pour plus de détails sur l’architecture et les tests de performance, consultez <a href="/docs/fr/woodpecker_architecture.md">la page Woodpecker</a>.</p>
<h2 id="Overview" class="common-anchor-header">Présentation<button data-href="#Overview" class="anchor-icon" translate="no">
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
<li>Dans Milvus 3.x, Woodpecker est le WAL/la file d’attente de messages <strong>par défaut</strong>, assurant les écritures ordonnées et la récupération en tant que service de journalisation. Aucun service externe de file d’attente de messages (tel que Pulsar ou Kafka) n’est requis.</li>
<li>Woodpecker peut fonctionner <strong>de manière intégrée</strong> au nœud Milvus/streaming (par défaut), ou en tant que <strong>service dédié</strong> avec ses propres pods (distribution/cluster uniquement).</li>
<li>Il prend en charge trois modes d’ <code translate="no">storage.type</code>: le stockage d’objets (<code translate="no">minio</code>, par défaut), le système de fichiers local (<code translate="no">local</code>) et le service dédié <code translate="no">service</code>. Voir <a href="#Deployment-modes">Modes de déploiement</a>.</li>
</ul>
<h2 id="Quick-start" class="common-anchor-header">Démarrage rapide<button data-href="#Quick-start" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour activer Woodpecker, définissez le type de MQ sur Woodpecker :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">mq:</span>
  <span class="hljs-attr">type:</span> <span class="hljs-string">woodpecker</span>
<button class="copy-code-btn"></button></code></pre>
<p>Remarque : le changement d’ <code translate="no">mq.type</code> e pour un cluster en cours d’exécution est une opération de mise à niveau. Suivez attentivement la procédure de mise à niveau et effectuez des tests sur un nouveau cluster avant de basculer vers l’environnement de production.</p>
<h2 id="Configuration" class="common-anchor-header">Configuration<button data-href="#Configuration" class="anchor-icon" translate="no">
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
    </button></h2><p>Vous trouverez ci-dessous le bloc de configuration complet de Woodpecker (modifiez le fichier <code translate="no">milvus.yaml</code> ou remplacez-le dans <code translate="no">user.yaml</code>) :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># Related configuration of woodpecker, used to manage Milvus logs of recent mutation operations, output streaming log, and provide embedded log sequential read and write.</span>
<span class="hljs-attr">woodpecker:</span>
  <span class="hljs-attr">meta:</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">etcd</span> <span class="hljs-comment"># The Type of the metadata provider. currently only support etcd.</span>
    <span class="hljs-attr">prefix:</span> <span class="hljs-string">woodpecker</span> <span class="hljs-comment"># The Prefix of the metadata provider. default is woodpecker.</span>
  <span class="hljs-attr">client:</span>
    <span class="hljs-attr">segmentAppend:</span>
      <span class="hljs-attr">queueSize:</span> <span class="hljs-number">10000</span> <span class="hljs-comment"># The size of the queue for pending messages to be sent of each log.</span>
      <span class="hljs-attr">maxRetries:</span> <span class="hljs-number">3</span> <span class="hljs-comment"># Maximum number of retries for segment append operations.</span>
    <span class="hljs-attr">segmentRollingPolicy:</span>
      <span class="hljs-attr">maxSize:</span> <span class="hljs-string">256M</span> <span class="hljs-comment"># Maximum size of a segment.</span>
      <span class="hljs-attr">maxInterval:</span> <span class="hljs-string">10m</span> <span class="hljs-comment"># Maximum interval between two segments, default is 10 minutes.</span>
      <span class="hljs-attr">maxBlocks:</span> <span class="hljs-number">1000</span> <span class="hljs-comment"># Maximum number of blocks in a segment</span>
    <span class="hljs-attr">auditor:</span>
      <span class="hljs-attr">maxInterval:</span> <span class="hljs-string">10s</span> <span class="hljs-comment"># Maximum interval between two auditing operations, default is 10 seconds.</span>
  <span class="hljs-attr">logstore:</span>
    <span class="hljs-attr">segmentSyncPolicy:</span>
      <span class="hljs-attr">maxInterval:</span> <span class="hljs-string">200ms</span> <span class="hljs-comment"># Maximum interval between two sync operations, default is 200 milliseconds.</span>
      <span class="hljs-attr">maxIntervalForLocalStorage:</span> <span class="hljs-string">10ms</span> <span class="hljs-comment"># Maximum interval between two sync operations local storage backend, default is 10 milliseconds.</span>
      <span class="hljs-attr">maxBytes:</span> <span class="hljs-string">256M</span> <span class="hljs-comment"># Maximum size of write buffer in bytes.</span>
      <span class="hljs-attr">maxEntries:</span> <span class="hljs-number">10000</span> <span class="hljs-comment"># Maximum entries number of write buffer.</span>
      <span class="hljs-attr">maxFlushRetries:</span> <span class="hljs-number">5</span> <span class="hljs-comment"># Maximum number of flush retries.</span>
      <span class="hljs-attr">retryInterval:</span> <span class="hljs-string">1000ms</span> <span class="hljs-comment"># Maximum interval between two retries. default is 1000 milliseconds.</span>
      <span class="hljs-attr">maxFlushSize:</span> <span class="hljs-string">2M</span> <span class="hljs-comment"># Maximum size of a fragment in bytes to flush.</span>
      <span class="hljs-attr">maxFlushThreads:</span> <span class="hljs-number">32</span> <span class="hljs-comment"># Maximum number of threads to flush data</span>
    <span class="hljs-attr">segmentCompactionPolicy:</span>
      <span class="hljs-attr">maxSize:</span> <span class="hljs-string">2M</span> <span class="hljs-comment"># The maximum size of the merged files.</span>
      <span class="hljs-attr">maxParallelUploads:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># The maximum number of parallel upload threads for compaction.</span>
      <span class="hljs-attr">maxParallelReads:</span> <span class="hljs-number">8</span> <span class="hljs-comment"># The maximum number of parallel read threads for compaction.</span>
    <span class="hljs-attr">segmentReadPolicy:</span>
      <span class="hljs-attr">maxBatchSize:</span> <span class="hljs-string">16M</span> <span class="hljs-comment"># Maximum size of a batch in bytes.</span>
      <span class="hljs-attr">maxFetchThreads:</span> <span class="hljs-number">32</span> <span class="hljs-comment"># Maximum number of threads to fetch data.</span>
  <span class="hljs-attr">storage:</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">minio</span> <span class="hljs-comment"># The Type of the storage provider. Valid values: [minio, local]</span>
    <span class="hljs-attr">rootPath:</span> <span class="hljs-string">/var/lib/milvus/woodpecker</span> <span class="hljs-comment"># The root path of the storage provider.</span>
<button class="copy-code-btn"></button></code></pre>
<p>Remarques importantes :</p>
<ul>
<li><code translate="no">woodpecker.meta</code>
<ul>
<li><strong>type</strong>: Actuellement, seul <code translate="no">etcd</code> est pris en charge. Réutilisez le même etcd que Milvus pour stocker les métadonnées légères.</li>
<li><strong>prefix</strong>: le préfixe des clés pour les métadonnées. Par défaut : <code translate="no">woodpecker</code>.</li>
</ul></li>
<li><code translate="no">woodpecker.client</code>
<ul>
<li>Contrôle le comportement d’ajout, de rotation et d’audit des segments côté client afin d’équilibrer le débit et la latence de bout en bout.</li>
</ul></li>
<li><code translate="no">woodpecker.logstore</code>
<ul>
<li>Contrôle les politiques de synchronisation, de vidage, de compactage et de lecture des segments de journal. Il s'agit des principaux paramètres permettant d'ajuster le débit et la latence.</li>
</ul></li>
<li><code translate="no">woodpecker.storage</code>
<ul>
<li><strong>type</strong>: <code translate="no">minio</code> pour le stockage objet compatible MinIO/S3 (MinIO/S3/GCS/OSS, etc.) ; <code translate="no">local</code> pour les systèmes de fichiers locaux/partagés.</li>
<li><strong>rootPath</strong>: chemin racine du backend de stockage (applicable à <code translate="no">local</code>; avec <code translate="no">minio</code>, les chemins sont déterminés par le bucket/préfixe).</li>
</ul></li>
</ul>
<h2 id="Deployment-modes" class="common-anchor-header">Modes de déploiement<button data-href="#Deployment-modes" class="anchor-icon" translate="no">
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
    </button></h2><p>Woodpecker prend en charge trois modes d’ <code translate="no">storage.type</code>:</p>
<table>
<thead>
<tr><th><code translate="no">storage.type</code></th><th>Fonctionnement de Woodpecker</th><th>Backend WAL</th><th>Milvus autonome</th><th>Milvus distribué (cluster)</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">minio</code> (par défaut)</td><td>Intégré au nœud Milvus/streaming</td><td>Stockage objet (compatible MinIO/S3)</td><td>Prise en charge</td><td>Prise en charge</td></tr>
<tr><td><code translate="no">local</code></td><td>Intégré au nœud Milvus/streaming</td><td>Système de fichiers local</td><td>Pris en charge</td><td>Limité (tous les nœuds ont besoin d'un système de fichiers partagé, par exemple NFS)</td></tr>
<tr><td><code translate="no">service</code></td><td><strong>Service Woodpecker dédié</strong> (ses propres pods)</td><td>Stockage objet (compatible MinIO/S3)</td><td><strong>Non pris en charge</strong></td><td>Prise en charge</td></tr>
</tbody>
</table>
<p>Remarques :</p>
<ul>
<li>Avec <code translate="no">minio</code>, Woodpecker partage le même stockage d’objets que Milvus (MinIO/S3/GCS/OSS, etc.).</li>
<li>Avec le mode « <code translate="no">local</code> », un disque local à nœud unique ne convient qu’au mode autonome. Si tous les pods peuvent accéder à un système de fichiers partagé (par exemple, NFS), le mode cluster peut également utiliser le mode « <code translate="no">local</code> ».</li>
<li><strong><code translate="no">service</code> Ce mode exécute Woodpecker en tant que service distinct et évolutif de manière indépendante, et n’est disponible que pour les déploiements distribués/en cluster.</strong> Les déploiements autonomes utilisent les modes intégrés (<code translate="no">minio</code> ou <code translate="no">local</code>).</li>
</ul>
<h2 id="Object-storage-compatibility-for-storagetypeminio" class="common-anchor-header">Compatibilité avec le stockage objet pour <code translate="no">storage.type=minio</code><button data-href="#Object-storage-compatibility-for-storagetypeminio" class="anchor-icon" translate="no">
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
    </button></h2><p>Le tableau suivant résume la compatibilité actuellement connue des backends de stockage objet lorsque Woodpecker est configuré avec <code translate="no">storage.type=minio</code>. Ces informations sont basées sur <a href="https://github.com/zilliztech/woodpecker/discussions/150">la discussion GitHub n° 150</a>.</p>
<table>
<thead>
<tr><th>Fournisseur / service</th><th>Statut</th><th>Remarques</th></tr>
</thead>
<tbody>
<tr><td>Stockage Blob Azure</td><td>Pris en charge</td><td>Utilise le SDK natif d'Azure.</td></tr>
<tr><td>AWS S3</td><td>Pris en charge</td><td>S3 natif avec prise en charge complète de l'écriture conditionnelle.</td></tr>
<tr><td>MinIO (<code translate="no">&gt;= 2024-12</code>)</td><td>Pris en charge</td><td>Prise en charge complète de l'écriture conditionnelle S3.</td></tr>
<tr><td>Aliyun OSS</td><td>Prise en charge</td><td>Prise en charge via son interface compatible S3.</td></tr>
<tr><td>Tencent COS</td><td>Prise en charge</td><td>Prise en charge via son interface compatible S3.</td></tr>
<tr><td>Google Cloud Storage (GCS)</td><td>Prise en charge</td><td>Prise en charge via le mode d'interopérabilité S3.</td></tr>
<tr><td>Huawei Cloud OBS</td><td>Non pris en charge</td><td>Ne dispose pas de la sémantique d'écriture conditionnelle requise.</td></tr>
<tr><td>VAST Data</td><td>Prise en charge</td><td>Vérifié par la communauté ; fonctionne uniquement avec des compartiments non versionnés.</td></tr>
<tr><td>Autres solutions de stockage compatibles S3</td><td>Partiel</td><td>Dépend de la prise en charge complète de la sémantique d'écriture conditionnelle S3.</td></tr>
</tbody>
</table>
<p>Remarques :</p>
<ul>
<li>La compatibilité dépend de la prise en charge native par le SDK ou de la prise en charge de la sémantique d’écriture conditionnelle S3.</li>
<li>Si vous hébergez vous-même MinIO pour Woodpecker, utilisez la version <code translate="no">RELEASE.2024-12-18T13-15-44Z</code> ou une version ultérieure.</li>
<li>Ce tableau reflète <a href="https://github.com/zilliztech/woodpecker/discussions/150">l'état actuel des discussions</a> et est susceptible d'évoluer à mesure que la prise en charge du backend sera validée.</li>
</ul>
<h2 id="Deployment-guides" class="common-anchor-header">Guides de déploiement<button data-href="#Deployment-guides" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Enable-Woodpecker-for-a-Milvus-Cluster-on-Kubernetes-Milvus-Operator-storageminio" class="common-anchor-header">Activer Woodpecker pour un cluster Milvus sur Kubernetes (Milvus Operator, storage=minio)<button data-href="#Enable-Woodpecker-for-a-Milvus-Cluster-on-Kubernetes-Milvus-Operator-storageminio" class="anchor-icon" translate="no">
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
    </button></h3><p>Après avoir installé <a href="/docs/fr/install_cluster-milvusoperator.md">Milvus Operator</a>, démarrez un cluster Milvus avec Woodpecker activé à l’aide de l’exemple officiel :</p>
<pre><code translate="no" class="language-bash">kubectl create -f https://raw.githubusercontent.com/zilliztech/milvus-operator/main/config/samples/milvus_cluster_woodpecker_3_0.yaml

<button class="copy-code-btn"></button></code></pre>
<p>Cet exemple configure Woodpecker comme file d’attente de messages et active le nœud de streaming. L’utilisation de <code translate="no">kubectl create -f</code> évite de déclencher par inadvertance une mise à jour progressive sur un cluster <code translate="no">my-release</code> existant (la réponse<code translate="no">AlreadyExists</code> est renvoyée à la place). Pour déployer une version spécifique de Milvus (par exemple, <code translate="no">v3.0.7</code>), téléchargez <code translate="no">milvus_cluster_woodpecker_3_0.yaml</code> et définissez <code translate="no">spec.components.image</code> sur <code translate="no">milvusdb/milvus:v3.0.7</code> avant d’exécuter <code translate="no">kubectl create -f</code>. Le premier démarrage peut prendre un certain temps pour récupérer les images ; attendez que tous les pods soient prêts :</p>
<pre><code translate="no" class="language-bash">kubectl get pods
kubectl get milvus my-release -o yaml | grep -A2 status
<button class="copy-code-btn"></button></code></pre>
<p>Une fois prêts, vous devriez voir des pods similaires à ceux-ci :</p>
<pre><code translate="no">NAME                                               READY   STATUS    RESTARTS   AGE
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>etcd<span class="hljs-number">-0</span>                                  <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>etcd<span class="hljs-number">-1</span>                                  <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>etcd<span class="hljs-number">-2</span>                                  <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>milvus<span class="hljs-operator">-</span>datanode<span class="hljs-number">-7</span>f8f88499d<span class="hljs-operator">-</span>kc66r        <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">16</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>milvus<span class="hljs-operator">-</span>mixcoord<span class="hljs-number">-7</span>cd7998d<span class="hljs-operator">-</span>x59kg          <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">16</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>milvus<span class="hljs-operator">-</span>proxy<span class="hljs-number">-5</span>b56cf8446<span class="hljs-operator">-</span>pbnjm           <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">16</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>milvus<span class="hljs-operator">-</span>querynode<span class="hljs-number">-0</span><span class="hljs-number">-558</span>d9cdd57<span class="hljs-operator">-</span>sgbfx     <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">16</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>milvus<span class="hljs-operator">-</span>streamingnode<span class="hljs-number">-58</span>fbfdfdd8<span class="hljs-operator">-</span>vtxfd   <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">16</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>minio<span class="hljs-number">-0</span>                                 <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>minio<span class="hljs-number">-1</span>                                 <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>minio<span class="hljs-number">-2</span>                                 <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
my<span class="hljs-operator">-</span><span class="hljs-keyword">release</span><span class="hljs-operator">-</span>minio<span class="hljs-number">-3</span>                                 <span class="hljs-number">1</span><span class="hljs-operator">/</span><span class="hljs-number">1</span>     <span class="hljs-keyword">Running</span>   <span class="hljs-number">0</span>          <span class="hljs-number">17</span>m
<button class="copy-code-btn"></button></code></pre>
<p>Exécutez la commande suivante pour désinstaller le cluster Milvus.</p>
<pre><code translate="no" class="language-bash">kubectl delete milvus my-release
<button class="copy-code-btn"></button></code></pre>
<p>Si vous devez ajuster les paramètres de Woodpecker, suivez les instructions décrites dans <a href="#Configuration">la section Configuration</a>.</p>
<h3 id="Enable-Woodpecker-for-a-Milvus-Cluster-on-Kubernetes-Helm-Chart-storageminio" class="common-anchor-header">Activer Woodpecker pour un cluster Milvus sur Kubernetes (Helm Chart, storage=minio)<button data-href="#Enable-Woodpecker-for-a-Milvus-Cluster-on-Kubernetes-Helm-Chart-storageminio" class="anchor-icon" translate="no">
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
    </button></h3><p>Commencez par ajouter et mettre à jour le Helm Chart Milvus comme décrit dans la section « <a href="/docs/fr/install_cluster-helm.md">Exécuter Milvus sur Kubernetes avec Helm</a> ».</p>
<p>Déployez ensuite à l’aide de l’un des exemples suivants :</p>
<p>– Déploiement en cluster (paramètres recommandés avec Woodpecker et Streaming Node activés) :</p>
<pre><code translate="no" class="language-bash">helm install my-release zilliztech/milvus \
  --<span class="hljs-built_in">set</span> image.all.tag=v3.0.7 \
  --<span class="hljs-built_in">set</span> pulsarv3.enabled=<span class="hljs-literal">false</span> \
  --<span class="hljs-built_in">set</span> woodpecker.enabled=<span class="hljs-literal">true</span> \
  --<span class="hljs-built_in">set</span> streaming.enabled=<span class="hljs-literal">true</span> \
  --<span class="hljs-built_in">set</span> indexNode.enabled=<span class="hljs-literal">false</span>
<button class="copy-code-btn"></button></code></pre>
<p>– Déploiement autonome (Woodpecker activé) :</p>
<pre><code translate="no" class="language-bash">helm install my-release zilliztech/milvus \
  --<span class="hljs-built_in">set</span> image.all.tag=v3.0.7 \
  --<span class="hljs-built_in">set</span> cluster.enabled=<span class="hljs-literal">false</span> \
  --<span class="hljs-built_in">set</span> pulsarv3.enabled=<span class="hljs-literal">false</span> \
  --<span class="hljs-built_in">set</span> standalone.messageQueue=woodpecker \
  --<span class="hljs-built_in">set</span> woodpecker.enabled=<span class="hljs-literal">true</span> \
  --<span class="hljs-built_in">set</span> streaming.enabled=<span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Après le déploiement, suivez la documentation pour configurer la redirection de ports et vous connecter. Pour ajuster les paramètres de Woodpecker, suivez les instructions décrites dans la section « <a href="#Configuration">Configuration</a> ».</p>
<h3 id="Enable-Woodpecker-for-Milvus-Standalone-in-Docker-storagelocal" class="common-anchor-header">Activer Woodpecker pour Milvus autonome dans Docker (storage=local)<button data-href="#Enable-Woodpecker-for-Milvus-Standalone-in-Docker-storagelocal" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans Milvus 3.x, le déploiement autonome sous Docker utilise <strong>par défaut</strong> Woodpecker avec le <strong>système de fichiers local</strong> comme backend WAL — aucune configuration supplémentaire n’est requise. Suivez les instructions de la section « <a href="/docs/fr/install_standalone-docker.md">Exécuter Milvus sous Docker</a> » :</p>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">mkdir</span> milvus-wp &amp;&amp; <span class="hljs-built_in">cd</span> milvus-wp
curl -sfL https://raw.githubusercontent.com/milvus-io/milvus/master/scripts/standalone_embed.sh -o standalone_embed.sh
bash standalone_embed.sh start
<button class="copy-code-btn"></button></code></pre>
<p>Pour optimiser Woodpecker, modifiez le fichier généré <code translate="no">user.yaml</code> après le premier démarrage, puis exécutez <code translate="no">bash standalone_embed.sh restart</code> pour appliquer les modifications (une nouvelle commande « <code translate="no">start</code> » régénère le fichier <code translate="no">user.yaml</code>; appliquez donc les modifications avec <code translate="no">restart</code>) :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># user.yaml</span>
<span class="hljs-attr">woodpecker:</span>
  <span class="hljs-attr">logstore:</span>
    <span class="hljs-attr">segmentSyncPolicy:</span>
      <span class="hljs-attr">maxFlushThreads:</span> <span class="hljs-number">16</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Enable-Woodpecker-for-Milvus-Standalone-with-Docker-Compose-storageminio" class="common-anchor-header">Activer Woodpecker pour Milvus Standalone avec Docker Compose (storage=minio)<button data-href="#Enable-Woodpecker-for-Milvus-Standalone-with-Docker-Compose-storageminio" class="anchor-icon" translate="no">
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
    </button></h3><p>Suivez les instructions de la section « <a href="/docs/fr/install_standalone-docker-compose.md">Exécuter Milvus avec Docker Compose</a> ». Exemple :</p>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">mkdir</span> milvus-wp-compose &amp;&amp; <span class="hljs-built_in">cd</span> milvus-wp-compose
wget https://github.com/milvus-io/milvus/releases/download/v3.0.7/milvus-standalone-docker-compose.yaml -O docker-compose.yml
<span class="hljs-comment"># By default, the Docker Compose standalone uses Woodpecker</span>
<span class="hljs-built_in">sudo</span> docker compose up -d
<span class="hljs-comment"># If you need to change Woodpecker parameters further, write an override:</span>
docker <span class="hljs-built_in">exec</span> -it milvus-standalone bash -lc <span class="hljs-string">&#x27;cat &gt; /milvus/configs/user.yaml &lt;&lt;EOF
mq:
  type: woodpecker
woodpecker:
  logstore:
    segmentSyncPolicy:
      maxFlushThreads: 16
  storage:
    type: minio
EOF&#x27;</span>

<span class="hljs-comment"># Restart the container to apply the changes</span>
docker restart milvus-standalone
<button class="copy-code-btn"></button></code></pre>
<h3 id="Enable-Woodpecker-service-mode-for-a-Milvus-Cluster-Helm" class="common-anchor-header">Activer le mode service Woodpecker pour un cluster Milvus (Helm)<button data-href="#Enable-Woodpecker-service-mode-for-a-Milvus-Cluster-Helm" class="anchor-icon" translate="no">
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
    </button></h3><div class="alert note">
<p>Définissez ` <code translate="no">woodpecker.image.tag</code> ` sur <a href="#Milvus-and-Woodpecker-versions">l’image de serveur Woodpecker recommandée pour votre version de Milvus</a>.</p>
</div>
<p><strong>Le mode service</strong> de Woodpecker est une fonctionnalité <strong>de Milvus 3.0</strong>. Pour les déploiements distribués/en cluster, vous pouvez exécuter Woodpecker en tant que <strong>service dédié</strong> (pods séparés) plutôt que de l’intégrer au nœud de streaming en définissant ` <code translate="no">streaming.woodpecker.embedded=false</code>` :</p>
<pre><code translate="no" class="language-bash">helm install my-release zilliztech/milvus \
  --<span class="hljs-built_in">set</span> image.all.tag=v3.0.7 \
  --<span class="hljs-built_in">set</span> pulsarv3.enabled=<span class="hljs-literal">false</span> \
  --<span class="hljs-built_in">set</span> woodpecker.enabled=<span class="hljs-literal">true</span> \
  --<span class="hljs-built_in">set</span> woodpecker.image.tag=v0.1.50 \
  --<span class="hljs-built_in">set</span> streaming.enabled=<span class="hljs-literal">true</span> \
  --<span class="hljs-built_in">set</span> streaming.woodpecker.embedded=<span class="hljs-literal">false</span>
<button class="copy-code-btn"></button></code></pre>
<p>Cela déploie Woodpecker sous la forme d’un StatefulSet dédié (<code translate="no">my-release-milvus-woodpecker</code>, 4 répliques par défaut) mis en avant par un service sans interface graphique, formant un cluster de type « gossip » sur les ports <code translate="no">18080</code> (service), <code translate="no">17946</code> (gossip) et <code translate="no">9091</code> (métriques), avec MinIO comme backend de stockage. Le service nécessite un quorum de <strong>3</strong> nœuds ; la valeur par défaut de <strong>4</strong> répliques permet de maintenir le quorum tout en tolérant la défaillance d’un seul nœud. Ne définissez donc pas <code translate="no">woodpecker.replicaCount</code> sur une valeur inférieure à 3. Le cluster comprend alors un ensemble distinct de pods <code translate="no">woodpecker</code>:</p>
<pre><code translate="no"><span class="hljs-keyword">my</span>-release-milvus-woodpecker-<span class="hljs-number">0</span>
<span class="hljs-keyword">my</span>-release-milvus-woodpecker-<span class="hljs-number">1</span>
<span class="hljs-keyword">my</span>-release-milvus-woodpecker-<span class="hljs-number">2</span>
<span class="hljs-keyword">my</span>-release-milvus-woodpecker-<span class="hljs-number">3</span>
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>Le mode « <code translate="no">service</code> » de Woodpecker est réservé aux déploiements <strong>distribués/en cluster</strong> — les déploiements autonomes exécutent Woodpecker en mode intégré (<code translate="no">minio</code> ou <code translate="no">local</code>). Milvus Operator ne prend pas encore en charge le mode « service » de Woodpecker.</p>
</div>
<h2 id="Throughput-tuning-tips" class="common-anchor-header">Conseils pour optimiser le débit<button data-href="#Throughput-tuning-tips" class="anchor-icon" translate="no">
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
    </button></h2><p>Le profil de débit et de latence de Woodpecker diffère entre le mode <strong>intégré</strong> et le mode <strong>service</strong> (une fonctionnalité de Milvus 3.0). Les recommandations ci-dessous sont classées par mode.</p>
<h3 id="Embedded-mode" class="common-anchor-header">Mode intégré<button data-href="#Embedded-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>En vous basant sur les tests de performance et les limites du backend de <a href="/docs/fr/woodpecker_architecture.md">Woodpecker</a>, optimisez le débit d’écriture de bout en bout en tenant compte des aspects suivants :</p>
<ul>
<li>Côté stockage
<ul>
<li><strong>Stockage objet (compatible MinIO/S3)</strong>: augmentez le nombre de requêtes simultanées et la taille des objets (évitez les objets trop petits). Surveillez les limites de bande passante du réseau et des compartiments. Un seul nœud MinIO sur SSD atteint souvent un plafond d’environ 100 Mo/s en local ; une seule connexion EC2 vers S3 peut atteindre plusieurs Go/s.</li>
<li><strong>Systèmes de fichiers locaux/partagés (locaux)</strong>: privilégiez les disques NVMe ou rapides. Assurez-vous que le système de fichiers gère correctement les petites écritures et la latence de fsync.</li>
</ul></li>
<li>Paramètres de Woodpecker
<ul>
<li>Augmentez les paramètres « <code translate="no">logstore.segmentSyncPolicy.maxFlushSize</code> » et « <code translate="no">maxFlushThreads</code> » pour obtenir des vidages plus volumineux et un parallélisme plus élevé.</li>
<li>Réglez l’ <code translate="no">maxInterval</code> en fonction des caractéristiques du support (compromis entre latence et débit avec une agrégation plus longue).</li>
<li>Pour le stockage objet, envisagez d’augmenter la valeur de <code translate="no">segmentRollingPolicy.maxSize</code> afin de réduire les changements de segment.</li>
</ul></li>
<li>Côté client/application
<ul>
<li>Utilisez des tailles de lots plus importantes et un plus grand nombre d’écriteurs/clients simultanés.</li>
<li>Contrôlez le moment de l’actualisation/de la création d’index (regroupez les lots avant de déclencher l’opération) pour éviter les petites écritures fréquentes.</li>
</ul></li>
</ul>
<h3 id="Service-mode-Milvus-30+" class="common-anchor-header">Mode Service (Milvus 3.0+)<button data-href="#Service-mode-Milvus-30+" class="anchor-icon" translate="no">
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
    </button></h3><p>Le mode service conserve le débit d’écriture élevé d’un WAL s’appuyant sur un stockage d’objets tout en offrant une faible latence (voir <a href="#Latency">Latence</a>). Les réglages côté stockage et côté client mentionnés ci-dessus restent d'actualité ; de plus, comme Woodpecker s'exécute en tant que service indépendant, vous pouvez faire évoluer horizontalement la capacité d'écriture en ajoutant des répliques (<code translate="no">woodpecker.replicaCount</code>, 4 par défaut), et les écritures bénéficient d'une réplication à quorum en un seul RTT ainsi que de lectures tenant compte de la topologie, ce qui évite le transfert par le courtier.</p>
<p><strong>Démonstration d’insertion par lots</strong> — utilisez ce qui suit pour mesurer le débit d’écriture :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient
<span class="hljs-keyword">import</span> random
<span class="hljs-keyword">import</span> time

<span class="hljs-comment"># 1. Set up a Milvus client</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://&lt;Proxy Pod IP&gt;:19530&quot;</span>,
)

<span class="hljs-comment"># 2. Create a collection</span>
res = client.create_collection(
    collection_name=<span class="hljs-string">&quot;test_milvus_wp&quot;</span>,
    dimension=<span class="hljs-number">512</span>,
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>,
    shards_num=<span class="hljs-number">2</span>,
)
<span class="hljs-built_in">print</span>(res)

<span class="hljs-comment"># 3. Insert randomly generated vectors</span>
colors = [<span class="hljs-string">&quot;green&quot;</span>, <span class="hljs-string">&quot;blue&quot;</span>, <span class="hljs-string">&quot;yellow&quot;</span>, <span class="hljs-string">&quot;red&quot;</span>, <span class="hljs-string">&quot;black&quot;</span>, <span class="hljs-string">&quot;white&quot;</span>, <span class="hljs-string">&quot;purple&quot;</span>, <span class="hljs-string">&quot;pink&quot;</span>, <span class="hljs-string">&quot;orange&quot;</span>, <span class="hljs-string">&quot;brown&quot;</span>, <span class="hljs-string">&quot;grey&quot;</span>]
data = []

batch_size = <span class="hljs-number">1000</span>
batch_count = <span class="hljs-number">2000</span>
<span class="hljs-keyword">for</span> j <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(batch_count):
    start_time = time.time()
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Inserting <span class="hljs-subst">{j}</span>th vectors <span class="hljs-subst">{j * batch_size}</span> startTime<span class="hljs-subst">{start_time}</span>&quot;</span>)
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(batch_size):
        current_color = random.choice(colors)
        data.append({
            <span class="hljs-string">&quot;id&quot;</span>: (j*batch_size + i),
            <span class="hljs-string">&quot;vector&quot;</span>: [ random.uniform(-<span class="hljs-number">1</span>, <span class="hljs-number">1</span>) <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">512</span>) ],
            <span class="hljs-string">&quot;color&quot;</span>: current_color,
            <span class="hljs-string">&quot;color_tag&quot;</span>: <span class="hljs-string">f&quot;<span class="hljs-subst">{current_color}</span>_<span class="hljs-subst">{<span class="hljs-built_in">str</span>(random.randint(<span class="hljs-number">1000</span>, <span class="hljs-number">9999</span>))}</span>&quot;</span>
        })
    res = client.insert(
        collection_name=<span class="hljs-string">&quot;test_milvus_wp&quot;</span>,
        data=data
    )
    data = []
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Inserted <span class="hljs-subst">{j}</span>th vectors endTime:<span class="hljs-subst">{time.time()}</span> costTime:<span class="hljs-subst">{time.time() - start_time}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Latency" class="common-anchor-header">Latence<button data-href="#Latency" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Embedded-mode" class="common-anchor-header">Mode intégré<button data-href="#Embedded-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Woodpecker est un WAL natif du cloud conçu pour le stockage objet, offrant un compromis entre débit, coût et latence. Le mode intégré, léger, privilégie l’optimisation des coûts et du débit, car la plupart des scénarios exigent uniquement que les données soient écrites dans un délai donné, plutôt qu’une faible latence pour chaque requête d’écriture. Par conséquent, Woodpecker utilise des écritures par lots, avec des intervalles par défaut de 10 ms pour les backends de stockage sur système de fichiers local et de 200 ms pour les backends de stockage de type MinIO. Lors d’opérations d’écriture lentes, la latence maximale est égale à la durée de l’intervalle plus le temps de vidage.</p>
<p>Notez que l’insertion par lots est déclenchée non seulement par des intervalles de temps, mais aussi par la taille des lots, qui est de 2 Mo par défaut.</p>
<h3 id="Service-mode-Milvus-30+" class="common-anchor-header">Mode « Service » (Milvus 3.0+)<button data-href="#Service-mode-Milvus-30+" class="anchor-icon" translate="no">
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
    </button></h3><p>Le mode Service offre <strong>une latence d’écriture de l’ordre de la milliseconde</strong> — comparable à celle d’un WAL traditionnel à trois répliques sur disque local — tout en maintenant des coûts faibles. Dans un déploiement type à trois répliques inter-zones de disponibilité (AZ), la latence d’écriture reste de l’ordre de la milliseconde. Ce résultat est obtenu grâce à :</p>
<ul>
<li><strong>Des écritures à quorum en un seul RTT</strong> — la réplication pilotée par le client effectue une écriture à quorum en un seul aller-retour, le trafic inter-zones étant limité au volume de données correspondant à deux répliques (contre environ un tiers de trafic inter-zones supplémentaire, typique de la réplication basée sur un courtier ou un leader).</li>
<li><strong>Lectures en un seul saut tenant compte de la topologie</strong> — chaque lecture est dirigée directement vers la réplique la plus proche au lieu d’être acheminée via un courtier, ce qui évite les lectures aléatoires inter-zones de disponibilité (environ les deux tiers du trafic de lecture inter-zones) propres aux systèmes basés sur un courtier.</li>
<li><strong>Téléchargement immédiat vers le stockage objet après le roulement d’un segment</strong> — chaque segment suit l’intégralité de son cycle de vie et est téléchargé vers le stockage objet dès son roulement, ce qui permet de maintenir un encombrement minimal sur le disque local et de faibles coûts de stockage sans compromettre la latence.</li>
<li><strong>Pas de réplication continue de nœud à nœud</strong> — les journaux sont conservés dans le stockage objet, qui fait office de stockage partagé ; ainsi, le basculement ne consiste qu’à recharger les répliques survivantes (pas de copie complète du nœud), la scalabilité n’est pas limitée par la bande passante de réplication inter-nœuds, et le remplacement de nœuds à grande échelle ne provoque pas de « tempêtes de réplication ».</li>
</ul>
<p>Dans les déploiements inter-zones de disponibilité (AZ), le mode service permet également d’économiser environ <strong>1/3 du</strong> trafic réseau inter-AZ <strong>en</strong> <strong>écriture</strong> et <strong>2/3 en lecture</strong> par rapport aux systèmes de journaux basés sur un courtier. Pour une analyse complète de la conception et des coûts, consultez <a href="/docs/fr/woodpecker_architecture.md">l’architecture Woodpecker</a>.</p>
<p>Pour plus de détails sur l’architecture, les modes de déploiement (MemoryBuffer / QuorumBuffer) et les performances, consultez <a href="/docs/fr/woodpecker_architecture.md">l’architecture de Woodpecker</a>.</p>
<p>Pour plus de détails sur les paramètres, consultez le <a href="https://github.com/zilliztech/woodpecker">dépôt GitHub</a> de Woodpecker.</p>
<h2 id="Milvus-and-Woodpecker-versions" class="common-anchor-header">Versions de Milvus et Woodpecker<button data-href="#Milvus-and-Woodpecker-versions" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Embedded-mode-Milvus-26x" class="common-anchor-header">Mode intégré (Milvus 2.6.x)<button data-href="#Embedded-mode-Milvus-26x" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans Milvus 2.6.x, Woodpecker s’exécute de manière intégrée à Milvus et est inclus dans <strong>l’image Milvus</strong>. Le tableau ci-dessous répertorie la bibliothèque Woodpecker utilisée par chaque version de Milvus ; il n’existe pas d’image de serveur Woodpecker distincte à déployer ou à mettre à jour. Mettez à jour Milvus pour actualiser la bibliothèque Woodpecker intégrée. Chaque plage de versions inclut les deux points de terminaison.</p>
<table>
<thead>
<tr><th>Version(s) de Milvus</th><th>Bibliothèque Woodpecker intégrée</th><th>Source de la dépendance</th></tr>
</thead>
<tbody>
<tr><td>v2.6.0</td><td><code translate="no">v0.1.3</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.0/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v2.6.1–v2.6.2</td><td><code translate="no">v0.1.4</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.1/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.2/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.3–v2.6.5</td><td><code translate="no">v0.1.6</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.3/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.5/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.6</td><td><code translate="no">v0.1.11</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.6/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v2.6.7</td><td><code translate="no">v0.1.12</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.7/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v2.6.8–v2.6.12</td><td><code translate="no">v0.1.13</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.8/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.12/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.13–v2.6.15</td><td><code translate="no">v0.1.14-0.20260317120738-e47dc37481fd</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.13/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.15/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.16–v2.6.17</td><td><code translate="no">v0.1.14-0.20260427080535-9dc9b3189baa</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.16/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.17/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.18–v2.6.23</td><td><code translate="no">v0.1.14-0.20260519022627-fdf34b23e0d7</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.18/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.23/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.24–v2.6.27</td><td><code translate="no">v0.1.44</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.24/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v2.6.27/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v2.6.28</td><td><code translate="no">v0.1.49</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v2.6.28/pkg/go.mod">go.mod</a></td></tr>
</tbody>
</table>
<p>Les versions telles que <code translate="no">v0.1.14-0.20260519022627-fdf34b23e0d7</code> sont des pseudo-versions Go qui identifient un commit Woodpecker spécifique. Elles sont conservées dans leur intégralité dans la table « embedded-mode » afin de distinguer les mises à jour de dépendances entre les versions de correctifs Milvus.</p>
<h3 id="Service-mode-Milvus-30+" class="common-anchor-header">Mode service (Milvus 3.0+)<button data-href="#Service-mode-Milvus-30+" class="anchor-icon" translate="no">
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
    </button></h3><p>Le mode service de Woodpecker est pris en charge à partir de Milvus 3.0. La <strong>bibliothèque cliente Woodpecker</strong> est intégrée à l’image Milvus, tandis que <strong>l’image du serveur Woodpecker</strong> est publiée et déployée séparément. Configurez la version de l’image du serveur avec <code translate="no">woodpecker.image.tag</code>.</p>
<p>Le client est rétrocompatible avec les anciennes versions du serveur. La colonne « Serveur » indique le tag d’image recommandé pour chaque version de Milvus. Le tag du serveur peut différer de la version du client intégrée.</p>
<table>
<thead>
<tr><th>Version de Milvus</th><th>Client Woodpecker intégré</th><th>Balise d’image du serveur Woodpecker recommandée</th><th>Source des dépendances du client</th></tr>
</thead>
<tbody>
<tr><td>v3.0.0</td><td><code translate="no">v0.1.33</code></td><td><code translate="no">v0.1.33</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v3.0.0/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v3.0.1</td><td><code translate="no">v0.1.38</code></td><td><code translate="no">v0.1.38</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v3.0.1/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v3.0.2</td><td><code translate="no">v0.1.42</code></td><td><code translate="no">v0.1.42</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v3.0.2/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v3.0.3–v3.0.6</td><td><code translate="no">v0.1.46</code></td><td><code translate="no">v0.1.46</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v3.0.3/pkg/go.mod">Première version</a> · <a href="https://github.com/milvus-io/milvus/blob/v3.0.6/pkg/go.mod">Dernière version</a></td></tr>
<tr><td>v3.0.7</td><td><code translate="no">v0.1.49</code></td><td><code translate="no">v0.1.50</code></td><td><a href="https://github.com/milvus-io/milvus/blob/v3.0.7/pkg/go.mod">go.mod</a></td></tr>
<tr><td>v3.0.8+ (prévue pour la version 3.0.x)</td><td><code translate="no">v0.1.50</code></td><td><code translate="no">v0.1.50</code></td><td><a href="https://github.com/milvus-io/milvus/pull/56144">Mise à jour des dépendances de la branche 3.0</a></td></tr>
</tbody>
</table>
<p>Milvus 3.x prend également en charge le mode intégré. Dans ce mode, la bibliothèque Woodpecker fournie utilise la version indiquée dans la colonne « client », et aucune image serveur distincte n'est requise.</p>
<h3 id="Latest-releases-and-upgrade-recommendations" class="common-anchor-header">Dernières versions et recommandations de mise à jour<button data-href="#Latest-releases-and-upgrade-recommendations" class="anchor-icon" translate="no">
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
<li><strong>Milvus 2.6.x, mode intégré.</strong> Nous recommandons la version v2.6.28 ou ultérieure. L’ <code translate="no">v0.1.49</code> de Woodpecker fournie dans la version v2.6.28 réduit les temps d’attente lors du roulement des segments WAL dans le stockage d’objets et corrige un problème de relecture pouvant entraîner l’arrêt prématuré des lectures pendant la compaction. <a href="https://github.com/milvus-io/milvus/pull/55723">Corrections du WAL intégré</a></li>
<li><strong>Milvus 3.0.x, mode service.</strong> Nous recommandons la version 3.0.7 ou ultérieure avec l’ <code translate="no">v0.1.50</code> du serveur Woodpecker. Mettez à niveau les nœuds de stockage Woodpecker déployés séparément vers cette image afin que le nettoyage supprime les objets WAL du compartiment après la troncature. <a href="https://github.com/zilliztech/woodpecker/releases/tag/v0.1.50">Notes de mise à jour de Woodpecker v0.1.50</a></li>
</ul>
<p>Choisissez le dernier correctif stable de votre série Milvus. Pour vérifier la version de Woodpecker incluse, consultez <code translate="no">pkg/go.mod</code> à la <a href="https://github.com/milvus-io/milvus/releases">balise de version Milvus</a> correspondante.</p>
<p>Pour connaître les procédures de mise à niveau, consultez les guides « <a href="/docs/fr/upgrade_milvus_cluster-helm.md">Mise à niveau d’un cluster Milvus avec Helm</a> », « <a href="/docs/fr/upgrade_milvus_cluster-operator.md">Mise à niveau d’un cluster Milvus avec Milvus Operator</a> » ou « <a href="/docs/fr/upgrade_milvus_standalone-docker.md">Mise à niveau de Milvus Standalone avec Docker Compose</a> ».</p>
