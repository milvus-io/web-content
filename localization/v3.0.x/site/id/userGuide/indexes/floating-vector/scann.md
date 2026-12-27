---
id: scann.md
title: SCANN
summary: >-
  Didukung oleh pustaka ScaNN dari Google, indeks SCANN di Milvus dirancang
  untuk mengatasi tantangan penskalaan pencarian kesamaan vektor, dengan
  mencapai keseimbangan antara kecepatan dan akurasi, bahkan pada kumpulan data
  besar yang biasanya menjadi tantangan bagi sebagian besar algoritma pencarian.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Didukung oleh pustaka <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> dari Google, indeks " <code translate="no">SCANN</code> " di Milvus dirancang untuk mengatasi tantangan penskalaan pencarian kesamaan vektor, dengan menyeimbangkan kecepatan dan akurasi, bahkan pada kumpulan data besar yang biasanya menjadi tantangan bagi sebagian besar algoritma pencarian.</p>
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
    </button></h2><p>ScaNN dikembangkan untuk mengatasi salah satu tantangan terbesar dalam pencarian vektor: menemukan vektor yang paling relevan secara efisien di ruang berdimensi tinggi, bahkan saat dataset semakin besar dan kompleks. Arsitekturnya membagi proses pencarian vektor menjadi beberapa tahap yang berbeda:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Partisi</strong>: Membagi dataset menjadi kluster. Metode ini mempersempit ruang pencarian dengan hanya berfokus pada subset data yang relevan, alih-alih memindai seluruh dataset, sehingga menghemat waktu dan sumber daya pemrosesan. ScaNN sering menggunakan algoritma pengelompokan, seperti <a href="https://zilliz.com/blog/k-means-clustering">k-means</a>, untuk mengidentifikasi kluster, yang memungkinkannya melakukan pencarian kesamaan secara lebih efisien.</p></li>
<li><p><strong>Kuantisasi</strong>: ScaNN menerapkan proses kuantisasi yang dikenal sebagai <a href="https://arxiv.org/abs/1908.10396">kuantisasi vektor anisotropik</a> setelah partisi. Kuantisasi tradisional berfokus pada meminimalkan jarak keseluruhan antara vektor asli dan vektor terkompresi, yang tidak ideal untuk tugas seperti <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">Pencarian Produk Dalam Maksimum (MIPS)</a>, di mana kemiripan ditentukan oleh produk dalam vektor, bukan jarak langsung. Sebaliknya, kuantisasi anisotropik memprioritaskan pelestarian komponen paralel antar vektor, atau bagian-bagian yang paling penting untuk menghitung hasil kali dalam yang akurat. Pendekatan ini memungkinkan ScaNN mempertahankan akurasi MIPS yang tinggi dengan menyelaraskan vektor-vektor terkompresi secara cermat dengan kueri, sehingga memungkinkan pencarian kesamaan yang lebih cepat dan lebih tepat.</p></li>
<li><p><strong>Penilaian Ulang</strong>: Fase penilaian ulang merupakan langkah terakhir, di mana ScaNN menyempurnakan hasil pencarian dari tahap partisi dan kuantisasi. Penilaian ulang ini menerapkan perhitungan produk dalam yang presisi pada vektor-vektor kandidat teratas, memastikan hasil akhir sangat akurat. Penilaian ulang sangat penting dalam mesin rekomendasi berkecepatan tinggi atau aplikasi pencarian gambar di mana penyaringan dan pengelompokan awal berfungsi sebagai lapisan kasar, dan tahap akhir memastikan bahwa hanya hasil yang paling relevan yang dikembalikan kepada pengguna.</p></li>
</ol>
<p>Kinerja <code translate="no">SCANN</code> dikendalikan oleh dua parameter utama yang memungkinkan Anda menyempurnakan keseimbangan antara kecepatan dan akurasi:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Mengontrol apakah data vektor asli disimpan bersama dengan representasi yang telah dikuantisasi. Mengaktifkan parameter ini meningkatkan akurasi selama re-ranking tetapi meningkatkan kebutuhan penyimpanan.</p></li>
<li><p><code translate="no">reorder_k</code>: Menentukan berapa banyak kandidat yang disaring selama fase pemeringkatan ulang akhir. Nilai yang lebih tinggi meningkatkan akurasi tetapi menambah latensi pencarian.</p></li>
</ul>
<p>Untuk panduan terperinci mengenai pengoptimalan parameter ini untuk kasus penggunaan spesifik Anda, lihat <a href="/docs/id/scann.md#Index-params">Parameter indeks</a>.</p>
<h2 id="Build-index" class="common-anchor-header">Buat indeks<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Untuk membuat indeks " <code translate="no">SCANN</code> " pada bidang vektor di Milvus, gunakan metode ` <code translate="no">add_index()</code> `, dengan menentukan ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>`, dan parameter tambahan untuk indeks tersebut.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi ini:</p>
<ul>
<li><p><code translate="no">index_type</code>: Jenis indeks yang akan dibuat. Dalam contoh ini, tetapkan nilainya ke ` <code translate="no">SCANN</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Metode yang digunakan untuk menghitung jarak antar vektor. Nilai yang didukung meliputi <code translate="no">COSINE</code>, <code translate="no">L2</code>, dan <code translate="no">IP</code>. Untuk detailnya, lihat <a href="/docs/id/metric.md">Jenis Metrik</a>.</p></li>
<li><p><code translate="no">params</code>: Opsi konfigurasi tambahan untuk membangun indeks.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Apakah data vektor asli akan disimpan bersama dengan representasi kuantisasi.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang parameter pembuatan yang tersedia untuk indeks <code translate="no">SCANN</code>, lihat <a href="/docs/id/scann.md#Index-building-params">Parameter Pembuatan Indeks</a>.</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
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
<li><code translate="no">reorder_k</code>: Jumlah kandidat yang akan disaring selama fase penentuan peringkat ulang.</li>
<li><code translate="no">nprobe</code>: Jumlah kluster yang akan dicari.</li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang parameter pencarian yang tersedia untuk indeks <code translate="no">SCANN</code>, lihat <a href="/docs/id/scann.md#Index-specific-search-params">Parameter pencarian khusus indeks</a>.</p></li>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">params</code> saat <a href="/docs/id/scann.md#Build-index">membuat indeks</a>.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Jumlah unit kluster</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Nilai <em>nlist</em> yang lebih tinggi meningkatkan efisiensi pemangkasan dan biasanya mempercepat pencarian kasar, tetapi partisi bisa menjadi terlalu kecil, yang dapat mengurangi recall; nilai <em>nlist</em> yang lebih rendah memindai kluster yang lebih besar, meningkatkan recall tetapi memperlambat pencarian.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Apakah akan menggunakan SuperKMeans, implementasi k-means yang dioptimalkan, untuk melatih kuantizer kasar berbasis IVF yang menciptakan partisi " <code translate="no">nlist</code> " selama proses pembuatan indeks.</p></td>
     <td><p><strong>Jenis</strong>: Boolean</p><p><strong>Rentang</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Nilai default</strong>: <code translate="no">true</code></p></td>
     <td><p>Dalam kebanyakan kasus, pertahankan nilai default <code translate="no">true</code>. Ketika dimensi vektor di bawah 32, pembuatan indeks secara otomatis beralih ke pengelompokan k-means standar terlepas dari pengaturan ini.</p><p>Atur ke <code translate="no">false</code> hanya jika Anda perlu mereproduksi perilaku pelatihan versi Milvus sebelumnya atau mengamati masalah pelatihan dengan pengaturan default.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Apakah akan menyimpan data vektor asli bersama dengan representasi kuantisasi. Jika diaktifkan, hal ini memungkinkan perhitungan kemiripan yang lebih akurat selama fase pemeringkatan ulang dengan menggunakan vektor asli, bukan aproksimasi kuantisasi.</p></td>
     <td><p><strong>Tipe</strong>: Boolean</p><p><strong>Rentang</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Nilai default</strong>: <code translate="no">true</code></p></td>
     <td><p>Atur ke ` <code translate="no">true</code> ` untuk <strong>akurasi pencarian yang lebih tinggi</strong> dan ketika ruang penyimpanan bukan menjadi masalah utama. Data vektor asli memungkinkan perhitungan kesamaan yang lebih presisi selama re-ranking.</p><p>Atur ke <code translate="no">false</code> untuk <strong>mengurangi beban penyimpanan</strong> dan penggunaan memori, terutama untuk dataset besar. Namun, hal ini dapat mengakibatkan akurasi pencarian yang sedikit lebih rendah karena fase re-ranking akan menggunakan vektor yang dikuantisasi.</p><p><strong>Disarankan</strong>: Gunakan ` <code translate="no">true</code> ` untuk aplikasi produksi di mana akurasi sangat penting.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>Dimensi setiap subruang pada tahap kuantisasi. Jumlah subkuantizer sama dengan dimensi vektor dibagi dengan ` <code translate="no">sub_dim</code>`. Dimensi vektor (<em>dim</em>) harus merupakan kelipatan dari ` <code translate="no">sub_dim</code>`; jika tidak, pembuatan indeks akan gagal.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat</p><p><strong>Rentang</strong>: [1, 65536]</p><p><strong>Nilai default</strong>: <code translate="no">2</code></p></td>
     <td><p>Dalam kebanyakan kasus, pertahankan nilai default <code translate="no">2</code>. Nilai <code translate="no">sub_dim</code> yang lebih besar menghasilkan jumlah subkuantisator yang lebih sedikit, yang mengurangi ukuran indeks dan akurasi pencarian; nilai <code translate="no">sub_dim</code> yang lebih kecil meningkatkan granularitas kuantisasi dengan mengorbankan ukuran indeks yang lebih besar dan kecepatan pencarian yang lebih lambat.</p><p>Pastikan dimensi vektor merupakan kelipatan dari <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>Secara default, SCANN melatih kuantizer kasar berbasis IVF yang membuat partisi <code translate="no">nlist</code> menggunakan <strong>SuperKMeans</strong>, sebuah implementasi k-means yang dioptimalkan (<code translate="no">use_super_kmeans</code> secara default menggunakan <code translate="no">true</code>). Ketika dimensi vektor di bawah 32, pembuatan indeks secara otomatis beralih ke pengelompokan k-means standar. Untuk menonaktifkan SuperKMeans, atur ` <code translate="no">use_super_kmeans</code> ` menjadi ` <code translate="no">false</code> ` di file ` <code translate="no">params</code>` saat pembuatan indeks.</p>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">search_params.params</code> saat <a href="/docs/id/scann.md#Search-on-index">melakukan pencarian pada indeks</a>.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Mengontrol jumlah vektor kandidat yang disempurnakan selama fase pemeringkatan ulang. Parameter ini menentukan berapa banyak kandidat teratas dari tahap partisi dan kuantisasi awal yang dievaluasi ulang menggunakan perhitungan kesamaan yang lebih akurat. Jika tidak diatur, <code translate="no">reorder_k</code> secara default akan <em>menggunakan batas</em> (jumlah hasil TopK yang diminta).</p></td>
     <td><p><strong>Tipe</strong>: Bilangan Bulat</p><p><strong>Rentang</strong>: [1, <em>int_max</em>]</p><p><strong>Nilai default</strong>: <em>limit</em></p></td>
     <td><p>Nilai ` <code translate="no">reorder_k</code> ` yang lebih besar umumnya menghasilkan <strong>akurasi pencarian yang lebih tinggi</strong> karena lebih banyak kandidat dipertimbangkan selama fase penyempurnaan akhir. Namun, hal ini juga <strong>meningkatkan waktu pencarian</strong> akibat perhitungan tambahan.</p><p>Nilainya harus lebih besar dari atau sama dengan <em>limit</em>; jika tidak, pencarian akan menghasilkan kesalahan.</p><p>Pertimbangkan untuk meningkatkan nilai ` <code translate="no">reorder_k</code> ` ketika mencapai tingkat recall yang tinggi menjadi prioritas utama dan kecepatan pencarian bukanlah masalah utama. Titik awal yang baik adalah 2-5 kali nilai ` <code translate="no">limit</code> ` yang diinginkan (jumlah hasil TopK yang akan dikembalikan).</p><p>Pertimbangkan untuk menurunkan nilai ` <code translate="no">reorder_k</code> ` guna memprioritaskan kecepatan pencarian yang lebih tinggi, terutama dalam skenario di mana penurunan akurasi yang sedikit dapat diterima.</p><p>Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [<em>batas</em>, <em>batas</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Jumlah kluster yang akan dicari untuk kandidat.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat</p><p><strong>Rentang</strong>: [1, <em>nlist</em>]</p><p><strong>Nilai default</strong>: <code translate="no">8</code></p></td>
     <td><p>Nilai yang lebih tinggi memungkinkan lebih banyak kluster untuk dicari, sehingga meningkatkan recall dengan memperluas cakupan pencarian, tetapi dengan konsekuensi meningkatnya latensi kueri.</p><p>Atur ` <code translate="no">nprobe</code> ` secara proporsional dengan ` <code translate="no">nlist</code> ` untuk menyeimbangkan kecepatan dan akurasi.</p><p>Dalam kebanyakan kasus, kami menyarankan Anda untuk menetapkan nilai dalam rentang ini: [1, nlist].</p></td>
   </tr>
</table>
