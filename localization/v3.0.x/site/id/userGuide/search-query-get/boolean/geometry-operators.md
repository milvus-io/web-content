---
id: geometry-operators.md
title: Operator GeometriCompatible with Milvus 2.6.4+
summary: >-
  Milvus mendukung serangkaian operator untuk penyaringan spasial pada bidang
  GEOMETRY, yang sangat penting dalam mengelola dan menganalisis data geometris.
  Operator-operator ini memungkinkan Anda untuk mengambil entitas berdasarkan
  hubungan geometris antar objek.
beta: Milvus 2.6.4+
---
<h1 id="Geometry-Operators" class="common-anchor-header">Operator Geometri<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#Geometry-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Milvus mendukung serangkaian operator untuk penyaringan spasial pada bidang <code translate="no">GEOMETRY</code>, yang sangat penting untuk mengelola dan menganalisis data geometris. Operator-operator ini memungkinkan Anda untuk mengambil entitas berdasarkan hubungan geometris antar objek.</p>
<p>Semua operator geometri bekerja dengan menerima dua argumen geometris: nama bidang " <code translate="no">GEOMETRY</code> " yang didefinisikan dalam skema koleksi Anda, serta objek geometri target yang direpresentasikan dalam format <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Well-Known Text</a> (WKT).</p>
<h2 id="Use-syntax" class="common-anchor-header">Gunakan sintaks<button data-href="#Use-syntax" class="anchor-icon" translate="no">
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
    </button></h2><p>Untuk menyaring berdasarkan bidang ` <code translate="no">GEOMETRY</code> `, gunakan operator geometri dalam sebuah ekspresi:</p>
<ul>
<li>Umum: <code translate="no">{operator}(geo_field, '{wkt}')</code></li>
<li>Berdasarkan jarak: <code translate="no">ST_DWITHIN(geo_field, '{wkt}', distance)</code></li>
</ul>
<p>Di mana:</p>
<ul>
<li><code translate="no">operator</code> adalah salah satu operator geometri yang didukung (misalnya, <code translate="no">ST_CONTAINS</code>, <code translate="no">ST_INTERSECTS</code>). Nama operator harus seluruhnya huruf besar atau seluruhnya huruf kecil. Untuk daftar operator yang didukung, lihat <a href="#Supported-geometry-operators">Operator geometri yang didukung</a>.</li>
<li><code translate="no">geo_field</code> adalah nama bidang <code translate="no">GEOMETRY</code> Anda.</li>
<li><code translate="no">'{wkt}'</code> adalah representasi WKT dari geometri yang akan diquery.</li>
<li><code translate="no">distance</code> adalah ambang batas khusus untuk <code translate="no">ST_DWITHIN</code>.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang bidang ` <code translate="no">GEOMETRY</code> ` di Milvus, lihat <a href="/docs/id/geometry-field.md">Bidang Geometri</a>.</p>
<h2 id="Supported-geometry-operators" class="common-anchor-header">Operator geometri yang didukung<button data-href="#Supported-geometry-operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Tabel berikut mencantumkan operator geometri yang tersedia di Milvus.</p>
<p><callout emoji="📘">
Catatan
Nama operator harus <strong>seluruhnya huruf besar</strong> atau <strong>seluruhnya huruf kecil</strong>. Jangan mencampurkan huruf besar dan kecil dalam satu nama operator.
</callout></p>
<table>
<thead>
<tr><th>Operator</th><th>Deskripsi</th><th>Contoh</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ST_EQUALS(A, B)</code> / <code translate="no">st_equals(A, B)</code></td><td>Mengembalikan TRUE jika dua geometri secara spasial identik, artinya keduanya memiliki himpunan titik dan dimensi yang sama.</td><td>Apakah dua geometri (A dan B) persis sama secara spasial?</td></tr>
<tr><td><code translate="no">ST_CONTAINS(A, B)</code>/ <code translate="no">st_contains(A, B)</code></td><td>Mengembalikan TRUE jika geometri A sepenuhnya mengandung geometri B, dengan bagian dalam keduanya memiliki setidaknya satu titik yang sama.</td><td>Apakah batas kota (A) mencakup taman tertentu (B)?</td></tr>
<tr><td><code translate="no">ST_CROSSES(A, B)</code> / <code translate="no">st_crosses(A, B)</code></td><td>Mengembalikan TRUE jika geometri A dan B saling berpotongan sebagian tetapi tidak sepenuhnya saling mencakup.</td><td>Apakah dua jalan (A dan B) bersilangan di sebuah persimpangan?</td></tr>
<tr><td><code translate="no">ST_INTERSECTS(A, B)</code> / <code translate="no">st_intersects(A, B)</code></td><td>Mengembalikan TRUE jika geometri A dan B memiliki setidaknya satu titik yang sama. Ini adalah kueri spasial yang paling umum dan banyak digunakan.</td><td>Apakah area pencarian (A) berpotongan dengan salah satu lokasi toko (B)?</td></tr>
<tr><td><code translate="no">ST_OVERLAPS(A, B)</code> / <code translate="no">st_overlaps(A, B)</code></td><td>Mengembalikan TRUE jika geometri A dan B memiliki dimensi yang sama, saling tumpang tindih sebagian, dan tidak ada yang sepenuhnya mencakup yang lain.</td><td>Apakah dua bidang tanah (A dan B) saling tumpang tindih?</td></tr>
<tr><td><code translate="no">ST_TOUCHES(A, B)</code> / <code translate="no">st_touches(A, B)</code></td><td>Mengembalikan TRUE jika geometri A dan B memiliki batas yang sama tetapi bagian dalamnya tidak saling berpotongan.</td><td>Apakah dua properti yang berdekatan (A dan B) memiliki batas yang sama?</td></tr>
<tr><td><code translate="no">ST_WITHIN(A, B)</code> / <code translate="no">st_within(A, B)</code></td><td>Mengembalikan TRUE jika geometri A sepenuhnya terkandung di dalam geometri B, dengan bagian dalam keduanya memiliki setidaknya satu titik yang sama. Ini adalah kebalikan dari <code translate="no">ST_Contains(B, A)</code>.</td><td>Apakah titik tertentu yang menjadi fokus (A) berada di dalam radius pencarian yang ditentukan (B)?</td></tr>
<tr><td><code translate="no">ST_DWITHIN(A, B, distance)</code> / <code translate="no">st_dwithin(A, B, distance)</code></td><td>Mengembalikan TRUE jika jarak antara geometri A dan geometri B kurang dari atau sama dengan jarak yang ditentukan. <br/><strong> Catatan</strong>: Geometri B saat ini hanya mendukung titik. Satuan jaraknya adalah meter.</td><td>Temukan semua titik yang berada dalam jangkauan 5.000 meter dari titik tertentu (B).</td></tr>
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
    </button></h2><p>Operator <code translate="no">ST_EQUALS</code> mengembalikan TRUE jika dua geometri secara spasial identik, artinya keduanya memiliki kumpulan titik dan dimensi yang sama. Hal ini berguna untuk memverifikasi apakah dua objek geometri yang disimpan mewakili lokasi dan bentuk yang persis sama.</p>
<p><strong>Contoh</strong></p>
<p>Misalkan Anda ingin memeriksa apakah suatu geometri yang tersimpan (seperti titik atau poligon) persis sama dengan geometri target. Misalnya, Anda dapat membandingkan titik yang tersimpan dengan titik tertentu yang menjadi fokus.</p>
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
# Ekspresi filter untuk memeriksa apakah suatu geometri cocok dengan titik tertentu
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
    </button></h2><p>Operator ` <code translate="no">ST_CONTAINS</code> ` mengembalikan nilai TRUE jika geometri pertama sepenuhnya mencakup geometri kedua. Hal ini berguna untuk menemukan titik-titik di dalam sebuah poligon, atau poligon-poligon yang lebih kecil di dalam poligon yang lebih besar.</p>
<p><strong>Contoh</strong></p>
<p>Bayangkan Anda memiliki kumpulan distrik kota dan ingin menemukan titik tertentu yang menarik, seperti restoran, yang terletak di dalam batas-batas distrik tertentu.</p>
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
# Ekspresi filter untuk menemukan geometri yang sepenuhnya berada di dalam poligon tertentu.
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
    </button></h2><p>Operator ` <code translate="no">ST_CROSSES</code> ` mengembalik <code translate="no">TRUE</code> ` jika irisan dua geometri membentuk geometri dengan dimensi yang lebih rendah daripada geometri aslinya. Hal ini umumnya berlaku saat sebuah garis memotong poligon atau garis lainnya.</p>
<p><strong>Contoh</strong></p>
<p>Anda ingin menemukan semua jalur pendakian (garis berurutan) yang memotong garis batas tertentu (garis berurutan lain) atau memasuki kawasan lindung (poligon).</p>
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
# Ekspresi filter untuk menemukan geometri yang melintasi string garis.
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
    </button></h2><p>Operator ` <code translate="no">ST_INTERSECTS</code> ` mengembalik <code translate="no">TRUE</code> ` jika dua geometri memiliki titik mana pun pada batas atau bagian dalamnya yang sama. Ini adalah operator serbaguna untuk mendeteksi segala bentuk tumpang tindih spasial.</p>
<p><strong>Contoh</strong></p>
<p>Jika Anda memiliki kumpulan jalan dan ingin menemukan semua jalan yang melintasi atau bersinggungan dengan sebuah garis lurus tertentu yang mewakili usulan jalan baru, Anda dapat menggunakan <code translate="no">ST_INTERSECTS</code>.</p>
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
# Ekspresi filter untuk menemukan geometri yang berpotongan dengan string garis tertentu.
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
    </button></h2><p>Operator ` <code translate="no">ST_OVERLAPS</code> ` mengembalik <code translate="no">TRUE</code> jika dua geometri dengan dimensi yang sama memiliki perpotongan sebagian, di mana perpotongan tersebut memiliki dimensi yang sama dengan geometri aslinya, tetapi tidak sama dengan salah satu dari keduanya.</p>
<p><strong>Contoh</strong></p>
<p>Anda memiliki sekumpulan wilayah penjualan yang tumpang tindih dan ingin menemukan semua wilayah yang tumpang tindih sebagian dengan zona penjualan baru yang diusulkan.</p>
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
# Ekspresi filter untuk menemukan geometri yang sebagian tumpang tindih dengan sebuah poligon.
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
    </button></h2><p>Operator ` <code translate="no">ST_TOUCHES</code> ` mengembalik <code translate="no">TRUE</code> jika batas dua geometri bersentuhan, tetapi bagian dalamnya tidak saling berpotongan. Hal ini berguna untuk mendeteksi kedekatan.</p>
<p><strong>Contoh</strong></p>
<p>Jika Anda memiliki peta bidang tanah properti dan ingin menemukan semua bidang tanah yang berbatasan langsung dengan taman umum tanpa adanya tumpang tindih.</p>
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
# Ekspresi filter untuk menemukan geometri yang hanya bersinggungan dengan string garis di batas-batasnya.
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
    </button></h2><p>Operator ` <code translate="no">ST_WITHIN</code> ` mengembalik <code translate="no">TRUE</code> jika geometri pertama sepenuhnya berada di dalam bagian dalam atau di batas geometri kedua. Operator ini merupakan kebalikan dari ` <code translate="no">ST_CONTAINS</code>`.</p>
<p><strong>Contoh</strong></p>
<p>Anda ingin mencari semua kawasan pemukiman kecil yang seluruhnya terletak di dalam kawasan taman yang lebih luas yang telah ditetapkan.</p>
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
# Ekspresi filter untuk menemukan geometri yang sepenuhnya berada di dalam poligon yang lebih besar.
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
<p>Untuk informasi lebih lanjut mengenai cara menggunakan bidang " <code translate="no">GEOMETRY</code> ", lihat <a href="/docs/id/geometry-field.md">Bidang Geometri</a>.</p>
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
    </button></h2><p>Operator ` <code translate="no">ST_DWITHIN</code> ` mengembalik <code translate="no">TRUE</code> ` jika jarak antara geometri A dan geometri B kurang dari atau sama dengan nilai yang ditentukan (dalam meter). Saat ini, geometri B harus berupa titik.</p>
<p><strong>Contoh</strong></p>
<p>Misalkan Anda memiliki kumpulan lokasi toko dan ingin mencari semua toko yang berada dalam jarak 5.000 meter dari lokasi pelanggan tertentu.</p>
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
# Temukan semua toko yang berada dalam jarak 5.000 meter dari titik (120 30)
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
