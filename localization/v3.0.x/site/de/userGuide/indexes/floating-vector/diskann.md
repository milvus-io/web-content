---
id: diskann.md
title: DISKANN
summary: >-
  In groß angelegten Szenarien, in denen Datensätze Milliarden oder sogar
  Billionen von Vektoren umfassen können, können herkömmliche
  In-Memory-Indizierungsmethoden (z. B. HNSW, IVF_FLAT) aufgrund von
  Speicherbeschränkungen oft nicht mithalten. DISKANN bietet einen
  festplattenbasierten Ansatz, der diese Herausforderungen bewältigt, indem er
  eine hohe Suchgenauigkeit und -geschwindigkeit gewährleistet, selbst wenn die
  Größe des Datensatzes den verfügbaren Arbeitsspeicher übersteigt.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>In groß angelegten Szenarien, in denen Datensätze Milliarden oder sogar Billionen von Vektoren umfassen können, können herkömmliche In-Memory-Indizierungsmethoden (z. B. <a href="/docs/de/hnsw.md">HNSW</a>, <a href="/docs/de/ivf-flat.md">IVF_FLAT</a>) aufgrund von Speicherbeschränkungen oft nicht mithalten. <strong>DISKANN</strong> bietet einen festplattenbasierten Ansatz, der diese Herausforderungen bewältigt, indem er eine hohe Suchgenauigkeit und -geschwindigkeit gewährleistet, selbst wenn die Größe des Datensatzes den verfügbaren Arbeitsspeicher übersteigt.</p>
<h2 id="Overview" class="common-anchor-header">Überblick<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>DISKANN</strong> kombiniert zwei Schlüsseltechniken für die effiziente Vektorsuche:</p>
<ul>
<li><p><strong>Vamana Graph</strong> – Ein <strong>festplattenbasierter</strong>, <strong>graphbasierter</strong> Index, der Datenpunkte (oder Vektoren) miteinander verknüpft, um eine effiziente Navigation während der Suche zu ermöglichen.</p></li>
<li><p><strong>Produktquantisierung (PQ)</strong> – Eine <strong>In-Memory-Komprimierungsmethode</strong>, die die Größe von Vektoren reduziert und so schnelle, approximative Abstandsberechnungen zwischen Vektoren ermöglicht.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Indexaufbau<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Vamana-Graph</h4><p>Der Vamana-Graph ist das Herzstück der festplattenbasierten Strategie von DISKANN. Er kann sehr große Datensätze verarbeiten, da er während oder nach der Erstellung nicht vollständig im Arbeitsspeicher liegen muss.</p>
<p>Die folgende Abbildung zeigt, wie ein Vamana-Graph aufgebaut wird.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Anfängliche zufällige Verbindungen:</strong> Jeder Datenpunkt (Vektor) wird als Knoten im Graphen dargestellt. Diese Knoten sind anfangs zufällig miteinander verbunden und bilden ein dichtes Netzwerk. In der Regel verfügt ein Knoten zu Beginn über etwa 500 Kanten (oder Verbindungen), um eine umfassende Konnektivität zu gewährleisten.</p></li>
<li><p><strong>Verfeinerung zur Effizienzsteigerung:</strong> Der anfängliche Zufallsgraph durchläuft einen Optimierungsprozess, um ihn für die Suche effizienter zu machen. Dies umfasst zwei wesentliche Schritte:</p>
<ul>
<li><p><strong>Entfernen redundanter Kanten:</strong> Der Algorithmus verwirft unnötige Verbindungen auf der Grundlage der Abstände zwischen den Knoten. Dieser Schritt priorisiert Kanten höherer Qualität.</p>
<p>Der Parameter „ <code translate="no">max_degree</code> “ begrenzt die maximale Anzahl an Kanten pro Knoten. Ein höherer Wert für „ <code translate="no">max_degree</code> “ führt zu einem dichteren Graphen, wodurch potenziell relevantere Nachbarn gefunden werden (höherer Recall), aber auch der Speicherbedarf und die Suchzeit steigen.</p></li>
<li><p><strong>Hinzufügen strategischer Abkürzungen:</strong> Vamana führt Kanten mit großer Reichweite ein, die Datenpunkte verbinden, die im Vektorraum weit voneinander entfernt sind. Diese Abkürzungen ermöglichen es der Suche, schnell durch den Graphen zu springen, dabei Zwischenknoten zu umgehen und die Navigation erheblich zu beschleunigen.</p>
<p>Der Parameter „ <code translate="no">search_list_size</code> “ bestimmt den Umfang des Graphverfeinerungsprozesses. Ein höherer „ <code translate="no">search_list_size</code> “-Wert erweitert die Suche nach Nachbarn während der Konstruktion und kann die endgültige Genauigkeit verbessern, erhöht jedoch die Zeit für den Indexaufbau.</p></li>
</ul></li>
</ol>
<p>Weitere Informationen zur Parameteroptimierung finden Sie unter <a href="/docs/de/diskann.md#DISKANN-params">„DISKANN-Parameter</a>“.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN verwendet <strong>PQ</strong>, um hochdimensionale Vektoren in kleinere Darstellungen (<strong>PQ-Codes</strong>) zu komprimieren, die im Arbeitsspeicher gespeichert werden, um schnelle ungefähre Abstandsberechnungen zu ermöglichen.</p>
<p>Der Parameter „ <code translate="no">pq_code_budget_gb_ratio</code> “ steuert den für die Speicherung dieser PQ-Codes reservierten Speicherbedarf. Er stellt das Verhältnis zwischen der Gesamtgröße der Vektoren (in Gigabyte) und dem für die Speicherung der PQ-Codes zugewiesenen Speicherplatz dar. Das tatsächliche PQ-Code-Budget (in Gigabyte) lässt sich mit folgender Formel berechnen:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>wobei:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> die Gesamtgröße der Vektoren (in Gigabyte) ist.</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> ein benutzerdefiniertes Verhältnis ist, das den Anteil der Gesamtdatengröße darstellt, der für PQ-Codes reserviert ist. Dieser Parameter ermöglicht einen Kompromiss zwischen Suchgenauigkeit und Speicherressourcen. Weitere Informationen zur Parameteroptimierung finden Sie unter <a href="/docs/de/diskann.md#Configure-DISKANN">DISKANN-Konfigurationen</a>.</p></li>
</ul>
<p>Technische Details zur zugrunde liegenden PQ-Methode finden Sie unter <a href="/docs/de/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h3 id="Search-process" class="common-anchor-header">Suchvorgang<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Sobald der Index (der Vamana-Graph auf der Festplatte und die PQ-Codes im Arbeitsspeicher) erstellt ist, führt DISKANN ANN-Suchen wie folgt durch:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Abfrage und Einstiegspunkt:</strong> Ein Abfragevektor wird bereitgestellt, um dessen nächste Nachbarn zu lokalisieren. DISKANN beginnt an einem ausgewählten Einstiegspunkt im Vamana-Graphen, häufig einem Knoten in der Nähe des globalen Schwerpunkts des Datensatzes. Der globale Schwerpunkt stellt den Durchschnitt aller Vektoren dar, was dazu beiträgt, die Durchquerungsdistanz durch den Graphen zu minimieren, um die gewünschten Nachbarn zu finden.</p></li>
<li><p><strong>Erkundung der Nachbarschaft:</strong> Der Algorithmus sammelt potenzielle Nachbar-Kandidaten (rote Kreise in der Abbildung) aus den Kanten des aktuellen Knotens und nutzt dabei PQ-Codes im Arbeitsspeicher, um die Abstände zwischen diesen Kandidaten und dem Abfragevektor zu approximieren. Diese potenziellen Nachbar-Kandidaten sind die Knoten, die über Kanten im Vamana-Graphen direkt mit dem ausgewählten Einstiegspunkt verbunden sind.</p></li>
<li><p><strong>Auswahl von Knoten für die genaue Entfernungsberechnung:</strong> Aus den Näherungsergebnissen wird eine Teilmenge der vielversprechendsten Nachbarn (grüne Kreise in der Abbildung) ausgewählt, um präzise Entfernungsberechnungen unter Verwendung ihrer ursprünglichen, unkomprimierten Vektoren durchzuführen. Dies erfordert das Einlesen von Daten von der Festplatte, was zeitaufwändig sein kann. DISKANN verwendet zwei Parameter, um dieses empfindliche Gleichgewicht zwischen Genauigkeit und Geschwindigkeit zu steuern:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Ein Verhältnis, das die Breite der Suche steuert und bestimmt, wie viele potenzielle Nachbarn parallel ausgewählt werden, um deren Nachbarn zu erkunden. Ein größerer „ <code translate="no">beam_width_ratio</code> “ führt zu einer breiteren Erkundung, was potenziell zu höherer Genauigkeit führt, aber auch den Rechenaufwand und die Festplatten-E/A erhöht. Die „Beam-Breite“ bzw. die Anzahl der ausgewählten Knoten wird anhand der folgenden Formel bestimmt: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: Der Anteil des Speichers, der für das Zwischenspeichern häufig abgerufener Festplattendaten reserviert ist. Dieses Zwischenspeichern trägt dazu bei, die Festplatten-E/A zu minimieren, wodurch wiederholte Suchen schneller werden, da sich die Daten bereits im Speicher befinden.</p></li>
</ul>
<p>Weitere Informationen zur Parameteroptimierung finden Sie unter <a href="/docs/de/diskann.md#Configure-DISKANN">DISKANN-Konfigurationen</a>.</p></li>
<li><p><strong>Iterative Suche:</strong> Die Suche verfeinert die Menge der Kandidaten iterativ, indem sie wiederholt ungefähre Auswertungen (unter Verwendung von PQ) durchführt, gefolgt von präzisen Überprüfungen (unter Verwendung der Originalvektoren von der Festplatte), bis eine ausreichende Anzahl von Nachbarn gefunden wurde.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">DISKANN in Milvus aktivieren<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Standardmäßig ist <strong>DISKANN</strong> in Milvus deaktiviert, um bei Datensätzen, die problemlos in den Arbeitsspeicher passen, die Geschwindigkeit der In-Memory-Indizes zu priorisieren. Wenn Sie jedoch mit sehr großen Datensätzen arbeiten oder die Skalierbarkeit und SSD-Optimierung <strong>von DISKANN</strong> nutzen möchten, können Sie es ganz einfach aktivieren.</p>
<p>So aktivieren Sie DISKANN in Milvus:</p>
<ol>
<li><p><strong>Aktualisieren Sie die Milvus-Konfigurationsdatei</strong></p>
<ol>
<li><p>Suchen Sie Ihre Milvus-Konfigurationsdatei<strong>.</strong> (Einzelheiten zum Auffinden dieser Datei finden Sie in der Milvus-Dokumentation unter „Konfiguration“.)</p></li>
<li><p>Suchen Sie den Parameter „ <code translate="no">queryNode.enableDisk</code> “ und setzen Sie dessen Wert auf „ <code translate="no">true</code> “:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Speicher für DISKANN optimieren</strong></p></li>
</ol>
<p>Um die beste Leistung mit DISKANN zu gewährleisten, wird empfohlen, Ihre Milvus-Daten auf einer schnellen NVMe-SSD zu speichern. So gehen Sie dabei sowohl bei Milvus-Standalone- als auch bei Cluster-Bereitstellungen vor:</p>
<ul>
<li><p><strong>Milvus Standalone</strong></p>
<ul>
<li><p>Hängen Sie das Milvus-Datenverzeichnis innerhalb des Milvus-Containers auf einer NVMe-SSD ein. Dies können Sie in der Datei „ <code translate="no">docker-compose.yml</code> “ oder mithilfe anderer Container-Management-Tools vornehmen.</p></li>
<li><p>Wenn Ihre NVMe-SSD beispielsweise unter „ <code translate="no">/mnt/nvme</code> “ eingebunden ist, würden Sie den Abschnitt „ <code translate="no">volumes</code>“ in Ihrer Datei „ <code translate="no">docker-compose.yml</code> “ wie folgt anpassen:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Milvus-Cluster</strong></p>
<ul>
<li><p>Mounten Sie das Milvus-Datenverzeichnis in den Containern „QueryNode“ und „IndexNode“ auf eine NVMe-SSD. Dies können Sie über Ihre Container-Orchestrierung einrichten.</p></li>
<li><p>Indem Sie die Daten auf beiden Knotentypen auf einer NVMe-SSD einbinden, stellen Sie schnelle Lese- und Schreibgeschwindigkeiten sowohl für Such- als auch für Indizierungsvorgänge sicher.</p></li>
</ul></li>
</ul>
<p>Nachdem Sie diese Änderungen vorgenommen haben, starten Sie Ihre Milvus-Instanz neu, damit die Einstellungen wirksam werden. Nun nutzt Milvus die Funktionen von DISKANN zur Verarbeitung großer Datensätze und ermöglicht so eine effiziente und skalierbare Vektorsuche.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">DISKANN konfigurieren<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>DISKANN-bezogene Parameter können ausschließlich über Ihre Milvus-Konfigurationsdatei (<code translate="no">milvus.yaml</code>) konfiguriert werden:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Einzelheiten zu den Parameterbeschreibungen finden Sie unter <a href="/docs/de/diskann.md#DISKANN-params">„DISKANN-Parameter</a>“.</p>
<h2 id="DISKANN-params" class="common-anchor-header">DISKANN-Parameter<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Durch die Feinabstimmung der DISKANN-Parameter können Sie das Verhalten an Ihren spezifischen Datensatz und Ihre Such-Workload anpassen und so das richtige Gleichgewicht zwischen Geschwindigkeit, Genauigkeit und Speicherverbrauch finden.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parameter für die Indexerstellung<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Diese Parameter beeinflussen, wie der DISKANN-Index aufgebaut wird. Ihre Anpassung kann sich auf die Indexgröße, die Erstellungszeit und die Suchqualität auswirken.</p>
<div class="alert note">
<p>Alle in der folgenden Liste aufgeführten Parameter für den Indexaufbau können ausschließlich über Ihre Milvus-Konfigurationsdatei (<code translate="no">milvus.yaml</code>) konfiguriert werden.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Empfehlung zur Optimierung</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Steuert die maximale Anzahl von Verbindungen (Kanten), die jeder Datenpunkt im Vamana-Diagramm haben kann.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [1, 512]</p>
<p><strong>Standardwert</strong>: <code translate="no">56</code></p></td>
     <td><p>Höhere Werte erzeugen dichtere Graphen, was möglicherweise den Recall erhöht (Finden relevanterer Ergebnisse), aber auch den Speicherbedarf und die Erstellungszeit erhöht. 
 In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Während der Indexerstellung definiert dieser Parameter die Größe des Kandidatenpools, der bei der Suche nach den nächsten Nachbarn für jeden Knoten verwendet wird. Für jeden Knoten, der dem Graphen hinzugefügt wird, führt der Algorithmus eine Liste der <code translate="no">search_list_size</code> bisher besten Kandidaten. Die Suche nach Nachbarn wird beendet, sobald diese Liste nicht mehr verbessert werden kann. Aus diesem endgültigen Kandidatenpool werden die Knoten mit den höchsten Werten <code translate="no">max_degree</code> ausgewählt, um die endgültigen Kanten zu bilden.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [1, <em>int_max</em>]</p>
<p><strong>Standardwert</strong>: <code translate="no">100</code></p></td>
     <td><p>Ein größerer Wert für ` <code translate="no">search_list_size</code> ` erhöht die Wahrscheinlichkeit, für jeden Knoten die tatsächlich nächsten Nachbarn zu finden, was zu einem qualitativ hochwertigeren Graphen und einer besseren Suchleistung (Recall) führen kann. Dies geht jedoch mit einer deutlich längeren Indexerstellungszeit einher. Der Wert sollte immer größer oder gleich ` <code translate="no">max_degree</code>` sein.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Steuert die Menge an Speicher, die während der Indexerstellung für das Zwischenspeichern häufig aufgerufener Teile des Graphen zugewiesen wird.</p></td>
     <td><p><strong>Typ</strong>: Float
 <strong>Bereich</strong>: [0,0; 0,3)</p>
<p><strong>Standardwert</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Ein höherer Wert weist mehr Speicher für das Caching zu, wodurch die Festplatten-E/A deutlich reduziert wird, jedoch mehr Systemspeicher verbraucht wird. Ein niedrigerer Wert verwendet weniger Speicher für das Caching, was möglicherweise den Bedarf an Festplattenzugriffen erhöht.
In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [0,0; 0,3).</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Steuert die Größe der PQ-Codes (komprimierte Darstellungen von Datenpunkten) im Vergleich zur Größe der unkomprimierten Daten.</p></td>
     <td><p><strong>Typ</strong>: Float
 <strong>Bereich</strong>: (0,0; 0,25]</p>
<p><strong>Standardwert</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Ein höheres Verhältnis führt zu genaueren Suchergebnissen, da ein größerer Anteil des Speichers für PQ-Codes zugewiesen wird, wodurch effektiv mehr Informationen über die ursprünglichen Vektoren gespeichert werden. Dies erfordert jedoch mehr Speicher, was die Kapazität für die Verarbeitung großer Datensätze einschränkt.
 Ein niedrigeres Verhältnis reduziert den Speicherbedarf, geht jedoch möglicherweise zu Lasten der Genauigkeit, da kleinere PQ-Codes weniger Informationen enthalten. Dieser Ansatz eignet sich für Szenarien, in denen Speicherbeschränkungen eine Rolle spielen, und ermöglicht unter Umständen die Indizierung größerer Datensätze.</p>
<p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: (0,0625, 0,25]</p></td>
   </tr>
</table>
<h3 id="Index-specific-search-params" class="common-anchor-header">Indexspezifische Suchparameter<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Diese Parameter beeinflussen, wie DISKANN Suchvorgänge durchführt. Ihre Anpassung kann sich auf Suchgeschwindigkeit, Latenz und Ressourcenverbrauch auswirken.</p>
<div class="alert note">
<p>Die in der folgenden Liste aufgeführten „ <code translate="no">BeamWidthRatio</code> “ können nur über Ihre Milvus-Konfigurationsdatei (<code translate="no">milvus.yaml</code>) konfiguriert werden.</p>
<p>Die in der folgenden Liste aufgeführten „ <code translate="no">search_list</code> “ können ausschließlich in den Suchparametern des SDK konfiguriert werden.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Empfehlung zur Optimierung</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Steuert den Grad der Parallelität während der Suche, indem die maximale Anzahl paralleler Festplatten-E/A-Anforderungen im Verhältnis zur Anzahl der verfügbaren CPU-Kerne festgelegt wird.</p></td>
     <td><p><strong>Typ</strong>: Float
 <strong>Bereich</strong>: [1, max(128 / Anzahl der CPUs, 16)]</p>
<p><strong>Standardwert</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Höhere Werte erhöhen die Parallelität, was die Suche auf Systemen mit leistungsstarken CPUs und SSDs beschleunigen kann. Eine zu hohe Einstellung kann jedoch zu übermäßigen Ressourcenkonflikten führen.
 In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [1,0; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Während eines Suchvorgangs bestimmt dieser Parameter die Größe des Kandidatenpools, den der Algorithmus beim Durchlaufen des Graphen verwaltet. Ein größerer Wert erhöht die Wahrscheinlichkeit, die tatsächlich nächsten Nachbarn zu finden (höhere Recall-Rate), erhöht jedoch auch die Suchlatenz.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [1, <em>int_max</em>]</p>
<p><strong>Standardwert</strong>: <code translate="no">100</code></p></td>
     <td><p>Um ein gutes Gleichgewicht zwischen Leistung und Genauigkeit zu erreichen, wird empfohlen, diesen Wert auf die Anzahl der Ergebnisse (top_k) zu setzen, die Sie abrufen möchten, oder etwas darüber.</p></td>
   </tr>
</table>
