---
id: index.md
related_key: index
summary: Mekanisme indeks di Milvus.
title: Indeks Dalam Memori
---
<h1 id="In-memory-Index" class="common-anchor-header">Indeks Dalam Memori<button data-href="#In-memory-Index" class="anchor-icon" translate="no">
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
    </button></h1><div class="alert warning">
<p>Halaman ini sudah tidak digunakan lagi. Untuk konten terbaru, silakan lihat <a href="/docs/id/index-explained.md">Penjelasan Indeks</a>.</p>
</div>
<p>Topik ini mencantumkan berbagai jenis indeks dalam memori yang didukung oleh Milvus, skenario yang paling sesuai untuk masing-masing jenis, serta parameter yang dapat dikonfigurasi pengguna untuk meningkatkan kinerja pencarian. Untuk indeks pada disk, lihat <strong><a href="/docs/id/disk_index.md">Indeks pada Disk</a></strong>.</p>
<p>Pengindeksan adalah proses pengorganisasian data secara efisien, dan berperan penting dalam membuat pencarian kesamaan menjadi berguna dengan secara drastis mempercepat kueri yang memakan waktu pada kumpulan data besar.</p>
<p>Untuk meningkatkan kinerja kueri, Anda dapat <a href="/docs/id/index-vector-fields.md">menentukan jenis indeks</a> untuk setiap bidang vektor.</p>
<div class="alert note">
Saat ini, bidang vektor hanya mendukung satu jenis indeks. Milvus secara otomatis menghapus indeks lama saat mengganti jenis indeks.
</div>
<h2 id="ANNS-vector-indexes" class="common-anchor-header">Indeks vektor ANNS<button data-href="#ANNS-vector-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>Sebagian besar jenis indeks vektor yang didukung oleh Milvus menggunakan algoritma pencarian tetangga terdekat aproksimatif (ANNS). Dibandingkan dengan pencarian akurat, yang biasanya sangat memakan waktu, ide inti ANNS tidak lagi terbatas pada pengembalian hasil yang paling akurat, tetapi hanya mencari tetangga dari target. ANNS meningkatkan efisiensi pencarian dengan mengorbankan akurasi dalam kisaran yang dapat diterima.</p>
<p>Berdasarkan metode implementasinya, indeks vektor ANNS dapat dikategorikan menjadi empat jenis: Berbasis Pohon, Berbasis Grafik, Berbasis Hash, dan Berbasis Kuantisasi.</p>
<h2 id="Indexes-supported-in-Milvus" class="common-anchor-header">Indeks yang didukung di Milvus<button data-href="#Indexes-supported-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus mendukung berbagai jenis indeks, yang dikategorikan berdasarkan jenis embedding vektor yang ditangani: <strong>embedding floating-point</strong> (juga dikenal sebagai vektor floating-point atau vektor padat), <strong>embedding biner</strong> (juga dikenal sebagai vektor biner), dan <strong>embedding spars</strong> (juga dikenal sebagai vektor spars).</p>
<div class="filter">
 <a href="#floating">Embedding floating-point</a>
 <a href="#binary"> Embedding biner</a>
 <a href="#sparse"> Embedding spars</a>
</div>
<div class="filter-floating">
<h3 id="Indexes-for-floating-point-embeddings" class="common-anchor-header">Indeks untuk embedding floating-point<button data-href="#Indexes-for-floating-point-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Untuk embedding floating-point (vektor) berdimensi 128, ruang penyimpanan yang dibutuhkan adalah 128 * ukuran float = 512 byte. <a href="/docs/id/metric.md">Metrik jarak</a> yang digunakan untuk embedding floating-point adalah jarak Euklides (<code translate="no">L2</code>) dan produk dalam (<code translate="no">IP</code>).</p>
<p>Jenis-jenis indeks ini meliputi <code translate="no">FLAT</code>, <code translate="no">IVF_FLAT</code>, <code translate="no">IVF_PQ</code>, <code translate="no">IVF_SQ8</code>, <code translate="no">HNSW</code>, <code translate="no">HNSW_SQ</code>, <code translate="no">HNSW_PQ</code>, <code translate="no">HNSW_PRQ</code>, dan <code translate="no">SCANN</code> untuk pencarian ANN berbasis CPU.</p>
</div>
<div class="filter-binary">
<h3 id="Indexes-for-binary-embeddings" class="common-anchor-header">Indeks untuk embedding biner<button data-href="#Indexes-for-binary-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Untuk embedding biner berdimensi 128, ruang penyimpanan yang dibutuhkan adalah 128 / 8 = 16 byte. Metrik jarak yang digunakan untuk embedding biner adalah <code translate="no">JACCARD</code> dan <code translate="no">HAMMING</code>.</p>
<p>Jenis indeks ini mencakup <code translate="no">BIN_FLAT</code> dan <code translate="no">BIN_IVF_FLAT</code>.</p>
</div>
<div class="filter-sparse">
<h3 id="Indexes-for-sparse-embeddings" class="common-anchor-header">Indeks untuk embedding spars<button data-href="#Indexes-for-sparse-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>Indeks untuk embedding spars hanya mendukung metrik <code translate="no">IP</code> dan <code translate="no">BM25</code> (untuk pencarian teks lengkap).</p>
<p>Jenis indeks yang didukung untuk embedding spars: <code translate="no">SPARSE_INVERTED_INDEX</code>.</p>
<div class="alert note">
<p>Mulai Milvus 2.5.4 dan seterusnya, <code translate="no">SPARSE_WAND</code> tidak lagi direkomendasikan. Sebagai gantinya, disarankan untuk menggunakan <code translate="no">&quot;inverted_index_algo&quot;: &quot;DAAT_WAND&quot;</code> agar tetap setara sekaligus menjaga kompatibilitas. Untuk informasi lebih lanjut, lihat <a href="/docs/id/sparse_vector.md#Set-Index-Parameters">Vektor Jarang</a>.</p>
</div>
</div>
<div class="filter-floating table-wrapper">
<table id="floating">
<thead>
  <tr>
    <th>Indeks yang didukung</th>
    <th>Klasifikasi</th>
    <th>Skenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>FLAT</td>
    <td>N/A</td>
    <td>
      <ul>
        <li>Kumpulan data yang relatif kecil</li>
        <li>Membutuhkan tingkat recall 100%</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_FLAT</td>
    <td>N/A</td>
    <td>
      <ul>
        <li>Kueri berkecepatan tinggi</li>
        <li>Membutuhkan tingkat recall setinggi mungkin</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_SQ8</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Pencarian berkecepatan sangat tinggi</li>
        <li>Sumber daya memori terbatas</li>
        <li>Menerima sedikit kompromi pada tingkat recall</li>
      </ul>
    </td>
  </tr>  
  <tr>
    <td>IVF_PQ</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Pencarian berkecepatan tinggi</li>
        <li>Sumber daya memori terbatas</li>
        <li>Menerima sedikit kompromi dalam tingkat recall</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW</td>
    <td>Indeks berbasis graf</td>
    <td>
      <ul>
        <li>Pencarian berkecepatan sangat tinggi</li>
        <li>Membutuhkan tingkat recall setinggi mungkin</li>
        <li>Sumber daya memori yang besar</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW_SQ</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Kueri berkecepatan sangat tinggi</li>
        <li>Sumber daya memori terbatas</li>
        <li>Menerima sedikit kompromi pada tingkat recall</li>
      </ul>
    </td>
  </tr>
    <tr>
    <td>HNSW_PQ</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Kecepatan kueri sedang</li>
        <li>Sumber daya memori sangat terbatas</li>
        <li>Menerima sedikit kompromi dalam tingkat recall</li>
      </ul>
    </td>
  </tr>
    </tr>
    <tr>
    <td>HNSW_PRQ</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Kecepatan kueri sedang</li>
        <li>Sumber daya memori sangat terbatas</li>
        <li>Menerima sedikit kompromi dalam tingkat recall</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>SCANN</td>
    <td>Indeks berbasis kuantisasi</td>
    <td>
      <ul>
        <li>Kueri berkecepatan sangat tinggi</li>
        <li>Membutuhkan tingkat recall setinggi mungkin</li>
        <li>Sumber daya memori yang besar</li>
      </ul>
    </td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-binary table-wrapper">
<table id="binary">
<thead>
  <tr>
    <th>Indeks yang didukung</th>
    <th>Klasifikasi</th>
    <th>Skenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>BIN_FLAT</td>
    <td>Indeks berbasis kuantisasi</td>
    <td><ul>
      <li>Bergantung pada kumpulan data yang relatif kecil.</li>
      <li>Memerlukan akurasi yang sempurna.</li>
      <li>Tidak ada kompresi yang diterapkan.</li>
      <li>Menjamin hasil pencarian yang tepat.</li>
    </ul></td>
  </tr>
  <tr>
    <td>BIN_IVF_FLAT</td>
    <td>Indeks berbasis kuantisasi</td>
    <td><ul>
      <li>Kueri berkecepatan tinggi</li>
      <li>Membutuhkan tingkat recall setinggi mungkin</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-sparse table-wrapper">
<table id="sparse">
<thead>
  <tr>
    <th>Indeks yang didukung</th>
    <th>Klasifikasi</th>
    <th>Skenario</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>SPARSE_INVERTED_INDEX</td>
    <td>Indeks terbalik</td>
    <td><ul>
      <li>Bergantung pada kumpulan data yang relatif kecil.</li>
      <li>Membutuhkan tingkat recall 100%.</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-floating">
<h3 id="FLAT" class="common-anchor-header">FLAT<button data-href="#FLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Untuk aplikasi pencarian kesamaan vektor yang memerlukan akurasi sempurna dan bergantung pada kumpulan data yang relatif kecil (skala jutaan), indeks FLAT merupakan pilihan yang tepat. FLAT tidak mengompresi vektor, dan merupakan satu-satunya indeks yang dapat menjamin hasil pencarian yang tepat. Hasil dari FLAT juga dapat digunakan sebagai titik perbandingan untuk hasil yang dihasilkan oleh indeks lain yang memiliki tingkat recall kurang dari 100%.</p>
<p>FLAT akurat karena menggunakan pendekatan pencarian yang menyeluruh, yang berarti untuk setiap kueri, input target dibandingkan dengan setiap kumpulan vektor dalam kumpulan data. Hal ini menjadikan FLAT sebagai indeks paling lambat dalam daftar kami, dan kurang cocok untuk melakukan kueri terhadap data vektor dalam jumlah besar. Tidak ada parameter yang diperlukan untuk indeks FLAT di Milvus, dan penggunaannya tidak memerlukan pembuatan indeks tambahan.</p>
<ul>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[Opsional] Metrik jarak yang dipilih.</td><td>Lihat <a href="/docs/id/metric.md">Metrik yang Didukung</a>.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT membagi data vektor menjadi unit kluster yang di <code translate="no">nlist</code>, lalu membandingkan jarak antara vektor masukan target dan pusat setiap kluster. Tergantung pada jumlah kluster yang diatur sistem untuk di-query (<code translate="no">nprobe</code>), hasil pencarian kesamaan dikembalikan berdasarkan perbandingan antara masukan target dan vektor-vektor dalam kluster yang paling mirip saja — sehingga secara drastis mengurangi waktu query.</p>
<p>Dengan menyesuaikan <code translate="no">nprobe</code>, keseimbangan ideal antara akurasi dan kecepatan dapat ditemukan untuk skenario tertentu. Hasil dari <a href="https://zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">uji kinerja IVF_FLAT</a> menunjukkan bahwa waktu kueri meningkat tajam seiring dengan meningkatnya jumlah vektor input target (<code translate="no">nq</code>) dan jumlah kluster yang akan dicari (<code translate="no">nprobe</code>).</p>
<p>IVF_FLAT adalah indeks IVF yang paling dasar, dan data terenkode yang disimpan di setiap unit konsisten dengan data aslinya.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Jumlah unit kluster</td><td>[1, 65536]</td><td>128</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<ul>
<li><p>Pencarian umum</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Jumlah unit yang akan dicari</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Pencarian rentang</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Jumlah maksimum bucket yang tidak mengembalikan hasil pencarian apa pun.<br/>Ini adalah parameter pencarian rentang dan menghentikan proses pencarian saat jumlah bucket kosong berturut-turut mencapai nilai yang ditentukan.<br/>Meningkatkan nilai ini dapat meningkatkan tingkat recall dengan mengorbankan waktu pencarian yang lebih lama.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_FLAT tidak melakukan kompresi apa pun, sehingga file indeks yang dihasilkannya memiliki ukuran yang kira-kira sama dengan data vektor mentah asli yang belum diindeks. Misalnya, jika dataset SIFT 1B asli berukuran 476 GB, file indeks IVF_FLAT-nya akan sedikit lebih kecil (~470 GB). Memuat semua berkas indeks ke dalam memori akan menghabiskan ruang penyimpanan sebesar 470 GB.</p>
<p>Ketika sumber daya penyimpanan disk, CPU, atau memori GPU terbatas, IVF_SQ8 merupakan pilihan yang lebih baik daripada IVF_FLAT. Jenis indeks ini dapat mengonversi setiap nilai FLOAT (4 byte) menjadi UINT8 (1 byte) dengan melakukan Kuantisasi Skalar (SQ). Hal ini mengurangi penggunaan ruang penyimpanan, CPU, dan memori GPU sebesar 70–75%. Untuk dataset 1B SIFT, berkas indeks IVF_SQ8 hanya memerlukan ruang penyimpanan sebesar 140 GB.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Jumlah unit klaster</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<ul>
<li><p>Pencarian umum</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Jumlah unit yang akan dicari</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Pencarian rentang</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Jumlah maksimum bucket yang tidak mengembalikan hasil pencarian apa pun.<br/>Ini adalah parameter pencarian rentang dan menghentikan proses pencarian saat jumlah bucket kosong berturut-turut mencapai nilai yang ditentukan.<br/>Meningkatkan nilai ini dapat meningkatkan tingkat recall dengan mengorbankan waktu pencarian yang lebih lama.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">PQ</code> (Kuantisasi Produk) secara merata mendekomposisi ruang vektor dimensi tinggi asli menjadi hasil kali kartesian dari <code translate="no">m</code> ruang vektor dimensi rendah, lalu mengkuantisasi ruang vektor dimensi rendah yang telah didekomposisi tersebut. Alih-alih menghitung jarak antara vektor target dan pusat semua unit, kuantisasi produk memungkinkan perhitungan jarak antara vektor target dan pusat pengelompokan setiap ruang berdimensi rendah serta secara signifikan mengurangi kompleksitas waktu dan kompleksitas ruang algoritma.</p>
<p>IVF_PQ melakukan pengelompokan indeks IVF sebelum mengkuantisasi hasil kali vektor. Ukuran berkas indeksnya bahkan lebih kecil daripada IVF_SQ8, namun hal ini juga menyebabkan penurunan akurasi selama pencarian vektor.</p>
<div class="alert note">
<p>Parameter pembuatan indeks dan parameter pencarian bervariasi sesuai dengan distribusi Milvus. Pilih distribusi Milvus Anda terlebih dahulu.</p>
</div>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Jumlah unit kluster</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">m</code></td><td>Jumlah faktor kuantisasi produk</td><td><code translate="no">dim mod m == 0</code></td></tr>
<tr><td><code translate="no">nbits</code></td><td>[Opsional] Jumlah bit tempat setiap vektor dimensi rendah disimpan.</td><td>[1, 24] (8 secara default)</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<ul>
<li><p>Pencarian umum</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Jumlah unit yang akan dicari</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Pencarian rentang</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Jumlah maksimum bucket yang tidak mengembalikan hasil pencarian apa pun.<br/>Ini adalah parameter pencarian rentang dan menghentikan proses pencarian saat jumlah bucket kosong berturut-turut mencapai nilai yang ditentukan.<br/>Meningkatkan nilai ini dapat meningkatkan tingkat recall dengan mengorbankan waktu pencarian yang lebih lama.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h3><p>ScaNN (Scalable Nearest Neighbors) mirip dengan IVF_PQ dalam hal pengelompokan vektor dan kuantisasi produk. Perbedaan keduanya terletak pada detail implementasi kuantisasi produk dan penggunaan SIMD (Single-Instruction / Multi-data) untuk perhitungan yang efisien.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Jumlah unit klaster</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">with_raw_data</code></td><td>Apakah data mentah akan disertakan dalam indeks</td><td><code translate="no">True</code> atau <code translate="no">False</code>. Nilai defaultnya adalah <code translate="no">True</code>.</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>Tidak seperti IVF_PQ, nilai default berlaku untuk <code translate="no">m</code> dan <code translate="no">nbits</code> demi kinerja yang dioptimalkan.</p>
  </div>
</li>
<li><p>Parameter pencarian</p>
<ul>
<li><p>Pencarian umum</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Jumlah unit yang akan dicari</td><td>[1, nlist]</td><td></td></tr>
<tr><td><code translate="no">reorder_k</code></td><td>Jumlah unit kandidat yang akan ditanyakan</td><td>[<code translate="no">top_k</code>, ∞]</td><td><code translate="no">top_k</code></td></tr>
</tbody>
</table>
</li>
<li><p>Pencarian rentang</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Jumlah maksimum bucket yang tidak mengembalikan hasil pencarian apa pun.<br/>Ini adalah parameter pencarian rentang dan menghentikan proses pencarian saat jumlah bucket kosong berturut-turut mencapai nilai yang ditentukan.<br/>Meningkatkan nilai ini dapat meningkatkan tingkat recall dengan mengorbankan waktu pencarian yang lebih lama.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
<h3 id="HNSW" class="common-anchor-header">HNSW<button data-href="#HNSW" class="anchor-icon" translate="no">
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
    </button></h3><p>HNSW (Hierarchical Navigable Small World Graph) adalah algoritma pengindeksan berbasis graf. Algoritma ini membangun struktur navigasi berlapis-lapis untuk sebuah gambar sesuai dengan aturan tertentu. Dalam struktur ini, lapisan atas lebih jarang dan jarak antar node lebih jauh; sedangkan lapisan bawah lebih padat dan jarak antar node lebih dekat. Pencarian dimulai dari lapisan paling atas, menemukan simpul terdekat dengan target di lapisan ini, lalu masuk ke lapisan berikutnya untuk memulai pencarian berikutnya. Setelah beberapa iterasi, algoritma ini dapat dengan cepat mendekati posisi target.</p>
<p>Untuk meningkatkan kinerja, HNSW membatasi derajat maksimum simpul pada setiap lapisan graf menjadi <code translate="no">M</code>. Selain itu, Anda dapat menggunakan <code translate="no">efConstruction</code> (saat membangun indeks) atau <code translate="no">ef</code> (saat mencari target) untuk menentukan rentang pencarian.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M menentukan jumlah maksimum koneksi keluar dalam graf. Nilai M yang lebih tinggi menghasilkan akurasi/waktu eksekusi yang lebih tinggi pada nilai ef/efConstruction yang tetap.</td><td>[2, 2048]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction mengontrol keseimbangan antara kecepatan pencarian indeks dan kecepatan pembuatan indeks. Meningkatkan parameter efConstruction dapat meningkatkan kualitas indeks, tetapi juga cenderung memperpanjang waktu pengindeksan.</td><td>[1, int_max]</td><td>Tidak ada</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter yang mengontrol keseimbangan antara waktu kueri dan akurasi. Nilai <code translate="no">ef</code> yang lebih tinggi menghasilkan pencarian yang lebih akurat namun lebih lambat.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Tidak ada</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWSQ" class="common-anchor-header">HNSW_SQ<button data-href="#HNSWSQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Kuantisasi Skalar (SQ) adalah teknik yang digunakan untuk mendiskritisasi data bilangan floating-point menjadi himpunan nilai diskrit yang terbatas berdasarkan besarannya. Misalnya, <strong>SQ6</strong> mewakili kuantisasi ke (2^6 = 64) nilai diskrit, di mana setiap bilangan floating-point dikodekan menggunakan 6 bit. Demikian pula, <strong>SQ8</strong> mengkuantisasi data menjadi (2^8 = 256) nilai diskrit, dengan setiap bilangan floating-point direpresentasikan oleh 8 bit. Kuantisasi ini mengurangi penggunaan memori sambil mempertahankan struktur esensial data untuk pemrosesan yang efisien.</p>
<p>Dikombinasikan dengan SQ, HNSW_SQ menawarkan keseimbangan yang dapat dikontrol antara ukuran indeks dan akurasi, sekaligus mempertahankan kinerja kueri per detik (QPS) yang tinggi. Dibandingkan dengan HNSW standar, hal ini mengakibatkan sedikit peningkatan waktu pembuatan indeks.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M menentukan jumlah maksimum koneksi keluar dalam graf. Nilai M yang lebih tinggi menghasilkan akurasi/waktu eksekusi yang lebih tinggi pada nilai ef/efConstruction yang tetap.</td><td>[2, 2048]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction mengontrol keseimbangan antara kecepatan pencarian indeks dan kecepatan pembuatan indeks. Meningkatkan parameter efConstruction dapat meningkatkan kualitas indeks, tetapi juga cenderung memperpanjang waktu pengindeksan.</td><td>[1, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">sq_type</code></td><td>Jenis kuantisator skalar.</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code></td><td><code translate="no">SQ8</code></td></tr>
<tr><td><code translate="no">refine</code></td><td>Apakah data yang telah disempurnakan disimpan selama proses pembuatan indeks.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Tipe data indeks penyempurnaan.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Tidak ada</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter yang mengontrol keseimbangan antara waktu kueri dan akurasi. Nilai <code translate="no">ef</code> yang lebih tinggi menghasilkan pencarian yang lebih akurat namun lebih lambat.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Faktor pembesaran refine dibandingkan dengan <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPQ" class="common-anchor-header">HNSW_PQ<button data-href="#HNSWPQ" class="anchor-icon" translate="no">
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
    </button></h3><p>Ide dasar PQ adalah membagi vektor menjadi <code translate="no">m</code> subvektor, di mana masing-masing akan menemukan 2^{<em>nbits</em>} pusat kluster berdasarkan k-means, dan setiap subvektor akan memilih pusat kluster terdekat sebagai perkiraan subvektornya. Kemudian, kami mencatat semua pusat kluster, sehingga setiap subvektor dapat dikodekan sebagai ` <code translate="no">nbits</code>`, dan vektor mengambang dengan panjang ` <code translate="no">dim</code> ` dapat dikodekan sebagai <em>`m ⋅ nbits</em> ` bit.</p>
<p>Dikombinasikan dengan PQ, HNSW_PQ menawarkan keseimbangan yang dapat dikontrol antara ukuran indeks dan akurasi, tetapi memiliki nilai QPS yang lebih rendah dan tingkat recall yang lebih tinggi daripada HNSW_SQ untuk tingkat kompresi yang sama. Dibandingkan dengan HNSW_SQ, proses pembuatan indeksnya memakan waktu lebih lama.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M menentukan jumlah maksimum koneksi keluar dalam graf. Nilai M yang lebih tinggi menghasilkan akurasi/waktu eksekusi yang lebih tinggi pada nilai ef/efConstruction yang tetap.</td><td>[2, 2048]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction mengontrol keseimbangan antara kecepatan pencarian indeks dan kecepatan pembuatan indeks. Meningkatkan parameter efConstruction dapat meningkatkan kualitas indeks, tetapi juga cenderung memperpanjang waktu pengindeksan.</td><td>[1, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">m</code></td><td>Jumlah kelompok sub-vektor untuk membagi vektor tersebut.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>Jumlah bit yang digunakan untuk mengkuantisasi setiap kelompok sub-vektor.</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">refine</code></td><td>Apakah data yang telah disempurnakan disimpan selama proses pembuatan indeks.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Tipe data indeks yang disempurnakan.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Tidak ada</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter yang mengontrol keseimbangan antara waktu kueri dan akurasi. Nilai <code translate="no">ef</code> yang lebih tinggi menghasilkan pencarian yang lebih akurat namun lebih lambat.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Faktor pembesaran refine dibandingkan dengan <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="HNSWPRQ" class="common-anchor-header">HNSW_PRQ<button data-href="#HNSWPRQ" class="anchor-icon" translate="no">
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
    </button></h3><p>PRQ mirip dengan PQ, dan juga membagi vektor menjadi <code translate="no">m</code> kelompok. Setiap sub-vektor akan dikodekan sebagai <code translate="no">nbits</code>. Setelah menyelesaikan kuantisasi pq, metode ini akan menghitung residu antara vektor dan vektor yang telah dikuantisasi pq, lalu menerapkan kuantisasi pq pada vektor residu tersebut. Sebanyak <code translate="no">nrq</code> kuantisasi pq lengkap akan dilakukan, sehingga vektor floating-point dengan panjang <code translate="no">dim</code> akan dikodekan sebagai <em>m ⋅ nbits ⋅ nrq</em> bits.</p>
<p>Dikombinasikan dengan Product Residual Quantizer (PRQ), HNSW_PRQ menawarkan tradeoff yang lebih tinggi dan dapat dikontrol antara ukuran indeks dan akurasi. Algoritma ini memiliki nilai QPS yang hampir setara dan tingkat recall yang lebih tinggi daripada HNSW_PQ untuk tingkat kompresi yang sama. Dibandingkan dengan HNSW_PQ, waktu yang dibutuhkan untuk membangun indeks mungkin meningkat beberapa kali lipat.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M menentukan jumlah maksimum koneksi keluar dalam graf. Nilai M yang lebih tinggi menghasilkan akurasi/waktu eksekusi yang lebih tinggi pada nilai ef/efConstruction yang tetap.</td><td>[2, 2048]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction mengontrol keseimbangan antara kecepatan pencarian indeks dan kecepatan pembuatan indeks. Meningkatkan parameter efConstruction dapat meningkatkan kualitas indeks, tetapi juga cenderung memperpanjang waktu pengindeksan.</td><td>[1, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">m</code></td><td>Jumlah kelompok sub-vektor untuk membagi vektor tersebut.</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>Jumlah bit yang digunakan untuk mengkuantisasi setiap kelompok sub-vektor.</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">nrq</code></td><td>Jumlah subkuantisator residual.</td><td>[1, 16]</td><td>2</td></tr>
<tr><td><code translate="no">refine</code></td><td>Apakah data yang telah disempurnakan disimpan selama proses pembuatan indeks.</td><td><code translate="no">true</code>, <code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>Tipe data indeks yang disempurnakan.</td><td><code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code></td><td>Tidak ada</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>Parameter yang mengontrol keseimbangan antara waktu kueri dan akurasi. Nilai <code translate="no">ef</code> yang lebih tinggi menghasilkan pencarian yang lebih akurat namun lebih lambat.</td><td>[<code translate="no">top_k</code>, int_max]</td><td>Tidak ada</td></tr>
<tr><td><code translate="no">refine_k</code></td><td>Faktor pembesaran refine dibandingkan dengan <em>k</em>.</td><td>[1, <em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<div class="filter-binary">
<h3 id="BINFLAT" class="common-anchor-header">BIN_FLAT<button data-href="#BINFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Indeks ini persis sama dengan FLAT, kecuali bahwa indeks ini hanya dapat digunakan untuk embedding biner.</p>
<p>Untuk aplikasi pencarian kesamaan vektor yang membutuhkan akurasi sempurna dan bergantung pada dataset yang relatif kecil (skala jutaan), indeks BIN_FLAT merupakan pilihan yang tepat. BIN_FLAT tidak mengompresi vektor, dan merupakan satu-satunya indeks yang dapat menjamin hasil pencarian yang tepat. Hasil dari BIN_FLAT juga dapat digunakan sebagai titik perbandingan untuk hasil yang dihasilkan oleh indeks lain yang memiliki recall kurang dari 100%.</p>
<p>BIN_FLAT akurat karena menggunakan pendekatan pencarian yang menyeluruh, yang berarti untuk setiap kueri, input target dibandingkan dengan vektor-vektor dalam dataset. Hal ini menjadikan BIN_FLAT sebagai indeks paling lambat dalam daftar kami, dan kurang cocok untuk melakukan kueri pada data vektor berskala besar. Tidak ada parameter untuk indeks BIN_FLAT di Milvus, dan penggunaannya tidak memerlukan pelatihan data atau penyimpanan tambahan.</p>
<ul>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[Opsional] Metrik jarak yang dipilih.</td><td>Lihat <a href="/docs/id/metric.md">Metrik yang Didukung</a>.</td></tr>
</tbody>
</table>
</li>
</ul>
<h3 id="BINIVFFLAT" class="common-anchor-header">BIN_IVF_FLAT<button data-href="#BINIVFFLAT" class="anchor-icon" translate="no">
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
    </button></h3><p>Indeks ini persis sama dengan IVF_FLAT, kecuali bahwa indeks ini hanya dapat digunakan untuk embedding biner.</p>
<p>BIN_IVF_FLAT membagi data vektor menjadi <code translate="no">nlist</code> unit kluster, lalu membandingkan jarak antara vektor masukan target dan pusat masing-masing kluster. Bergantung pada jumlah klaster yang ditetapkan sistem untuk di-query (<code translate="no">nprobe</code>), hasil pencarian kesamaan dikembalikan berdasarkan perbandingan antara input target dan vektor-vektor di klaster yang paling mirip saja — sehingga waktu query berkurang drastis.</p>
<p>Dengan menyesuaikan <code translate="no">nprobe</code>, keseimbangan ideal antara akurasi dan kecepatan dapat ditemukan untuk skenario tertentu. Waktu kueri meningkat tajam seiring dengan meningkatnya jumlah vektor input target (<code translate="no">nq</code>) dan jumlah kluster yang akan dicari (<code translate="no">nprobe</code>).</p>
<p>BIN_IVF_FLAT adalah indeks BIN_IVF yang paling dasar, dan data terenkode yang disimpan di setiap unit konsisten dengan data aslinya.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>Jumlah unit klaster</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>Parameter pencarian</p>
<ul>
<li><p>Pencarian umum</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>Jumlah unit yang akan dicari</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>Pencarian rentang</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th><th>Nilai Default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>Jumlah maksimum bucket yang tidak mengembalikan hasil pencarian apa pun.<br/>Ini adalah parameter pencarian rentang dan menghentikan proses pencarian saat jumlah bucket kosong berturut-turut mencapai nilai yang ditentukan.<br/>Meningkatkan nilai ini dapat meningkatkan tingkat recall dengan mengorbankan waktu pencarian yang lebih lama.</td><td>[1, 65535]</td><td>2</td></tr>
</tbody>
</table>
</li>
</ul></li>
</ul>
</div>
<div class="filter-sparse">
<h3 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h3><p>Setiap dimensi menyimpan daftar vektor yang memiliki nilai tidak nol pada dimensi tersebut. Selama pencarian, Milvus mengiterasi setiap dimensi dari vektor kueri dan menghitung skor untuk vektor yang memiliki nilai tidak nol pada dimensi-dimensi tersebut.</p>
<ul>
<li><p>Parameter pembuatan indeks</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">inverted_index_algo</code></td><td>Algoritma yang digunakan untuk membangun dan melakukan kueri pada indeks. Untuk detailnya, lihat <a href="/docs/id/sparse_vector.md#Set-Index-Parameters">Vektor Sparse</a>.</td><td><code translate="no">DAAT_MAXSCORE</code> (default), <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code></td></tr>
<tr><td><code translate="no">bm25_k1</code></td><td>Mengontrol saturasi frekuensi istilah. Nilai yang lebih tinggi meningkatkan bobot frekuensi istilah dalam peringkat dokumen.</td><td>[1,2; 2,0]</td></tr>
<tr><td><code translate="no">bm25_b</code></td><td>Mengontrol sejauh mana panjang dokumen dinormalisasi. Nilai defaultnya adalah 0,75.</td><td>[0, 1]</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>Parameter ` <code translate="no">drop_ratio_build</code> ` sudah tidak direkomendasikan sejak Milvus v2.5.4; parameter ini masih dapat diterima selama proses pembuatan indeks, tetapi tidak akan lagi memiliki efek nyata pada indeks.</p>
  </div>
</li>
<li><p>Parameter pencarian</p>
<table>
<thead>
<tr><th>Parameter</th><th>Deskripsi</th><th>Rentang</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">drop_ratio_search</code></td><td>Proporsi nilai vektor kecil yang dikecualikan selama proses pencarian. Opsi ini memungkinkan penyempurnaan proses pencarian dengan menentukan rasio nilai terkecil dalam vektor kueri yang akan diabaikan. Hal ini membantu menyeimbangkan presisi dan kinerja pencarian. Semakin kecil nilai yang ditetapkan untuk ` <code translate="no">drop_ratio_search</code>`, semakin kecil pula kontribusi nilai-nilai kecil tersebut terhadap skor akhir. Dengan mengabaikan beberapa nilai kecil, kinerja pencarian dapat ditingkatkan dengan dampak minimal terhadap akurasi.</td><td>[0, 1]</td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<h2 id="FAQ" class="common-anchor-header">Pertanyaan Umum<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><p><details>
<summary><font color="#4fc4f9">Apa perbedaan antara indeks FLAT dan indeks IVF_FLAT?</font></summary></p>
<p>Indeks IVF_FLAT membagi ruang vektor menjadi <code translate="no">nlist</code> kluster. Jika Anda mempertahankan nilai default <code translate="no">nlist</code> sebesar 16.384, Milvus akan membandingkan jarak antara vektor target dan pusat dari semua 16.384 kluster untuk mendapatkan <code translate="no">nprobe</code> kluster terdekat. Kemudian Milvus membandingkan jarak antara vektor target dan vektor-vektor dalam kluster yang dipilih untuk mendapatkan vektor-vektor terdekat. Berbeda dengan IVF_FLAT, FLAT secara langsung membandingkan jarak antara vektor target dan setiap vektor.
</p>
<p>
Oleh karena itu, ketika jumlah total vektor kira-kira sama deng <code translate="no">nlist</code>, IVF_FLAT dan FLAT memiliki sedikit perbedaan dalam hal perhitungan yang diperlukan dan kinerja pencarian. Namun, seiring bertambahnya jumlah vektor menjadi dua kali, tiga kali, atau n kali lipat dari <code translate="no">nlist</code>, indeks IVF_FLAT mulai menunjukkan keunggulan yang semakin besar.
</p>
<p>
Lihat <a href="https://medium.com/unstructured-data-service/how-to-choose-an-index-in-milvus-4f3d15259212">Cara Memilih Indeks di Milvus</a> untuk informasi lebih lanjut.
</p>
</details>
<h2 id="Whats-next" class="common-anchor-header">Langkah Selanjutnya<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><ul>
<li>Pelajari lebih lanjut tentang <a href="/docs/id/metric.md">Metrik Kesamaan</a> yang didukung di Milvus.</li>
</ul>
