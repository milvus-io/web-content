---
id: geometry-operators.md
title: Operatori geometriciCompatible with Milvus 2.6.4+
summary: >-
  Milvus supporta una serie di operatori per il filtraggio spaziale sui campi
  GEOMETRY, fondamentali per la gestione e l'analisi dei dati geometrici. Questi
  operatori consentono di recuperare entità in base alle relazioni geometriche
  tra gli oggetti.
beta: Milvus 2.6.4+
---
<h1 id="Geometry-Operators" class="common-anchor-header">Operatori geometrici<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#Geometry-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus supporta una serie di operatori per il filtraggio spaziale sui campi <code translate="no">GEOMETRY</code>, essenziali per la gestione e l'analisi dei dati geometrici. Questi operatori consentono di recuperare entità in base alle relazioni geometriche tra gli oggetti.</p>
<p>Tutti gli operatori geometrici funzionano accettando due argomenti geometrici: il nome del campo " <code translate="no">GEOMETRY</code> " definito nello schema della collezione e un oggetto geometrico di destinazione rappresentato in formato <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Well-Known Text</a> (WKT).</p>
<h2 id="Use-syntax" class="common-anchor-header">Sintassi da utilizzare<button data-href="#Use-syntax" class="anchor-icon" translate="no">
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
    </button></h2><p>Per applicare un filtro a un campo " <code translate="no">GEOMETRY</code> ", utilizzare un operatore geometrico in un'espressione:</p>
<ul>
<li>Generale: <code translate="no">{operator}(geo_field, '{wkt}')</code></li>
<li>Basato sulla distanza: <code translate="no">ST_DWITHIN(geo_field, '{wkt}', distance)</code></li>
</ul>
<p>Dove:</p>
<ul>
<li><code translate="no">operator</code> è uno degli operatori geometrici supportati (ad esempio, <code translate="no">ST_CONTAINS</code>, <code translate="no">ST_INTERSECTS</code>). I nomi degli operatori devono essere scritti interamente in maiuscolo o interamente in minuscolo. Per un elenco degli operatori supportati, consultare <a href="#Supported-geometry-operators">Operatori geometrici supportati</a>.</li>
<li><code translate="no">geo_field</code> è il nome del campo <code translate="no">GEOMETRY</code>.</li>
<li><code translate="no">'{wkt}'</code> è la rappresentazione WKT della geometria da interrogare.</li>
<li><code translate="no">distance</code> è la soglia specifica per <code translate="no">ST_DWITHIN</code>.</li>
</ul>
<p>Per ulteriori informazioni sui campi " <code translate="no">GEOMETRY</code> " in Milvus, consultare <a href="/docs/it/geometry-field.md">Campo geometrico</a>.</p>
<h2 id="Supported-geometry-operators" class="common-anchor-header">Operatori geometrici supportati<button data-href="#Supported-geometry-operators" class="anchor-icon" translate="no">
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
    </button></h2><p>La tabella seguente elenca gli operatori geometrici disponibili in Milvus.</p>
<p><callout emoji="📘">
Note
I nomi degli operatori devono essere scritti <strong>interamente in maiuscolo</strong> o <strong>interamente in minuscolo</strong>. Non mescolare maiuscole e minuscole all’interno dello stesso nome di operatore.
</callout></p>
<table>
<thead>
<tr><th>Operatore</th><th>Descrizione</th><th>Esempio</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ST_EQUALS(A, B)</code> / <code translate="no">st_equals(A, B)</code></td><td>Restituisce TRUE se due geometrie sono spazialmente identiche, ovvero se hanno lo stesso insieme di punti e le stesse dimensioni.</td><td>Due geometrie (A e B) sono esattamente uguali nello spazio?</td></tr>
<tr><td><code translate="no">ST_CONTAINS(A, B)</code>/ <code translate="no">st_contains(A, B)</code></td><td>Restituisce TRUE se la geometria A contiene completamente la geometria B, con i loro interni che hanno almeno un punto in comune.</td><td>Il perimetro di una città (A) contiene un parco specifico (B)?</td></tr>
<tr><td><code translate="no">ST_CROSSES(A, B)</code> / <code translate="no">st_crosses(A, B)</code></td><td>Restituisce TRUE se le geometrie A e B si intersecano parzialmente ma non si contengono completamente l'una nell'altra.</td><td>Due strade (A e B) si incrociano in un incrocio?</td></tr>
<tr><td><code translate="no">ST_INTERSECTS(A, B)</code> / <code translate="no">st_intersects(A, B)</code></td><td>Restituisce TRUE se le geometrie A e B hanno almeno un punto in comune. Questa è la query spaziale più generica e ampiamente utilizzata.</td><td>Un’area di ricerca (A) si interseca con una qualsiasi delle sedi dei negozi (B)?</td></tr>
<tr><td><code translate="no">ST_OVERLAPS(A, B)</code> / <code translate="no">st_overlaps(A, B)</code></td><td>Restituisce TRUE se le geometrie A e B hanno le stesse dimensioni, si sovrappongono parzialmente e nessuna delle due contiene completamente l’altra.</td><td>Due appezzamenti di terreno (A e B) si sovrappongono?</td></tr>
<tr><td><code translate="no">ST_TOUCHES(A, B)</code> / <code translate="no">st_touches(A, B)</code></td><td>Restituisce TRUE se le geometrie A e B condividono un confine comune ma i loro interni non si intersecano.</td><td>Due proprietà confinanti (A e B) condividono un confine?</td></tr>
<tr><td><code translate="no">ST_WITHIN(A, B)</code> / <code translate="no">st_within(A, B)</code></td><td>Restituisce TRUE se la geometria A è completamente contenuta all’interno della geometria B e i loro interni hanno almeno un punto in comune. È l’inverso di <code translate="no">ST_Contains(B, A)</code>.</td><td>Un punto di interesse specifico (A) si trova all’interno di un raggio di ricerca definito (B)?</td></tr>
<tr><td><code translate="no">ST_DWITHIN(A, B, distance)</code> / <code translate="no">st_dwithin(A, B, distance)</code></td><td>Restituisce TRUE se la distanza tra la geometria A e la geometria B è minore o uguale alla distanza specificata. <br/><strong>Nota</strong>: la geometria B attualmente supporta solo punti. L'unità di misura della distanza è il metro.</td><td>Trova tutti i punti entro 5000 metri da un punto specifico (B).</td></tr>
</tbody>
</table>
<h2 id="STEQUALS--stequals" class="common-anchor-header">ST_EQUALS / st_equals<button data-href="#STEQUALS--stequals" class="anchor-icon" translate="no">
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
    </button></h2><p>L’operatore <code translate="no">ST_EQUALS</code> restituisce TRUE se due geometrie sono spazialmente identiche, ovvero se hanno lo stesso insieme di punti e le stesse dimensioni. Ciò è utile per verificare se due oggetti geometrici memorizzati rappresentano esattamente la stessa posizione e la stessa forma.</p>
<p><strong>Esempio</strong></p>
<p>Supponiamo di voler verificare se una geometria memorizzata (ad esempio un punto o un poligono) sia esattamente uguale a una geometria di riferimento. Ad esempio, è possibile confrontare un punto memorizzato con un punto di interesse specifico.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   CSharp</a>
 <a href="#bash">   cURL</a>
</div>
```python
# L'espressione di filtro per verificare se una geometria corrisponde a un punto specifico
filter = "ST_EQUALS(geo_field, 'POINT(10 20)')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
filter := <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
std::string filter = <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to check if a geometry matches a specific point</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to check if a geometry matches a specific point</span>
filter=<span class="hljs-string">&quot;ST_EQUALS(geo_field, &#x27;POINT(10 20)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STCONTAINS--stcontains" class="common-anchor-header">ST_CONTAINS / st_contains<button data-href="#STCONTAINS--stcontains" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore <code translate="no">ST_CONTAINS</code> restituisce TRUE se la prima geometria contiene completamente la seconda. Ciò è utile per individuare punti all'interno di un poligono o poligoni più piccoli all'interno di uno più grande.</p>
<p><strong>Esempio</strong></p>
<p>Immaginate di avere una raccolta di quartieri cittadini e di voler individuare un punto di interesse specifico, ad esempio un ristorante, che si trovi all’interno dei confini di un determinato quartiere.</p>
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
```python
# L'espressione di filtro per individuare le geometrie che si trovano interamente all'interno di un poligono specifico.
filter = "ST_WITHIN(geo_field, 'POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
filter := <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
std::string filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries completely within a specific polygon.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries completely within a specific polygon.</span>
filter=<span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON ((0 0, 10 0, 10 10, 0 10, 0 0))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STCROSSES--stcrosses" class="common-anchor-header">ST_CROSSES / st_crosses<button data-href="#STCROSSES--stcrosses" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore ` <code translate="no">ST_CROSSES</code> ` restituisce ` <code translate="no">TRUE</code> ` se l'intersezione di due geometrie forma una geometria con una dimensione inferiore rispetto a quella delle geometrie originali. Ciò si verifica in genere quando una linea interseca un poligono o un'altra linea.</p>
<p><strong>Esempio</strong></p>
<p>Si desidera individuare tutti i sentieri escursionistici (stringhe di linee) che attraversano una linea di confine specifica (un’altra stringa di linee) o che entrano in un’area protetta (poligono).</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   CSharp</a>
 <a href="#bash">   cURL</a>
</div>
```python
# L'espressione di filtro per individuare le geometrie che attraversano una stringa di linea.
filter = "ST_CROSSES(geo_field, 'LINESTRING(5 0, 5 10)')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
filter := <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
std::string filter = <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries that cross a line string.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries that cross a line string.</span>
filter=<span class="hljs-string">&quot;ST_CROSSES(geo_field, &#x27;LINESTRING(5 0, 5 10)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STINTERSECTS--stintersects" class="common-anchor-header">ST_INTERSECTS / st_intersects<button data-href="#STINTERSECTS--stintersects" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore <code translate="no">ST_INTERSECTS</code> restituisce il valore " <code translate="no">TRUE</code> " se due geometrie hanno in comune un punto qualsiasi dei propri contorni o dei propri interni. Si tratta di un operatore generico utilizzato per rilevare qualsiasi forma di sovrapposizione spaziale.</p>
<p><strong>Esempio</strong></p>
<p>Se si dispone di una raccolta di strade e si desidera individuare tutte le strade che incrociano o toccano una specifica stringa lineare che rappresenta una nuova strada proposta, è possibile utilizzare <code translate="no">ST_INTERSECTS</code>.</p>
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
```python
# L'espressione di filtro per individuare le geometrie che si intersecano con una stringa di linea specifica.
filter = "ST_INTERSECTS(geo_field, 'LINESTRING (1 1, 2 2)')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
filter := <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
std::string filter = <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries that intersect with a specific line string.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries that intersect with a specific line string.</span>
filter=<span class="hljs-string">&quot;ST_INTERSECTS(geo_field, &#x27;LINESTRING (1 1, 2 2)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STOVERLAPS--stoverlaps" class="common-anchor-header">ST_OVERLAPS / st_overlaps<button data-href="#STOVERLAPS--stoverlaps" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore ` <code translate="no">ST_OVERLAPS</code> ` restituisce ` <code translate="no">TRUE</code> ` se due geometrie della stessa dimensione presentano un'intersezione parziale, in cui l'intersezione stessa ha la stessa dimensione delle geometrie originali, ma non è uguale a nessuna delle due.</p>
<p><strong>Esempio</strong></p>
<p>Si dispone di un insieme di aree di vendita sovrapposte e si desidera individuare tutte le aree che si sovrappongono parzialmente a una nuova zona di vendita proposta.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   CSharp</a>
 <a href="#bash">   cURL</a>
</div>
```python
# L'espressione di filtro per individuare le geometrie che si sovrappongono parzialmente a un poligono.
filter = "ST_OVERLAPS(geo_field, 'POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
filter := <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
std::string filter = <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries that partially overlap with a polygon.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries that partially overlap with a polygon.</span>
filter=<span class="hljs-string">&quot;ST_OVERLAPS(geo_field, &#x27;POLYGON((0 0, 0 10, 10 10, 10 0, 0 0))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STTOUCHES--sttouches" class="common-anchor-header">ST_TOUCHES / st_touches<button data-href="#STTOUCHES--sttouches" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore ` <code translate="no">ST_TOUCHES</code> ` restituisce ` <code translate="no">TRUE</code> ` se i contorni di due geometrie si toccano, ma i loro interni non si intersecano. Ciò è utile per rilevare le adiacenze.</p>
<p><strong>Esempio</strong></p>
<p>Se si dispone di una mappa di lotti immobiliari e si desidera individuare tutti i lotti direttamente adiacenti a un parco pubblico senza alcuna sovrapposizione.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   CSharp</a>
 <a href="#bash">   cURL</a>
</div>
```python
# L'espressione di filtro per individuare le geometrie che toccano una stringa di linee solo lungo i propri confini.
filter = "ST_TOUCHES(geo_field, 'LINESTRING(0 0, 1 1)')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
filter := <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
std::string filter = <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries that only touch a line string at their boundaries.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries that only touch a line string at their boundaries.</span>
filter=<span class="hljs-string">&quot;ST_TOUCHES(geo_field, &#x27;LINESTRING(0 0, 1 1)&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="STWITHIN--stwithin" class="common-anchor-header">ST_WITHIN / st_within<button data-href="#STWITHIN--stwithin" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore ` <code translate="no">ST_WITHIN</code> ` restituisce ` <code translate="no">TRUE</code> ` se la prima geometria si trova interamente all'interno o sul contorno della seconda geometria. È l'inverso dell'operatore ` <code translate="no">ST_CONTAINS</code>`.</p>
<p><strong>Esempio</strong></p>
<p>Si desidera individuare tutte le piccole aree residenziali che si trovano interamente all’interno di un’area designata come parco più ampia.</p>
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
```python
# L'espressione di filtro per individuare le geometrie che si trovano interamente all'interno di un poligono più grande.
filter = "ST_WITHIN(geo_field, 'POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))')"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
filter := <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
std::string filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// The filter expression to find geometries that are completely within a larger polygon.</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The filter expression to find geometries that are completely within a larger polygon.</span>
filter=<span class="hljs-string">&quot;ST_WITHIN(geo_field, &#x27;POLYGON((110 38, 115 38, 115 42, 110 42, 110 38))&#x27;)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Per ulteriori informazioni su come utilizzare un campo " <code translate="no">GEOMETRY</code> ", consultare la sezione " <a href="/docs/it/geometry-field.md">Campo geometrico</a>".</p>
<h2 id="STDWITHIN--stdwithin" class="common-anchor-header">ST_DWITHIN / st_dwithin<button data-href="#STDWITHIN--stdwithin" class="anchor-icon" translate="no">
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
    </button></h2><p>L'operatore <code translate="no">ST_DWITHIN</code> restituisce un <code translate="no">TRUE</code> e se la distanza tra la geometria A e la geometria B è minore o uguale a un valore specificato (in metri). Attualmente, la geometria B deve essere un punto.</p>
<p><strong>Esempio</strong></p>
<p>Supponiamo di avere un insieme di sedi di negozi e di voler individuare tutti i negozi situati entro 5.000 metri dalla posizione di un cliente specifico.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   CSharp</a>
 <a href="#bash">   cURL</a>
</div>
```python
# Trova tutti i negozi entro 5.000 metri dal punto (120 30)
filter = "ST_DWITHIN(geo_field, 'POINT(120 30)', 5000)"
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
<span class="hljs-type">String</span> <span class="hljs-variable">filter</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
filter := <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">filter</span> = <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
std::string filter = <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
<span class="hljs-keyword">const</span> filter = <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Find all stores within 5000 meters of the point (120 30)</span>
<span class="hljs-built_in">string</span> filter = <span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Find all stores within 5000 meters of the point (120 30)</span>
filter=<span class="hljs-string">&quot;ST_DWITHIN(geo_field, &#x27;POINT(120 30)&#x27;, 5000)&quot;</span>
<button class="copy-code-btn"></button></code></pre>
