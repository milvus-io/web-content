---
id: struct-array-operators.md
title: Operator StructArray
summary: >-
  Operator StructArray menyaring entitas dengan mengevaluasi predikat pada
  subbidang skalar di dalam bidang StructArray. Gunakan halaman ini sebagai
  referensi sintaks untuk `element_filter`, keluarga operator `MATCH_*`, dan
  predikat tingkat baris pada jalur StructArray.
---
<h1 id="StructArray-Operators" class="common-anchor-header">Operator StructArray<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Operator StructArray menyaring entitas dengan mengevaluasi predikat pada subbidang skalar di dalam bidang StructArray. Gunakan halaman ini sebagai referensi sintaks untuk <code translate="no">element_filter</code>, keluarga operator <code translate="no">MATCH_*</code>, dan predikat tingkat baris pada jalur StructArray.</p>
<p>Penyaringan StructArray memiliki dua keluarga operator dan sekumpulan predikat jalur tingkat baris:</p>
<table>
<thead>
<tr><th>Bentuk penyaringan</th><th>Tujuan utama</th><th>Perilaku hasil</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>Mencocokkan elemen Struct yang memenuhi predikat skalar.</td><td>Dalam pencarian tingkat elemen, hasil yang cocok dapat mencakup offset elemen. Dalam kueri tingkat baris atau pencarian yang difilter, bentuk hasil bergantung pada API dan bidang keluaran.</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>Memilih entitas berdasarkan jumlah elemen Struct yang memenuhi predikat skalar.</td><td>Penyaringan tingkat baris. Operator-operator ini tidak mengembalikan offset elemen secara langsung.</td></tr>
<tr><td>Predikat jalur tingkat baris</td><td>Uji posisi satu elemen, hitung jumlah elemen Struct, atau uji nilai subbidang di seluruh elemen tanpa predikat " <code translate="no">$[...]</code> ".</td><td>Penyaringan tingkat baris. Predikat-predikat ini tidak mengembalikan offset elemen.</td></tr>
</tbody>
</table>
<p>Gunakan subbidang skalar, dan subbidang array di Milvus 3.0.6 dan yang lebih baru, dalam operator StructArray. Subbidang vektor digunakan oleh jalur pencarian vektor dan bukan merupakan input predikat skalar.</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">Kapan menggunakan operator mana<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>Pilih operator sesuai dengan tujuan penyaringan Anda:</p>
<table>
<thead>
<tr><th>Tujuan</th><th>Gunakan</th></tr>
</thead>
<tbody>
<tr><td>Batasi pencarian vektor tingkat elemen ke elemen yang memenuhi kondisi skalar.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Mencocokkan beberapa kondisi skalar dalam elemen Struct yang sama.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Hanya mengembalikan entitas di mana setidaknya satu elemen Struct memenuhi suatu predikat.</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>Hanya mengembalikan entitas di mana semua elemen Struct memenuhi suatu predikat.</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>Hanya mengembalikan entitas di mana setidaknya, paling banyak, atau tepat <code translate="no">N</code> elemen Struct memenuhi suatu predikat.</td><td><code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code>, atau <code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>Periksa elemen Struct pada posisi tertentu, seperti potongan pertama.</td><td>Jalur posisi seperti <code translate="no">chunks[0][section]</code></td></tr>
<tr><td>Saring berdasarkan jumlah elemen Struct dalam suatu entitas.</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>Periksa apakah ada elemen Struct yang memiliki nilai subfield, tanpa menggabungkan kondisi pada elemen yang sama.</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, atau <code translate="no">array_contains_all</code> pada jalur subbidang seperti <code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">Contoh data<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Contoh entitas parsial berikut hanya menampilkan bidang <code translate="no">chunks</code> dari <strong>Entitas A</strong> dan <strong>Entitas B</strong>. Ini bukanlah muatan penyisipan yang lengkap.</p>
<p><strong>Entitas A</strong>:</p>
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
<p><strong>Entitas B</strong>:</p>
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
<h2 id="Element-Filter" class="common-anchor-header">Filter Elemen<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>Gunakan ` <code translate="no">element_filter(structArrayField, predicate)</code> ` untuk mencocokkan elemen Struct dalam bidang StructArray.</p>
<p>Di dalam predikat, gunakan ` <code translate="no">$[subfield]</code> ` untuk merujuk ke subbidang skalar dari elemen Struct saat ini.</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Baik Entitas A maupun Entitas B cocok: ketujuh elemen yang ditampilkan memiliki ` <code translate="no">section</code> ` yang ditetapkan ke ` <code translate="no">&quot;index&quot;</code>`.</p>
<p>Ketika beberapa kondisi digunakan di dalam predikat, semua referensi ` <code translate="no">$[subfield]</code> ` berlaku untuk elemen Struct yang sama:</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>Hanya Entitas B yang cocok: ketiga elemennya memenuhi kedua kondisi tersebut.</p>
<p>Saat Anda menggabungkan predikat tingkat entitas dengan ` <code translate="no">element_filter</code>`, letakkan ` <code translate="no">element_filter</code> ` di akhir ekspresi:</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>Contoh ` <code translate="no">category</code> ` ini menggambarkan urutan ekspresi secara terpisah dari data contoh, yang tidak mendefinisikan ` <code translate="no">category</code>`.</p>
<p><code translate="no">element_filter</code> hanya dapat muncul sekali dalam ekspresi filter. Jangan menyematkan ` <code translate="no">element_filter</code> ` atau ` <code translate="no">MATCH_*</code> ` di dalam ` <code translate="no">element_filter</code>` lainnya.</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">Operator Keluarga Pencocokan<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Gunakan operator <code translate="no">MATCH_*</code> ketika suatu entitas harus dipilih berdasarkan berapa banyak elemen Struct yang memenuhi suatu predikat. Operator-operator tersebut memiliki arti sebagai berikut:</p>
<table>
<thead>
<tr><th>Operator</th><th>Arti</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>Setidaknya satu elemen Struct memenuhi predikat.</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>Semua elemen Struct memenuhi predikat.</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>Setidaknya <code translate="no">N</code> elemen Struct memenuhi predikat.</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>Paling banyak <code translate="no">N</code> elemen Struct memenuhi predikat tersebut.</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td>Tepat <code translate="no">N</code> elemen Struct memenuhi predikat tersebut.</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> dan <code translate="no">element_filter</code> sama-sama dapat menyatakan bahwa setidaknya satu elemen Struct memenuhi predikat. Gunakan <code translate="no">MATCH_ANY</code> jika Anda hanya memerlukan penyaringan tingkat baris. Gunakan <code translate="no">element_filter</code> jika Anda memerlukan batasan tingkat elemen, seperti menyaring elemen Struct mana yang berpartisipasi dalam pencarian vektor tingkat elemen.</p>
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
    </button></h3><p><code translate="no">MATCH_ANY</code> akan menghasilkan nilai ` <code translate="no">true</code> ` jika setidaknya satu elemen dalam `StructArray` memenuhi predikat tersebut.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Baik Entitas A maupun Entitas B cocok karena masing-masing memiliki setidaknya satu elemen dengan ` <code translate="no">section</code> ` yang ditetapkan ke ` <code translate="no">&quot;index&quot;</code>`.</p>
<p>Untuk StructArray yang kosong, <code translate="no">MATCH_ANY</code> mengembalikan <code translate="no">false</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_ALL</code> akan menghasilkan nilai ` <code translate="no">true</code> ` jika setiap elemen dalam `StructArray` memenuhi predikat tersebut.</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>Baik Entitas A maupun Entitas B cocok karena setiap elemen yang ditampilkan memiliki <code translate="no">has_code</code> yang ditetapkan ke <code translate="no">true</code>.</p>
<p>Untuk StructArray yang kosong, <code translate="no">MATCH_ALL</code> mengembalikan <code translate="no">true</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> dievaluasi menjadi ` <code translate="no">true</code> ` jika jumlah elemen yang memenuhi predikat lebih besar dari atau sama dengan ` <code translate="no">threshold</code>`.</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>Hanya Entitas B yang cocok: Entitas A tidak memiliki elemen yang memenuhi syarat, sedangkan Entitas B memiliki tiga elemen.</p>
<p>Untuk <code translate="no">MATCH_LEAST</code>, <code translate="no">threshold</code> harus berupa bilangan bulat positif.</p>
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
    </button></h3><p><code translate="no">MATCH_MOST</code> akan menghasilkan nilai <code translate="no">true</code> jika jumlah elemen yang memenuhi predikat kurang dari atau sama dengan <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Tidak ada entitas yang cocok: Entitas A memiliki empat elemen yang memenuhi syarat, sedangkan Entitas B memiliki tiga.</p>
<p>Untuk <code translate="no">MATCH_MOST</code>, <code translate="no">threshold</code> dapat bernilai nol atau bilangan bulat positif.</p>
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> akan menghasilkan nilai <code translate="no">true</code> jika jumlah elemen yang memenuhi predikat tersebut sama persis dengan <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Tidak ada entitas yang cocok karena tidak ada yang memiliki elemen dengan <code translate="no">section</code> yang ditetapkan ke <code translate="no">&quot;filter&quot;</code>.</p>
<p>Untuk ` <code translate="no">MATCH_EXACT</code>`, ` <code translate="no">threshold</code> ` dapat bernilai nol atau bilangan bulat positif.</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">Predikat tingkat baris pada jalur StructArray<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>Selain ` <code translate="no">element_filter</code> ` dan ` <code translate="no">MATCH_*</code>`, ekspresi filter biasa dapat merujuk langsung ke bidang StructArray atau salah satu subbidang skalarnya. Predikat ini dievaluasi pada tingkat entitas dan tidak mengembalikan offset elemen.</p>
<h3 id="Subfield-access" class="common-anchor-header">Akses subbidang<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">Mengakses elemen Struct berdasarkan posisi</h4><p>Gunakan <code translate="no">structArrayField[index][subfield]</code> untuk merujuk ke satu subbidang skalar dari elemen Struct pada posisi berbasis nol. Tulis posisi terlebih dahulu, kemudian nama subbidang. Jalur terbalik <code translate="no">chunks[quality_score][0] &gt; 0.8</code> tidak valid.</p>
<p>Misalnya, uji skor kualitas elemen pertama:</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>Hanya Entitas B yang cocok dengan ekspresi ini.</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>Untuk Entitas A dan Entitas B, predikat bagian pertama cocok dengan kedua entitas, predikat skor kedua hanya cocok dengan Entitas B, dan rentang skor ketat tidak cocok dengan keduanya. Predikat ` <code translate="no">page</code> ` adalah contoh umum; data contoh tidak mendefinisikan ` <code translate="no">page</code>`.</p>
<p>Jalur posisional mendukung perbandingan, <code translate="no">in</code>, <code translate="no">not in</code>, dan predikat rentang berantai pada subbidang skalar. Sebuah entitas tidak cocok jika bidang StructArray-nya tidak memiliki elemen pada posisi tersebut.</p>
<h3 id="ARRAY-operators" class="common-anchor-header">Operator ARRAY<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">Mengakses subbidang array berdasarkan posisi<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>Mulai dari Milvus 3.0.6, jalur posisi juga dapat merujuk ke subbidang skalar <code translate="no">ARRAY</code>. <code translate="no">chunks[0][tags]</code> adalah array dalam dari elemen Struct pertama. Ia mendukung <code translate="no">==</code> dan <code translate="no">!=</code> dengan literal array, <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code>, dan <code translate="no">array_length</code>. Operator perbandingan, <code translate="no">in</code>, <code translate="no">like</code>, dan operasi aritmatika pada jalur subbidang array secara keseluruhan, seperti xml-ph- dan , ditolak.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>, <code translate="no">==</code>, dan <code translate="no">!=</code> pada jalur subbidang array secara keseluruhan, seperti <code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code>, ditolak karena jalur tersebut menampung satu array dalam per elemen Struct. Gunakan <code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code> sebagai gantinya.</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Hitung elemen Struct</h4><p>Gunakan <code translate="no">array_length(structArrayField)</code> untuk menyaring berdasarkan jumlah elemen Struct dalam suatu entitas. <code translate="no">array_length</code> pada jalur subfield, seperti <code translate="no">array_length(chunks[section])</code>, mengembalikan jumlah yang sama, karena setiap subfield berisi satu nilai per elemen Struct.</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>Predikat jumlah bidang induk cocok dengan kedua entitas untuk ` <code translate="no">&gt;= 3</code> ` dan tidak cocok dengan keduanya untuk ` <code translate="no">== 1</code>`. Anda juga dapat menghitung nilai pada jalur subbidang:</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>Hanya Entitas B yang cocok karena subbidang <code translate="no">quality_score</code> -nya memiliki tiga nilai.</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">Uji nilai subbidang di seluruh elemen</h4><p>Misalnya, uji apakah ada skor kualitas yang sama dengan <code translate="no">0.74</code>:</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>Hanya Entitas A yang cocok.</p>
<p>Gunakan <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, atau <code translate="no">array_contains_all</code> pada jalur subfield skalar untuk menguji nilai subfield tersebut di seluruh elemen Struct dalam entitas. Setiap jalur subfield dievaluasi secara terpisah, sehingga kondisi pada subfield yang berbeda dapat dipenuhi oleh elemen Struct yang berbeda.</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>Untuk data contoh, ekspresi <code translate="no">array_contains</code> dan <code translate="no">array_contains_any</code> cocok dengan kedua entitas. Ekspresi <code translate="no">array_contains_all</code> tidak cocok dengan keduanya karena tidak ada entitas yang memiliki bagian <code translate="no">&quot;search&quot;</code>. Contoh-contoh ini tidak menunjukkan kondisi yang dipenuhi oleh elemen yang berbeda pada subfield yang berbeda.</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> memilih entitas yang sama seperti <code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code>. Gunakan <code translate="no">MATCH_*</code> atau <code translate="no">element_filter</code> ketika beberapa kondisi harus terpenuhi untuk elemen Struct yang sama, karena predikat <code translate="no">$[...]</code> dievaluasi per elemen.</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Uji apakah bidang StructArray yang dapat bernilai null memang bernilai null<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Gunakan <code translate="no">IS NULL</code> atau <code translate="no">IS NOT NULL</code> pada bidang StructArray yang dapat bernilai null untuk menguji nilai seluruh bidang. Nilai NULL berlaku untuk seluruh bidang StructArray, sehingga predikat ini hanya menerima nama bidang, bukan jalur subbidang.</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>Untuk penerapan, lihat <a href="/docs/id/structarray-limits.md#Nullable-and-dynamic-schema-limits">Batasan skema yang dapat bernilai null dan dinamis</a>. Entitas A dan Entitas B keduanya memiliki nilai StructArray yang tidak NULL.</p>
<h2 id="Supported-predicates" class="common-anchor-header">Predikat yang didukung<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Sintaks ` <code translate="no">$[...]</code> ` mewakili nilai skalar dari elemen Struct saat ini. Dukungan predikat bergantung pada tipe subbidang skalar:</p>
<table>
<thead>
<tr><th>Tipe subbidang</th><th>Dukungan predikat tingkat elemen</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>Predikat skalar seperti ` <code translate="no">$[has_code] == true</code> ` atau ` <code translate="no">!($[has_code] == true)</code>`. Hindari ekspresi boolean tanpa penekanan seperti ` <code translate="no">$[has_code]</code>`.</td></tr>
<tr><td><code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code></td><td>Perbandingan, rentang berantai, <code translate="no">in</code>, <code translate="no">not in</code>, ekspresi aritmatika dengan <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, <code translate="no">/</code>, atau <code translate="no">%</code> yang diikuti oleh perbandingan, serta kombinasi logika.</td></tr>
<tr><td><code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code></td><td>Perbandingan, rentang berantai, <code translate="no">in</code>, <code translate="no">not in</code>, ekspresi aritmatika dengan <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, atau <code translate="no">/</code> yang diikuti oleh perbandingan, serta kombinasi logika. Operator <code translate="no">%</code> tidak didukung untuk subbidang bilangan floating-point.</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Perbandingan string, rentang berantai, ` <code translate="no">in</code>`, ` <code translate="no">not in</code>`, ` <code translate="no">like</code>`, ` <code translate="no">=~</code>`, ` <code translate="no">!~</code>`, kombinasi logis, dan fungsi pencocokan teks (`<code translate="no">TEXT_MATCH</code>`, ` <code translate="no">PHRASE_MATCH</code>`, ` <code translate="no">TEXT_MATCH_FUZZY</code>`) di Milvus 3.0.8 dan versi selanjutnya saat ` <code translate="no">enable_analyzer</code> ` dan ` <code translate="no">enable_match</code> ` diaktifkan pada subfield.</td></tr>
<tr><td>Subbidang skalar <code translate="no">ARRAY</code> (Milvus 3.0.6 dan versi selanjutnya)</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code>, dan <code translate="no">array_length</code> pada <code translate="no">$[tags]</code>, ditambah <code translate="no">$[tags] is null</code> dan <code translate="no">$[tags] is not null</code>. Operator perbandingan, <code translate="no">in</code>, dan <code translate="no">like</code> pada <code translate="no">$[tags]</code> ditolak.</td></tr>
<tr><td>Setiap subbidang yang elemennya dapat bernilai null (Milvus 3.0.6 dan yang lebih baru)</td><td><code translate="no">$[subfield] is null</code> dan <code translate="no">$[subfield] is not null</code> menguji apakah nilai dalam elemen Struct saat ini bernilai null. Pada subfield yang tidak dapat menyimpan nilai null, <code translate="no">is null</code> selalu bernilai false.</td></tr>
<tr><td>Subbidang vektor</td><td>Tidak didukung sebagai masukan predikat skalar ` <code translate="no">$[...]</code> `, kecuali ` <code translate="no">$[emb] is null</code> ` dan ` <code translate="no">$[emb] is not null</code> ` pada subbidang vektor yang dapat bernilai null pada elemen di Milvus 3.0.6 dan versi selanjutnya. Gunakan subbidang vektor melalui pencarian EmbeddingList atau pencarian vektor tingkat elemen sebagai gantinya.</td></tr>
</tbody>
</table>
<p>Operator logika seperti <code translate="no">&amp;&amp;</code>, <code translate="no">||</code>, dan <code translate="no">!</code> berlaku untuk ekspresi predikat. Misalnya, tulislah <code translate="no">!($[has_code] == true)</code> alih-alih <code translate="no">!$[has_code]</code>.</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">Nilai null dalam predikat tingkat elemen<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Mulai dari Milvus 3.0.6, subbidang yang dapat bernilai null pada elemen Struct dapat menyimpan nilai null. Nilai null mengikuti logika tiga nilai dalam predikat StructArray:</p>
<ul>
<li><p>Sebuah perbandingan, <code translate="no">in</code>, <code translate="no">like</code>, atau predikat aritmatika pada nilai subbidang null akan menghasilkan "tidak diketahui" alih-alih "salah". <code translate="no">&amp;&amp;</code>, <code translate="no">\|\|</code>, dan <code translate="no">!</code> meneruskan hasil "tidak diketahui", sehingga <code translate="no">!($[lang] == &quot;en&quot;)</code> tetap "tidak diketahui" ketika <code translate="no">$[lang]</code> bernilai null.</p></li>
<li><p><code translate="no">element_filter</code> hanya menyimpan elemen Struct yang predikatnya benar. Elemen yang tidak diketahui tidak dicocokkan.</p></li>
<li><p><code translate="no">MATCH_*</code> menghitung elemen yang tidak diketahui sebagai miss. <code translate="no">MATCH_ALL</code> bernilai false jika ada elemen yang tidak diketahui, sedangkan StructArray yang kosong masih memenuhi <code translate="no">MATCH_ALL</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> dan ` <code translate="no">$[subfield] is not null</code> ` selalu bernilai benar atau salah. Keduanya membaca validitas elemen saat ini, sehingga ` <code translate="no">$[lang] is null</code> ` mencocokkan secara tepat elemen-elemen yang nilai ` <code translate="no">lang</code> `-nya null.</p></li>
<li><p>Pada subbidang array, <code translate="no">array_contains*</code> pada <code translate="no">$[tags]</code> melewati nilai dalam yang null dan tidak pernah cocok dengan array dalam yang null, <code translate="no">array_length($[tags])</code> menghitung nilai dalam yang null, dan <code translate="no">$[tags] is null</code> hanya bernilai benar untuk array dalam yang null.</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Jalur posisi tingkat baris mengikuti aturan yang sama: <code translate="no">chunks[0][lang] == &quot;en&quot;</code> tidak diketahui ketika nilai <code translate="no">lang</code> elemen pertama adalah null, ketika entitas tidak memiliki elemen pada posisi tersebut, atau ketika bidang StructArray adalah null, sehingga entitas tidak cocok.</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">Temukan entitas dengan vektor yang hilang dalam elemen StructArray<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>Misalkan setiap produk menyimpan bagian-bagian deskripsinya dalam bidang StructArray bernama ` <code translate="no">chunks</code>`. Setiap bagian memiliki subbidang vektor bernama ` <code translate="no">embedding</code> ` yang mengizinkan nilai `NULL` jika vektornya hilang. Produk A memiliki dua bagian dan salah satunya kehilangan vektornya. Kedua bagian untuk produk B memiliki vektor.</p>
<p>Untuk pengaturan skema, lihat <a href="/docs/id/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">Izinkan nilai NULL dalam elemen Struct</a>.</p>
<p>Untuk menemukan produk yang setidaknya satu potongannya tidak memiliki vektor, berikan filter ini ke ` <code translate="no">query()</code>`.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> mengacu pada vektor di chunk saat ini. ` <code translate="no">MATCH_ANY</code> ` memilih suatu produk jika setidaknya satu chunk-nya memiliki vektor NULL. Kueri ini mengembalikan produk A.</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">Pencocokan teks pada subbidang VARCHAR<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>Di Milvus v3.0.8 dan versi selanjutnya, subbidang skalar ` <code translate="no">VARCHAR</code> ` yang dikonfigurasi dengan ` <code translate="no">enable_analyzer=True</code> ` dan ` <code translate="no">enable_match=True</code> ` mendukung ` <code translate="no">TEXT_MATCH</code>`, ` <code translate="no">PHRASE_MATCH</code>`, dan ` <code translate="no">TEXT_MATCH_FUZZY</code> ` di dalam ` <code translate="no">element_filter</code> ` serta kelima kuantifier ` <code translate="no">MATCH_*</code> ` (<code translate="no">MATCH_ANY</code>, <code translate="no">MATCH_ALL</code>, <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code>, dan <code translate="no">MATCH_EXACT</code>).</p>
<p>Fungsi-fungsi ini menerima konfigurasi dan parameter penganalisis yang sama—seperti <code translate="no">minimum_should_match</code>, phrase <code translate="no">slop</code>, dan <code translate="no">max_edit_distance</code>, yang semuanya harus berupa bilangan bulat—seperti halnya bidang tingkat atas <code translate="no">VARCHAR</code>:</p>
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
<p>Perhatikan perilaku dan batasan berikut ini:</p>
<ul>
<li><p><strong>Kondisi elemen yang sama</strong>: Ketika predikat <code translate="no">element_filter</code> atau <code translate="no">MATCH_*</code> menggabungkan beberapa kondisi subbidang dengan <code translate="no">&amp;&amp;</code>, semua kondisi harus dipenuhi oleh elemen Struct yang sama. <code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> hanya memilih entitas jika satu elemen ulasan memiliki <code translate="no">lang</code> yang diatur ke <code translate="no">&quot;en&quot;</code> dan <code translate="no">body</code> -nya berisi frasa persis <code translate="no">&quot;new york&quot;</code>. Ulasan berbahasa Inggris dengan isi yang berbeda ditambah ulasan terpisah yang isinya mengandung frasa tersebut tidak akan cocok dengan filter.</p></li>
<li><p><strong>Pengindeksan per-elemen dan isolasi frasa</strong>: Setiap elemen Struct diindeks sebagai dokumen tersendiri dalam urutan elemen-offset. Posisi frasa diisolasi di dalam elemen individu, sehingga sebuah frasa tidak dapat cocok melintasi dua elemen terpisah pada nilai slop apa pun. Misalnya, isi ulasan <code translate="no">&quot;new&quot;</code> dan <code translate="no">&quot;york&quot;</code> yang disimpan dalam dua elemen terpisah tidak pernah memenuhi <code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code>.</p></li>
<li><p><strong>Semantik null dan array kosong</strong>: Nilai subbidang null mempertahankan posisi dan validitas elemennya, serta mengikuti aturan null tingkat elemen di atas: predikatnya tidak diketahui dan kuantifikator yang membungkusnya menghitung elemen tersebut sebagai miss (lihat <a href="#Null-values-in-element-level-predicates--Milvus-306">Nilai null dalam predikat tingkat elemen</a>). StructArray kosong menyumbangkan nol elemen, dan ` <code translate="no">MATCH_ANY</code> ` mengembalikan ` <code translate="no">false</code> ` sementara ` <code translate="no">MATCH_ALL</code> ` mengembalikan ` <code translate="no">true</code> ` untuknya.</p></li>
<li><p><strong>Subbidang yang ditambahkan</strong>: Pencocokan teks juga berfungsi pada subbidang skalar ` <code translate="no">VARCHAR</code> ` yang ditambahkan ke koleksi yang sudah ada dengan bendera penganalisis yang disetel. Elemen Struct yang ada sebelum subbidang tersebut dibaca sebagai nilai null dan tidak pernah cocok dengan predikat teks.</p></li>
<li><p><strong>Penganalisis</strong>: Konfigurasikan satu penganalisis dengan <code translate="no">analyzer_params</code>. <code translate="no">multi_analyzer_params</code> tidak didukung pada subbidang StructArray <code translate="no">VARCHAR</code>, dan penyorotan teks (<code translate="no">LexicalHighlighter</code>) juga tidak didukung pada subbidang tersebut.</p></li>
<li><p><strong>Cakupan</strong>: Fungsi pencocokan teks hanya didukung pada subbidang skalar <code translate="no">VARCHAR</code> dari StructArray di dalam <code translate="no">element_filter</code> atau <code translate="no">MATCH_*</code>. Fungsi ini tidak didukung pada bidang tingkat atas <code translate="no">Array&lt;VARCHAR&gt;</code>, subbidang array bersarang, atau ekspresi <code translate="no">$[subfield]</code> di luar <code translate="no">element_filter</code> / <code translate="no">MATCH_*</code>.</p></li>
<li><p><strong>Koleksi lama</strong>: subbidang <code translate="no">VARCHAR</code> yang dibuat pada versi Milvus sebelum dukungan pencocokan teks StructArray dan menyimpan <code translate="no">enable_analyzer</code> atau <code translate="no">enable_match</code> akan tetap tidak aktif setelah pembaruan.</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">Predikat yang tidak didukung<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Predikat <code translate="no">$[...]</code> tingkat elemen tidak mendukung:</p>
<ul>
<li><p>Sintaks jalur JSON, <code translate="no">exists</code> pada jalur JSON, atau fungsi JSON seperti <code translate="no">json_contains</code>, <code translate="no">json_contains_all</code>, atau <code translate="no">json_contains_any</code>.</p></li>
<li><p>Fungsi wadah array seperti <code translate="no">array_contains</code>, <code translate="no">array_contains_all</code>, <code translate="no">array_contains_any</code>, atau <code translate="no">array_length</code> pada <code translate="no">$[subfield]</code> dari subbidang skalar. Gunakan fungsi-fungsi ini pada jalur subbidang seperti <code translate="no">chunks[section]</code> dalam predikat tingkat baris sebagai gantinya. Mulai dari Milvus 3.0.6, fungsi-fungsi ini didukung pada <code translate="no">$[tags]</code> untuk subbidang skalar <code translate="no">ARRAY</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> atau <code translate="no">$[subfield] is not null</code> sebelum Milvus 3.0.6.</p></li>
</ul>
<ul>
<li><p>Subskrip ke dalam subbidang array, seperti <code translate="no">$[tags][0]</code>, dan <code translate="no">like</code> pada <code translate="no">$[tags]</code>.</p></li>
<li><p>Fungsi geometri / GIS.</p></li>
<li><p>Ekspresi timestamptz.</p></li>
<li><p><code translate="no">random_sample(...)</code>.</p></li>
<li><p>Predikat vektor tingkat bidang.</p></li>
<li><p>Panggilan fungsi filter generik kecuali jika tanda tangan fungsi dan jalur eksekusi tertentu secara eksplisit mendukung predikat tingkat elemen StructArray.</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">Aturan sintaks<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>Ikuti aturan sintaks berikut:</p>
<ul>
<li><p><code translate="no">MATCH_*</code> Nama operator tidak peka huruf besar-kecil.</p></li>
<li><p>Gunakan <code translate="no">$[subfield]</code> hanya di dalam predikat <code translate="no">element_filter</code> atau <code translate="no">MATCH_*</code>. Misalnya, <code translate="no">array_length($[section])</code> akan ditolak.</p></li>
<li><p>Jangan gunakan ` <code translate="no">$[subfield]</code> ` sebagai jalur JSON, wadah array, atau referensi bidang vektor.</p></li>
<li><p>Jangan menyematkan <code translate="no">element_filter</code> atau <code translate="no">MATCH_*</code> di dalam operator StructArray lainnya.</p></li>
<li><p>Gunakan <code translate="no">threshold=N</code> yang diberi nama untuk <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code>, dan <code translate="no">MATCH_EXACT</code>.</p></li>
<li><p>Dalam jalur posisional, tuliskan posisi elemen sebelum nama subbidang: ` <code translate="no">chunks[0][section]</code>`, bukan ` <code translate="no">chunks[section][0]</code>`.</p></li>
</ul>
<ul>
<li>Gunakan <code translate="no">IS NULL</code> dan <code translate="no">IS NOT NULL</code> hanya pada bidang StructArray secara keseluruhan, seperti <code translate="no">chunks is null</code>, atau, mulai dari Milvus 3.0.6, pada <code translate="no">$[subfield]</code> di dalam <code translate="no">element_filter</code> atau <code translate="no">MATCH_*</code>. Jangan gunakan keduanya pada jalur subbidang seperti <code translate="no">chunks[section]</code>.</li>
</ul>
<ul>
<li><p>Jangan menggunakan indeks pada subbidang array. <code translate="no">$[tags][0]</code> dan <code translate="no">chunks[0][tags][0]</code> tidak didukung.</p></li>
<li><p><code translate="no">MATCH_ANY</code> pada StructArray yang kosong akan mengembalikan <code translate="no">false</code>.</p></li>
<li><p><code translate="no">MATCH_ALL</code> pada StructArray kosong akan mengembalikan <code translate="no">true</code>.</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">Lihat juga<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>Untuk panduan terkait, lihat:</p>
<ul>
<li><p><a href="/docs/id/filtered-search-with-structarray.md">Pencarian Terfilter dengan StructArray</a></p></li>
<li><p><a href="/docs/id/basic-vector-search-with-structarray.md">Pencarian Vektor Dasar dengan StructArray</a></p></li>
<li><p><a href="/docs/id/index-structarray-fields.md">Mengindeks Bidang StructArray</a></p></li>
<li><p><a href="/docs/id/structarray-limits.md">Batasan StructArray</a></p></li>
</ul>
