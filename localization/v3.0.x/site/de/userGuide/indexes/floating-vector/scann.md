---
id: scann.md
title: SCANN
summary: >-
  Der SCANN-Index in Milvus basiert auf der ScaNN-Bibliothek von Google und
  wurde entwickelt, um die Herausforderungen bei der Skalierung der
  Vektorähnlichkeitssuche zu bewältigen. Dabei schafft er einen Ausgleich
  zwischen Geschwindigkeit und Genauigkeit – selbst bei großen Datensätzen, die
  für die meisten Suchalgorithmen normalerweise eine Herausforderung darstellen
  würden.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Der auf der <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN-Bibliothek</a> von Google basierende „ <code translate="no">SCANN</code> “-Index in Milvus wurde entwickelt, um die Herausforderungen bei der Skalierung der Vektorähnlichkeitssuche zu bewältigen und dabei ein Gleichgewicht zwischen Geschwindigkeit und Genauigkeit herzustellen – selbst bei großen Datensätzen, die für die meisten Suchalgorithmen traditionell eine Herausforderung darstellen würden.</p>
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
    </button></h2><p>ScaNN wurde entwickelt, um eine der größten Herausforderungen bei der Vektorsuche zu bewältigen: das effiziente Auffinden der relevantesten Vektoren in hochdimensionalen Räumen, selbst wenn Datensätze immer größer und komplexer werden. Seine Architektur unterteilt den Vektorsuchprozess in verschiedene Phasen:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Partitionierung</strong>: Der Datensatz wird in Cluster unterteilt. Diese Methode schränkt den Suchraum ein, indem sie sich nur auf relevante Teilmengen der Daten konzentriert, anstatt den gesamten Datensatz zu durchsuchen, was Zeit und Rechenressourcen spart. ScaNN nutzt häufig Clustering-Algorithmen wie <a href="https://zilliz.com/blog/k-means-clustering">k-Means</a>, um Cluster zu identifizieren, wodurch Ähnlichkeitssuchen effizienter durchgeführt werden können.</p></li>
<li><p><strong>Quantisierung</strong>: Nach der Partitionierung wendet ScaNN einen als <a href="https://arxiv.org/abs/1908.10396">anisotrope Vektorquantisierung</a> bekannten Quantisierungsvorgang an. Die herkömmliche Quantisierung zielt darauf ab, den Gesamtabstand zwischen ursprünglichen und komprimierten Vektoren zu minimieren, was für Aufgaben wie <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">die Suche nach dem maximalen Skalarprodukt (MIPS)</a> nicht ideal ist, bei der die Ähnlichkeit durch das Skalarprodukt der Vektoren und nicht durch den direkten Abstand bestimmt wird. Die anisotrope Quantisierung legt stattdessen den Schwerpunkt auf die Erhaltung paralleler Komponenten zwischen den Vektoren – also der Teile, die für die Berechnung genauer innerer Produkte am wichtigsten sind. Dieser Ansatz ermöglicht es ScaNN, eine hohe MIPS-Genauigkeit aufrechtzuerhalten, indem komprimierte Vektoren sorgfältig an die Abfrage angepasst werden, was schnellere und präzisere Ähnlichkeitssuchen ermöglicht.</p></li>
<li><p><strong>Neubewertung</strong>: Die Neubewertungsphase ist der letzte Schritt, in dem ScaNN die Suchergebnisse aus den Partitionierungs- und Quantisierungsphasen verfeinert. Bei dieser Neubewertung werden präzise Skalarproduktberechnungen auf die besten Kandidatenvektoren angewendet, wodurch sichergestellt wird, dass die Endergebnisse eine hohe Genauigkeit aufweisen. Das Re-Ranking ist entscheidend in Hochgeschwindigkeits-Empfehlungssystemen oder Bildsuchanwendungen, bei denen die anfängliche Filterung und Clusterbildung als grobe Ebene dienen und die letzte Stufe sicherstellt, dass nur die relevantesten Ergebnisse an den Nutzer zurückgegeben werden.</p></li>
</ol>
<p>Die Leistung von „ <code translate="no">SCANN</code> “ wird durch zwei Schlüsselparameter gesteuert, mit denen Sie das Gleichgewicht zwischen Geschwindigkeit und Genauigkeit feinabstimmen können:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Legt fest, ob die ursprünglichen Vektordaten neben den quantisierten Darstellungen gespeichert werden. Die Aktivierung dieses Parameters verbessert die Genauigkeit beim Re-Ranking, erhöht jedoch den Speicherbedarf.</p></li>
<li><p><code translate="no">reorder_k</code>: Legt fest, wie viele Kandidaten während der abschließenden Neuordnung verfeinert werden. Höhere Werte verbessern die Genauigkeit, erhöhen jedoch die Suchlatenz.</p></li>
</ul>
<p>Ausführliche Anleitungen zur Optimierung dieser Parameter für Ihren spezifischen Anwendungsfall finden Sie unter <a href="/docs/de/scann.md#Index-params">„Index-Parameter</a>“.</p>
<h2 id="Build-index" class="common-anchor-header">Index erstellen<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Um einen „ <code translate="no">SCANN</code> “-Index auf einem Vektorfeld in Milvus zu erstellen, verwenden Sie die Methode „ <code translate="no">add_index()</code> “ und geben Sie dabei „ <code translate="no">index_type</code> “, „ <code translate="no">metric_type</code> “ sowie weitere Parameter für den Index an.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In dieser Konfiguration:</p>
<ul>
<li><p><code translate="no">index_type</code>: Der Typ des zu erstellenden Index. Setzen Sie den Wert in diesem Beispiel auf „ <code translate="no">SCANN</code> “.</p></li>
<li><p><code translate="no">metric_type</code>: Die Methode zur Berechnung des Abstands zwischen Vektoren. Zu den unterstützten Werten gehören „ <code translate="no">COSINE</code> “, „ <code translate="no">L2</code> “ und „ <code translate="no">IP</code> “. Weitere Informationen finden Sie unter <a href="/docs/de/metric.md">„Metriktypen</a>“.</p></li>
<li><p><code translate="no">params</code>: Zusätzliche Konfigurationsoptionen für die Erstellung des Index.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Gibt an, ob die ursprünglichen Vektordaten neben der quantisierten Darstellung gespeichert werden sollen.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">SCANN</code> “-Index verfügbaren Erstellungsparametern finden Sie unter <a href="/docs/de/scann.md#Index-building-params">„Index-Erstellungsparameter</a>“.</p></li>
</ul>
<p>Sobald die Indexparameter konfiguriert sind, können Sie den Index erstellen, indem Sie die Methode „ <code translate="no">create_index()</code> “ direkt verwenden oder die Indexparameter an die Methode „ <code translate="no">create_collection</code> “ übergeben. Weitere Informationen finden Sie unter <a href="/docs/de/create-collection.md">„Sammlung erstellen</a>“.</p>
<h2 id="Search-on-index" class="common-anchor-header">Suche im Index<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Sobald der Index erstellt und Entitäten eingefügt wurden, können Sie Ähnlichkeitssuchen im Index durchführen.</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>In dieser Konfiguration:</p>
<ul>
<li><p><code translate="no">params</code>: Zusätzliche Konfigurationsoptionen für die Suche im Index.</p>
<ul>
<li><code translate="no">reorder_k</code>: Anzahl der Kandidaten, die während der Neuordnung verfeinert werden sollen.</li>
<li><code translate="no">nprobe</code>: Anzahl der zu durchsuchenden Cluster.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">SCANN</code> “-Index verfügbaren Suchparametern finden Sie unter <a href="/docs/de/scann.md#Index-specific-search-params">„Indexspezifische Suchparameter</a>“.</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Indexparameter<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Dieser Abschnitt bietet einen Überblick über die Parameter, die zum Erstellen eines Indexes und zum Durchführen von Suchvorgängen im Index verwendet werden.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parameter zum Erstellen eines Index<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die in „ <code translate="no">params</code> “ beim <a href="/docs/de/scann.md#Build-index">Erstellen eines Indexes</a> konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsempfehlung</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Anzahl der Cluster-Einheiten</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Ein höherer <em>nlist-Wert</em> erhöht die Effizienz der Pruning-Phase und beschleunigt in der Regel die Grobsuche, allerdings können die Partitionen dadurch zu klein werden, was den Recall verringern kann; ein niedrigerer <em>nlist-Wert</em> durchsucht größere Cluster, was den Recall verbessert, aber die Suche verlangsamt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Legt fest, ob „SuperKMeans“, eine optimierte k-Means-Implementierung, zum Trainieren des IVF-basierten Grobquantisierers verwendet werden soll, der während der Indexerstellung die „ <code translate="no">nlist</code> “-Partitionen erstellt.</p></td>
     <td><p><strong>Typ</strong>: Boolesch</p><p><strong>Bereich</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Standardwert</strong>: <code translate="no">true</code></p></td>
     <td><p>Behalten Sie in den meisten Fällen den Standardwert „ <code translate="no">true</code> “ bei. Wenn die Vektordimension unter 32 liegt, greift der Indexaufbau unabhängig von dieser Einstellung automatisch auf das Standard-k-Means-Clustering zurück.</p><p>Stellen Sie den Wert nur dann auf „ <code translate="no">false</code> “ ein, wenn Sie das Trainingsverhalten früherer Milvus-Versionen reproduzieren müssen oder bei der Standardeinstellung Probleme beim Training feststellen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Legt fest, ob die ursprünglichen Vektordaten neben der quantisierten Darstellung gespeichert werden sollen. Wenn diese Option aktiviert ist, ermöglicht dies genauere Ähnlichkeitsberechnungen während der Neureihenbildung, da die ursprünglichen Vektoren anstelle quantisierter Näherungswerte verwendet werden.</p></td>
     <td><p><strong>Typ</strong>: Boolesch</p><p><strong>Bereich</strong>: „ <code translate="no">true</code> “, <code translate="no">false</code></p><p><strong>Standardwert</strong>: <code translate="no">true</code></p></td>
     <td><p>Stellen Sie den Wert auf „ <code translate="no">true</code> “ ein, um <strong>eine höhere Suchgenauigkeit</strong> zu erzielen, sofern der Speicherplatz kein vorrangiges Anliegen ist. Die ursprünglichen Vektordaten ermöglichen präzisere Ähnlichkeitsberechnungen während des Re-Rankings.</p><p>Stellen Sie den Wert auf „ <code translate="no">false</code> “, um <strong>den Speicher-Overhead</strong> und den Speicherverbrauch <strong>zu reduzieren</strong>, insbesondere bei großen Datensätzen. Dies kann jedoch zu einer geringfügig geringeren Suchgenauigkeit führen, da in der Neurangordnungsphase quantisierte Vektoren verwendet werden.</p><p><strong>Empfohlen</strong>: Verwenden Sie „ <code translate="no">true</code> “ für Produktionsanwendungen, bei denen Genauigkeit entscheidend ist.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>Die Dimension jedes Unterraums in der Quantisierungsphase. Die Anzahl der Subquantisierer entspricht der Vektordimension geteilt durch „ <code translate="no">sub_dim</code> “. Die Vektordimension (<em>dim</em>) muss ein Vielfaches von „ <code translate="no">sub_dim</code> “ sein; andernfalls schlägt der Indexaufbau fehl.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, 65536]</p><p><strong>Standardwert</strong>: <code translate="no">2</code></p></td>
     <td><p>Behalten Sie in den meisten Fällen den Standardwert von ` <code translate="no">2</code>` bei. Ein größerer Wert für ` <code translate="no">sub_dim</code> ` führt zu weniger Unterquantisierern, was die Indexgröße und die Suchgenauigkeit verringert; ein kleinerer Wert für ` <code translate="no">sub_dim</code> ` verbessert die Quantisierungsgranularität auf Kosten eines größeren Index und einer langsameren Suche.</p><p>Stellen Sie sicher, dass die Vektordimension ein Vielfaches von ` <code translate="no">sub_dim</code>` ist.</p></td>
   </tr>
</table>
<p>Standardmäßig trainiert SCANN den IVF-basierten Grobquantisierer, der die Partitionen von <code translate="no">nlist</code> mithilfe von <strong>SuperKMeans</strong> erstellt, einer optimierten k-Means-Implementierung (<code translate="no">use_super_kmeans</code> ist standardmäßig auf <code translate="no">true</code> gesetzt ). Wenn die Vektordimension unter 32 liegt, greift der Indexaufbau automatisch auf das Standard-k-Means-Clustering zurück. Um SuperKMeans zu deaktivieren, setzen Sie „ <code translate="no">use_super_kmeans</code> “ in der Indexerstellungsdatei „ <code translate="no">params</code> “ auf „ <code translate="no">false</code> “.</p>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/scann.md#Search-on-index">der Suche im Index</a> in „ <code translate="no">search_params.params</code> “ konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsvorschlag</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Steuert die Anzahl der Kandidatenvektoren, die während der Neu-Rangierungsphase verfeinert werden. Dieser Parameter legt fest, wie viele Top-Kandidaten aus den anfänglichen Partitionierungs- und Quantisierungsphasen mithilfe präziserer Ähnlichkeitsberechnungen neu bewertet werden. Wenn dieser Parameter nicht festgelegt ist, verwendet „ <code translate="no">reorder_k</code> “ standardmäßig <em>den Wert „limit“</em> (die Anzahl der angeforderten Top-K-Ergebnisse).</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, <em>int_max</em>]</p><p><strong>Standardwert</strong>: <em>limit</em></p></td>
     <td><p>Ein größerer Wert für „ <code translate="no">reorder_k</code> “ führt im Allgemeinen zu <strong>einer höheren Suchgenauigkeit</strong>, da in der abschließenden Verfeinerungsphase mehr Kandidaten berücksichtigt werden. Dies <strong>verlängert</strong> jedoch aufgrund des zusätzlichen Rechenaufwands auch <strong>die Suchzeit</strong>.</p><p>Der Wert muss größer oder gleich <em>„limit“</em> sein; andernfalls gibt die Suche einen Fehler zurück.</p><p>Erwägen Sie eine Erhöhung von „ <code translate="no">reorder_k</code> “, wenn das Erreichen einer hohen Recall-Rate entscheidend ist und die Suchgeschwindigkeit weniger wichtig ist. Ein guter Ausgangspunkt ist das 2- bis 5-fache Ihres gewünschten „ <code translate="no">limit</code> “ (Anzahl der zurückzugebenden Top-K-Ergebnisse).</p><p>Erwägen Sie eine Verringerung von „ <code translate="no">reorder_k</code> “, um schnellere Suchvorgänge zu priorisieren, insbesondere in Szenarien, in denen eine leichte Verringerung der Genauigkeit akzeptabel ist.</p><p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [<em>limit</em>, <em>limit</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Die Anzahl der Cluster, in denen nach Kandidaten gesucht werden soll.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl</p><p><strong>Bereich</strong>: [1, <em>nlist</em>]</p><p><strong>Standardwert</strong>: <code translate="no">8</code></p></td>
     <td><p>Höhere Werte ermöglichen die Suche in mehr Clustern, was den Recall durch Erweiterung des Suchbereichs verbessert, jedoch auf Kosten einer erhöhten Abfragelatenz geht.</p><p>Stellen Sie „ <code translate="no">nprobe</code> “ proportional zu „ <code translate="no">nlist</code> “ ein, um ein Gleichgewicht zwischen Geschwindigkeit und Genauigkeit herzustellen.</p><p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [1, nlist].</p></td>
   </tr>
</table>
