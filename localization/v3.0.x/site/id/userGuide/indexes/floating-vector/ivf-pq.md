---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  Indeks IVF_PQ adalah algoritma pengindeksan berbasis kuantisasi untuk
  pencarian tetangga terdekat secara aproksimatif di ruang berdimensi tinggi.
  Meskipun tidak secepat beberapa metode berbasis graf, IVF_PQ sering kali
  membutuhkan memori yang jauh lebih sedikit, sehingga menjadikannya pilihan
  yang praktis untuk kumpulan data besar.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>Indeks <strong>IVF_PQ</strong> adalah algoritma pengindeksan <strong>berbasis kuantisasi</strong> untuk pencarian tetangga terdekat secara aproksimatif di ruang berdimensi tinggi. Meskipun tidak secepat beberapa metode berbasis graf, <strong>IVF_PQ</strong> seringkali membutuhkan memori yang jauh lebih sedikit, sehingga menjadikannya pilihan yang praktis untuk kumpulan data besar.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> merupakan singkatan dari <strong>Inverted File with Product Quantization</strong>, sebuah pendekatan hibrida yang menggabungkan pengindeksan dan kompresi untuk pencarian dan pengambilan vektor yang efisien. Algoritma ini memanfaatkan dua komponen inti: <strong>Inverted File (IVF)</strong> dan <strong>Product Quantization (PQ)</strong>.</p>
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
<li><p><strong>Pengelompokan:</strong> Kumpulan data vektor Anda dibagi menjadi sejumlah klaster tertentu, menggunakan algoritma pengelompokan seperti k-means. Setiap klaster memiliki sentroid (vektor yang mewakili klaster tersebut).</p></li>
<li><p><strong>Penetapan:</strong> Setiap vektor ditugaskan ke kluster yang pusat klusternya paling dekat dengannya.</p></li>
<li><p><strong>Indeks Terbalik:</strong> Sebuah indeks dibuat, yang memetakan setiap pusat kluster ke daftar vektor yang ditugaskan ke kluster tersebut.</p></li>
<li><p><strong>Pencarian:</strong> Saat Anda mencari tetangga terdekat, algoritma pencarian membandingkan vektor kueri Anda dengan pusat-pusat kluster dan memilih kluster yang paling menjanjikan. Pencarian kemudian dipersempit ke vektor-vektor di dalam kluster-kluster yang dipilih tersebut.</p></li>
</ol>
<p>Untuk mempelajari lebih lanjut mengenai detail teknisnya, lihat <a href="/docs/id/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>Kuantisasi Produk (PQ)</strong> adalah metode kompresi untuk vektor berdimensi tinggi yang secara signifikan mengurangi kebutuhan penyimpanan sekaligus memungkinkan operasi pencarian kemiripan yang cepat.</p>
<p>Proses PQ melibatkan tahapan-tahapan utama berikut:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Dekomposisi dimensi</strong>: Algoritme ini dimulai dengan mendekomposisi setiap vektor berdimensi tinggi menjadi <code translate="no">m</code> sub-vektor berukuran sama. Dekomposisi ini mengubah ruang D-dimensi asli menjadi <code translate="no">m</code> subruang yang terpisah, di mana setiap subruang berisi <em>D/m</em> dimensi. Parameter <code translate="no">m</code> mengontrol granularitas dekomposisi dan secara langsung memengaruhi rasio kompresi.</p></li>
<li><p><strong>Pembuatan buku kode subruang</strong>: Di dalam setiap subruang, algoritma menerapkan <a href="https://en.wikipedia.org/wiki/K-means_clustering">pengelompokan k-means</a> untuk mempelajari sekumpulan vektor representatif (sentrida). Sentrida-sentrida ini secara kolektif membentuk buku kode untuk subruang tersebut. Jumlah pusat kluster dalam setiap buku kode ditentukan oleh parameter ` <code translate="no">nbits</code>`, di mana setiap buku kode berisi<sup>`2nbits</sup> ` pusat kluster. Misalnya, jika ` <code translate="no">nbits = 8</code>`, setiap buku kode akan berisi 256 pusat kluster. Setiap pusat kluster diberi indeks unik dengan ` <code translate="no">nbits</code> ` bit.</p></li>
<li><p><strong>Kuantisasi</strong><strong>vektor</strong>: Untuk setiap subvektor dalam vektor asli, PQ mengidentifikasi centroid terdekatnya di dalam subruang yang sesuai menggunakan jenis metrik tertentu. Proses ini secara efektif memetakan setiap subvektor ke vektor perwakilan terdekatnya dalam buku kode. Alih-alih menyimpan koordinat subvektor secara lengkap, hanya indeks centroid yang cocok yang disimpan.</p></li>
<li><p><strong>Representasi terkompresi</strong>: Representasi terkompresi akhir terdiri dari indeks-indeks <code translate="no">m</code>, masing-masing satu dari setiap subruang, yang secara kolektif disebut sebagai <strong>kode PQ</strong>. Pengkodean ini mengurangi kebutuhan penyimpanan dari <em>D × 32</em> bit (dengan asumsi bilangan floating-point 32-bit) menjadi <em>m</em> × <em>nbits</em> bit, sehingga mencapai kompresi yang substansial sekaligus mempertahankan kemampuan untuk memperkirakan jarak vektor.</p></li>
</ol>
<p>Untuk detail lebih lanjut mengenai penyetelan dan optimasi parameter, lihat <a href="/docs/id/ivf-pq.md#Index-params">Parameter indeks</a>.</p>
<div class="alert note">
<p>Pertimbangkan sebuah vektor dengan <em>D = 128</em> dimensi yang menggunakan bilangan floating-point 32-bit. Dengan parameter PQ <em>m = 64</em> (subvektor) dan <em>nbits = 8</em> (sehingga <em>k =</em><sup>2⁸</sup> <em>= 256</em> sentroid per subruang), kita dapat membandingkan kebutuhan penyimpanan:</p>
<ul>
<li><p>Vektor asli: 128 dimensi × 32 bit = 4.096 bit</p></li>
<li><p>Vektor yang dikompresi dengan PQ: 64 subvektor × 8 bit = 512 bit</p></li>
</ul>
<p>Hal ini menunjukkan pengurangan kebutuhan penyimpanan sebesar 8 kali lipat.</p>
</div>
<p><strong>Perhitungan jarak dengan PQ</strong></p>
<p>Saat melakukan pencarian kesamaan dengan vektor kueri, PQ memungkinkan perhitungan jarak yang efisien melalui langkah-langkah berikut:</p>
<ol>
<li><p><strong>Prapemrosesan kueri</strong></p>
<ul>
<li><p>Vektor kueri diuraikan menjadi sub-vektor berukur <code translate="no">m</code>, sesuai dengan struktur dekomposisi PQ asli.</p></li>
<li><p>Untuk setiap sub-vektor kueri dan buku kode yang sesuai (berisi<sup>2nbits</sup> sentroid), hitung dan simpan jarak ke semua sentroid.</p></li>
<li><p>Hal ini menghasilkan <code translate="no">m</code> tabel pencarian, di mana setiap tabel berisi<sup>2nbits</sup> jarak.</p></li>
</ul></li>
<li><p><strong>Perkiraan jarak</strong></p>
<p>Untuk setiap vektor basis data yang direpresentasikan oleh kode PQ, jarak perkiraannya ke vektor kueri dihitung sebagai berikut:</p>
<ul>
<li><p>Untuk setiap sub-vektor <code translate="no">m</code>, ambil jarak yang telah dihitung sebelumnya dari tabel pencarian yang sesuai menggunakan indeks pusat yang disimpan.</p></li>
<li><p>Jumlahkan jarak-jarak " <code translate="no">m</code> " ini untuk mendapatkan jarak perkiraan berdasarkan jenis metrik tertentu (misalnya, jarak Euclidean).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>IVF PQ 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Indeks <strong>IVF_PQ</strong> menggabungkan keunggulan <strong>IVF</strong> dan <strong>PQ</strong> untuk mempercepat pencarian. Proses ini bekerja dalam dua langkah:</p>
<ol>
<li><p><strong>Penyaringan kasar dengan IVF</strong>: IVF membagi ruang vektor menjadi beberapa klaster, sehingga mengurangi cakupan pencarian. Alih-alih mengevaluasi seluruh kumpulan data, algoritme ini hanya berfokus pada klaster yang paling dekat dengan vektor kueri.</p></li>
<li><p><strong>Perbandingan terperinci dengan PQ</strong>: Di dalam kluster yang dipilih, PQ menggunakan representasi vektor yang dikompresi dan dikuantisasi untuk menghitung jarak perkiraan dengan cepat.</p></li>
</ol>
<p>Kinerja indeks <strong>IVF_PQ</strong> sangat dipengaruhi oleh parameter yang mengontrol algoritma IVF dan PQ. Menyesuaikan parameter ini sangat penting untuk mencapai hasil optimal untuk kumpulan data dan aplikasi tertentu. Informasi lebih rinci tentang parameter ini dan cara menyesuaikannya dapat ditemukan di <a href="/docs/id/ivf-pq.md#Index-params">Parameter indeks</a>.</p>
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
    </button></h2><p>Untuk membuat indeks " <code translate="no">IVF_PQ</code> " pada bidang vektor di Milvus, gunakan metode ` <code translate="no">add_index()</code> `, dengan menentukan ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>`, dan parameter tambahan untuk indeks tersebut.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi ini:</p>
<ul>
<li><p><code translate="no">index_type</code>: Jenis indeks yang akan dibuat. Dalam contoh ini, tetapkan nilainya ke ` <code translate="no">IVF_PQ</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Metode yang digunakan untuk menghitung jarak antar vektor. Nilai yang didukung meliputi <code translate="no">COSINE</code>, <code translate="no">L2</code>, dan <code translate="no">IP</code>. Untuk detailnya, lihat <a href="/docs/id/metric.md">Jenis Metrik</a>.</p></li>
<li><p><code translate="no">params</code>: Opsi konfigurasi tambahan untuk membangun indeks.</p>
<ul>
<li><code translate="no">m</code>: Jumlah sub-vektor yang akan digunakan untuk membagi vektor tersebut.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang parameter pembuatan yang tersedia untuk indeks <code translate="no">IVF_PQ</code>, lihat <a href="/docs/id/ivf-pq.md#Index-building-params">Parameter Pembuatan Indeks</a>.</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi ini:</p>
<ul>
<li><p><code translate="no">params</code>: Opsi konfigurasi tambahan untuk pencarian pada indeks.</p>
<ul>
<li><code translate="no">nprobe</code>: Jumlah kluster yang akan dicari.</li>
</ul>
<p>Untuk mengetahui lebih lanjut tentang parameter pencarian yang tersedia untuk indeks <code translate="no">IVF_PQ</code>, lihat <a href="/docs/id/ivf-pq.md#Index-specific-search-params">Parameter pencarian khusus indeks</a>.</p></li>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">params</code> saat <a href="/docs/id/ivf-pq.md#Build-index">membuat indeks</a>.</p>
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
     <td><p><strong>Jenis</strong>: Bilangan Bulat <strong>Rentang</strong>: [1, 65536]</p><p><strong>Nilai default</strong>: <code translate="no">128</code></p></td>
     <td><p>Nilai <code translate="no">nlist</code> yang lebih besar meningkatkan recall dengan membuat kluster yang lebih terperinci, tetapi memperpanjang waktu pembuatan indeks. Optimalkan berdasarkan ukuran dataset dan sumber daya yang tersedia. Dalam kebanyakan kasus, kami merekomendasikan Anda untuk menetapkan nilai dalam rentang ini: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>Jumlah sub-vektor (digunakan untuk kuantisasi) yang akan membagi setiap vektor berdimensi tinggi selama proses kuantisasi.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat <strong>Rentang</strong>: [1, 65536]</p><p><strong>Nilai default</strong>: Tidak ada</p></td>
     <td><p>Nilai <code translate="no">m</code> yang lebih tinggi dapat meningkatkan akurasi, tetapi juga meningkatkan kompleksitas komputasi dan penggunaan memori. <code translate="no">m</code> harus merupakan pembagi dari dimensi vektor (<em>D</em>) untuk memastikan dekomposisi yang tepat. Nilai yang umumnya direkomendasikan adalah <em>m = D/2</em>.</p><p>Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>Jumlah bit yang digunakan untuk mewakili indeks pusat (centroid) setiap sub-vektor dalam bentuk terkompresi. Hal ini secara langsung menentukan ukuran setiap buku kode. Setiap buku kode akan berisi<sup>2nbit</sup> indeks pusat. Misalnya, jika <code translate="no">nbits</code> diatur ke 8, setiap sub-vektor akan diwakili oleh indeks pusat 8-bit. Hal ini memungkinkan adanya<sup>2⁸</sup> (256) pusat yang mungkin dalam buku kode untuk sub-vektor tersebut.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan Bulat <strong>Rentang</strong>: [1, 24]</p><p><strong>Nilai default</strong>: <code translate="no">8</code></p></td>
     <td><p>Nilai <code translate="no">nbits</code> yang lebih tinggi memungkinkan buku kode yang lebih besar, yang berpotensi menghasilkan representasi vektor asli yang lebih akurat. Namun, hal ini juga berarti menggunakan lebih banyak bit untuk menyimpan setiap indeks, sehingga menghasilkan kompresi yang lebih rendah. Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Sebuah bendera boolean yang mengontrol apakah langkah penyempurnaan diterapkan selama pencarian. Penyempurnaan melibatkan pengurutan ulang hasil awal dengan menghitung jarak yang tepat antara vektor kueri dan kandidat.</p></td>
     <td><p><strong>Tipe</strong>: Boolean <strong>Rentang</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Nilai default</strong>: <code translate="no">false</code></p></td>
     <td><p>Atur ke <code translate="no">true</code> jika akurasi tinggi sangat penting dan Anda dapat mentoleransi waktu pencarian yang sedikit lebih lambat. Gunakan <code translate="no">false</code> jika kecepatan menjadi prioritas dan sedikit kompromi dalam akurasi dapat diterima.</p><p>Jika <code translate="no">refine</code> diatur ke <code translate="no">true</code>, <code translate="no">refine_type</code> juga harus diatur; jika tidak, proses penyempurnaan tidak akan dilakukan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Menentukan presisi data yang digunakan selama proses penyempurnaan. Presisi ini harus lebih tinggi daripada presisi vektor terkompresi (sebagaimana ditetapkan oleh parameter <code translate="no">m</code> dan <code translate="no">nbits</code> ). Diperlukan ketika <code translate="no">refine</code> diatur ke <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipe</strong>: String <strong>Rentang</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Nilai default</strong>: Tidak ada</p></td>
     <td><p>Gunakan <code translate="no">FP32</code> atau <code translate="no">FLAT</code> untuk presisi maksimum dengan biaya memori yang lebih tinggi, atau <code translate="no">SQ6</code>/<code translate="no">SQ8</code> untuk kompresi yang lebih baik. <code translate="no">BF16</code> dan <code translate="no">FP16</code> menawarkan alternatif yang seimbang.</p></td>
   </tr>
</table>
<p>Secara default, IVF_PQ melatih pengelompokan k-means yang menghasilkan partisi <code translate="no">nlist</code> menggunakan <strong>SuperKMeans</strong>, sebuah implementasi k-means yang dioptimalkan (<code translate="no">use_super_kmeans</code> secara default menggunakan <code translate="no">true</code>). Ketika dimensi vektor di bawah 32, pembuatan indeks secara otomatis beralih ke pengelompokan k-means standar. Untuk menonaktifkan SuperKMeans, atur ` <code translate="no">use_super_kmeans</code> ` menjadi ` <code translate="no">false</code> ` di file ` <code translate="no">params</code>` yang digunakan untuk pembuatan indeks.</p>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">search_params.params</code> saat <a href="/docs/id/ivf-pq.md#Search-on-index">melakukan pencarian pada indeks</a>.</p>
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
     <td><p><strong>Jenis</strong>: Bilangan Bulat <strong>Rentang</strong>: [1, <em>nlist</em>]</p><p><strong>Nilai default</strong>: <code translate="no">8</code></p></td>
     <td><p>Nilai yang lebih tinggi memungkinkan pencarian pada lebih banyak kluster, meningkatkan recall dengan memperluas cakupan pencarian, namun dengan konsekuensi peningkatan latensi kueri. Atur <code translate="no">nprobe</code> secara proporsional terhadap <code translate="no">nlist</code> untuk menyeimbangkan kecepatan dan akurasi.</p><p>Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Faktor pembesaran yang mengontrol berapa banyak kandidat tambahan yang diperiksa selama tahap penyempurnaan (penyusunan ulang peringkat), relatif terhadap hasil K teratas yang diminta. Hanya berlaku jika indeks dibangun dengan <code translate="no">refine</code> yang disetel ke <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipe</strong>: Float <strong>Rentang</strong>: [1, <em>float_max</em>)</p><p><strong>Nilai default</strong>: <code translate="no">1</code></p></td>
     <td><p>Nilai yang lebih tinggi untuk ` <code translate="no">refine_k</code> ` dapat meningkatkan recall dan akurasi, tetapi juga akan meningkatkan waktu pencarian dan penggunaan sumber daya. Nilai 1 berarti proses penyempurnaan hanya mempertimbangkan K hasil teratas awal.</p></td>
   </tr>
</table>
