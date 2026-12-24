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
<li><p><strong>Produktquantisierung (PQ)</strong> – Eine <strong>In-Memory-Komprimierungsmethode</strong>, die die Größe von Vektoren reduziert und so schnelle, approximative Abstandsberechnungen zwischen Vektoren ermöglicht. Seit Milvus v3.0.6 können Sie für diese In-Memory-Navigationscodes auch RaBitQ wählen; siehe <a href="/docs/de/diskann.md#RaBitQ-navigation-codes">RaBitQ-Navigationscodes</a>.</p></li>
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
<p>Der Parameter „ <code translate="no">search_list_size</code> “ bestimmt den Umfang des Graphverfeinerungsprozesses. Ein höherer Wert für „ <code translate="no">search_list_size</code> “ erweitert die Suche nach Nachbarn während der Konstruktion und kann die endgültige Genauigkeit verbessern, erhöht jedoch die Zeit für den Indexaufbau.</p></li>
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
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">RaBitQ-Navigationscodes</h4><p>Seit Milvus v3.0.6 kann DISKANN anstelle von PQ RaBitQ für die In-Memory-Codes verwenden, die die Graphnavigation bewerten. Setzen Sie „ <code translate="no">quant_type</code> “ in den Index-Erstellungsparametern auf „ <code translate="no">&quot;RABITQ&quot;</code> “; wenn Sie diesen Parameter weglassen, erstellt DISKANN PQ-Navigationscodes.</p>
<p>Die Navigationskodierung wird unabhängig von den auf der SSD gespeicherten komprimierten Vektoren konfiguriert:</p>
<ul>
<li><code translate="no">quant_type</code> und „ <code translate="no">rbq_bits</code> “ steuert ausschließlich die In-Memory-Codes, die zur Schätzung der Abstände zwischen der Abfrage und den Nachbarn beim Durchlaufen des Vamana-Graphen verwendet werden. „ <code translate="no">rbq_bits</code> “ legt die Anzahl der Bits pro Dimension für diese RaBitQ-Codes fest (1 bis 9, standardmäßig „ <code translate="no">1</code> “, wenn der Parameter weggelassen wird).</li>
<li>Die auf der SSD gespeicherten Vektoren bleiben davon unberührt: Sie können für die höchste Genauigkeit bei der endgültigen Bewertung unkomprimiert bleiben oder mit PQ komprimiert werden, um Speicherplatz zu sparen. Während einer Suche verwendet DISKANN die RaBitQ-Navigationscodes, um Kandidaten zu ordnen, und berechnet die Abstände der Endergebnisse zu den von der SSD gelesenen Vektoren neu, sodass die Navigationskodierung keinen Einfluss auf die Genauigkeit der Endbewertung hat.</li>
</ul>
<p>Beispiel für die Erstellung eines DISKANN-Index mit 4-Bit-RaBitQ-Navigationscodes:</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>RaBitQ-Navigationscodes erfordern FP32-Vektoren (<code translate="no">FLOAT_VECTOR</code> -Felder). Die einzigen unterstützten Navigationscodecs sind „ <code translate="no">PQ</code> “ und „ <code translate="no">RABITQ</code> “ (Groß-/Kleinschreibung beachten).</p>
</div>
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
<li><p><code translate="no">beam_width_ratio</code>: Ein Verhältnis, das die Breite der Suche steuert und bestimmt, wie viele potenzielle Nachbarn parallel ausgewählt werden, um deren Nachbarn zu erkunden. Ein größerer „ <code translate="no">beam_width_ratio</code> “ führt zu einer breiteren Erkundung, was potenziell zu höherer Genauigkeit führt, aber auch den Rechenaufwand und die Festplatten-E/A erhöht. Die „Beam-Breite“, also die Anzahl der ausgewählten Knoten, wird anhand der folgenden Formel bestimmt: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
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
    </button></h2><p>Standardmäßig ist <strong>DISKANN</strong> in Milvus deaktiviert, um bei Datensätzen, die problemlos in den Arbeitsspeicher passen, der Geschwindigkeit von In-Memory-Indizes Vorrang zu geben. Wenn Sie jedoch mit sehr großen Datensätzen arbeiten oder die Skalierbarkeit und SSD-Optimierung <strong>von DISKANN</strong> nutzen möchten, können Sie es ganz einfach aktivieren.</p>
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
<p>Nachdem Sie diese Änderungen vorgenommen haben, starten Sie Ihre Milvus-Instanz neu, damit die Einstellungen wirksam werden. Nun nutzt Milvus die Funktionen von DISKANN zur Verarbeitung großer Datensätze und bietet eine effiziente und skalierbare Vektorsuche.</p>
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
<p><code translate="no">MaxDegree</code>Die in der folgenden Liste aufgeführten Parameter „ <code translate="no">SearchListSize</code> “, „ <code translate="no">PQCodeBudgetGBRatio</code> “ und „ <code translate="no">SearchCacheBudgetGBRatio</code> “ können ausschließlich über Ihre Milvus-Konfigurationsdatei (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>, <code translate="no">disk_pq_dims</code> sowie die Navigationsparameter (<code translate="no">quant_type</code> und <code translate="no">rbq_bits</code>) werden in den Indexerstellungsparametern festgelegt, wie in <a href="/docs/de/diskann.md#RaBitQ-navigation-codes">den RaBitQ-Navigationscodes</a> gezeigt.</p>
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
     <td><p>Höhere Werte erzeugen dichtere Graphen, was möglicherweise den Recall erhöht (mehr relevante Ergebnisse), aber auch den Speicherbedarf und die Erstellungszeit steigert. 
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
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Überspringt die zweite Verfeinerungsrunde bei der Erstellung des Vamana-Graphen, sodass der Index schneller erstellt wird, was jedoch mit einem leichten Rückgang der Wiederauffindbarkeit einhergeht (etwa 30 % schnellere Erstellung bei einer Verschlechterung der Wiederauffindbarkeit um etwa 1 %).</p></td>
     <td><p><strong>Typ</strong>: Boolesch<br><strong>Bereich</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]<br><strong>Standardwert</strong>: <code translate="no">false</code></p></td>
     <td><p>Setzen Sie den Wert auf „ <code translate="no">true</code> “, wenn die Indexaufbauzeit wichtiger ist als der letzte Prozentpunkt des Recalls, z. B. bei häufigen vollständigen Neuaufbauten oder engen Aufbauzeitfenstern. Behalten Sie den Standardwert „ <code translate="no">false</code> “ bei, um den höchsten Recall zu erzielen.</p></td>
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
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>Anzahl der PQ-Dimensionen, die zur Komprimierung der auf der SSD gespeicherten Vektoren verwendet werden. „ <code translate="no">0</code> “ speichert die unkomprimierten Vektoren auf der SSD, wodurch das abschließende Rescoring nahezu exakte Genauigkeit erreicht. Ein positiver Wert speichert PQ-komprimierte Vektoren auf der SSD, um Speicherplatz auf Kosten des Recall zu sparen. Wenn die Komprimierung aktiviert ist, sollten Sie diesen Wert größer als die Anzahl der Bytes festlegen, die von den PQ-Codes im Arbeitsspeicher belegt werden.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl<br><strong>Standardwert</strong>: <code translate="no">0</code> (unkomprimierte Vektoren auf der SSD)</p></td>
     <td><p>Behalten Sie den Standardwert <code translate="no">0</code> bei, um den besten Recall zu erzielen. Legen Sie nur dann einen positiven Wert fest, wenn die SSD-Kapazität die einschränkende Größe ist; höhere Werte bewahren mehr Genauigkeit, beanspruchen jedoch mehr Speicherplatz.</p></td>
   </tr>
   <tr>
     <td><p>Navigation (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Der Codec, der für die In-Memory-Codes zur Bewertung der Graphennavigation verwendet wird. „ <code translate="no">PQ</code> “ erstellt PQ-Navigationscodes; „ <code translate="no">RABITQ</code> “ erstellt RaBitQ-Navigationscodes (verfügbar seit Milvus v3.0.6, nur FP32-Vektorfelder). Diese Einstellung ist unabhängig von den auf der SSD gespeicherten komprimierten Vektoren. Gilt für die Indexerstellung; legen Sie sie in den Parametern zur Indexerstellung fest.</p></td>
     <td><p><strong>Typ</strong>: Zeichenkette<br><strong>Bereich</strong>: [<code translate="no">PQ</code>, <code translate="no">RABITQ</code>]<br><strong>Standardwert</strong>: <code translate="no">PQ</code> (wird angewendet, wenn nicht angegeben)</p></td>
     <td><p>Behalten Sie den Standardwert „ <code translate="no">PQ</code> “ bei, es sei denn, Sie möchten ausdrücklich eine RaBitQ-basierte Navigationsbewertung. Bei „ <code translate="no">RABITQ</code> “ skaliert die Code-Größe im Arbeitsspeicher linear mit „ <code translate="no">rbq_bits</code> “, sodass der Standardwert „ <code translate="no">1</code> “ den Speicherbedarf für die Navigation am geringsten hält.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>Die Anzahl der Bits pro Dimension, die zur Kodierung der RaBitQ-Navigationscodes verwendet werden. Gilt nur, wenn „ <code translate="no">quant_type</code> “ auf „ <code translate="no">RABITQ</code> “ gesetzt ist. Höhere Werte verbessern die Navigationsschätzungen auf Kosten des Speicherbedarfs. Gilt für die Indexerstellung; legen Sie diesen Wert in den Parametern zur Indexerstellung fest.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl<br><strong>Bereich</strong>: [1, 9]<br><strong>Standardwert</strong>: <code translate="no">1</code> (wird angewendet, wenn nicht angegeben)</p></td>
     <td><p>Erhöhen Sie diesen Wert (z. B. <code translate="no">4</code>), wenn der Recall zu gering ist und die Suchlatenz dies zulässt. Die Präzision auf der Abfrageseite wird separat zum Zeitpunkt der Suche über <code translate="no">rbq_bits_query</code> konfiguriert.</p></td>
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
<p>Die in der folgenden Liste aufgeführten „ <code translate="no">BeamWidthRatio</code> “ können nur über Ihre Milvus-Konfigurationsdatei (<code translate="no">milvus.yaml</code>) konfiguriert werden</p>
<p>Die „ <code translate="no">search_list</code> “ in der folgenden Liste können ausschließlich in den Suchparametern des SDK konfiguriert werden.</p>
<p>Die in der folgenden Liste aufgeführten „ <code translate="no">rbq_bits_query</code> “ können nur in den Suchparametern des SDK konfiguriert werden und gelten ausschließlich für Indizes, die mit <code translate="no">quant_type="RABITQ"</code> erstellt wurden.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsvorschlag</p></th>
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
<p><strong>Standardwert</strong>: <code translate="no">max(limit, 16)</code>. Ein explizit angegebener Wert muss größer oder gleich <code translate="no">limit</code> sein.</p></td>
     <td><p>Für ein gutes Gleichgewicht zwischen Leistung und Genauigkeit wird empfohlen, diesen Wert auf die Anzahl der Ergebnisse (top_k) zu setzen, die Sie abrufen möchten, oder etwas darüber.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>Schwellenwert, der bestimmt, wann eine gefilterte Suche auf die PQ + Refine-Strategie umschaltet, basierend auf dem Anteil des nach der Filterung verbleibenden Datensatzes: Sobald der Übereinstimmungsanteil diesen Schwellenwert erreicht, werden die Kandidaten mit PQ-Codes bewertet und anhand der aus dem SSD gelesenen Vektoren verfeinert. Negative Werte ermöglichen eine dynamische Wahl des Schwellenwerts basierend auf <code translate="no">limit</code>.</p></td>
     <td><p><strong>Typ</strong>: Float<br><strong>Bereich</strong>: [-1,0; 1,0]<br><strong>Standardwert</strong>: <code translate="no">-1.0</code> (dynamischer Schwellenwert)</p></td>
     <td><p>Behalten Sie den Standardwert „ <code translate="no">-1.0</code> “ bei, es sei denn, die Latenz bei der gefilterten Suche ist unbefriedigend. Passen Sie ihn nur an, wenn Sie das Selektivitätsprofil Ihrer Filter kennen: Ein niedrigerer Wert wechselt früher zu „PQ + Refine“ und begünstigt die Geschwindigkeit; ein Wert näher an „ <code translate="no">1.0</code> “ behält die Graphdurchquerung bei, bis die Filter den Großteil des Datensatzes als geeignet erhalten, was die Genauigkeit begünstigt.</p></td>
   </tr>
   <tr>
     <td><p>Navigation (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>Die Anzahl der Bits, die zur Quantisierung des Abfragevektors für die RaBitQ-Navigationsabstandsschätzungen verwendet werden. Gilt nur für Indizes, die mit „ <code translate="no">quant_type="RABITQ"</code> “ erstellt wurden. Bei der Einstellung „ <code translate="no">0</code> “ wird die unquantisierte (FP32) Abfrage verwendet. Dies wirkt sich nur auf die Navigationsbewertung aus; die Abstände der Endergebnisse werden weiterhin anhand der von der SSD gelesenen Vektoren neu berechnet.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [0, 8]</p>
<p><strong>Standardwert</strong>: <code translate="no">4</code></p></td>
     <td><p>Der Standardwert „ <code translate="no">4</code> “ sorgt für ein Gleichgewicht zwischen Navigationsgeschwindigkeit und Schätzgenauigkeit. Verringern Sie den Wert, um die Graphdurchquerung zu beschleunigen, wenn beim Recall noch Spielraum besteht; setzen Sie ihn auf „ <code translate="no">0</code> “, wenn der Recall zu niedrig ist und die Latenz dies zulässt.</p></td>
   </tr>
</table>
