---
id: manage-file-resources.md
title: Dateiressourcen verwalten
summary: >-
  Registrieren und verwalten Sie externe Wörterbuchdateien, die von den
  Milvus-Textanalysatoren zur Laufzeit geladen werden können.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Dateiressourcen verwalten<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p>Eine <strong>Dateiressource</strong> ist ein auf dem Server registrierter Verweis auf eine externe Wörterbuchdatei, die von Textanalysatoren zur Laufzeit verwendet wird. In Milvus 3.0 können vier Analyzer-Komponenten ihre Wörterbücher aus einer Dateiressource statt aus einem Inline-Array laden:</p>
<table>
   <tr>
     <th><p><strong>Analysator-Komponente</strong></p></th>
     <th><p><strong>Parameter, der eine Dateiressource akzeptiert</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/de/jieba-tokenizer.md">Jieba-Tokenizer</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/de/stop-filter.md">Stoppwortfilter</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/de/decompounder-filter.md">Dekomponierungsfilter</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/de/synonym-filter.md">Synonymfilter</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Dateiressourcen lösen zwei praktische Probleme mit Inline-Wörterbuch-Arrays:</p>
<ul>
<li><p>Echte Wörterbücher sind umfangreich. Ein chinesischer Jieba-Wortschatz kann Zehntausende von Zeilen umfassen; Synonymtabellen bestehen typischerweise aus Tausenden von Regeln. Es ist unpraktisch, diese direkt in die Konfiguration des Analysators einzubinden.</p></li>
<li><p>Dasselbe Wörterbuch wird in der Regel von mehreren Sammlungen gemeinsam genutzt. Durch die einmalige Registrierung und die anschließende Referenzierung anhand des Namens bleiben die Schemata klein, und die Aktualisierung des Wörterbuchs erfolgt in einem einzigen Schritt.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Dateiressourcentypen<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus unterstützt zwei Dateiressourcentypen mit unterschiedlichen Verwaltungsaufgaben:</p>
<table>
   <tr>
     <th><p><strong>Typ</strong></p></th>
     <th><p><strong>Speicherort der Datei</strong></p></th>
     <th><p><strong>Wer verwaltet die Datei</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Remote</strong></p></td>
     <td><p>Im Objektspeicher (MinIO / S3 / GCS / Azure), für dessen Nutzung Ihr Milvus-Cluster bereits konfiguriert ist</p></td>
     <td><p>Milvus über die Client-APIs <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Empfohlen für die meisten Bereitstellungen.</p></td>
   </tr>
   <tr>
     <td><p><strong>Lokal</strong></p></td>
     <td><p>Unter demselben absoluten Pfad im lokalen Dateisystem jeder Milvus-Komponente (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>Sie – binden Sie die Datei selbst ein, zum Beispiel über ein Kubernetes-Volume</p></td>
     <td><p>Open-Source-/Selbsthosting-Szenarien, in denen Sie Wörterbuchdateien lieber außerhalb von Milvus verwalten möchten.</p></td>
   </tr>
</table>
<p>Im weiteren Verlauf dieser Seite werden beide Typen erläutert, beginnend mit dem häufiger verwendeten Remote-Typ.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Zulässige Verzeichnisse und Größenbeschränkungen<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 führt Zulassungsgrenzen ein, die für <strong>neu erstellte</strong> Ressourcen und Analysator-Wörterbücher gelten:</p>
<table>
   <tr>
     <th><p><strong>Was Sie ablegen</strong></p></th>
     <th><p><strong>Wo es standardmäßig gespeichert werden muss</strong></p></th>
     <th><p><strong>Konfiguriert durch</strong></p></th>
   </tr>
   <tr>
     <td><p>Remote-Dateiressourcen (registrierte Objekte)</p></td>
     <td><p>Objektschlüssel, die mit „ <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> “ beginnen – z. B. <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (vollständiges Objekt-Schlüssel-Präfix; bei leerem Präfix wird der Speicher-Stammordner plus <code translate="no">file_resource</code> verwendet; Neustart erforderlich)</p></td>
   </tr>
   <tr>
     <td><p>Dateiressourcen bei Bereitstellungen auf lokalen Festplatten</p></td>
     <td><p>Absolute Pfade unter <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (Standard: <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (absolutes Verzeichnis; lokale Anforderungspfade können relativ dazu sein)</p></td>
   </tr>
   <tr>
     <td><p>Lokale Analysator-Wörterbücher (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Pfade unter <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (Standard: <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (absolutes Verzeichnis; relative Wörterbuchpfade werden daran angehängt; Neustart erforderlich)</p></td>
   </tr>
</table>
<p>Größenbeschränkungen, beide standardmäßig auf <strong>64 MiB</strong> festgelegt:</p>
<ul>
<li>Registrierte Dateiressourcen: <code translate="no">common.fileResource.maxFileSize</code> (Standard: <code translate="no">64m</code>). Milvus liest das Objekt während „ <code translate="no">add_file_resource</code> “ ein und lehnt größere Dateien ab.</li>
<li>Analysator-Wörterbücher: <code translate="no">function.analyzer.max_dict_size</code> (Standard: <code translate="no">67108864</code> Bytes), werden angewendet, wenn ein neuer oder geänderter Analysator sein Wörterbuch lädt.</li>
</ul>
<p>Kompatibilitätsregeln: <strong>Vorhandene Registrierungen und Schemata werden nicht erneut überprüft.</strong> Vor dem Stichtag registrierte Ressourcen funktionieren weiterhin, und zum Zeitpunkt der Schemaerstellung aufgelöste Wörterbuchpfade bleiben erhalten, sodass früher erstellte Schemata nicht neu zugeordnet werden, wenn Sie später die Basisverzeichnisse ändern. Änderungen an <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> und <code translate="no">function.analyzer.max_dict_size</code> erfordern einen Neustart.</p>
<h2 id="Prerequisites" class="common-anchor-header">Voraussetzungen<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Für <strong>Remote-Dateiressourcen</strong> muss Ihre Milvus-Bereitstellung mit einem Objektspeicher konfiguriert sein. Bei den meisten Bereitstellungen ist dies bereits der Fall – überprüfen Sie den Abschnitt „ <code translate="no">minio:</code> “ in Ihrer „ <code translate="no">milvus.yaml</code> “ (oder die entsprechenden Werte im Helm-Chart). Notieren Sie sich die Werte unter „ <code translate="no">bucketName</code> “ und „ <code translate="no">rootPath</code> “; Sie benötigen diese bei der Registrierung von Dateiressourcen. Bei neuen Registrierungen muss das Objekt unter dem zulässigen Objekt-Schlüssel-Präfix abgelegt werden – standardmäßig ist dies das Speicher-Stammverzeichnis plus <code translate="no">file_resource/</code> (siehe <a href="#allowed-directories-and-size-limits">„Zulässige Verzeichnisse und Größenbeschränkungen“</a>).</p></li>
<li><p>Bei <strong>lokalen</strong> Dateiressourcen müssen Sie in der Lage sein, Dateien auf jedem Milvus-Pod bzw. -Container unter demselben absoluten Pfad abzulegen. Wie Sie dies bewerkstelligen, hängt von Ihrer Bereitstellung ab (Bind-Mount, ConfigMap-gestütztes Volume, Init-Container usw.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Eine Remote-Dateiressource registrieren<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Die Registrierung einer Remote-Dateiressource erfolgt in drei Schritten: <strong>Laden Sie</strong> die Datei in den Objektspeicher <strong>hoch</strong>, <strong>registrieren Sie</strong> sie bei Milvus unter einem gewählten Namen und <strong>verweisen Sie</strong> dann von jedem Analysator aus darauf, der sie benötigt.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Schritt 1. Laden Sie die Wörterbuchdatei in den Objektspeicher hoch<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Verwenden Sie Ihre eigenen Tools (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> oder einen beliebigen S3-kompatiblen Client), um die Datei in den Bucket zu verschieben, für dessen Verwendung Milvus konfiguriert ist.</p>
<p>Wenn beispielsweise „ <code translate="no">milvus.yaml</code> “ folgenden Inhalt enthält:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Wenn Sie eine Datei namens „ <code translate="no">chinese_terms.txt</code> “ in das Standard-Unterverzeichnis „ <code translate="no">file_resource</code> “ hochladen, wird das Objekt unter <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code> abgelegt.</p>
<p>Das Argument „ <code translate="no">path</code> “, das Sie in Schritt 2 an „ <code translate="no">add_file_resource</code> “ übergeben <strong>,</strong> ist der <strong>vollständige Objektschlüssel, einschließlich des Präfixes „rootPath“ und des Verzeichnisses „ <code translate="no">file_resource</code> “</strong> – im obigen Beispiel also „ <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code> “. Verschachtelte Unterverzeichnisse unter dem Präfix sind zulässig, zum Beispiel „ <code translate="no">file/file_resource/dicts/chinese_terms.txt</code> “. Zwei zu erwartende Fehlerfälle:</p>
<ul>
<li>Ein Schlüssel außerhalb des zulässigen Präfixes (zum Beispiel nur <code translate="no">&quot;file/chinese_terms.txt&quot;</code> oder <code translate="no">&quot;chinese_terms.txt&quot;</code>) wird mit der Fehlermeldung „ <code translate="no">file resource path is outside the configured directory</code> “ abgelehnt.</li>
<li>Ein Schlüssel unter dem Präfix, dessen Objekt nicht existiert, wird mit der Fehlermeldung „ <code translate="no">file resource path not exist</code> “ abgelehnt – laden Sie die Datei zunächst hoch und versuchen Sie es dann erneut.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Schritt 2. Registrieren Sie die Datei mit <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
<p><code translate="no">add_file_resource</code> wird synchron validiert: Der Aufruf kehrt erst zurück, nachdem Milvus bestätigt hat, dass das Objekt unter <code translate="no">path</code> im konfigurierten Objektspeicher vorhanden ist <strong>und</strong> seine Größe das Limit nicht überschreitet (Milvus liest das Objekt zum Zeitpunkt der Registrierung; die Standardobergrenze beträgt 64 MiB über <code translate="no">common.fileResource.maxFileSize</code>). Fehlt das Objekt, löst der Aufruf „ <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> “ aus; ist es zu groß, schlägt der Aufruf mit dem Fehler „ <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> “ fehl – verkleinern Sie die Datei oder erhöhen Sie das Limit, bevor Sie es erneut versuchen.</p>
<p>Der Aufruf ist bei einer unveränderten Registrierung idempotent: Ein zweimaliger Aufruf von ` <code translate="no">add_file_resource</code> ` mit denselben Werten für ` <code translate="no">name</code> ` und ` <code translate="no">path</code> ` erzeugt keine Duplikate, und eine unveränderte Registrierung wird nicht erneut überprüft. Die Registrierung desselben ` <code translate="no">name</code> ` mit einem anderen ` <code translate="no">path</code> ` schlägt mit dem Fehler ` <code translate="no">file resource &lt;name&gt; already exists</code> ` fehl – entfernen Sie die Ressource zunächst, wenn Sie den Namen auf eine andere Datei verweisen möchten.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Schritt 3. Verweisen Sie von einem Analysator aus auf die Dateiressource<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Überall dort, wo ein Analysatorparameter eine Dateiverweisung akzeptiert (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), verwenden Sie die kanonische Remote-Form:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Alle vier Analysatorparameter haben dieselbe Struktur; lediglich der umgebende Analysator-Schlüssel unterscheidet sich. Konkrete Beispiele für die einzelnen Analysatoren finden Sie unter Jieba-Tokenizer, Stopp-Filter, Decompounder-Filter und Synonym-Filter.</p>
<p>Die Parameternamen lauten „ <code translate="no">resource_name</code> “ und „ <code translate="no">file_name</code> “ – nicht „ <code translate="no">name</code> “ und „ <code translate="no">file</code> “. Die Verwendung von „ <code translate="no">name</code> “ / „ <code translate="no">file</code> “ (oder „ <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> “ anstelle von „ <code translate="no">&quot;type&quot;: &quot;remote&quot;</code> “) löst bei der Erstellung des Analysators eine „ <code translate="no">MilvusException</code> “ mit einer Meldung wie „ <code translate="no">resource name of remote file ... must be set</code> “ aus.</p>
<h2 id="List-file-resources" class="common-anchor-header">Dateiressourcen auflisten<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
<p><code translate="no">list_file_resources()</code> Gibt eine Liste von „ <code translate="no">FileResourceInfo</code> “-Objekten zurück, die jeweils über die Attribute „ <code translate="no">.name</code> “ und „ <code translate="no">.path</code> “ verfügen. Der leere Cluster gibt „ <code translate="no">[]</code> “ zurück. Es gibt keine ressourcenbezogene „ <code translate="no">get</code> “; „ <code translate="no">list_file_resources</code> “ ist die einzige Lese-API.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Eine Dateiressource entfernen<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
<p><code translate="no">remove_file_resource</code> ist idempotent: Wird sie für einen nicht existierenden Namen aufgerufen, gibt sie „ <code translate="no">None</code> “ zurück, ohne einen Fehler auszulösen.</p>
<p>Bevor Sie eine Dateiressource entfernen, löschen oder ändern Sie alle Sammlungen, deren Analysator-Konfigurationen auf diese verweisen. Wenn Sie eine Dateiressource so lange beibehalten, bis keine Sammlung mehr davon abhängt, vermeiden Sie das Risiko, dass Analysator-Abfragen fehlschlagen, nachdem die Ressource entfernt wurde.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Verwenden Sie eine lokale Dateiressource<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Eine <strong>lokale</strong> Dateiressource verweist direkt auf einen Pfad im lokalen Dateisystem jeder Milvus-Komponente. Es erfolgt kein Aufruf von ` <code translate="no">add_file_resource</code> ` – Milvus verfolgt lokale Ressourcen nicht. Sie legen die Datei selbst auf jedem relevanten Pod oder Container unter demselben Pfad ab und verweisen dann über den Pfad darauf:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Lokale Wörterbuchpfade werden anhand des Analysator-Wörterbuchverzeichnisses aufgelöst – <code translate="no">function.analyzer.local_resource_path</code>, standardmäßig <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (d. h. <code translate="no">/var/lib/milvus/data/analyzer</code>). Ein <strong>relativer Pfad</strong> <code translate="no">path</code> wird an dieses Verzeichnis angehängt, und der aufgelöste absolute Pfad wird zusammen mit dem Schema gespeichert, sodass spätere Änderungen am Basisverzeichnis bereits vorhandene Schemata nicht neu verweisen. Ein <strong>absoluter</strong> Pfad muss unter diesem Verzeichnis liegen; Pfade außerhalb dieses Verzeichnisses werden ebenso abgelehnt wie Pfade, die einen symbolischen Link enthalten (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). Die Datei selbst muss eine reguläre Datei sein, und ihre Größe ist durch <code translate="no">function.analyzer.max_dict_size</code> (Standardwert 64 MiB) begrenzt, wenn ein neuer oder geänderter Analysator sie lädt.</p>
<p>Beachten Sie die Unterscheidung bei den Verzeichnissen: Lokale Analysator-Wörterbücher befinden sich unter <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, während das unter <a href="#allowed-directories-and-size-limits">„Zulässige Verzeichnisse und Größenbeschränkungen“</a> beschriebene Verzeichnis <code translate="no">&lt;localStorage.path&gt;/file_resource</code> für Ressourcen gilt, die über <code translate="no">add_file_resource</code> bei Bereitstellungen auf lokalen Festplatten verwaltet werden.</p>
<p>Lokale Dateiressourcen sind nur in Bereitstellungen gültig, in denen Sie die Dateisysteme von DataNodes, QueryNodes und StreamingNodes kontrollieren – typischerweise bei selbst gehostetem Milvus auf Bare-Metal-Servern oder in einem Kubernetes-Cluster, in dem Sie ein Volume mounten können. Die Datei muss auf jeder Komponente unter genau demselben absoluten Pfad vorhanden sein; andernfalls schlagen einige Knoten beim Laden des Analysators fehl.</p>
<p>Die Datei wird beim erstmaligen Erstellen des Analysators geöffnet. Wenn der Pfad zu diesem Zeitpunkt nicht existiert, schlägt die Erstellung des Analysators mit der Fehlermeldung „ <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> “ fehl.</p>
<h2 id="Considerations" class="common-anchor-header">Hinweise<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>Die clusterweite Verfügbarkeit erfolgt nicht sofort.</strong> Nachdem „ <code translate="no">add_file_resource</code> “ zurückgegeben wurde, synchronisiert Milvus die Datei mit jeder Komponente, die sie benötigt. Während dieses kurzen Zeitfensters kann die Erstellung einer Sammlung, die auf die Ressource verweist, auf Knoten fehlschlagen, die noch nicht synchronisiert wurden. Die übliche Abhilfe besteht darin, den Erstellungsaufruf nach einigen Sekunden erneut zu versuchen.</p></li>
<li><p><strong>Entfernen Sie die Ressource erst, wenn keine Sammlung mehr davon abhängt.</strong> Löschen oder ändern Sie alle Sammlungen, deren Analysator-Konfiguration auf die Ressource verweist, bevor Sie ` <code translate="no">remove_file_resource</code>` aufrufen, um zu vermeiden, dass der Analysator bei der Suche die Datei nicht findet.</p></li>
<li><p><strong>Nur Metadaten.</strong> ` <code translate="no">list_file_resources()</code> ` gibt ` <code translate="no">name</code> ` und ` <code translate="no">path</code> ` zurück – es gibt keine Angaben zu Größe, Prüfsumme, Upload-Zeit oder anderen Metadaten. Verfolgen Sie die Wörterbuchversionen bei Bedarf anhand einer eigenen Namenskonvention.</p></li>
</ul>
