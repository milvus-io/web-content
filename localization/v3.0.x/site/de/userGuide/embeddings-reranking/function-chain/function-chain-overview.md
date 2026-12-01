---
id: function-chain-overview.md
title: Übersicht über die FunktionsketteCompatible with Milvus 3.0.0+
summary: >-
  Erfahren Sie, wie Function Chain geordnete, stufenorientierte Rerank-Pipelines
  über L0, L1 und L2 hinweg für die Suche und die hybride Suche definiert.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Übersicht über die Funktionskette<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>Die Funktionskette definiert eine geordnete, pro Anfrage neu sortierende Pipeline für Kandidaten, die durch die Milvus-Suche und <a href="/docs/de/multi-vector-search.md">die Hybrid-Suche</a> generiert wurden. Da jede Operation Werte verwenden kann, die zuvor in derselben Kette erzeugt wurden, lassen sich mehrstufige Richtlinien für die Zusammenführung, Bewertung, Sortierung und Reduzierung von Kandidaten explizit festlegen.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Warum es Funktionsketten gibt<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Betrachten wir eine Anwendung zur Inhaltssuche. Die Vektorsuche ordnet Artikel nach semantischer Ähnlichkeit, doch die Ähnlichkeit allein spiegelt selten die gesamte Ranking-Richtlinie wider. Die Anwendung muss möglicherweise auch aktuelle Artikel und Inhalte bevorzugen, die bei den Lesern beliebt sind.</p>
<p>Diese Ranking-Richtlinie ist keine einzelne Berechnung: Jeder Schritt hängt von Werten ab, die in früheren Schritten erzeugt wurden. Die Funktionskette modelliert diese Abhängigkeit als geordnete Pipeline:</p>
<ol>
<li>Wandeln Sie den Veröffentlichungszeitpunkt jedes Artikels in einen Aktualitätswert um.</li>
<li>Kombinieren Sie Vektorähnlichkeit, Aktualität und normalisierte Beliebtheit zu einem einzigen Ranking-Score.</li>
<li>Sortieren Sie die Kandidaten nach dem kombinierten Wert.</li>
<li>Behalten Sie die besten Kandidaten bei.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">So funktioniert eine Function Chain<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Eine Funktionskette verarbeitet Suchkandidaten durch eine geordnete Abfolge von <strong>Operatoren</strong>– einzelne Schritte, die die Kandidatenmenge transformieren, wie beispielsweise die Berechnung von Werten (<code translate="no">map</code>), die Neuanordnung von Treffern (<code translate="no">sort</code>), das Beschneiden von Ergebnissen (<code translate="no">limit</code>) oder die Zusammenführung hybrider Teilsuchen (<code translate="no">merge</code>). Das folgende Beispiel zur Artikelsuche verfolgt eine einzelne Kette von den Eingaben über jeden Operator bis hin zur endgültigen Suchantwort.</p>
<h3 id="Inputs" class="common-anchor-header">Eingaben<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Bevor ein Operator ausgeführt wird, vergleicht die Vektorsuche den Abfragevektor mit dem gespeicherten Feld „ <code translate="no">embedding</code> “ und erzeugt eine erste Kandidatenmenge. Das Diagramm zeigt, wie Felder aus der Sammlung und Werte aus der Vektorsuche in die Kette einfließen:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Kandidateneingaben, die in eine Funktionskette eintreten</span>
  
 </span></p>
<p>Jeder Kandidat wird mit drei Wertkategorien in die Kette eingespeist:</p>
<ul>
<li><strong>Systemfelder</strong>: Milvus stellt den Primärschlüssel in „ <code translate="no">$id</code> “ (schreibgeschützt) und das anfängliche Vektorsuchergebnis in „ <code translate="no">$score</code> “ (les- und schreibbar) bereit.</li>
<li><strong>Kollektions-Eingabefelder</strong>: Milvus ruft automatisch alle Kollektionsfelder ab, auf die in den Ausdrücken der Kette verwiesen wird – in diesem Fall „ <code translate="no">published_at</code> “ und „ <code translate="no">popularity</code> “.</li>
<li><strong>Abgeleitete Signale</strong>: <code translate="no">published_at</code> ist ein Wert aus <code translate="no">TIMESTAMPTZ</code>, der eine absolute Zeit und kein vergleichbares Ranking-Signal darstellt; daher wandelt die Kette ihn in einen numerischen Score um. Im Gegensatz dazu speichert <code translate="no">popularity</code> bereits einen vorberechneten Score nach dem Prinzip „je höher, desto besser“, der auf <code translate="no">[0, 1]</code> normiert ist; daher verwendet die Kette diesen direkt.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Schrittweise Ausführung<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Jeder Operator transformiert die Kandidatenmenge und leitet die aktualisierten Kandidaten an den nächsten Operator weiter. Das Diagramm verfolgt dieselben fünf Kandidaten durch vier Operatoren:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Schritt-für-Schritt-Verlauf der Kandidaten durch „map“, „sort“ und „limit“</span>
  
 </span></p>
<p>Die Kette verarbeitet die Kandidaten der Reihe nach:</p>
<ol>
<li><strong>„ <code translate="no">freshness</code> “ ableiten</strong>: Der erste Operator „ <code translate="no">map</code> “ wertet einen Abklingausdruck über „ <code translate="no">published_at</code> “ aus und schreibt den Aktualitätswert in eine Zwischenvariable namens „ <code translate="no">freshness</code> “. Zwischenvariablen existieren nur während der Ausführung der Anfrage.</li>
<li><strong> <code translate="no">$score</code> umschreiben</strong>: Der zweite Operator „ <code translate="no">map</code> “ berechnet eine gewichtete Kombination (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) und schreibt das Ergebnis zurück in „ <code translate="no">$score</code> “. Durch die Aktualisierung von „ <code translate="no">$score</code> “ werden die Bewertungen der Kandidaten geändert, ohne dass sich deren Reihenfolge oder Anzahl ändert.</li>
<li><strong>Kandidaten sortieren</strong>: Der Operator „ <code translate="no">sort</code> “ ordnet<strong>die</strong> Kandidaten nach dem umgeschriebenen „ <code translate="no">$score</code> “ in absteigender Reihenfolge neu und verwendet „ <code translate="no">$id</code> “ in aufsteigender Reihenfolge als deterministischen Tie-Breaker.</li>
<li><strong>Die besten Kandidaten beibehalten</strong>: Der Operator „ <code translate="no">limit(3)</code> “ behält die ersten drei Kandidaten in dieser Reihenfolge bei und entfernt den Rest.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Überprüfen Sie die Signalrichtung und den Skalenbereich, bevor Sie Eingaben kombinieren.</strong> Bei der gewichteten Kombination werden Ihre Gewichte direkt auf die Rohwerte der Eingaben angewendet, ohne diese zu normalisieren<strong>.</strong> Bevor Sie „ <code translate="no">$score</code> “ mit Geschäftssignalen kombinieren, stellen Sie sicher, dass alle Signale in dieselbe Richtung weisen und einen vergleichbaren Bereich abdecken – beispielsweise ist nicht garantiert, dass die „ <code translate="no">COSINE</code> “-Werte bei jedem Datensatz innerhalb der „ <code translate="no">[0, 1]</code> “-Werte liegen. Informationen zur Semantik von Distanz- und Ähnlichkeitswerten finden Sie unter <a href="/docs/de/metric.md">„Metriktypen</a> “.</p>
</blockquote>
</div>
<p>Enthält eine Suchanfrage mehrere Abfragevektoren, wendet Milvus die Kette unabhängig auf die Kandidaten jedes einzelnen Abfragevektors an.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Was die Suche zurückgibt<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Eine Funktionskette hat keinen Einfluss darauf, welche Sammlungsfelder in der Suchantwort erscheinen, und sie verändert niemals gespeicherte Entitäten. Das Diagramm veranschaulicht diese Trennung anhand des Artikelbeispiels mit „ <code translate="no">output_fields=[&quot;title&quot;]</code> “:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Eingaben der Funktionskette im Vergleich zur Projektion der Suchantwort</span>
  
 </span></p>
<ul>
<li><strong>Ranking-Eingaben werden intern abgerufen</strong>: Milvus liest „ <code translate="no">published_at</code> “ und „ <code translate="no">popularity</code> “, da die Kettenausdrücke darauf verweisen, ohne sie jedoch der Antwort hinzuzufügen.</li>
<li><strong>Zwischenvariablen bleiben intern</strong>: Werte wie „ <code translate="no">freshness</code> “ existieren nur während der Ausführung der Kette und tauchen niemals in „ <code translate="no">output_fields</code> “ auf.</li>
<li><strong>Die Antwortfelder werden weiterhin von <code translate="no">output_fields</code> gesteuert</strong>: Jeder zurückgegebene Treffer enthält seine ID, die Endpunktzahl und ausschließlich die in <code translate="no">output_fields</code> angeforderten Sammlungsfelder (hier: <code translate="no">title</code>). Fügen Sie <code translate="no">published_at</code> oder <code translate="no">popularity</code> nur dann in <code translate="no">output_fields</code> ein, wenn Ihre Anwendung deren Rückgabe benötigt.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Auswahl einer Stufe: L0, L1 und L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Jedes „ <code translate="no">FunctionChain</code> “ deklariert eine Ausführungsstufe (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> oder <code translate="no">L2_RERANK</code>). In Milvus wird die Suche stufenweise über „QueryNodes“ und den „Proxy“ hinweg ausgeführt: Jeder „QueryNode“ durchsucht seine geladenen Segmente und kombiniert deren Ergebnisse, und der „Proxy“ kombiniert die Ergebnisse aller beteiligten „QueryNodes“, bevor er die Antwort zurückgibt.</p>
<p>Das Diagramm zeigt, wo die drei Phasen in diesem Ablauf angesiedelt sind. „QueryNode × N“ steht für die beteiligten QueryNodes, und „Proxy“ ist eine separate Komponente:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Ausführungsphasen der Funktionskette über QueryNodes und Proxy</span>
  
 </span></p>
<p>Wählen Sie die Phase aus, die dem gewünschten Umfang und den Anforderungen Ihrer Ranking-Richtlinie entspricht:</p>
<table>
<thead>
<tr><th style="text-align:left">Phase</th><th style="text-align:left">Wo sie ausgeführt wird</th><th style="text-align:left">Wann sie ausgewählt werden sollte</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Pro Segment auf einem QueryNode, bevor die Segmentergebnisse zusammengefasst werden</td><td style="text-align:left">Bewerber frühzeitig neu bewerten, damit sie die Segmentreduktion überstehen, oder eine QueryNode-lokale Bewertung durchführen, z. B. „ <code translate="no">fn.xgboost(...)</code> “.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Pro QueryNode nach der lokalen Segmentreduktion, bevor Kandidaten an den Upstream zurückgegeben werden</td><td style="text-align:left">Ordnen Sie die Kandidaten lokal auf jedem QueryNode neu oder kürzen Sie sie, um die an den Upstream gesendete Datenmenge zu reduzieren.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Global im Proxy, nachdem die Ergebnisse aller QueryNodes zusammengefasst wurden</td><td style="text-align:left"><strong>Standardoption</strong> für das abschließende Multi-Signal-Ranking, die Neubeurteilung durch externe Modelle (<code translate="no">fn.rerank_model(...)</code>) oder die Zusammenführung hybrider Such-Teilsuchen (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Beachten Sie bei der Zuweisung von Stufen im Code drei praktische Regeln:</p>
<ul>
<li><strong>Konfigurieren Sie nur die Phasen, die Sie benötigen</strong>: Die meisten Workflows benötigen lediglich eine einzige „ <code translate="no">L2_RERANK</code> “-Kette. Wenn eine Anfrage mehrere Phasen umfasst, führt Milvus diese unabhängig von der Reihenfolge der Anfragen stets in der Reihenfolge <strong>L0 → L1 → L2</strong> aus; Zwischenvariablen werden nicht zwischen den Phasen übertragen, und eine spätere Phase kann zuvor verworfene Kandidaten nicht wiederherstellen.</li>
<li><strong>L0 und L1 sortieren automatisch; L2 nicht</strong>: Nachdem eine L0- oder L1-Kette abgeschlossen<strong>ist</strong>, ordnet Milvus die verbleibenden Kandidaten automatisch nach absteigendem „ <code translate="no">$score</code> “ (mit steigendem „ <code translate="no">$id</code> “ als Tie-Breaker) für die vorgelagerte Reduktion. In L2 führt das Umschreiben von „ <code translate="no">$score</code> “ nicht zu einer Neuanordnung der Ergebnisse, es sei denn, Sie fügen explizit „ <code translate="no">sort</code> “ hinzu.</li>
<li><strong>Gewöhnliche Suche versus hybride Suche</strong>: Bei der gewöhnlichen Suche sind L0, L1 und L2 alle an die einzelne Suchanfrage angehängt. Bei <a href="/docs/de/multi-vector-search.md">der hybriden Suche</a> kann jede Teilsuche optional vor der Fusion ihre eigene L0- oder L1-Kette ausführen, während eine L2-Kette auf oberster Ebene mit „ <code translate="no">merge</code> “ beginnt, um die Teilsuchen zusammenzuführen und die abschließende Neureihung durchzuführen.</li>
</ul>
<p>Function Chain kann in derselben Anfrage nicht mit älteren Rerankern (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/de/with-iterators.md">Suchiteratoren</a> oder <code translate="no">order_by</code> kombiniert werden. Genaue Listen zulässiger Operatoren, Versionsanforderungen und Kompatibilitätsbeschränkungen finden Sie in <a href="/docs/de/function-chain-reference.md">der Function Chain-Referenz</a>.</p>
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
<li>Befolgen Sie <a href="/docs/de/get-started-with-function-chain.md">die Anleitung „Erste Schritte mit Function Chain“</a>, um das Beispiel für das Artikel-Ranking von Anfang bis Ende zu erstellen und auszuführen.</li>
<li>Kombinieren und ordnen Sie Multi-Vektor-Abfragen in <a href="/docs/de/rerank-hybrid-search-with-function-chain.md">der „Rerank Hybrid Search“ mit der Funktionskette</a> neu.</li>
<li>Bewerten Sie tabellarische Merkmale auf dem „QueryNode“ in <a href="/docs/de/rerank-with-xgboost.md">„Rerank“ mit XGBoost</a>.</li>
<li>Vergleichen Sie Ansätze und konvertieren Sie vorhandene Ranker in <a href="/docs/de/choose-between-function-chain-and-rerank-functions.md">„Wählen Sie zwischen Function Chain und Rerank-Funktionen</a>“.</li>
<li><a href="/docs/de/function-chain-reference.md">In der „Function Chain“-Referenz</a> finden Sie alle unterstützten Stufen, Operatoren (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), integrierten Ausdrücke (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), Mindestversionen und Kompatibilitätsregeln.</li>
</ul>
