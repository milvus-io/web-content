---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  Der IVF_SQ8-Index ist ein quantisierungsbasierter Indizierungsalgorithmus, der
  speziell für die Bewältigung großer Herausforderungen bei der
  Ähnlichkeitssuche entwickelt wurde. Dieser Indextyp ermöglicht schnellere
  Suchvorgänge bei deutlich geringerem Speicherbedarf im Vergleich zu Methoden
  der vollständigen Suche.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p>Der <strong>IVF_SQ8-Index</strong> ist ein <strong>quantisierungsbasierter</strong> Indizierungsalgorithmus, der für die Bewältigung großer Herausforderungen bei der Ähnlichkeitssuche entwickelt wurde. Dieser Indextyp ermöglicht schnellere Suchvorgänge bei deutlich geringerem Speicherbedarf im Vergleich zu exhaustiven Suchmethoden.</p>
<h2 id="Overview" class="common-anchor-header">Übersicht<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>Der IVF_SQ8-Index basiert auf zwei Schlüsselkomponenten:</p>
<ul>
<li><p><strong>Inverted File (IVF)</strong>: Organisiert die Daten in Cluster, sodass sich der Suchalgorithmus ausschließlich auf die relevantesten Teilmengen von Vektoren konzentrieren kann.</p></li>
<li><p><strong>Skalare Quantisierung (SQ8)</strong>: Komprimiert die Vektoren in eine kompaktere Form, wodurch der Speicherbedarf drastisch reduziert wird, während gleichzeitig genügend Präzision für schnelle Ähnlichkeitsberechnungen erhalten bleibt.</p></li>
</ul>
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
    </button></h3><p>IVF ist vergleichbar mit dem Anlegen eines Index in einem Buch. Anstatt jede Seite (oder in unserem Fall jeden Vektor) zu durchsuchen, schlägt man bestimmte Schlüsselwörter (Cluster) im Index nach, um schnell die relevanten Seiten (Vektoren) zu finden. In unserem Szenario werden Vektoren in Cluster gruppiert, und der Algorithmus sucht innerhalb einiger weniger Cluster, die dem Abfragevektor naheliegen.</p>
<p>So funktioniert es:</p>
<ol>
<li><p><strong>Clusterbildung:</strong> Ihr Vektordatensatz wird mithilfe eines Clustering-Algorithmus wie k-Means in eine festgelegte Anzahl von Clustern unterteilt. Jeder Cluster hat ein Zentrum (einen repräsentativen Vektor für den Cluster).</p></li>
<li><p><strong>Zuordnung:</strong> Jeder Vektor wird dem Cluster zugeordnet, dessen Zentrum ihm am nächsten liegt.</p></li>
<li><p><strong>Invertierter Index:</strong> Es wird ein Index erstellt, der jedes Clusterzentrum der Liste der diesem Cluster zugeordneten Vektoren zuordnet.</p></li>
<li><p><strong>Suche:</strong> Bei der Suche nach den nächsten Nachbarn vergleicht der Suchalgorithmus Ihren Suchvektor mit den Clusterzentren und wählt den oder die vielversprechendsten Cluster aus. Die Suche wird dann auf die Vektoren innerhalb dieser ausgewählten Cluster eingegrenzt.</p></li>
</ol>
<p>Weitere Informationen zu den technischen Details finden Sie unter <a href="/docs/de/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Die skalare Quantisierung (SQ) ist eine Technik, mit der die Größe hochdimensionaler Vektoren reduziert wird, indem ihre Werte durch kleinere, kompaktere Darstellungen ersetzt werden. <strong>Die SQ8-Variante</strong> verwendet 8-Bit-Ganzzahlen anstelle der üblichen 32-Bit-Gleitkommazahlen, um jeden Dimensionswert eines Vektors zu speichern. Dies reduziert den für die Speicherung der Daten erforderlichen Speicherbedarf erheblich.</p>
<p>Milvus wendet standardmäßig die 8-Bit-Variante an. Wenn der Speicher extrem knapp ist, können Sie mit dem Parameter „ <code translate="no">sq_type</code> “ für die Indexerstellung auch auf die ressourcenschonenderen Varianten „ <code translate="no">SQ6</code> “ oder „ <code translate="no">SQ4</code> “ umschalten, was jedoch mit gewissen Genauigkeitseinbußen verbunden ist. Weitere Informationen finden Sie unter <a href="/docs/de/ivf-sq8.md#Index-building-params">„Parameter für die Indexerstellung</a>“.</p>
<p>So funktioniert SQ8:</p>
<ol>
<li><p><strong>Bereichsermittlung:</strong> Zunächst werden der Minimal- und der Maximalwert innerhalb des Vektors ermittelt. Dieser Bereich definiert die Grenzen für die Quantisierung.</p></li>
<li><p><strong>Normalisierung:</strong> Normalisieren Sie die Vektorwerte mithilfe der folgenden Formel auf einen Bereich zwischen 0 und 1:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Dadurch wird sichergestellt, dass alle Werte proportional in einen standardisierten Bereich abgebildet werden, wodurch sie für die Komprimierung vorbereitet werden.</p></li>
<li><p><strong>8-Bit-Komprimierung:</strong> Multiplizieren Sie den normalisierten Wert mit 255 (dem Maximalwert für eine 8-Bit-Ganzzahl) und runden Sie das Ergebnis auf die nächste Ganzzahl. Dadurch wird jeder Wert effektiv in eine 8-Bit-Darstellung komprimiert.</p></li>
</ol>
<p>Angenommen, Sie haben einen Dimensionswert von 1,2 mit einem Minimalwert von -1,7 und einem Maximalwert von 2,3. Die folgende Abbildung zeigt, wie SQ8 angewendet wird, um einen float32-Wert in eine int8-Ganzzahl umzuwandeln.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Der IVF_SQ8-Index kombiniert IVF und SQ8, um Ähnlichkeitssuchen effizient durchzuführen:</p>
<ol>
<li><p><strong>IVF grenzt den Suchbereich ein</strong>: Der Datensatz wird in Cluster unterteilt, und wenn eine Abfrage gestellt wird, vergleicht IVF zunächst die Abfrage mit den Clusterzentren und wählt die relevantesten Cluster aus.</p></li>
<li><p><strong>SQ8 beschleunigt die Abstandsberechnungen</strong>: Innerhalb der ausgewählten Cluster komprimiert SQ8 die Vektoren in 8-Bit-Ganzzahlen, wodurch der Speicherbedarf reduziert und die Abstandsberechnungen beschleunigt werden.</p></li>
</ol>
<p>Durch den Einsatz von IVF zur Fokussierung der Suche und von SQ8 zur Beschleunigung der Berechnungen erzielt IVF_SQ8 sowohl schnelle Suchzeiten als auch Speichereffizienz.</p>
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
    </button></h2><p>Um in Milvus einen „ <code translate="no">IVF_SQ8</code> “-Index für ein Vektorfeld zu erstellen, verwenden Sie die Methode „ <code translate="no">add_index()</code> “ und geben Sie dabei „ <code translate="no">index_type</code> “, „ <code translate="no">metric_type</code> “ sowie weitere Parameter für den Index an.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In dieser Konfiguration:</p>
<ul>
<li><p><code translate="no">index_type</code>: Der Typ des zu erstellenden Index. Setzen Sie den Wert in diesem Beispiel auf „ <code translate="no">IVF_SQ8</code> “.</p></li>
<li><p><code translate="no">metric_type</code>: Die Methode zur Berechnung des Abstands zwischen Vektoren. Zu den unterstützten Werten gehören „ <code translate="no">COSINE</code> “, „ <code translate="no">L2</code> “ und „ <code translate="no">IP</code> “. Weitere Informationen finden Sie unter <a href="/docs/de/metric.md">„Metriktypen</a>“.</p></li>
<li><p><code translate="no">params</code>: Zusätzliche Konfigurationsoptionen für die Indexerstellung.</p>
<ul>
<li><code translate="no">nlist</code>: Anzahl der Cluster, die während der Indexerstellung mithilfe des k-Means-Algorithmus erstellt werden sollen.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">IVF_SQ8</code> “-Index verfügbaren Erstellungsparametern finden Sie unter <a href="/docs/de/ivf-sq8.md#Index-building-params">„Index-Erstellungsparameter</a>“.</p></li>
</ul>
<p>Sobald die Indexparameter konfiguriert sind, können Sie den Index erstellen, indem Sie die Methode „ <code translate="no">create_index()</code> “ direkt aufrufen oder die Indexparameter an die Methode „ <code translate="no">create_collection</code> “ übergeben. Weitere Informationen finden Sie unter <a href="/docs/de/create-collection.md">„Sammlung erstellen</a>“.</p>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: Anzahl der Cluster, in denen nach Kandidaten gesucht werden soll.</li>
</ul>
<p>Weitere Informationen zu den für den „ <code translate="no">IVF_SQ8</code> “-Index verfügbaren Suchparametern finden Sie unter <a href="/docs/de/ivf-sq8.md#Index-specific-search-params">„Indexspezifische Suchparameter</a>“.</p></li>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die in „ <code translate="no">params</code> “ beim <a href="/docs/de/ivf-sq8.md#Build-index">Erstellen eines Indexes</a> konfiguriert werden können.</p>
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
     <td><p>Die Anzahl der Cluster, die beim Erstellen des Index mithilfe des k-Means-Algorithmus gebildet werden sollen.</p></td>
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [1, 65536]</p>
<p><strong>Standardwert</strong>: <code translate="no">128</code></p></td>
     <td><p>Größere Werte für „ <code translate="no">nlist</code> “ verbessern den Recall durch die Erstellung feinerer Cluster, verlängern jedoch die Dauer der Indexerstellung. Optimieren Sie den Wert entsprechend der Datensatzgröße und den verfügbaren Ressourcen.
 In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>Die Variante der skalaren Quantisierung, die zur Komprimierung von Vektoren verwendet wird. „ <code translate="no">SQ8</code> “ speichert jeden Dimensionswert als 8-Bit-Ganzzahl; „ <code translate="no">SQ6</code> “ und „ <code translate="no">SQ4</code> “ speichern 6- bzw. 4-Bit-Codes, um den Speicherbedarf zu verringern, was jedoch auf Kosten der Genauigkeit geht.</p></td>
     <td><p><strong>Typ</strong>: Zeichenkette
 <strong>Bereich</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Standardwert</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>Der Standardwert „ <code translate="no">SQ8</code> “ bietet ein ausgewogenes Verhältnis zwischen Speicherverbrauch und Genauigkeit.
Wählen Sie „ <code translate="no">SQ6</code> “ oder „ <code translate="no">SQ4</code> “ nur, wenn der Speicherplatz sehr knapp ist und ein geringer Genauigkeitsverlust akzeptabel ist.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Ein boolesches Flag, das steuert, ob während der Suche ein Verfeinerungsschritt angewendet wird. Bei der Verfeinerung werden die ursprünglichen Ergebnisse neu geordnet, indem die exakten Abstände zwischen dem Abfragevektor und den Kandidaten berechnet werden.</p></td>
     <td><p><strong>Typ</strong>: Boolesch
 <strong>Bereich</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Standardwert</strong>: <code translate="no">false</code></p></td>
     <td><p>Setzen Sie den Wert auf „ <code translate="no">true</code> “, wenn hohe Genauigkeit unerlässlich ist und Sie etwas längere Suchzeiten in Kauf nehmen können. Verwenden Sie „ <code translate="no">false</code> “, wenn Geschwindigkeit Priorität hat und ein geringfügiger Kompromiss bei der Genauigkeit akzeptabel ist.</p>
<p>Wenn „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ gesetzt ist, muss auch „ <code translate="no">refine_type</code> “ festgelegt werden; andernfalls wird keine Verfeinerung durchgeführt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Legt die Genauigkeit der während des Verfeinerungsprozesses verwendeten Daten fest. Diese Genauigkeit muss höher sein als die der komprimierten Vektoren (wie durch den Parameter „ <code translate="no">sq_type</code> “ festgelegt). Erforderlich, wenn „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ gesetzt ist.</p></td>
     <td><p><strong>Typ</strong>: Zeichenkette
 <strong>Bereich</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Standardwert</strong>: Keine</p></td>
     <td><p>Verwenden Sie „ <code translate="no">FP32</code> “ oder „ <code translate="no">FLAT</code> “ für maximale Genauigkeit bei höherem Speicherbedarf oder „ <code translate="no">SQ6</code> “ bzw. „<code translate="no">SQ8</code> “ für eine bessere Komprimierung. „ <code translate="no">BF16</code> “ und „ <code translate="no">FP16</code> “ bieten eine ausgewogene Alternative.</p></td>
   </tr>
</table>
<p>Standardmäßig trainiert IVF_SQ8 das k-Means-Clustering, das die „ <code translate="no">nlist</code> “-Partitionen mithilfe von <strong>SuperKMeans</strong> erstellt, einer optimierten k-Means-Implementierung (<code translate="no">use_super_kmeans</code>, Standardwert ist <code translate="no">true</code>). Wenn die Vektordimension unter 32 liegt, greift der Indexaufbau automatisch auf das Standard-k-Means-Clustering zurück. Um SuperKMeans zu deaktivieren, setzen Sie „ <code translate="no">use_super_kmeans</code> “ in der Indexerstellungsdatei „ <code translate="no">params</code> “ auf „ <code translate="no">false</code> “.</p>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/ivf-sq8.md#Search-on-index">der Suche im Index</a> in der Datei „ <code translate="no">search_params.params</code> “ konfiguriert werden können.</p>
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
     <td><p><strong>Typ</strong>: Ganzzahl
 <strong>Bereich</strong>: [1, <em>nlist</em>]</p>
<p><strong>Standardwert</strong>: <code translate="no">8</code></p></td>
     <td><p>Höhere Werte ermöglichen die Suche in mehr Clustern, was den Recall durch Erweiterung des Suchbereichs verbessert, jedoch auf Kosten einer erhöhten Abfragelatenz geht.
Stellen Sie „ <code translate="no">nprobe</code> “ proportional zu „ <code translate="no">nlist</code> “ ein, um Geschwindigkeit und Genauigkeit in Einklang zu bringen.</p>
<p>In den meisten Fällen empfehlen wir, einen Wert innerhalb dieses Bereichs festzulegen: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Der Vergrößerungsfaktor, der steuert, wie viele zusätzliche Kandidaten während der Verfeinerungsphase (Reranking) im Verhältnis zu den angeforderten Top-K-Ergebnissen geprüft werden. Gilt nur, wenn der Index mit der Einstellung „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ erstellt wurde.</p></td>
     <td><p><strong>Typ</strong>: Float
 <strong>Bereich</strong>: [1, <em>float_max</em>)</p>
<p><strong>Standardwert</strong>: <code translate="no">1</code></p></td>
     <td><p>Höhere Werte für „ <code translate="no">refine_k</code> “ können den Recall und die Genauigkeit verbessern, erhöhen jedoch auch die Suchzeit und den Ressourcenverbrauch. Ein Wert von 1 bedeutet, dass der Verfeinerungsprozess nur die anfänglichen Top-K-Ergebnisse berücksichtigt.</p></td>
   </tr>
</table>
