---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  Der IVF_PQ-Index ist ein quantisierungsbasierter Indizierungsalgorithmus für
  die ungefähre Suche nach dem nächsten Nachbarn in hochdimensionalen Räumen.
  IVF_PQ ist zwar nicht so schnell wie einige graphbasierte Methoden, benötigt
  jedoch oft deutlich weniger Speicherplatz, was ihn zu einer praktischen Wahl
  für große Datensätze macht.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>Der <strong>IVF_PQ-Index</strong> ist ein <strong>quantisierungsbasierter</strong> Indizierungsalgorithmus für die ungefähre Suche nach dem nächsten Nachbarn in hochdimensionalen Räumen. <strong>IVF_PQ</strong> ist zwar nicht so schnell wie einige graphbasierte Methoden, benötigt jedoch oft deutlich weniger Speicherplatz, was ihn zu einer praktischen Wahl für große Datensätze macht.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> steht für <strong>„Inverted File with Product Quantization“</strong> – ein hybrider Ansatz, der Indizierung und Komprimierung für eine effiziente Vektorsuche und -abfrage kombiniert. Er nutzt zwei Kernkomponenten: <strong>Inverted File (IVF)</strong> und <strong>Product Quantization (PQ)</strong>.</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF ist vergleichbar mit dem Erstellen eines Index in einem Buch. Anstatt jede Seite (oder in unserem Fall jeden Vektor) zu durchsuchen, schlägt man bestimmte Schlüsselwörter (Cluster) im Index nach, um schnell die relevanten Seiten (Vektoren) zu finden. In unserem Szenario werden Vektoren in Cluster gruppiert, und der Algorithmus durchsucht einige wenige Cluster, die dem Suchvektor naheliegen.</p>
<p>So funktioniert es:</p>
<ol>
<li><p><strong>Clusterbildung:</strong> Ihr Vektordatensatz wird mithilfe eines Clustering-Algorithmus wie k-Means in eine festgelegte Anzahl von Clustern unterteilt. Jeder Cluster hat einen Zentriden (einen repräsentativen Vektor für den Cluster).</p></li>
<li><p><strong>Zuordnung:</strong> Jeder Vektor wird dem Cluster zugeordnet, dessen Zentrum ihm am nächsten liegt.</p></li>
<li><p><strong>Invertierter Index:</strong> Es wird ein Index erstellt, der jedes Clusterzentrum der Liste der diesem Cluster zugeordneten Vektoren zuordnet.</p></li>
<li><p><strong>Suche:</strong> Bei der Suche nach den nächsten Nachbarn vergleicht der Suchalgorithmus Ihren Suchvektor mit den Clusterzentren und wählt den oder die vielversprechendsten Cluster aus. Die Suche wird dann auf die Vektoren innerhalb dieser ausgewählten Cluster eingegrenzt.</p></li>
</ol>
<p>Weitere Informationen zu den technischen Details finden Sie unter <a href="/docs/de/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>Die Produktquantisierung (PQ)</strong> ist ein Komprimierungsverfahren für hochdimensionale Vektoren, das den Speicherbedarf erheblich reduziert und gleichzeitig schnelle Ähnlichkeitssuchen ermöglicht.</p>
<p>Der PQ-Prozess umfasst folgende Schlüsselschritte:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Dimensionszerlegung</strong>: Der Algorithmus beginnt damit, jeden hochdimensionalen Vektor in <code translate="no">m</code> gleich große Teilvektoren zu zerlegen. Diese Zerlegung wandelt den ursprünglichen D-dimensionalen Raum in <code translate="no">m</code> disjunkte Unterräume um, wobei jeder Unterraum <em>D/m</em> Dimensionen enthält. Der Parameter „ <code translate="no">m</code> “ steuert die Granularität der Zerlegung und beeinflusst direkt das Kompressionsverhältnis.</p></li>
<li><p><strong>Erstellung des Teilraum-Codebuchs</strong>: Innerhalb jedes Teilraums wendet der Algorithmus <a href="https://en.wikipedia.org/wiki/K-means_clustering">ein k-Means-Clustering</a> an, um eine Menge repräsentativer Vektoren (Zentren) zu ermitteln. Diese Zentren bilden gemeinsam ein Codebuch für diesen Teilraum. Die Anzahl der Zentren in jedem Codebuch wird durch den Parameter „ <code translate="no">nbits</code> “ bestimmt, wobei jedes Codebuch<sup>2nbits</sup> Zentren enthält. Wenn beispielsweise „ <code translate="no">nbits = 8</code> “ gilt, enthält jedes Codebuch 256 Zentren. Jedem Zentrum wird ein eindeutiger Index mit <code translate="no">nbits</code> Bits zugewiesen.</p></li>
<li><p><strong>Vektorquantisierung</strong>: Für jeden Teilvektor des ursprünglichen Vektors ermittelt PQ anhand einer bestimmten Metrik den nächstgelegenen Zentroid innerhalb des entsprechenden Unterraums. Durch diesen Vorgang wird jeder Teilvektor effektiv auf den nächstgelegenen repräsentativen Vektor im Codebuch abgebildet. Anstatt die vollständigen Koordinaten des Teilvektors zu speichern, wird lediglich der Index des passenden Zentroids beibehalten.</p></li>
<li><p><strong>Komprimierte Darstellung</strong>: Die endgültige komprimierte Darstellung besteht aus <code translate="no">m</code> Indizes, jeweils einem aus jedem Unterraum, die zusammen als <strong>PQ-Codes</strong> bezeichnet werden. Diese Kodierung reduziert den Speicherbedarf von <em>D × 32</em> Bit (unter der Annahme von 32-Bit-Gleitkommazahlen) auf <em>m</em> × <em>n</em> Bits und erzielt so eine erhebliche Komprimierung, während die Fähigkeit zur Annäherung an Vektorabstände erhalten bleibt.</p></li>
</ol>
<p>Weitere Einzelheiten zur Parameteranpassung und -optimierung finden Sie unter <a href="/docs/de/ivf-pq.md#Index-params">„Index-Parameter</a>“.</p>
<div class="alert note">
<p>Betrachten wir einen Vektor mit <em>D = 128</em> Dimensionen unter Verwendung von 32-Bit-Gleitkommazahlen. Bei PQ-Parametern <em>m = 64</em> (Teilvektoren) und <em>nbits = 8</em> (somit <em>k =</em><sup>2⁸</sup> <em>= 256</em> Zentren pro Unterraum) können wir den Speicherbedarf vergleichen:</p>
<ul>
<li><p>Originalvektor: 128 Dimensionen × 32 Bit = 4.096 Bit</p></li>
<li><p>PQ-komprimierter Vektor: 64 Teilvektoren × 8 Bit = 512 Bit</p></li>
</ul>
<p>Dies entspricht einer 8-fachen Reduzierung des Speicherbedarfs.</p>
</div>
<p><strong>Abstandsberechnung mit PQ</strong></p>
<p>Bei der Ähnlichkeitssuche mit einem Abfragevektor ermöglicht PQ eine effiziente Abstandsberechnung durch die folgenden Schritte:</p>
<ol>
<li><p><strong>Vorverarbeitung der Abfrage</strong></p>
<ul>
<li><p>Der Abfragevektor wird in <code translate="no">m</code> Teilvektoren zerlegt, die der ursprünglichen PQ-Zerlegungsstruktur entsprechen.</p></li>
<li><p>Für jeden Abfrage-Teilvektor und das zugehörige Codebuch (das<sup>2n Bits</sup> an Zentren enthält) werden die Abstände zu allen Zentren berechnet und gespeichert.</p></li>
<li><p>Dadurch entstehen <code translate="no">m</code> Nachschlagetabellen, wobei jede Tabelle<sup>2nbits</sup> Abstände enthält.</p></li>
</ul></li>
<li><p><strong>Abstandsnäherung</strong></p>
<p>Für jeden durch PQ-Codes dargestellten Datenbankvektor wird sein ungefährer Abstand zum Abfragevektor wie folgt berechnet:</p>
<ul>
<li><p>Für jeden der „ <code translate="no">m</code> “-Teilvektoren wird der vorab berechnete Abstand aus der entsprechenden Nachschlagetabelle unter Verwendung des gespeicherten Zentroid-Index abgerufen.</p></li>
<li><p>Diese <code translate="no">m</code> -Abstände werden summiert, um den ungefähren Abstand basierend auf einem bestimmten Metriktyp (z. B. euklidischer Abstand) zu erhalten.</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>IVF PQ 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Der <strong>IVF_PQ-Index</strong> kombiniert die Stärken von <strong>IVF</strong> und <strong>PQ</strong>, um Suchvorgänge zu beschleunigen. Der Prozess erfolgt in zwei Schritten:</p>
<ol>
<li><p><strong>Grobe Filterung mit IVF</strong>: IVF unterteilt den Vektorraum in Cluster und reduziert so den Suchbereich. Anstatt den gesamten Datensatz auszuwerten, konzentriert sich der Algorithmus nur auf die Cluster, die dem Abfragevektor am nächsten liegen.</p></li>
<li><p><strong>Feinmaschiger Vergleich mit PQ</strong>: Innerhalb der ausgewählten Cluster nutzt PQ komprimierte und quantisierte Vektordarstellungen, um ungefähre Abstände schnell zu berechnen.</p></li>
</ol>
<p>Die Leistung des <strong>IVF_PQ-Index</strong> wird maßgeblich von den Parametern beeinflusst, die sowohl den IVF- als auch den PQ-Algorithmus steuern. Die Feinabstimmung dieser Parameter ist entscheidend, um für einen bestimmten Datensatz und eine bestimmte Anwendung optimale Ergebnisse zu erzielen. Ausführlichere Informationen zu diesen Parametern und ihrer Feinabstimmung finden Sie unter <a href="/docs/de/ivf-pq.md#Index-params">„Index-Parameter</a>“.</p>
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
    </button></h2><p>Um einen „ <code translate="no">IVF_PQ</code> “-Index für ein Vektorfeld in Milvus zu erstellen, verwenden Sie die Methode „ <code translate="no">add_index()</code> “ und geben Sie dabei „ <code translate="no">index_type</code> “, „ <code translate="no">metric_type</code> “ sowie weitere Parameter für den Index an.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In dieser Konfiguration:</p>
<ul>
<li><p><code translate="no">index_type</code>: Der Typ des zu erstellenden Index. Setzen Sie den Wert in diesem Beispiel auf „ <code translate="no">IVF_PQ</code> “.</p></li>
<li><p><code translate="no">metric_type</code>: Die Methode zur Berechnung des Abstands zwischen Vektoren. Zu den unterstützten Werten gehören „ <code translate="no">COSINE</code> “, „ <code translate="no">L2</code> “ und „ <code translate="no">IP</code> “. Weitere Informationen finden Sie unter <a href="/docs/de/metric.md">„Metriktypen</a>“.</p></li>
<li><p><code translate="no">params</code>: Zusätzliche Konfigurationsoptionen für die Erstellung des Index.</p>
<ul>
<li><code translate="no">m</code>: Anzahl der Teilvektoren, in die der Vektor aufgeteilt werden soll.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">IVF_PQ</code> “-Index verfügbaren Erstellungsparametern finden Sie unter <a href="/docs/de/ivf-pq.md#Index-building-params">„Index-Erstellungsparameter</a>“.</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>In dieser Konfiguration:</p>
<ul>
<li><p><code translate="no">params</code>: Zusätzliche Konfigurationsoptionen für die Suche im Index.</p>
<ul>
<li><code translate="no">nprobe</code>: Anzahl der zu durchsuchenden Cluster.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">IVF_PQ</code> “-Index verfügbaren Suchparametern finden Sie unter <a href="/docs/de/ivf-pq.md#Index-specific-search-params">„Indexspezifische Suchparameter</a>“.</p></li>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die in „ <code translate="no">params</code> “ beim <a href="/docs/de/ivf-pq.md#Build-index">Erstellen eines Indexes</a> konfiguriert werden können.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsempfehlung</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Die Anzahl der Cluster, die beim Erstellen des Index mithilfe des k-Means-Algorithmus erstellt werden sollen.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl <strong>Bereich</strong>: [1, 65536]</p><p><strong>Standardwert</strong>: <code translate="no">128</code></p></td>
     <td><p>Größere Werte für „ <code translate="no">nlist</code> “ verbessern den Recall durch die Erstellung feinerer Cluster, verlängern jedoch die Dauer der Indexerstellung. Optimieren Sie die Einstellung entsprechend der Größe des Datensatzes und der verfügbaren Ressourcen. In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>Die Anzahl der Teilvektoren (die für die Quantisierung verwendet werden), in die jeder hochdimensionale Vektor während des Quantisierungsvorgangs unterteilt wird.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl <strong>Bereich</strong>: [1, 65536]</p><p><strong>Standardwert</strong>: Keiner</p></td>
     <td><p>Ein höherer Wert für „ <code translate="no">m</code> “ kann die Genauigkeit verbessern, erhöht jedoch auch die Rechenkomplexität und den Speicherbedarf. „ <code translate="no">m</code> “ muss ein Teiler der Vektordimension (<em>D</em>) sein, um eine korrekte Zerlegung zu gewährleisten. Ein häufig empfohlener Wert ist <em>m = D/2</em>.</p><p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>Die Anzahl der Bits, die zur Darstellung des Zentroid-Indexes jedes Teilvektors in der komprimierten Form verwendet werden. Sie bestimmt direkt die Größe jedes Codebuchs. Jedes Codebuch enthält<sup>2n Bits an</sup> Zentroid-Indizes. Wenn beispielsweise „ <code translate="no">nbits</code> “ auf 8 gesetzt ist, wird jeder Teilvektor durch einen 8-Bit-Zentroid-Index dargestellt. Dies ermöglicht<sup>2⁸</sup> (256) mögliche Zentroide im Codebuch für diesen Teilvektor.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl <strong>Bereich</strong>: [1, 24]</p><p><strong>Standardwert</strong>: <code translate="no">8</code></p></td>
     <td><p>Ein höherer Wert für „ <code translate="no">nbits</code> “ ermöglicht größere Codebücher, was potenziell zu einer genaueren Darstellung der ursprünglichen Vektoren führt. Dies bedeutet jedoch auch, dass mehr Bits zum Speichern jedes Indexes verwendet werden, was zu einer geringeren Komprimierung führt. In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Ein boolesches Flag, das steuert, ob während der Suche ein Verfeinerungsschritt angewendet wird. Bei der Verfeinerung werden die anfänglichen Ergebnisse neu geordnet, indem die exakten Abstände zwischen dem Abfragevektor und den Kandidaten berechnet werden.</p></td>
     <td><p><strong>Typ</strong>: Boolescher <strong>Wert Bereich</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Standardwert</strong>: <code translate="no">false</code></p></td>
     <td><p>Stellen Sie den Wert auf „ <code translate="no">true</code> “, wenn hohe Genauigkeit unerlässlich ist und Sie etwas längere Suchzeiten in Kauf nehmen können. Verwenden Sie „ <code translate="no">false</code> “, wenn Geschwindigkeit Priorität hat und ein geringfügiger Kompromiss bei der Genauigkeit akzeptabel ist.</p><p>Wenn „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ gesetzt ist, muss auch „ <code translate="no">refine_type</code> “ festgelegt werden; andernfalls wird keine Verfeinerung durchgeführt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Legt die Genauigkeit der während des Verfeinerungsprozesses verwendeten Daten fest. Diese Genauigkeit muss höher sein als die der komprimierten Vektoren (wie durch die Parameter „ <code translate="no">m</code> “ und „ <code translate="no">nbits</code> “ festgelegt). Erforderlich, wenn „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ gesetzt ist.</p></td>
     <td><p><strong>Typ</strong>: Zeichenkette <strong>Bereich</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Standardwert</strong>: Keine</p></td>
     <td><p>Verwenden Sie „ <code translate="no">FP32</code> “ oder „ <code translate="no">FLAT</code> “ für maximale Genauigkeit bei höherem Speicherbedarf oder „ <code translate="no">SQ6</code> “ bzw. „<code translate="no">SQ8</code> “ für eine bessere Komprimierung. „ <code translate="no">BF16</code> “ und „ <code translate="no">FP16</code> “ bieten eine ausgewogene Alternative.</p></td>
   </tr>
</table>
<p>Standardmäßig trainiert IVF_PQ das k-Means-Clustering, das die „ <code translate="no">nlist</code> “-Partitionen mithilfe von <strong>SuperKMeans</strong> erstellt, einer optimierten k-Means-Implementierung (<code translate="no">use_super_kmeans</code>, Standardwert ist <code translate="no">true</code>). Wenn die Vektordimension unter 32 liegt, greift der Indexaufbau automatisch auf das Standard-k-Means-Clustering zurück. Um SuperKMeans zu deaktivieren, setzen Sie „ <code translate="no">use_super_kmeans</code> “ in der Indexerstellungsdatei „ <code translate="no">params</code> “ auf „ <code translate="no">false</code> “.</p>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/ivf-pq.md#Search-on-index">der Suche im Index</a> in der Datei „ <code translate="no">search_params.params</code> “ konfiguriert werden können.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsvorschlag</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Die Anzahl der Cluster, in denen nach Kandidaten gesucht werden soll.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl <strong>Bereich</strong>: [1, <em>nlist</em>]</p><p><strong>Standardwert</strong>: <code translate="no">8</code></p></td>
     <td><p>Höhere Werte ermöglichen die Suche in mehr Clustern, was den Recall durch Erweiterung des Suchbereichs verbessert, jedoch auf Kosten einer erhöhten Abfragelatenz geht. Stellen Sie „ <code translate="no">nprobe</code> “ proportional zu „ <code translate="no">nlist</code> “ ein, um Geschwindigkeit und Genauigkeit in Einklang zu bringen.</p><p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Der Vergrößerungsfaktor, der steuert, wie viele zusätzliche Kandidaten während der Verfeinerungsphase (Reranking) im Verhältnis zu den angeforderten Top-K-Ergebnissen geprüft werden. Gilt nur, wenn der Index mit der Einstellung „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ erstellt wurde.</p></td>
     <td><p><strong>Typ</strong>: Float <strong>Bereich</strong>: [1, <em>float_max</em>)</p><p><strong>Standardwert</strong>: <code translate="no">1</code></p></td>
     <td><p>Höhere Werte für „ <code translate="no">refine_k</code> “ können den Recall und die Genauigkeit verbessern, erhöhen jedoch auch die Suchzeit und den Ressourcenverbrauch. Ein Wert von 1 bedeutet, dass der Verfeinerungsprozess nur die anfänglichen Top-K-Ergebnisse berücksichtigt.</p></td>
   </tr>
</table>
