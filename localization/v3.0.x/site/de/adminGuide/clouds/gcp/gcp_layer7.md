---
id: gcp_layer7.md
title: Einrichten eines Layer-7-Load-Balancers für Milvus auf GCP
related_key: cluster
summary: >-
  Erfahren Sie, wie Sie einen Milvus-Cluster hinter einem Layer-7-Load-Balancer
  auf GCP bereitstellen.
---
<h1 id="Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="common-anchor-header">Einrichten eines Layer-7-Load-Balancers für Milvus auf GCP<button data-href="#Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="anchor-icon" translate="no">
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
    </button></h1><p>Im Vergleich zu einem Layer-4-Load-Balancer bietet ein Layer-7-Load-Balancer intelligente Lastverteilungs- und Caching-Funktionen und ist eine hervorragende Wahl für Cloud-native Dienste.</p>
<p>Diese Anleitung führt Sie durch die Einrichtung eines Layer-7-Load-Balancers für einen Milvus-Cluster, der bereits hinter einem Layer-4-Load-Balancer läuft.</p>
<h3 id="Before-your-start" class="common-anchor-header">Bevor Sie beginnen<button data-href="#Before-your-start" class="anchor-icon" translate="no">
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
<li><p>In Ihrem GCP-Konto ist bereits ein Projekt vorhanden.</p>
<p>Informationen zum Erstellen eines Projekts finden Sie unter <a href="https://cloud.google.com/resource-manager/docs/creating-managing-projects">„Projekte erstellen und verwalten</a>“. Der in dieser Anleitung verwendete Projektname lautet <strong>„milvus-testing-nonprod</strong>“.</p></li>
<li><p>Sie haben <a href="https://cloud.google.com/sdk/docs/quickstart#installing_the_latest_version">die gcloud-CLI</a>, <a href="https://kubernetes.io/docs/tasks/tools/">kubectl</a> und <a href="https://helm.sh/docs/intro/install/">Helm</a> lokal installiert oder sich stattdessen für die browserbasierte <a href="https://cloud.google.com/shell">Cloud Shell</a> entschieden.</p></li>
<li><p>Sie haben <a href="https://cloud.google.com/sdk/docs/install-sdk#initializing_the">die gcloud-CLI</a> mit den Anmeldedaten Ihres GCP-Kontos <a href="https://cloud.google.com/sdk/docs/install-sdk#initializing_the">initialisiert</a>.</p></li>
<li><p>Sie haben <a href="/docs/de/gcp.md">einen Milvus-Cluster hinter einem Layer-4-Load-Balancer auf GCP bereitgestellt</a>.</p></li>
</ul>
<h3 id="Tweak-Milvus-configurations" class="common-anchor-header">Milvus-Konfigurationen anpassen<button data-href="#Tweak-Milvus-configurations" class="anchor-icon" translate="no">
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
    </button></h3><p>In dieser Anleitung wird davon ausgegangen, dass Sie bereits <a href="/docs/de/gcp.md">einen Milvus-Cluster hinter einem Layer-4-Load-Balancer auf GCP bereitgestellt</a> haben.</p>
<p>Bevor Sie einen Layer-7-Load-Balancer für diesen Milvus-Cluster einrichten, führen Sie den folgenden Befehl aus, um den Layer-4-Load-Balancer zu entfernen.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus --<span class="hljs-built_in">set</span> service.type=ClusterIP
<button class="copy-code-btn"></button></code></pre>
<p>Als Backend-Dienst des Layer-7-Load-Balancers muss Milvus <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/ingress-http2">bestimmte Verschlüsselungsanforderungen</a> erfüllen, damit es die HTTP/2-Anfragen des Load-Balancers verarbeiten kann. Daher müssen Sie TLS auf Ihrem Milvus-Cluster wie folgt aktivieren.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus -f tls.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Inhalt der Datei „tls.yaml“:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        tlsMode: 1
</span><button class="copy-code-btn"></button></code></pre>
<h3 id="Set-up-a-health-check-endpoint" class="common-anchor-header">Richten Sie einen Endpunkt für den Zustandscheck ein<button data-href="#Set-up-a-health-check-endpoint" class="anchor-icon" translate="no">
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
    </button></h3><p>Um die Verfügbarkeit des Dienstes sicherzustellen, erfordert der Layer-7-Load-Balancing auf GCP die Überprüfung des Zustands des Backend-Dienstes. Daher müssen wir eine `BackendConfig` einrichten, um den Endpunkt für den Zustandscheck zu verpacken, und die `BackendConfig` über Annotationen mit dem Milvus-Dienst verknüpfen.</p>
<p>Der folgende Ausschnitt enthält die BackendConfig-Einstellungen. Speichern Sie diese Datei zur späteren Verwendung unter dem Namen „ <code translate="no">backendconfig.yaml</code> “.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">cloud.google.com/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">BackendConfig</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-backendconfig</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">healthCheck:</span>
    <span class="hljs-attr">port:</span> <span class="hljs-number">9091</span>
    <span class="hljs-attr">requestPath:</span> <span class="hljs-string">/healthz</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">HTTP</span>
<button class="copy-code-btn"></button></code></pre>
<p>Führen Sie anschließend den folgenden Befehl aus, um den Endpunkt für den Zustandscheck zu erstellen.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f backendconfig.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Aktualisieren Sie abschließend die Annotationen des Milvus-Dienstes, um den Layer-7-Load-Balancer, den wir später erstellen werden, anzuweisen, Zustandsprüfungen über den soeben erstellten Endpunkt durchzuführen.</p>
<pre><code translate="no" class="language-bash">kubectl annotate service my-release-milvus \
    cloud.google.com/app-protocols=<span class="hljs-string">&#x27;{&quot;milvus&quot;:&quot;HTTP2&quot;}&#x27;</span> \
    cloud.google.com/backend-config=<span class="hljs-string">&#x27;{&quot;default&quot;: &quot;my-release-backendconfig&quot;}&#x27;</span> \
    cloud.google.com/neg=<span class="hljs-string">&#x27;{&quot;ingress&quot;: true}&#x27;</span> --overwrite
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li><p>Was die erste Annotation betrifft:</p>
<p>ist Milvus nativ auf gRPC ausgelegt, das auf HTTP/2 aufbaut. Daher können wir HTTP/2 als Kommunikationsprotokoll zwischen dem Layer-7-Load-Balancer und Milvus verwenden.</p></li>
<li><p>Was die zweite Annotation betrifft:</p>
<p>bietet Milvus den Health-Check-Endpunkt nur über gRPC und HTTP/1 an. Wir müssen eine `BackendConfig` einrichten, um den Health-Check-Endpunkt zu verpacken und ihn dem Milvus-Dienst zuzuordnen, damit der Layer-7-Load-Balancer diesen Endpunkt auf den Betriebszustand von Milvus überprüft.</p></li>
<li><p>Was die dritte Anmerkung betrifft,</p>
<p>wird die Erstellung einer Netzwerk-Endpunktgruppe (NEG) nach der Erstellung eines Ingresses gefordert. Wenn NEGs mit GKE Ingress verwendet werden, übernimmt der Ingress-Controller die Erstellung aller Aspekte des Load Balancers. Dazu gehören die Erstellung der virtuellen IP-Adresse, Weiterleitungsregeln, Zustandsprüfungen, Firewall-Regeln und mehr. Weitere Informationen finden Sie in <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/container-native-load-balancing">der Google Cloud-Dokumentation</a>.</p></li>
</ul>
</div>
<h3 id="Prepare-TLS-certificates" class="common-anchor-header">TLS-Zertifikate vorbereiten<button data-href="#Prepare-TLS-certificates" class="anchor-icon" translate="no">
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
    </button></h3><p>Für die Funktion von TLS sind Zertifikate erforderlich. <strong>Es gibt zwei Möglichkeiten, Zertifikate zu erstellen: selbstverwaltet und von Google verwaltet.</strong></p>
<p>In dieser Anleitung wird <strong>„my-release.milvus.io“</strong> als Domainname für den Zugriff auf unseren Milvus-Dienst verwendet.</p>
<h4 id="Create-self-managed-certificates" class="common-anchor-header">Selbstverwaltete Zertifikate erstellen</h4><p>Führen Sie die folgenden Befehle aus, um ein Zertifikat zu erstellen.</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Generates a tls.key.</span>
openssl genrsa -out tls.key 2048

<span class="hljs-comment"># Creates a certificate and signs it with the preceding key.</span>
openssl req -new -key tls.key -out tls.csr \
    -subj <span class="hljs-string">&quot;/CN=my-release.milvus.io&quot;</span>

openssl x509 -req -days 99999 -<span class="hljs-keyword">in</span> tls.csr -signkey tls.key \
    -out tls.crt
<button class="copy-code-btn"></button></code></pre>
<p>Erstellen Sie anschließend in Ihrem GKE-Cluster ein Secret mit diesen Dateien für die spätere Verwendung.</p>
<pre><code translate="no" class="language-bash">kubectl create secret tls my-release-milvus-tls --cert=./tls.crt --key=./tls.key
<button class="copy-code-btn"></button></code></pre>
<h4 id="Create-Google-managed-certificates" class="common-anchor-header">Von Google verwaltete Zertifikate erstellen</h4><p>Der folgende Codeausschnitt ist eine „ManagedCertificate“-Einstellung. Speichern Sie ihn zur späteren Verwendung unter „ <code translate="no">managed-crt.yaml</code> “.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.gke.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">ManagedCertificate</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus-tls</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">domains:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
<button class="copy-code-btn"></button></code></pre>
<p>Erstellen Sie ein verwaltetes Zertifikat, indem Sie die Einstellung wie folgt auf Ihren GKE-Cluster anwenden:</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ./managed-crt.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Dies kann eine Weile dauern. Sie können den Fortschritt überprüfen, indem Sie folgenden Befehl ausführen:</p>
<pre><code translate="no" class="language-bash">kubectl get -f ./managed-crt.yaml -o yaml -w
<button class="copy-code-btn"></button></code></pre>
<p>Die Ausgabe sollte in etwa wie folgt aussehen:</p>
<pre><code translate="no" class="language-shell">status:
  certificateName: mcrt-34446a53-d639-4764-8438-346d7871a76e
  certificateStatus: Provisioning
  domainStatus:
  - domain: my-release.milvus.io
    status: Provisioning
<button class="copy-code-btn"></button></code></pre>
<p>Sobald <strong>„certificateStatus“</strong> den Wert <strong>„Active“</strong> annimmt, können Sie den Load Balancer einrichten.</p>
<h3 id="Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="common-anchor-header">Erstellen Sie einen Ingress, um einen Layer-7-Load-Balancer zu generieren<button data-href="#Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="anchor-icon" translate="no">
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
    </button></h3><p>Erstellen Sie eine YAML-Datei mit einem der folgenden Codeausschnitte.</p>
<ul>
<li><p>Verwendung selbstverwalteter Zertifikate</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">tls:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">hosts:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">secretName:</span> <span class="hljs-string">my-release-milvus-tls</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Verwendung von von Google verwalteten Zertifikaten</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
  <span class="hljs-attr">annotations:</span>
    <span class="hljs-attr">networking.gke.io/managed-certificates:</span> <span class="hljs-string">&quot;my-release-milvus-tls&quot;</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
</ul>
<p>Anschließend können Sie den Ingress erstellen, indem Sie die Datei auf Ihren GKE-Cluster anwenden.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ingress.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Warten Sie nun, bis Google den Layer-7-Load-Balancer eingerichtet hat. Sie können den Fortschritt überprüfen, indem Sie folgenden Befehl ausführen</p>
<pre><code translate="no" class="language-bash">kubectl  -f ./config/samples/ingress.yaml get -w
<button class="copy-code-btn"></button></code></pre>
<p>Die Ausgabe sollte in etwa wie folgt aussehen:</p>
<pre><code translate="no" class="language-shell">NAME                CLASS    HOSTS                  ADDRESS   PORTS   AGE
my-release-milvus   &lt;none&gt;   my-release.milvus.io             80      4s
my-release-milvus   &lt;none&gt;   my-release.milvus.io   34.111.144.65   80, 443   41m
<button class="copy-code-btn"></button></code></pre>
<p>Sobald im Feld <strong>„ADDRESS“</strong> eine IP-Adresse angezeigt wird, ist der Layer-7-Load-Balancer einsatzbereit. In der obigen Ausgabe werden sowohl Port 80 als auch Port 443 angezeigt. Denken Sie daran, dass Sie zu Ihrem eigenen Vorteil immer Port 443 verwenden sollten.</p>
<h2 id="Verify-the-connection-through-the-Layer-7-load-balancer" class="common-anchor-header">Überprüfen Sie die Verbindung über den Layer-7-Load-Balancer<button data-href="#Verify-the-connection-through-the-Layer-7-load-balancer" class="anchor-icon" translate="no">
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
    </button></h2><p>In dieser Anleitung wird PyMilvus verwendet, um die Verbindung zum Milvus-Dienst hinter dem soeben erstellten Layer-7-Load-Balancer zu überprüfen. Ausführliche Schritte <a href="https://milvus.io/docs/v2.3.x/example_code.md">finden Sie hier</a>.</p>
<p>Beachten Sie, dass die Verbindungsparameter davon abhängen, wie Sie die Zertifikate unter <a href="#prepare-tls-certificates">„TLS-Zertifikate vorbereiten“</a> verwalten.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># For self-managed certificates, include the certificate path when initializing the client.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_pem_path=<span class="hljs-string">&quot;tls.crt&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)

<span class="hljs-comment"># For Google-managed certificates, omit server_pem_path.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li>Die IP-Adresse und die Portnummer in <strong>„uri“</strong> sollten mit den Angaben am Ende des Abschnitts <a href="#create-an-ingress-to-generate-a-layer-7-load-balancer">„Erstellen eines Ingress zur Generierung eines Layer-7-Load-Balancers“</a> übereinstimmen.</li>
<li>Wenn Sie einen DNS-Eintrag eingerichtet haben, um Ihren Domainnamen der Host-IP-Adresse zuzuordnen, ersetzen Sie die IP-Adresse in <strong>`uri`</strong> durch den Domainnamen und lassen Sie <strong>`server_name`</strong> weg.</li>
</ul>
</div>
