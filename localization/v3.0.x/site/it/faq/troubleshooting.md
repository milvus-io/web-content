---
id: troubleshooting.md
summary: >-
  Diagnosticare e risolvere gli errori più comuni relativi all'avvio di Milvus
  3.0, a Woodpecker WAL, a StreamingNode, alla memoria/mmap, a RBAC, a etcd, a
  MinIO e alle API.
title: Risoluzione dei problemi
---
<h1 id="Troubleshooting" class="common-anchor-header">Risoluzione dei problemi<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>Questa pagina elenca i problemi più comuni che si verificano durante l'implementazione e il funzionamento di Milvus, insieme ai comandi di diagnostica, alle chiavi di configurazione verificate e ai riferimenti ai codici di errore. I problemi riportati in questa pagina rientrano nelle seguenti categorie:</p>
<ul>
<li><a href="#boot-issues">Problemi di avvio</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Problemi relativi a Woodpecker WAL e StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Ottimizzazione della memoria, OOM e mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Problemi di autenticazione e RBAC</a></li>
<li><a href="#runtime-issues">Problemi di runtime</a></li>
<li><a href="#api-issues">Problemi con l'API</a></li>
<li><a href="#etcd-crash-issues">Problemi di crash di etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Connettività MinIO e di archiviazione a oggetti</a></li>
<li><a href="#common-error-codes">Codici di errore comuni</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Problemi di avvio<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Gli errori di avvio sono solitamente fatali e causano la chiusura del container o del pod Milvus durante l’inizializzazione. Controlla innanzitutto i log di avvio:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Permessi del volume del container non root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Le immagini dei container Milvus 3.0 vengono eseguite come utente non root <code translate="no">milvus:milvus</code> e scrivono lo stato locale in <code translate="no">/var/lib/milvus</code> (inclusa <code translate="no">localStorage.path</code>, il cui valore predefinito è <code translate="no">/var/lib/milvus/data/</code>). L'avvio fallisce con l'errore " <code translate="no">permission denied</code> " se una directory host montata in bind o un PersistentVolume è di proprietà di <code translate="no">root</code> senza accesso in scrittura per l'utente del container.</p>
<p>Per risolvere gli errori relativi ai permessi dei volumi:</p>
<ol>
<li><p>Per i mount bind di Docker, concedere la proprietà o i permessi di scrittura sulle directory dati dell’host prima di avviare Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.7
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Per le distribuzioni Helm su Kubernetes, impostare ` <code translate="no">securityContext.fsGroup</code> ` (e ` <code translate="no">runAsUser</code> ` / ` <code translate="no">runAsGroup</code> ` se richiesto dalla politica del cluster) in ` <code translate="no">values.yaml</code> `, in modo che i PersistentVolume montati siano scrivibili dal processo ` <code translate="no">milvus</code> `.</p></li>
<li><p>Verificare che <code translate="no">localStorage.path</code> sia un percorso <strong>assoluto</strong> del filesystem (vedere <a href="/docs/it/configure_localstorage.md">le configurazioni relative a localStorage</a>). Milvus rifiuta di avviarsi se <code translate="no">localStorage.path</code> è vuoto o relativo.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Discrepanza nell’autenticazione etcd all’avvio<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">etcd.auth.enabled</code> è impostato di default su <code translate="no">true</code>, mentre <code translate="no">etcd.auth.userName</code> e <code translate="no">etcd.auth.password</code> sono impostati di default su <code translate="no">etcdadmin</code> (vedere <a href="/docs/it/configure_etcd.md">le configurazioni relative a etcd</a>). Se si esegue Milvus su un cluster etcd esterno senza l’autenticazione abilitata, oppure se si cancellano le credenziali mentre <code translate="no">etcd.auth.enabled</code> rimane <code translate="no">true</code>, l’avvio fallisce o genera un errore con il seguente messaggio:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Per risolvere questo problema:</p>
<ul>
<li>Se il cluster etcd esterno non richiede l’autenticazione, impostare <code translate="no">etcd.auth.enabled: false</code> in <code translate="no">user.yaml</code> o <code translate="no">milvus.yaml</code>.</li>
<li>Se il cluster etcd esterno richiede l’autenticazione, configurare valori corrispondenti per <code translate="no">etcd.auth.userName</code> e <code translate="no">etcd.auth.password</code> (oppure le variabili d’ambiente <code translate="no">etcd_auth_userName</code> e <code translate="no">etcd_auth_password</code>).</li>
<li>L'etcd incorporato (<code translate="no">etcd.use.embed: true</code>) non supporta l'autenticazione; Milvus disabilita automaticamente <code translate="no">etcd.auth.enabled</code> generando un messaggio di avviso nel log quando l'etcd incorporato è attivo.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Problemi relativi a Woodpecker WAL e StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x utilizza <a href="/docs/it/woodpecker.md">Woodpecker</a> come log di scrittura anticipata (WAL) cloud-native predefinito e <code translate="no">streamingNode</code> per gestire le operazioni di aggiunta e lettura in coda. Per i dettagli sull’architettura e sui parametri, consultare <a href="/docs/it/mqtype-overview.md">la Panoramica sulla coda dei messaggi</a> e <a href="/docs/it/configure_streamingnode.md">le Configurazioni relative a streamingNode</a>.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Archiviazione locale di Woodpecker non supportata in modalità cluster<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Le distribuzioni distribuite (in cluster) non possono condividere un filesystem locale tra i nodi. L'avvio di una distribuzione in cluster con <code translate="no">woodpecker.storage.type: local</code> genera un errore all'avvio con il seguente messaggio:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Per risolvere questo errore:</p>
<ul>
<li>Impostare <code translate="no">woodpecker.storage.type: minio</code> (impostazione predefinita, supportata dall’archiviazione a oggetti S3/MinIO) o <code translate="no">woodpecker.storage.type: service</code> (pod dedicati per l’archiviazione dei log di Woodpecker) per le distribuzioni distribuite.</li>
<li>Per le distribuzioni standalone che utilizzano <code translate="no">woodpecker.storage.type: local</code>, lasciare <code translate="no">woodpecker.storage.rootPath: default</code> (che rimanda a <code translate="no">&lt;localStorage.path&gt;/wp</code>) oppure creare in anticipo una directory personalizzata prima dell’avvio.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Timeout di scrittura e limiti di dimensione dei messaggi di Woodpecker<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Se le operazioni di scrittura vanno in timeout o falliscono durante l’aggiunta al WAL:</p>
<ul>
<li>Verificare i limiti di group commit lato client: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (impostazione predefinita <code translate="no">2000000</code> byte / 2 MB) limita il payload totale di un singolo batch di aggiunta WAL coalescito, mentre <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (impostazione predefinita <code translate="no">1000</code>) limita il numero di aggiunte che può contenere. Un batch viene inviato come singola richiesta una volta raggiunto uno dei due limiti.</li>
<li>In modalità di servizio, verificare lo stato di integrità del pod del logstore di Woodpecker, la raggiungibilità di etcd (<code translate="no">woodpecker.meta.type: etcd</code>) e le impostazioni di timeout del client (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, valore predefinito <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, valore predefinito <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, valore predefinito <code translate="no">3</code>).</li>
<li>Controllare la pressione di compattazione del logstore se lo spazio di archiviazione aumenta o se le compattazioni falliscono (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, impostazione predefinita <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, impostazione predefinita <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Blocchi della connettività e dei tick temporali di StreamingNode<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Errori come il codice <code translate="no">11</code> (<code translate="no">time tick long delay</code>) o <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) indicano che un <code translate="no">streamingNode</code> e non è in grado di aggiungere dati al WAL o di aggiornare i timestamp del canale:</p>
<ol>
<li>Controllare i log dei pod su <code translate="no">streamingNode</code> e verificare che la porta <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) sia raggiungibile dai pod Proxy e QueryNode.</li>
<li>Verificare che i limiti dei messaggi gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> e <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, entrambi impostati per impostazione predefinita su <code translate="no">268435456</code> byte / 256 MiB) corrispondano al carico di lavoro e alle impostazioni del Proxy.</li>
<li>Controlla lo stato di integrità del bilanciatore WAL nei log ed esamina i parametri <code translate="no">streaming.walBalancer.*</code> (vedi <a href="/docs/it/configure_streaming.md">Configurazioni relative allo streaming</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Ottimizzazione di memoria, OOM e mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>I terminamenti per esaurimento della memoria (<code translate="no">OOMKilled</code> in Kubernetes), il codice di errore <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) o il codice di errore <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) si verificano quando le raccolte caricate superano la RAM disponibile su QueryNode o DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Abilitare il memory mapping (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">queryNode.mmap.vectorField</code> e <code translate="no">queryNode.mmap.jsonShredding</code> hanno come impostazione predefinita <code translate="no">true</code>, mentre <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code> e <code translate="no">queryNode.mmap.growingMmapEnabled</code> hanno come impostazione predefinita <code translate="no">false</code> (vedere <a href="/docs/it/configure_querynode.md">Configurazioni relative a queryNode</a> e <a href="/docs/it/mmap.md">Utilizzo di mmap</a>).</p>
<p>Per ridurre il consumo di RAM di QueryNode:</p>
<ul>
<li>Abilitare mmap per ulteriori tipi di dati in <code translate="no">milvus.yaml</code> (oppure per singola raccolta/campo tramite le proprietà della raccolta):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (riduce la RAM dei segmenti in crescita a scapito di una maggiore latenza delle query sui dati non sigillati)</li>
</ul></li>
<li>Monitorare la capacità del disco locale sui QueryNode quando mmap è abilitato: <code translate="no">queryNode.maxDiskUsagePercentage</code> ha come impostazione predefinita <code translate="no">95</code> e <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> ha come impostazione predefinita <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Rifiuti dovuti a quote e protezione della memoria<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> e <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> hanno come valore predefinito <code translate="no">true</code> (vedere <a href="/docs/it/configure_quotaandlimits.md">le configurazioni relative a quotaAndLimits</a>):</p>
<ul>
<li>Le operazioni di scrittura vengono limitate quando l’utilizzo della memoria del DataNode o del QueryNode supera <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) e vengono rifiutate con il codice <code translate="no">3</code> o <code translate="no">9</code> se superano <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Le richieste di inserimento singolo o upsert superiori a <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (impostazione predefinita <code translate="no">-1</code>, ovvero nessun limite di dimensione; vedere <a href="/docs/it/configure_quotaandlimits.md">le configurazioni relative a quotaAndLimits</a>) o <code translate="no">proxy.grpc.serverMaxRecvSize</code> (impostazione predefinita <code translate="no">134217728</code> byte / 128 MiB; vedere <a href="/docs/it/configure_proxy.md">le configurazioni relative al proxy</a>) vengono rifiutate. Nelle distribuzioni predefinite di Milvus 3.0, <code translate="no">proxy.grpc.serverMaxRecvSize</code> rappresenta il limite effettivo per ogni richiesta. Suddividere i caricamenti di grandi dimensioni in lotti più piccoli oppure utilizzare l’importazione in blocco.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Problemi di autenticazione e RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Vedere <a href="/docs/it/authenticate.md">Autenticazione dell’accesso utente</a> e <a href="/docs/it/rbac.md">Abilitazione RBAC</a> per i dettagli sulla configurazione.</p>
<ul>
<li><strong>Le richieste dei client falliscono con il codice " <code translate="no">1400</code> " (<code translate="no">not authenticated</code>) o " <code translate="no">1800</code> " (<code translate="no">user hasn't authenticated</code>):</strong> quando " <code translate="no">common.security.authorizationEnabled</code> " è impostato su " <code translate="no">true</code> " (impostazione predefinita <code translate="no">false</code>; vedere <a href="/docs/it/configure_common.md">le configurazioni relative a "common"</a>), fornire un " <code translate="no">token</code> " (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) valido durante l'inizializzazione di " <code translate="no">MilvusClient</code>". La password root integrata è impostata di default su " <code translate="no">common.security.defaultRootPassword</code> " (<code translate="no">Milvus</code>) fino alla sua rotazione.</li>
<li><strong>Le richieste del client falliscono con il codice <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> verificare che all’utente sia assegnato un ruolo con i privilegi richiesti relativi a cluster, database o raccolta. Controllare <code translate="no">common.security.enablePublicPrivilege</code> (impostazione predefinita <code translate="no">true</code>) se si fa affidamento su concessioni di ruoli pubblici.</li>
<li><strong>Gli endpoint di gestione sulla porta <code translate="no">9091</code> restituiscono <code translate="no">401</code> o <code translate="no">403</code>:</strong> quando <code translate="no">common.security.adminAuthEnabled</code> è <code translate="no">true</code> (impostazione predefinita <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> e la console web richiedono l’autenticazione HTTP Basic come <code translate="no">root</code>, e le richieste prive delle intestazioni <code translate="no">Origin</code> o Fetch Metadata devono includere <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Problemi di runtime<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Gli errori che si verificano durante l’esecuzione possono causare un degrado delle query o un’interruzione del servizio. Prima di apportare modifiche al cluster:</p>
<ol>
<li>Verificare la compatibilità delle versioni tra il server Milvus e il client SDK in uso.</li>
<li>Controllare lo stato del cluster e dei componenti utilizzando <a href="/docs/it/milvus-webui.md">l’interfaccia web di Milvus</a> o <a href="/docs/it/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Esaminare i log del coordinatore e dei worker per individuare eventuali errori relativi a nodi offline (<code translate="no">902</code>), canali non disponibili (<code translate="no">503</code>) o limiti del disco (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Problemi relativi alle API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Gli errori API si verificano durante le chiamate RPC o RESTful tra il client e il proxy Milvus e vengono restituiti in modo sincrono o asincrono.</p>
<p>In <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> espone tre campi provenienti direttamente dal server <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: codice di errore numerico di Milvus (vedere <a href="#common-error-codes">Codici di errore comuni</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> quando il server ha classificato l’errore come input non valido da parte del chiamante (correggere la richiesta anziché riprovare).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> quando il nuovo tentativo della stessa richiesta con backoff potrebbe avere esito positivo.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Problemi di crash di etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Pod etcd in sospeso<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>Il cluster etcd utilizza un PVC per impostazione predefinita. Assicurarsi che nel proprio cluster Kubernetes sia preconfigurato un <code translate="no">StorageClass</code> valido e che i volumi possano essere associati.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Arresto anomalo del pod etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Quando un pod etcd va in crash con il messaggio " <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code>", accedere al pod ed eliminare il file <code translate="no">/bitnami/etcd/data/member_id</code>.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Più pod continuano ad arrestarsi mentre <code translate="no">etcd-0</code> è ancora in esecuzione<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Eseguire i seguenti comandi se più pod etcd continuano a bloccarsi mentre <code translate="no">etcd-0</code> rimane in stato sano:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Tutti i pod si arrestano<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Quando tutti i pod etcd si bloccano, copiare il file <code translate="no">/bitnami/etcd/data/member/snap/db</code> e utilizzare <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> per ispezionare ed eseguire il backup del database.</p>
<p>Tutti i metadati di Milvus sono memorizzati nel bucket <code translate="no">key</code>. Eseguire il backup dei dati presenti in questo bucket (non è necessario eseguire il backup delle chiavi con prefisso <code translate="no">by-dev/meta/session</code> ) e reimpostare lo StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">Connettività MinIO e dello storage a oggetti<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Gli errori relativi all’object storage si presentano in genere come codici <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) o <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Verificare le seguenti impostazioni in <code translate="no">milvus.yaml</code> (vedere <a href="/docs/it/configure_minio.md">Configurazioni relative a MinIO</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> e <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> è impostato di default su <code translate="no">localhost:9000</code> (sovrascritto dalla variabile d’ambiente <code translate="no">MINIO_ADDRESS</code> ). Verificare la risoluzione DNS e la raggiungibilità della porta da ogni pod DataNode, QueryNode e StreamingNode.</li>
<li><strong>Credenziali e IAM:</strong> verificare <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (oppure <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), oppure impostare <code translate="no">minio.useIAM: true</code> con l’ <code translate="no">minio.cloudProvider</code> corrispondente (<code translate="no">aws</code>, <code translate="no">gcp</code> o <code translate="no">aliyun</code>).</li>
<li><strong>TLS e bucket:</strong> verificare che <code translate="no">minio.useSSL</code> (impostazione predefinita <code translate="no">false</code>) e <code translate="no">minio.ssl.tlsCACert</code> corrispondano all’endpoint dell’object store e che <code translate="no">minio.bucketName</code> (impostazione predefinita <code translate="no">a-bucket</code>) esista e sia scrivibile dalle credenziali configurate.</li>
<li><strong>Timeout:</strong> se i caricamenti di segmenti di grandi dimensioni o le chiamate <code translate="no">ListObjects</code> vanno in timeout in condizioni di elevata latenza, controllare <code translate="no">minio.requestTimeoutMs</code> (valore predefinito <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Codici di errore comuni<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>La tabella seguente elenca i codici di errore del server Milvus 3.0 riscontrati frequentemente e verificati tramite <code translate="no">pkg/util/merr/errors.go</code>. Utilizzare <code translate="no">retriable</code> e <code translate="no">is_input_error</code> per decidere se riprovare con un backoff o correggere la richiesta/configurazione:</p>
<table>
<thead>
<tr><th style="text-align:right">Codice</th><th>Nome dell'errore</th><th style="text-align:center">Riprovabile</th><th>Causa e azione consigliata</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">No</td><td>Operazione completata con successo.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Sì</td><td>Il servizio è ancora in fase di inizializzazione; attendere i test di prontezza e riprovare.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Sì</td><td>Il componente di destinazione è temporaneamente irraggiungibile; verificare lo stato di integrità del pod e riprovare.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">No</td><td>Limite di memoria superato su DataNode o QueryNode; abilitare mmap, liberare le collezioni inutilizzate o scalare la memoria.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Sì</td><td>La coda delle richieste simultanee è piena; applicare il backoff del client o scalare le repliche di Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">No</td><td>Quota del disco o limite del disco locale superato; controllare <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> e lo spazio sul volume locale.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Sì</td><td>Richiesta limitata dal limitatore di quota/velocità; ridurre la frequenza e controllare le impostazioni di <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">No</td><td>Raggiunto il limite della quota rigida o del rifiuto forzato (ad esempio, il limite massimo di memoria o la quota su disco); controllare <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">No</td><td>Ritardo del tick temporale WAL superato <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> ( <code translate="no">1200</code> i predefiniti); controllare lo stato di Woodpecker/MQ e StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Sì</td><td>Risorse del cluster insufficienti per l’operazione richiesta; scalare i nodi di lavoro o riprovare dopo che il carico si sarà ridotto.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">No</td><td>La raccolta non esiste nel database selezionato; verificare i nomi della raccolta e del database.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">No</td><td>La raccolta non è caricata in memoria; chiamare <code translate="no">load_collection()</code> prima di effettuare ricerche o query.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">No</td><td>Limite del numero di collezioni superato; eliminare le collezioni inutilizzate o regolare i limiti.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Sì</td><td>Il caricamento della raccolta è ancora in corso o parzialmente compromesso; attendere il completamento del caricamento e riprovare.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">No</td><td>Definizione dello schema non valida (ad esempio, superamento del valore predefinito di <code translate="no">proxy.maxFieldNum</code> <code translate="no">256</code> o del valore predefinito di <code translate="no">proxy.maxVectorFieldNum</code> <code translate="no">10</code> ).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">No</td><td>I dati di input non corrispondono allo schema della raccolta; allineare i nomi dei campi, i tipi e le dimensioni.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">No</td><td>La partizione non esiste nella raccolta; verificare il nome della partizione.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">No</td><td>Il gruppo di risorse specificato non esiste; crearlo o controllarne il nome.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">No</td><td>Il canale non è disponibile su StreamingNode/QueryNode; verificare lo stato di integrità di StreamingNode e WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Sì</td><td>Il canale <code translate="no">tSafe</code> ha smesso di avanzare; controllare il ritardo di consumo di StreamingNode e WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">No</td><td>QueryNode non è riuscito a caricare un segmento; controllare i log di QueryNode per individuare eventuali errori relativi all'archiviazione degli oggetti o al danneggiamento degli indici.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">No</td><td>A QueryNode mancavano risorse di memoria, disco o GPU per caricare un segmento; abilitare mmap o aggiungere capacità.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">No</td><td>L'indice richiesto non esiste; creare l'indice prima di caricarlo o descriverlo.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">No</td><td>Il database di destinazione non esiste; verificare <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">No</td><td>Il nodo worker è andato offline; controllare i riavvii dei pod, gli eventi OOM e lo stato della sessione etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">No</td><td>Errore di I/O nell'object storage; verificare la connettività MinIO/S3 e la configurazione di <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">No</td><td>Accesso all'object storage negato; verificare la policy del bucket, il ruolo IAM o le credenziali.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">No</td><td>L'<code translate="no">minio.bucketName</code> configurato non esiste; creare il bucket o correggere <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">No</td><td>L'archiviazione a oggetti ha rifiutato le credenziali; verificare <code translate="no">minio.accessKeyID</code> e <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">No</td><td>Il singolo payload supera i limiti di archiviazione/richiesta; ridurre la dimensione del batch.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">No</td><td>Uno o più parametri della richiesta non sono validi; controllare il messaggio di errore per individuare il campo errato.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">No</td><td>Manca un parametro di richiesta obbligatorio.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">No</td><td>La richiesta o il batch superano un limite di dimensione (ad esempio <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, valore predefinito <code translate="no">-1</code> per nessun limite, oppure <code translate="no">proxy.grpc.serverMaxRecvSize</code>, valore predefinito 128 MiB); suddividere la richiesta in batch più piccoli.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">No</td><td>Il client non è autenticato; fornire credenziali <code translate="no">token</code> valide.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">No</td><td>L'utente autenticato non dispone dei privilegi RBAC necessari per questa operazione.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">No</td><td>Il campo a cui si fa riferimento non esiste nello schema della raccolta.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">No</td><td>La richiesta API RESTful non contiene credenziali di autenticazione valide.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">No</td><td>L'importazione in blocco non è andata a buon fine a causa di file di input non validi o di una discrepanza nello schema; controllare i dettagli del processo di importazione.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">No</td><td>Errore nell'orchestrazione dell'importazione in blocco lato server o nell'archiviazione; controllare i log di DataCoord/DataNode e lo stato di integrità dell'archiviazione degli oggetti.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">No</td><td>Errore nell'esecuzione di una funzione integrata o esterna (BM25, embedding, rerank, analyzer o PyUDF); controllare le credenziali del provider della funzione e i log.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">No</td><td>Il contesto della richiesta è stato annullato dal client o dal proxy a monte.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">No</td><td>La richiesta ha superato il tempo massimo consentito (<code translate="no">context.DeadlineExceeded</code>); aumentare il timeout del client o verificare la latenza del server prima di riprovare.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Ottieni ulteriore assistenza<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Se hai ancora bisogno di aiuto per risolvere un problema:</p>
<ul>
<li>Entra nel <a href="https://discord.com/invite/8uyFbECzPX">canale Discord di Milvus</a> per chiedere alla community e al team di Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Segnala un problema</a> su GitHub indicando la versione di Milvus, la modalità di distribuzione, il codice di errore e i log pertinenti.</li>
</ul>
