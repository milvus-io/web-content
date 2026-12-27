---
id: bulk_import_in_cdc_replication.md
summary: >-
  Erfahren Sie, wie Sie einen Massenimport in Milvus-Clustern durchführen, die
  CDC-Replikation nutzen.
title: Massenimport bei der CDC-Replikation
---
<h1 id="Bulk-Import-in-CDC-Replication" class="common-anchor-header">Massenimport bei der CDC-Replikation<button data-href="#Bulk-Import-in-CDC-Replication" class="anchor-icon" translate="no">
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
    </button></h1><p>In diesem Leitfaden wird erläutert, wie ein Massenimport für Milvus-Cluster durchgeführt wird, die Teil einer CDC-Replikationstopologie sind. In einem replizierenden Cluster muss der Massenimport das Two-Phase-Commit-Verfahren (2PC) verwenden, damit der Import als ein einziger, geordneter Punkt über den Primär- und den Standby-Cluster hinweg festgeschrieben wird.</p>
<p>In dieser Anleitung ist der Primärcluster der Milvus-Quellcluster und der Standby-Cluster der Milvus-Zielcluster.</p>
<p>Bevor Sie beginnen, stellen Sie sicher, dass die CDC-Replikation zwischen Ihren Clustern bereits konfiguriert ist. Weitere Informationen finden Sie unter <a href="/docs/de/set_up_cdc_replication.md">„CDC-Replikation einrichten</a>“.</p>
<h2 id="Why-2PC-is-required" class="common-anchor-header">Warum 2PC erforderlich ist<button data-href="#Why-2PC-is-required" class="anchor-icon" translate="no">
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
    </button></h2><p>Ein normaler Massenimport wird automatisch bestätigt, sobald der Importauftrag abgeschlossen ist, wodurch die importierten Daten sofort sichtbar werden. In einer CDC-Replikationstopologie ist dieses Verhalten nicht zulässig, da der Primär- und der Standby-Cluster die importierten Daten zum selben logischen Zeitpunkt sichtbar machen müssen.</p>
<p>Führen Sie den Import stattdessen im Zwei-Phasen-Commit-Modus durch, indem Sie „ <code translate="no">auto_commit=false</code> “ festlegen:</p>
<ol>
<li><p><strong>Importphase</strong>: Milvus lädt die Daten auf dem Primärcluster und repliziert den Import auf den Standby-Cluster, doch die importierten Daten bleiben unsichtbar. Der Importjob hält im Status „ <code translate="no">Uncommitted</code> “ an und wartet.</p></li>
<li><p><strong>Commit-Phase</strong>: Sie führen den Import-Job auf dem Primärcluster explizit ab. Der Commit wird als einzelner geordneter Fence auf den Standby-Cluster repliziert, sodass beide Cluster die importierten Daten am selben logischen Punkt sichtbar machen.</p></li>
</ol>
<h2 id="Step-1-Enable-import-in-a-replicating-cluster" class="common-anchor-header">Schritt 1: Import in einem replizierenden Cluster aktivieren<button data-href="#Step-1-Enable-import-in-a-replicating-cluster" class="anchor-icon" translate="no">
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
    </button></h2><p>Der Import in einem replizierenden Cluster ist standardmäßig deaktiviert. Aktivieren Sie ihn, indem Sie „ <code translate="no">dataCoord.import.enableInReplicatingCluster</code> “ sowohl auf dem Primär- als auch auf dem Standby-Cluster auf „ <code translate="no">true</code> “ setzen.</p>
<p>Wenn Sie Milvus mit dem Milvus Operator bereitstellen, fügen Sie die folgende Einstellung zu „ <code translate="no">spec.config</code> “ jeder „ <code translate="no">Milvus</code> “-Ressource hinzu:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">spec:</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">dataCoord:</span>
      <span class="hljs-attr">import:</span>
        <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Wenn Sie Milvus direkt über „ <code translate="no">milvus.yaml</code> “ konfigurieren, fügen Sie die folgende Einstellung hinzu:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">dataCoord:</span>
  <span class="hljs-attr">import:</span>
    <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Diese Einstellung ist aktualisierbar und kann daher ohne vollständigen Neustart wirksam werden.</p>
<p>Wenn diese Einstellung aktiviert ist, akzeptiert ein replizierender Cluster nur Importe mit „ <code translate="no">auto_commit=false</code> “. Die folgende Tabelle listet häufige abgelehnte Anfragen auf:</p>
<table>
<thead>
<tr><th>Situation</th><th>Fehlermeldung</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">dataCoord.import.enableInReplicatingCluster</code> ist nicht aktiviert</td><td><code translate="no">import in replicating cluster is not supported yet</code></td></tr>
<tr><td><code translate="no">auto_commit=true</code> wurde übermittelt</td><td><code translate="no">auto_commit=true import in replicating cluster is not supported</code></td></tr>
</tbody>
</table>
<h2 id="Step-2-Run-a-2PC-import" class="common-anchor-header">Schritt 2: Führen Sie einen 2PC-Import durch<button data-href="#Step-2-Run-a-2PC-import" class="anchor-icon" translate="no">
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
    </button></h2><p>Führen Sie alle Importaufrufe auf dem Primärcluster aus. Die importierten Daten und die Commit-Entscheidung werden automatisch auf den Standby-Cluster repliziert. Sie müssen den Import daher nicht selbst auf dem Standby-Cluster übermitteln oder festschreiben.</p>
<p>Jeder Cluster liest die Importdateien aus seinem eigenen Objektspeicher. Stellen Sie sicher, dass die zu importierenden Dateien sowohl im primären als auch im Standby-Objektspeicher vorhanden sind. Sie können die Dateien auf beide Cluster hochladen oder einen Objektspeicher verwenden, auf den beide Cluster zugreifen können. Fehlen die Dateien auf dem Standby-Cluster, schlägt der replizierte Import dort mit einem „Objekt nicht gefunden“-Fehler fehl.</p>
<p>Im folgenden Beispiel werden die REST-basierten Import-Helfer von <code translate="no">pymilvus.bulk_writer</code> verwendet. Die Werte für „ <code translate="no">url</code> “ entsprechen denselben Milvus-Adressen, die Sie auch für andere API-Aufrufe verwenden.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import, commit_import, get_import_progress

primary_url = <span class="hljs-string">&quot;http://127.0.0.1:19530&quot;</span>
standby_url = <span class="hljs-string">&quot;http://127.0.0.1:19531&quot;</span>

collection_name = <span class="hljs-string">&quot;demo_collection&quot;</span>

<span class="hljs-comment"># Object-storage paths of the files to import. Prepare these files the same</span>
<span class="hljs-comment"># way as a normal bulk import, for example by using BulkWriter.</span>
files = [
    [<span class="hljs-string">&quot;import-data/part-1.parquet&quot;</span>],
]


<span class="hljs-keyword">def</span> <span class="hljs-title function_">wait_for_state</span>(<span class="hljs-params">url, job_id, target_state, timeout=<span class="hljs-number">600</span></span>):
    deadline = time.time() + timeout
    <span class="hljs-keyword">while</span> time.time() &lt; deadline:
        resp = get_import_progress(url=url, job_id=job_id)
        data = resp.json().get(<span class="hljs-string">&quot;data&quot;</span>, {})
        state = data.get(<span class="hljs-string">&quot;state&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;[<span class="hljs-subst">{url}</span>] job <span class="hljs-subst">{job_id}</span> state=<span class="hljs-subst">{state}</span>, progress=<span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;progress&#x27;</span>)}</span>&quot;</span>)

        <span class="hljs-keyword">if</span> state == target_state:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> state == <span class="hljs-string">&quot;Failed&quot;</span>:
            <span class="hljs-keyword">raise</span> RuntimeError(
                <span class="hljs-string">f&quot;import job <span class="hljs-subst">{job_id}</span> failed on <span class="hljs-subst">{url}</span>: <span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;reason&#x27;</span>)}</span>&quot;</span>
            )

        time.sleep(<span class="hljs-number">3</span>)

    <span class="hljs-keyword">raise</span> TimeoutError(<span class="hljs-string">f&quot;job <span class="hljs-subst">{job_id}</span> did not reach <span class="hljs-subst">{target_state}</span> on <span class="hljs-subst">{url}</span>&quot;</span>)


<span class="hljs-comment"># Start a 2PC import on the primary cluster. In a replicating cluster,</span>
<span class="hljs-comment"># auto_commit=false is required, and the job stops at the Uncommitted state.</span>
resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=files,
    options={<span class="hljs-string">&quot;auto_commit&quot;</span>: <span class="hljs-string">&quot;false&quot;</span>},
)
job_id = resp.json()[<span class="hljs-string">&quot;data&quot;</span>][<span class="hljs-string">&quot;jobId&quot;</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;started 2PC import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until both clusters report Uncommitted. The same job ID is used on the</span>
<span class="hljs-comment"># primary and standby clusters because the import is replicated through CDC.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)

<span class="hljs-comment"># Commit once on the primary cluster. Do not commit on the standby cluster.</span>
commit_import(url=primary_url, job_id=job_id)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;committed import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until the import is completed and visible on both clusters.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;import committed and visible on both clusters&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Why-wait-for-Uncommitted-on-both-clusters" class="common-anchor-header">Warum auf beiden Clustern auf <code translate="no">Uncommitted</code> warten?<button data-href="#Why-wait-for-Uncommitted-on-both-clusters" class="anchor-icon" translate="no">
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
    </button></h3><p>Ein Commit, bevor der Standby-Cluster den Import abgeschlossen hat, führt zwar nicht zu Datenkorruption, aber der Standby-Cluster ist zum Zeitpunkt der Commit-Anwendung noch dabei, den Rückstand aufzuholen. Das Warten, bis sowohl der Primär- als auch der Standby-Cluster „ <code translate="no">Uncommitted</code> “ melden, stellt sicher, dass die importierten Daten vollständig repliziert wurden und beide Cluster bereit sind, sie gemeinsam sichtbar zu machen.</p>
<h2 id="Step-3-Verify-the-data" class="common-anchor-header">Schritt 3: Überprüfen der Daten<button data-href="#Step-3-Verify-the-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Nachdem der Job den Status „ <code translate="no">Completed</code> “ erreicht hat, sind die importierten Entitäten auf beiden Clustern sichtbar. Laden Sie die Sammlung auf dem Primärcluster und führen Sie eine Abfrage darauf durch; führen Sie anschließend dieselbe Abfrage auf dem Standby-Cluster aus, ohne die Sammlung dort manuell zu laden, und vergewissern Sie sich, dass die importierten Entitäten auf beiden Clustern vorhanden sind.</p>
<p>Der Standby-Cluster ist schreibgeschützt, solange er sich im Standby-Modus befindet. Führen Sie keine Importe, Commits oder andere DDL- oder DCL-Operationen direkt auf dem Standby-Cluster durch. Führen Sie diese Operationen auf dem Primärcluster durch und lassen Sie sie durch die CDC-Replikation auf den Standby-Cluster anwenden.</p>
<h2 id="Snapshot-sourced-imports-and-the-CDC-time-boundary" class="common-anchor-header">Importe aus Snapshots und die CDC-Zeitgrenze<button data-href="#Snapshot-sourced-imports-and-the-CDC-time-boundary" class="anchor-icon" translate="no">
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
    </button></h2><p>Wenn Sie einen CDC-replizierenden Cluster durch <a href="/docs/de/manage-snapshots.md">Import aus einem Snapshot</a> anstelle von Parquet-Dateien initialisieren, tritt ein zusätzliches Grenzproblem auf: Ein Snapshot-Bundle wird unmittelbar nach dem Flush des Quellclusters eingefroren, kann jedoch Zeilen enthalten, die <em>nach</em> der Flush-Position geschrieben wurden, an der die CDC-Replikation verankert war. Wird das gesamte Bündel importiert, während die CDC-Replikation ab dieser Position fortgesetzt wird, entsteht auf dem Standby-Cluster eine Duplizierung des Endes des Snapshots.</p>
<p>Übergeben Sie bei Importen aus Snapshots die Option „ <code translate="no">snapshot_pch_end_ts</code> “, um das Bündel am Flush-Punkt der Quelle abzuschneiden. Die Option ist in Milvus 3.0.8 und im Hotfix-Release 3.0.5 verfügbar:</p>
<pre><code translate="no" class="language-python">resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=[[<span class="hljs-string">&quot;snapshots/demo_collection/metadata.json&quot;</span>]],  <span class="hljs-comment"># exact snapshot metadata path</span>
    options={
        <span class="hljs-string">&quot;backup&quot;</span>: <span class="hljs-string">&quot;true&quot;</span>,
        <span class="hljs-string">&quot;source_type&quot;</span>: <span class="hljs-string">&quot;snapshot&quot;</span>,
<span class="highlighted-wrapper-line">        <span class="hljs-string">&quot;snapshot_pch_end_ts&quot;</span>: <span class="hljs-string">&#x27;{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}&#x27;</span>,</span>
    },
)
<button class="copy-code-btn"></button></code></pre>
<p>Der Wert ist ein JSON-Objekt, das jeden Schreibkanal der Quellsammlungen dem Zeitstempel der an diesen Kanal ausgegebenen Daten zuordnet, zum Beispiel <code translate="no">{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}</code>. Verhalten:</p>
<ul>
<li>Die Grenze ist <strong>inklusiv</strong>: Zeilen, deren Zeitstempel der Grenze entsprechen, werden importiert, und da sie der CDC-Deduplizierungsregel (<code translate="no">TimeTick &lt;= checkpoint</code>) entsprechen, werden sie nicht wiedergegeben. Zeilen, die über die Grenze hinausgehen, werden beim Import verworfen und der CDC-Wiedergabe überlassen.</li>
<li>Jede Quelldatei wird bis zur Grenze des jeweiligen Kanals oder bis zum Bereich „ <code translate="no">end_ts</code> “ des Jobs gelesen, je nachdem, welcher Wert kleiner ist. Löschungen jenseits der Grenze werden ebenfalls der CDC-Wiedergabe überlassen, anstatt vorzeitig angewendet zu werden.</li>
<li>Jeder Schreibkanal, der in den Snapshot-Daten vorkommt, muss in der Zuordnung benannt werden. Ein Job, dessen Zuordnung einen vom Snapshot verwendeten Kanal auslässt, schlägt bei der Erweiterung fehl, wodurch der stillschweigende Import eines ungeschnittenen Kanals verhindert wird.</li>
<li>Die Option ist nur in Verbindung mit ` <code translate="no">source_type=snapshot</code>` gültig; jeder andere Import-Job, der sie enthält, wird abgelehnt. Der Wert muss ein JSON-Objekt sein, das Kanalnamen Zeitstempeln zuordnet, maximal 64 KiB groß ist und in dem jeder Kanal höchstens einmal genannt wird. Fehlerhafte Werte, eine leere Zuordnung und Kanalnamen, die nicht zu den Snapshot-Daten gehören, werden abgelehnt.</li>
</ul>
<p>Leiten Sie sowohl die Zuordnung als auch den CDC-Replikations-Checkpoint aus demselben „ <code translate="no">FlushAll</code> “-Aufruf auf dem Quellcluster ab: Ein „FlushAll“ leert jeden Schreibkanal an seiner eigenen Position und meldet diese Positionen in seiner Antwort; wenn Sie diese als Grenzen verwenden, bleibt der Import somit exakt auf den Checkpoint ausgerichtet. Eine Grenze unterhalb des Checkpoints führt stillschweigend zum Verlust von Zeilen in der Lücke zwischen den beiden; eine Grenze oberhalb des Checkpoints dupliziert die Überlappung. Halten Sie Importaufträge auf dem Quellcluster an, während der Snapshot erstellt wird und bis dessen Cut festgelegt ist, wie im Ablauf des Snapshot-Imports beschrieben.</p>
<h2 id="FAQ" class="common-anchor-header">FAQ<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Which-cluster-should-I-run-the-import-and-commit-on" class="common-anchor-header">Auf welchem Cluster sollte ich den Import und das Commit ausführen?<button data-href="#Which-cluster-should-I-run-the-import-and-commit-on" class="anchor-icon" translate="no">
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
    </button></h3><p>Führen Sie den Import und das Commit auf dem Primärcluster durch. Der Standby-Cluster erhält sowohl die importierten Daten als auch das Commit über die CDC-Replikation.</p>
<h3 id="Do-I-need-to-commit-on-the-standby-cluster" class="common-anchor-header">Muss ich das Commit auf dem Standby-Cluster durchführen?<button data-href="#Do-I-need-to-commit-on-the-standby-cluster" class="anchor-icon" translate="no">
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
    </button></h3><p>Nein. Durch das Commit auf dem Primärcluster wird das Commit als einzelner geordneter Fence auf den Standby-Cluster repliziert.</p>
<h3 id="Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="common-anchor-header">Warum schlägt mein Import mit der Fehlermeldung „ <code translate="no">import in replicating cluster is not supported yet</code> “ fehl?<button data-href="#Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">dataCoord.import.enableInReplicatingCluster</code> ist auf diesem Cluster nicht aktiviert. Setzen Sie die Einstellung sowohl auf dem Primär- als auch auf dem Standby-Cluster auf „ <code translate="no">true</code> “.</p>
<h3 id="Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="common-anchor-header">Warum schlägt mein Import mit „ <code translate="no">auto_commit=true import in replicating cluster is not supported</code> “ fehl?<button data-href="#Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="anchor-icon" translate="no">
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
    </button></h3><p>In einem replizierenden Cluster werden nur 2PC-Importe mit „ <code translate="no">auto_commit=false</code> “ akzeptiert. Setzen Sie bei der Importanforderung „ <code translate="no">options={&quot;auto_commit&quot;: &quot;false&quot;}</code> “.</p>
<h3 id="Where-do-I-get-the-timestamps-for-snapshotpchendts" class="common-anchor-header">Wo erhalte ich die Zeitstempel für „ <code translate="no">snapshot_pch_end_ts</code> “?<button data-href="#Where-do-I-get-the-timestamps-for-snapshotpchendts" class="anchor-icon" translate="no">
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
    </button></h3><p>Aus demselben „ <code translate="no">FlushAll</code> “-Aufruf des Quellclusters, der die CDC-Replikation verankert. „FlushAll“ leert jeden Schreibkanal an seiner eigenen Position und meldet die Positionen pro Kanal in seiner Antwort; verwenden Sie diese Werte als inklusive Grenzen und setzen Sie die Replikation ab dem Checkpoint fort, der aus derselben Antwort abgeleitet wurde. In der „ <code translate="no">FlushAll</code> “-Antwort sind die kanalbezogenen Positionen die Flush-Zeitstempel der Nachrichten in „ <code translate="no">flush_all_msgs</code> “, einer Zuordnung von physischen Kanälen zu geflushten Nachrichten; das veraltete Feld „ <code translate="no">flush_all_ts</code> “ gibt die maximale Position über alle Kanäle hinweg an.</p>
