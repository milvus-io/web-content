---
id: index.md
related_key: index
summary: Indexmechanismus in Milvus.
title: In-Memory-Index
---
<h1 id="In-memory-Index" class="common-anchor-header">In-Memory-Index<button data-href="#In-memory-Index" class="anchor-icon" translate="no">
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
    </button></h1><div class="alert warning">
<p>Diese Seite ist veraltet. Die aktuellsten Informationen finden Sie unter <a href="/docs/de/index-explained.md">„Index erklärt</a>“.</p>
</div>
<p>In diesem Thema werden verschiedene Arten von In-Memory-Indizes aufgeführt, die Milvus unterstützt, sowie die Szenarien, für die sie jeweils am besten geeignet sind, und die Parameter, die Benutzer konfigurieren können, um eine bessere Suchleistung zu erzielen. Informationen zu On-Disk-Indizes finden Sie unter <strong><a href="/docs/de/disk_index.md">„On-Disk-Index</a></strong>“.</p>
<p>Die Indizierung ist der Prozess der effizienten Organisation von Daten und spielt eine wichtige Rolle dabei, die Ähnlichkeitssuche nutzbar zu machen, indem sie zeitaufwändige Abfragen auf großen Datensätzen erheblich beschleunigt.</p>
<p>Um die Abfrageleistung zu verbessern, können Sie für jedes Vektorfeld <a href="/docs/de/index-vector-fields.md">einen Indextyp festlegen</a>.</p>
<div class="alert note">
Derzeit unterstützt ein Vektorfeld nur einen Indextyp. Milvus löscht den alten Index automatisch, wenn der Indextyp gewechselt wird.
</div>
<h2 id="ANNS-vector-indexes" class="common-anchor-header">ANNS-Vektorindizes<button data-href="#ANNS-vector-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>Die meisten von Milvus unterstützten Vektorindextypen verwenden ANNS-Algorithmen (Approximate Nearest Neighbors Search). Im Vergleich zur exakten Suche, die in der Regel sehr zeitaufwendig ist, beschränkt sich der Kerngedanke von ANNS nicht mehr darauf, das genaueste Ergebnis zu liefern, sondern lediglich nach Nachbarn des Suchziels zu suchen. ANNS verbessert die Sucheffizienz, indem es die Genauigkeit innerhalb eines akzeptablen Bereichs opfert.</p>
<p>Je nach Implementierungsmethode lassen sich ANNS-Vektorindizes in vier Typen einteilen: baumbasiert, graphbasiert, hashbasiert und quantisierungsbasiert.</p>
<h2 id="Indexes-supported-in-Milvus" class="common-anchor-header">Von Milvus unterstützte Indizes<button data-href="#Indexes-supported-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus unterstützt verschiedene Indextypen, die nach der Art der von ihnen verarbeiteten Vektor-Einbettungen kategorisiert werden: <strong>Gleitkomma-Einbettungen</strong> (auch als Gleitkomma-Vektoren oder dichte Vektoren bezeichnet), <strong>binäre Einbettungen</strong> (auch als binäre Vektoren bezeichnet) und <strong>spärliche Einbettungen</strong> (auch als spärliche Vektoren bezeichnet).</p>
<div class="filter">
 <a href="#floating">Gleitkomma-Einbettungen</a>
 <a href="#binary"> Binäre Einbettungen</a>
 <a href="#sparse"> Sparse-Einbettungen</a>
</div>
<div class="filter-floating">
<h3 id="Indexes-for-floating-point-embeddings" class="common-anchor-header">Indizes für Gleitkomma-Einbettungen<button data-href="#Indexes-for-floating-point-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Bei 128-dimensionalen Gleitkomma-Einbettungen (Vektoren) beträgt der Speicherbedarf 128 * die Größe eines Float-Werts = 512 Byte. Als <a href="/docs/de/metric.md">Abstandsmetriken</a> für Gleitkomma-Einbettungen kommen der euklidische Abstand (<code translate="no">L2</code>) und das Skalarprodukt (<code translate="no">IP</code>) zum Einsatz.</p>
<p>Zu diesen Indexarten gehören <code translate="no">FLAT</code>, <code translate="no">IVF_FLAT</code>, <code translate="no">IVF_PQ</code>, <code translate="no">IVF_SQ8</code>, <code translate="no">HNSW</code>, <code translate="no">HNSW_SQ</code>, <code translate="no">HNSW_PQ</code>, <code translate="no">HNSW_PRQ</code> und <code translate="no">SCANN</code> für CPU-basierte ANN-Suchen.</p>
</div>
<div class="filter-binary">
<h3 id="Indexes-for-binary-embeddings" class="common-anchor-header">Indizes für binäre Einbettungen<button data-href="#Indexes-for-binary-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Bei 128-dimensionalen binären Einbettungen beträgt der Speicherbedarf 128 / 8 = 16 Byte. Als Abstandsmetriken für binäre Einbettungen werden <code translate="no">JACCARD</code> und <code translate="no">HAMMING</code> verwendet.</p>
<p>Zu dieser Art von Indizes gehören „ <code translate="no">BIN_FLAT</code> “ und „ <code translate="no">BIN_IVF_FLAT</code> “.</p>
</div>
<div class="filter-sparse">
<h3 id="Indexes-for-sparse-embeddings" class="common-anchor-header">Indizes für spärliche Einbettungen<button data-href="#Indexes-for-sparse-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Indizes für spärliche Einbettungen unterstützen ausschließlich die Metriken „ <code translate="no">IP</code> “ und „ <code translate="no">BM25</code> “ (für die Volltextsuche).</p>
<p>Für spärliche Einbettungen unterstützter Indextyp: „ <code translate="no">SPARSE_INVERTED_INDEX</code> “.</p>
<div class="alert note">
<p>Ab Milvus 2.5.4 wird „ <code translate="no">SPARSE_WAND</code> “ als veraltet markiert. Stattdessen wird empfohlen, „ <code translate="no">&quot;inverted_index_algo&quot;: &quot;DAAT_WAND&quot;</code> “ zu verwenden, um Äquivalenz zu gewährleisten und gleichzeitig die Kompatibilität zu erhalten. Weitere Informationen finden Sie unter <a href="/docs/de/sparse_vector.md#Set-Index-Parameters">„Sparse Vector</a>“.</p>
</div>
</div>
<div class="filter-floating table-wrapper">
<table id="floating">
<thead>
  <tr>
    <th>Unterstützte Indizes</th>
    <th>Klassifizierung</th>
    <th>Szenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>FLAT</td>
    <td>k. A.</td>
    <td>
      <ul>
        <li>Relativ kleiner Datensatz</li>
        <li>Erfordert eine Recall-Rate von 100 %</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_FLAT</td>
    <td>k. A.</td>
    <td>
      <ul>
        <li>Schnelle Abfrage</li>
        <li>Erfordert eine möglichst hohe Wiederauffindungsrate</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_SQ8</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Sehr schnelle Abfrage</li>
        <li>Begrenzte Speicherressourcen</li>
        <li>Akzeptiert geringfügige Abstriche bei der Recall-Rate</li>
      </ul>
    </td>
  </tr>  
  <tr>
    <td>IVF_PQ</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Schnelle Abfrage</li>
        <li>Begrenzte Speicherressourcen</li>
        <li>Akzeptiert geringfügige Abstriche bei der Recall-Rate</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW</td>
    <td>Graphbasierter Index</td>
    <td>
      <ul>
        <li>Sehr schnelle Abfrage</li>
        <li>Erfordert eine möglichst hohe Wiederauffindungsrate</li>
        <li>Große Speicherressourcen</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW_SQ</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Abfrage mit sehr hoher Geschwindigkeit</li>
        <li>Begrenzte Speicherressourcen</li>
        <li>Akzeptiert geringfügige Einbußen bei der Wiederauffindungsrate</li>
      </ul>
    </td>
  </tr>
    <tr>
    <td>HNSW_PQ</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Abfrage mit mittlerer Geschwindigkeit</li>
        <li>Sehr begrenzte Speicherressourcen</li>
        <li>Akzeptiert geringfügige Abstriche bei der Recall-Rate</li>
      </ul>
    </td>
  </tr>
    </tr>
    <tr>
    <td>HNSW_PRQ</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Abfrage mit mittlerer Geschwindigkeit</li>
        <li>Sehr begrenzte Speicherressourcen</li>
        <li>Akzeptiert geringfügige Abstriche bei der Recall-Rate</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>SCANN</td>
    <td>Quantisierungsbasierter Index</td>
    <td>
      <ul>
        <li>Abfrage mit sehr hoher Geschwindigkeit</li>
        <li>Erfordert eine möglichst hohe Wiederauffindungsrate</li>
        <li>Große Speicherressourcen</li>
      </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-binary table-wrapper">
<table id="binary">
<thead>
  <tr>
    <th>Unterstützter Index</th>
    <th>Klassifizierung</th>
    <th>Szenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>BIN_FLAT</td>
    <td>Quantisierungsbasierter Index</td>
    <td><ul>
      <li>Ist auf relativ kleine Datensätze angewiesen.</li>
      <li>Erfordert absolute Genauigkeit.</li>
      <li>Es findet keine Komprimierung statt.</li>
      <li>Garantiert exakte Suchergebnisse.</li>
    </ul></td>
  </tr>
  <tr>
    <td>BIN_IVF_FLAT</td>
    <td>Quantisierungsbasierter Index</td>
    <td><ul>
      <li>Schnelle Abfrage</li>
      <li>Erfordert eine möglichst hohe Wiederauffindungsrate</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-sparse table-wrapper">
<table id="sparse">
<thead>
  <tr>
    <th>Unterstützter Index</th>
    <th>Klassifizierung</th>
    <th>Szenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>SPARSE_INVERTED_INDEX</td>
    <td>Invertierter Index</td>
    <td><ul>
      <li>Ist auf relativ kleine Datensätze angewiesen.</li>
      <li>Erfordert eine Recall-Rate von 100 %.</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-floating">
<h3 id="FLAT" class="common-anchor-header">FLAT<button data-href="#FLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Für Anwendungen zur Vektorähnlichkeitssuche, die perfekte Genauigkeit erfordern und auf relativ kleine Datensätze (im Millionenbereich) angewiesen sind, ist der FLAT-Index eine gute Wahl. FLAT komprimiert keine Vektoren und ist der einzige Index, der exakte Suchergebnisse garantieren kann. Die Ergebnisse von FLAT können auch als Vergleichsgrundlage für Ergebnisse anderer Indizes dienen, deren Recall unter 100 % liegt.</p>
<p>FLAT ist präzise, da es einen erschöpfenden Suchansatz verfolgt, was bedeutet, dass bei jeder Abfrage die Ziel-Eingabe mit jedem Vektorsatz im Datensatz verglichen wird. Dadurch ist FLAT der langsamste Index auf unserer Liste und für die Abfrage riesiger Vektordatenmengen schlecht geeignet. Für den FLAT-Index in Milvus sind keine Parameter erforderlich, und seine Verwendung erfordert keinen zusätzlichen Indexaufbau.</p>
<ul>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[Optional] Die gewählte Distanzmetrik.</td><td>Siehe <a href="/docs/de/metric.md">„Unterstützte Metriken</a>“.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT unterteilt Vektordaten in „ <code translate="no">nlist</code> “ Cluster-Einheiten und vergleicht anschließend die Abstände zwischen dem Ziel-Eingabevektor und dem Zentrum jedes Clusters. Abhängig von der Anzahl der Cluster, die das System abfragen soll (<code translate="no">nprobe</code>), werden die Ergebnisse der Ähnlichkeitssuche ausschließlich auf der Grundlage von Vergleichen zwischen dem Ziel-Eingabevektor und den Vektoren in den am ähnlichsten Cluster(n) zurückgegeben – was die Abfragezeit drastisch verkürzt.</p>
<p>Durch Anpassung von „ <code translate="no">nprobe</code> “ lässt sich für ein bestimmtes Szenario ein ideales Gleichgewicht zwischen Genauigkeit und Geschwindigkeit finden. Die Ergebnisse des <a href="https://zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">IVF_FLAT-Leistungstests</a> zeigen, dass die Abfragezeit stark ansteigt, wenn sowohl die Anzahl der Ziel-Eingabevektoren (<code translate="no">nq</code>) als auch die Anzahl der zu durchsuchenden Cluster (<code translate="no">nprobe</code>) zunimmt.</p>
<p>IVF_FLAT ist der grundlegendste IVF-Index, und die in jeder Einheit gespeicherten kodierten Daten stimmen mit den Originaldaten überein.</p>
<ul>
<li><p>Parameter für die Indexerstellung</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Anzahl der Cluster-Einheiten</td><td>[1, 65536]</td><td>128</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<ul>
<li><p>Allgemeine Suche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Anzahl der abzufragenden Einheiten</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Bereichssuche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Maximale Anzahl von Buckets, die keine Suchergebnisse liefern.<br/>Dies ist ein Parameter für die Bereichssuche, der den Suchvorgang beendet, sobald die Anzahl aufeinanderfolgender leerer Buckets den angegebenen Wert erreicht.<br/>Eine Erhöhung dieses Werts kann die Wiederauffindungsrate verbessern, geht jedoch mit einer längeren Suchzeit einher.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT führt keine Komprimierung durch, daher haben die von ihm erzeugten Indexdateien in etwa dieselbe Größe wie die ursprünglichen, rohen, nicht indizierten Vektordaten. Beträgt beispielsweise der ursprüngliche 1B-SIFT-Datensatz 476 GB, sind die IVF_FLAT-Indexdateien etwas kleiner (~470 GB). Das Laden aller Indexdateien in den Arbeitsspeicher beansprucht 470 GB Speicherplatz.</p>
<p>Wenn die Speicherressourcen auf Festplatte, CPU oder GPU begrenzt sind, ist IVF_SQ8 die bessere Wahl als IVF_FLAT. Dieser Indextyp kann jeden FLOAT-Wert (4 Byte) durch skalaren Quantisierungsprozess (SQ) in einen UINT8-Wert (1 Byte) umwandeln. Dadurch wird der Speicherbedarf auf Festplatte, CPU und GPU um 70–75 % reduziert. Für den 1B-SIFT-Datensatz benötigen die IVF_SQ8-Indexdateien lediglich 140 GB Speicherplatz.</p>
<ul>
<li><p>Parameter für die Indexerstellung</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Anzahl der Cluster-Einheiten</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<ul>
<li><p>Allgemeine Suche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Anzahl der abzufragenden Einheiten</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Bereichssuche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Maximale Anzahl von Buckets, die keine Suchergebnisse liefern.<br/>Dies ist ein Parameter für die Bereichssuche, der den Suchvorgang beendet, sobald die Anzahl aufeinanderfolgender leerer Buckets den angegebenen Wert erreicht.<br/>Eine Erhöhung dieses Werts kann die Wiederauffindungsrate verbessern, geht jedoch mit einer längeren Suchzeit einher.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">PQ</code> (Produktquantisierung) zerlegt den ursprünglichen hochdimensionalen Vektorraum gleichmäßig in kartesische Produkte aus <code translate="no">m</code> niedrigdimensionalen Vektorräumen und quantisiert anschließend die zerlegten niedrigdimensionalen Vektorräume. Anstatt die Abstände zwischen dem Zielvektor und dem Zentrum aller Einheiten zu berechnen, ermöglicht die Produktquantisierung die Berechnung der Abstände zwischen dem Zielvektor und dem Clusterzentrum jedes niedrigdimensionalen Raums und reduziert so die Zeit- und Raumkomplexität des Algorithmus erheblich.</p>
<p>IVF_PQ führt vor der Quantisierung des Vektorprodukts ein IVF-Index-Clustering durch. Seine Indexdatei ist noch kleiner als die von IVF_SQ8, führt jedoch auch zu einem Genauigkeitsverlust bei der Suche nach Vektoren.</p>
<div class="alert note">
<p>Die Parameter für den Indexaufbau und die Suche variieren je nach Milvus-Distribution. Wählen Sie zunächst Ihre Milvus-Distribution aus.</p>
</div>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Anzahl der Cluster-Einheiten</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">m</code></td><td>Anzahl der Faktoren der Produktquantisierung</td><td><code translate="no">dim mod m == 0</code></td></tr>
<tr><td><code translate="no">nbits</code></td><td>[Optional] Anzahl der Bits, in denen jeder niedrigdimensionale Vektor gespeichert wird.</td><td>[1, 24] (Standardwert: 8)</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<ul>
<li><p>Allgemeine Suche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Anzahl der abzufragenden Einheiten</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Bereichssuche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Maximale Anzahl von Buckets, die keine Suchergebnisse liefern.<br/>Dies ist ein Parameter für die Bereichssuche, der den Suchvorgang beendet, sobald die Anzahl aufeinanderfolgender leerer Buckets den angegebenen Wert erreicht.<br/>Eine Erhöhung dieses Werts kann die Wiederauffindungsrate verbessern, geht jedoch mit einer längeren Suchzeit einher.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h3><p>ScaNN (Scalable Nearest Neighbors) ähnelt IVF_PQ hinsichtlich des Vektor-Clusterings und der Produktquantisierung. Der Unterschied liegt in den Implementierungsdetails der Produktquantisierung und der Verwendung von SIMD (Single-Instruction / Multi-Data) für eine effiziente Berechnung.</p>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Anzahl der Cluster-Einheiten</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">with_raw_data</code></td><td>Gibt an, ob die Rohdaten in den Index aufgenommen werden sollen</td><td><code translate="no">True</code> oder „ <code translate="no">False</code> “. Standardmäßig ist „ <code translate="no">True</code> “ eingestellt.</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>Im Gegensatz zu IVF_PQ gelten für „ <code translate="no">m</code> “ und „ <code translate="no">nbits</code> “ Standardwerte, um die Leistung zu optimieren.</p>
  </div>
</li>
<li><p>Suchparameter</p>
<ul>
<li><p>Allgemeine Suche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Anzahl der abzufragenden Einheiten</td><td>[1, nlist]</td><td></td></tr>
<tr><td><code translate="no">reorder_k</code></td><td>Anzahl der abzufragenden Kandidaten-Einheiten</td><td>[<code translate="no">top_k</code>, ∞]</td><td><code translate="no">top_k</code></td></tr>
</tbody>
</table>
</li>
<li><p>Bereichssuche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Maximale Anzahl von Buckets, die keine Suchergebnisse liefern.<br/>Dies ist ein Parameter für die Bereichssuche, der den Suchvorgang beendet, sobald die Anzahl aufeinanderfolgender leerer Buckets den angegebenen Wert erreicht.<br/>Eine Erhöhung dieses Werts kann die Wiederauffindungsrate verbessern, geht jedoch mit einer längeren Suchzeit einher.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="HNSW" class="common-anchor-header">HNSW<button data-href="#HNSW" class="anchor-icon" translate="no">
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
    </button></h3><p>HNSW (Hierarchical Navigable Small World Graph) ist ein graphbasierter Indizierungsalgorithmus. Er erstellt nach bestimmten Regeln eine mehrschichtige Navigationsstruktur für ein Bild. In dieser Struktur sind die oberen Schichten spärlicher und die Abstände zwischen den Knoten größer; die unteren Schichten sind dichter und die Abstände zwischen den Knoten kleiner. Die Suche beginnt in der obersten Ebene, ermittelt den Knoten, der dem Ziel in dieser Ebene am nächsten liegt, und wechselt dann in die nächste Ebene, um dort eine neue Suche zu starten. Nach mehreren Iterationen kann die Zielposition schnell erreicht werden.</p>
<p>Um die Leistung zu verbessern, begrenzt HNSW den maximalen Grad der Knoten auf jeder Ebene des Graphen auf <code translate="no">M</code>. Darüber hinaus können Sie „ <code translate="no">efConstruction</code> “ (beim Erstellen des Index) oder „ <code translate="no">ef</code> “ (beim Suchen nach Zielen) verwenden, um einen Suchbereich festzulegen.</p>
<ul>
<li><p>Parameter für die Indexerstellung</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M definiert die maximale Anzahl ausgehender Verbindungen im Graphen. Ein höherer M-Wert führt bei festen ef- und efConstruction-Werten zu höherer Genauigkeit und längerer Laufzeit.</td><td>[2, 2048]</td><td>Keine</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction steuert den Kompromiss zwischen Index-Suchgeschwindigkeit und Erstellungsgeschwindigkeit. Eine Erhöhung des Parameters efConstruction kann die Indexqualität verbessern, verlängert jedoch tendenziell auch die Indexierungszeit.</td><td>[1, int_max]</td><td>Keine</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter zur Steuerung des Kompromisses zwischen Abfragezeit und Genauigkeit. Ein höherer Wert für „ <code translate="no">ef</code> “ führt zu einer genaueren, aber langsameren Suche.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Keine</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWSQ" class="common-anchor-header">HNSW_SQ<button data-href="#HNSWSQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Die skalare Quantisierung (SQ) ist eine Technik, mit der Gleitkommadaten basierend auf ihrer Größe in eine endliche Menge von Werten diskretisiert werden. Beispielsweise steht <strong>SQ6</strong> für eine Quantisierung in (2^6 = 64) diskrete Werte, wobei jede Gleitkommazahl mit 6 Bit kodiert wird. In ähnlicher Weise quantisiert <strong>SQ8</strong> die Daten in (2^8 = 256) diskrete Werte, wobei jede Gleitkommazahl durch 8 Bit dargestellt wird. Diese Quantisierung reduziert den Speicherbedarf und bewahrt gleichzeitig die wesentliche Struktur der Daten für eine effiziente Verarbeitung.</p>
<p>In Kombination mit SQ bietet HNSW_SQ einen steuerbaren Kompromiss zwischen Indexgröße und Genauigkeit bei gleichzeitiger Aufrechterhaltung einer hohen Leistung bei Abfragen pro Sekunde (QPS). Im Vergleich zu Standard-HNSW führt dies zu einer geringfügigen Verlängerung der Indexerstellungszeit.</p>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M definiert die maximale Anzahl ausgehender Verbindungen im Graphen. Ein höherer M-Wert führt bei festen ef- und efConstruction-Werten zu höherer Genauigkeit und längerer Laufzeit.</td><td>[2, 2048]</td><td>Keine</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction steuert den Kompromiss zwischen Index-Suchgeschwindigkeit und Erstellungsgeschwindigkeit. Eine Erhöhung des Parameters efConstruction kann die Indexqualität verbessern, verlängert jedoch tendenziell auch die Indexierungszeit.</td><td>[1, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">sq_type</code></td><td>Typ des Skalarquantisierers.</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code></td><td><code translate="no">SQ8</code></td></tr>
<tr><td><code translate="no">refine</code></td><td>Gibt an, ob verfeinerte Daten während der Indexerstellung beibehalten werden.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Der Datentyp des Verfeinerungsindexes.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Keine</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter zur Steuerung des Kompromisses zwischen Abfragezeit und Genauigkeit. Ein höherer Wert für „ <code translate="no">ef</code> “ führt zu einer genaueren, aber langsameren Suche.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Der Vergrößerungsfaktor von „refine“ im Vergleich zu <em>„k</em>“.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPQ" class="common-anchor-header">HNSW_PQ<button data-href="#HNSWPQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Die Grundidee von PQ besteht darin, den Vektor in <code translate="no">m</code> Teilvektoren aufzuteilen, von denen jeder auf der Grundlage von k-Means 2^{<em>nbits</em>} Zentren ermittelt, und jeder Teilvektor wählt das nächstgelegene Zentrum als seinen approximativen Teilvektor aus. Anschließend werden alle Zentren gespeichert, sodass jeder Teilvektor als „ <code translate="no">nbits</code> “ kodiert werden kann und ein Floating-Vektor der Länge „ <code translate="no">dim</code> “ als <em>„m ⋅ nbits“</em> Bits kodiert werden kann.</p>
<p>In Kombination mit PQ bietet HNSW_PQ einen steuerbaren Kompromiss zwischen Indexgröße und Genauigkeit, weist jedoch bei gleicher Kompressionsrate einen niedrigeren QPS-Wert und eine höhere Recall-Rate auf als HNSW_SQ. Im Vergleich zu HNSW_SQ dauert der Aufbau des Index länger.</p>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M definiert die maximale Anzahl ausgehender Verbindungen im Graphen. Ein höherer M-Wert führt bei festen ef- und efConstruction-Werten zu höherer Genauigkeit und längerer Laufzeit.</td><td>[2, 2048]</td><td>Keine</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction steuert den Kompromiss zwischen Index-Suchgeschwindigkeit und Erstellungsgeschwindigkeit. Eine Erhöhung des Parameters efConstruction kann die Indexqualität verbessern, verlängert jedoch tendenziell auch die Indexierungszeit.</td><td>[1, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">m</code></td><td>Die Anzahl der Teilvektorgruppen, in die der Vektor aufgeteilt werden soll.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>Die Anzahl der Bits, in die jede Gruppe von Teilvektoren quantisiert wird.</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">refine</code></td><td>Gibt an, ob verfeinerte Daten während der Indexerstellung beibehalten werden.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Der Datentyp des Verfeinerungsindexes.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Keine</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter zur Steuerung des Kompromisses zwischen Abfragezeit und Genauigkeit. Ein höherer Wert für „ <code translate="no">ef</code> “ führt zu einer genaueren, aber langsameren Suche.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Der Vergrößerungsfaktor von „refine“ im Vergleich zu <em>„k</em>“.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPRQ" class="common-anchor-header">HNSW_PRQ<button data-href="#HNSWPRQ" class="anchor-icon" translate="no">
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
    </button></h3><p>PRQ ähnelt PQ und unterteilt den Vektor ebenfalls in <code translate="no">m</code> Gruppen. Jeder Teilvektor wird als <code translate="no">nbits</code> kodiert. Nach Abschluss einer PQ-Quantisierung wird die Differenz zwischen dem Vektor und dem PQ-quantisierten Vektor berechnet und die PQ-Quantisierung auf den Differenzvektor angewendet. Insgesamt werden <code translate="no">nrq</code> vollständige PQ-Quantisierungen durchgeführt, sodass ein Gleitkomma-Vektor der Länge <code translate="no">dim</code> als <em>m ⋅ nbits ⋅ nrq</em> Bits kodiert wird.</p>
<p>In Kombination mit einem Product Residual Quantizer (PRQ) bietet HNSW_PRQ einen noch besser steuerbaren Kompromiss zwischen Indexgröße und Genauigkeit. Bei gleicher Kompressionsrate weist es einen nahezu gleichwertigen QPS-Wert und eine höhere Wiederauffindungsrate als HNSW_PQ auf. Im Vergleich zu HNSW_PQ kann sich die Zeit für die Erstellung des Index um ein Vielfaches verlängern.</p>
<ul>
<li><p>Parameter für die Indexerstellung</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M definiert die maximale Anzahl ausgehender Verbindungen im Graphen. Ein höherer M-Wert führt bei festen ef- und efConstruction-Werten zu höherer Genauigkeit und längerer Laufzeit.</td><td>[2, 2048]</td><td>Keine</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction steuert den Kompromiss zwischen Index-Suchgeschwindigkeit und Erstellungsgeschwindigkeit. Eine Erhöhung des Parameters efConstruction kann die Indexqualität verbessern, verlängert jedoch tendenziell auch die Indexierungszeit.</td><td>[1, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">m</code></td><td>Die Anzahl der Teilvektorgruppen, in die der Vektor aufgeteilt werden soll.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>Die Anzahl der Bits, in die jede Gruppe von Teilvektoren quantisiert wird.</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">nrq</code></td><td>Die Anzahl der Rest-Subquantisierer.</td><td>[1, 16]</td><td>2</td></tr>
<tr><td><code translate="no">refine</code></td><td>Gibt an, ob verfeinerte Daten während der Indexerstellung beibehalten werden.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Der Datentyp des Verfeinerungsindexes.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Keine</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter zur Steuerung des Kompromisses zwischen Abfragezeit und Genauigkeit. Ein höherer Wert für „ <code translate="no">ef</code> “ führt zu einer genaueren, aber langsameren Suche.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Keine</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Der Vergrößerungsfaktor von „refine“ im Vergleich zu <em>„k</em>“.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<div class="filter-binary">
<h3 id="BINFLAT" class="common-anchor-header">BIN_FLAT<button data-href="#BINFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Dieser Index entspricht genau dem FLAT-Index, mit dem Unterschied, dass er nur für binäre Einbettungen verwendet werden kann.</p>
<p>Für Anwendungen zur Vektorähnlichkeitssuche, die absolute Genauigkeit erfordern und auf relativ kleinen Datensätzen (im Millionenbereich) basieren, ist der BIN_FLAT-Index eine gute Wahl. BIN_FLAT komprimiert keine Vektoren und ist der einzige Index, der exakte Suchergebnisse garantieren kann. Die Ergebnisse von „BIN_FLAT“ können auch als Vergleichsgrundlage für Ergebnisse anderer Indizes dienen, deren Recall unter 100 % liegt.</p>
<p>BIN_FLAT ist präzise, da er einen erschöpfenden Suchansatz verfolgt, was bedeutet, dass bei jeder Abfrage die Ziel-Eingabe mit den Vektoren in einem Datensatz verglichen wird. Dadurch ist BIN_FLAT der langsamste Index auf unserer Liste und für die Abfrage umfangreicher Vektordaten nur bedingt geeignet. In Milvus gibt es keine Parameter für den BIN_FLAT-Index, und seine Verwendung erfordert weder ein Datentraining noch zusätzlichen Speicherplatz.</p>
<ul>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[Optional] Die gewählte Distanzmetrik.</td><td>Siehe <a href="/docs/de/metric.md">„Unterstützte Metriken</a>“.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="BINIVFFLAT" class="common-anchor-header">BIN_IVF_FLAT<button data-href="#BINIVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Dieser Index entspricht genau dem IVF_FLAT, mit dem Unterschied, dass er nur für binäre Einbettungen verwendet werden kann.</p>
<p>BIN_IVF_FLAT unterteilt Vektordaten in <code translate="no">nlist</code> Cluster-Einheiten und vergleicht anschließend die Abstände zwischen dem Ziel-Eingabevektor und dem Zentrum jedes Clusters. Abhängig von der Anzahl der Cluster, die das System abfragen soll (<code translate="no">nprobe</code>), werden die Ergebnisse der Ähnlichkeitssuche ausschließlich auf der Grundlage von Vergleichen zwischen dem Ziel-Eingabevektor und den Vektoren in den am ähnlichsten Cluster(n) zurückgegeben – was die Abfragezeit drastisch verkürzt.</p>
<p>Durch Anpassung von <code translate="no">nprobe</code> lässt sich für ein bestimmtes Szenario ein ideales Gleichgewicht zwischen Genauigkeit und Geschwindigkeit finden. Die Abfragezeit steigt stark an, wenn sowohl die Anzahl der Ziel-Eingabevektoren (<code translate="no">nq</code>) als auch die Anzahl der zu durchsuchenden Cluster (<code translate="no">nprobe</code>) zunimmt.</p>
<p>BIN_IVF_FLAT ist der grundlegendste BIN_IVF-Index, und die in jeder Einheit gespeicherten kodierten Daten stimmen mit den Originaldaten überein.</p>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Anzahl der Cluster-Einheiten</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>Suchparameter</p>
<ul>
<li><p>Allgemeine Suche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Anzahl der abzufragenden Einheiten</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Bereichssuche</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th><th>Standardwert</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Maximale Anzahl von Buckets, die keine Suchergebnisse liefern.<br/>Dies ist ein Parameter für die Bereichssuche, der den Suchvorgang beendet, sobald die Anzahl aufeinanderfolgender leerer Buckets den angegebenen Wert erreicht.<br/>Eine Erhöhung dieses Werts kann die Wiederauffindungsrate verbessern, geht jedoch mit einer längeren Suchzeit einher.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
</div>
<div class="filter-sparse">
<h3 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h3><p>Jede Dimension verwaltet eine Liste von Vektoren, die in dieser Dimension einen Wert ungleich Null aufweisen. Während der Suche durchläuft Milvus jede Dimension des Abfragevektors und berechnet Scores für Vektoren, die in diesen Dimensionen Werte ungleich Null aufweisen.</p>
<ul>
<li><p>Parameter für den Indexaufbau</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">inverted_index_algo</code></td><td>Der für den Aufbau und die Abfrage des Index verwendete Algorithmus. Weitere Informationen finden Sie unter <a href="/docs/de/sparse_vector.md#Set-Index-Parameters">„Sparse Vector</a>“.</td><td><code translate="no">DAAT_MAXSCORE</code> (Standard), „ <code translate="no">DAAT_WAND</code> “, <code translate="no">TAAT_NAIVE</code></td></tr>
<tr><td><code translate="no">bm25_k1</code></td><td>Steuert die Sättigung der Termhäufigkeit. Höhere Werte erhöhen die Bedeutung der Termhäufigkeiten bei der Dokumentenrangfolge.</td><td>[1,2; 2,0]</td></tr>
<tr><td><code translate="no">bm25_b</code></td><td>Steuert, inwieweit die Dokumentlänge normalisiert wird. Der Standardwert ist 0,75.</td><td>[0, 1]</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>Der Parameter „ <code translate="no">drop_ratio_build</code> “ ist seit Milvus v2.5.4 veraltet; er kann beim Erstellen des Index zwar weiterhin angegeben werden, hat jedoch keine tatsächliche Auswirkung mehr auf den Index.</p>
  </div>
</li>
<li><p>Suchparameter</p>
<table>
<thead>
<tr><th>Parameter</th><th>Beschreibung</th><th>Bereich</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">drop_ratio_search</code></td><td>Der Anteil kleiner Vektorwerte, die während des Suchvorgangs ausgeschlossen werden. Diese Option ermöglicht eine Feinabstimmung des Suchvorgangs, indem das Verhältnis der kleinsten Werte im Abfragevektor festgelegt wird, die ignoriert werden sollen. Dies trägt dazu bei, Suchgenauigkeit und Leistung in Einklang zu bringen. Je kleiner der für „ <code translate="no">drop_ratio_search</code> “ festgelegte Wert ist, desto geringer ist der Einfluss dieser kleinen Werte auf die Endpunktzahl. Durch das Ignorieren einiger kleiner Werte lässt sich die Suchleistung bei minimalen Auswirkungen auf die Genauigkeit verbessern.</td><td>[0, 1]</td></tr>
</tbody>
</table>
</li>
</ul>
</div>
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
    </button></h2><p><details>
<summary><font color="#4fc4f9">Was ist der Unterschied zwischen dem FLAT-Index und dem IVF_FLAT-Index?</font></summary></p>
<p>Der IVF_FLAT-Index unterteilt einen Vektorraum in <code translate="no">nlist</code> Cluster. Wenn Sie den Standardwert von „ <code translate="no">nlist</code> “ auf 16384 belassen, vergleicht Milvus die Abstände zwischen dem Zielvektor und den Zentren aller 16384 Cluster, um die <code translate="no">nprobe</code> nächstgelegenen Cluster zu ermitteln. Anschließend vergleicht Milvus die Abstände zwischen dem Zielvektor und den Vektoren in den ausgewählten Clustern, um die nächstgelegenen Vektoren zu ermitteln. Im Gegensatz zu IVF_FLAT vergleicht FLAT direkt die Abstände zwischen dem Zielvektor und jedem einzelnen Vektor.
</p>
<p>
Wenn die Gesamtzahl der Vektoren daher in etwa <code translate="no">nlist</code> entspricht, unterscheiden sich IVF_FLAT und FLAT kaum hinsichtlich des Berechnungsaufwands und der Suchleistung. Steigt die Anzahl der Vektoren jedoch auf das Zweifache, Dreifache oder n-Fache von <code translate="no">nlist</code>, zeigt der IVF_FLAT-Index zunehmend größere Vorteile.
</p>
<p>
Weitere Informationen finden Sie unter <a href="https://medium.com/unstructured-data-service/how-to-choose-an-index-in-milvus-4f3d15259212">„So wählen Sie einen Index in Milvus aus</a> “.
</p>
</details>
<h2 id="Whats-next" class="common-anchor-header">Was kommt als Nächstes?<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Erfahren Sie mehr über die in Milvus unterstützten <a href="/docs/de/metric.md">Ähnlichkeitsmetriken</a>.</li>
</ul>
