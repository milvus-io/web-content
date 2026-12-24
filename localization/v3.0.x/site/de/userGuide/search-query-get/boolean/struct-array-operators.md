---
id: struct-array-operators.md
title: StructArray-Operatoren
summary: >-
  StructArray-Operatoren filtern Entitäten, indem sie Prädikate auf skalare
  Unterfelder innerhalb eines StructArray-Feldes auswerten. Verwenden Sie diese
  Seite als Syntaxreferenz für „element_filter“, die MATCH_*-Operatorfamilie und
  Prädikate auf Zeilenebene für StructArray-Pfade.
---
<h1 id="StructArray-Operators" class="common-anchor-header">StructArray-Operatoren<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>StructArray-Operatoren filtern Entitäten, indem sie Prädikate auf skalare Unterfelder innerhalb eines StructArray-Feldes auswerten. Verwenden Sie diese Seite als Syntaxreferenz für „ <code translate="no">element_filter</code> “, die Operatorfamilie „ <code translate="no">MATCH_*</code> “ sowie Prädikate auf Zeilenebene für StructArray-Pfade.</p>
<p>Die StructArray-Filterung umfasst zwei Operatorfamilien und eine Reihe von Pfadprädikaten auf Zeilenebene:</p>
<table>
<thead>
<tr><th>Filterform</th><th>Hauptzweck</th><th>Verhalten des Ergebnisses</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>Struct-Elemente, die ein skalares Prädikat erfüllen, werden abgeglichen.</td><td>Bei der Suche auf Elementebene können die Treffer Element-Offsets enthalten. Bei Abfragen auf Zeilenebene oder bei der gefilterten Suche hängt die Form des Ergebnisses von der API und den Ausgabefeldern ab.</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>Wählen Sie Entitäten danach aus, wie viele Struct-Elemente ein skalares Prädikat erfüllen.</td><td>Filterung auf Zeilenebene. Diese Operatoren geben selbst keine Element-Offsets zurück.</td></tr>
<tr><td>Pfadprädikate auf Zeilenebene</td><td>Prüfen Sie die Position eines Elements, zählen Sie Struct-Elemente oder prüfen Sie Unterfeldwerte über Elemente hinweg ohne ein „ <code translate="no">$[...]</code> “-Prädikat.</td><td>Filterung auf Zeilenebene. Diese Prädikate geben keine Element-Offsets zurück.</td></tr>
</tbody>
</table>
<p>Verwenden Sie in Milvus 3.0.6 und höher skalare Unterfelder sowie Array-Unterfelder in StructArray-Operatoren. Vektor-Unterfelder werden von Vektorsuchpfaden verwendet und sind keine Eingaben für skalare Prädikate.</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">Wann welcher Operator zu verwenden ist<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>Wählen Sie einen Operator entsprechend Ihrem Filterziel aus:</p>
<table>
<thead>
<tr><th>Ziel</th><th>Verwendung</th></tr>
</thead>
<tbody>
<tr><td>Beschränken Sie die Vektorsuche auf Elementebene auf Elemente, die skalare Bedingungen erfüllen.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Erfüllen Sie mehrere skalare Bedingungen innerhalb desselben Struct-Elements.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Geben Sie nur Entitäten zurück, bei denen mindestens ein Struct-Element ein Prädikat erfüllt.</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>Gibt nur Entitäten zurück, bei denen alle Struct-Elemente ein Prädikat erfüllen.</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>Gibt nur Entitäten zurück, bei denen mindestens, höchstens oder genau <code translate="no">N</code> Struct-Elemente ein Prädikat erfüllen.</td><td><code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> oder <code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>Das Struct-Element an einer bestimmten Position prüfen, z. B. im ersten Chunk.</td><td>Ein Positionspfad wie <code translate="no">chunks[0][section]</code></td></tr>
<tr><td>Filtern Sie nach der Anzahl der Struct-Elemente in einer Entität.</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>Prüfen Sie, ob ein beliebiges Struktur-Element einen Unterfeldwert enthält, ohne Bedingungen für dasselbe Element zu kombinieren.</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> oder <code translate="no">array_contains_all</code> auf einem Unterfeldpfad wie <code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">Beispieldaten<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Die folgenden Beispiele für Teilentitäten zeigen nur die „ <code translate="no">chunks</code> “-Felder von <strong>Entität A</strong> und <strong>Entität B</strong>. Es handelt sich nicht um vollständige Einfüge-Nutzdaten.</p>
<p><strong>Entität A</strong>:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;chunks&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.74</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.72</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.83</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.87</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p><strong>Entität B</strong>:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;chunks&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.95</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.92</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.97</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Element-Filter" class="common-anchor-header">Elementfilter<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>Verwenden Sie „ <code translate="no">element_filter(structArrayField, predicate)</code> “, um Struct-Elemente in einem StructArray-Feld abzugleichen.</p>
<p>Verwenden Sie innerhalb des Prädikats „ <code translate="no">$[subfield]</code> “, um auf ein skalares Unterfeld des aktuellen Struct-Elements zu verweisen.</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Sowohl Entität A als auch Entität B erfüllen die Bedingung: Bei allen sieben angezeigten Elementen ist „ <code translate="no">section</code> “ auf „ <code translate="no">&quot;index&quot;</code> “ gesetzt.</p>
<p>Wenn innerhalb des Prädikats mehrere Bedingungen verwendet werden, beziehen sich alle „ <code translate="no">$[subfield]</code> “-Verweise auf dasselbe Struct-Element:</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>Nur Entität B entspricht den Kriterien: Alle drei ihrer Elemente erfüllen beide Bedingungen.</p>
<p>Wenn Sie ein Prädikat auf Entitätsebene mit „ <code translate="no">element_filter</code> “ kombinieren, setzen Sie „ <code translate="no">element_filter</code> “ an das Ende des Ausdrucks:</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>Das Beispiel „ <code translate="no">category</code> “ veranschaulicht die Reihenfolge der Ausdrücke unabhängig von den Beispieldaten, in denen „ <code translate="no">category</code> “ nicht definiert ist.</p>
<p><code translate="no">element_filter</code> kann in einem Filterausdruck nur einmal vorkommen. Verschachteln Sie „ <code translate="no">element_filter</code> “ oder „ <code translate="no">MATCH_*</code> “ nicht innerhalb eines anderen „ <code translate="no">element_filter</code> “.</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">Operatoren der Match-Familie<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Verwenden Sie „ <code translate="no">MATCH_*</code> “-Operatoren, wenn eine Entität danach ausgewählt werden soll, wie viele „Struct“-Elemente ein Prädikat erfüllen. Die Operatoren haben folgende Bedeutungen:</p>
<table>
<thead>
<tr><th>Operator</th><th>Bedeutung</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>Mindestens ein Struct-Element erfüllt das Prädikat.</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>Alle „Struct“-Elemente erfüllen das Prädikat.</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>Mindestens „ <code translate="no">N</code> “ Struct-Elemente erfüllen das Prädikat.</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>Höchstens <code translate="no">N</code> e Struct-Elemente erfüllen das Prädikat.</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td>Genau <code translate="no">N</code> Struct-Elemente erfüllen das Prädikat.</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> Sowohl „ <code translate="no">element_filter</code> “ als auch „ “ können ausdrücken, dass mindestens ein Struct-Element ein Prädikat erfüllt. Verwenden Sie „ <code translate="no">MATCH_ANY</code> “, wenn Sie nur eine Filterung auf Zeilenebene benötigen. Verwenden Sie „ <code translate="no">element_filter</code> “, wenn Sie Einschränkungen auf Elementebene benötigen, z. B. um zu filtern, welche Struct-Elemente an der Vektorsuche auf Elementebene teilnehmen.</p>
<h3 id="MATCHANY" class="common-anchor-header">MATCH_ANY<button data-href="#MATCHANY" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_ANY</code> ergibt „ <code translate="no">true</code> “, wenn mindestens ein Element im StructArray das Prädikat erfüllt.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Sowohl Entität A als auch Entität B stimmen überein, da jede mindestens ein Element enthält, bei dem „ <code translate="no">section</code> “ auf „ <code translate="no">&quot;index&quot;</code> “ gesetzt ist.</p>
<p>Bei einem leeren StructArray gibt „ <code translate="no">MATCH_ANY</code> “ den Wert „ <code translate="no">false</code> “ zurück.</p>
<h3 id="MATCHALL" class="common-anchor-header">MATCH_ALL<button data-href="#MATCHALL" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_ALL</code> ergibt „ <code translate="no">true</code> “, wenn jedes Element im StructArray das Prädikat erfüllt.</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>Sowohl Entität A als auch Entität B stimmen überein, da bei jedem angezeigten Element <code translate="no">has_code</code> auf <code translate="no">true</code> gesetzt ist.</p>
<p>Bei einem leeren StructArray gibt „ <code translate="no">MATCH_ALL</code> “ den Wert „ <code translate="no">true</code> “ zurück.</p>
<h3 id="MATCHLEAST" class="common-anchor-header">MATCH_LEAST<button data-href="#MATCHLEAST" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> ergibt „ <code translate="no">true</code> “, wenn die Anzahl der Elemente, die das Prädikat erfüllen, größer oder gleich „ <code translate="no">threshold</code> “ ist.</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>Nur Entität B entspricht den Kriterien: Entität A hat keine qualifizierten Elemente, Entität B hat drei.</p>
<p>Für „ <code translate="no">MATCH_LEAST</code> “ muss „ <code translate="no">threshold</code> “ eine positive ganze Zahl sein.</p>
<h3 id="MATCHMOST" class="common-anchor-header">MATCH_MOST<button data-href="#MATCHMOST" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_MOST</code> ergibt den Wert „ <code translate="no">true</code> “, wenn die Anzahl der Elemente, die das Prädikat erfüllen, kleiner oder gleich „ <code translate="no">threshold</code> “ ist.</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Keine der Entitäten erfüllt die Bedingung: Entität A hat vier qualifizierte Elemente, Entität B hat drei.</p>
<p>Bei „ <code translate="no">MATCH_MOST</code> “ kann „ <code translate="no">threshold</code> “ Null oder eine positive ganze Zahl sein.</p>
<h3 id="MATCHEXACT" class="common-anchor-header">MATCH_EXACT<button data-href="#MATCHEXACT" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> ergibt den Wert „ <code translate="no">true</code> “, wenn die Anzahl der Elemente, die das Prädikat erfüllen, genau gleich „ <code translate="no">threshold</code> “ ist.</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Keine der beiden Entitäten passt, da keine ein Element enthält, bei dem <code translate="no">section</code> auf <code translate="no">&quot;filter&quot;</code> gesetzt ist.</p>
<p>Für „ <code translate="no">MATCH_EXACT</code> “ kann „ <code translate="no">threshold</code> “ Null oder eine positive ganze Zahl sein.</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">Prädikate auf Zeilenebene für StructArray-Pfade<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>Neben „ <code translate="no">element_filter</code> “ und „ <code translate="no">MATCH_*</code> “ kann ein regulärer Filterausdruck direkt auf ein StructArray-Feld oder eines seiner skalaren Unterfelder verweisen. Diese Prädikate werden auf Entitätsebene ausgewertet und geben keine Element-Offsets zurück.</p>
<h3 id="Subfield-access" class="common-anchor-header">Zugriff auf Unterfelder<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">Zugriff auf ein Struct-Element über die Position</h4><p>Verwenden Sie „ <code translate="no">structArrayField[index][subfield]</code> “, um auf ein skalares Unterfeld des Struct-Elements an einer nullbasierten Position zu verweisen. Geben Sie zuerst die Position und dann den Namen des Unterfelds an. Der umgekehrte Pfad „ <code translate="no">chunks[quality_score][0] &gt; 0.8</code> “ ist ungültig.</p>
<p>Testen Sie beispielsweise den Qualitätswert des ersten Elements:</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>Nur Entität B entspricht diesem Ausdruck.</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>Bei Entität A und Entität B trifft das Prädikat im ersten Abschnitt auf beide Entitäten zu, das zweite Score-Prädikat trifft nur auf Entität B zu und der strenge Score-Bereich trifft auf keine der beiden zu. Das Prädikat „ <code translate="no">page</code> “ ist ein allgemeines Beispiel; die Beispieldaten definieren „ <code translate="no">page</code> “ nicht.</p>
<p>Positionspfade unterstützen Vergleichs-, „ <code translate="no">in</code> “- und „ <code translate="no">not in</code> “-Prädikate sowie verkettete Bereichsprädikate für skalare Unterfelder. Eine Entität passt nicht, wenn ihr „StructArray“-Feld an dieser Position kein Element enthält.</p>
<h3 id="ARRAY-operators" class="common-anchor-header">ARRAY-Operatoren<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">Zugriff auf Array-Unterfelder anhand der Position<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>Ab Milvus 3.0.6 kann ein Positionspfad auch auf ein skalares „ <code translate="no">ARRAY</code> “-Teilfeld verweisen. „ <code translate="no">chunks[0][tags]</code> “ ist das innere Array des ersten Struct-Elements. Es unterstützt „ <code translate="no">==</code> “ und „ <code translate="no">!=</code> “ mit einem Array-Literal, „ <code translate="no">array_contains</code> “, „ <code translate="no">array_contains_any</code> “, „ <code translate="no">array_contains_all</code> “ und „ <code translate="no">array_length</code> “. Vergleichsoperatoren wie „ <code translate="no">in</code> “, „ <code translate="no">like</code> “ sowie arithmetische Operationen darauf werden abgelehnt.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>, <code translate="no">==</code> sowie <code translate="no">!=</code> auf den gesamten Array-Teilfeldpfad, wie z. B. <code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code>, werden abgelehnt, da dieser Pfad pro Struct-Element ein inneres Array enthält. Verwenden Sie stattdessen <code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code>.</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Anzahl der Struct-Elemente</h4><p>Verwenden Sie „ <code translate="no">array_length(structArrayField)</code> “, um nach der Anzahl der Struct-Elemente in einer Entität zu filtern. „ <code translate="no">array_length</code> “ in einem Unterfeldpfad, wie z. B. „ <code translate="no">array_length(chunks[section])</code> “, liefert dieselbe Anzahl, da jedes Unterfeld einen Wert pro Struct-Element enthält.</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>Die Prädikate zur Anzahl der übergeordneten Felder treffen bei „ <code translate="no">&gt;= 3</code> “ auf beide Entitäten zu, bei „ <code translate="no">== 1</code> “ hingegen auf keine. Sie können Werte auch auf einem Unterfeldpfad zählen:</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>Nur Entität B entspricht den Kriterien, da ihr Unterfeld „ <code translate="no">quality_score</code> “ drei Werte enthält.</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">Unterfeldwerte über Elemente hinweg prüfen</h4><p>Prüfen Sie beispielsweise, ob irgendein Qualitätswert dem Wert „ <code translate="no">0.74</code> “ entspricht:</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>Nur Entität A passt.</p>
<p>Verwenden Sie „ <code translate="no">array_contains</code> “, „ <code translate="no">array_contains_any</code> “ oder „ <code translate="no">array_contains_all</code> “ in einem skalaren Unterfeldpfad, um die Werte dieses Unterfelds über alle „Struct“-Elemente der Entität hinweg zu prüfen. Jeder Unterfeldpfad wird separat ausgewertet, sodass Bedingungen für verschiedene Unterfelder von unterschiedlichen „Struct“-Elementen erfüllt werden können.</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>Bei den Beispieldaten stimmen die Ausdrücke „ <code translate="no">array_contains</code> “ und „ <code translate="no">array_contains_any</code> “ mit beiden Entitäten überein. Der Ausdruck „ <code translate="no">array_contains_all</code> “ stimmt mit keiner überein, da keine der Entitäten einen Abschnitt „ <code translate="no">&quot;search&quot;</code> “ enthält. Diese Beispiele veranschaulichen keine Bedingungen, die von verschiedenen Elementen in verschiedenen Unterfeldern erfüllt werden.</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> wählt dieselben Entitäten aus wie <code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code>. Verwenden Sie <code translate="no">MATCH_*</code> oder <code translate="no">element_filter</code>, wenn mehrere Bedingungen für dasselbe Struct-Element erfüllt sein müssen, da <code translate="no">$[...]</code> -Prädikate pro Element ausgewertet werden.</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Prüfen, ob ein nullfähiges StructArray-Feld den Wert „null“ hat<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Verwenden Sie „ <code translate="no">IS NULL</code> “ oder „ <code translate="no">IS NOT NULL</code> “ für ein nullfähiges „StructArray“-Feld, um den gesamten Feldwert zu prüfen. Da sich „NULL“ auf das gesamte „StructArray“-Feld bezieht, akzeptieren diese Prädikate nur den Feldnamen, nicht jedoch einen Unterfeldpfad.</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>Informationen zur Anwendbarkeit finden Sie unter <a href="/docs/de/structarray-limits.md#Nullable-and-dynamic-schema-limits">„Einschränkungen für nullfähige und dynamische Schemata</a>“. Entität A und Entität B weisen beide nicht-NULL-Werte für StructArray auf.</p>
<h2 id="Supported-predicates" class="common-anchor-header">Unterstützte Prädikate<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Die Syntax „ <code translate="no">$[...]</code> “ stellt den Skalarwert des aktuellen Struct-Elements dar. Die Unterstützung von Prädikaten hängt vom Typ des skalaren Unterfelds ab:</p>
<table>
<thead>
<tr><th>Unterfeldtyp</th><th>Unterstützung von Prädikaten auf Elementebene</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>Skalare Prädikate wie „ <code translate="no">$[has_code] == true</code> “ oder „ <code translate="no">!($[has_code] == true)</code> “. Vermeiden Sie einfache boolesche Ausdrücke wie „ <code translate="no">$[has_code]</code> “.</td></tr>
<tr><td><code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code></td><td>Vergleiche, verkettete Bereichsausdrücke, <code translate="no">in</code>, <code translate="no">not in</code>, arithmetische Ausdrücke mit <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, <code translate="no">/</code> oder <code translate="no">%</code>, gefolgt von einem Vergleich, sowie logische Kombinationen.</td></tr>
<tr><td><code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code></td><td>Vergleich, verketteter Bereich, <code translate="no">in</code>, <code translate="no">not in</code>, arithmetische Ausdrücke mit <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code> oder <code translate="no">/</code>, gefolgt von einem Vergleich, sowie logische Kombinationen. Der Operator <code translate="no">%</code> wird für Gleitkomma-Unterfelder nicht unterstützt.</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Zeichenfolgenvergleiche, verkettete Bereiche, „ <code translate="no">in</code> “, „ <code translate="no">not in</code> “, „ <code translate="no">like</code> “, „ <code translate="no">=~</code> “, „ <code translate="no">!~</code> “, logische Verknüpfungen und Textabgleichfunktionen („<code translate="no">TEXT_MATCH</code> “, „ <code translate="no">PHRASE_MATCH</code> “, „ <code translate="no">TEXT_MATCH_FUZZY</code> “) in Milvus 3.0.8 und höher, sofern „ <code translate="no">enable_analyzer</code> “ und „ <code translate="no">enable_match</code> “ für das Unterfeld aktiviert sind.</td></tr>
<tr><td>Skalare „ <code translate="no">ARRAY</code> “-Unterfelder (Milvus 3.0.6 und höher)</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> und <code translate="no">array_length</code> auf <code translate="no">$[tags]</code> sowie <code translate="no">$[tags] is null</code> und <code translate="no">$[tags] is not null</code>. Vergleichsoperatoren wie <code translate="no">in</code> und <code translate="no">like</code> auf <code translate="no">$[tags]</code> werden abgelehnt.</td></tr>
<tr><td>Jedes auf null setzbare Unterfeld (Milvus 3.0.6 und höher)</td><td><code translate="no">$[subfield] is null</code> sowie <code translate="no">$[subfield] is not null</code> prüfen, ob der Wert im aktuellen Struct-Element null ist. Bei einem Unterfeld, das keine null-Werte enthalten darf, ist <code translate="no">is null</code> immer falsch.</td></tr>
<tr><td>Vektor-Unterfelder</td><td>Werden nicht als skalare Prädikateingaben für „ <code translate="no">$[...]</code> “ unterstützt, mit Ausnahme von „ <code translate="no">$[emb] is null</code> “ und „ <code translate="no">$[emb] is not null</code> “ bei einem Vektor-Unterfeld, das Nullwerte zulässt, in Milvus 3.0.6 und höher. Verwenden Sie stattdessen Vektor-Unterfelder über die „EmbeddingList“-Suche oder die Vektorsuche auf Elementebene.</td></tr>
</tbody>
</table>
<p>Logische Operatoren wie „ <code translate="no">&amp;&amp;</code> “, „ <code translate="no">||</code> “ und „ <code translate="no">!</code> “ gelten für Prädikatsausdrücke. Schreiben Sie beispielsweise „ <code translate="no">!($[has_code] == true)</code> “ anstelle von „ <code translate="no">!$[has_code]</code> “.</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">Nullwerte in Prädikaten auf Elementebene<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Ab Milvus 3.0.6 kann ein element-nullfähiges Unterfeld in einem Struct-Element einen Nullwert enthalten. Nullwerte folgen in StructArray-Prädikaten der dreiwertigen Logik:</p>
<ul>
<li><p>Ein Vergleich, „ <code translate="no">in</code> “, „ <code translate="no">like</code> “ oder ein arithmetisches Prädikat auf einen Nullwert eines Unterfelds ergibt „unkannt“ statt „falsch“. „ <code translate="no">&amp;&amp;</code> “, „ <code translate="no">\|\|</code> “ und „ <code translate="no">!</code> “ geben unbekannte Ergebnisse weiter, sodass „ <code translate="no">!($[lang] == &quot;en&quot;)</code> “ weiterhin unbekannt ist, wenn „ <code translate="no">$[lang]</code> “ null ist.</p></li>
<li><p><code translate="no">element_filter</code> Behält nur Struct-Elemente bei, deren Prädikat wahr ist. Unbekannte Elemente werden nicht abgeglichen.</p></li>
<li><p><code translate="no">MATCH_*</code> Zählt ein unbekanntes Element als Fehltreffer. <code translate="no">MATCH_ALL</code> ist falsch, wenn ein beliebiges Element unbekannt ist, während ein leeres StructArray weiterhin <code translate="no">MATCH_ALL</code> erfüllt.</p></li>
<li><p><code translate="no">$[subfield] is null</code> und „ <code translate="no">$[subfield] is not null</code> “ sind immer wahr oder falsch. Sie lesen die Gültigkeit des aktuellen Elements aus, sodass „ <code translate="no">$[lang] is null</code> “ genau die Elemente abgleicht, deren Wert „ <code translate="no">lang</code> “ null ist.</p></li>
<li><p>Bei einem Array-Unterfeld überspringt „ <code translate="no">array_contains*</code> “ bei „ <code translate="no">$[tags]</code> “ innere Nullwerte und findet niemals Übereinstimmungen mit einem inneren Null-Array, „ <code translate="no">array_length($[tags])</code> “ zählt innere Nullwerte, und „ <code translate="no">$[tags] is null</code> “ ist nur für ein inneres Null-Array wahr.</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Positionspfade auf Zeilenebene folgen derselben Regel: <code translate="no">chunks[0][lang] == &quot;en&quot;</code> ist unbekannt, wenn der Wert von <code translate="no">lang</code> des ersten Elements null ist, wenn die Entität an dieser Position kein Element hat oder wenn das StructArray-Feld null ist; daher passt die Entität nicht.</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">Entitäten mit fehlenden Vektoren in „StructArray“-Elementen finden<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>Angenommen, jedes Produkt speichert Teile seiner Beschreibung in einem StructArray-Feld namens „ <code translate="no">chunks</code> “. Jeder Block verfügt über ein Vektor-Unterfeld namens „ <code translate="no">embedding</code> “, das den Wert NULL zulässt, wenn der zugehörige Vektor fehlt. Produkt A hat zwei Blöcke, bei einem fehlt der Vektor. Beide Blöcke für Produkt B verfügen über Vektoren.</p>
<p>Informationen zur Schemaeinrichtung finden Sie unter <a href="/docs/de/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">„Nullwerte in Struct-Elementen zulassen</a>“.</p>
<p>Um Produkte zu finden, bei denen mindestens einem Teil der Vektor fehlt, übergeben Sie diesen Filter an „ <code translate="no">query()</code> “.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> bezieht sich auf den Vektor im aktuellen Chunk. „ <code translate="no">MATCH_ANY</code> “ wählt ein Produkt aus, wenn mindestens einer seiner Chunks einen NULL-Vektor aufweist. Die Abfrage gibt Produkt A zurück.</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">Textabgleich bei VARCHAR-Unterfeldern<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>In Milvus v3.0.8 und höher unterstützt ein skalares „ <code translate="no">VARCHAR</code> “-Unterfeld, das sowohl mit „ <code translate="no">enable_analyzer=True</code> “ als auch mit „ <code translate="no">enable_match=True</code> “ konfiguriert ist, „ <code translate="no">TEXT_MATCH</code> “, „ <code translate="no">PHRASE_MATCH</code> “ und „ <code translate="no">TEXT_MATCH_FUZZY</code> “ innerhalb von „ <code translate="no">element_filter</code> “ sowie alle fünf „ <code translate="no">MATCH_*</code> “-Quantoren („<code translate="no">MATCH_ANY</code> “, „ <code translate="no">MATCH_ALL</code> “, „ <code translate="no">MATCH_LEAST</code> “, „ <code translate="no">MATCH_MOST</code> “ und „ <code translate="no">MATCH_EXACT</code> “).</p>
<p>Diese Funktionen akzeptieren dieselbe Analysator-Konfiguration und dieselben Parameter – wie beispielsweise „ <code translate="no">minimum_should_match</code> “, „phrase <code translate="no">slop</code> “ und „ <code translate="no">max_edit_distance</code> “, die alle Ganzzahlen sein müssen – wie die Felder der obersten Ebene „ <code translate="no">VARCHAR</code> “:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Keyword match with minimum_should_match</span>
element_filter(chunks, TEXT_MATCH($[text], <span class="hljs-string">&quot;vector index&quot;</span>, minimum_should_match=<span class="hljs-number">2</span>))

<span class="hljs-comment"># A review element must be English AND contain the exact phrase</span>
MATCH_ANY(reviews, $[lang] == <span class="hljs-string">&quot;en&quot;</span> &amp;&amp; PHRASE_MATCH($[body], <span class="hljs-string">&quot;new york&quot;</span>))

<span class="hljs-comment"># Phrase match with slop combined with another subfield predicate</span>
MATCH_ANY(chunks, $[section] == <span class="hljs-string">&quot;index&quot;</span> &amp;&amp; PHRASE_MATCH($[text], <span class="hljs-string">&quot;vector index&quot;</span>, <span class="hljs-number">2</span>))

<span class="hljs-comment"># Exact count of elements matching a phrase</span>
MATCH_EXACT(chunks, PHRASE_MATCH($[text], <span class="hljs-string">&quot;hybrid search&quot;</span>, <span class="hljs-number">1</span>), threshold=<span class="hljs-number">1</span>)

<span class="hljs-comment"># Fuzzy text match with max_edit_distance</span>
MATCH_ANY(chunks, TEXT_MATCH_FUZZY($[text], <span class="hljs-string">&quot;vectro&quot;</span>, max_edit_distance=<span class="hljs-number">1</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Beachten Sie die folgenden Verhaltensweisen und Einschränkungen:</p>
<ul>
<li><p><strong>Bedingungen für dasselbe Element</strong>: Wenn ein Prädikat vom Typ „ <code translate="no">element_filter</code> “ oder „ <code translate="no">MATCH_*</code> “ mehrere Unterfeldbedingungen mit „ <code translate="no">&amp;&amp;</code> “ kombiniert, müssen alle Bedingungen von demselben „Struct“-Element erfüllt werden. „ <code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> “ wählt eine Entität nur dann aus, wenn bei einem Bewertungselement „ <code translate="no">lang</code> “ auf „ <code translate="no">&quot;en&quot;</code> “ gesetzt ist und dessen „ <code translate="no">body</code> “ genau die Phrase „ <code translate="no">&quot;new york&quot;</code> “ enthält. Eine englische Bewertung mit einem anderen Text sowie eine separate Bewertung, deren Text die Phrase enthält, entsprechen nicht dem Filter.</p></li>
<li><p><strong>Indizierung pro Element und Isolierung von Phrasen</strong>: Jedes Struct-Element wird als eigenes Dokument in der Reihenfolge der Element-Offsets indiziert. Phrasenpositionen werden innerhalb einzelner Elemente isoliert, sodass eine Phrase bei keinem Slop-Wert über zwei separate Elemente hinweg übereinstimmen kann. Beispielsweise erfüllen die in zwei separaten Elementen gespeicherten Bewertungstexte „ <code translate="no">&quot;new&quot;</code> “ und „ <code translate="no">&quot;york&quot;</code> “ niemals die Bedingung „ <code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code> “.</p></li>
<li><p><strong>Semantik von Nullwerten und leeren Arrays</strong>: Ein Nullwert in einem Unterfeld behält seine Elementposition und Gültigkeit bei und folgt den oben genannten Nullregeln auf Elementebene: Das Prädikat ist unbekannt, und der umschließende Quantor zählt das Element als Fehltreffer (siehe <a href="#Null-values-in-element-level-predicates--Milvus-306">„Nullwerte in Prädikaten auf Elementebene“</a>). Ein leeres „StructArray“ liefert null Elemente, und „ <code translate="no">MATCH_ANY</code> “ gibt „ <code translate="no">false</code> “ zurück, während „ <code translate="no">MATCH_ALL</code> “ in diesem Fall „ <code translate="no">true</code> “ zurückgibt.</p></li>
<li><p><strong>Hinzugefügte Unterfelder</strong>: Die Textübereinstimmung funktioniert auch bei einem skalaren „ <code translate="no">VARCHAR</code> “-Unterfeld, das einer bestehenden Sammlung mit gesetzten Analysator-Flags hinzugefügt wurde. Struct-Elemente, die vor dem Unterfeld liegen, werden als Nullwerte gelesen und stimmen niemals mit einem Textprädikat überein.</p></li>
<li><p><strong>Analysatoren</strong>: Konfigurieren Sie einen einzelnen Analysator mit „ <code translate="no">analyzer_params</code> “. „ <code translate="no">multi_analyzer_params</code> “ wird bei „StructArray“-Unterfeldern ( <code translate="no">VARCHAR</code> ) nicht unterstützt, ebenso wenig wie die Textmarkierung (<code translate="no">LexicalHighlighter</code>).</p></li>
<li><p><strong>Gültigkeitsbereich</strong>: Textabgleichsfunktionen werden nur für skalare „ <code translate="no">VARCHAR</code> “-Unterfelder eines StructArray innerhalb von „ <code translate="no">element_filter</code> “ oder „ <code translate="no">MATCH_*</code> “ unterstützt. Sie werden nicht für Felder der obersten Ebene ( <code translate="no">Array&lt;VARCHAR&gt;</code> ), verschachtelte Array-Unterfelder oder „ <code translate="no">$[subfield]</code> “-Ausdrücke außerhalb von „ <code translate="no">element_filter</code> “ / „ <code translate="no">MATCH_*</code> “ unterstützt.</p></li>
<li><p><strong>Ältere Sammlungen</strong>: „ <code translate="no">VARCHAR</code> “-Unterfelder, die in Milvus-Versionen vor der Unterstützung von „text-match“ für „StructArray“ erstellt wurden und in denen „ <code translate="no">enable_analyzer</code> “ oder „ <code translate="no">enable_match</code> “ gespeichert waren, bleiben nach dem Upgrade inaktiv.</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">Nicht unterstützte Prädikate<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">$[...]</code> -Prädikate auf Elementebene unterstützen nicht:</p>
<ul>
<li><p>JSON-Pfadsyntax, „ <code translate="no">exists</code> “ auf JSON-Pfaden oder JSON-Funktionen wie „ <code translate="no">json_contains</code> “, „ <code translate="no">json_contains_all</code> “ oder „ <code translate="no">json_contains_any</code> “.</p></li>
<li><p>Array-Container-Funktionen wie <code translate="no">array_contains</code>, <code translate="no">array_contains_all</code>, <code translate="no">array_contains_any</code> oder <code translate="no">array_length</code> auf <code translate="no">$[subfield]</code> eines skalaren Unterfelds. Verwenden Sie diese Funktionen stattdessen auf einem Unterfeldpfad wie <code translate="no">chunks[section]</code> in einem Prädikat auf Zeilenebene. Ab Milvus 3.0.6 werden sie auf <code translate="no">$[tags]</code> für skalare <code translate="no">ARRAY</code> -Unterfelder unterstützt.</p></li>
<li><p><code translate="no">$[subfield] is null</code> oder <code translate="no">$[subfield] is not null</code> vor Milvus 3.0.6.</p></li>
</ul>
<ul>
<li><p>Ein Index in ein Array-Unterfeld, wie z. B. <code translate="no">$[tags][0]</code> und <code translate="no">like</code> auf <code translate="no">$[tags]</code>.</p></li>
<li><p>Geometrie-/GIS-Funktionen.</p></li>
<li><p>Timestamptz-Ausdrücke.</p></li>
<li><p><code translate="no">random_sample(...)</code>.</p></li>
<li><p>Vektorprädikate auf Feldebene.</p></li>
<li><p>Aufrufe generischer Filterfunktionen, sofern die jeweilige Funktionssignatur und der Ausführungspfad Prädikate auf StructArray-Ebene nicht ausdrücklich unterstützen.</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">Syntaxregeln<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>Beachten Sie folgende Syntaxregeln:</p>
<ul>
<li><p><code translate="no">MATCH_*</code> Bei Operatornamen wird die Groß-/Kleinschreibung nicht berücksichtigt.</p></li>
<li><p>Verwenden Sie „ <code translate="no">$[subfield]</code> “ nur innerhalb von „ <code translate="no">element_filter</code> “- oder „ <code translate="no">MATCH_*</code> “-Prädikaten. Beispielsweise wird „ <code translate="no">array_length($[section])</code> “ abgelehnt.</p></li>
<li><p>Verwenden Sie „ <code translate="no">$[subfield]</code> “ nicht als JSON-Pfad, Array-Container oder Vektorfeldreferenz.</p></li>
<li><p>Verschachteln Sie „ <code translate="no">element_filter</code> “ oder „ <code translate="no">MATCH_*</code> “ nicht innerhalb eines anderen StructArray-Operators.</p></li>
<li><p>Verwenden Sie benannte „ <code translate="no">threshold=N</code> “ für „ <code translate="no">MATCH_LEAST</code> “, „ <code translate="no">MATCH_MOST</code> “ und „ <code translate="no">MATCH_EXACT</code> “.</p></li>
<li><p>Schreiben Sie bei positionsbezogenen Pfaden die Elementposition vor den Namen des Unterfelds: „ <code translate="no">chunks[0][section]</code> “, nicht „ <code translate="no">chunks[section][0]</code> “.</p></li>
</ul>
<ul>
<li>Verwenden Sie <code translate="no">IS NULL</code> und <code translate="no">IS NOT NULL</code> nur für das gesamte StructArray-Feld, z. B. <code translate="no">chunks is null</code>, oder ab Milvus 3.0.6 für <code translate="no">$[subfield]</code> innerhalb von <code translate="no">element_filter</code> oder <code translate="no">MATCH_*</code>. Verwenden Sie sie nicht in einem Unterfeldpfad wie <code translate="no">chunks[section]</code>.</li>
</ul>
<ul>
<li><p>Verwenden Sie keine Indizes für Unterfelder eines Arrays. „ <code translate="no">$[tags][0]</code> “ und „ <code translate="no">chunks[0][tags][0]</code> “ werden nicht unterstützt.</p></li>
<li><p><code translate="no">MATCH_ANY</code> Bei einem leeren StructArray wird <code translate="no">false</code> zurückgegeben.</p></li>
<li><p><code translate="no">MATCH_ALL</code> Bei einem leeren StructArray wird <code translate="no">true</code> zurückgegeben.</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">Siehe auch<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>Weitere Informationen finden Sie unter:</p>
<ul>
<li><p><a href="/docs/de/filtered-search-with-structarray.md">Gefilterte Suche mit StructArray</a></p></li>
<li><p><a href="/docs/de/basic-vector-search-with-structarray.md">Einfache Vektorsuche mit StructArray</a></p></li>
<li><p><a href="/docs/de/index-structarray-fields.md">StructArray-Felder indizieren</a></p></li>
<li><p><a href="/docs/de/structarray-limits.md">Einschränkungen bei StructArray</a></p></li>
</ul>
