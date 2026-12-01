---
id: choose-between-function-chain-and-rerank-functions.md
title: >-
  Wählen Sie zwischen Funktionsketten und Rerank-FunktionenCompatible with
  Milvus 3.0.0+
summary: >-
  Wählen Sie je nach Szenario zwischen eigenständigen Rerank-Funktionen und
  Funktionsketten und konvertieren Sie vorhandene Ranker vom Typ „Weighted“,
  „RRF“, „Decay“ und „Model“.
beta: Milvus 3.0.0+
---
<h1 id="Choose-Between-Function-Chain-and-Rerank-Functions" class="common-anchor-header">Wählen Sie zwischen Funktionsketten und Rerank-Funktionen<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Choose-Between-Function-Chain-and-Rerank-Functions" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus bietet zwei Möglichkeiten zur Neureihung von Suchergebnissen: eigenständige <a href="/docs/de/weighted-ranker.md">Rerank-Funktionen</a> (<code translate="no">ranker</code>) für gängige einstufige Ranking-Muster und <strong>Funktionsketten</strong> (<code translate="no">function_chains</code>) für benutzerdefinierte mehrstufige Reranking-Pipelines. Eigenständige Rerank-Funktionen werden weiterhin vollständig unterstützt – wechseln Sie erst dann zur Funktionskette, wenn Ihre Anforderungen an die Rangfolge über die Möglichkeiten eines einzelnen vordefinierten Rankers hinausgehen.</p>
<h2 id="Choose-the-right-approach-for-your-scenario" class="common-anchor-header">Wählen Sie den richtigen Ansatz für Ihr Szenario<button data-href="#Choose-the-right-approach-for-your-scenario" class="anchor-icon" translate="no">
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
    </button></h2><p>Verwenden Sie eine eigenständige Rerank-Funktion, wenn eine vordefinierte Strategie Ihre Abfrage bereits mit minimalem Einrichtungsaufwand abdeckt. Wählen Sie „Function Chain“, wenn Sie mehrere Bewertungsschritte kombinieren, nach der hybriden Suchfusion geschäftliche Signale hinzufügen oder steuern möchten, wo das Reranking in den Stufen L0, L1 und L2 ausgeführt wird (zur Funktionsweise der Stufen siehe <a href="/docs/de/function-chain-overview.md">„Function Chain“-Übersicht</a>):</p>
<table>
<thead>
<tr><th style="text-align:left">Ihr Szenario</th><th style="text-align:left">Empfohlener Ansatz</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Wenden Sie eine Standardstrategie (Gewichtet, RRF, Decay oder Modell-Ranker) mit minimalem Konfigurationsaufwand an</td><td style="text-align:left">Verwenden Sie eigenständige Rerank-Funktionen (<code translate="no">ranker</code>)</td></tr>
<tr><td style="text-align:left">Kandidaten mithilfe von Metadaten-Filterausdrücken oder zufälliger Vorab-Bewertung (Seeding) aufwerten oder herabstufen</td><td style="text-align:left">Verwenden Sie <a href="/docs/de/boost-ranker.md">den „Boost Ranker“</a></td></tr>
<tr><td style="text-align:left">Kombinieren Sie mehrere Signale nacheinander (z. B. Aktualitätsabfall, Beliebtheit und Rundung der Bewertung)</td><td style="text-align:left">Verwenden Sie <strong>die Funktionskette</strong></td></tr>
<tr><td style="text-align:left">Wenden Sie nach der hybriden Suchfusion eine geschäftsbezogene Bewertung oder eine Neureihung anhand externer Modelle an</td><td style="text-align:left">Verwenden Sie <strong>die Funktionskette</strong></td></tr>
<tr><td style="text-align:left">Kandidaten frühzeitig im QueryNode (L0/L1) neu bewerten oder aussortieren oder tabellarische Merkmale mit XGBoost bewerten</td><td style="text-align:left">Verwenden Sie <strong>die Funktionskette</strong></td></tr>
</tbody>
</table>
<h2 id="What-changes-when-you-switch" class="common-anchor-header">Was ändert sich beim Wechsel?<button data-href="#What-changes-when-you-switch" class="anchor-icon" translate="no">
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
    </button></h2><p>Wenn Sie bereits eine eigenständige Rerank-Funktion verwenden und diese als Funktionskette umschreiben möchten, beachten Sie bitte vier wesentliche Unterschiede:</p>
<ul>
<li><strong>Ersetzen Sie „ <code translate="no">ranker</code> “ durch „ <code translate="no">function_chains</code></strong> “: Sie können nicht sowohl „ <code translate="no">ranker</code> “ als auch „ <code translate="no">function_chains</code> “ in derselben gewöhnlichen Suchanfrage oder Hybrid-Suchanfrage auf oberster Ebene übergeben.</li>
<li><strong>Fügen Sie auf Ebene 2 explizit „ <code translate="no">sort</code> “ hinzu</strong>: Eigenständige Ranker ordnen Kandidaten automatisch nach der neu berechneten Punktzahl an. In einer „ <code translate="no">L2_RERANK</code> “-Funktionskette aktualisiert „ <code translate="no">map(&quot;$score&quot;, ...)</code> “ die Punktzahlen der Kandidaten, ohne sie neu anzuordnen – fügen Sie „ <code translate="no">.sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> “ an, damit die neu berechnete Punktzahl die Reihenfolge der Ergebnisse bestimmt.</li>
<li><strong>Kombinieren Sie „ <code translate="no">fn.decay</code> “ explizit mit „ <code translate="no">$score</code></strong> “: <a href="/docs/de/decay-ranker-overview.md">Der</a> eigenständige <a href="/docs/de/decay-ranker-overview.md">„Decay Ranker“</a> berechnet einen Abklingfaktor und kombiniert diesen automatisch mit der Vektorähnlichkeit. In der Funktionskette gibt „ <code translate="no">fn.decay(...)</code> “ einen reinen Abklingfaktor „ <code translate="no">[0, 1]</code> “ aus, den Sie explizit über „ <code translate="no">fn.num_combine(...)</code> “ mit „ <code translate="no">col(&quot;$score&quot;)</code> “ kombinieren.</li>
<li><strong>Überprüfen Sie Signalrichtung und Skalierung vor der Verwendung von „ <code translate="no">fn.num_combine</code></strong> “: Der eigenständige Decay Ranker wandelt die Abstände von „ <code translate="no">L2</code> “ und „ <code translate="no">JACCARD</code> “ vor der Kombination automatisch in „ <code translate="no">[0, 1]</code> “-Werte um, bei denen höhere Werte besser sind. „ <code translate="no">fn.num_combine(...)</code> “ kombiniert die Rohwerte der Eingabe so, wie sie bereitgestellt werden – überprüfen Sie daher vor der Kombination der Werte die Signalpolarität und die Skalierung (siehe <a href="/docs/de/metric.md">„Metriktypen“</a>).</li>
</ul>
<h2 id="Convert-an-existing-rerank-function" class="common-anchor-header">Eine vorhandene Rerank-Funktion konvertieren<button data-href="#Convert-an-existing-rerank-function" class="anchor-icon" translate="no">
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
    </button></h2><p>Die folgenden Vorher-Nachher-Paare zeigen, wie jede eigenständige „Rerank“-Funktion als äquivalentes „ <code translate="no">FunctionChain</code> “ umgeschrieben werden kann. Ausführliche Informationen zu Operatoren und Ausdrücken finden Sie in <a href="/docs/de/function-chain-reference.md">der Referenz zur Funktionskette</a>.</p>
<h3 id="Weighted-Ranker-to-mergeweighted" class="common-anchor-header">„Weighted Ranker“ zu <code translate="no">merge(&quot;weighted&quot;)</code><button data-href="#Weighted-Ranker-to-mergeweighted" class="anchor-icon" translate="no">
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
    </button></h3><p>Gilt für <a href="/docs/de/multi-vector-search.md">die hybride Suche</a> (Milvus v3.0.3 oder höher).</p>
<p><strong>Vorher (eigenständige <a href="/docs/de/weighted-ranker.md">„Weighted Ranker“-Funktion</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

weighted_ranker = Function(
    name=<span class="hljs-string">&quot;weight&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;weighted&quot;</span>,
        <span class="hljs-string">&quot;weights&quot;</span>: [<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>],
        <span class="hljs-string">&quot;norm_score&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=weighted_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>Nachher (Funktionskette):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">weighted_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weight&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>], norm_score=<span class="hljs-literal">True</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=weighted_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="RRF-Ranker-to-mergerrf" class="common-anchor-header">RRF-Ranker zu <code translate="no">merge(&quot;rrf&quot;)</code><button data-href="#RRF-Ranker-to-mergerrf" class="anchor-icon" translate="no">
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
    </button></h3><p>Gilt für <a href="/docs/de/multi-vector-search.md">die hybride Suche</a> (Milvus v3.0.3 oder höher). Die Funktionskette „ <code translate="no">merge(&quot;rrf&quot;, ...)</code> “ unterstützt außerdem optionale „ <code translate="no">weights</code> “ pro Teilsuche unter <code translate="no">[0, 1]</code>.</p>
<p><strong>Vorher (eigenständiger <a href="/docs/de/rrf-ranker.md">RRF-Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

rrf_ranker = Function(
    name=<span class="hljs-string">&quot;rrf&quot;</span>,
    input_field_names=[],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;rrf&quot;</span>,
        <span class="hljs-string">&quot;k&quot;</span>: <span class="hljs-number">60</span>,
    },
)

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
    ranker=rrf_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>Nachher (Funktionskette):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col

<span class="highlighted-comment-line">rrf_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rrf&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>)</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_a, req_b],
<span class="highlighted-wrapper-line">    function_chains=rrf_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Decay-Ranker-to-fndecay-and-fnnumcombine" class="common-anchor-header">Decay-Ranker zu „ <code translate="no">fn.decay</code> “ und <code translate="no">fn.num_combine</code><button data-href="#Decay-Ranker-to-fndecay-and-fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p>Gilt für die normale Suche.</p>
<p><strong>Vorher (eigenständiger <a href="/docs/de/decay-ranker-overview.md">Decay-Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

decay_ranker = Function(
    name=<span class="hljs-string">&quot;time_decay&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;timestamp&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;decay&quot;</span>,
        <span class="hljs-string">&quot;function&quot;</span>: <span class="hljs-string">&quot;exp&quot;</span>,
        <span class="hljs-string">&quot;origin&quot;</span>: <span class="hljs-number">1_767_225_600</span>,
        <span class="hljs-string">&quot;scale&quot;</span>: <span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,
        <span class="hljs-string">&quot;offset&quot;</span>: <span class="hljs-number">0</span>,
        <span class="hljs-string">&quot;decay&quot;</span>: <span class="hljs-number">0.5</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=decay_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>Nachher (Funktionskette):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">decay_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;time_decay&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;timestamp&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=<span class="hljs-number">1_767_225_600</span>,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400</span>,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(col(<span class="hljs-string">&quot;$score&quot;</span>), col(<span class="hljs-string">&quot;freshness&quot;</span>), mode=<span class="hljs-string">&quot;multiply&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=decay_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p>Diese beiden Details müssen bei der Konvertierung übereinstimmen:</p>
<ul>
<li><strong>Zeiteinheiten</strong>: Passen Sie „ <code translate="no">origin</code> “, „ <code translate="no">scale</code> “ und „ <code translate="no">offset</code> “ an die gespeicherte Einheit Ihres Feldes an (Sekunden für ganzzahlige Epochensekunden oder Epochenmikrosekunden für „ <code translate="no">TIMESTAMPTZ</code> “-Felder).</li>
<li><strong>Kombinationsmodus</strong>: Der eigenständige Decay Ranker multipliziert standardmäßig Ähnlichkeit und Abklingrate (<code translate="no">mode=&quot;multiply&quot;</code> für Metriken, bei denen höhere Werte besser sind, wie z. B. <code translate="no">COSINE</code> oder <code translate="no">IP</code>). Mit „Function Chain“ können Sie auch zu „ <code translate="no">mode=&quot;weighted&quot;</code> “ wechseln oder zusätzliche Signale wie <code translate="no">popularity</code> im selben „ <code translate="no">fn.num_combine(...)</code> “-Aufruf hinzufügen.</li>
</ul>
<h3 id="Model-Ranker-to-fnrerankmodel" class="common-anchor-header">Ranker-Modell auf <code translate="no">fn.rerank_model</code><button data-href="#Model-Ranker-to-fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p>Gilt für „ <code translate="no">L2_RERANK</code> “.</p>
<p><strong>Vorher (eigenständiger <a href="/docs/de/model-ranker-overview.md">Model Ranker</a>):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> Function, FunctionType

model_ranker = Function(
    name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>,
    input_field_names=[<span class="hljs-string">&quot;text&quot;</span>],
    function_type=FunctionType.RERANK,
    params={
        <span class="hljs-string">&quot;reranker&quot;</span>: <span class="hljs-string">&quot;model&quot;</span>,
        <span class="hljs-string">&quot;provider&quot;</span>: <span class="hljs-string">&quot;voyageai&quot;</span>,
        <span class="hljs-string">&quot;model&quot;</span>: <span class="hljs-string">&quot;rerank-lite-1&quot;</span>,
        <span class="hljs-string">&quot;queries&quot;</span>: [<span class="hljs-string">&quot;how to use function chains&quot;</span>],
        <span class="hljs-string">&quot;truncation&quot;</span>: <span class="hljs-literal">True</span>,
    },
)

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    ranker=model_ranker,
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<p><strong>Danach (Funktionskette):</strong></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

<span class="highlighted-comment-line">model_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;semantic_ranker&quot;</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">10</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[query_vector],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
<span class="highlighted-wrapper-line">    function_chains=model_chain,</span>
    limit=<span class="hljs-number">10</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Verify-ranking-parity" class="common-anchor-header">Überprüfen Sie die Übereinstimmung der Rangfolge<button data-href="#Verify-ranking-parity" class="anchor-icon" translate="no">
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
    </button></h2><p>Bevor Sie den Produktionsdatenverkehr von <code translate="no">ranker</code> auf <code translate="no">function_chains</code> umstellen, überprüfen Sie die Übereinstimmung anhand eines repräsentativen Abfragesatzes:</p>
<ol>
<li>Führen Sie dieselben Abfragen mit „ <code translate="no">ranker</code> “ und mit dem umgeschriebenen „ <code translate="no">function_chains</code> “ auf identischen Daten und unter <code translate="no">limit</code> aus.</li>
<li>Vergewissern Sie sich, dass die Reihenfolge der Kandidaten den Erwartungen entspricht – sollten sich die Bewertungen ändern, während die Reihenfolge unverändert bleibt, überprüfen Sie, ob Ihre L2-Kette mit einem expliziten „ <code translate="no">sort(col(&quot;$score&quot;), desc=True, tie_break_col=col(&quot;$id&quot;))</code> “ endet.</li>
<li>Bei aus dem Decay Ranker konvertierten Sammlungen vom Typ „ <code translate="no">L2</code> “ oder „ <code translate="no">JACCARD</code> “ sollten Sie die Polarität und Skalierung der Bewertungen überprüfen, bevor Sie „ <code translate="no">$score</code> “ mit „ <code translate="no">fn.decay(...)</code> “ kombinieren.</li>
<li>Stellen Sie sicher, dass „ <code translate="no">output_fields</code> “ die erwarteten Sammlungsfelder zurückgibt, ohne auf ketteninterne Eingaben oder Zwischenvariablen zurückzugreifen.</li>
</ol>
<h2 id="Next-steps" class="common-anchor-header">Nächste Schritte<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Kombinieren Sie die fusionierte Hybridsuche mit dem Multi-Signal-Reranking in <a href="/docs/de/rerank-hybrid-search-with-function-chain.md">„Rerank Hybrid Search with Function Chain</a>“.</li>
<li>Fügen Sie die tabellarische Bewertung von „QueryNode“ in <a href="/docs/de/rerank-with-xgboost.md">„Rerank with XGBoost</a>“ hinzu.</li>
<li>Überprüfen Sie alle Operatoren, Ausdrücke und Grenzwerte in <a href="/docs/de/function-chain-reference.md">der „Function Chain“-Referenz</a>.</li>
</ul>
