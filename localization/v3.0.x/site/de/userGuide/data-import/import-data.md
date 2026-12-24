---
id: import-data.md
order: 1
title: Daten importieren
summary: >-
  Auf dieser Seite wird die Vorgehensweise zum Importieren der vorbereiteten
  Daten erläutert.
---
<h1 id="Import-data" class="common-anchor-header">Daten importieren<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>Auf dieser Seite wird die Vorgehensweise zum Importieren der vorbereiteten Daten erläutert.</p>
<h2 id="Before-you-start" class="common-anchor-header">Bevor Sie beginnen<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>Sie haben Ihre Daten bereits vorbereitet und Milvus auf eine der folgenden Arten zur Verfügung gestellt:</p>
<ul>
<li><p>Sie haben sie in den Milvus-Bucket verschoben.</p>
<p>Falls nicht, sollten Sie zunächst <strong>RemoteBulkWriter</strong> verwenden, um Ihre Daten vorzubereiten, und sicherstellen, dass die vorbereiteten Daten bereits in den Milvus-Bucket auf der MinIO-Instanz übertragen wurden, die zusammen mit Ihrer Milvus-Instanz gestartet wurde. Weitere Informationen finden Sie unter <a href="/docs/de/prepare-source-data.md">„Quelldaten vorbereiten</a>“.</p></li>
<li><p>Speichern Sie sie in einem externen S3-kompatiblen Bucket und lassen Sie den Import-Job sie direkt einlesen.</p>
<p>Ein gewöhnlicher Massenimport kann JSON-, JSONL-, CSV-, Parquet- und NumPy-Dateien mithilfe der Importoptionen „ <code translate="no">storage.*</code> “ (pro Anfrage) direkt aus einem externen S3-kompatiblen Bucket lesen, ohne die Dateien zuvor in den Milvus-Bucket zu kopieren. Weitere Informationen finden Sie unter <a href="#Import-from-an-external-S3-compatible-bucket">„Import aus einem externen S3-kompatiblen Bucket</a>“.</p></li>
</ul></li>
<li><p>Sie haben bereits eine Sammlung mit dem Schema erstellt, das Sie zur Aufbereitung Ihrer Daten verwenden. Falls nicht, lesen Sie den Abschnitt <a href="/docs/de/manage-collections.md">„Sammlungen verwalten</a>“.</p></li>
</ul>
<div class="language-python">
<p>Der folgende Codeausschnitt erstellt eine einfache Sammlung mit dem angegebenen Schema. Weitere Informationen zu den Parametern finden Sie unter <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> sowie <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> in der SDK-Referenz.</p>
</div>
<div class="language-java">
<p>Das folgende Code-Snippet erstellt eine einfache Sammlung mit dem angegebenen Schema. Weitere Informationen zu den Parametern finden Sie <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> in der SDK-Referenz.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">Daten importieren<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Wenn Ihre Pipeline eine fehlgeschlagene oder wegen Zeitüberschreitung abgebrochene Importanforderung wiederholen darf, versehen Sie den Job mit einem Idempotenzschlüssel; siehe <a href="/docs/de/idempotent-import.md">Idempotenter Massenimport</a>.</p>
<p>Um die vorbereiteten Daten zu importieren, müssen Sie wie folgt einen Importauftrag erstellen:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Der Request-Body enthält zwei Felder:</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>Den Namen der Zielsammlung.</p></li>
<li><p><code translate="no">files</code></p>
<p>Eine Liste von Listen mit Dateipfaden, relativ zum Stammverzeichnis des Milvus-Buckets auf der MinIO-Instanz, die zusammen mit Ihrer Milvus-Instanz gestartet wurde. Mögliche Unterlisten sind wie folgt:</p>
<ul>
<li><p><strong>JSON-Dateien</strong></p>
<p>Wenn die vorbereitete Datei im JSON-Format vorliegt, <strong>sollte jede Unterliste den Pfad zu einer einzelnen vorbereiteten JSON-Datei enthalten</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Parquet-Dateien</strong></p>
<p>Wenn die vorbereitete Datei im Parquet-Format vorliegt, <strong>sollte jede Unterliste den Pfad zu einer einzelnen vorbereiteten Parquet-Datei enthalten</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>Die mögliche Rückgabe sieht wie folgt aus:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">Import aus einem externen S3-kompatiblen Bucket<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>Anstatt Dateien in den Milvus-Bucket zu kopieren, können Sie einen Importauftrag direkt auf einen externen S3-kompatiblen Bucket verweisen, indem Sie die Option „ <code translate="no">storage.*</code> “ in der „ <code translate="no">options</code> “-Zuordnung des Request-Bodys übergeben. Der Importauftrag verfügt dann über eine dedizierte Quellverbindung: Alle Datendateien werden aus dem von Ihnen angegebenen Quell-Bucket gelesen, während Segmente, Indizes, Zwischendateien und Importergebnisse weiterhin in den eigens konfigurierten Speicher des Clusters geschrieben werden.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>Option</th><th>Voraussetzung / Standard</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>Optional. Es wird nur „ <code translate="no">remote</code> “ unterstützt, dies ist die Standardeinstellung.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>Erforderlich. Ein Host oder ein <code translate="no">host:port</code> ohne Schema, Anmeldedaten, Pfad, Abfrage oder Fragment, zum Beispiel <code translate="no">s3.us-east-1.amazonaws.com</code>.</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>Erforderlich. Ein gültiger S3-Bucket-Name.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>Erforderlich. Statischer Zugriffsschlüssel des Quell-Buckets.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>Erforderlich. Statischer geheimer Schlüssel, der zum Zugriffsschlüssel passt.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>Optionaler boolescher Wert, standardmäßig „ <code translate="no">true</code> “.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>Optional. Wird dieser Wert weggelassen, erfolgt die Regionserkennung über das Storage-SDK.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>Optionaler boolescher Wert, standardmäßig „ <code translate="no">false</code> “.</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>Bei Optionsnamen wird zwischen Groß- und Kleinschreibung unterschieden. Die Angabe einer beliebigen „ <code translate="no">storage.*</code> “-Option erfordert eine vollständige, in sich geschlossene Quellkonfiguration: Die Quelle erbt niemals die Anmeldedaten, IAM-Einstellungen, den Bucket oder den Stammpfad des Clusters. Fehlende, doppelte, unbekannte oder fehlerhafte Optionen führen zum Fehlschlagen der Anfrage, bevor der Auftrag geplant wird.</li>
<li><code translate="no">files</code> sind vollständige Objektschlüssel <strong>relativ zum Quell-Bucket</strong>, wie z. B. ` <code translate="no">exports/part-000.parquet</code>`. Vorangestellte „ <code translate="no">/</code> “ und URI-Schemas (`<code translate="no">s3://</code>`, ` <code translate="no">https://</code>`) werden abgelehnt, und die Schlüssel werden unverändert an den Quell-Bucket übergeben: Es wird kein Stammpfad vorangestellt, und Punktkomponenten oder wiederholte Trennzeichen werden nicht normalisiert. Schlüssel, die Doppelpunkte enthalten, bleiben gültig.</li>
<li>Objekt-Lesezugriffsrechte (GET/HEAD) sind ausreichend, wenn „ <code translate="no">storage.region</code> “ angegeben wird; bei einer weggelassenen Region ist möglicherweise die Ermittlung des Bucket-Speicherorts erforderlich. Der Import liest ausschließlich aus dem Quell-Bucket – bei einem Fehler der Quelle wird niemals auf das Lesen aus dem Milvus-Bucket zurückgegriffen.</li>
<li><code translate="no">storage.*</code> Werte, einschließlich Anmeldedaten, werden in den Protokollen unkenntlich gemacht und aus dem Importauftrag entfernt, sobald dieser einen Endzustand erreicht hat.</li>
</ul>
</div>
<p><strong>Einschränkungen bei Importen aus externen Buckets</strong></p>
<ul>
<li><code translate="no">storage.*</code> Optionen werden nur für gewöhnliche Dateiimporte (JSON, JSONL, CSV, Parquet, NumPy) unterstützt. Sie können nicht mit Backup-Wiederherstellungen, Snapshot-basierten Importen oder Importen von „Delete-Only“-Segmenten kombiniert werden.</li>
<li>Importe aus externen Buckets werden in einem Cluster mit einer Replikationstopologie (CDC) abgelehnt, selbst wenn gewöhnliche Importe auf replizierenden Clustern mit manuellem Commit aktiviert sind.</li>
<li>Alle Proxys, Koordinatoren und Import-Worker im Cluster müssen auf eine Version aktualisiert werden, die diese Optionen unterstützt, bevor Sie sie verwenden können. Ältere Worker ignorieren unbekannte Optionen stillschweigend und lesen stattdessen aus dem Cluster-Speicher.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> Parameter<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> ist ein schlanker Wrapper um ` <code translate="no">POST /v2/vectordb/jobs/import/create</code>`. Über das
obige Beispiel hinaus stellt er die folgenden Parameter bereit (PyMilvus 2.6 und höher).</p>
<table>
<thead>
<tr><th>Parameter</th><th>Typ</th><th>Beschreibung</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>Serveradresse, zum Beispiel <code translate="no">http://127.0.0.1:19530</code> oder <code translate="no">https://api.cloud.zilliz.com</code>.</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>Zielsammlung.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>Zieldatenbank. Wird als „ <code translate="no">DB-Name</code> “-Header für RBAC gesendet.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>Dateien, die der Milvus-Instanz bereits zur Verfügung stehen, zum Beispiel auf MinIO. Hierbei handelt es sich um <strong>serverseitige Pfade, nicht um Objekt-URLs</strong>. Jede Unterliste ist eine JSON- oder Parquet-Datei oder ein Satz von NumPy-Dateien. Wenn „ <code translate="no">options</code> “ die Quelleneinstellungen von „ <code translate="no">storage.*</code> “ enthält, ist jeder Eintrag stattdessen ein Objektschlüssel relativ zum externen Quell-Bucket; siehe <a href="#Import-from-an-external-S3-compatible-bucket">„Import aus einem externen S3-kompatiblen Bucket</a>“.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>Zielpartition. Wird über zusätzliche Schlüsselwortargumente statt über einen deklarierten Parameter übergeben, sodass sie in der Signatur leicht übersehen werden kann. Bei Sammlungen, die einen Partitionsschlüssel verwenden, leer lassen.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>URL eines einzelnen Objekts im Cloud-Objektspeicher. Wird durch „ <code translate="no">object_urls</code> “ ersetzt.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>Objekt-URLs im Cloud-Objektspeicher, zum Beispiel <code translate="no">s3://bucket/prefix/1.parquet</code>. Jede Unterliste entspricht einem Objekt oder einem Präfix, das mit <code translate="no">/</code> endet. Verwenden Sie dies <strong>anstelle von</strong> <code translate="no">files</code>; es handelt sich um zwei unterschiedliche Transportmechanismen, nicht um Synonyme.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>Zilliz-Cloud-Cluster-ID.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>Zilliz-Cloud-Projekt-ID für Projektdatenbanken.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>Region der Projektdatenbank.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>API-Schlüssel oder „ <code translate="no">username:password</code> “ für eine selbst gehostete Instanz.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td>Anmeldedaten für den Objektspeicher unter <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>Sitzungstoken für kurzfristige Anmeldedaten für den Objektspeicher.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>Zilliz-Cloud-Volume, aus dem importiert werden soll. Erfordert <code translate="no">data_paths</code>.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td>Pfade innerhalb von <code translate="no">volume_name</code>. Jede Unterliste entspricht einer Datei oder einem Präfix, das mit <code translate="no">/</code> endet.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> oder <code translate="no">str</code></td><td>Überprüfen Sie das TLS-Zertifikat des Servers; standardmäßig <code translate="no">True</code>. Eine Zeichenfolge wird als Pfad zum CA-Bundle behandelt.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> oder <code translate="no">tuple</code></td><td>Client-Zertifikat für gegenseitiges TLS: ein Dateipfad oder ein <code translate="no">('cert', 'key')</code> -Paar.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>Zusätzliche HTTP-Header, die in die Anfrage eingefügt werden; die Werte des Aufrufers haben Vorrang. Verwenden Sie dies, um beispielsweise einen Idempotenzschlüssel zu senden, z. B. <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code>; siehe <a href="/docs/de/idempotent-import.md">Idempotenter Massenimport</a>.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>Zusätzliche Importoptionen, die im Anfragetext an den Server weitergeleitet werden, wie z. B. ` <code translate="no">auto_commit</code>` oder die Schlüssel ` <code translate="no">storage.*</code> `, die Quelldateien aus einem externen S3-kompatiblen Bucket lesen; siehe <a href="#Import-from-an-external-S3-compatible-bucket">„Import aus einem externen S3-kompatiblen Bucket</a>“.</td></tr>
</tbody>
</table>
<p>Alle verbleibenden Schlüsselwortargumente werden an „ <code translate="no">requests.post</code> “ weitergeleitet, sodass „ <code translate="no">timeout</code> “ und „ <code translate="no">proxies</code>“ 
dort wie gewohnt funktionieren. Der Wrapper sendet standardmäßig ein Timeout von 20 Sekunden.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">Snapshot-Importe bei der CDC-Replikation<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>Snapshot-basierte Importe unterstützen eine weitere Option, die das Ende des Snapshots am Flush-Punkt des jeweiligen Kanals des Quellclusters abschneidet, damit es bei der CDC-Wiedergabe nicht doppelt berücksichtigt wird. Snapshot-basierte Importe in eine bestehende Sammlung sind Teil der Backup- und Wiederherstellungswerkzeuge und nicht Teil des regulären Importablaufs; Einzelheiten finden Sie in der <a href="/docs/de/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">Milvus-CDC-Dokumentation</a>.</p>
<h2 id="Check-import-progress" class="common-anchor-header">Importfortschritt überprüfen<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>Sobald Sie eine Import-Auftrags-ID erhalten haben, können Sie den Importfortschritt wie folgt überprüfen:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Die mögliche Antwort lautet wie folgt:</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">Importaufträge auflisten<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Sie können alle Importaufträge zu einer bestimmten Sammlung wie folgt auflisten:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Die möglichen Werte lauten wie folgt:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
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
    </button></h2><ul>
<li><p>Die Größe jeder Importdatei darf <strong>16 GB</strong> nicht überschreiten.</p></li>
<li><p>Die maximale Anzahl an Dateien pro Importanfrage darf <strong>1024</strong> nicht überschreiten. Jede Importanfrage kann maximal 16 GB pro Datei * 1024 Dateien = 16 TB an Daten umfassen.</p></li>
<li><p>Die maximale Anzahl gleichzeitiger Importanfragen ist auf <strong>1024</strong> begrenzt.</p></li>
</ul>
<ul>
<li><p>In einem Importauftrag kann nur ein Partitionsname angegeben werden. Wenn kein Partitionsname angegeben wird, werden die Daten in die Standardpartition eingefügt. Außerdem können Sie in dem Importauftrag keinen Partitionsnamen festlegen, wenn Sie in der Zielsammlung den Partitionsschlüssel festgelegt haben.</p></li>
<li><p>Die „ <code translate="no">storage.*</code> “-Optionen, bei denen Quelldateien aus einem externen Bucket gelesen werden, gelten nur für gewöhnliche Dateiimporte. Sie können nicht mit Backup-Wiederherstellungen, Snapshot-basierten Importen, Importen von „Delete-Only“-Segmenten oder Replikationstopologien (CDC) kombiniert werden. Weitere Informationen finden Sie unter <a href="#Import-from-an-external-S3-compatible-bucket">„Import aus einem externen S3-kompatiblen Bucket</a>“.</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">Einschränkungen<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>Stellen Sie vor dem Importieren von Daten sicher, dass Sie die Einschränkungen hinsichtlich der folgenden Milvus-Verhaltensweisen zur Kenntnis genommen haben:</p>
<ul>
<li><p>Einschränkungen bezüglich des „Load“-Verhaltens:</p>
<ul>
<li>Wenn eine Sammlung bereits vor einem Import geladen wurde, können Sie die Funktion „ <code translate="no">refresh_load</code> “ verwenden, um die neu importierten Daten nach Abschluss des Imports zu laden.</li>
</ul></li>
<li><p>Einschränkungen bezüglich des Abfrage- und Suchverhaltens:</p>
<ul>
<li><p>Solange der Status des Importauftrags nicht <strong>„Abgeschlossen“</strong> lautet, sind die neu importierten Daten für Abfragen und Suchvorgänge garantiert nicht sichtbar.</p></li>
<li><p>Sobald der Auftragsstatus <strong>„Abgeschlossen</strong>“ lautet,</p>
<ul>
<li><p>können Sie, sofern die Sammlung noch nicht geladen ist, die Funktion „ <code translate="no">load</code> “ verwenden, um die neu importierten Daten zu laden.</p></li>
<li><p>Wenn die Sammlung bereits geladen ist, können Sie „ <code translate="no">load(is_refresh=True)</code> “ aufrufen, um die importierten Daten zu laden.</p></li>
</ul></li>
</ul></li>
<li><p>Einschränkungen bezüglich des Löschverhaltens:</p>
<ul>
<li><p>Bevor der Status des Import-Jobs <strong>„Abgeschlossen“</strong> lautet, ist das Löschen nicht garantiert und kann erfolgreich sein oder auch nicht.</p></li>
<li><p>Das Löschen nach Erreichen des Status <strong>„Abgeschlossen“</strong> ist garantiert erfolgreich.</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">Empfehlungen<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>Wir empfehlen dringend, die Funktion zum Import mehrerer Dateien zu nutzen, mit der Sie mehrere Dateien in einer einzigen Anfrage hochladen können. Diese Methode vereinfacht nicht nur den Importvorgang, sondern steigert auch die Importleistung erheblich. Durch die Bündelung Ihrer Uploads können Sie zudem den Zeitaufwand für die Datenverwaltung reduzieren und Ihren Arbeitsablauf effizienter gestalten.</p>
