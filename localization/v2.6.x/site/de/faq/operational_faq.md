---
id: operational_faq.md
summary: Hier finden Sie Antworten auf häufig gestellte Fragen zum Betrieb von Milvus.
title: Häufig gestellte Fragen zum Betrieb
---
<h1 id="Operational-FAQ" class="common-anchor-header">Häufig gestellte Fragen zum Betrieb<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">Was ist ein QueryNode-Delegator und welche Aufgaben hat er?</h4><p>Beim Laden einer Sammlung abonniert ein QueryNode DML-Kanäle für Einfüge- und Löschmeldungen, die aus der Nachrichtenwarteschlange stammen. Der QueryNode, der diese Kanäle abonniert – der sogenannte Delegator –, ist verantwortlich für:</p>
<ul>
<li>Verwaltung von wachsenden Segmenten, die aufgrund laufender Einfügungen zusätzlichen Speicher benötigen.</li>
<li>Das Empfangen von Löschnachrichten und deren Weiterleitung an andere QueryNodes, die die entsprechenden Segmente verwalten.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Wie lassen sich Delegator-Knoten für eine Sammlung identifizieren?</h4><p>Verwenden Sie Birdwatcher.</p>
<p>Installieren Sie Birdwatcher gemäß <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">dieser Anleitung</a> und führen Sie anschließend den folgenden Befehl aus:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Welche Parameter können angepasst werden, wenn die Speicherauslastung der QueryNodes unausgewogen ist?</h4><p>Manchmal schwankt der Speicherverbrauch der QueryNodes, da einige als Delegatoren fungieren und mehr RAM beanspruchen. Wenn der Speicherverbrauch eines Delegators hoch ist, passen Sie „queryCoord.delegatorMemoryOverloadFactor“ an, um versiegelte Segmente auf andere Knoten auszulagern und den RAM-Verbrauch zu reduzieren.</p>
<ul>
<li>Der Standardwert beträgt 0,1.</li>
<li>Wenn Sie diesen Wert erhöhen (z. B. auf 0,3 oder höher), lagert das System mehr versiegelte Segmente vom überlasteten Delegator auf andere QueryNodes aus, was zu einem ausgeglicheneren Speicherverbrauch beiträgt. Sie können auch versuchen, den Wert auf bis zu 1 zu erhöhen; dies bedeutet, dass keine versiegelten Segmente in die Delegator-Knoten geladen werden.</li>
</ul>
<p>Wenn Sie den Cluster nicht neu starten möchten, können Sie die Milvus-Konfiguration mit Birdwatcher anpassen:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Wie legt man `shard_num` für eine Sammlung fest?</h4><p>Als bewährte Vorgehensweise wird für eine Sammlung mit Vektoren der Dimension 768 empfohlen, mindestens 1 Shard pro ~100 Millionen Vektoren zu verwenden. Bei Anwendungsfällen mit hoher Schreiblast sollten 4 Shards pro ~100 Millionen Vektoren verwendet werden.</p>
<p>Wenn Sie beispielsweise 100 Millionen Vektoren haben, verwenden Sie 1–4 Shards. Bei 500 Millionen Vektoren verwenden Sie 5–10 Shards.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Was kann ich tun, wenn das Herunterladen des Milvus-Docker-Images von Docker Hub fehlgeschlagen ist?</h4><p>Wenn das Herunterladen des Milvus-Docker-Images von Docker Hub fehlgeschlagen ist, versuchen Sie, weitere Registry-Mirrors hinzuzufügen.</p>
<p>Benutzer aus Festlandchina können die URL „https://registry.docker-cn.com“ zum Array „registry-mirrors“ in der Datei <strong>/etc.docker/daemon.json</strong> hinzufügen.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Ist Docker die einzige Möglichkeit, Milvus zu installieren und auszuführen?</h4><p>Docker ist eine effiziente Möglichkeit, Milvus bereitzustellen, aber nicht die einzige. Sie können Milvus auch aus dem Quellcode bereitstellen. Dazu benötigen Sie Ubuntu (18.04 oder höher) oder CentOS (7 oder höher). Weitere Informationen finden Sie unter <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">„Milvus aus dem Quellcode erstellen</a> “.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Welche Faktoren beeinflussen den Recall am stärksten?</h4><p>Der Recall wird hauptsächlich durch den Indextyp und die Suchparameter beeinflusst.</p>
<p>Bei einem FLAT-Index führt Milvus einen vollständigen Scan innerhalb einer Sammlung durch, mit einer Rückgabequote von 100 %.</p>
<p>Bei IVF-Indizes bestimmt der Parameter „nprobe“ den Umfang einer Suche innerhalb der Sammlung. Eine Erhöhung von „nprobe“ steigert den Anteil der durchsuchten Vektoren und den Recall, beeinträchtigt jedoch die Abfrageleistung.</p>
<p>Bei HNSW-Indizes bestimmt der Parameter „ef“ die Breite der Graphsuche. Eine Erhöhung von „ef“ erhöht die Anzahl der im Graphen durchsuchten Punkte und den Recall, verringert jedoch die Abfrageleistung.</p>
<p>Weitere Informationen finden Sie unter <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">„Vektorindizierung</a>“.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Warum wurden meine Änderungen an den Konfigurationsdateien nicht übernommen?</h4><p>Milvus unterstützt keine Änderungen an Konfigurationsdateien während der Laufzeit. Sie müssen Milvus Docker neu starten, damit Änderungen an den Konfigurationsdateien wirksam werden.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Wie kann ich feststellen, ob Milvus erfolgreich gestartet wurde?</h4><p>Wenn Milvus mit Docker Compose gestartet wurde, führen Sie den Befehl „ <code translate="no">docker ps</code> “ aus, um zu überprüfen, wie viele Docker-Container laufen, und um sicherzustellen, dass die Milvus-Dienste korrekt gestartet wurden.</p>
<p>Bei Milvus Standalone sollten mindestens drei laufende Docker-Container zu sehen sein: einer für den Milvus-Dienst und die beiden anderen für den etcd-Verwaltungs- und den Speicherdienst. Weitere Informationen finden Sie unter <a href="/docs/de/v2.6.x/install_standalone-docker.md">„Installation von Milvus Standalone</a>“.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Warum weicht die Zeit in den Protokolldateien von der Systemzeit ab?</h4><p>Die Zeitabweichung ist in der Regel darauf zurückzuführen, dass der Host-Rechner nicht die koordinierte Weltzeit (UTC) verwendet.</p>
<p>Die Protokolldateien im Docker-Image verwenden standardmäßig UTC. Wenn Ihr Host-Rechner keine UTC verwendet, kann dieses Problem auftreten.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Wie kann ich feststellen, ob meine CPU Milvus unterstützt?</h4><p>Die Rechenoperationen von Milvus hängen davon ab, ob die CPU den SIMD-Befehlssatz (Single Instruction, Multiple Data) unterstützt. Ob Ihre CPU den SIMD-Befehlssatz unterstützt, ist entscheidend für die Indexerstellung und die Vektorähnlichkeitssuche in Milvus. Stellen Sie sicher, dass Ihre CPU mindestens einen der folgenden SIMD-Befehlssätze unterstützt:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Führen Sie den Befehl `lscpu` aus, um zu überprüfen, ob Ihre CPU die oben genannten SIMD-Befehlssätze unterstützt:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Warum gibt Milvus beim Start die Fehlermeldung „ <code translate="no">illegal instruction</code> “ aus?</h4><p>Milvus setzt voraus, dass Ihre CPU einen SIMD-Befehlssatz unterstützt: SSE4.2, AVX, AVX2 oder AVX512. Die CPU muss mindestens einen dieser Befehlssätze unterstützen, damit Milvus ordnungsgemäß funktioniert. Ein beim Start ausgegebener „ <code translate="no">illegal instruction</code> “-Fehler deutet darauf hin, dass Ihre CPU keinen der vier oben genannten Befehlssätze unterstützt.</p>
<p>Siehe <a href="/docs/de/v2.6.x/prerequisite-docker.md">„Unterstützung des SIMD-Befehlssatzes durch die CPU</a>“.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Kann ich Milvus unter Windows installieren?</h4><p>Ja. Sie können Milvus unter Windows entweder durch Kompilieren aus dem Quellcode oder über ein Binärpaket installieren.</p>
<p>Unter <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">„Milvus unter Windows ausführen“</a> erfahren Sie, wie Sie Milvus unter Windows installieren.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Bei der Installation von pymilvus unter Windows ist ein Fehler aufgetreten. Was soll ich tun?</h4><p>Bitte versuchen Sie, pymilvus mit dem folgenden Befehl auf die neueste Version zu aktualisieren.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Kann ich Milvus auch ohne Internetverbindung einsetzen?</h4><p>Ja. Sie können Milvus in einer Offline-Umgebung installieren. Weitere Informationen finden Sie unter <a href="/docs/de/v2.6.x/install_offline-helm.md">„Milvus offline installieren</a> “.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Wo finde ich die von Milvus erzeugten Protokolle?</h4><p>Das Milvus-Protokoll wird standardmäßig auf „stout“ (Standardausgabe) und „stderr“ (Standardfehler) ausgegeben. Wir empfehlen jedoch dringend, das Protokoll in der Produktionsumgebung auf ein persistentes Volume umzuleiten. Aktualisieren Sie dazu den Eintrag „ <code translate="no">log.file.rootPath</code> “ in <strong>der Datei „milvus.yaml</strong>“. Wenn Sie Milvus mit dem Chart „ <code translate="no">milvus-helm</code> “ bereitstellen, müssen Sie außerdem zunächst die Protokollpersistenz über „ <code translate="no">--set log.persistence.enabled=true</code> “ aktivieren.</p>
<p>Falls Sie die Konfiguration nicht geändert haben, können Sie das Protokoll auch mit dem Befehl `kubectl logs <pod-name> ` oder `docker logs CONTAINER` finden.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">Kann ich einen Index für ein Segment erstellen, bevor ich Daten darin einfüge?</h4><p>Ja, das ist möglich. Wir empfehlen jedoch, vor der Indizierung jedes Segments Daten in Batches einzufügen, von denen keiner größer als 256 MB sein sollte.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Kann ich eine etcd-Instanz für mehrere Milvus-Instanzen gemeinsam nutzen?</h4><p>Ja, Sie können eine etcd-Instanz von mehreren Milvus-Instanzen gemeinsam nutzen. Dazu müssen Sie in den Konfigurationsdateien der einzelnen Milvus-Instanzen den Wert „ <code translate="no">etcd.rootPath</code> “ für jede Instanz separat ändern, bevor Sie diese starten.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">Kann ich eine Pulsar-Instanz von mehreren Milvus-Instanzen gemeinsam nutzen?</h4><p>Ja, Sie können eine Pulsar-Instanz von mehreren Milvus-Instanzen gemeinsam nutzen. Dazu können Sie</p>
<ul>
<li>Wenn auf Ihrer Pulsar-Instanz Multi-Tenancy aktiviert ist, sollten Sie in Erwägung ziehen, jeder Milvus-Instanz einen eigenen Tenant oder Namespace zuzuweisen. Dazu müssen Sie in den Konfigurationsdateien Ihrer Milvus-Instanzen die Werte für „ <code translate="no">pulsar.tenant</code> “ oder „ <code translate="no">pulsar.namespace</code> “ vor dem Start auf jeweils einen eindeutigen Wert setzen.</li>
<li>Wenn Sie nicht vorhaben, die Multi-Tenancy auf Ihrer Pulsar-Instanz zu aktivieren, sollten Sie erwägen, den Wert „ <code translate="no">msgChannel.chanNamePrefix.cluster</code> “ in den Konfigurationsdateien Ihrer Milvus-Instanzen vor deren Start jeweils auf einen eindeutigen Wert zu setzen.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">Kann ich eine MinIO-Instanz für mehrere Milvus-Instanzen gemeinsam nutzen?</h4><p>Ja, Sie können eine MinIO-Instanz von mehreren Milvus-Instanzen gemeinsam nutzen. Dazu müssen Sie in den Konfigurationsdateien jeder Milvus-Instanz den Eintrag „ <code translate="no">minio.rootPath</code> “ vor dem Start auf einen eindeutigen Wert für die jeweilige Instanz setzen.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Wie gehe ich mit der Fehlermeldung „ <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> “ um?</h4><p>Die Fehlermeldung „ <code translate="no">Illegal uri [example.db]</code> “ weist darauf hin, dass Sie versuchen, eine Verbindung zu Milvus Lite mit einer älteren Version von PyMilvus herzustellen, die diesen Verbindungstyp nicht unterstützt. Um dieses Problem zu beheben, aktualisieren Sie Ihre PyMilvus-Installation auf mindestens Version 2.4.2, die die Unterstützung für die Verbindung zu Milvus Lite enthält.</p>
<p>Sie können PyMilvus mit dem folgenden Befehl aktualisieren:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Warum erhalte ich weniger Ergebnisse als die in meiner Suche/Abfrage festgelegte Anzahl „ <code translate="no">limit</code> “?</h4><p>Es gibt mehrere Gründe, warum Sie möglicherweise weniger Ergebnisse erhalten als die von Ihnen angegebene „ <code translate="no">limit</code> “:</p>
<ul>
<li><p><strong>Begrenzte Datenmenge</strong>: Die Sammlung enthält möglicherweise nicht genügend Entitäten, um das von Ihnen angeforderte Limit zu erfüllen. Wenn die Gesamtzahl der Entitäten in der Sammlung unter dem Limit liegt, erhalten Sie naturgemäß weniger Ergebnisse.</p></li>
<li><p><strong>Doppelte Primärschlüssel</strong>: Such- oder Abfrageergebnisse können weniger eindeutige Primärschlüssel enthalten als angefordert, wenn sich mehrere Entitäten einen Schlüssel teilen. Siehe <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">„Wie identifiziere ich Entitäten mit doppelten Primärschlüsseln?</a>“.</p></li>
<li><p><strong>Unzureichende Übereinstimmungen</strong>: Ihre Suchfilterausdrücke sind möglicherweise zu streng, was dazu führt, dass weniger Entitäten den Ähnlichkeitsschwellenwert erfüllen. Wenn die für die Suche festgelegten Bedingungen zu restriktiv sind, werden nicht genügend Entitäten gefunden, was zu weniger Ergebnissen als erwartet führt.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Wie identifiziere ich Entitäten mit doppelten Primärschlüsseln?</h4><p>Bei Abfrage- und Vektorsuchergebnissen können Entitäten ausgelassen werden, die sich einen Primärschlüssel teilen. Auch wenn Sie das Suchlimit erhöhen oder die Abfrageergebnisse mit einem Abfrage-Iterator durchblättern, können doppelte Datensätze dennoch übersehen werden.</p>
<p>Verwenden Sie für eine sammlungsweite Überprüfung einen kompatiblen <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus-Spark-Connector</a>. Testen Sie zunächst den Scan mit derselben Milvus-Version, Connector-Version und Speicherkonfiguration. Fügen Sie zwei Zeilen ein, die denselben Primärschlüssel haben und sich in einem anderen Feld unterscheiden, und überprüfen Sie, ob der Scan beide Zeilen zurückgibt.</p>
<p>Scannen Sie die Zielsammlung in ein Spark-DataFrame. Gruppieren Sie die Zeilen nach Primärschlüssel, behalten Sie die Schlüssel mit einer Häufigkeit von mehr als eins bei und führen Sie diese Schlüssel wieder mit demselben DataFrame zusammen, um die übereinstimmenden Zeilen abzurufen. Wenn Sie nicht überprüfen können, ob der Scan die Datensätze abdeckt, die Sie prüfen möchten, behandeln Sie die Ergebnisse als unvollständige Bestandsaufnahme.</p>
<p>Beispiele für die Integration finden Sie unter <a href="/docs/de/v2.6.x/integrate_with_spark.md">„Apache Spark mit Milvus verwenden</a>“.</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. Was ist die Ursache hierfür und wie lässt sich das Problem beheben?</h4><p>Dieser Fehler tritt auf, wenn Sie versuchen, Milvus Lite auf einer Windows-Plattform zu verwenden. Milvus Lite ist in erster Linie für Linux-Umgebungen konzipiert und bietet möglicherweise keine native Unterstützung für Windows.</p>
<p>Die Lösung besteht darin, eine Linux-Umgebung zu verwenden:</p>
<ul>
<li>Verwenden Sie ein Linux-basiertes Betriebssystem oder eine virtuelle Maschine, um Milvus Lite auszuführen.</li>
<li>Dieser Ansatz gewährleistet die Kompatibilität mit den Abhängigkeiten und Funktionen der Bibliothek.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Was sind die Fehler „Länge überschreitet maximale Länge“ in Milvus, und wie lassen sie sich verstehen und beheben?</h4><p>Fehler vom Typ „Länge überschreitet maximale Länge“ in Milvus treten auf, wenn die Größe eines Datenelements die maximal zulässige Größe für eine Sammlung oder ein Feld überschreitet. Hier sind einige Beispiele und Erläuterungen:</p>
<ul>
<li><p>Fehler im JSON-Feld: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Fehler bei der Zeichenfolgenlänge: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Fehler im VarChar-Feld: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>So verstehen und beheben Sie diese Fehler:</p>
<ul>
<li>Beachten Sie, dass „ <code translate="no">len(str)</code> “ in Python die Anzahl der Zeichen angibt, nicht die Größe in Byte.</li>
<li>Verwenden Sie bei stringbasierten Datentypen wie VARCHAR und JSON „ <code translate="no">len(bytes(str, encoding='utf-8'))</code> “, um die tatsächliche Größe in Byte zu ermitteln – genau diese Größe verwendet Milvus für „max-length“.</li>
</ul>
<p>Beispiel in Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. Was ist die Ursache dafür und wie lässt sich das Problem beheben?</h4><p>Dieser Fehler weist darauf hin, dass Sie versuchen, eine Verbindung zu Milvus Lite mit einer älteren Version von pymilvus herzustellen, die dies nicht unterstützt. Um das Problem zu beheben, aktualisieren Sie Ihre pymilvus-Installation auf mindestens Version 2.4.2. Diese Version unterstützt die Verbindung zu Milvus Lite. Verwenden Sie zum Aktualisieren den folgenden Befehl:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Haben Sie noch Fragen?</h4><p>Dann können Sie:</p>
<ul>
<li>Schauen Sie sich <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> auf GitHub an. Stellen Sie gerne Fragen, tauschen Sie Ideen aus und helfen Sie anderen.</li>
<li>Treten Sie unserem <a href="https://discuss.milvus.io/">Milvus-Forum</a> oder <a href="https://discord.com/invite/8uyFbECzPX">unserem Discord-Kanal</a> bei, um Unterstützung zu erhalten und sich mit unserer Open-Source-Community auszutauschen.</li>
</ul>
