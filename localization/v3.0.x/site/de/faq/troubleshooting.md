---
id: troubleshooting.md
summary: >-
  Diagnose und Behebung häufiger Fehler bei Milvus 3.0 (Startvorgang, Woodpecker
  WAL, StreamingNode, Speicher/mmap, RBAC, etcd, MinIO und API).
title: Fehlerbehebung
---
<h1 id="Troubleshooting" class="common-anchor-header">Fehlerbehebung<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>Auf dieser Seite werden häufige Probleme aufgeführt, die bei der Bereitstellung und dem Betrieb von Milvus auftreten können, zusammen mit Diagnosebefehlen, überprüften Konfigurationsschlüsseln und Referenzen zu Fehlercodes. Die auf dieser Seite aufgeführten Probleme lassen sich in folgende Kategorien einteilen:</p>
<ul>
<li><a href="#boot-issues">Startprobleme</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Probleme mit Woodpecker WAL und StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Speicher, OOM und mmap-Optimierung</a></li>
<li><a href="#authentication-and-rbac-issues">Probleme mit der Authentifizierung und RBAC</a></li>
<li><a href="#runtime-issues">Laufzeitprobleme</a></li>
<li><a href="#api-issues">API-Probleme</a></li>
<li><a href="#etcd-crash-issues">Probleme mit etcd-Abstürzen</a></li>
<li><a href="#minio-and-object-storage-connectivity">MinIO und Konnektivität mit Objektspeichern</a></li>
<li><a href="#common-error-codes">Häufige Fehlercodes</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Probleme beim Systemstart<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Startfehler sind in der Regel schwerwiegend und führen dazu, dass der Milvus-Container oder -Pod während der Initialisierung beendet wird. Überprüfen Sie zunächst die Startprotokolle:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Berechtigungen für Container-Volumes ohne Root-Rechte<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0-Container-Images werden als Nicht-Root- <code translate="no">milvus:milvus</code> -Benutzer ausgeführt und schreiben den lokalen Status unter „ <code translate="no">/var/lib/milvus</code> “ (einschließlich „ <code translate="no">localStorage.path</code> “, das standardmäßig auf „ <code translate="no">/var/lib/milvus/data/</code> “ verweist). Der Start schlägt mit dem Fehler „ <code translate="no">permission denied</code> “ fehl, wenn ein per Bind-Mount eingebundenes Host-Verzeichnis oder ein PersistentVolume dem Benutzer „ <code translate="no">root</code> “ gehört, der dem Container-Benutzer keinen Schreibzugriff gewährt.</p>
<p>So beheben Sie Fehler bei den Volume-Berechtigungen:</p>
<ol>
<li><p>Gewähren Sie bei Docker-Bind-Mounts vor dem Start von Milvus Eigentumsrechte oder Schreibberechtigungen für die Host-Datenverzeichnisse:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Bei Kubernetes-Helm-Deployments legen Sie „ <code translate="no">securityContext.fsGroup</code> “ (sowie „ <code translate="no">runAsUser</code> “ bzw. „ <code translate="no">runAsGroup</code> “, falls dies gemäß Ihrer Cluster-Richtlinie erforderlich ist) in „ <code translate="no">values.yaml</code> “ fest, damit die eingebundenen PersistentVolumes für den Prozess „ <code translate="no">milvus</code> “ beschreibbar sind.</p></li>
<li><p>Stellen Sie sicher, dass „ <code translate="no">localStorage.path</code> “ ein <strong>absoluter</strong> Dateisystempfad ist (siehe <a href="/docs/de/configure_localstorage.md">Konfigurationen im Zusammenhang mit localStorage</a>). Milvus weigert sich zu starten, wenn „ <code translate="no">localStorage.path</code> “ leer oder relativ ist.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">etcd-Authentifizierungskonflikt beim Start<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0 ist „ <code translate="no">etcd.auth.enabled</code> “ standardmäßig auf „ <code translate="no">true</code> “ gesetzt, während „ <code translate="no">etcd.auth.userName</code> “ und „ <code translate="no">etcd.auth.password</code> “ standardmäßig auf „ <code translate="no">etcdadmin</code> “ gesetzt sind (siehe <a href="/docs/de/configure_etcd.md">Konfigurationen im Zusammenhang mit etcd</a>). Wenn Sie Milvus mit einem externen etcd-Cluster ausführen, ohne dass die Authentifizierung aktiviert ist, oder wenn Sie die Anmeldedaten löschen, während „ <code translate="no">etcd.auth.enabled</code> “ weiterhin auf „ <code translate="no">true</code> “ gesetzt ist, schlägt der Start fehl oder es kommt zu einer Panikmeldung mit folgendem Fehler:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>So beheben Sie dieses Problem:</p>
<ul>
<li>Wenn Ihr externer etcd-Cluster keine Authentifizierung erzwingt, setzen Sie „ <code translate="no">etcd.auth.enabled: false</code> “ in „ <code translate="no">user.yaml</code> “ oder „ <code translate="no">milvus.yaml</code> “.</li>
<li>Wenn Ihr externer etcd-Cluster eine Authentifizierung erzwingt, konfigurieren Sie übereinstimmende Werte für „ <code translate="no">etcd.auth.userName</code> “ und „ <code translate="no">etcd.auth.password</code> “ (oder die Umgebungsvariablen „ <code translate="no">etcd_auth_userName</code> “ und „ <code translate="no">etcd_auth_password</code> “).</li>
<li>Das eingebettete etcd (<code translate="no">etcd.use.embed: true</code>) unterstützt keine Authentifizierung; Milvus deaktiviert <code translate="no">etcd.auth.enabled</code> automatisch und gibt dabei eine Warnmeldung im Protokoll aus, wenn das eingebettete etcd aktiv ist.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Probleme mit Woodpecker WAL und StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x verwendet <a href="/docs/de/woodpecker.md">Woodpecker</a> als standardmäßiges cloud-natives Write-Ahead-Log (WAL) und „ <code translate="no">streamingNode</code> “, um Append- und Tail-Lesevorgänge zu bedienen. Details zur Architektur und zu den Parametern finden Sie unter <a href="/docs/de/mqtype-overview.md">„Message Queue Overview“</a> und in <a href="/docs/de/configure_streamingnode.md">den Konfigurationen zu „streamingNode</a> “.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Lokaler Woodpecker-Speicher im Cluster-Modus abgelehnt<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Verteilte (Cluster-)Bereitstellungen können kein lokales Dateisystem über mehrere Knoten hinweg gemeinsam nutzen. Der Start einer Cluster-Bereitstellung mit „ <code translate="no">woodpecker.storage.type: local</code> “ führt beim Start zu einem Panic mit folgender Meldung:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>So beheben Sie diesen Fehler:</p>
<ul>
<li>Legen Sie für verteilte Bereitstellungen entweder „ <code translate="no">woodpecker.storage.type: minio</code> “ (Standard, basierend auf S3/MinIO-Objektspeicher) oder „ <code translate="no">woodpecker.storage.type: service</code> “ (dedizierte Woodpecker-Logstore-Pods) fest.</li>
<li>Bei eigenständigen Bereitstellungen mit „ <code translate="no">woodpecker.storage.type: local</code> “ lassen Sie „ <code translate="no">woodpecker.storage.rootPath: default</code> “ (das auf „ <code translate="no">&lt;localStorage.path&gt;/wp</code> “ verweist) unverändert oder legen Sie vor dem Start ein beliebiges benutzerdefiniertes Verzeichnis an.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Woodpecker-Schreib-Timeouts und Beschränkungen der Nachrichtengröße<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Wenn Schreibvorgänge während des WAL-Anhängens zeitlich ablaufen oder fehlschlagen:</p>
<ul>
<li>Überprüfen Sie die clientseitigen Group-Commit-Grenzwerte: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (Standard: <code translate="no">2000000</code> Bytes / 2 MB) begrenzt die Gesamtnutzlast eines zusammengefassten WAL-Anhängungs-Batches, und <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (Standard: <code translate="no">1000</code>) begrenzt die Anzahl der darin enthaltenen Anhängungen. Ein Batch wird als eine einzige Anfrage übertragen, sobald eine der beiden Obergrenzen erreicht ist.</li>
<li>Überprüfen Sie im Betriebsmodus den Status des Woodpecker-Logstore-Pods, die Erreichbarkeit von etcd (<code translate="no">woodpecker.meta.type: etcd</code>) sowie die Zeitüberschreitungs-Einstellungen für Clients (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, Standardwert <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, Standardwert <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, Standardwert <code translate="no">3</code>).</li>
<li>Überprüfen Sie den Komprimierungsdruck des Logstores, wenn der Speicherplatz wächst oder Komprimierungen fehlschlagen (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, Standard <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, Standard <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Verbindungsprobleme bei StreamingNodes und Zeit-Tick-Blockaden<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Fehler wie Code <code translate="no">11</code> (<code translate="no">time tick long delay</code>) oder <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) weisen darauf hin, dass ein „ <code translate="no">streamingNode</code> “ keine Einträge an das WAL anhängen oder die Zeitstempel des Kanals nicht vorwärts verschieben kann:</p>
<ol>
<li>Überprüfen Sie die Pod-Protokolle unter <code translate="no">streamingNode</code> und stellen Sie sicher, dass der Port <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) von den Proxy- und QueryNode-Pods aus erreichbar ist.</li>
<li>Stellen Sie sicher, dass die gRPC-Nachrichtenbegrenzungen (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> und <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, beide standardmäßig auf <code translate="no">268435456</code> Bytes / 256 MiB eingestellt) Ihrer Arbeitslast und den Proxy-Einstellungen entsprechen.</li>
<li>Überprüfen Sie den Status des WAL-Balancers in den Protokollen und überprüfen Sie die Parameter unter <code translate="no">streaming.walBalancer.*</code> (siehe <a href="/docs/de/configure_streaming.md">Konfigurationen zum Streaming</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Optimierung von Speicher, OOM und mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>„Out-of-memory“-Abbrüche (<code translate="no">OOMKilled</code> in Kubernetes), der Fehlercode <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) oder der Fehlercode <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) treten auf, wenn geladene Sammlungen den verfügbaren Arbeitsspeicher des QueryNode oder DataNode überschreiten.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Speicherzuordnung (mmap) aktivieren<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0 sind „ <code translate="no">queryNode.mmap.vectorField</code> “ und „ <code translate="no">queryNode.mmap.jsonShredding</code> “ standardmäßig auf „ <code translate="no">true</code> “ gesetzt, während „ <code translate="no">queryNode.mmap.vectorIndex</code> “, „ <code translate="no">queryNode.mmap.scalarField</code> “, „ <code translate="no">queryNode.mmap.scalarIndex</code> “ und „ <code translate="no">queryNode.mmap.growingMmapEnabled</code> “ standardmäßig auf „ <code translate="no">false</code> “ gesetzt sind (siehe <a href="/docs/de/configure_querynode.md">„queryNode-bezogene Konfigurationen“</a> und <a href="/docs/de/mmap.md">„mmap verwenden“</a>).</p>
<p>So reduzieren Sie den RAM-Verbrauch von QueryNode:</p>
<ul>
<li>Aktivieren Sie „mmap“ für weitere Datentypen unter „ <code translate="no">milvus.yaml</code> “ (oder pro Sammlung/Feld über die Sammlungseigenschaften):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (reduziert den RAM-Verbrauch für wachsende Segmente auf Kosten einer höheren Abfragelatenz bei nicht versiegelten Daten)</li>
</ul></li>
<li>Überwachen Sie die Kapazität der lokalen Festplatte auf QueryNodes, wenn mmap aktiviert ist: „ <code translate="no">queryNode.maxDiskUsagePercentage</code> “ ist standardmäßig auf „ <code translate="no">95</code> “ eingestellt und „ <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> “ standardmäßig auf „ <code translate="no">50</code> “.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Ablehnungen aufgrund von Quoten und Speicherschutz<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>In Milvus 3.0 sind <code translate="no">quotaAndLimits.enabled</code> und <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> standardmäßig auf <code translate="no">true</code> gesetzt (siehe <a href="/docs/de/configure_quotaandlimits.md">Konfigurationen im Zusammenhang mit quotaAndLimits</a>):</p>
<ul>
<li>Schreibvorgänge werden gedrosselt, wenn die Speicherauslastung des DataNode oder QueryNode <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) überschreitet, und mit dem Code <code translate="no">3</code> oder <code translate="no">9</code> abgelehnt, sobald <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>) überschritten wird.</li>
<li>Einzelne Insert- oder Upsert-Anfragen, die größer sind als <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (Standardwert <code translate="no">-1</code>, d. h. keine Größenbeschränkung; siehe <a href="/docs/de/configure_quotaandlimits.md">Konfigurationen im Zusammenhang mit „quotaAndLimits“</a>) oder <code translate="no">proxy.grpc.serverMaxRecvSize</code> (Standardwert <code translate="no">134217728</code> Bytes / 128 MiB; siehe <a href="/docs/de/configure_proxy.md">Konfigurationen im Zusammenhang mit dem Proxy</a>), werden abgelehnt. In Standard-Milvus-3.0-Bereitstellungen gilt „ <code translate="no">proxy.grpc.serverMaxRecvSize</code> “ als effektive Obergrenze pro Anfrage. Teilen Sie große Uploads in kleinere Stapel auf oder nutzen Sie den Massenimport.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Probleme mit der Authentifizierung und RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Einrichtungsdetails finden Sie unter <a href="/docs/de/authenticate.md">„Benutzerzugriff authentifizieren</a> “ und <a href="/docs/de/rbac.md">„RBAC aktivieren</a> “.</p>
<ul>
<li><strong>Client-Anfragen schlagen mit dem Code „ <code translate="no">1400</code> “ (<code translate="no">not authenticated</code>) oder „ <code translate="no">1800</code> “ (<code translate="no">user hasn't authenticated</code>) fehl:</strong> Wenn „ <code translate="no">common.security.authorizationEnabled</code> “ auf „ <code translate="no">true</code> “ gesetzt ist (Standard: „ <code translate="no">false</code> “; siehe <a href="/docs/de/configure_common.md">„common“-bezogene Konfigurationen</a>), geben Sie bei der Initialisierung von „ <code translate="no">MilvusClient</code> “ ein gültiges „ <code translate="no">token</code> “ (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) an. Das integrierte Root-Passwort lautet standardmäßig „ <code translate="no">common.security.defaultRootPassword</code> “ (<code translate="no">Milvus</code>), bis es geändert wird.</li>
<li><strong>Client-Anfragen schlagen mit dem Code „ <code translate="no">1401</code> “ (<code translate="no">privilege not permitted</code>) fehl:</strong> Stellen Sie sicher, dass dem Benutzer eine Rolle mit den erforderlichen Berechtigungen für Cluster, Datenbank oder Sammlung zugewiesen ist. Überprüfen Sie „ <code translate="no">common.security.enablePublicPrivilege</code> “ (Standard: <code translate="no">true</code>), wenn Sie sich auf öffentliche Rollenzuweisungen verlassen.</li>
<li><strong>Verwaltungsendpunkte am Port <code translate="no">9091</code> geben <code translate="no">401</code> oder <code translate="no">403</code> zurück:</strong> Wenn <code translate="no">common.security.adminAuthEnabled</code> auf <code translate="no">true</code> (Standard: <code translate="no">false</code>) gesetzt ist, erfordern <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> und die Webkonsole eine HTTP-Basic-Authentifizierung als <code translate="no">root</code>, und Anfragen ohne die Header „ <code translate="no">Origin</code> “ oder „Fetch Metadata“ müssen <code translate="no">X-Milvus-Admin-Request: true</code> enthalten.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Probleme zur Laufzeit<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Fehler, die während der Laufzeit auftreten, können zu einer Beeinträchtigung der Abfragen oder zu einer Unterbrechung des Dienstes führen. Bevor Sie Änderungen am Cluster vornehmen:</p>
<ol>
<li>Überprüfen Sie die Versionskompatibilität zwischen dem Milvus-Server und Ihrem SDK-Client.</li>
<li>Überprüfen Sie den Status des Clusters und der Komponenten mithilfe <a href="/docs/de/milvus-webui.md">der Milvus-WebUI</a> oder von <a href="/docs/de/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Überprüfen Sie die Protokolle des Koordinators und der Worker auf Fehler wie „Knoten offline“ (<code translate="no">902</code>), „Kanal nicht verfügbar“ (<code translate="no">503</code>) oder „Festplattenlimit“ (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">API-Probleme<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>API-Fehler treten bei RPC- oder RESTful-Aufrufen zwischen Ihrem Client und dem Milvus-Proxy auf und werden synchron oder asynchron zurückgegeben.</p>
<p>In „ <code translate="no">pymilvus</code> “ stellt „ <code translate="no">MilvusException</code> “ drei Felder direkt vom Server „ <code translate="no">Status</code> “ bereit:</p>
<ul>
<li><code translate="no">e.code</code>: numerischer Milvus-Fehlercode (siehe <a href="#common-error-codes">„Häufige Fehlercodes“</a>).</li>
<li><code translate="no">e.is_input_error</code>: „ <code translate="no">True</code> “, wenn der Server den Fehler als ungültige Eingabe des Aufrufers klassifiziert hat (korrigieren Sie die Anfrage, anstatt sie erneut zu versuchen).</li>
<li><code translate="no">e.retriable</code>: „ <code translate="no">True</code> “, wenn die Wiederholung derselben Anfrage mit Backoff möglicherweise erfolgreich ist.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Probleme mit etcd-Abstürzen<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. etcd-Pod in der Warteschlange<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>Der etcd-Cluster verwendet standardmäßig ein PVC. Stellen Sie sicher, dass in Ihrem Kubernetes-Cluster ein gültiges „ <code translate="no">StorageClass</code> “ vorkonfiguriert ist und dass Volumes gebunden werden können.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. etcd-Pod-Absturz<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Wenn ein etcd-Pod mit dem Fehler „ <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> “ abstürzt, melden Sie sich im Pod an und löschen Sie die Datei „ <code translate="no">/bitnami/etcd/data/member_id</code> “.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Mehrere Pods stürzen immer wieder ab, während „ <code translate="no">etcd-0</code> “ noch läuft<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Führen Sie die folgenden Befehle aus, wenn mehrere etcd-Pods immer wieder abstürzen, während „ <code translate="no">etcd-0</code> “ weiterhin einwandfrei läuft:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Alle Pods stürzen ab<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Wenn alle etcd-Pods abstürzen, kopieren Sie die Datei „ <code translate="no">/bitnami/etcd/data/member/snap/db</code> “ und verwenden Sie <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> , um die Datenbank zu überprüfen und zu sichern.</p>
<p>Alle Milvus-Metadaten werden im „ <code translate="no">key</code> “-Bucket gespeichert. Sichern Sie die Daten in diesem Bucket (Schlüssel unter dem Präfix „ <code translate="no">by-dev/meta/session</code> “ müssen nicht gesichert werden) und setzen Sie das StatefulSet zurück:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO und Konnektivität zum Objektspeicher<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Fehler beim Objektspeicher werden in der Regel als Codes „ <code translate="no">1001</code> “ (<code translate="no">IO failed</code>), „ <code translate="no">1005</code> “ (<code translate="no">permission denied</code>), „ <code translate="no">1006</code> “ (<code translate="no">bucket not found</code>) oder „ <code translate="no">1007</code> “ (<code translate="no">invalid credentials</code>) angezeigt. Überprüfen Sie die folgenden Einstellungen unter „ <code translate="no">milvus.yaml</code> “ (siehe <a href="/docs/de/configure_minio.md">MinIO-bezogene Konfigurationen</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> sowie unter <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> ist standardmäßig auf <code translate="no">localhost:9000</code> gesetzt (wird durch die Umgebungsvariable <code translate="no">MINIO_ADDRESS</code> überschrieben). Überprüfen Sie die DNS-Auflösung und die Erreichbarkeit des Ports von jedem DataNode-, QueryNode- und StreamingNode-Pod aus.</li>
<li><strong>Anmeldedaten und IAM:</strong> Überprüfen Sie <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (oder <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>) oder legen Sie <code translate="no">minio.useIAM: true</code> mit dem entsprechenden <code translate="no">minio.cloudProvider</code> (<code translate="no">aws</code>, <code translate="no">gcp</code> oder <code translate="no">aliyun</code>) fest.</li>
<li><strong>TLS und Bucket:</strong> Stellen Sie sicher, dass <code translate="no">minio.useSSL</code> (Standard: <code translate="no">false</code>) und <code translate="no">minio.ssl.tlsCACert</code> mit Ihrem Object-Store-Endpunkt übereinstimmen, und überprüfen Sie, ob <code translate="no">minio.bucketName</code> (Standard: <code translate="no">a-bucket</code>) existiert und mit den konfigurierten Anmeldedaten beschreibbar ist.</li>
<li><strong>Zeitüberschreitungen:</strong> Wenn das Hochladen großer Segmente oder „ <code translate="no">ListObjects</code> “-Aufrufe bei hoher Latenz eine Zeitüberschreitung verursachen, überprüfen Sie <code translate="no">minio.requestTimeoutMs</code> (Standardwert: <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Häufige Fehlercodes<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>Die folgende Tabelle listet häufig auftretende Milvus 3.0-Serverfehlercodes auf, die anhand von <code translate="no">pkg/util/merr/errors.go</code> überprüft wurden. Verwenden Sie <code translate="no">retriable</code> und <code translate="no">is_input_error</code>, um zu entscheiden, ob Sie den Vorgang mit Backoff wiederholen oder die Anfrage/Konfiguration korrigieren sollten:</p>
<table>
<thead>
<tr><th style="text-align:right">Code</th><th>Fehlername</th><th style="text-align:center">Wiederholbar</th><th>Ursache und empfohlene Maßnahme</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">Nein</td><td>Vorgang erfolgreich abgeschlossen.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Ja</td><td>Der Dienst wird noch initialisiert; warten Sie auf die Bereitschaftsprüfung und versuchen Sie es erneut.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Ja</td><td>Die Zielkomponente ist vorübergehend nicht erreichbar; überprüfen Sie den Zustand des Pods und versuchen Sie es erneut.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">Nein</td><td>Speicherlimit auf dem DataNode oder QueryNode überschritten; aktivieren Sie mmap, geben Sie nicht verwendete Sammlungen frei oder skalieren Sie den Speicher.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Ja</td><td>Die Warteschlange für gleichzeitige Anfragen ist voll; wenden Sie einen Client-Backoff an oder skalieren Sie die Proxy-/QueryNode-Replikate.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">Nein</td><td>Festplattenkontingent oder lokales Festplattenlimit überschritten; überprüfen Sie „ <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> “ und den Speicherplatz auf dem lokalen Volume.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Ja</td><td>Anfrage durch Quota/Ratenbegrenzer gedrosselt; Backoff durchführen und Einstellungen unter „ <code translate="no">quotaAndLimits.*</code> “ überprüfen.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">Nein</td><td>Harte Quote oder „Force-Deny“-Grenze erreicht (z. B. Speicher-Hochwassermarkierung oder Festplattenquote); überprüfen Sie „ <code translate="no">quotaAndLimits.*</code> “.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">Nein</td><td>WAL-Zeit-Tick-Verzögerung überschritten <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (Standardwert: <code translate="no">1200</code> s); überprüfen Sie den Betriebszustand von Woodpecker/MQ und StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Ja</td><td>Unzureichende Cluster-Ressourcen für den angeforderten Vorgang; skalieren Sie die Worker-Knoten oder versuchen Sie es erneut, sobald die Auslastung sinkt.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">Nein</td><td>Die Sammlung existiert in der ausgewählten Datenbank nicht; überprüfen Sie die Namen der Sammlung und der Datenbank.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">Nein</td><td>Die Sammlung wurde nicht in den Arbeitsspeicher geladen; rufen Sie vor der Suche oder Abfrage „ <code translate="no">load_collection()</code> “ auf.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">Nein</td><td>Das Limit für die Anzahl der Sammlungen wurde überschritten; löschen Sie nicht verwendete Sammlungen oder passen Sie die Limits an.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Ja</td><td>Das Laden der Sammlung ist noch im Gange oder teilweise beeinträchtigt; warten Sie, bis der Ladevorgang abgeschlossen ist, und versuchen Sie es erneut.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">Nein</td><td>Ungültige Schemadefinition (beispielsweise Überschreitung von <code translate="no">proxy.maxFieldNum</code> default <code translate="no">256</code> oder <code translate="no">proxy.maxVectorFieldNum</code> default <code translate="no">10</code>).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">Nein</td><td>Die Eingabedaten stimmen nicht mit dem Erfassungsschema überein; passen Sie Feldnamen, Typen und Dimensionen an.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">Nein</td><td>Die Partition existiert nicht in der Sammlung; überprüfen Sie den Partitionsnamen.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">Nein</td><td>Die angegebene Ressourcengruppe existiert nicht; erstellen Sie sie oder überprüfen Sie den Namen.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">Nein</td><td>Der Kanal ist auf dem StreamingNode/QueryNode nicht verfügbar; überprüfen Sie den Zustand des StreamingNode und des WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Ja</td><td>Der Kanal <code translate="no">tSafe</code> wird nicht mehr fortgesetzt; überprüfen Sie den StreamingNode und den Verarbeitungsverzug des WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">Nein</td><td>Der QueryNode konnte ein Segment nicht laden; überprüfen Sie die Protokolle des QueryNode auf Fehler im Objektspeicher oder auf beschädigte Indizes.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">Nein</td><td>Dem „QueryNode“ fehlten Speicher-, Festplatten- oder GPU-Ressourcen zum Laden eines Segments; aktivieren Sie „mmap“ oder erweitern Sie die Kapazität.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">Nein</td><td>Der angeforderte Index existiert nicht; erstellen Sie den Index, bevor Sie ihn laden oder beschreiben.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">Nein</td><td>Die Zieldatenbank existiert nicht; überprüfen Sie <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">Nein</td><td>Der Worker-Knoten ist offline gegangen; überprüfen Sie Pod-Neustarts, OOM-Ereignisse und den Status der etcd-Sitzung.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">Nein</td><td>E/A-Fehler beim Objektspeicher; überprüfen Sie die MinIO/S3-Konnektivität und die Konfiguration von „ <code translate="no">minio.*</code> “.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">Nein</td><td>Zugriff auf den Objektspeicher verweigert; überprüfen Sie die Bucket-Richtlinie, die IAM-Rolle oder die Anmeldedaten.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">Nein</td><td>Der konfigurierte „ <code translate="no">minio.bucketName</code> “ existiert nicht; erstellen Sie den Bucket oder beheben Sie den Fehler unter <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">Nein</td><td>Der Objektspeicher hat die Anmeldedaten abgelehnt; überprüfen Sie <code translate="no">minio.accessKeyID</code> und <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">Nein</td><td>Eine einzelne Nutzlast überschreitet die Speicher- oder Anforderungsgrenzen; verringern Sie die Stapelgröße.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">Nein</td><td>Ein oder mehrere Anforderungsparameter sind ungültig; überprüfen Sie die Fehlermeldung auf das betroffene Feld.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">Nein</td><td>Ein erforderlicher Anforderungsparameter fehlt.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">Nein</td><td>Die Anfrage oder der Batch überschreitet eine Größenbeschränkung (z. B. <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, Standardwert <code translate="no">-1</code> für keine Beschränkung oder <code translate="no">proxy.grpc.serverMaxRecvSize</code>, Standardwert 128 MiB); teilen Sie die Anfrage in kleinere Batches auf.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">Nein</td><td>Der Client ist nicht authentifiziert; geben Sie gültige Anmeldedaten für <code translate="no">token</code> an.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">Nein</td><td>Dem authentifizierten Benutzer fehlen die erforderlichen RBAC-Berechtigungen für diesen Vorgang.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">Nein</td><td>Das referenzierte Feld existiert nicht im Schema der Sammlung.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">Nein</td><td>Bei der RESTful-API-Anfrage fehlen gültige Authentifizierungsdaten.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">Nein</td><td>Der Massenimport ist aufgrund fehlerhafter Eingabedateien oder einer Schema-Nichtübereinstimmung fehlgeschlagen; überprüfen Sie die Details des Importauftrags.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">Nein</td><td>Fehler bei der serverseitigen Koordination des Massenimports oder beim Speichern; überprüfen Sie die DataCoord-/DataNode-Protokolle und den Zustand des Objektspeichers.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">Nein</td><td>Der integrierte oder externe Funktionsausführer (BM25, Einbettung, Rerank, Analyzer oder PyUDF) ist fehlgeschlagen; überprüfen Sie die Anmeldedaten des Funktionsanbieters und die Protokolle.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">Nein</td><td>Der Anforderungskontext wurde vom Client oder einem vorgelagerten Proxy abgebrochen.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">Nein</td><td>Die Anfrage hat die Zeitüberschreitung überschritten (<code translate="no">context.DeadlineExceeded</code>); erhöhen Sie das Client-Timeout oder überprüfen Sie die Server-Latenz, bevor Sie einen erneuten Versuch unternehmen.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Weitere Hilfe erhalten<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Wenn Sie weiterhin Hilfe bei der Behebung eines Problems benötigen:</p>
<ul>
<li>Treten Sie dem <a href="https://discord.com/invite/8uyFbECzPX">Milvus-Discord-Kanal</a> bei, um die Community und das Milvus-Team zu befragen.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Eröffne ein Ticket</a> auf GitHub und gib dabei deine Milvus-Version, den Bereitstellungsmodus, den Fehlercode und relevante Protokolle an.</li>
</ul>
