---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  Indeks IVF_SQ8 adalah algoritma pengindeksan berbasis kuantisasi yang
  dirancang untuk mengatasi tantangan pencarian kesamaan berskala besar. Jenis
  indeks ini memungkinkan pencarian yang lebih cepat dengan penggunaan memori
  yang jauh lebih kecil dibandingkan dengan metode pencarian menyeluruh.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p>Indeks <strong>IVF_SQ8</strong> adalah algoritma pengindeksan <strong>berbasis kuantisasi</strong> yang dirancang untuk mengatasi tantangan pencarian kesamaan berskala besar. Jenis indeks ini memungkinkan pencarian yang lebih cepat dengan penggunaan memori yang jauh lebih kecil dibandingkan dengan metode pencarian ekshaustif.</p>
<h2 id="Overview" class="common-anchor-header">Gambaran Umum<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>Indeks IVF_SQ8 dibangun berdasarkan dua komponen utama:</p>
<ul>
<li><p><strong>Inverted File (IVF)</strong>: Mengorganisir data ke dalam kluster, sehingga algoritma pencarian dapat berfokus hanya pada subset vektor yang paling relevan.</p></li>
<li><p><strong>Kuantisasi Skalar (SQ8)</strong>: Mengompres vektor ke dalam bentuk yang lebih ringkas, sehingga secara drastis mengurangi penggunaan memori sambil tetap mempertahankan presisi yang cukup untuk perhitungan kesamaan yang cepat.</p></li>
</ul>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF mirip dengan membuat indeks dalam sebuah buku. Alih-alih memindai setiap halaman (atau, dalam kasus kami, setiap vektor), Anda mencari kata kunci tertentu (kluster) dalam indeks untuk dengan cepat menemukan halaman (vektor) yang relevan. Dalam skenario kami, vektor dikelompokkan ke dalam kluster, dan algoritma akan mencari di dalam beberapa kluster yang dekat dengan vektor kueri.</p>
<p>Begini cara kerjanya:</p>
<ol>
<li><p><strong>Pengelompokan:</strong> Kumpulan data vektor Anda dibagi menjadi sejumlah klaster tertentu, menggunakan algoritma pengelompokan seperti k-means. Setiap klaster memiliki pusat (vektor yang mewakili klaster tersebut).</p></li>
<li><p><strong>Penetapan:</strong> Setiap vektor ditugaskan ke kluster yang sentroidnya paling dekat dengannya.</p></li>
<li><p><strong>Indeks Terbalik:</strong> Sebuah indeks dibuat, yang memetakan setiap pusat kluster ke daftar vektor yang ditugaskan ke kluster tersebut.</p></li>
<li><p><strong>Pencarian:</strong> Saat Anda mencari tetangga terdekat, algoritma pencarian membandingkan vektor kueri Anda dengan pusat-pusat kluster dan memilih kluster yang paling menjanjikan. Pencarian kemudian dipersempit ke vektor-vektor di dalam kluster-kluster yang dipilih tersebut.</p></li>
</ol>
<p>Untuk mempelajari lebih lanjut mengenai detail teknisnya, lihat <a href="/docs/id/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Kuantisasi Skalar (SQ) adalah teknik yang digunakan untuk mengurangi ukuran vektor berdimensi tinggi dengan mengganti nilainya dengan representasi yang lebih kecil dan lebih ringkas. Varian <strong>SQ8</strong> menggunakan bilangan bulat 8-bit alih-alih bilangan floating-point 32-bit yang umum untuk menyimpan nilai setiap dimensi vektor. Hal ini secara signifikan mengurangi jumlah memori yang diperlukan untuk menyimpan data.</p>
<p>Milvus menerapkan varian 8-bit secara default. Jika memori sangat terbatas, parameter pembuatan indeks " <code translate="no">sq_type</code> " juga memungkinkan Anda beralih ke varian yang lebih ringan, yaitu " <code translate="no">SQ6</code> " atau " <code translate="no">SQ4</code> ", dengan sedikit pengorbanan akurasi. Untuk detailnya, lihat <a href="/docs/id/ivf-sq8.md#Index-building-params">Parameter Pembuatan Indeks</a>.</p>
<p>Berikut cara kerja SQ8:</p>
<ol>
<li><p><strong>Identifikasi Rentang:</strong> Pertama, identifikasi nilai minimum dan maksimum dalam vektor. Rentang ini menentukan batas-batas kuantisasi.</p></li>
<li><p><strong>Normalisasi:</strong> Normalisasikan nilai-nilai vektor ke rentang antara 0 dan 1 menggunakan rumus:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Hal ini memastikan semua nilai dipetakan secara proporsional dalam rentang yang terstandarisasi, sehingga siap untuk dikompresi.</p></li>
<li><p><strong>Kompresi 8-Bit:</strong> Kalikan nilai yang telah dinormalisasi dengan 255 (nilai maksimum untuk bilangan bulat 8-bit) dan bulatkan hasilnya ke bilangan bulat terdekat. Hal ini secara efektif mengompresi setiap nilai menjadi representasi 8-bit.</p></li>
</ol>
<p>Misalkan Anda memiliki nilai dimensi sebesar 1,2, dengan nilai minimum -1,7 dan nilai maksimum 2,3. Gambar berikut menunjukkan bagaimana SQ8 diterapkan untuk mengonversi nilai float32 menjadi bilangan bulat int8.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>Indeks IVF_SQ8 menggabungkan IVF dan SQ8 untuk melakukan pencarian kesamaan secara efisien:</p>
<ol>
<li><p><strong>IVF mempersempit cakupan pencarian</strong>: Kumpulan data dibagi menjadi beberapa klaster, dan ketika kueri dikeluarkan, IVF pertama-tama membandingkan kueri tersebut dengan sentroid klaster, lalu memilih klaster yang paling relevan.</p></li>
<li><p><strong>SQ8 mempercepat perhitungan jarak</strong>: Di dalam kluster yang dipilih, SQ8 mengompres vektor menjadi bilangan bulat 8-bit, sehingga mengurangi penggunaan memori dan mempercepat perhitungan jarak.</p></li>
</ol>
<p>Dengan menggunakan IVF untuk memfokuskan pencarian dan SQ8 untuk mempercepat perhitungan, IVF_SQ8 mencapai waktu pencarian yang cepat sekaligus efisiensi memori.</p>
<h2 id="Build-index" class="common-anchor-header">Membuat indeks<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Untuk membuat indeks " <code translate="no">IVF_SQ8</code> " pada bidang vektor di Milvus, gunakan metode ` <code translate="no">add_index()</code> `, dengan menentukan ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>`, dan parameter tambahan untuk indeks tersebut.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi ini:</p>
<ul>
<li><p><code translate="no">index_type</code>: Jenis indeks yang akan dibuat. Dalam contoh ini, tetapkan nilainya ke ` <code translate="no">IVF_SQ8</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Metode yang digunakan untuk menghitung jarak antar vektor. Nilai yang didukung meliputi <code translate="no">COSINE</code>, <code translate="no">L2</code>, dan <code translate="no">IP</code>. Untuk detailnya, lihat <a href="/docs/id/metric.md">Jenis Metrik</a>.</p></li>
<li><p><code translate="no">params</code>: Opsi konfigurasi tambahan untuk pembuatan indeks.</p>
<ul>
<li><code translate="no">nlist</code>: Jumlah kluster yang akan dibuat menggunakan algoritma k-means selama proses pembuatan indeks.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang parameter pembuatan yang tersedia untuk indeks <code translate="no">IVF_SQ8</code>, lihat <a href="/docs/id/ivf-sq8.md#Index-building-params">Parameter Pembuatan Indeks</a>.</p></li>
</ul>
<p>Setelah parameter indeks dikonfigurasi, Anda dapat membuat indeks dengan menggunakan metode ` <code translate="no">create_index()</code> ` secara langsung atau dengan meneruskan parameter indeks ke dalam metode ` <code translate="no">create_collection</code> `. Untuk detailnya, lihat <a href="/docs/id/create-collection.md">Buat Koleksi</a>.</p>
<h2 id="Search-on-index" class="common-anchor-header">Pencarian pada indeks<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Setelah indeks dibuat dan entitas dimasukkan, Anda dapat melakukan pencarian kesamaan pada indeks tersebut.</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi ini:</p>
<ul>
<li><p><code translate="no">params</code>: Opsi konfigurasi tambahan untuk pencarian pada indeks.</p>
<ul>
<li><code translate="no">nprobe</code>: Jumlah kluster untuk mencari kandidat.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang parameter pencarian yang tersedia untuk indeks " <code translate="no">IVF_SQ8</code> ", lihat <a href="/docs/id/ivf-sq8.md#Index-specific-search-params">Parameter pencarian khusus indeks</a>.</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Parameter indeks<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Bagian ini memberikan gambaran umum mengenai parameter yang digunakan untuk membangun indeks dan melakukan pencarian pada indeks tersebut.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parameter pembuatan indeks<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">params</code> saat <a href="/docs/id/ivf-sq8.md#Build-index">membuat indeks</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Jumlah kluster yang akan dibuat menggunakan algoritma k-means selama proses pembuatan indeks.</p></td>
     <td><p><strong>Jenis</strong>: Bilangan bulat
 <strong>Rentang</strong>: [1, 65536]</p>
<p><strong>Nilai default</strong>: <code translate="no">128</code></p></td>
     <td><p>Nilai <code translate="no">nlist</code> yang lebih besar meningkatkan recall dengan membuat kluster yang lebih terperinci, tetapi memperpanjang waktu pembuatan indeks. Lakukan pengoptimalan berdasarkan ukuran dataset dan sumber daya yang tersedia.
 Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>Varian kuantisasi skalar yang digunakan untuk mengompres vektor. <code translate="no">SQ8</code> menyimpan setiap nilai dimensi sebagai bilangan bulat 8-bit; <code translate="no">SQ6</code> dan <code translate="no">SQ4</code> menyimpan kode 6-bit dan 4-bit untuk mengurangi penggunaan memori dengan mengorbankan akurasi.</p></td>
     <td><p><strong>Tipe</strong>: String
 <strong>Rentang</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Nilai default</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>Nilai default <code translate="no">SQ8</code> menawarkan keseimbangan antara penggunaan memori dan akurasi.
Pilih <code translate="no">SQ6</code> atau <code translate="no">SQ4</code> hanya jika tekanan memori sangat tinggi dan kehilangan akurasi yang kecil dapat diterima.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Sebuah bendera boolean yang mengontrol apakah langkah penyempurnaan diterapkan selama pencarian. Penyempurnaan melibatkan pengurutan ulang hasil awal dengan menghitung jarak yang tepat antara vektor kueri dan kandidat.</p></td>
     <td><p><strong>Tipe</strong>: Boolean
 <strong>Rentang</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Nilai default</strong>: <code translate="no">false</code></p></td>
     <td><p>Atur ke <code translate="no">true</code> jika akurasi tinggi sangat penting dan Anda dapat mentoleransi waktu pencarian yang sedikit lebih lambat. Gunakan <code translate="no">false</code> jika kecepatan menjadi prioritas dan sedikit penurunan akurasi dapat diterima.</p>
<p>Jika <code translate="no">refine</code> diatur ke <code translate="no">true</code>, <code translate="no">refine_type</code> juga harus diatur; jika tidak, proses penyempurnaan tidak akan dilakukan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Menentukan presisi data yang digunakan selama proses penyempurnaan. Presisi ini harus lebih tinggi daripada presisi vektor terkompresi (sebagaimana ditetapkan oleh parameter <code translate="no">sq_type</code> ). Diperlukan ketika <code translate="no">refine</code> diatur ke <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipe</strong>: String
 <strong>Rentang</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Nilai default</strong>: Tidak ada</p></td>
     <td><p>Gunakan <code translate="no">FP32</code> atau <code translate="no">FLAT</code> untuk presisi maksimum dengan biaya memori yang lebih tinggi, atau <code translate="no">SQ6</code>/<code translate="no">SQ8</code> untuk kompresi yang lebih baik. <code translate="no">BF16</code> dan <code translate="no">FP16</code> menawarkan alternatif yang seimbang.</p></td>
   </tr>
</table>
<p>Secara default, IVF_SQ8 melatih pengelompokan k-means yang menghasilkan partisi <code translate="no">nlist</code> menggunakan <strong>SuperKMeans</strong>, sebuah implementasi k-means yang dioptimalkan (<code translate="no">use_super_kmeans</code> secara default menggunakan <code translate="no">true</code>). Ketika dimensi vektor di bawah 32, pembuatan indeks secara otomatis beralih ke pengelompokan k-means standar. Untuk menonaktifkan SuperKMeans, atur ` <code translate="no">use_super_kmeans</code> ` menjadi ` <code translate="no">false</code> ` di file ` <code translate="no">params</code>` yang digunakan untuk pembuatan indeks.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Parameter pencarian khusus indeks<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">search_params.params</code> saat <a href="/docs/id/ivf-sq8.md#Search-on-index">melakukan pencarian pada indeks</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Jumlah kluster yang akan dicari untuk kandidat.</p></td>
     <td><p><strong>Jenis</strong>: Bilangan bulat
 <strong>Rentang</strong>: [1, <em>nlist</em>]</p>
<p><strong>Nilai default</strong>: <code translate="no">8</code></p></td>
     <td><p>Nilai yang lebih tinggi memungkinkan pencarian pada lebih banyak kluster, sehingga meningkatkan recall dengan memperluas cakupan pencarian, namun dengan konsekuensi peningkatan latensi kueri.
Atur nilai ` <code translate="no">nprobe</code> ` secara proporsional terhadap ` <code translate="no">nlist</code> ` untuk menyeimbangkan kecepatan dan akurasi.</p>
<p>Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Faktor pembesaran yang mengontrol berapa banyak kandidat tambahan yang diperiksa selama tahap penyempurnaan (penyortiran ulang), relatif terhadap K hasil teratas yang diminta. Hanya berlaku jika indeks dibangun dengan <code translate="no">refine</code> diatur ke <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipe</strong>: Float
 <strong>Rentang</strong>: [1, <em>float_max</em>)</p>
<p><strong>Nilai default</strong>: <code translate="no">1</code></p></td>
     <td><p>Nilai <code translate="no">refine_k</code> yang lebih tinggi dapat meningkatkan recall dan akurasi, tetapi juga akan meningkatkan waktu pencarian dan penggunaan sumber daya. Nilai 1 berarti proses penyempurnaan hanya mempertimbangkan K hasil teratas awal.</p></td>
   </tr>
</table>
