---
id: minhash-lsh.md
title: MINHASH_LSH
summary: >-
  Verwenden Sie MinHash-LSH-Indizes, um die Erkennung von Beinahe-Duplikaten und
  die Suche nach Jaccard-Ähnlichkeiten in großen Textdatensätzen zu
  beschleunigen.
---
<h1 id="MINHASHLSH" class="common-anchor-header">MINHASH_LSH<button data-href="#MINHASHLSH" class="anchor-icon" translate="no">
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
    </button></h1><p>Effiziente Deduplizierung und Ähnlichkeitssuche sind für umfangreiche Machine-Learning-Datensätze von entscheidender Bedeutung, insbesondere für Aufgaben wie die Bereinigung von Trainingskorpora für große Sprachmodelle (LLMs). Bei Millionen oder Milliarden von Dokumenten wird das herkömmliche exakte Abgleichen zu langsam und zu aufwendig.</p>
<p>Der <strong>MINHASH_LSH-Index</strong> in Milvus ermöglicht eine schnelle, skalierbare und genaue annähernde Deduplizierung durch die Kombination zweier leistungsstarker Techniken:</p>
<ul>
<li><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHash</a>: Erzeugt schnell kompakte Signaturen (oder „Fingerabdrücke“), um die Ähnlichkeit von Dokumenten abzuschätzen.</p></li>
<li><p><a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">Locality-Sensitive Hashing (LSH)</a>: Findet auf der Grundlage der MinHash-Signaturen schnell Gruppen ähnlicher Dokumente.</p></li>
</ul>
<p>Dieser Leitfaden führt Sie durch die Konzepte, Voraussetzungen, die Einrichtung und bewährte Vorgehensweisen für die Verwendung von MINHASH_LSH in Milvus.</p>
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
    </button></h2><h3 id="Jaccard-similarity" class="common-anchor-header">Jaccard-Ähnlichkeitsmaß<button data-href="#Jaccard-similarity" class="anchor-icon" translate="no">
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
    </button></h3><p>Die Jaccard-Ähnlichkeit misst die Überschneidung zwischen zwei Mengen A und B und ist formal wie folgt definiert:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>J</mi><mo stretchy="false">(</mo><mi>A</mi><mo separator="true">,</mo><mi>B</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∩</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∪</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">J(A, B) = \frac{|A \cap B|}{|A \cup B|}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0962em;">J</span><span class="mopen">(</span><span class="mord mathnormal">A</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∪</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∩</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Dabei reicht ihr Wert von 0 (vollständig disjunkt) bis 1 (identisch).</p>
<p>Die exakte Berechnung der Jaccard-Ähnlichkeit zwischen allen Dokumentpaaren in großen Datensätzen ist jedoch rechenintensiv –<strong>O(n²)</strong> in Bezug auf Zeit und Speicher, wenn <strong>n</strong> groß ist. Dies macht sie für Anwendungsfälle wie die Bereinigung von Trainingskorpora für große Sprachmodelle (LLM) oder die Dokumentenanalyse im Web-Maßstab unpraktikabel.</p>
<h3 id="MinHash-signatures-Approximate-Jaccard-similarity" class="common-anchor-header">MinHash-Signaturen: Näherungswert der Jaccard-Ähnlichkeit<button data-href="#MinHash-signatures-Approximate-Jaccard-similarity" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHash</a> ist eine probabilistische Technik, die eine effiziente Methode zur Schätzung der Jaccard-Ähnlichkeit bietet. Dabei wird jede Menge in einen kompakten <strong>Signaturvektor</strong> umgewandelt, wobei genügend Informationen erhalten bleiben, um die Ähnlichkeit der Mengen effizient zu approximieren.</p>
<p><strong>Die Kernidee</strong>:</p>
<p>Je ähnlicher sich zwei Mengen sind, desto wahrscheinlicher ist es, dass ihre MinHash-Signaturen an denselben Positionen übereinstimmen. Diese Eigenschaft ermöglicht es MinHash, die Jaccard-Ähnlichkeit zwischen Mengen zu approximieren.</p>
<p>Dank dieser Eigenschaft kann MinHash <strong>die Jaccard-Ähnlichkeit</strong> zwischen Mengen <strong>approximieren</strong>, ohne die vollständigen Mengen direkt vergleichen zu müssen.</p>
<p>Der MinHash-Prozess umfasst:</p>
<ol>
<li><p><strong>Shingling</strong>: Umwandlung von Dokumenten in Sätze überlappender Token-Sequenzen (Shingles)</p></li>
<li><p><strong>Hashing</strong>: Auf jedes Shingle werden mehrere unabhängige Hash-Funktionen angewendet</p></li>
<li><p><strong>Min-Auswahl</strong>: Für jede Hash-Funktion wird der <strong>minimale</strong> Hash-Wert über alle Shingles hinweg erfasst</p></li>
</ol>
<p>Den gesamten Prozess sehen Sie in der folgenden Abbildung:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/minhash-workflow.png" alt="Minhash Workflow" class="doc-image" id="minhash-workflow" /> 
   <span>MinHash-Workflow</span>
  
 </span></p>
<div class="alert note">
<p>Die Anzahl der verwendeten Hash-Funktionen bestimmt die Dimensionalität der MinHash-Signatur. Höhere Dimensionen bieten eine bessere Approximationsgenauigkeit, erfordern jedoch mehr Speicherplatz und Rechenaufwand.</p>
</div>
<h3 id="LSH-for-MinHash" class="common-anchor-header">LSH für MinHash<button data-href="#LSH-for-MinHash" class="anchor-icon" translate="no">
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
    </button></h3><p>Zwar reduzieren MinHash-Signaturen den Rechenaufwand für die Berechnung der exakten Jaccard-Ähnlichkeit zwischen Dokumenten erheblich, doch ist der umfassende Vergleich jedes Paares von Signaturvektoren bei großem Umfang nach wie vor ineffizient.</p>
<p>Um dieses Problem zu lösen, wird <a href="https://zilliz.com/learn/Local-Sensitivity-Hashing-A-Comprehensive-Guide">LSH</a> eingesetzt. LSH ermöglicht eine schnelle, approximative Ähnlichkeitssuche, indem sichergestellt wird, dass ähnliche Elemente mit hoher Wahrscheinlichkeit in denselben „Bucket“ gehasht werden – wodurch die Notwendigkeit entfällt, jedes Paar direkt zu vergleichen.</p>
<p>Der Prozess umfasst:</p>
<ol>
<li><p><strong>Signatursegmentierung:</strong></p>
<p>Eine <em>n-dimensionale</em> MinHash-Signatur wird in <em>b</em> Bänder unterteilt. Jedes Band enthält <em>r</em> aufeinanderfolgende Hash-Werte, sodass die Gesamtlänge der Signatur der folgenden Gleichung entspricht: <em>n = b × r</em>.</p>
<p>Wenn Sie beispielsweise eine 128-dimensionale MinHash-Signatur (<em>n = 128</em>) haben und diese in 32 Bänder (<em>b = 32</em>) unterteilen, enthält jedes Band 4 Hash-Werte (<em>r = 4</em>).</p></li>
<li><p><strong>Hashing auf Bandebene:</strong></p>
<p>Nach der Segmentierung wird jedes Band unabhängig mithilfe einer Standard-Hash-Funktion verarbeitet, um es einem Bucket zuzuordnen. Wenn zwei Signaturen innerhalb eines Bandes denselben Hash-Wert erzeugen – d. h., sie fallen in denselben Bucket –, gelten sie als potenzielle Übereinstimmungen.</p></li>
<li><p><strong>Kandidatenauswahl:</strong></p>
<p>Paare, die in mindestens einem Band kollidieren, werden als Ähnlichkeitskandidaten ausgewählt.</p></li>
</ol>
<div class="alert note">
<p>Warum funktioniert das?</p>
<p>Mathematisch gesehen gilt: Wenn zwei Signaturen eine Jaccard-Ähnlichkeit <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s</span></span></span></span> aufweisen,</p>
<ul>
<li><p>dann beträgt die Wahrscheinlichkeit, dass sie in einer Zeile (Hash-Position) identisch sind, <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s</span></span></span></span></p></li>
<li><p>Die Wahrscheinlichkeit, dass sie in allen <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">rr</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span> Zeilen eines Bandes übereinstimmen, beträgt <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">srs^r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6644em;"></span><span class="mord"><span class="mord mathnormal">s</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span></span></span></span></p></li>
<li><p>Die Wahrscheinlichkeit, dass sie in <strong>mindestens einem Band</strong> übereinstimmen, beträgt <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>1−</mo><mo stretchy="false">(</mo><msup><mi>1−sr</mi></msup><msup><mo stretchy="false">)</mo></msup></mrow><annotation encoding="application/x-tex">b1 - (1 - s^r)^b</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mopen"></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen"> </span></span> (<span class="katex-base"><span class="mbin">1</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mord"><span class="mord mathnormal"></span></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;"></span></span></span></span></span></span></span></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0991em;vertical-align:-0.25em;"></span><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;"> s</span></span><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8491em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span></span></span></span></span></span></span></span></p></li>
</ul>
<p>Weitere Informationen finden Sie unter <a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">„Locality-sensitive Hashing</a>“.</p>
</div>
<p>Betrachten wir drei Dokumente mit 128-dimensionalen MinHash-Signaturen:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-1.png" alt="Lsh Workflow 1" class="doc-image" id="lsh-workflow-1" /> 
   <span>LSH-Workflow 1</span>
  
 </span></p>
<p>Zunächst unterteilt LSH die 128-dimensionale Signatur in 32 Bänder mit jeweils 4 aufeinanderfolgenden Werten:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-2.png" alt="Lsh Workflow 2" class="doc-image" id="lsh-workflow-2" /> 
   <span>LSH-Ablauf 2</span>
  
 </span></p>
<p>Anschließend wird jedes Band mithilfe einer Hash-Funktion in verschiedene Buckets gehasht. Dokumentpaare, die sich Buckets teilen, werden als Ähnlichkeitskandidaten ausgewählt. Im folgenden Beispiel werden Dokument A und Dokument B als Ähnlichkeitskandidaten ausgewählt, da ihre Hash-Ergebnisse in <strong>Band 0</strong> kollidieren:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-3.png" alt="Lsh Workflow 3" class="doc-image" id="lsh-workflow-3" /> 
   <span>LSH-Workflow 3</span>
  
 </span></p>
<div class="alert note">
<p>Die Anzahl der Bänder wird durch den Parameter „ <code translate="no">mh_lsh_band</code> “ gesteuert. Weitere Informationen finden Sie unter <a href="/docs/de/minhash-lsh.md#Index-building-params">„Parameter für die Indexerstellung</a>“.</p>
</div>
<h3 id="MHJACCARD-Comparing-MinHash-signatures" class="common-anchor-header">MHJACCARD: Vergleich von MinHash-Signaturen<button data-href="#MHJACCARD-Comparing-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>MinHash-Signaturen approximieren die Jaccard-Ähnlichkeit zwischen Mengen mithilfe von Binärvektoren fester Länge. Da diese Signaturen jedoch die ursprünglichen Mengen nicht beibehalten, können Standardmetriken wie „ <code translate="no">JACCARD</code> “, „ <code translate="no">L2</code> “ oder „ <code translate="no">COSINE</code> “ nicht direkt angewendet werden, um sie zu vergleichen.</p>
<p>Um diesem Problem zu begegnen, führt Milvus einen speziellen Metriktyp namens „ <code translate="no">MHJACCARD</code> “ ein, der speziell für den Vergleich von MinHash-Signaturen entwickelt wurde.</p>
<p>Bei der Verwendung von MinHash in Milvus gilt:</p>
<ul>
<li><p>muss das Vektorfeld vom Typ <code translate="no">BINARY_VECTOR</code></p></li>
<li><p>Die „ <code translate="no">index_type</code> “ muss „ <code translate="no">MINHASH_LSH</code> “ (oder „ <code translate="no">BIN_FLAT</code> “) lauten</p></li>
<li><p>Die „ <code translate="no">metric_type</code> “ muss auf <code translate="no">MHJACCARD</code></p></li>
</ul>
<p>Die Verwendung anderer Metriken ist entweder ungültig oder führt zu falschen Ergebnissen.</p>
<p>Weitere Informationen zu diesem Metriktyp finden Sie unter <a href="/docs/de/metric.md#MHJACCARD">MHJACCARD</a>.</p>
<h3 id="Deduplication-workflow" class="common-anchor-header">Workflow zur Duplikatsbereinigung<button data-href="#Deduplication-workflow" class="anchor-icon" translate="no">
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
    </button></h3><p>Der auf MinHash LSH basierende Deduplizierungsprozess ermöglicht es Milvus, nahezu identische Text- oder strukturierte Datensätze effizient zu identifizieren und herauszufiltern, bevor sie in die Sammlung aufgenommen werden.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/it9wwbcfwhft0rbwosacgltzneb.png" alt="It9wwbcfwhft0rbwosacgltzneb" class="doc-image" id="it9wwbcfwhft0rbwosacgltzneb" /> 
   <span>It9wwbcfwhft0rbwosacgltzneb</span>
  
 </span></p>
<ol>
<li><p><strong>Chunking und Vorverarbeitung</strong>: Aufteilung eingehender Textdaten oder strukturierter Daten (z. B. Datensätze, Felder) in Chunks; Normalisierung des Textes (Umwandlung in Kleinbuchstaben, Entfernung von Satzzeichen) und gegebenenfalls Entfernung von Stoppwörtern.</p></li>
<li><p><strong>Merkmalskonstruktion</strong>: Erstellen Sie den für MinHash verwendeten Token-Satz (z. B. Shingles aus Text; verkettete Feld-Token für strukturierte Daten).</p></li>
<li><p><strong>Erstellung von MinHash-Signaturen</strong>: Berechnung von MinHash-Signaturen für jeden Chunk oder Datensatz.</p></li>
<li><p><strong>Umwandlung in einen Binärvektor</strong>: Konvertieren Sie die Signatur in einen mit Milvus kompatiblen Binärvektor.</p></li>
<li><p><strong>Suche vor dem Einfügen</strong>: Verwenden Sie den MinHash-LSH-Index, um die Zielsammlung nach Beinahe-Duplikaten des eingehenden Elements zu durchsuchen.</p></li>
<li><p><strong>Einfügen und Speichern</strong>: Fügen Sie nur eindeutige Elemente in die Sammlung ein. Diese werden für zukünftige Deduplizierungsprüfungen durchsuchbar.</p></li>
</ol>
<h2 id="Prerequisites" class="common-anchor-header">Voraussetzungen<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Bevor Sie MinHash-LSH in Milvus verwenden können, müssen Sie zunächst <strong>MinHash-Signaturen</strong> generieren. Diese kompakten binären Signaturen approximieren die Jaccard-Ähnlichkeit zwischen Mengen und sind für die auf dem „ <code translate="no">MHJACCARD</code> “-Index basierende Suche in Milvus erforderlich.</p>
<div class="alert note">
<p>Sie können MinHash-Signaturen für den „ <code translate="no">MINHASH_LSH</code> “-Index auf zwei Arten vorbereiten:</p>
<ul>
<li><p>Generieren Sie Signaturen selbst mithilfe externer Tools und fügen Sie diese in ein BINARY_VECTOR-Feld ein, oder</p></li>
<li><p>die integrierte MinHash-Funktion verwenden, um automatisch kompatible Binärvektoren aus Text zu generieren. Informationen zum End-to-End-Workflow und zu den Konfigurationsoptionen der MinHash-Funktion finden Sie unter <a href="/docs/de/minhash-function.md">MinHash-Funktion</a>.</p></li>
</ul>
</div>
<h3 id="Choose-a-method-to-generate-MinHash-signatures" class="common-anchor-header">Wählen Sie eine Methode zur Generierung von MinHash-Signaturen<button data-href="#Choose-a-method-to-generate-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>Je nach Ihrer Arbeitslast haben Sie folgende Möglichkeiten:</p>
<ul>
<li><p>Verwenden Sie zur Vereinfachung Pythons <a href="https://ekzhu.github.io/datasketch/"><code translate="no">datasketch</code></a> aus Gründen der Einfachheit (empfohlen für die Prototypenentwicklung)</p></li>
<li><p>Verwenden Sie verteilte Tools (z. B. Spark, Ray) für große Datensätze</p></li>
<li><p>Implementieren Sie benutzerdefinierte Logik (NumPy, C++ usw.), wenn die Leistungsoptimierung entscheidend ist</p></li>
</ul>
<p>In diesem Leitfaden verwenden wir „ <code translate="no">datasketch</code> “, um die Einfachheit zu gewährleisten und die Kompatibilität mit dem Milvus-Eingabeformat sicherzustellen.</p>
<h3 id="Install-required-libraries" class="common-anchor-header">Installieren Sie die erforderlichen Bibliotheken<button data-href="#Install-required-libraries" class="anchor-icon" translate="no">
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
    </button></h3><p>Installieren Sie die für dieses Beispiel erforderlichen Pakete:</p>
<pre><code translate="no" class="language-bash">pip install pymilvus datasketch numpy
<button class="copy-code-btn"></button></code></pre>
<h3 id="Generate-MinHash-signatures" class="common-anchor-header">MinHash-Signaturen generieren<button data-href="#Generate-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>Wir generieren 256-dimensionale MinHash-Signaturen, wobei jeder Hash-Wert als 64-Bit-Ganzzahl dargestellt wird. Dies entspricht dem erwarteten Vektorformat für „ <code translate="no">MINHASH_LSH</code> “.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

MINHASH_DIM = <span class="hljs-number">256</span>
HASH_BIT_WIDTH = <span class="hljs-number">64</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">generate_minhash_signature</span>(<span class="hljs-params">text, num_perm=MINHASH_DIM</span>) -&gt; <span class="hljs-built_in">bytes</span>:
    m = MinHash(num_perm=num_perm)
    <span class="hljs-keyword">for</span> token <span class="hljs-keyword">in</span> text.lower().split():
        m.update(token.encode(<span class="hljs-string">&quot;utf8&quot;</span>))
    <span class="hljs-keyword">return</span> m.hashvalues.astype(<span class="hljs-string">&#x27;&gt;u8&#x27;</span>).tobytes()  <span class="hljs-comment"># Returns 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<p>Jede Signatur ist 256 × 64 Bit = 2048 Byte groß. Diese Byte-Zeichenkette kann direkt in ein „ <code translate="no">BINARY_VECTOR</code> “-Feld eingefügt werden. Weitere Informationen zu den in Milvus verwendeten Binärvektoren finden Sie unter <a href="/docs/de/binary-vector.md">„Binary Vector</a>“.</p>
<h3 id="Optional-Prepare-raw-token-sets-for-refined-search" class="common-anchor-header">(Optional) Roh-Token-Sätze vorbereiten (für die verfeinerte Suche)<button data-href="#Optional-Prepare-raw-token-sets-for-refined-search" class="anchor-icon" translate="no">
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
    </button></h3><p>Standardmäßig verwendet Milvus nur die MinHash-Signaturen und den LSH-Index, um ungefähre Nachbarn zu finden. Dies ist schnell, kann jedoch zu falsch-positiven Ergebnissen führen oder enge Übereinstimmungen übersehen.</p>
<p>Wenn Sie <strong>eine genaue Jaccard-Ähnlichkeit</strong> wünschen, unterstützt Milvus eine verfeinerte Suche, die die ursprünglichen Token-Sätze verwendet. So aktivieren Sie diese:</p>
<ul>
<li><p>Speichern Sie die Token-Sätze als separates Feld „ <code translate="no">VARCHAR</code> “</p></li>
<li><p>Legen Sie beim <a href="/docs/de/minhash-lsh.md#Build-index-parameters-and-create-collection">Erstellen der Indexparameter</a> „ <code translate="no">&quot;with_raw_data&quot;: True</code> “ fest</p></li>
<li><p>Und aktivieren Sie „ <code translate="no">&quot;mh_search_with_jaccard&quot;: True</code> “ bei <a href="/docs/de/minhash-lsh.md#Perform-similarity-search">der Durchführung der Ähnlichkeitssuche</a></p></li>
</ul>
<p><strong>Beispiel für die Extraktion von Token-Sets</strong>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">extract_token_set</span>(<span class="hljs-params">text: <span class="hljs-built_in">str</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    tokens = <span class="hljs-built_in">set</span>(text.lower().split())
    <span class="hljs-keyword">return</span> <span class="hljs-string">&quot; &quot;</span>.join(tokens)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Use-MinHash-LSH" class="common-anchor-header">Verwenden Sie MinHash LSH<button data-href="#Use-MinHash-LSH" class="anchor-icon" translate="no">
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
    </button></h2><p>Sobald Ihre MinHash-Vektoren und ursprünglichen Token-Sätze bereitstehen, können Sie diese mit Milvus unter Verwendung von „ <code translate="no">MINHASH_LSH</code> “ speichern, indizieren und durchsuchen.</p>
<h3 id="Connect-to-your-cluster" class="common-anchor-header">Stellen Sie eine Verbindung zu Ihrem Cluster her<button data-href="#Connect-to-your-cluster" class="anchor-icon" translate="no">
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
    </button></h3><div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType
<span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)  <span class="hljs-comment"># Update if your URI is different</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.InsertReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.SearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.data.BinaryVec;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.response.SearchResp;
<span class="hljs-keyword">import</span> com.google.gson.Gson;
<span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> java.util.ArrayList;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.List;
<span class="hljs-keyword">import</span> java.util.Collections;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/column&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">defer</span> client.Close(ctx)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;
<span class="hljs-keyword">use</span> std::collections::HashMap;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();

milvus::ConnectParam connect_param{<span class="hljs-string">&quot;http://localhost:19530&quot;</span>};
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(connect_param);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@zilliz/milvus2-sdk-node&#x27;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&#x27;http://localhost:19530&#x27;</span> });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Collection;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dml;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Responses.Dql;

MilvusClientV2 client = <span class="hljs-keyword">new</span>(<span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-comment">// Update if your URI is different</span>
    Username = <span class="hljs-string">&quot;root&quot;</span>,
    Password = <span class="hljs-string">&quot;Milvus&quot;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Define-collection-schema" class="common-anchor-header">Sammlungsschema definieren<button data-href="#Define-collection-schema" class="anchor-icon" translate="no">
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
    </button></h3><p>Definieren Sie ein Schema mit:</p>
<ul>
<li><p>Der Primärschlüssel</p></li>
<li><p>Ein Feld „ <code translate="no">BINARY_VECTOR</code> “ für die MinHash-Signaturen</p></li>
<li><p>Ein Feld vom Typ „ <code translate="no">VARCHAR</code> “ für den ursprünglichen Token-Satz (sofern die verfeinerte Suche aktiviert ist)</p></li>
<li><p>Optional ein Feld vom Typ „ <code translate="no">document</code> “ für den Originaltext</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">VECTOR_DIM = MINHASH_DIM * HASH_BIT_WIDTH  <span class="hljs-comment"># 256 × 64 = 16384 bits</span>

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BINARY_VECTOR, dim=VECTOR_DIM)
schema.add_field(<span class="hljs-string">&quot;token_set&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)  <span class="hljs-comment"># required for refinement</span>
schema.add_field(<span class="hljs-string">&quot;document&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">int</span> <span class="hljs-variable">VECTOR_DIM</span> <span class="hljs-operator">=</span> <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder()
        .enableDynamicField(<span class="hljs-literal">false</span>)
        .build();
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;doc_id&quot;</span>).dataType(DataType.Int64).isPrimaryKey(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).dataType(DataType.BinaryVector).dimension(VECTOR_DIM).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;token_set&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;document&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
schema := entity.NewSchema().
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;doc_id&quot;</span>).WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).WithDataType(entity.FieldTypeBinaryVector).WithDim(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;token_set&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;document&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = CollectionSchema::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">enable_dynamic_field</span>(<span class="hljs-literal">false</span>)
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;doc_id&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64).<span class="hljs-title function_ invoke__">primary_key</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::BinaryVector).<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;token_set&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;document&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-type">const</span> <span class="hljs-type">int</span> VECTOR_DIM = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

milvus::CollectionSchemaPtr schema = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;();
schema-&gt;<span class="hljs-built_in">AddField</span>({<span class="hljs-string">&quot;doc_id&quot;</span>, milvus::DataType::INT64, <span class="hljs-string">&quot;&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>});
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, milvus::DataType::BINARY_VECTOR).<span class="hljs-built_in">WithDimension</span>(VECTOR_DIM));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;token_set&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;document&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-variable constant_">VECTOR_DIM</span> = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>; <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

<span class="hljs-keyword">const</span> schema = [
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span>, <span class="hljs-attr">is_primary_key</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">BinaryVector</span>, <span class="hljs-attr">dim</span>: <span class="hljs-variable constant_">VECTOR_DIM</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;token_set&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;document&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-built_in">int</span> vectorDim = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;

CollectionSchema schema = <span class="hljs-keyword">new</span>()
{
    Fields =
    {
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.Int64, isPrimaryKey: <span class="hljs-literal">true</span>),
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BinaryVector) { Dimension = vectorDim },
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-number">1000</span>), <span class="hljs-comment">// required for refinement</span>
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-number">1000</span>)
    }
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">SCHEMA=<span class="hljs-string">&#x27;{
  &quot;autoId&quot;: false,
  &quot;enableDynamicField&quot;: false,
  &quot;fields&quot;: [
    {&quot;fieldName&quot;: &quot;doc_id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
    {&quot;fieldName&quot;: &quot;minhash_signature&quot;, &quot;dataType&quot;: &quot;BinaryVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: &quot;16384&quot;}},
    {&quot;fieldName&quot;: &quot;token_set&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}},
    {&quot;fieldName&quot;: &quot;document&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}}
  ]
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Build-index-parameters-and-create-collection" class="common-anchor-header">Indexparameter erstellen und Sammlung anlegen<button data-href="#Build-index-parameters-and-create-collection" class="anchor-icon" translate="no">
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
    </button></h3><p>Erstellen Sie einen „ <code translate="no">MINHASH_LSH</code> “-Index mit aktivierter Jaccard-Verfeinerung:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
    index_type=<span class="hljs-string">&quot;MINHASH_LSH&quot;</span>,
    metric_type=<span class="hljs-string">&quot;MHJACCARD&quot;</span>,
    params={
        <span class="hljs-string">&quot;mh_element_bit_width&quot;</span>: HASH_BIT_WIDTH,  <span class="hljs-comment"># Must match signature bit width</span>
        <span class="hljs-string">&quot;mh_lsh_band&quot;</span>: <span class="hljs-number">16</span>,                       <span class="hljs-comment"># Band count (256/16 = 16 hashes per band)</span>
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>                    <span class="hljs-comment"># Required for Jaccard refinement</span>
    }
)

client.create_collection(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema=schema, index_params=index_params)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .indexType(IndexParam.IndexType.MINHASH_LSH)
        .metricType(IndexParam.MetricType.MHJACCARD)
        .extraParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-number">64</span>);
            put(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-number">16</span>);
            put(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-literal">true</span>);
        }})
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .collectionSchema(schema)
        .indexParams(Collections.singletonList(indexParam))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">idx := index.NewMinHashLSHIndex(entity.MHJACCARD, <span class="hljs-number">16</span>).
    WithElementBitWidth(<span class="hljs-number">64</span>).
    WithRawData(<span class="hljs-literal">true</span>)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema).
    WithIndexOptions(milvusclient.NewCreateIndexOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-string">&quot;minhash_signature&quot;</span>, idx)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">index_param</span> = IndexParam::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::MinhashLsh)
    .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
    .<span class="hljs-title function_ invoke__">extra_params</span>(HashMap::<span class="hljs-title function_ invoke__">from</span>([
        (<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;64&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;mh_lsh_band&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;16&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;with_raw_data&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;true&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
    ]));

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">index_param</span>(index_param)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-function">milvus::IndexDesc <span class="hljs-title">index_vector</span><span class="hljs-params">(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::MINHASH_LSH, milvus::MetricType::MHJACCARD)</span></span>;
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-string">&quot;64&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-string">&quot;16&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>);

<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithCollectionSchema</span>(schema)
                                .<span class="hljs-built_in">AddIndex</span>(std::<span class="hljs-built_in">move</span>(index_vector)));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">fields</span>: schema,
  <span class="hljs-attr">index_params</span>: [{
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&#x27;MINHASH_LSH&#x27;</span>,
    <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
    <span class="hljs-attr">params</span>: { <span class="hljs-attr">mh_element_bit_width</span>: <span class="hljs-number">64</span>, <span class="hljs-attr">mh_lsh_band</span>: <span class="hljs-number">16</span>, <span class="hljs-attr">with_raw_data</span>: <span class="hljs-literal">true</span> },
  }],
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">IndexParam indexParam = <span class="hljs-keyword">new</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;vector_index&quot;</span>, IndexType.MinHashLsh, MetricType.MhJaccard)
{
    ExtraParams =
    {
        [<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>] = <span class="hljs-number">64</span>, <span class="hljs-comment">// Must match signature bit width</span>
        [<span class="hljs-string">&quot;mh_lsh_band&quot;</span>] = <span class="hljs-number">16</span>,          <span class="hljs-comment">// Band count (256/16 = 16 hashes per band)</span>
        [<span class="hljs-string">&quot;with_raw_data&quot;</span>] = <span class="hljs-literal">true</span>       <span class="hljs-comment">// Required for Jaccard refinement</span>
    }
};

<span class="hljs-keyword">await</span> client.CreateCollectionAsync(<span class="hljs-keyword">new</span> CreateCollectionReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    Schema = schema,
    Indexes = [indexParam]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;schema\&quot;: <span class="hljs-variable">${SCHEMA}</span>,
    \&quot;indexParams\&quot;: [
        {
            \&quot;fieldName\&quot;: \&quot;minhash_signature\&quot;,
            \&quot;indexType\&quot;: \&quot;MINHASH_LSH\&quot;,
            \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
            \&quot;params\&quot;: {\&quot;mh_element_bit_width\&quot;: \&quot;64\&quot;, \&quot;mh_lsh_band\&quot;: \&quot;16\&quot;, \&quot;with_raw_data\&quot;: \&quot;true\&quot;}
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Weitere Informationen zu den Parametern für die Indexerstellung finden Sie unter <a href="/docs/de/minhash-lsh.md#Index-building-params">„Parameter für die Indexerstellung</a>“.</p>
<h3 id="Insert-data" class="common-anchor-header">Daten einfügen<button data-href="#Insert-data" class="anchor-icon" translate="no">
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
    </button></h3><p>Bereiten Sie für jedes Dokument Folgendes vor:</p>
<ul>
<li><p>Eine binäre MinHash-Signatur</p></li>
<li><p>Eine serialisierte Zeichenfolge mit Token-Satz</p></li>
<li><p>(optional) den Originaltext</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">documents = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
]

insert_data = []
<span class="hljs-keyword">for</span> i, doc <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(documents):
    sig = generate_minhash_signature(doc)
    token_str = extract_token_set(doc)
    insert_data.append({
        <span class="hljs-string">&quot;doc_id&quot;</span>: i,
        <span class="hljs-string">&quot;minhash_signature&quot;</span>: sig,
        <span class="hljs-string">&quot;token_set&quot;</span>: token_str,
        <span class="hljs-string">&quot;document&quot;</span>: doc
    })

client.insert(<span class="hljs-string">&quot;minhash_demo&quot;</span>, insert_data)
client.flush(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
String[] documents = {
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
String[] tokenSets = {
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
<span class="hljs-type">byte</span>[][] signatures = { signature0, signature1 };

<span class="hljs-type">Gson</span> <span class="hljs-variable">gson</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>();
List&lt;JsonObject&gt; rows = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
<span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> <span class="hljs-variable">i</span> <span class="hljs-operator">=</span> <span class="hljs-number">0</span>; i &lt; documents.length; i++) {
    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">row</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
    row.addProperty(<span class="hljs-string">&quot;doc_id&quot;</span>, i);
    row.add(<span class="hljs-string">&quot;minhash_signature&quot;</span>, gson.toJsonTree(signatures[i]));
    row.addProperty(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets[i]);
    row.addProperty(<span class="hljs-string">&quot;document&quot;</span>, documents[i]);
    rows.add(row);
}

client.insert(InsertReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .data(rows)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
documents := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
}
tokenSets := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
}
signatures := [][]<span class="hljs-type">byte</span>{signature0, signature1}

result, err := client.Insert(ctx, milvusclient.NewColumnBasedInsertOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>).
    WithInt64Column(<span class="hljs-string">&quot;doc_id&quot;</span>, []<span class="hljs-type">int64</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>}).
    WithColumns(
        column.NewColumnBinaryVector(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-number">16384</span>, signatures),
        column.NewColumnVarChar(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        column.NewColumnVarChar(<span class="hljs-string">&quot;document&quot;</span>, documents),
    ))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
log.Println(<span class="hljs-string">&quot;insert count:&quot;</span>, result.InsertCount)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">documents</span> = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">token_sets</span> = [
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">signatures</span>: [<span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt;; <span class="hljs-number">2</span>] = [signature0, signature1];

<span class="hljs-keyword">for</span> <span class="hljs-variable">i</span> <span class="hljs-keyword">in</span> <span class="hljs-number">0</span>..documents.<span class="hljs-title function_ invoke__">len</span>() {
    client
        .<span class="hljs-title function_ invoke__">insert</span>(
            InsertRequest::<span class="hljs-title function_ invoke__">builder</span>()
                .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                .<span class="hljs-title function_ invoke__">row</span>(json!({
                    <span class="hljs-string">&quot;doc_id&quot;</span>: i,
                    <span class="hljs-string">&quot;minhash_signature&quot;</span>: signatures[i],
                    <span class="hljs-string">&quot;token_set&quot;</span>: token_sets[i],
                    <span class="hljs-string">&quot;document&quot;</span>: documents[i],
                }))
                .<span class="hljs-title function_ invoke__">build</span>()?,
        )
        .<span class="hljs-keyword">await</span>?;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
std::vector&lt;std::vector&lt;<span class="hljs-type">uint8_t</span>&gt;&gt; signatures = {signature0, signature1};

milvus::EntityRows data = {
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">0</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">0</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>}},
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">1</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">1</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>}},
};

milvus::InsertResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Insert</span>(milvus::<span class="hljs-built_in">InsertRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithRowsData</span>(std::<span class="hljs-built_in">move</span>(data)),
                             response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">const</span> documents = [
  <span class="hljs-string">&#x27;machine learning algorithms process data automatically&#x27;</span>,
  <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> tokenSets = [
  <span class="hljs-string">&#x27;automatically learning data machine algorithms process&#x27;</span>,
  <span class="hljs-string">&#x27;learning uses deep neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> signatures = [signature0, signature1]; <span class="hljs-comment">// Buffer(2048) each</span>

<span class="hljs-keyword">const</span> rows = documents.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">doc, i</span>) =&gt;</span> ({
  <span class="hljs-attr">doc_id</span>: i,
  <span class="hljs-attr">minhash_signature</span>: signatures[i],
  <span class="hljs-attr">token_set</span>: tokenSets[i],
  <span class="hljs-attr">document</span>: doc,
}));

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">insert</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: rows,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-built_in">string</span>[] documents =
{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
<span class="hljs-built_in">string</span>[] tokenSets =
{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
ReadOnlyMemory&lt;<span class="hljs-built_in">byte</span>&gt;[] signatures = { signature0, signature1 }; <span class="hljs-comment">// 2048 bytes each</span>

<span class="hljs-keyword">await</span> client.InsertAsync(<span class="hljs-keyword">new</span> InsertReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    ColumnsData =
    [
        FieldData.Create(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-keyword">new</span> <span class="hljs-built_in">long</span>[] { <span class="hljs-number">0</span>, <span class="hljs-number">1</span> }),
        <span class="hljs-keyword">new</span> BinaryVectorFieldData(<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures),
        FieldData.Create(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        FieldData.Create(<span class="hljs-string">&quot;document&quot;</span>, documents)
    ]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch,</span>
<span class="hljs-comment"># and base64-encoded for the REST insert.</span>
SIGNATURE_0=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>
SIGNATURE_1=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/insert&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [
        {
            \&quot;doc_id\&quot;: 0,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_0}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;automatically learning data machine algorithms process\&quot;,
            \&quot;document\&quot;: \&quot;machine learning algorithms process data automatically\&quot;
        },
        {
            \&quot;doc_id\&quot;: 1,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_1}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;learning uses deep neural networks to model patterns\&quot;,
            \&quot;document\&quot;: \&quot;deep learning uses neural networks to model patterns\&quot;
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Perform-similarity-search" class="common-anchor-header">Ähnlichkeitssuche durchführen<button data-href="#Perform-similarity-search" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus unterstützt zwei Modi der Ähnlichkeitssuche unter Verwendung von MinHash-LSH:</p>
<ul>
<li><p><strong>Ungefähre Suche</strong> – verwendet ausschließlich MinHash-Signaturen und LSH für schnelle, aber probabilistische Ergebnisse.</p></li>
<li><p><strong>Verfeinerte Suche</strong> – berechnet die Jaccard-Ähnlichkeit anhand der ursprünglichen Token-Sätze neu, um die Genauigkeit zu verbessern.</p></li>
</ul>
<h4 id="51-Prepare-the-query" class="common-anchor-header">5.1 Abfrage vorbereiten</h4><p>Um eine Ähnlichkeitssuche durchzuführen, generieren Sie eine MinHash-Signatur für das Abfragedokument. Diese Signatur muss mit derselben Dimension und demselben Kodierungsformat übereinstimmen, die beim Einfügen der Daten verwendet wurden.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
query_sig = generate_minhash_signature(query_text)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">String</span> <span class="hljs-variable">queryText</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-type">byte</span>[] querySignature = querySignatureBytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">queryText := <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
querySignature := querySignatureBytes
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">query_text</span> = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">query_signature</span>: <span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt; = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">std::string query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
std::vector&lt;<span class="hljs-type">uint8_t</span>&gt; query_signature = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> queryText = <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">const</span> querySignature = querySignatureBytes; <span class="hljs-comment">// Buffer(2048)</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-built_in">string</span> queryText = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-built_in">byte</span>[] querySignature = querySignatureBytes; <span class="hljs-comment">// 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signature of the query text, generated externally (e.g., via datasketch),</span>
<span class="hljs-comment"># and base64-encoded for the REST search request.</span>
QUERY_SIGNATURE=<span class="hljs-string">&quot;&lt;base64 of the query MinHash signature&gt;&quot;</span>

<span class="hljs-comment"># Load the collection before searching (REST does not auto-load).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/load&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--data <span class="hljs-string">&#x27;{&quot;collectionName&quot;: &quot;minhash_demo&quot;}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="52-Approximate-search-LSH-only" class="common-anchor-header">5.2 Approximative Suche (nur LSH)</h4><p>Diese Methode ist schnell und skalierbar, kann jedoch ähnliche Treffer übersehen oder falsche Treffer liefern:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params={</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {}</span>
<span class="highlighted-comment-line">}</span>

approx_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(approx_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">approxResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(Collections.emptyMap())
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : approxResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithAnnParam(index.NewMinHashLSHAnnParam()).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-keyword">let</span> <span class="hljs-variable">sim</span> = entity.<span class="hljs-title function_ invoke__">get</span>(<span class="hljs-string">&quot;distance&quot;</span>).<span class="hljs-title function_ invoke__">unwrap_or_default</span>();
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">const</span> approx_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {},
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> approx_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    BinaryVectors = [querySignature],
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
    }
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="53-Refined-search-recommended-for-accuracy" class="common-anchor-header">5.3 Verfeinerte Suche (empfohlen für hohe Genauigkeit):</h4><p>Dies ermöglicht einen genauen Jaccard-Vergleich unter Verwendung der in Milvus gespeicherten ursprünglichen Token-Sätze. Sie ist etwas langsamer, wird jedoch für qualitätskritische Aufgaben empfohlen:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params = {</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>: <span class="hljs-literal">True</span>,  <span class="hljs-comment"># Enable real Jaccard computation</span></span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;refine_k&quot;</span>: <span class="hljs-number">5</span>                    <span class="hljs-comment"># Refine top 5 candidates</span></span>
<span class="highlighted-comment-line">    }</span>
<span class="highlighted-comment-line">}</span>

refined_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(refined_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">refinedResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-literal">true</span>);
            put(<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-number">5</span>);
        }})
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : refinedResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithSearchParam(<span class="hljs-string">&quot;params&quot;</span>, <span class="hljs-string">`{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}`</span>).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">let</span> <span class="hljs-keyword">mut </span><span class="hljs-variable">extra_params</span> = std::collections::HashMap::<span class="hljs-title function_ invoke__">new</span>();
extra_params.<span class="hljs-title function_ invoke__">insert</span>(<span class="hljs-string">&quot;params&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(), <span class="hljs-string">r#&quot;{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}&quot;#</span>.<span class="hljs-title function_ invoke__">to_string</span>());

<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">extra_params</span>(extra_params)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithExtraParams</span>({{<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>}, {<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-string">&quot;5&quot;</span>}})
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">const</span> refined_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">mh_search_with_jaccard</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">refine_k</span>: <span class="hljs-number">5</span>,
  },
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> refined_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">var</span> searchParams = <span class="hljs-keyword">new</span> SearchParameters
{
    OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
};
searchParams.ExtraParameters[<span class="hljs-string">&quot;params&quot;</span>] = <span class="hljs-string">&quot;{\&quot;mh_search_with_jaccard\&quot;:true,\&quot;refine_k\&quot;:5}&quot;</span>;

SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    BinaryVectors = [querySignature],
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = searchParams
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The REST API accepts only numeric values in search `params`, so the boolean</span>
<span class="hljs-comment"># `mh_search_with_jaccard` cannot be expressed. Use the approximate LSH search</span>
<span class="hljs-comment"># (refined Jaccard search is available via the SDKs).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/minhash-lsh.md#Build-index-parameters-and-create-collection">der Indexerstellung</a> in „ <code translate="no">params</code> “ konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsempfehlung</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_element_bit_width</code></p></td>
     <td><p>Bitbreite jedes Hash-Werts in der MinHash-Signatur. Muss durch 8 teilbar sein.</p></td>
     <td><p>8, 16, 32, 64</p></td>
     <td><p>Verwenden Sie „ <code translate="no">32</code> “ für ein ausgewogenes Verhältnis zwischen Leistung und Genauigkeit. Verwenden Sie „ <code translate="no">64</code> “ für höhere Präzision bei größeren Datensätzen. Verwenden Sie „ <code translate="no">16</code> “, um Speicherplatz zu sparen, wobei ein akzeptabler Genauigkeitsverlust in Kauf genommen wird.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_band</code></p></td>
     <td><p>Anzahl der Bänder, in die die MinHash-Signatur für LSH unterteilt wird. Steuert den Kompromiss zwischen Recall und Leistung.</p></td>
     <td><p>[1, <em>signaturlänge</em>]</p></td>
     <td><p>Bei 128-dimensionalen Signaturen: Beginnen Sie mit 32 Bändern (4 Werte/Band). Erhöhen Sie den Wert auf 64 für einen höheren Recall, verringern Sie ihn auf 16 für eine bessere Leistung. Die Signaturlänge muss gleichmäßig aufgeteilt werden.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_code_in_mem</code></p></td>
     <td><p>Gibt an, ob LSH-Hash-Codes im anonymen Speicher (<code translate="no">true</code>) gespeichert oder Memory-Mapping (<code translate="no">false</code>) verwendet werden soll.</p></td>
     <td><p>true, false</p></td>
     <td><p>Verwenden Sie „ <code translate="no">false</code> “ für große Datensätze (&gt;1 Mio. Sätze), um den Speicherbedarf zu reduzieren. Verwenden Sie „ <code translate="no">true</code> “ für kleinere Datensätze, bei denen maximale Suchgeschwindigkeit erforderlich ist.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_shared_bloom_filter</code></p></td>
     <td><p>Gibt an, ob alle LSH-Bänder einen einzigen Bloom-Filter (<code translate="no">true</code>) gemeinsam nutzen, anstatt eines Bloom-Filters pro Band (<code translate="no">false</code>). Die gemeinsame Nutzung eines Filters reduziert den von Bloom-Filtern belegten Speicher proportional zur Anzahl der Bänder. Wird beim Laden des Indexes wirksam.</p></td>
     <td><p>true, false</p><p><strong>Standardwert</strong>: <code translate="no">false</code></p></td>
     <td><p>Setzen Sie den Wert auf „ <code translate="no">true</code> “ für große Datensätze mit vielen Bändern, um den von Bloom-Filtern beanspruchten Speicher zu reduzieren. Behalten Sie die Standardeinstellung „ <code translate="no">false</code> “ bei, um den Suchaufwand bei kleineren Datensätzen zu verringern.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_aligned_block_size</code></p></td>
     <td><p>Blockgröße (in Byte), die zum Organisieren der LSH-Banddaten beim Schreiben von Indexdateien verwendet wird. Bestimmt das Datenformat des Index auf der Festplatte.</p></td>
     <td><p>[4096, <em>int_max</em>]</p><p><strong>Standardwert</strong>: <code translate="no">4096</code></p></td>
     <td><p>Behalten Sie den Standardwert „ <code translate="no">4096</code> “ bei, der die Indexdateien an die Speicher-Seitengröße von 4 KB ausrichtet. Größere Werte können das Lesen von Teilseiten reduzieren, führen jedoch zu größeren Indexdateien.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Gibt an, ob ursprüngliche MinHash-Signaturen zur Verfeinerung neben den LSH-Codes gespeichert werden sollen.</p></td>
     <td><p>true, false</p></td>
     <td><p>Verwenden Sie „ <code translate="no">true</code> “, wenn hohe Präzision erforderlich ist und die Speicherkosten akzeptabel sind. Verwenden Sie „ <code translate="no">false</code> “, um den Speicheraufwand bei geringfügiger Genauigkeitsminderung zu minimieren.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_bloom_false_positive_prob</code></p></td>
     <td><p>Falsch-Positiv-Wahrscheinlichkeit für den Bloom-Filter, der bei der LSH-Bucket-Optimierung verwendet wird.</p></td>
     <td><p>[0,0; 1,0]</p><p><strong>Standardwert</strong>: <code translate="no">0.01</code></p></td>
     <td><p>Verwenden Sie „ <code translate="no">0.01</code> “, um eine ausgewogene Balance zwischen Speicherverbrauch und Genauigkeit zu erzielen. Niedrigere Werte (<code translate="no">0.001</code>) reduzieren Fehlalarme, erhöhen jedoch den Speicherbedarf. Höhere Werte (<code translate="no">0.05</code>) sparen Speicherplatz, können jedoch die Genauigkeit verringern.</p></td>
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
    </button></h3><p>Die folgende Tabelle listet die Parameter auf, die bei <a href="/docs/de/minhash-lsh.md#Perform-similarity-search">der Suche im Index</a> unter „ <code translate="no">search_params.params</code> “ konfiguriert werden können.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Beschreibung</p></th>
     <th><p>Wertebereich</p></th>
     <th><p>Optimierungsvorschlag</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_search_with_jaccard</code></p></td>
     <td><p>Gibt an, ob für die Verfeinerung der Suchergebnisse eine exakte Jaccard-Ähnlichkeitsberechnung durchgeführt werden soll.</p></td>
     <td><p>true, false</p></td>
     <td><p>Verwenden Sie „ <code translate="no">true</code> “ für Anwendungen, die eine hohe Präzision erfordern (z. B. Duplikatsbereinigung). Verwenden Sie „ <code translate="no">false</code> “ für eine schnellere annähernde Suche, wenn ein geringer Genauigkeitsverlust akzeptabel ist.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Anzahl der Kandidaten, die vor der Jaccard-Verfeinerung abgerufen werden sollen. Nur wirksam, wenn „ <code translate="no">mh_search_with_jaccard</code> “ auf „ <code translate="no">true</code> “ gesetzt ist.</p></td>
     <td><p>[1, <em>int_max</em>]</p><p><strong>Standardwert</strong>: <code translate="no">1</code></p></td>
     <td><p>Stellen Sie den Wert auf das 2- bis 5-fache des gewünschten <em>„top_k“</em> ein, um ein gutes Gleichgewicht zwischen Recall und Leistung zu erzielen. Höhere Werte verbessern den Recall, erhöhen jedoch den Rechenaufwand.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_batch_search</code></p></td>
     <td><p>Gibt an, ob die Batch-Optimierung für mehrere gleichzeitige Abfragen aktiviert werden soll.</p></td>
     <td><p>true, false</p></td>
     <td><p>Verwenden Sie „ <code translate="no">true</code> “, wenn Sie mit mehreren Abfragen gleichzeitig suchen, um einen besseren Durchsatz zu erzielen. Verwenden Sie „ <code translate="no">false</code> “ für Szenarien mit einer einzelnen Abfrage, um den Speicherbedarf zu reduzieren.</p></td>
   </tr>
</table>
