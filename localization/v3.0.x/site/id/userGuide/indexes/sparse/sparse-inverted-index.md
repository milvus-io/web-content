---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  Indeks SPARSE_INVERTED_INDEX adalah jenis indeks yang digunakan oleh Milvus
  untuk menyimpan dan mencari vektor langka secara efisien. Jenis indeks ini
  memanfaatkan prinsip-prinsip pengindeksan terbalik untuk menciptakan struktur
  pencarian yang sangat efisien bagi data langka.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>Indeks <code translate="no">SPARSE_INVERTED_INDEX</code> adalah jenis indeks yang digunakan oleh Milvus untuk menyimpan dan mencari vektor spars secara efisien. Indeks ini membangun struktur terbalik berdasarkan dimensi yang tidak nol dalam vektor spars. Anda dapat menggunakan indeks ini untuk pencarian teks lengkap BM25 dan untuk pencarian embedding spars berdasarkan hasil kali dalam.</p>
<p>Untuk informasi lebih lanjut mengenai bidang vektor spars, jenis metrik, dan pencarian teks lengkap, lihat <a href="/docs/id/sparse_vector.md">Vektor Spars</a>, <a href="/docs/id/metric.md">Jenis Metrik</a>, dan <a href="/docs/id/full-text-search.md">Pencarian Teks Lengkap</a>.</p>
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
    </button></h2><p>Untuk membuat indeks " <code translate="no">SPARSE_INVERTED_INDEX</code> " pada bidang vektor langka di Milvus, gunakan metode ` <code translate="no">add_index()</code> ` dan tentukan parameter ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>`, serta parameter indeks.</p>
<p>Untuk pencarian teks lengkap BM25, buat indeks pada bidang vektor langka yang dihasilkan oleh fungsi BM25. Tetapkan ` <code translate="no">metric_type</code> ` ke ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Untuk pencarian embedding spars, buat indeks pada bidang vektor spars yang menyimpan vektor spars yang dihasilkan secara eksternal. Tetapkan ` <code translate="no">metric_type</code> ` ke ` <code translate="no">IP</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Dalam konfigurasi di atas:</p>
<ul>
<li><p><code translate="no">index_type</code>: Jenis indeks yang akan dibuat. Atur nilai ini ke <code translate="no">SPARSE_INVERTED_INDEX</code>.</p></li>
<li><p><code translate="no">metric_type</code>: Metrik yang digunakan untuk menghitung kemiripan antar vektor spars. Nilai yang valid:</p>
<ul>
<li><p><code translate="no">BM25</code>: Menggunakan penilaian relevansi BM25 untuk pencarian teks lengkap.</p></li>
<li><p><code translate="no">IP</code> (Inner Product): Mengukur kemiripan vektor langka menggunakan hasil kali titik.</p></li>
</ul>
<p>Untuk detailnya, lihat <a href="/docs/id/metric.md">Jenis Metrik</a> dan <a href="/docs/id/full-text-search.md">Pencarian Teks Lengkap</a>.</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: Algoritma yang digunakan untuk membangun dan melakukan kueri pada indeks. Nilai yang valid:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Pemrosesan kueri Document-at-a-Time MaxScore. Ini adalah pengaturan default untuk <code translate="no">BM25</code>. Untuk informasi latar belakang, lihat <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">Evaluasi Kueri: Strategi dan Optimalisasi</a>.</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Pemrosesan kueri WAND (Document-at-a-Time). Algoritma ini cocok untuk nilai topK yang lebih kecil atau kueri yang lebih pendek. Untuk informasi latar belakang, lihat <a href="https://dl.acm.org/doi/10.1145/956863.956944">Evaluasi Kueri yang Efisien menggunakan Proses Pencarian Dua Tingkat</a>.</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Pemrosesan kueri Basic Term-at-a-Time. Gunakan opsi ini sebagai patokan atau saat Anda memerlukan penilaian skor yang beradaptasi secara dinamis dengan statistik koleksi global, seperti panjang dokumen rata-rata.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Pemrosesan kueri MaxScore dengan metadata skor maksimum tingkat blok. Untuk informasi latar belakang, lihat " <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Pencarian Dokumen Top-k yang Lebih Cepat Menggunakan Indeks Block-Max</a>".</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Pemrosesan kueri WAND dengan metadata skor maksimum tingkat blok. Untuk informasi latar belakang, lihat " <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Pencarian Dokumen Top-k yang Lebih Cepat Menggunakan Indeks Block-Max</a>".</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Indeks terbalik yang jarang (sparse) berdasarkan jendela ID dokumen tetap, dengan akselerasi SIMD untuk pencarian. Ini adalah pengaturan default untuk <code translate="no">IP</code>. Untuk detailnya, lihat <a href="https://arxiv.org/abs/2509.08395">makalah SINDI</a>.</p></li>
</ul>
<p>Jika Anda tidak menentukan <code translate="no">inverted_index_algo</code>, Milvus akan memilih algoritma default berdasarkan <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> untuk <code translate="no">BM25</code>, dan <code translate="no">SINDI</code> untuk <code translate="no">IP</code>.</p>
<p>Untuk mempelajari lebih lanjut mengenai parameter pembuatan indeks yang tersedia untuk indeks <code translate="no">SPARSE_INVERTED_INDEX</code>, lihat <a href="/docs/id/sparse-inverted-index.md#Index-building-params">Parameter Pembuatan Indeks</a>.</p></li>
</ul>
<p>Setelah parameter indeks dikonfigurasi, Anda dapat membuat indeks dengan menggunakan metode ` <code translate="no">create_index()</code> ` secara langsung atau dengan meneruskan parameter indeks ke metode ` <code translate="no">create_collection</code> `. Untuk detailnya, lihat <a href="/docs/id/create-collection.md">Buat Koleksi</a>.</p>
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
<p>Untuk pencarian teks lengkap BM25, gunakan teks mentah sebagai kueri. Milvus mengubah teks kueri menjadi vektor spars melalui fungsi BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Untuk pencarian embedding spars, gunakan kamus vektor spars sebagai vektor kueri.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>Secara default, Milvus menggunakan algoritma pencarian yang dikonfigurasi untuk indeks tersebut.</p>
<p>Untuk mempelajari lebih lanjut tentang parameter pencarian yang tersedia untuk indeks " <code translate="no">SPARSE_INVERTED_INDEX</code> ", lihat <a href="/docs/id/sparse-inverted-index.md#Index-specific-search-params">Parameter pencarian khusus indeks</a>.</p>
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
    </button></h2><p>Bagian ini memberikan gambaran umum tentang parameter yang digunakan untuk membangun indeks dan melakukan pencarian pada indeks tersebut.</p>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">params</code> saat <a href="/docs/id/sparse-inverted-index.md#Build-index">membuat indeks</a>.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>Algoritma yang digunakan untuk membuat dan melakukan kueri pada indeks. Algoritma ini menentukan cara indeks memproses kueri.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Nilai default: <code translate="no">"DAAT_MAXSCORE"</code> untuk <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> untuk <code translate="no">IP</code>.</p></td>
     <td><p>Gunakan <code translate="no">"DAAT_MAXSCORE"</code> untuk beban kerja pencarian teks lengkap BM25 dengan nilai k tinggi atau kueri dengan banyak istilah.</p><p>Gunakan <code translate="no">"DAAT_WAND"</code> untuk beban kerja BM25 dengan nilai k kecil atau kueri pendek.</p><p>Gunakan <code translate="no">"TAAT_NAIVE"</code> sebagai patokan, atau saat Anda memerlukan penyesuaian skor secara dinamis berdasarkan statistik koleksi global seperti panjang dokumen rata-rata.</p><p>Gunakan <code translate="no">"BLOCK_MAX_MAXSCORE"</code> atau <code translate="no">"BLOCK_MAX_WAND"</code> untuk menggunakan metadata skor maksimum tingkat blok guna pemangkasan kueri.</p><p>Gunakan <code translate="no">"SINDI"</code> untuk pencarian embedding yang jarang dengan <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Mengontrol presisi penyimpanan nilai daftar posting di indeks. Tipe dengan presisi lebih rendah mengurangi penggunaan memori dan mempercepat pencarian, mungkin dengan mengorbankan tingkat recall. Tipe yang dipilih disimpan di indeks dan dipulihkan secara otomatis saat dimuat.</p></td>
     <td><p>Untuk ` <code translate="no">IP</code>`: ` <code translate="no">fp16</code> ` (default), ` <code translate="no">fp32</code>`, <code translate="no">e5m7</code></p><p>Untuk <code translate="no">BM25</code>: <code translate="no">u16</code> (default), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> adalah alias dari <code translate="no">u4_lut_u12</code>. Untuk detailnya, lihat [catatan kuantisasi](#Quantization-quant_type).</p></td>
     <td><p>Gunakan pengaturan default kecuali jika Anda perlu menyesuaikan keseimbangan antara memori dan presisi.</p><p>Untuk <code translate="no">IP</code>, gunakan <code translate="no">fp32</code> untuk mengembalikan penilaian presisi penuh, atau <code translate="no">e5m7</code> untuk jejak memori terkecil (memerlukan SINDI dengan <code translate="no">sindi_window_size</code> 4096, versi mesin indeks 11 atau lebih baru, dan tanpa codec blok).</p><p>Untuk <code translate="no">BM25</code>, <code translate="no">u8</code> memerlukan indeks SINDI yang disegel (mesin indeks versi 11 atau yang lebih baru); <code translate="no">auto</code> memilih <code translate="no">u8</code> atau <code translate="no">u16</code> untuk indeks SINDI yang disegel berdasarkan <code translate="no">bm25_u8_max_overflow_ratio</code>, dan <code translate="no">u16</code> untuk indeks lainnya.</p><p>Tipe LUT U4 memerlukan indeks SINDI BM25 yang disegel, dibangun tanpa penyempurnaan dan tanpa codec blok (<code translate="no">u4_lut_u12</code> membatasi <code translate="no">sindi_window_size</code> hingga 4096; <code translate="no">u4_lut_u16</code> mengizinkan hingga 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>Codec yang digunakan untuk mengompres daftar posting pada algoritma non-SINDI. Indeks SINDI menggunakan pengkodean berbasis jendela sendiri, dan nilai-nilai <code translate="no">quant_type</code> <code translate="no">e5m7</code> serta U4 LUT secara eksplisit mensyaratkan agar parameter ini dibiarkan tidak diatur.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Nilai default: <code translate="no">block_adaptive</code> pada versi mesin indeks 11 atau yang lebih baru; <code translate="no">block_streamvbyte</code> pada mesin yang lebih lama.</p></td>
     <td><p>Biarkan tidak diatur kecuali Anda memerlukan codec tertentu. <code translate="no">block_adaptive</code> umumnya menawarkan keseimbangan terbaik antara kompresi dan kecepatan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Ukuran blok yang digunakan oleh algoritma block-max <code translate="no">BLOCK_MAX_MAXSCORE</code> dan <code translate="no">BLOCK_MAX_WAND</code>. Berlaku hanya jika <code translate="no">inverted_index_algo</code> adalah salah satu dari dua nilai ini.</p></td>
     <td><p>Rentang: [1, 2147483647]</p><p>Nilai default: 128</p></td>
     <td><p>Blok yang lebih kecil memungkinkan pemangkasan kueri yang lebih terperinci dengan mengorbankan ukuran indeks yang lebih besar. Pertahankan nilai default kecuali jika pengujian kinerja pada beban kerja Anda menunjukkan sebaliknya.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Ukuran jendela ID dokumen yang digunakan oleh algoritma SINDI. Berlaku hanya jika <code translate="no">inverted_index_algo</code> adalah <code translate="no">SINDI</code>.</p></td>
     <td><p>Rentang: [1024, 65535]</p><p>Nilai default: 4096</p></td>
     <td><p>Jendela yang lebih kecil meningkatkan granularitas pemangkasan dan kecepatan pencarian, tetapi meningkatkan ukuran indeks; jendela yang lebih besar melakukan hal sebaliknya. Pertahankan nilai default kecuali jika pengujian kinerja menunjukkan sebaliknya. " <code translate="no">e5m7</code> " mengharuskan nilai ini menjadi 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Membuat indeks IP SINDI dengan dukungan penyempurnaan kueri penuh, yang memungkinkan pemeringkatan ulang kandidat kasar secara akurat pada saat pencarian melalui <code translate="no">refine_k</code> dan <code translate="no">refine_query_mass_percentage</code>. Hanya berlaku untuk indeks SINDI pada bidang <code translate="no">IP</code> dengan kuantisasi <code translate="no">fp16</code> atau <code translate="no">e5m7</code>. Memerlukan versi mesin indeks 11 atau yang lebih baru. Tersedia mulai Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Nilai default: <code translate="no">false</code></p></td>
     <td><p>Atur ke ` <code translate="no">true</code> ` jika pencarian IP sparse memerlukan recall yang lebih tinggi dan Anda dapat menanggung waktu pembuatan serta memori tambahan. Pencarian pada indeks yang disempurnakan tidak dapat mengatur ` <code translate="no">drop_ratio_search</code>`; sesuaikan ` <code translate="no">refine_k</code> ` dan ` <code translate="no">refine_query_mass_percentage</code> ` untuk mengontrol penyempurnaan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Mengurutkan ulang dokumen dalam indeks SINDI yang disegel untuk meningkatkan lokalitas data dan pemangkasan kueri. Hasil pencarian mempertahankan ID baris asli. Hanya berlaku untuk indeks SINDI yang disegel (diabaikan saat data masih bertambah). Memerlukan versi mesin indeks 11 atau yang lebih baru. Tersedia mulai Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (default), <code translate="no">bp_kmeans</code> (biseksi rekursif dengan peningkatan kinerja BP dan k-means)</p></td>
     <td><p>Gunakan <code translate="no">bp_kmeans</code> untuk koleksi besar yang sebagian besar statis di mana kecepatan pencarian SINDI menjadi faktor penting. Fitur ini menambah waktu pembuatan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Eksperimental.</b> Mengaktifkan batas skor lokal jendela untuk indeks SINDI yang disegel; batas tersebut dihitung ulang saat dimuat menggunakan penilai yang digunakan. Berlaku untuk indeks SINDI yang disegel dengan kuantisasi <code translate="no">IP</code> (<code translate="no">fp16</code>) atau <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Memerlukan versi mesin indeks 10 atau yang lebih baru. Tersedia mulai Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Nilai default: <code translate="no">false</code></p></td>
     <td><p>Biarkan " <code translate="no">false</code>". Opsi ini masih dalam tahap percobaan: aktifkan hanya jika hasil pengujian kinerja atau panduan dukungan menunjukkan manfaat bagi beban kerja Anda.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Ketika BM25 <code translate="no">quant_type</code> di <code translate="no">auto</code>, rasio maksimum posting overflow di atas mana indeks memilih <code translate="no">u16</code> alih-alih <code translate="no">u8</code>. Berlaku hanya untuk indeks BM25 dengan <code translate="no">quant_type</code> diatur ke <code translate="no">auto</code>. Tersedia mulai Milvus 3.0.3.</p></td>
     <td><p>Rentang: [0, 1]</p><p>Nilai default: 0,0001 (0,01%)</p></td>
     <td><p>Naikkan nilai ini untuk lebih sering menggunakan " <code translate="no">u16</code> " (penilaian yang lebih aman, penggunaan memori lebih besar); turunkan nilainya untuk lebih sering menggunakan " <code translate="no">u8</code>".</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Mengontrol saturasi frekuensi istilah untuk penilaian BM25. Parameter ini hanya berlaku jika <code translate="no">metric_type</code> adalah <code translate="no">BM25</code>.</p></td>
     <td><p>Rentang yang disarankan: [1,2; 2,0]</p><p>Nilai default: 1,2</p></td>
     <td><p>Tingkatkan nilai ini untuk memberikan bobot yang lebih besar pada frekuensi istilah dalam peringkat dokumen.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Mengontrol kekuatan normalisasi panjang dokumen untuk penilaian BM25. Parameter ini hanya berlaku jika <code translate="no">metric_type</code> adalah <code translate="no">BM25</code>.</p></td>
     <td><p>Rentang: [0, 1]</p><p>Nilai default: 0,75</p></td>
     <td><p>Gunakan nilai yang lebih tinggi untuk menerapkan normalisasi panjang yang lebih kuat. Gunakan nilai yang lebih rendah untuk mengurangi pengaruh panjang dokumen terhadap peringkat.</p></td>
   </tr>
</table>
<p><strong>Parameter yang sudah tidak digunakan lagi</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Tidak digunakan lagi. Milvus menerima parameter ini demi kompatibilitas mundur, tetapi parameter ini tidak lagi memengaruhi cara indeks spars dibangun. Gunakan <code translate="no">drop_ratio_search</code> untuk mengurangi noise saat melakukan kueri.</p></li>
<li><p><code translate="no">refine_factor</code>: Pengali bilangan bulat warisan dipertahankan demi kompatibilitas. Pencarian indeks langka saat ini tidak menggunakan parameter ini; penyempurnaan SINDI dikendalikan oleh <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Kuantisasi (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus menyimpan nilai daftar posting dari indeks spars di presisi yang dapat dikonfigurasi. Tipe presisi yang lebih rendah mengurangi penggunaan memori dan meningkatkan kecepatan pencarian, mungkin dengan mengorbankan recall:</p>
<ul>
<li><p><strong>Bidang IP</strong>: <code translate="no">fp16</code> (default), <code translate="no">fp32</code>, dan <code translate="no">e5m7</code>. Gunakan <code translate="no">fp32</code> saat Anda memerlukan penilaian produk dalam presisi penuh, atau <code translate="no">e5m7</code> saat memori menjadi pertimbangan utama. <code translate="no">e5m7</code> memerlukan algoritma SINDI dengan <code translate="no">sindi_window_size</code> 4096, versi mesin indeks 11 atau yang lebih baru, dan tanpa codec blok.</p></li>
<li><p><strong>Kolom BM25</strong>: <code translate="no">u16</code> (default), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, dan <code translate="no">auto</code>. <code translate="no">u8</code> dan tipe U4 LUT memerlukan indeks SINDI yang disegel pada versi mesin indeks 11 atau yang lebih baru; <code translate="no">auto</code> akan diarahkan ke <code translate="no">u8</code> atau <code translate="no">u16</code> untuk indeks SINDI yang disegel (berdasarkan <code translate="no">bm25_u8_max_overflow_ratio</code>) dan ke <code translate="no">u16</code> untuk indeks lainnya.</p></li>
</ul>
<p>Jenis kuantisasi konkret disimpan dalam indeks dan dipulihkan secara otomatis saat indeks dimuat, sehingga Anda tidak perlu mengulanginya saat pemuatan.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Kompresi daftar posting (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Untuk algoritma non-SINDI, daftar posting dikompresi dengan codec blok: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, atau <code translate="no">block_adaptive</code>. Pada versi mesin indeks 11 atau yang lebih baru, nilai defaultnya adalah <code translate="no">block_adaptive</code>; mesin yang lebih lama menggunakan nilai default <code translate="no">block_streamvbyte</code>. Indeks SINDI menggunakan pengkodean berbasis jendela sendiri, dan jenis kuantisasi <code translate="no">e5m7</code> serta U4 LUT secara eksplisit mengharuskan parameter ini tidak diatur. Dalam kebanyakan kasus, Anda tidak perlu mengatur parameter ini.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Penyesuaian SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (algoritma default untuk <code translate="no">IP</code>) mengelompokkan ID dokumen ke dalam jendela berukuran tetap, yang memungkinkan penilaian yang dipercepat SIMD dan pemangkasan tingkat jendela. Parameter yang paling mungkin Anda sesuaikan adalah:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: mengontrol keseimbangan antara tingkat detail pemangkasan (jendela yang lebih kecil) dan ukuran indeks (jendela yang lebih besar). Nilai default 4096 cocok untuk sebagian besar beban kerja.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: mengurutkan ulang dokumen di dalam indeks SINDI yang disegel untuk meningkatkan lokalitas dan pemangkasan. Gunakan ` <code translate="no">bp_kmeans</code> ` pada koleksi besar yang sebagian besar statis.</p></li>
<li><p><code translate="no">refine</code>: mengaktifkan penyempurnaan kueri penuh untuk indeks SINDI IP. Bangun dengan " <code translate="no">refine</code> " disetel ke " <code translate="no">true</code> " dan sesuaikan " <code translate="no">refine_k</code> " serta " <code translate="no">refine_query_mass_percentage</code> " pada saat pencarian untuk meningkatkan recall.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> dan <code translate="no">sindi_bm25_filter_threshold</code>: batasan saat pencarian pada fraksi lintasan lokal jendela dari penyaringan awal posting SINDI. Biarkan pengaturan default kecuali hasil pengujian kinerja menunjukkan sebaliknya.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> adalah opsi waktu kompilasi eksperimental untuk indeks SINDI yang disegel dan dinonaktifkan secara default.</p>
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
    </button></h3><p>Tabel berikut mencantumkan parameter yang dapat dikonfigurasi di <code translate="no">search_params.params</code> saat <a href="/docs/id/sparse-inverted-index.md#Search-on-index">melakukan pencarian pada indeks</a>.</p>
<table>
   <tr>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>Proporsi nilai terkecil yang akan diabaikan selama pencarian, yang membantu mengurangi gangguan.</p></td>
     <td><p>Rentang: [0,0; 1,0) (misalnya, 0,2 akan mengabaikan 20% nilai terkecil)</p></td>
     <td><p>Sesuaikan parameter ini berdasarkan tingkat sparsitas dan tingkat noise dari vektor kueri Anda.</p><p>Parameter ini mengontrol proporsi nilai-nilai dengan magnitudo rendah yang diabaikan selama pencarian. Meningkatkan nilai ini (misalnya, menjadi <code translate="no">0.2</code>) dapat mengurangi noise dan memfokuskan pencarian pada komponen yang lebih signifikan, yang mungkin meningkatkan presisi dan efisiensi. Namun, mengabaikan lebih banyak nilai juga dapat mengurangi recall dengan mengesampingkan sinyal yang berpotensi relevan. Pilih nilai yang menyeimbangkan recall dan akurasi untuk beban kerja Anda.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Mengganti algoritma pemrosesan kueri yang digunakan saat pencarian. Secara default, pencarian mewarisi algoritma yang digunakan saat indeks dibuat.</p></td>
     <td><p><code translate="no">INHERIT</code> (default), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>Biarkan tidak diatur dalam kebanyakan kasus. Indeks SINDI hanya mendukung <code translate="no">SINDI</code> atau <code translate="no">INHERIT</code>; indeks lain tidak dapat menggunakan <code translate="no">SINDI</code> saat pencarian.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Menyesuaikan skor maksimum per dimensi yang disimpan dalam cache di indeks, yang mengontrol seberapa agresif algoritma pemrosesan kueri menyaring kandidat.</p></td>
     <td><p>Rentang: [0,5; 1,3]</p><p>Nilai default: 1,05</p></td>
     <td><p>Nilai di atas 1,0 melakukan pemangkasan secara kurang agresif (recall yang lebih aman, kecepatan lebih rendah); nilai di bawah 1,0 melakukan pemangkasan secara lebih agresif. Biarkan nilai default kecuali jika pengujian kinerja menunjukkan sebaliknya.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Jumlah efektif minimum entri kueri non-nol (NNZ) di mana jalur penilaian MaxScore jendela massal digunakan. Tersedia mulai Milvus 3.0.3.</p></td>
     <td><p>Rentang: [0, 2147483647]</p><p>Nilai default: 20</p></td>
     <td><p>Biarkan nilai default.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Fraksi lintasan lokal jendela maksimum untuk penyaringan awal posting IP SINDI. Mengatur nilai ini ke <code translate="no">0</code> akan menonaktifkan penyaringan awal. Hanya berlaku jika indeks menggunakan SINDI dengan <code translate="no">IP</code>. Tersedia mulai Milvus 3.0.5.</p></td>
     <td><p>Rentang: [0, 1]</p><p>Nilai default: 1/512 (≈ 0,002)</p></td>
     <td><p>Biarkan nilai default. Nilai yang lebih rendah membuat penyaringan awal lebih agresif, mengorbankan recall demi kecepatan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Fraksi lolos jendela lokal maksimum untuk pra-penyaringan posting SINDI BM25. Mengatur ini ke <code translate="no">0</code> akan menonaktifkan pra-filter. Berlaku hanya jika indeks menggunakan SINDI dengan <code translate="no">BM25</code>. Tersedia mulai Milvus 3.0.5.</p></td>
     <td><p>Rentang: [0, 1]</p><p>Nilai default: 1/64 (≈ 0,0156)</p></td>
     <td><p>Biarkan nilai default. Nilai yang lebih rendah membuat penyaringan awal lebih agresif, mengorbankan recall demi kecepatan.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Pengganda untuk kumpulan kandidat kasar yang digunakan oleh penyempurnaan SINDI: ukuran kumpulan adalah <code translate="no">ceil(k × refine_k)</code>. Hanya berlaku pada indeks yang dibangun dengan <code translate="no">refine</code> yang disetel ke <code translate="no">true</code>; pencarian pada indeks semacam itu tidak dapat mengatur <code translate="no">drop_ratio_search</code>. Hanya mendukung pencarian top-k (pencarian rentang dan iterator memerlukan nilai default). Tersedia mulai Milvus 3.0.5.</p></td>
     <td><p>Rentang: [1.0, +∞)</p><p>Nilai default: 1.0</p></td>
     <td><p>Tingkatkan (misalnya, 2.0–5.0) untuk meningkatkan recall pada indeks yang telah disempurnakan dengan mengorbankan latensi pencarian.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Fraksi bobot kueri yang dipertahankan pada fase kasar penyempurnaan SINDI, diterapkan pada dimensi yang diindeks. Hanya berlaku pada indeks yang dibangun dengan ` <code translate="no">refine</code> ` diatur ke ` <code translate="no">true</code>`. Hanya mendukung pencarian top-k (pencarian rentang dan iterator memerlukan nilai default). Tersedia mulai Milvus 3.0.5.</p></td>
     <td><p>Rentang: (0, 1]</p><p>Nilai default: 1.0</p></td>
     <td><p>Kurangi nilainya di bawah 1,0 agar fase kasar lebih efisien pada kueri yang sangat panjang; pertahankan nilai 1,0 kecuali jika penurunan recall dapat diterima.</p></td>
   </tr>
</table>
