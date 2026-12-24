---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  Der Index „SPARSE_INVERTED_INDEX“ ist ein von Milvus verwendeter Indextyp, der
  der effizienten Speicherung und Suche von spärlichen Vektoren dient. Dieser
  Indextyp nutzt die Prinzipien der invertierten Indizierung, um eine
  hocheffiziente Suchstruktur für spärliche Daten zu schaffen.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>Der „ <code translate="no">SPARSE_INVERTED_INDEX</code> “-Index ist ein von Milvus verwendeter Indextyp zum effizienten Speichern und Durchsuchen spärlicher Vektoren. Er erstellt eine invertierte Struktur aus den von Null verschiedenen Dimensionen in spärlichen Vektoren. Sie können diesen Index für die BM25-Volltextsuche und für die Suche nach spärlichen Einbettungen auf Basis des Skalarprodukts verwenden.</p>
<p>Weitere Informationen zu spärlichen Vektorfeldern, Metriktypen und der Volltextsuche finden Sie unter <a href="/docs/de/sparse_vector.md">„Spärliche Vektoren</a>“, <a href="/docs/de/metric.md">„Metriktypen</a>“ und <a href="/docs/de/full-text-search.md">„Volltextsuche</a>“.</p>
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
    </button></h2><p>Um in Milvus einen „ <code translate="no">SPARSE_INVERTED_INDEX</code> “-Index für ein spärliches Vektorfeld zu erstellen, verwenden Sie die Methode „ <code translate="no">add_index()</code> “ und geben Sie die Parameter „ <code translate="no">index_type</code> “, „ <code translate="no">metric_type</code> “ und „index“ an.</p>
<p>Für die BM25-Volltextsuche erstellen Sie den Index auf dem spärlichen Vektorfeld, das von einer BM25-Funktion generiert wurde. Setzen Sie „ <code translate="no">metric_type</code> “ auf „ <code translate="no">BM25</code> “.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Für die Suche in spärlichen Einbettungen erstellen Sie den Index auf einem spärlichen Vektorfeld, das extern generierte spärliche Vektoren speichert. Setzen Sie „ <code translate="no">metric_type</code> “ auf „ <code translate="no">IP</code> “.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>In den vorstehenden Konfigurationen:</p>
<ul>
<li><p><code translate="no">index_type</code>: Der Typ des zu erstellenden Index. Setzen Sie diesen Wert auf „ <code translate="no">SPARSE_INVERTED_INDEX</code> “.</p></li>
<li><p><code translate="no">metric_type</code>: Die Metrik, die zur Berechnung der Ähnlichkeit zwischen spärlichen Vektoren verwendet wird. Gültige Werte:</p>
<ul>
<li><p><code translate="no">BM25</code>: Verwendet die BM25-Relevanzbewertung für die Volltextsuche.</p></li>
<li><p><code translate="no">IP</code> (Inneres Produkt): Misst die Ähnlichkeit von spärlichen Vektoren mithilfe des Skalarprodukts.</p></li>
</ul>
<p>Weitere Informationen finden Sie unter <a href="/docs/de/metric.md">„Metriktypen</a> “ und <a href="/docs/de/full-text-search.md">„Volltextsuche</a>“.</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: Der Algorithmus, der zum Erstellen und Abfragen des Indexes verwendet wird. Gültige Werte:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: „Document-at-a-Time“-MaxScore-Abfrageverarbeitung. Dies ist die Standardeinstellung für „ <code translate="no">BM25</code> “. Hintergrundinformationen finden Sie unter <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">„Abfrageauswertung: Strategien und Optimierungen</a>“.</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: „Document-at-a-Time“-WAND-Abfrageverarbeitung. Dieser Algorithmus eignet sich für kleinere „topK“-Werte oder kürzere Abfragen. Hintergrundinformationen finden Sie unter <a href="https://dl.acm.org/doi/10.1145/956863.956944">„Effiziente Abfrageauswertung mithilfe eines zweistufigen Abrufprozesses</a>“.</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Einfache „Term-at-a-Time“-Abfrageverarbeitung. Verwenden Sie diese Option als Ausgangsbasis oder wenn sich die Bewertung dynamisch an globale Sammlungsstatistiken wie die durchschnittliche Dokumentlänge anpassen soll.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: „MaxScore“-Abfrageverarbeitung mit Max-Score-Metadaten auf Blockebene. Hintergrundinformationen finden Sie unter <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">„Schnellere Top-k-Dokumentenabfrage mithilfe von Block-Max-Indizes</a>“.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: WAND-Abfrageverarbeitung mit Max-Score-Metadaten auf Blockebene. Weitere Informationen finden Sie unter <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">„Schnellere Top-k-Dokumentensuche mit Block-Max-Indizes</a>“.</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Ein spärlicher invertierter Index auf Basis fester Dokument-ID-Fenster mit SIMD-Beschleunigung für die Suche. Dies ist die Standardeinstellung für „ <code translate="no">IP</code> “. Weitere Informationen finden Sie im <a href="https://arxiv.org/abs/2509.08395">SINDI-Artikel</a>.</p></li>
</ul>
<p>Wenn Sie „ <code translate="no">inverted_index_algo</code> “ nicht angeben, wählt Milvus den Standardalgorithmus basierend auf „ <code translate="no">metric_type</code> “ aus: „ <code translate="no">DAAT_MAXSCORE</code> “ für „ <code translate="no">BM25</code> “ und „ <code translate="no">SINDI</code> “ für „ <code translate="no">IP</code> “.</p>
<p>Weitere Informationen zu den für den Index „ <code translate="no">SPARSE_INVERTED_INDEX</code> “ verfügbaren Erstellungsparametern finden Sie unter <a href="/docs/de/sparse-inverted-index.md#Index-building-params">„Index-Erstellungsparameter</a>“.</p></li>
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
<p>Für die BM25-Volltextsuche verwenden Sie den Rohtext als Abfrage. Milvus wandelt den Abfragetext mithilfe der BM25-Funktion in einen spärlichen Vektor um.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Für die Suche mit spärlichen Einbettungen verwenden Sie ein spärliches Vektorwörterbuch als Abfragevektor.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>Standardmäßig verwendet Milvus den für den Index konfigurierten Suchalgorithmus.</p>
<p>Weitere Informationen zu den für den „ <code translate="no">SPARSE_INVERTED_INDEX</code> “-Index verfügbaren Suchparametern finden Sie unter <a href="/docs/de/sparse-inverted-index.md#Index-specific-search-params">„Indexspezifische Suchparameter</a>“.</p>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die in „ <code translate="no">params</code> “ beim <a href="/docs/de/sparse-inverted-index.md#Build-index">Erstellen eines Indexes</a> konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsempfehlung</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>Der für die Erstellung und Abfrage des Index verwendete Algorithmus. Er bestimmt, wie der Index Abfragen verarbeitet.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Standardwert: „ <code translate="no">"DAAT_MAXSCORE"</code> “ für „ <code translate="no">BM25</code> “; „ <code translate="no">"SINDI"</code> “ für „ <code translate="no">IP</code> “.</p></td>
     <td><p>Verwenden Sie „ <code translate="no">"DAAT_MAXSCORE"</code> “ für BM25-Volltextsuch-Workloads mit hohen k-Werten oder Abfragen mit vielen Suchbegriffen.</p><p>Verwenden Sie „ <code translate="no">"DAAT_WAND"</code> “ für BM25-Workloads mit kleinen k-Werten oder kurzen Suchanfragen.</p><p>Verwenden Sie „ <code translate="no">"TAAT_NAIVE"</code> “ als Basis oder wenn sich die Bewertung dynamisch an globale Sammlungsstatistiken wie die durchschnittliche Dokumentlänge anpassen soll.</p><p>Verwenden Sie „ <code translate="no">"BLOCK_MAX_MAXSCORE"</code> “ oder „ <code translate="no">"BLOCK_MAX_WAND"</code> “, um Metadaten zum Maximalwert auf Blockebene für das Abfragen-Pruning zu nutzen.</p><p>Verwenden Sie „ <code translate="no">"SINDI"</code> “ für die Suche mit spärlichen Einbettungen in Verbindung mit „ <code translate="no">IP</code> “.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Steuert die Speichergenauigkeit der Werte der Posting-Liste im Index. Typen mit geringerer Genauigkeit reduzieren den Speicherbedarf und beschleunigen die Suche, möglicherweise auf Kosten der Wiederauffindbarkeit. Der gewählte Typ wird im Index gespeichert und beim Laden automatisch wiederhergestellt.</p></td>
     <td><p>Für „ <code translate="no">IP</code> “: <code translate="no">fp16</code> (Standard), <code translate="no">fp32</code>, <code translate="no">e5m7</code></p><p>Für „ <code translate="no">BM25</code> “: <code translate="no">u16</code> (Standard), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> ist ein Alias für <code translate="no">u4_lut_u12</code>. Weitere Informationen finden Sie in den [Hinweisen zur Quantisierung](#Quantization-quant_type).</p></td>
     <td><p>Verwenden Sie die Standardeinstellungen, es sei denn, Sie müssen den Kompromiss zwischen Speicherbedarf und Genauigkeit anpassen.</p><p>Verwenden Sie für <code translate="no">IP</code> die Option „ <code translate="no">fp32</code> “, um die Bewertung mit voller Genauigkeit wiederherzustellen, oder „ <code translate="no">e5m7</code> “, um den geringsten Speicherbedarf zu erzielen (erfordert SINDI mit „ <code translate="no">sindi_window_size</code> “ 4096, Index-Engine-Version 11 oder höher und keinen Block-Codec).</p><p>Für <code translate="no">BM25</code> erfordert <code translate="no">u8</code> einen versiegelten SINDI-Index (Index-Engine-Version 11 oder höher); <code translate="no">auto</code> wählt <code translate="no">u8</code> oder <code translate="no">u16</code> für versiegelte SINDI-Indizes basierend auf <code translate="no">bm25_u8_max_overflow_ratio</code> sowie <code translate="no">u16</code> für andere Indizes.</p><p>Die U4-LUT-Typen erfordern einen versiegelten SINDI-BM25-Index, der ohne Verfeinerung und ohne Block-Codec erstellt wurde (<code translate="no">u4_lut_u12</code> begrenzt <code translate="no">sindi_window_size</code> auf 4096; <code translate="no">u4_lut_u16</code> erlaubt bis zu 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>Der Codec, der zur Komprimierung von Posting-Listen für Nicht-SINDI-Algorithmen verwendet wird. SINDI-Indizes verwenden stattdessen ihre eigene fensterbasierte Kodierung, und die <code translate="no">quant_type</code> -Werte <code translate="no">e5m7</code> sowie die U4-LUT erfordern ausdrücklich, dass dieser Parameter nicht gesetzt wird.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Standardwert: „ <code translate="no">block_adaptive</code> “ bei Index-Engine-Version 11 oder höher; „ <code translate="no">block_streamvbyte</code> “ bei älteren Engines.</p></td>
     <td><p>Lassen Sie diesen Parameter ungesetzt, es sei denn, Sie benötigen einen bestimmten Codec. „ <code translate="no">block_adaptive</code> “ bietet im Allgemeinen das beste Verhältnis zwischen Komprimierung und Geschwindigkeit.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Größe der Blöcke, die von den „block-max“-Algorithmen „ <code translate="no">BLOCK_MAX_MAXSCORE</code> “ und „ <code translate="no">BLOCK_MAX_WAND</code> “ verwendet werden. Gilt nur, wenn „ <code translate="no">inverted_index_algo</code> “ einen dieser beiden Werte annimmt.</p></td>
     <td><p>Bereich: [1, 2147483647]</p><p>Standardwert: 128</p></td>
     <td><p>Kleinere Blöcke ermöglichen eine feinere Abfrageoptimierung auf Kosten eines größeren Indexes. Behalten Sie den Standardwert bei, sofern Benchmark-Tests für Ihre Arbeitslast nichts anderes nahelegen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Größe der vom SINDI-Algorithmus verwendeten Dokument-ID-Fenster. Gilt nur, wenn „ <code translate="no">inverted_index_algo</code> “ auf „ <code translate="no">SINDI</code> “ gesetzt ist.</p></td>
     <td><p>Bereich: [1024, 65535]</p><p>Standardwert: 4096</p></td>
     <td><p>Kleinere Fenster verbessern die Granularität der Abfrageverfeinerung und die Suchgeschwindigkeit, erhöhen jedoch die Indexgröße; größere Fenster bewirken das Gegenteil. Behalten Sie den Standardwert bei, sofern Benchmark-Ergebnisse nichts anderes nahelegen. „ <code translate="no">e5m7</code> “ erfordert, dass dieser Wert 4096 beträgt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Erstellt einen SINDI-IP-Index mit vollständiger Unterstützung für die Abfrageverfeinerung, was eine genaue Neureihung grober Kandidaten zum Zeitpunkt der Suche mittels „ <code translate="no">refine_k</code> “ und „ <code translate="no">refine_query_mass_percentage</code> “ ermöglicht. Gilt nur für SINDI-Indizes auf „ <code translate="no">IP</code> “-Feldern mit „ <code translate="no">fp16</code> “- oder „ <code translate="no">e5m7</code> “-Quantisierung. Erfordert die Index-Engine-Version 11 oder höher. Verfügbar ab Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Standardwert: <code translate="no">false</code></p></td>
     <td><p>Setzen Sie den Wert auf „ <code translate="no">true</code> “, wenn bei der IP-Sparse-Suche ein höherer Recall erforderlich ist und Sie zusätzliche Erstellungszeit sowie Speicherressourcen zur Verfügung haben. Bei Suchvorgängen auf verfeinerten Indizes kann „ <code translate="no">drop_ratio_search</code> “ nicht gesetzt werden; passen Sie „ <code translate="no">refine_k</code> “ und „ <code translate="no">refine_query_mass_percentage</code> “ an, um die Verfeinerung zu steuern.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Ordnet Dokumente innerhalb eines versiegelten SINDI-Index neu an, um die Datenlokalität und das Abfrage-Pruning zu verbessern. Suchergebnisse behalten die ursprünglichen Zeilen-IDs bei. Gilt nur für versiegelte SINDI-Indizes (wird ignoriert, solange die Datenmenge noch wächst). Erfordert Index-Engine-Version 11 oder höher. Verfügbar ab Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (Standard), „ <code translate="no">bp_kmeans</code> “ (rekursive Bisektion mit BP- und k-Means-Verbesserungen)</p></td>
     <td><p>Verwenden Sie „ <code translate="no">bp_kmeans</code> “ für große, überwiegend statische Sammlungen, bei denen die SINDI-Suchgeschwindigkeit entscheidend ist. Dies verlängert die Erstellungszeit.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Experimentell.</b> Aktiviert fensterlokale Score-Grenzwerte für versiegelte SINDI-Indizes; die Grenzwerte werden beim Laden unter Verwendung des jeweils aktiven Scorers neu abgeleitet. Gilt für versiegelte SINDI-Indizes mit der Quantisierung „ <code translate="no">IP</code> “ (<code translate="no">fp16</code>) oder „ <code translate="no">BM25</code> “ (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Erfordert die Index-Engine-Version 10 oder höher. Verfügbar ab Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Standardwert: <code translate="no">false</code></p></td>
     <td><p>Lassen Sie „ <code translate="no">false</code> “ deaktiviert. Diese Option ist experimentell: Aktivieren Sie sie nur, wenn Benchmarks oder Support-Empfehlungen einen Nutzen für Ihre Arbeitslast erkennen lassen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Wenn bei BM25 „ <code translate="no">quant_type</code> “ auf „ <code translate="no">auto</code> “ gesetzt ist, ist dies das maximale Verhältnis von Überlauf-Einträgen, ab dem der Index „ <code translate="no">u16</code> “ anstelle von „ <code translate="no">u8</code> “ auswählt. Gilt nur für BM25-Indizes, bei denen „ <code translate="no">quant_type</code> “ auf „ <code translate="no">auto</code> “ gesetzt ist. Verfügbar ab Milvus 3.0.3.</p></td>
     <td><p>Bereich: [0, 1]</p><p>Standardwert: 0,0001 (0,01 %)</p></td>
     <td><p>Erhöhen Sie diesen Wert, um „ <code translate="no">u16</code> “ häufiger zu bevorzugen (sicherere Bewertung, höherer Speicherbedarf); senken Sie ihn, um „ <code translate="no">u8</code> “ zu bevorzugen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Steuert die Sättigung der Termhäufigkeit bei der BM25-Bewertung. Dieser Parameter gilt nur, wenn „ <code translate="no">metric_type</code> “ auf „ <code translate="no">BM25</code> “ gesetzt ist.</p></td>
     <td><p>Empfohlener Bereich: [1,2; 2,0]</p><p>Standardwert: 1,2</p></td>
     <td><p>Erhöhen Sie diesen Wert, um der Termhäufigkeit bei der Dokumentenrangfolge mehr Gewicht zu verleihen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Steuert die Stärke der Normalisierung der Dokumentlänge für die BM25-Bewertung. Dieser Parameter gilt nur, wenn „ <code translate="no">metric_type</code> “ auf „ <code translate="no">BM25</code> “ gesetzt ist.</p></td>
     <td><p>Bereich: [0, 1]</p><p>Standardwert: 0,75</p></td>
     <td><p>Verwenden Sie einen höheren Wert, um eine stärkere Längennormalisierung anzuwenden. Verwenden Sie einen niedrigeren Wert, um den Einfluss der Dokumentlänge auf das Ranking zu verringern.</p></td>
   </tr>
</table>
<p><strong>Veraltete Parameter</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Veraltet. Milvus akzeptiert diesen Parameter aus Gründen der Abwärtskompatibilität, er hat jedoch keinen Einfluss mehr auf den Aufbau des Sparse-Index. Verwenden Sie „ <code translate="no">drop_ratio_search</code> “, um Rauschen bei der Abfrage zu reduzieren.</p></li>
<li><p><code translate="no">refine_factor</code>: Veralteter ganzzahliger Multiplikator, der aus Kompatibilitätsgründen beibehalten wurde. Die aktuelle spärliche Suche verwendet diesen Parameter nicht; die SINDI-Verfeinerung wird durch ` <code translate="no">refine_k</code>` gesteuert.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Quantisierung (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus speichert die Werte der Posting-Liste eines spärlichen Index mit einer konfigurierbaren Genauigkeit. Ein Typ mit geringerer Genauigkeit reduziert den Speicherbedarf und verbessert die Suchgeschwindigkeit, möglicherweise auf Kosten der Wiederauffindbarkeit:</p>
<ul>
<li><p><strong>IP-Felder</strong>: „ <code translate="no">fp16</code> “ (Standard), „ <code translate="no">fp32</code> “ und „ <code translate="no">e5m7</code> “. Verwenden Sie „ <code translate="no">fp32</code> “, wenn Sie eine Bewertung des Skalarprodukts mit voller Genauigkeit benötigen, oder „ <code translate="no">e5m7</code> “, wenn der Speicherbedarf im Vordergrund steht. „ <code translate="no">e5m7</code> “ erfordert den SINDI-Algorithmus mit „ <code translate="no">sindi_window_size</code> “ 4096, die Index-Engine-Version 11 oder höher sowie keinen Block-Codec.</p></li>
<li><p><strong>BM25-Felder</strong>: <code translate="no">u16</code> (Standard), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> und <code translate="no">auto</code>. <code translate="no">u8</code> und die U4-LUT-Typen erfordern einen versiegelten SINDI-Index der Index-Engine-Version 11 oder höher; <code translate="no">auto</code> wird bei versiegelten SINDI-Indizes zu <code translate="no">u8</code> oder <code translate="no">u16</code> aufgelöst (basierend auf <code translate="no">bm25_u8_max_overflow_ratio</code>) und bei anderen Indizes zu <code translate="no">u16</code>.</p></li>
</ul>
<p>Der konkrete Quantisierungstyp wird im Index gespeichert und beim Laden des Indexes automatisch wiederhergestellt, sodass Sie ihn beim Laden nicht erneut angeben müssen.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Komprimierung von Posting-Listen (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Bei Nicht-SINDI-Algorithmen werden Posting-Listen mit einem Block-Codec komprimiert: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> oder <code translate="no">block_adaptive</code>. Ab Index-Engine-Version 11 ist die Standardeinstellung „ <code translate="no">block_adaptive</code> “; bei älteren Engines ist standardmäßig „ <code translate="no">block_streamvbyte</code> “ eingestellt. SINDI-Indizes verwenden eine eigene fensterbasierte Kodierung, und die Quantisierungstypen „ <code translate="no">e5m7</code> “ sowie „U4 LUT“ erfordern ausdrücklich, dass dieser Parameter nicht gesetzt wird. In den meisten Fällen müssen Sie diesen Parameter nicht festlegen.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">SINDI-Optimierung<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (der Standardalgorithmus für „ <code translate="no">IP</code> “) gruppiert Dokument-IDs in Fenster fester Größe, was eine SIMD-beschleunigte Bewertung und ein Pruning auf Fensterebene ermöglicht. Die Parameter, die Sie am ehesten anpassen werden, sind:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: Steuert den Kompromiss zwischen der Granularität des Prunings (kleinere Fenster) und der Indexgröße (größere Fenster). Der Standardwert von 4096 eignet sich für die meisten Workloads.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: Ordnet Dokumente innerhalb eines versiegelten SINDI-Index neu an, um die Lokalität und das Pruning zu verbessern. Verwenden Sie „ <code translate="no">bp_kmeans</code> “ bei großen, überwiegend statischen Sammlungen.</p></li>
<li><p><code translate="no">refine</code>: Aktiviert die Verfeinerung der vollständigen Abfrage für SINDI-IP-Indizes. Erstellen Sie den Index mit der Einstellung „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ und passen Sie „ <code translate="no">refine_k</code> “ sowie „ <code translate="no">refine_query_mass_percentage</code> “ während der Suche an, um den Recall zu verbessern.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> und „ <code translate="no">sindi_bm25_filter_threshold</code> “: Begrenzung des Anteils des fensterlokalen Durchlaufs bei der SINDI-Posting-Vorfilterung zur Suchzeit. Behalten Sie die Standardeinstellungen bei, sofern Benchmark-Ergebnisse nichts anderes nahelegen.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> ist eine experimentelle Option zur Erstellungszeit für versiegelte SINDI-Indizes und ist standardmäßig deaktiviert.</p>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/sparse-inverted-index.md#Search-on-index">der Suche im Index</a> unter „ <code translate="no">search_params.params</code> “ konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsvorschlag</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>Der Anteil der kleinsten Werte, die bei der Suche ignoriert werden sollen, um Störsignale zu reduzieren.</p></td>
     <td><p>Bereich: [0,0; 1,0) (beispielsweise werden bei einem Wert von 0,2 die kleinsten 20 % der Werte ignoriert)</p></td>
     <td><p>Passen Sie diesen Parameter entsprechend der Sparsität und dem Rauschpegel Ihrer Abfragevektoren an.</p><p>Dieser Parameter steuert den Anteil der Werte mit geringer Größe, die bei der Suche verworfen werden. Eine Erhöhung dieses Werts (beispielsweise auf <code translate="no">0.2</code>) kann das Rauschen reduzieren und die Suche auf bedeutendere Komponenten konzentrieren, was die Präzision und Effizienz verbessern kann. Das Verwerfen weiterer Werte kann jedoch auch den Recall verringern, da potenziell relevante Signale ausgeschlossen werden. Wählen Sie einen Wert, der für Ihre Arbeitslast ein ausgewogenes Verhältnis zwischen Recall und Genauigkeit bietet.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Überschreibt den bei der Suche verwendeten Algorithmus zur Abfrageverarbeitung. Standardmäßig übernimmt die Suche den Algorithmus, mit dem der Index erstellt wurde.</p></td>
     <td><p><code translate="no">INHERIT</code> (Standard), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>In den meisten Fällen nicht festlegen. Ein SINDI-Index unterstützt nur <code translate="no">SINDI</code> oder <code translate="no">INHERIT</code>; andere Indizes können <code translate="no">SINDI</code> bei der Suche nicht verwenden.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Skaliert die im Index zwischengespeicherten Maximalwerte pro Dimension und steuert so, wie aggressiv die Algorithmen zur Abfrageverarbeitung Kandidaten aussortieren.</p></td>
     <td><p>Bereich: [0,5; 1,3]</p><p>Standardwert: 1,05</p></td>
     <td><p>Werte über 1,0 führen zu einer weniger aggressiven Reduzierung (sicherere Wiederauffindbarkeit, geringere Geschwindigkeit); Werte unter 1,0 führen zu einer aggressiveren Reduzierung. Behalten Sie den Standardwert bei, sofern Benchmark-Ergebnisse nichts anderes nahelegen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Minimale effektive Anzahl von Abfrageeinträgen ungleich Null (NNZ), ab der der MaxScore-Bewertungspfad für Bulk-Fenster verwendet wird. Verfügbar ab Milvus 3.0.3.</p></td>
     <td><p>Bereich: [0, 2147483647]</p><p>Standardwert: 20</p></td>
     <td><p>Behalten Sie den Standardwert bei.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Maximaler fensterlokaler Durchlaufanteil für die Vorfilterung bei der SINDI-IP-Einreichung. Die Einstellung „ <code translate="no">0</code> “ deaktiviert den Vorfilter. Gilt nur, wenn der Index SINDI mit „ <code translate="no">IP</code> “ verwendet. Verfügbar ab Milvus 3.0.5.</p></td>
     <td><p>Bereich: [0, 1]</p><p>Standardwert: 1/512 (≈ 0,002)</p></td>
     <td><p>Behalten Sie den Standardwert bei. Niedrigere Werte machen den Vorfilter aggressiver, wodurch zugunsten der Geschwindigkeit Abstriche bei der Wiederauffindbarkeit gemacht werden.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Maximaler fensterlokaler Durchlaufanteil für die SINDI-BM25-Posting-Vorfilterung. Die Einstellung „ <code translate="no">0</code> “ deaktiviert den Vorfilter. Gilt nur, wenn der Index SINDI mit <code translate="no">BM25</code> verwendet. Verfügbar ab Milvus 3.0.5.</p></td>
     <td><p>Bereich: [0, 1]</p><p>Standardwert: 1/64 (≈ 0,0156)</p></td>
     <td><p>Behalten Sie den Standardwert bei. Niedrigere Werte machen den Vorfilter aggressiver, wodurch zugunsten der Geschwindigkeit Abstriche bei der Recall-Rate gemacht werden.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Multiplikator für den von der SINDI-Verfeinerung verwendeten groben Kandidatenpool: Die Poolgröße beträgt <code translate="no">ceil(k × refine_k)</code>. Wirkt nur bei Indizes, die mit der Einstellung „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ erstellt wurden; bei Suchvorgängen auf solchen Indizes kann „ <code translate="no">drop_ratio_search</code> “ nicht festgelegt werden. Unterstützt nur die Top-k-Suche (Bereichssuche und Iteratoren erfordern den Standardwert). Verfügbar ab Milvus 3.0.5.</p></td>
     <td><p>Bereich: [1,0, +∞)</p><p>Standardwert: 1,0</p></td>
     <td><p>Erhöhen Sie diesen Wert (z. B. auf 2,0–5,0), um den Recall bei verfeinerten Indizes zu verbessern, was jedoch zu einer höheren Suchlatenz führt.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Anteil der Abfragegewichtung, der in der groben Phase der SINDI-Verfeinerung beibehalten wird und auf indizierte Dimensionen angewendet wird. Wirkt sich nur auf Indizes aus, die mit der Einstellung „ <code translate="no">refine</code> “ auf „ <code translate="no">true</code> “ erstellt wurden. Unterstützt nur die Top-k-Suche (Bereichssuche und Iteratoren erfordern den Standardwert). Verfügbar ab Milvus 3.0.5.</p></td>
     <td><p>Bereich: (0, 1]</p><p>Standardwert: 1,0</p></td>
     <td><p>Senken Sie den Wert unter 1,0, um die Grobphase bei sehr langen Abfragen zu beschleunigen; behalten Sie den Wert 1,0 bei, sofern der Recall-Verlust akzeptabel ist.</p></td>
   </tr>
</table>
