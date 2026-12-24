---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQ ist ein festplattenbasierter Vektorindex, der DISKANN erweitert, um
  Datensätze im Milliardenbereich zu verarbeiten, ohne die RAM-Grenzen zu
  überschreiten. Im Gegensatz zu DISKANN, das komprimierte Vektoren im
  Arbeitsspeicher hält, speichert AISAQ alle Daten auf der Festplatte – und
  bietet dabei zwei Modi, um Leistung und Speicherkosten in Einklang zu bringen.
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQ ist ein festplattenbasierter Vektorindex, der <a href="/docs/de/diskann.md">DISKANN</a> erweitert, um Datensätze im Milliardenbereich mit minimalem DRAM-Speicherbedarf zu verarbeiten.</p>
<p>Im Gegensatz zu DISKANN, das komprimierte Vektoren im Arbeitsspeicher hält, basiert AISAQ auf einer „Near-Zero-DRAM-Architektur“, was bedeutet, dass alle Datenstrukturen auf SSDs gespeichert werden.</p>
<p>AISAQ ermöglicht den Betrieb von Datenbanken in extrem großem Maßstab unter Verwendung von Standardservern und bietet gleichzeitig Betriebsmodi, um Leistung und Speicherkosten in Einklang zu bringen.</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">So funktioniert AISAQ<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Das obige Diagramm vergleicht die Speicherlayouts von <strong>DISKANN</strong>, <strong>AISAQ-Performance</strong> und <strong>AISAQ-Scale</strong> und zeigt, wie Daten (Rohvektoren, Kantenlisten und PQ-Codes) zwischen RAM und Festplatte verteilt sind.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ vs. DISKANN</span>
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">Grundlagen: DISKANN im Überblick<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>Bei DISKANN werden die Rohvektoren und Kantenlisten auf der Festplatte gespeichert, während PQ-komprimierte Vektoren im Arbeitsspeicher (DRAM) gehalten werden.</p>
<p>Wenn DISKANN einen Knoten durchläuft (z. B. <em>Vektor 0</em>):</p>
<ul>
<li><p>Lädt es den Rohvektor (<strong>raw_vector_0</strong>) und dessen Kantenliste (<strong>edgelist_0</strong>) von der Festplatte.</p></li>
<li><p>Die Kantenliste gibt an, welche Nachbarn als Nächstes besucht werden sollen (in diesem Beispiel die Knoten 2, 3 und 5).</p></li>
<li><p>Der Rohvektor wird verwendet, um den genauen Abstand zum Abfragevektor für die Rangfolge zu berechnen.</p></li>
<li><p>Die PQ-Daten im Speicher werden für eine ungefähre Abstandsfilterung verwendet, um die nächste Durchquerung zu steuern.</p></li>
</ul>
<p>Da die PQ-Daten bereits im DRAM zwischengespeichert sind, erfordert jeder Knotenbesuch nur einen Festplatten-I/O-Vorgang, wodurch eine hohe Abfragegeschwindigkeit bei moderatem Speicherverbrauch erreicht wird.</p>
<p>Eine ausführliche Erläuterung dieser Komponenten und Parameter finden Sie unter <a href="/docs/de/diskann.md">DISKANN</a>.</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">AISAQ-Betriebsmodi<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ bietet zwei Betriebsmodi für zwei unterschiedliche Anwendungsfälle:</p>
<p>Leistungsmodus: optimiert für Anwendungen, die geringe Latenz und hohen Durchsatz in großem Maßstab erfordern, wie beispielsweise die semantische Online-Suche.</p>
<p>Skalierungsmodus: Optimiert für Anwendungen mit weniger strengen Latenzanforderungen, wie z. B. RAG und die Offline-Semantiksuche, und ermöglicht gleichzeitig eine kosteneffiziente Erweiterung von Datensätzen auf extrem große Größenordnungen.</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">AISAQ-Performance-Modus</h4><p><strong>Der AISAQ-Leistungsmodus</strong> erreicht einen „nahezu null DRAM-Speicherbedarf“, indem PQ-Daten vom Arbeitsspeicher auf die Festplatte verschoben werden, während durch Datenkolokation und Redundanz niedrige IOPS-Werte aufrechterhalten werden.</p>
<ul>
<li><p>Der Rohvektor jedes Knotens, die Kantenliste und die PQ-Daten seiner Nachbarn werden gemeinsam auf der Festplatte gespeichert.</p></li>
<li><p>Dieses Layout stellt sicher, dass der Zugriff auf einen Knoten (z. B. Vektor 0) weiterhin nur einen einzigen Festplatten-I/O-Vorgang erfordert.</p></li>
<li><p>Da PQ-Daten redundant in der Nähe mehrerer Knoten gespeichert werden, nimmt die Größe der Indexdatei erheblich zu und beansprucht mehr Festplattenspeicher.</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">AISAQ-Scale-Modus</h4><p><strong>AISAQ-Scale</strong> konzentriert sich darauf, den Speicherplatzbedarf zu reduzieren und gleichzeitig die Leistungsanforderungen der Zielanwendungen zu erfüllen.</p>
<p>In diesem Modus:</p>
<ul>
<li><p>werden PQ-Daten separat auf der Festplatte gespeichert, ohne Redundanz.</p></li>
<li><p>Dieses Design minimiert die Indexgröße, führt jedoch zu mehr E/A-Vorgängen während der Graphdurchquerung.</p></li>
<li><p>Um den IOPS-Overhead zu verringern, führt AISAQ zwei Optimierungen ein:</p>
<ul>
<li><p>Einen Neuordnungsalgorithmus, der PQ-Vektoren nach Priorität sortiert, um die Datenlokalität zu verbessern.</p></li>
<li><p>Einen PQ-Cache im DRAM (pq_read_page_cache_size), der häufig abgerufene PQ-Daten zwischenspeichert.</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">Beispielkonfiguration<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">AISAQ-Parameter<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ übernimmt einige Parameter von DISKANN – „ <code translate="no">max_degree</code> “, „ <code translate="no">search_list_size</code> “ und „ <code translate="no">pq_code_budget_gb_ratio</code> “.</p>
<p>Im Gegensatz zu DiskANN unterstützt AISAQ nur die PQ-Navigation und nicht den von DiskANN angebotenen RABITQ-Navigations-Codec.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parameter zur Indexerstellung<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Diese Parameter beeinflussen, wie der AISAQ-Index aufgebaut wird. Ihre Anpassung kann sich auf die Indexgröße, die Erstellungszeit und die Suchqualität auswirken.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Empfehlung zur Optimierung</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>Steuert die maximale Anzahl an Verbindungen (Kanten), die jeder Datenpunkt im Vamana-Graphen haben kann.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, 512]</p><p><strong>Standardwert</strong>: <code translate="no">56</code></p></td>
     <td><p>Höhere Werte erzeugen dichtere Graphen, was möglicherweise den Recall erhöht (mehr relevante Ergebnisse), aber auch den Speicherbedarf und die Erstellungszeit erhöht. In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [10, 100].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>Während der Indexerstellung definiert dieser Parameter die Größe des Kandidatenpools, der bei der Suche nach den nächsten Nachbarn für jeden Knoten verwendet wird. Für jeden Knoten, der dem Graphen hinzugefügt wird, führt der Algorithmus eine Liste der search_list_size besten bisher gefundenen Kandidaten. Die Suche nach Nachbarn wird beendet, sobald diese Liste nicht mehr verbessert werden kann. Aus diesem endgültigen Kandidatenpool werden die Knoten mit dem höchsten max_degree ausgewählt, um die endgültigen Kanten zu bilden.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, 512]</p><p><strong>Standardwert</strong>: <code translate="no">100</code></p></td>
     <td><p>Ein größerer Wert für `search_list_size` erhöht die Wahrscheinlichkeit, die tatsächlich nächsten Nachbarn für jeden Knoten zu finden, was zu einem qualitativ hochwertigeren Graphen und einer besseren Suchleistung (Recall) führen kann. Dies geht jedoch mit einer deutlich längeren Indexerstellungszeit einher. Der Wert sollte immer größer oder gleich `max_degree` sein.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>Anzahl der pro Indexknoten inline gespeicherten PQ-Vektoren (werden beim Zugriff auf den Knoten gelesen, um die E/A-Last zu reduzieren)</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [0, <em>max_degree</em>]</p><p><strong>Standardwert</strong>: <code translate="no">-1</code></p></td>
     <td><p>Höhere Werte für „ <code translate="no">inline_pq</code> “ verbessern die Leistung, erhöhen jedoch den Speicherplatzbedarf.</p><p>Setzen Sie „ <code translate="no">inline_pq</code> “ auf 0 für AISAQ im Skalierungsmodus.</p><p>Setzen Sie „ <code translate="no">inline_pq</code> “ auf -1, um ungenutzten Speicherplatz im Index automatisch mit PQ-Vektoren zu füllen und so AISAQ im Skalierungsmodus weiter zu optimieren.</p><p>Setzen Sie „ <code translate="no">inline_pq</code> “ auf<em>„max_degree</em> “ für AISAQ im Leistungsmodus.</p><p><code translate="no">inline_pq</code> Einstellungen zwischen 0 und <em>`max_degree</em> ` ermöglichen ein einstellbares Gleichgewicht zwischen Leistung und Speicherplatzverbrauch.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>Ordnen Sie die Datenstruktur der PQ-Vektoren neu an, um die Datenlokalität zu verbessern und Festplattenzugriffe während der Suche zu reduzieren (wird im Leistungsmodus ignoriert).</p></td>
     <td><p><strong>Typ</strong>: Boolesch</p><p><strong>Bereich</strong>: [true, false]</p><p><strong>Standardwert</strong>: <code translate="no">true</code></p></td>
     <td><p>Wenn „true“, werden die E/A-Vorgänge während der Suche reduziert, wobei nur ein geringfügiger Anstieg des Speicherbedarfs und der Indexerstellungszeit auftritt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>Anzahl der in Frage kommenden Einstiegspunkte zur Optimierung der Auswahl des Such-Einstiegspunkts.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [0, 1000]</p><p><strong>Standardwert</strong>: <code translate="no">100</code></p></td>
     <td><p>Hohe Werte können die Suchzeit verkürzen, indem die Suche von einem näher gelegenen Einstiegspunkt aus gestartet wird.</p><p>Legen Sie für große Segmente höhere Werte fest (z. B. für Vektoren ab 10 Mio. den Wert 1000 verwenden).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>Steuert die Größe der PQ-Codes (komprimierte Darstellungen von Datenpunkten) im Vergleich zur Größe der unkomprimierten Daten.</p></td>
     <td><p><strong>Typ</strong>: Float</p><p><strong>Bereich</strong>: (0,0; 0,25]</p><p><strong>Standardwert</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Ein höheres Verhältnis führt zu genaueren Suchergebnissen, da effektiv mehr Informationen über die ursprünglichen Vektoren gespeichert werden, erhöht jedoch die Rechenkomplexität während der Suche.</p><p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: (0,0417, 0,25].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>Steuert die Größe der PQ-Codes der im Index gespeicherten hochpräzisen Vektoren (die für die Neureihung verwendet werden) im Vergleich zur Größe der unkomprimierten Daten.</p></td>
     <td><p><strong>Typ</strong>: Float</p><p><strong>Bereich</strong>: [0, 0,25]</p><p><strong>Standardwert</strong>: <code translate="no">0.25</code></p></td>
     <td><p>Mit dem Standardwert von 0,25 werden Vektoren auf 25 % ihrer ursprünglichen Größe quantisiert (4-fache Komprimierung), wodurch der Speicherplatzbedarf auf der Festplatte bei relativ geringen Einbußen bei der Genauigkeit reduziert wird.</p><p>Setzen Sie den Wert auf 0, um Vektoren mit voller Genauigkeit im Festplattenindex für die Neureihung zu speichern. Ein höherer Wert bietet eine höhere Wiederauffindungsrate, erhöht jedoch den Festplattenspeicherbedarf.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>Cache-Größe der PQ-Vektoren im DRAM (Bytes). Der PQ-Vektor-Cache wird beim Laden des Index geladen und während der Suche verwendet, um die Anzahl der E/A-Vorgänge zu reduzieren (wird im Leistungsmodus ignoriert).</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [0, 1073741824]</p><p><strong>Standardwert</strong>: <code translate="no">0</code></p></td>
     <td><p>Ein größerer Cache verbessert die Abfrageleistung, erhöht jedoch den DRAM-Speicherbedarf.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>Die I/O-Engine, die zum Lesen von PQ-Vektoren von der Festplatte verwendet wird. Die Einstellung wird beim Laden des Indexes angewendet.</p></td>
     <td><p><strong>Typ</strong>: Zeichenkette</p><p><strong>Optionen</strong>: „ <code translate="no">aio</code> “, <code translate="no">uring</code></p><p><strong>Standardwert</strong>: <code translate="no">aio</code></p></td>
     <td><p>Behalten Sie den Standardwert bei (<code translate="no">aio</code>). Derzeit ist nur die Standard- <code translate="no">aio</code> -Engine aktiv; „ <code translate="no">uring</code> “ ist für zukünftige Verwendung reserviert.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>Steuert die Menge an DRAM, die für das Zwischenspeichern häufig aufgerufener Indexknoten verwendet wird</p><p>Dieser Cache wird beim Laden des Index geladen und während der Suche verwendet, um die Anzahl der E/A-Vorgänge zu reduzieren.</p></td>
     <td><p><strong>Typ</strong>: Float</p><p><strong>Bereich</strong>: [0,0; 0,3)</p><p><strong>Standardwert</strong>: <code translate="no">0</code></p></td>
     <td><p>Ein höherer Wert weist mehr Speicher für das Caching zu, wodurch die Festplatten-E/A-Vorgänge reduziert werden, jedoch mehr Systemspeicher beansprucht wird. Ein niedrigerer Wert verwendet weniger Speicher für das Caching, was möglicherweise den Bedarf an Festplattenzugriffen erhöht.</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">Parameter für die Indexsuche<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Diese Parameter beeinflussen, wie AISAQ Suchvorgänge durchführt. Ihre Anpassung kann sich auf die Suchgeschwindigkeit, die Latenz und die Ressourcennutzung auswirken.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Empfehlung zur Optimierung</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Während eines Suchvorgangs bestimmt dieser Parameter die Größe des Kandidatenpools, den der Algorithmus beim Durchlaufen des Graphen verwaltet. Ein höherer Wert erhöht die Wahrscheinlichkeit, die tatsächlich nächsten Nachbarn zu finden (höhere Recall-Rate), erhöht jedoch auch die Suchlatenz.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [topk, int32_max]</p><p><strong>Standardwert</strong>: <code translate="no">16</code></p></td>
     <td><p>Um ein gutes Gleichgewicht zwischen Leistung und Genauigkeit zu erreichen, wird empfohlen, diesen Wert auf die Anzahl der Ergebnisse (top_k) zu setzen, die Sie abrufen möchten, oder etwas darüber.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>Steuert den Grad der Parallelität während der Suche, indem die maximale Anzahl paralleler Festplatten-E/A-Anfragen zum Lesen der Indexknoten festgelegt wird.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, 16]</p><p><strong>Standardwert</strong>: <code translate="no">2</code></p></td>
     <td><p>Höhere Werte erhöhen die Parallelität, was die Suche auf Systemen mit leistungsstarken CPUs und SSDs beschleunigen kann. Eine zu hohe Einstellung kann jedoch zu übermäßigen Ressourcenkonflikten führen.</p><p>In den meisten Fällen empfehlen wir, den Wert auf 2 zu setzen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>Steuert den Grad der Parallelität während der Suche, indem die maximale Anzahl paralleler Festplatten-E/A-Anfragen zum Lesen von Gruppen benachbarter PQ-Vektoren festgelegt wird (wird im Leistungsmodus ignoriert).</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, 4] muss &lt;= <em>beamwidth</em> sein</p><p><strong>Standardwert</strong>: <code translate="no">1</code></p></td>
     <td><p>Höhere Werte erhöhen die Parallelität, was die Suche auf Systemen mit leistungsstarken CPUs und SSDs beschleunigen kann. Eine zu hohe Einstellung kann jedoch zu übermäßigen Ressourcenkonflikten führen, da jede benachbarte PQ-Vektorgruppe bis zu max_degree Vektoren enthalten kann.</p><p>In den meisten Fällen empfehlen wir, den Wert auf 1 zu setzen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>Größe des PQ-Lese-Caches im DRAM pro Such-Thread (Bytes). Er speichert häufig aufgerufene Datenseiten, die PQ-Vektoren enthalten (wird im Leistungsmodus ignoriert und gilt nur, wenn „rearrange“ auf „true“ gesetzt ist).</p><p>Der PQ-Lese-Cache-Speicher wird über alle AISAQ-Segmente hinweg wiederverwendet.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [0, 33554432]</p><p><strong>Standardwert</strong>: <code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>Ein größerer Cache verbessert die Abfrageleistung, erhöht jedoch den DRAM-Verbrauch.</p><p>Die empfohlenen Werte reichen von 2 MiB für kleine Segmente (1 Mio. Vektoren) über 5 MiB für mittlere Segmente (50 Mio. Vektoren) bis hin zu 10 MiB für große Segmente (250 Mio. Vektoren).</p></td>
   </tr>
</table>
