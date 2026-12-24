---
id: function-chain-reference.md
title: Referenz zur FunktionsketteCompatible with Milvus 3.0.0+
summary: >-
  Übersicht über die Stufen der Funktionskette, Operatoren, integrierte
  Ausdrücke, Regeln für die Zusammenführung bei der hybriden Suche sowie
  Kompatibilitätsbeschränkungen.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Referenz zur Funktionskette<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Verwenden Sie „Function Chain“, um anzupassen, wie Kandidaten aus der Suche und <a href="/docs/de/multi-vector-search.md">der hybriden Suche</a> zusammengeführt, bewertet, sortiert und bereinigt werden. Diese Referenz dokumentiert die Kettenstruktur, Operatoren, integrierte Ausdrücke, stufenspezifisches Verhalten, Mindestversionsanforderungen und Kompatibilitätsbeschränkungen.</p>
<p>Eine vollständige, ausführbare Schritt-für-Schritt-Anleitung finden Sie unter <a href="/docs/de/get-started-with-function-chain.md">„Erste Schritte mit der Funktionskette</a>“. Aufgabenorientierte Anleitungen finden Sie unter <a href="/docs/de/rerank-hybrid-search-with-function-chain.md">„Neubewertung der Hybridsuche mit der Funktionskette“</a>, <a href="/docs/de/rerank-with-xgboost.md">„Neubewertung mit XGBoost</a>“ und <a href="/docs/de/choose-between-function-chain-and-rerank-functions.md">„Auswahl zwischen Funktionskette und Neubewertungsfunktionen</a>“. Informationen zum Ausführungsmodell über QueryNodes und Proxy hinweg finden Sie unter <a href="/docs/de/function-chain-overview.md">„Übersicht über die Funktionskette</a>“.</p>
<h2 id="Version-requirements" class="common-anchor-header">Versionsanforderungen<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Mindestversion des Servers nach Funktion:</p>
<table>
<thead>
<tr><th style="text-align:left">Funktion</th><th style="text-align:left">Mindestversion des Servers</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Gewöhnliche Such- <code translate="no">L0_RERANK</code> und „ <code translate="no">L2_RERANK</code> “, einschließlich <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> Stufe</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Hybride Suche <code translate="no">merge</code> auf oberster Ebene <code translate="no">L2_RERANK</code> und pro Unter-Suche <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Pfade für dynamische Felder (<code translate="no">$meta[...]</code>) als Ausdruckseingaben</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Aufbau einer Funktionskette<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Eine Funktionskette besteht aus drei Ebenen: einer <strong>Ausführungsphase</strong>, einer geordneten Folge von <strong>Operatoren</strong> und <strong>Ausdrücken</strong>, die innerhalb von <code translate="no">map</code> -Operatoren ausgewertet werden.</p>
<p>Der folgende Strukturausschnitt lässt Ausdrucksargumente weg (diese sind unter <a href="#operators">„Operatoren“</a> und <a href="#built-in-expressions">„Eingebaute Ausdrücke“</a> aufgeführt):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Jede Ebene erfüllt eine bestimmte Rolle:</p>
<table>
<thead>
<tr><th style="text-align:left">Ebene</th><th style="text-align:left">Aufgabe</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Stufe</strong></td><td style="text-align:left">Legt fest, wo die Kette ausgeführt wird: „ <code translate="no">FunctionChainStage.L0_RERANK</code> “, „ <code translate="no">L1_RERANK</code> “ oder „ <code translate="no">L2_RERANK</code> “.</td></tr>
<tr><td style="text-align:left"><strong>Operatoren</strong></td><td style="text-align:left">Geordnete Transformationen, die auf die Kandidatenmenge angewendet werden: <code translate="no">merge</code> (nur bei der hybriden Suche L2), <code translate="no">map</code>, <code translate="no">sort</code> und <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Ausdrücke</strong></td><td style="text-align:left">Berechnungen, die innerhalb von <code translate="no">map</code> ausgewertet werden: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> und <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Übergeben Sie eine Kette oder eine Liste von Ketten (höchstens eine pro Stufe) an „ <code translate="no">function_chains</code> “ in <code translate="no">search()</code>, <code translate="no">hybrid_search()</code> oder <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operatoren<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Verwenden Sie „ <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> “ als <strong>ersten und einzigen</strong> Merge-Operator in einer „ <code translate="no">L2_RERANK</code> “-Kette auf oberster Ebene für <a href="/docs/de/multi-vector-search.md">die hybride Suche</a>. „ <code translate="no">merge</code> “ führt die Kandidatenmengen aus allen „ <code translate="no">AnnSearchRequest</code> “-Teilsuchen zusammen, dedupliziert Treffer anhand der Kandidatenidentität, berechnet die anfängliche zusammengeführte „ <code translate="no">$score</code> “ und übergibt eine vereinheitlichte Kandidatenmenge an die nachfolgenden Operatoren „ <code translate="no">map</code> “, „ <code translate="no">sort</code> “ und „ <code translate="no">limit</code> “.</p>
<p>Der folgende Strukturausschnitt zeigt eine hybride L2-Kette auf oberster Ebene, die mit „ <code translate="no">merge</code> “ beginnt, sowie eine optionale „ <code translate="no">L0_RERANK</code> “-Kette pro Teilsuche auf einem „ <code translate="no">AnnSearchRequest</code> “:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Unterstützte „ <code translate="no">merge</code> “-Strategien und -Parameter:</p>
<table>
<thead>
<tr><th style="text-align:left">Strategie</th><th style="text-align:left">Zulässige Parameter</th><th style="text-align:left">Verhalten</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (Standard: „ <code translate="no">60</code> “, endlich in „ <code translate="no">(0, 16384)</code> “), optional „ <code translate="no">weights</code> “ (ein Float-Wert in „ <code translate="no">[0, 1]</code> “ pro Teilsuche)</td><td style="text-align:left">Reziproke Rangfusion über Teil-Suchläufe hinweg. Lehnt „ <code translate="no">norm_score</code> “ ab.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Erforderlich: <code translate="no">weights</code> (ein Float-Wert in <code translate="no">[0, 1]</code> pro Teilsuche), optional: <code translate="no">norm_score</code> (Standardwert in PyMilvus ist <code translate="no">True</code>; auf dem Server wird <code translate="no">false</code> verwendet, falls nicht angegeben)</td><td style="text-align:left">Gewichtete lineare Kombination der Teilsuch-Ergebnisse. Lehnt „ <code translate="no">k</code> “ ab.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (Standardwert in PyMilvus ist <code translate="no">True</code>; auf dem Server <code translate="no">false</code>, falls nicht angegeben)</td><td style="text-align:left">Behält die maximale Punktzahl über alle Teilsuchen hinweg bei. Lehnt „ <code translate="no">weights</code> “ und „ <code translate="no">k</code> “ ab.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (Standardwert in PyMilvus ist <code translate="no">True</code>; auf dem Server <code translate="no">false</code>, falls nicht angegeben)</td><td style="text-align:left">Addiert die Bewertungen über Teilabfragen hinweg. Lehnt <code translate="no">weights</code> und <code translate="no">k</code> ab.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Optional <code translate="no">norm_score</code> (Standardwert in PyMilvus ist <code translate="no">True</code>; auf dem Server <code translate="no">false</code>, falls nicht angegeben)</td><td style="text-align:left">Mittelt die Bewertungen aller Teilsuchen, die mit dem Kandidaten übereinstimmten. Lehnt „ <code translate="no">weights</code> “ und „ <code translate="no">k</code> “ ab.</td></tr>
</tbody>
</table>
<p>Einschränkungen für „ <code translate="no">merge</code> “:</p>
<ul>
<li>Gilt nur am Index <code translate="no">0</code> einer <code translate="no">L2_RERANK</code> -Kette der obersten Ebene in <code translate="no">hybrid_search()</code>.</li>
<li>Wird bei gewöhnlichem „ <code translate="no">search()</code> “ und innerhalb von „ <code translate="no">AnnSearchRequest.function_chains</code> “ abgelehnt.</li>
<li>Wenn „ <code translate="no">weights</code> “ angegeben ist, muss dessen Länge mit der Anzahl der „ <code translate="no">AnnSearchRequest</code> “-Teilsuchen übereinstimmen, und jedes Gewicht muss endlich sein und innerhalb von „ <code translate="no">[0, 1]</code> “ liegen.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> berechnet für jeden Kandidaten einen Ausdruck und schreibt den berechneten Wert in „ <code translate="no">output</code> “. „ <code translate="no">map</code> “ ändert weder die Reihenfolge noch die Anzahl der Kandidaten und verändert keine gespeicherten Entitäten.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>Das Ziel „ <code translate="no">output</code> “ bestimmt, wie spätere Schritte das Ergebnis verwenden:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> Wert</th><th style="text-align:left">Rolle</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Benutzerdefinierter Name (z. B. „ <code translate="no">&quot;freshness&quot;</code> “)</td><td style="text-align:left">Speichert eine Zwischenvariable, die in späteren Operatoren derselben Kette über „ <code translate="no">col(&quot;freshness&quot;)</code> “ lesbar ist. Wird in „ <code translate="no">output_fields</code> “ nicht zurückgegeben.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Ersetzt das aktuelle Systemfeld „ <code translate="no">$score</code> “ des Kandidaten für nachfolgende Berechnungen, Sortierungen und die Bewertung der Antworten.</td></tr>
</tbody>
</table>
<p>Unter den Systemfeldern ist nur „ <code translate="no">$score</code> “ beschreibbar; „ <code translate="no">$id</code> “ ist schreibgeschützt, und das Schreiben in jedes andere Systemfeld mit dem Präfix „ <code translate="no">$</code> “ wird abgelehnt.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> ordnet die Kandidaten für jeden Abfragevektor unabhängig neu, ohne die Bewertungen zu ändern oder Kandidaten zu entfernen.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Zweck</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Primärer Sortierschlüssel als Feldname oder <code translate="no">col(...)</code> -Verweis auf ein vorhandenes Sammlungsfeld, Systemfeld oder eine Zwischenvariable.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Primäre Sortierrichtung: „ <code translate="no">True</code> “ (Standard) ordnet größere Werte zuerst an; „ <code translate="no">False</code> “ ordnet kleinere Werte zuerst an.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Optionaler sekundärer Schlüssel (Feldname oder <code translate="no">col(...)</code>), der verwendet wird, wenn die primären Werte gleich sind. Sortiert immer aufsteigend.</td></tr>
</tbody>
</table>
<p>Wählen Sie „ <code translate="no">desc</code> “, je nachdem, ob höhere oder niedrigere Werte besser sind – siehe <a href="/docs/de/metric.md">„Metriktypen“</a> für ursprüngliche Vektorsuch-Scores – oder passen Sie die Polarität an Ihren umgeschriebenen Score nach „ <code translate="no">map</code> “ an. „ <code translate="no">sort</code> “ akzeptiert Feldreferenzen anstelle von Berechnungsausdrücken; berechnen Sie abgeleitete Werte zunächst in einem vorangehenden „ <code translate="no">map</code> “.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> behält bis zu <code translate="no">limit</code> Kandidaten aus der aktuellen Reihenfolge pro Abfragevektor bei, nachdem Kandidaten aus <code translate="no">offset</code> übersprungen wurden. Es sortiert keine Kandidaten und berechnet keine Werte.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Zweck</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Maximale Anzahl der Kandidaten, die nach <code translate="no">offset</code> beibehalten werden sollen. Muss eine positive ganze Zahl sein.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Anzahl der führenden Kandidaten, die vor dem Beibehalten der Ergebnisse übersprungen werden sollen. Muss eine nicht-negative ganze Zahl sein. Der Standardwert ist „ <code translate="no">0</code> “.</td></tr>
</tbody>
</table>
<p>Bei der Auswahl der bestplatzierten Kandidaten wird „ <code translate="no">sort</code> “ vor „ <code translate="no">limit</code> “ angewendet. „ <code translate="no">limit</code> “ ist eine Obergrenze: Wenn nach „ <code translate="no">offset</code> “ weniger Kandidaten übrig bleiben, behält Milvus nur die verfügbaren bei und ruft keine weiteren Entitäten ab.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Integrierte Ausdrücke<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Übergeben Sie Ausdrücke an „ <code translate="no">map(output, expr)</code> “ und verweisen Sie über „ <code translate="no">col(...)</code> “ auf Eingabefelder für Sammlungen, Systemfelder (<code translate="no">$id</code>, <code translate="no">$score</code>) oder frühere Zwischenvariablen.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">JSON- und dynamische Feld-Eingaben<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Eine Ausdrucks-Eingabe kann auch ein in Klammern gesetzter Pfad sein, der einen in einem JSON-Feld oder dem <a href="/docs/de/enable-dynamic-field.md">dynamischen Feld</a> verschachtelten Wert ausliest, wobei dieselbe Bezeichnersyntax wie bei Filterausdrücken verwendet wird:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus löst einen Eingabenamen in dieser Reihenfolge auf: Ein exakter Schema-Feldname wird zu diesem Feld aufgelöst; eine in Klammern gesetzte Referenz, deren Präfix ein JSON-Feld ist, wird als Pfad innerhalb dieses Feldes aufgelöst; und eine Referenz vom Typ „ <code translate="no">$meta[...]</code> “ wird als Pfad innerhalb des dynamischen Feldes aufgelöst. Alles andere wird abgelehnt.</p>
<table>
<thead>
<tr><th style="text-align:left">Eingabereferenz</th><th style="text-align:left">Auflösung</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — einfacher Name, der mit einem Schemafeld übereinstimmt</td><td style="text-align:left">Das Sammlungsfeld.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — Präfix ist ein JSON-Feld</td><td style="text-align:left">Pfad innerhalb dieses JSON-Feldes.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Pfad innerhalb des dynamischen Feldes.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — einfacher Name, der keinem Schemafeld entspricht</td><td style="text-align:left"><strong>Abgelehnt.</strong> Eingaben für dynamische Felder müssen die explizite Syntax „ <code translate="no">$meta[...]</code> “ verwenden.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> oder <code translate="no">col(&quot;$meta&quot;)</code> — gesamte JSON-Wurzel</td><td style="text-align:left"><strong>Abgelehnt.</strong> Geben Sie stattdessen einen Pfad an.</td></tr>
</tbody>
</table>
<p>Zusätzliche Regeln:</p>
<ul>
<li>JSON-Roots und JSON-Pfade können nicht als „ <code translate="no">map</code> “-Ausgaben verwendet werden; nur benannte Ausgaben und „ <code translate="no">$score</code> “ sind beschreibbar.</li>
<li>Eine JSON-Path-Eingabe erfordert einen expliziten Eingabedatentyp. Unterstützte Hinweise sind „ <code translate="no">BOOL</code> “, „ <code translate="no">INT64</code> “, „ <code translate="no">DOUBLE</code> “ und „ <code translate="no">VARCHAR</code> “, und der Hinweis muss mit dem Typ des gespeicherten JSON-Werts übereinstimmen (<code translate="no">JSON</code> selbst wird abgelehnt). Einfache Feldeingaben akzeptieren einen optionalen Hinweis, der mit dem Datentyp des Feldes kompatibel sein muss.</li>
</ul>
<p>Die Datentyp-Hinweise werden pro „ <code translate="no">map</code> “-Operator über den Parameter „ <code translate="no">$input_data_types</code> “ des Operators bereitgestellt: ein Array aus Enum-Werten für Datentypen, jeweils einer pro Ausdruckseingabe in Eingabereihenfolge, dessen Länge der Anzahl der Eingaben des Operators entsprechen muss.</p>
<div class="alert note">
<p><strong>SDK-Unterstützung</strong>: Ab den SDK-Versionen, die mit Milvus v3.0.8 gepaart sind (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), stellt kein SDK einen dedizierten Parameter für Typhinweise bereit – die pymilvus-Builder „ <code translate="no">map()</code> “ und „ <code translate="no">fn.*</code> “ übergeben „ <code translate="no">$input_data_types</code> “ nicht, sodass JSON-Path- und Dynamic-Path-Eingaben über die öffentlichen pymilvus-APIs noch nicht nutzbar sind. Solange Ihr SDK den Hinweisparameter nicht bereitstellt, verweisen Sie in Ausdrücken stattdessen auf einfache Schemafelder.</p>
</div>
<p>Zusammenfassung der integrierten Ausdrücke:</p>
<table>
<thead>
<tr><th style="text-align:left">Ausdruck</th><th style="text-align:left">Unterstützte Phasen</th><th style="text-align:left">Eingabefelder</th><th style="text-align:left">Ausgabetyp</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 numerisches oder „ <code translate="no">TIMESTAMPTZ</code> “-Feld</td><td style="text-align:left"><code translate="no">FLOAT</code> in <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 oder mehr numerische Felder</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 Feld vom Typ „ <code translate="no">FLOAT</code> “</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">nur L2</td><td style="text-align:left">1 „ <code translate="no">VARCHAR</code> “-Feld</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 oder mehrere numerische Merkmalsfelder</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> Wandelt die Entfernung von einem Referenzpunkt in einen „ <code translate="no">FLOAT</code> “-Abklingwert in „ <code translate="no">[0, 1]</code> “ um.</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Erforderlich</th><th style="text-align:left">Einschränkungen und Verhalten</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Ja</td><td style="text-align:left"><code translate="no">col(...)</code> Bezug auf ein numerisches Feld oder ein „ <code translate="no">TIMESTAMPTZ</code> “-Feld (ausgewertet in Epochen-Mikrosekunden).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Abklingkurve: „ <code translate="no">&quot;gauss&quot;</code> “, „ <code translate="no">&quot;exp&quot;</code> “ oder „ <code translate="no">&quot;linear&quot;</code> “.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Referenzpunkt, an dem der Abklingwert gleich „ <code translate="no">1.0</code> “ ist. Es muss dieselbe Einheit wie bei „ <code translate="no">value</code> “ verwendet werden.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Abstand von <code translate="no">origin</code> (jenseits von <code translate="no">offset</code>), an dem der Wert <code translate="no">decay</code> erreicht. Muss <code translate="no">&gt; 0</code> betragen.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Nein</td><td style="text-align:left">Entfernung des Plateaus ohne Abklingverhalten um <code translate="no">origin</code>. Muss <code translate="no">&gt;= 0</code> sein. Standardwert ist <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">Nein</td><td style="text-align:left">Zielwert bei der Entfernung <code translate="no">origin ± (offset + scale)</code>. Muss die Bedingung <code translate="no">0.001 &lt;= decay &lt;= 0.999</code> erfüllen. Standardwert ist <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> kombiniert zwei oder mehr numerische Eingaben zu einem Wert für „ <code translate="no">FLOAT</code> “. Ist ein Eingabewert für einen Kandidaten NULL, ist der kombinierte Ausgabewert NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Berechnung</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Addiert alle Eingabewerte (Standard).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Multipliziert alle Eingabewerte.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Wählt den kleinsten Eingabewert aus.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Wählt den größten Eingabewert aus.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Berechnet den arithmetischen Mittelwert aller Eingabewerte.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Multipliziert jede Eingabe mit dem entsprechenden Gewicht in „ <code translate="no">weights</code> “ und summiert die Produkte.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> ist erforderlich, wenn „ <code translate="no">mode=&quot;weighted&quot;</code> “ (mit einem numerischen Gewicht pro Eingabe in übereinstimmender Reihenfolge) verwendet wird, und wird in allen anderen Modi abgelehnt. Gewichte drücken die relative Bedeutung aus, ohne die Eingabebereiche zu normalisieren – siehe <a href="/docs/de/metric.md">„Metriktypen“</a> für die Semantik von Distanz- und Ähnlichkeitswerten.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> rundet ein Eingabefeld vom Typ „ <code translate="no">FLOAT</code> “ (32-Bit-Gleitkomma) auf „ <code translate="no">decimal</code> “ Dezimalstellen und gibt einen Wert vom Typ „ <code translate="no">FLOAT</code> “ aus. Eingaben vom Typ „ <code translate="no">DOUBLE</code> “ und „integer“ werden nicht akzeptiert. NULL-Werte bleiben NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> muss eine ganze Zahl im Bereich von <code translate="no">0</code> bis <code translate="no">6</code> sein. Die Rundung verändert die numerische Punktzahl selbst; wenn durch die Rundung Punktgleichstände entstehen, übergeben Sie <code translate="no">tie_break_col</code> an einen nachfolgenden <code translate="no">sort</code>.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> Wird <strong>nur</strong> auf <strong>L2</strong> ausgeführt und ruft einen externen Rerank-Modelldienst auf, um ein einzelnes Textfeld <code translate="no">VARCHAR</code> anhand von Abfragezeichenfolgen zu bewerten, wodurch ein Wert <code translate="no">FLOAT</code> erzeugt wird. NULL-Textwerte werden als leere Zeichenfolgen behandelt.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Erforderlich</th><th style="text-align:left">Einschränkungen und Verhalten</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Ja</td><td style="text-align:left"><code translate="no">col(...)</code> Verweist auf ein Textfeld vom Typ „ <code translate="no">VARCHAR</code> “.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Nicht leere Liste nicht leerer Abfragezeichenfolgen. Die Listenlänge muss mit der Anzahl der Abfragevektoren (<code translate="no">nq</code>) in der Suchanfrage übereinstimmen.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> sowie Anbieteroptionen</td><td style="text-align:left">Ja</td><td style="text-align:left">Parameter des externen Rerank-Anbieters, die an den konfigurierten Anbieter weitergeleitet werden (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> oder <code translate="no">huggingface</code>). Informationen zu Anbieteroptionen und Anmeldedaten finden Sie in <a href="/docs/de/model-ranker-overview.md">der Übersicht zum Model Ranker</a>.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> wertet ein registriertes UBJ-XGBoost-Modell auf dem QueryNode (<strong>L0</strong>) aus und gibt einen „ <code translate="no">FLOAT</code> “-Vorhersagewert aus. Registrieren Sie die UBJ-Modelldatei zunächst über <a href="/docs/de/manage-file-resources.md">„Dateiressourcen verwalten</a>“.</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Erforderlich</th><th style="text-align:left">Einschränkungen und Verhalten</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Ein oder mehrere numerische Positionsmerkmale vom Typ „ <code translate="no">col(...)</code> “, die in Anzahl und Reihenfolge mit den Merkmalen des trainierten UBJ-Modells übereinstimmen. Literalargumente werden nicht unterstützt.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Ja</td><td style="text-align:left">Nicht leerer Name der registrierten Dateiressource, die auf das UBJ-XGBoost-Modell verweist.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">Nein</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (wendet unterstützte Zielfunktionstransformationen wie „sigmoid“ für „ <code translate="no">binary:logistic</code> “ an, Standard) oder „ <code translate="no">&quot;raw&quot;</code> “ (gibt den rohen Baum-Margin zurück).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> ist auf L2 nicht verfügbar, da Proxy keine Dateiressourcen synchronisiert.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Stufenspezifisches Verhalten<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>Die deklarierte Stufe steuert, welche Operatoren und Ausdrücke zulässig sind, welchen Kandidatenbereich die Kette sieht und ob Milvus automatische nachgelagerte Operationen anwendet. Konzeptionelle Hinweise zur Auswahl zwischen L0, L1 und L2 finden Sie unter <a href="/docs/de/function-chain-overview.md">„Übersicht über Funktionsketten</a>“.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matrix der Stufenfunktionen<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Alle drei Stufen unterstützen „ <code translate="no">fn.decay(...)</code> “, „ <code translate="no">fn.num_combine(...)</code> “ und „ <code translate="no">fn.round_decimal(...)</code> “. Die Matrix listet die Verfügbarkeit von Operatoren und stufenspezifischen Ausdrücken auf:</p>
<table>
<thead>
<tr><th style="text-align:left">Suchtyp</th><th style="text-align:left">Stufe</th><th style="text-align:left">Unterstützte Operatoren</th><th style="text-align:left">Stufen-spezifische Ausdrücke</th><th style="text-align:left">Reihenfolge nach der Kette und Paginierung</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Normale Suche</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Automatische Sortierung nach „ <code translate="no">$score</code> “ (absteigend) und „ <code translate="no">$id</code> “ (aufsteigend).</td></tr>
<tr><td style="text-align:left">Einfache Suche</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Automatische Sortierung nach „ <code translate="no">$score</code> “ (absteigend) und „ <code translate="no">$id</code> “ (aufsteigend) nach allen L1-Operationen.</td></tr>
<tr><td style="text-align:left">Normale Suche</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Keine automatische Sortierung nach <code translate="no">sort</code> oder <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Hybridsuche (nach „ <code translate="no">AnnSearchRequest</code> “)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Automatische Sortierung nach „ <code translate="no">$score</code> “ DESC, „ <code translate="no">$id</code> “ ASC innerhalb dieser Teilsuche.</td></tr>
<tr><td style="text-align:left">Hybridsuche (gemäß <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Automatische Sortierung nach „ <code translate="no">$score</code> “ (absteigend) und „ <code translate="no">$id</code> “ (aufsteigend) innerhalb dieser Teilsuche.</td></tr>
<tr><td style="text-align:left">Hybridsuche ( <code translate="no">hybrid_search</code> auf oberster Ebene)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (muss zuerst angegeben werden), dann <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Keine automatische <code translate="no">sort</code> nach Benutzeroperationen; wenn kein L2- <code translate="no">limit</code> angegeben ist, wird die Hybridanfrage <code translate="no">limit</code> und <code translate="no">offset</code> angewendet.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Ausführungsdetails nach Phase<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Wird pro Segment innerhalb jedes QueryNodes vor der lokalen Segmentreduktion ausgeführt. Da Milvus die Kandidaten jedes Segments nach L0 automatisch nach „ <code translate="no">$score</code> “ absteigend sortiert (bei Gleichstand nach „ <code translate="no">$id</code> “ aufsteigend), verändert das Umschreiben von „ <code translate="no">$score</code> “, welche Kandidaten die Segmentreduktion überstehen. „ <code translate="no">sort</code> “ und „ <code translate="no">limit</code> “ werden in L0 verworfen.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Wird auf jedem QueryNode nach der lokalen Segmentreduktion und vor der Rückgabe von Kandidaten an die übergeordneten Ebenen ausgeführt. Die benutzerdefinierten Funktionen <code translate="no">sort</code> und <code translate="no">limit</code> werden lokal auf diesem QueryNode ausgeführt – Kandidaten, die durch eine L1- <code translate="no">limit</code> entfernt wurden, können weder die übergeordnete Reduktion noch L2 erreichen – und Milvus normalisiert anschließend die verbleibenden Kandidaten nach <code translate="no">$score</code> absteigend und <code translate="no">$id</code> aufsteigend, bevor sie an die übergeordneten Ebenen zurückgegeben werden.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Wird im Proxy nach der quer-QueryNode-Reduktion (und nach <code translate="no">merge</code> bei der hybriden Suche) ausgeführt. Bei der gewöhnlichen Suche fügt Milvus kein implizites <code translate="no">sort</code> oder <code translate="no">limit</code> an; fügen Sie explizites <code translate="no">sort</code> nach dem Umschreiben von <code translate="no">$score</code> hinzu, damit die umgeschriebene Punktzahl die Reihenfolge der Antworten bestimmt.</li>
</ul>
<p>Zwischenvariablen sind streng auf die Kette beschränkt, die sie erstellt hat. Sie werden nicht über Stufen hinweg (<code translate="no">L0 → L1 → L2</code>), über hybride Teilsuchen hinweg oder von Teilsuchen in eine hybride L2-Kette der obersten Ebene übertragen.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Kompatibilität und Einschränkungen<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Beachten Sie die folgenden Regeln auf Anfrageebene, wenn Sie „Function Chain“ mit anderen Suchfunktionen kombinieren:</p>
<table>
<thead>
<tr><th style="text-align:left">Funktion oder Einstellung</th><th style="text-align:left">Kompatibilität mit „Function Chain“</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Herkömmliche „ <code translate="no">ranker</code> “ / „ <code translate="no">function_score</code> “ (normale Suche)</td><td style="text-align:left"><strong>Nicht kompatibel.</strong> Die normale Suche lehnt Anfragen ab, die sowohl „ <code translate="no">function_chains</code> “ als auch „ <code translate="no">ranker</code> “ (<code translate="no">function_score</code>) übergeben.</td></tr>
<tr><td style="text-align:left">Alte <code translate="no">ranker</code> / <code translate="no">function_score</code> (Hybridsuche)</td><td style="text-align:left"><strong>Auf oberster Ebene schließen sie sich gegenseitig aus.</strong> „ <code translate="no">function_chains</code> “ auf oberster Ebene kann nicht mit einem veralteten „ <code translate="no">ranker</code> “ oder „ <code translate="no">function_score</code> “ kombiniert werden<strong>.</strong> L0/L1-Ketten pro Teilsuche können neben einem veralteten „ <code translate="no">ranker</code> “ auf oberster Ebene oder einem „L2 <code translate="no">function_chains</code> “ auf oberster Ebene existieren, jedoch nicht neben einem „ <code translate="no">function_score</code> “ auf oberster Ebene.</td></tr>
<tr><td style="text-align:left"><a href="/docs/de/with-iterators.md">Such-Iteratoren</a></td><td style="text-align:left"><strong>Nicht kompatibel.</strong> „Function Chain“ kann nicht mit Suchiteratoren (<code translate="no">SearchIteratorV2</code>) verwendet werden.</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Nicht kompatibel.</strong> In Anfragen können nicht sowohl „ <code translate="no">order_by</code> “ als auch „ <code translate="no">function_chains</code> “ angegeben werden.</td></tr>
<tr><td style="text-align:left"><a href="/docs/de/search-aggregation.md">Suchaggregation</a></td><td style="text-align:left"><strong>L1 nicht kompatibel.</strong> „ <code translate="no">L1_RERANK</code> “-Ketten können nicht mit „ <code translate="no">search_aggregation</code> “ verwendet werden.</td></tr>
<tr><td style="text-align:left"><a href="/docs/de/grouping-search.md">Gruppierte Suche</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Unterstützt.</strong> Bei der normalen Suche akzeptieren L1- und L2-Ketten „ <code translate="no">group_by_field</code> “. Bei der hybriden Suche wird „ <code translate="no">group_by_field</code> “ auf Anforderungsebene in jeder Teilsuche ausgeführt, während die L2-Kette auf oberster Ebene nach „ <code translate="no">merge</code> “ für die endgültige Sortierung und Gestaltung zuständig ist.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Unabhängig.</strong> Milvus ruft automatisch die von der Kette referenzierten Sammlungsfelder ab, ohne sie der Antwort hinzuzufügen; nur die in <code translate="no">output_fields</code> aufgeführten Felder erscheinen in jeder zurückgegebenen Entität. Siehe <a href="/docs/de/function-chain-overview.md">„Übersicht über Funktionsketten“</a> für den Projektionsfluss von Eingabe zu Ausgabe.</td></tr>
<tr><td style="text-align:left">Systemfelder</td><td style="text-align:left"><code translate="no">$id</code> ist schreibgeschützt; <code translate="no">$score</code> ist les- und schreibbar. Das Schreiben eines anderen Systemnamens mit dem Präfix „ <code translate="no">$</code> “ wird abgelehnt.</td></tr>
<tr><td style="text-align:left">Kardinalität der Stufen</td><td style="text-align:left">Pro Stufe in einer Anfrage ist höchstens eine Kette zulässig; doppelte Stufen und leere Ketten (Nulloperatoren) werden abgelehnt.</td></tr>
</tbody>
</table>
