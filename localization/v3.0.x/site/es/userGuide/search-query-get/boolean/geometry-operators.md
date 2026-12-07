---
id: geometry-operators.md
title: Operadores geométricosCompatible with Milvus 2.6.4+
summary: >-
  Milvus admite un conjunto de operadores para el filtrado espacial en campos
  GEOMETRY, que resultan esenciales para gestionar y analizar datos geométricos.
  Estos operadores permiten recuperar entidades en función de las relaciones
  geométricas entre los objetos.
beta: Milvus 2.6.4+
---
<h1 id="Geometry-Operators" class="common-anchor-header">Operadores geométricos<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#Geometry-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus admite un conjunto de operadores para el filtrado espacial en campos de tipo « <code translate="no">GEOMETRY</code> », que son esenciales para gestionar y analizar datos geométricos. Estos operadores permiten recuperar entidades en función de las relaciones geométricas entre los objetos.</p>
<p>Todos los operadores geométricos funcionan tomando dos argumentos geométricos: el nombre del campo « <code translate="no">GEOMETRY</code> » definido en el esquema de la colección y un objeto geométrico de destino representado en formato WKT ( <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Well-Known Text</a> ).</p>
<h2 id="Use-syntax" class="common-anchor-header">Sintaxis de uso<button data-href="#Use-syntax" class="anchor-icon" translate="no">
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
    </button></h2><p>Para filtrar por un campo « <code translate="no">GEOMETRY</code> », utilice un operador geométrico en una expresión:</p>
<ul>
<li>General: <code translate="no">{operator}(geo_field, '{wkt}')</code></li>
<li>Basado en la distancia: <code translate="no">ST_DWITHIN(geo_field, '{wkt}', distance)</code></li>
</ul>
<p>Donde:</p>
<ul>
<li><code translate="no">operator</code> es uno de los operadores geométricos admitidos (por ejemplo, <code translate="no">ST_CONTAINS</code>, <code translate="no">ST_INTERSECTS</code>). Los nombres de los operadores deben estar escritos íntegramente en mayúsculas o en minúsculas. Para consultar la lista de operadores admitidos, véase <a href="#Supported-geometry-operators">«Operadores geométricos admitidos</a>».</li>
<li><code translate="no">geo_field</code> es el nombre de su campo « <code translate="no">GEOMETRY</code> ».</li>
<li><code translate="no">'{wkt}'</code> es la representación WKT de la geometría que se va a consultar.</li>
<li><code translate="no">distance</code> es el umbral específico para <code translate="no">ST_DWITHIN</code>.</li>
</ul>
<p>Para obtener más información sobre los campos « <code translate="no">GEOMETRY</code> » en Milvus, consulta <a href="/docs/es/geometry-field.md">«Campo de geometría</a>».</p>
<h2 id="Supported-geometry-operators" class="common-anchor-header">Operadores geométricos compatibles<button data-href="#Supported-geometry-operators" class="anchor-icon" translate="no">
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
    </button></h2><p>En la siguiente tabla se enumeran los operadores geométricos disponibles en Milvus.</p>
<p><callout emoji="📘">
Notas
Los nombres de los operadores deben estar <strong>escritos</strong> <strong>íntegramente en mayúsculas</strong> o <strong>en minúsculas</strong>. No se deben mezclar mayúsculas y minúsculas dentro del mismo nombre de operador.
</callout></p>
<table>
<thead>
<tr><th>Operador</th><th>Descripción</th><th>Ejemplo</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ST_EQUALS(A, B)</code> / <code translate="no">st_equals(A, B)</code></td><td>Devuelve TRUE si dos geometrías son espacialmente idénticas, es decir, si tienen el mismo conjunto de puntos y las mismas dimensiones.</td><td>¿Son dos geometrías (A y B) exactamente iguales en el espacio?</td></tr>
<tr><td><code translate="no">ST_CONTAINS(A, B)</code>/ <code translate="no">st_contains(A, B)</code></td><td>Devuelve TRUE si la geometría A contiene completamente a la geometría B, de modo que sus interiores tienen al menos un punto en común.</td><td>¿Contiene el límite de una ciudad (A) un parque específico (B)?</td></tr>
<tr><td><code translate="no">ST_CROSSES(A, B)</code> / <code translate="no">st_crosses(A, B)</code></td><td>Devuelve TRUE si las geometrías A y B se cruzan parcialmente, pero no se contienen por completo entre sí.</td><td>¿Se cruzan dos carreteras (A y B) en un cruce?</td></tr>
<tr><td><code translate="no">ST_INTERSECTS(A, B)</code> / <code translate="no">st_intersects(A, B)</code></td><td>Devuelve TRUE si las geometrías A y B tienen al menos un punto en común. Esta es la consulta espacial más general y ampliamente utilizada.</td><td>¿Se cruza un área de búsqueda (A) con alguna de las ubicaciones de las tiendas (B)?</td></tr>
<tr><td><code translate="no">ST_OVERLAPS(A, B)</code> / <code translate="no">st_overlaps(A, B)</code></td><td>Devuelve TRUE si las geometrías A y B tienen la misma dimensión, se solapan parcialmente y ninguna contiene por completo a la otra.</td><td>¿Se solapan dos parcelas (A y B)?</td></tr>
<tr><td><code translate="no">ST_TOUCHES(A, B)</code> / <code translate="no">st_touches(A, B)</code></td><td>Devuelve TRUE si las geometrías A y B comparten un límite común, pero sus interiores no se cruzan.</td><td>¿Comparten límite dos parcelas colindantes (A y B)?</td></tr>
<tr><td><code translate="no">ST_WITHIN(A, B)</code> / <code translate="no">st_within(A, B)</code></td><td>Devuelve TRUE si la geometría A está completamente contenida dentro de la geometría B, y sus interiores tienen al menos un punto en común. Es lo contrario de « <code translate="no">ST_Contains(B, A)</code> ».</td><td>¿Se encuentra un punto de interés específico (A) dentro de un radio de búsqueda definido (B)?</td></tr>
<tr><td><code translate="no">ST_DWITHIN(A, B, distance)</code> / <code translate="no">st_dwithin(A, B, distance)</code></td><td>Devuelve TRUE si la distancia entre la geometría A y la geometría B es menor o igual que la distancia especificada. <br/><strong> Nota</strong>: Actualmente, la geometría B solo admite puntos. La unidad de distancia es el metro.</td><td>Busca todos los puntos situados a menos de 5000 metros de un punto específico (B).</td></tr>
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
    </button></h2><p>El operador <code translate="no">ST_EQUALS</code> devuelve TRUE si dos geometrías son espacialmente idénticas, lo que significa que tienen el mismo conjunto de puntos y las mismas dimensiones. Esto resulta útil para verificar si dos objetos de geometría almacenados representan exactamente la misma ubicación y forma.</p>
<p><strong>Ejemplo</strong></p>
<p>Supongamos que quieres comprobar si una geometría almacenada (como un punto o un polígono) es exactamente igual que una geometría de referencia. Por ejemplo, puedes comparar un punto almacenado con un punto de interés específico.</p>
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
# La expresión de filtro para comprobar si una geometría coincide con un punto específico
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
    </button></h2><p>El operador « <code translate="no">ST_CONTAINS</code> » devuelve TRUE si la primera geometría contiene completamente a la segunda. Esto resulta útil para encontrar puntos dentro de un polígono, o polígonos más pequeños dentro de uno más grande.</p>
<p><strong>Ejemplo</strong></p>
<p>Imagina que tienes una colección de barrios de la ciudad y quieres encontrar un punto de interés específico, como un restaurante, que se encuentre dentro de los límites de un barrio determinado.</p>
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
# La expresión de filtro para encontrar geometrías que se encuentren completamente dentro de un polígono específico.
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
    </button></h2><p>El operador « <code translate="no">ST_CROSSES</code> » devuelve « <code translate="no">TRUE</code> » si la intersección de dos geometrías forma una geometría con una dimensión inferior a la de las geometrías originales. Esto suele darse cuando una línea cruza un polígono u otra línea.</p>
<p><strong>Ejemplo</strong></p>
<p>Deseas encontrar todas las rutas de senderismo (cadenas de líneas) que cruzan una línea límite específica (otra cadena de líneas) o que entran en un área protegida (polígono).</p>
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
# La expresión de filtro para encontrar geometrías que crucen una cadena de líneas.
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
    </button></h2><p>El operador « <code translate="no">ST_INTERSECTS</code> » devuelve « <code translate="no">TRUE</code> » si dos geometrías tienen algún punto en común en sus límites o en su interior. Se trata de un operador de uso general para detectar cualquier tipo de solapamiento espacial.</p>
<p><strong>Ejemplo</strong></p>
<p>Si dispone de un conjunto de carreteras y desea encontrar todas aquellas que cruzan o tocan una cadena de líneas específica que representa una nueva carretera propuesta, puede utilizar <code translate="no">ST_INTERSECTS</code>.</p>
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
# La expresión de filtro para encontrar geometrías que se crucen con una cadena de líneas específica.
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
    </button></h2><p>El operador « <code translate="no">ST_OVERLAPS</code> » devuelve « <code translate="no">TRUE</code> » si dos geometrías de la misma dimensión tienen una intersección parcial, en la que la propia intersección tiene la misma dimensión que las geometrías originales, pero no es igual a ninguna de ellas.</p>
<p><strong>Ejemplo</strong></p>
<p>Tienes un conjunto de regiones de ventas que se solapan y quieres encontrar todas las regiones que se solapan parcialmente con una nueva zona de ventas propuesta.</p>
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
# La expresión de filtro para encontrar geometrías que se solapen parcialmente con un polígono.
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
    </button></h2><p>El operador « <code translate="no">ST_TOUCHES</code> » devuelve « <code translate="no">TRUE</code> » si los límites de dos geometrías se tocan, pero sus interiores no se cruzan. Esto resulta útil para detectar adyacencias.</p>
<p><strong>Ejemplo</strong></p>
<p>Si tienes un mapa de parcelas inmobiliarias y quieres encontrar todas las parcelas que sean directamente adyacentes a un parque público sin que se solapen.</p>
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
# La expresión de filtro para encontrar geometrías que solo toquen una cadena de líneas en sus límites.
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
    </button></h2><p>El operador « <code translate="no">ST_WITHIN</code> » devuelve « <code translate="no">TRUE</code> » si la primera geometría se encuentra completamente dentro del interior o en el contorno de la segunda geometría. Es el inverso de « <code translate="no">ST_CONTAINS</code> ».</p>
<p><strong>Ejemplo</strong></p>
<p>Desea encontrar todas las pequeñas zonas residenciales que se encuentren íntegramente dentro de una zona de parque designada más grande.</p>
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
# La expresión de filtro para encontrar geometrías que se encuentren completamente dentro de un polígono más grande.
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
<p>Para obtener más información sobre cómo utilizar un campo « <code translate="no">GEOMETRY</code> », consulta <a href="/docs/es/geometry-field.md">«Campo de geometría</a>».</p>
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
    </button></h2><p>El operador « <code translate="no">ST_DWITHIN</code> » devuelve « <code translate="no">TRUE</code> » si la distancia entre la geometría A y la geometría B es menor o igual que un valor especificado (en metros). Actualmente, la geometría B debe ser un punto.</p>
<p><strong>Ejemplo</strong></p>
<p>Supongamos que dispone de una colección de ubicaciones de tiendas y desea encontrar todas las tiendas situadas a menos de 5.000 metros de la ubicación de un cliente específico.</p>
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
# Buscar todas las tiendas situadas a menos de 5.000 metros del punto (120 30)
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
