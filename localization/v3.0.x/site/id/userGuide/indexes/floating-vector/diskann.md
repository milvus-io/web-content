---
id: diskann.md
title: DISKANN
summary: >-
  Dalam skenario berskala besar, di mana kumpulan data dapat mencakup miliaran
  atau bahkan triliunan vektor, metode pengindeksan dalam memori standar
  (misalnya, HNSW, IVF_FLAT) sering kali tidak mampu mengimbangi kebutuhan
  tersebut akibat keterbatasan memori. DISKANN menawarkan pendekatan berbasis
  disk yang mengatasi tantangan ini dengan tetap mempertahankan akurasi dan
  kecepatan pencarian yang tinggi ketika ukuran kumpulan data melebihi kapasitas
  RAM yang tersedia.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Dalam skenario berskala besar, di mana kumpulan data dapat mencakup miliaran atau bahkan triliunan vektor, metode pengindeksan dalam memori standar (misalnya, <a href="/docs/id/hnsw.md">HNSW</a>, <a href="/docs/id/ivf-flat.md">IVF_FLAT</a>) seringkali tidak mampu mengimbangi kebutuhan tersebut akibat keterbatasan memori. <strong>DISKANN</strong> menawarkan pendekatan berbasis disk yang mengatasi tantangan ini dengan tetap mempertahankan akurasi dan kecepatan pencarian yang tinggi ketika ukuran kumpulan data melebihi kapasitas RAM yang tersedia.</p>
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
    </button></h2><p><strong>DISKANN</strong> menggabungkan dua teknik utama untuk pencarian vektor yang efisien:</p>
<ul>
<li><p><strong>Vamana Graph</strong> – Indeks <strong>berbasis disk</strong> dan <strong>graf</strong> yang menghubungkan titik data (atau vektor) untuk navigasi yang efisien selama pencarian.</p></li>
<li><p><strong>Kuantisasi Produk (PQ)</strong> – Metode kompresi <strong>dalam memori</strong> yang mengurangi ukuran vektor, sehingga memungkinkan perhitungan jarak perkiraan yang cepat antar vektor. Sejak Milvus v3.0.6, Anda juga dapat memilih RaBitQ untuk kode navigasi dalam memori ini; lihat <a href="/docs/id/diskann.md#RaBitQ-navigation-codes">kode navigasi RaBitQ</a>.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Pembuatan indeks<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Grafik Vamana</h4><p>Grafik Vamana merupakan inti dari strategi berbasis disk DISKANN. Grafik ini dapat menangani kumpulan data yang sangat besar karena tidak perlu sepenuhnya berada di memori selama atau setelah pembuatan.</p>
<p>Gambar berikut menunjukkan bagaimana grafik Vamana dibangun.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Koneksi acak awal:</strong> Setiap titik data (vektor) direpresentasikan sebagai simpul dalam grafik. Simpul-simpul ini pada awalnya terhubung secara acak, membentuk jaringan yang padat. Biasanya, sebuah simpul dimulai dengan sekitar 500 tepi (atau koneksi) untuk konektivitas yang luas.</p></li>
<li><p><strong>Penyempurnaan untuk efisiensi:</strong> Grafik acak awal menjalani proses optimisasi agar lebih efisien untuk pencarian. Hal ini melibatkan dua langkah utama:</p>
<ul>
<li><p><strong>Pemangkasan tepi yang berlebihan:</strong> Algoritma membuang koneksi yang tidak diperlukan berdasarkan jarak antar simpul. Langkah ini memprioritaskan tepi yang berkualitas lebih tinggi.</p>
<p>Parameter ` <code translate="no">max_degree</code> ` membatasi jumlah maksimum tepi per simpul. Nilai ` <code translate="no">max_degree</code> ` yang lebih tinggi menghasilkan graf yang lebih padat, berpotensi menemukan tetangga yang lebih relevan (recall lebih tinggi), tetapi juga meningkatkan penggunaan memori dan waktu pencarian.</p></li>
<li><p><strong>Menambahkan jalan pintas strategis:</strong> Vamana memperkenalkan tepi jarak jauh, yang menghubungkan titik-titik data yang berjauhan di ruang vektor. Jalan pintas ini memungkinkan pencarian melompati graf dengan cepat, melewati simpul-simpul perantara, dan secara signifikan mempercepat navigasi.</p>
<p>Parameter ` <code translate="no">search_list_size</code> ` menentukan cakupan proses penyempurnaan graf. Nilai ` <code translate="no">search_list_size</code> ` yang lebih tinggi memperluas pencarian tetangga selama proses konstruksi dan dapat meningkatkan akurasi akhir, namun juga meningkatkan waktu pembuatan indeks.</p></li>
</ul></li>
</ol>
<p>Untuk mempelajari lebih lanjut tentang penyetelan parameter, lihat <a href="/docs/id/diskann.md#DISKANN-params">DISKANN params</a>.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN menggunakan <strong>PQ</strong> untuk mengompres vektor berdimensi tinggi menjadi representasi yang lebih kecil (<strong>kode PQ</strong>), yang disimpan dalam memori untuk perhitungan jarak perkiraan yang cepat.</p>
<p>Parameter ` <code translate="no">pq_code_budget_gb_ratio</code> ` mengatur jejak memori yang dialokasikan untuk menyimpan kode-kode PQ ini. Parameter ini mewakili rasio antara ukuran total vektor (dalam gigabyte) dan ruang yang dialokasikan untuk menyimpan kode-kode PQ. Anda dapat menghitung anggaran kode PQ aktual (dalam gigabyte) dengan rumus berikut:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>di mana:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> adalah ukuran total vektor (dalam gigabyte).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> adalah rasio yang ditentukan pengguna, yang mewakili fraksi dari ukuran data total yang disisihkan untuk kode PQ. Parameter ini memungkinkan penyesuaian antara akurasi pencarian dan sumber daya memori. Untuk informasi lebih lanjut mengenai penyetelan parameter, lihat <a href="/docs/id/diskann.md#Configure-DISKANN">konfigurasi DISKANN</a>.</p></li>
</ul>
<p>Untuk detail teknis mengenai metode PQ yang mendasari, lihat <a href="/docs/id/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">Kode navigasi RaBitQ</h4><p>Sejak Milvus v3.0.6, DISKANN dapat menggunakan RaBitQ sebagai pengganti PQ untuk kode dalam memori yang menilai navigasi graf. Atur ` <code translate="no">quant_type</code> ` menjadi ` <code translate="no">&quot;RABITQ&quot;</code> ` dalam parameter pembuatan indeks; jika parameter ini diabaikan, DISKANN akan membangun kode navigasi PQ.</p>
<p>Pengkodean navigasi dikonfigurasi secara terpisah dari vektor terkompresi yang disimpan di SSD:</p>
<ul>
<li><code translate="no">quant_type</code> dan <code translate="no">rbq_bits</code> hanya mengontrol kode dalam memori yang digunakan untuk memperkirakan jarak antara kueri dan tetangganya saat menjelajahi graf Vamana. <code translate="no">rbq_bits</code> menetapkan jumlah bit per dimensi untuk kode RaBitQ ini (1 hingga 9, <code translate="no">1</code> secara default jika diabaikan).</li>
<li>Vektor yang disimpan di SSD tidak terpengaruh: vektor tersebut dapat tetap tidak terkompresi untuk akurasi penilaian akhir tertinggi, atau dikompresi dengan PQ untuk menghemat ruang disk. Selama pencarian, DISKANN menggunakan kode navigasi RaBitQ untuk menentukan peringkat kandidat dan menghitung ulang jarak hasil akhir dari vektor yang dibaca dari SSD, sehingga pengkodean navigasi tidak memengaruhi presisi penilaian akhir.</li>
</ul>
<p>Misalnya, untuk membuat indeks DISKANN dengan kode navigasi RaBitQ 4-bit:</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>Kode navigasi RaBitQ memerlukan vektor FP32 (<code translate="no">FLOAT_VECTOR</code> -field). Codec navigasi yang didukung hanyalah <code translate="no">PQ</code> dan <code translate="no">RABITQ</code> (peka huruf besar-kecil).</p>
</div>
<h3 id="Search-process" class="common-anchor-header">Proses pencarian<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Setelah indeks (grafik Vamana di disk dan kode PQ di memori) dibangun, DISKANN melakukan pencarian ANN sebagai berikut:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Kueri dan titik masuk:</strong> Vektor kueri disediakan untuk menemukan tetangga terdekatnya. DISKANN memulai dari titik masuk yang dipilih di graf Vamana, biasanya sebuah simpul di dekat pusat massa global dari kumpulan data. Pusat massa global mewakili rata-rata dari semua vektor, yang membantu meminimalkan jarak penelusuran melalui graf untuk menemukan tetangga yang diinginkan.</p></li>
<li><p><strong>Eksplorasi lingkungan:</strong> Algoritma ini mengumpulkan kandidat tetangga potensial (lingkaran berwarna merah pada gambar) dari tepi simpul saat ini, memanfaatkan kode PQ dalam memori untuk memperkirakan jarak antara kandidat-kandidat ini dan vektor kueri. Kandidat tetangga potensial ini adalah simpul-simpul yang terhubung langsung ke titik masuk yang dipilih melalui tepi pada graf Vamana.</p></li>
<li><p><strong>Pemilihan simpul untuk perhitungan jarak yang akurat:</strong> Dari hasil perkiraan tersebut, sekumpulan simpul tetangga yang paling menjanjikan (lingkaran berwarna hijau pada gambar) dipilih untuk evaluasi jarak yang tepat menggunakan vektor asli mereka yang belum terkompresi. Hal ini memerlukan pembacaan data dari disk, yang dapat memakan waktu. DISKANN menggunakan dua parameter untuk mengontrol keseimbangan yang rumit antara akurasi dan kecepatan:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Rasio yang mengontrol luas pencarian, menentukan berapa banyak kandidat tetangga yang dipilih secara paralel untuk menjelajahi tetangga mereka. Nilai ` <code translate="no">beam_width_ratio</code> ` yang lebih besar menghasilkan eksplorasi yang lebih luas, berpotensi menghasilkan akurasi yang lebih tinggi namun juga meningkatkan biaya komputasi dan I/O disk. Lebar sinar, atau jumlah simpul yang dipilih, ditentukan menggunakan rumus: ` <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>`.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: Proporsi memori yang dialokasikan untuk menyimpan data disk yang sering diakses dalam cache. Penyimpanan dalam cache ini membantu meminimalkan I/O disk, sehingga pencarian berulang menjadi lebih cepat karena data sudah ada di memori.</p></li>
</ul>
<p>Untuk mempelajari lebih lanjut tentang penyetelan parameter, lihat <a href="/docs/id/diskann.md#Configure-DISKANN">konfigurasi DISKANN</a>.</p></li>
<li><p><strong>Eksplorasi iteratif:</strong> Pencarian ini menyempurnakan kumpulan kandidat secara berulang, dengan terus-menerus melakukan evaluasi perkiraan (menggunakan PQ) yang diikuti oleh pemeriksaan presisi (menggunakan vektor asli dari disk) hingga ditemukan jumlah tetangga yang memadai.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Aktifkan DISKANN di Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Secara default, <strong>DISKANN</strong> dinonaktifkan di Milvus untuk memprioritaskan kecepatan indeks dalam memori untuk kumpulan data yang muat dengan nyaman di RAM. Namun, jika Anda bekerja dengan kumpulan data yang sangat besar atau ingin memanfaatkan skalabilitas dan optimalisasi SSD <strong>DISKANN</strong>, Anda dapat dengan mudah mengaktifkannya.</p>
<p>Berikut cara mengaktifkan DISKANN di Milvus:</p>
<ol>
<li><p><strong>Perbarui Berkas Konfigurasi Milvus</strong></p>
<ol>
<li><p>Temukan berkas konfigurasi Milvus Anda<strong>.</strong> (Lihat dokumentasi Milvus tentang Konfigurasi untuk detail mengenai cara menemukan berkas ini.)</p></li>
<li><p>Temukan parameter ` <code translate="no">queryNode.enableDisk</code> ` dan atur nilainya menjadi ` <code translate="no">true</code>`:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Optimalkan Penyimpanan untuk DISKANN</strong></p></li>
</ol>
<p>Untuk memastikan kinerja terbaik dengan DISKANN, disarankan untuk menyimpan data Milvus Anda pada SSD NVMe yang cepat. Berikut cara melakukannya untuk implementasi Milvus Standalone dan Cluster:</p>
<ul>
<li><p><strong>Milvus Standalone</strong></p>
<ul>
<li><p>Pasang direktori data Milvus ke SSD NVMe di dalam kontainer Milvus. Anda dapat melakukannya di berkas ` <code translate="no">docker-compose.yml</code> ` atau menggunakan alat manajemen kontainer lainnya.</p></li>
<li><p>Misalnya, jika SSD NVMe Anda dipasang di <code translate="no">/mnt/nvme</code>, Anda perlu memperbarui bagian ` <code translate="no">volumes</code>` pada berkas ` <code translate="no">docker-compose.yml</code> ` seperti ini:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Cluster Milvus</strong></p>
<ul>
<li><p>Pasang direktori data Milvus ke SSD NVMe di kedua kontainer QueryNode dan IndexNode. Anda dapat melakukannya melalui konfigurasi orkestrasi kontainer Anda.</p></li>
<li><p>Dengan memasang data pada SSD NVMe di kedua jenis node tersebut, Anda memastikan kecepatan baca dan tulis yang tinggi untuk operasi pencarian maupun pengindeksan.</p></li>
</ul></li>
</ul>
<p>Setelah Anda melakukan perubahan ini, mulai ulang instance Milvus Anda agar pengaturan tersebut berlaku. Sekarang, Milvus akan memanfaatkan kemampuan DISKANN untuk menangani kumpulan data besar, sehingga menghasilkan pencarian vektor yang efisien dan dapat diskalakan.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Konfigurasi DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>Parameter yang terkait dengan DISKANN hanya dapat dikonfigurasi melalui berkas konfigurasi Milvus Anda (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Untuk detail mengenai deskripsi parameter, lihat <a href="/docs/id/diskann.md#DISKANN-params">parameter DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">Parameter DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Menyesuaikan parameter DISKANN memungkinkan Anda menyesuaikan perilakunya dengan dataset dan beban kerja pencarian spesifik Anda, sehingga mencapai keseimbangan yang tepat antara kecepatan, akurasi, dan penggunaan memori.</p>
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
    </button></h3><p>Parameter-parameter ini memengaruhi cara indeks DISKANN dibangun. Menyesuaikannya dapat memengaruhi ukuran indeks, waktu pembuatan, dan kualitas pencarian.</p>
<div class="alert note">
<p><code translate="no">MaxDegree</code>, <code translate="no">SearchListSize</code>, <code translate="no">PQCodeBudgetGBRatio</code>, dan <code translate="no">SearchCacheBudgetGBRatio</code> dalam daftar di bawah ini hanya dapat dikonfigurasi melalui berkas konfigurasi Milvus Anda (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>, <code translate="no">disk_pq_dims</code>, dan parameter navigasi (<code translate="no">quant_type</code> dan <code translate="no">rbq_bits</code>) ditetapkan dalam parameter pembuatan indeks, seperti yang ditunjukkan dalam <a href="/docs/id/diskann.md#RaBitQ-navigation-codes">kode navigasi RaBitQ</a>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Mengontrol jumlah maksimum koneksi (sisi) yang dapat dimiliki setiap titik data dalam grafik Vamana.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat
 <strong>Rentang</strong>: [1, 512]</p>
<p><strong>Nilai default</strong>: <code translate="no">56</code></p></td>
     <td><p>Nilai yang lebih tinggi menghasilkan grafik yang lebih padat, yang berpotensi meningkatkan recall (menemukan hasil yang lebih relevan) tetapi juga meningkatkan penggunaan memori dan waktu pembuatan. 
 Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Selama pembuatan indeks, parameter ini menentukan ukuran kumpulan kandidat yang digunakan saat mencari tetangga terdekat untuk setiap simpul. Untuk setiap simpul yang ditambahkan ke grafik, algoritma mempertahankan daftar <code translate="no">search_list_size</code> kandidat terbaik yang ditemukan sejauh ini. Pencarian tetangga akan berhenti ketika daftar ini tidak dapat lagi ditingkatkan. Dari kumpulan kandidat akhir ini, node-node teratas <code translate="no">max_degree</code> dipilih untuk membentuk tepi akhir.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat
 <strong>Rentang</strong>: [1, <em>int_max</em>]</p>
<p><strong>Nilai default</strong>: <code translate="no">100</code></p></td>
     <td><p>Nilai yang lebih besar pada <code translate="no">search_list_size</code> meningkatkan kemungkinan menemukan tetangga terdekat yang sebenarnya untuk setiap simpul, yang dapat menghasilkan grafik berkualitas lebih tinggi dan kinerja pencarian yang lebih baik (recall). Namun, hal ini disertai dengan waktu pembuatan indeks yang jauh lebih lama. Nilai ini harus selalu ditetapkan ke nilai yang lebih besar dari atau sama dengan <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Mengontrol jumlah memori yang dialokasikan untuk menyimpan bagian-bagian grafik yang sering diakses dalam cache selama proses pembuatan indeks.</p></td>
     <td><p><strong>Tipe</strong>: Float
 <strong>Rentang</strong>: [0.0, 0.3)</p>
<p><strong>Nilai default</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Nilai yang lebih tinggi mengalokasikan lebih banyak memori untuk penyimpanan dalam cache, sehingga secara signifikan mengurangi I/O disk tetapi mengonsumsi lebih banyak memori sistem. Nilai yang lebih rendah menggunakan lebih sedikit memori untuk penyimpanan dalam cache, yang berpotensi meningkatkan kebutuhan akses disk.
Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: [0.0, 0.3).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Melewati putaran penyempurnaan kedua dalam pembuatan grafik Vamana sehingga indeks dapat dibangun lebih cepat, dengan konsekuensi penurunan recall yang sedikit (pembuatan indeks sekitar 30% lebih cepat dengan penurunan recall sekitar 1%).</p></td>
     <td><p><strong>Tipe</strong>: Boolean<br><strong>Rentang</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]<br><strong>Nilai default</strong>: <code translate="no">false</code></p></td>
     <td><p>Atur ke <code translate="no">true</code> jika waktu pembuatan indeks lebih penting daripada satu poin persentase terakhir recall, seperti saat sering melakukan pembuatan ulang penuh atau jendela pembuatan yang ketat. Pertahankan nilai default <code translate="no">false</code> untuk recall tertinggi.</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Mengontrol ukuran kode PQ (representasi terkompresi dari titik data) dibandingkan dengan ukuran data yang tidak terkompresi.</p></td>
     <td><p><strong>Tipe</strong>: Float
 <strong>Rentang</strong>: (0.0, 0.25]</p>
<p><strong>Nilai default</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Rasio yang lebih tinggi menghasilkan hasil pencarian yang lebih akurat dengan mengalokasikan proporsi memori yang lebih besar untuk kode PQ, sehingga secara efektif menyimpan lebih banyak informasi tentang vektor asli. Namun, hal ini membutuhkan lebih banyak memori, sehingga membatasi kapasitas untuk menangani kumpulan data yang besar.
 Rasio yang lebih rendah mengurangi penggunaan memori tetapi berpotensi mengorbankan akurasi, karena kode PQ yang lebih kecil menyimpan lebih sedikit informasi. Pendekatan ini cocok untuk skenario di mana keterbatasan memori menjadi masalah, yang berpotensi memungkinkan pengindeksan kumpulan data yang lebih besar.</p>
<p>Dalam kebanyakan kasus, kami menyarankan Anda menetapkan nilai dalam rentang ini: (0,0625, 0,25]</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>Jumlah dimensi PQ yang digunakan untuk mengompres vektor yang disimpan di SSD. Mode " <code translate="no">0</code> " menyimpan vektor yang belum dikompres di SSD, yang memungkinkan penilaian ulang akhir mencapai akurasi yang tepat. Nilai positif menyimpan vektor yang dikompresi PQ di SSD untuk menghemat ruang disk dengan mengorbankan recall. Saat kompresi diaktifkan, atur nilai ini lebih besar dari jumlah byte yang digunakan oleh kode PQ dalam memori.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat<br><strong>Nilai default</strong>: <code translate="no">0</code> (vektor tidak terkompresi di SSD)</p></td>
     <td><p>Pertahankan nilai default <code translate="no">0</code> untuk recall terbaik. Tetapkan nilai positif hanya jika kapasitas SSD menjadi batasan utama; nilai yang lebih tinggi mempertahankan akurasi lebih baik tetapi menghabiskan lebih banyak ruang disk.</p></td>
   </tr>
   <tr>
     <td><p>Navigasi (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Codec yang digunakan untuk kode dalam memori yang menilai navigasi grafik. <code translate="no">PQ</code> membangun kode navigasi PQ; <code translate="no">RABITQ</code> membangun kode navigasi RaBitQ (tersedia sejak Milvus v3.0.6, hanya bidang vektor FP32). Pengaturan ini tidak bergantung pada vektor terkompresi yang disimpan di SSD. Berlaku untuk pembuatan indeks; atur dalam parameter pembuatan indeks.</p></td>
     <td><p><strong>Tipe</strong>: String<br><strong>Rentang</strong>: [<code translate="no">PQ</code>, <code translate="no">RABITQ</code>]<br><strong>Nilai default</strong>: <code translate="no">PQ</code> (diterapkan jika diabaikan)</p></td>
     <td><p>Pertahankan nilai default <code translate="no">PQ</code> kecuali Anda secara khusus menginginkan penilaian navigasi berbasis RaBitQ. Dengan <code translate="no">RABITQ</code>, ukuran kode dalam memori berskala linier dengan <code translate="no">rbq_bits</code>, sehingga nilai default <code translate="no">1</code> menjaga jejak navigasi tetap paling kecil.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>Jumlah bit per dimensi yang digunakan untuk mengenkode kode navigasi RaBitQ. Hanya berlaku jika <code translate="no">quant_type</code> adalah <code translate="no">RABITQ</code>. Nilai yang lebih tinggi meningkatkan estimasi navigasi dengan mengorbankan ruang penyimpanan dalam memori. Berlaku untuk pembuatan indeks; atur nilai ini dalam parameter pembuatan indeks.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat<br><strong>Rentang</strong>: [1, 9]<br><strong>Nilai default</strong>: <code translate="no">1</code> (diterapkan jika diabaikan)</p></td>
     <td><p>Tingkatkan nilai ini (misalnya, <code translate="no">4</code>) ketika recall kurang memadai dan latensi pencarian memungkinkannya. Presisi sisi kueri dikonfigurasi secara terpisah pada saat pencarian melalui <code translate="no">rbq_bits_query</code>.</p></td>
   </tr>
</table>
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
    </button></h3><p>Parameter-parameter ini memengaruhi cara DISKANN melakukan pencarian. Menyesuaikannya dapat memengaruhi kecepatan pencarian, latensi, dan penggunaan sumber daya.</p>
<div class="alert note">
<p><code translate="no">BeamWidthRatio</code> dalam daftar di bawah ini hanya dapat dikonfigurasi melalui berkas konfigurasi Milvus Anda (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">search_list</code> asi dalam daftar di bawah ini hanya dapat dikonfigurasi dalam parameter pencarian di SDK.</p>
<p><code translate="no">rbq_bits_query</code> asi dalam daftar di bawah ini hanya dapat dikonfigurasi dalam parameter pencarian di SDK, dan hanya berlaku untuk indeks yang dibuat dengan <code translate="no">quant_type="RABITQ"</code>.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parameter</p></th>
     <th><p>Deskripsi</p></th>
     <th><p>Rentang Nilai</p></th>
     <th><p>Saran Penyesuaian</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Mengontrol tingkat paralelisme selama pencarian dengan menentukan jumlah maksimum permintaan I/O disk paralel relatif terhadap jumlah inti CPU yang tersedia.</p></td>
     <td><p><strong>Tipe</strong>: Float
 <strong>Rentang</strong>: [1, max(128 / jumlah CPU, 16)]</p>
<p><strong>Nilai default</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Nilai yang lebih tinggi meningkatkan paralelisme, yang dapat mempercepat proses pencarian pada sistem dengan CPU dan SSD yang kuat. Namun, pengaturan yang terlalu tinggi dapat menyebabkan persaingan sumber daya yang berlebihan.
Dalam kebanyakan kasus, kami menyarankan Anda untuk menetapkan nilai dalam rentang ini: [1,0, 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Selama operasi pencarian, parameter ini menentukan ukuran kumpulan kandidat yang dipertahankan oleh algoritma saat menjelajahi graf. Nilai yang lebih besar meningkatkan peluang menemukan tetangga terdekat yang sebenarnya (recall lebih tinggi) tetapi juga meningkatkan latensi pencarian.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat
 <strong>Rentang</strong>: [1, <em>int_max</em>]</p>
<p><strong>Nilai default</strong>: <code translate="no">max(limit, 16)</code>. Nilai eksplisit harus lebih besar dari atau sama dengan <code translate="no">limit</code>.</p></td>
     <td><p>Untuk keseimbangan yang baik antara kinerja dan akurasi, disarankan untuk menetapkan nilai ini sama dengan atau sedikit lebih besar dari jumlah hasil yang ingin Anda ambil (top_k).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>Ambang batas yang menentukan kapan pencarian yang difilter beralih ke strategi PQ + Refine, berdasarkan fraksi dataset yang tersisa setelah penyaringan: begitu fraksi kecocokan mencapai ambang batas ini, kandidat diberi skor dengan kode PQ dan disempurnakan berdasarkan vektor yang dibaca dari SSD. Nilai negatif memungkinkan ambang batas dipilih secara dinamis berdasarkan <code translate="no">limit</code>.</p></td>
     <td><p><strong>Tipe</strong>: Float<br><strong>Rentang</strong>: [-1.0, 1.0]<br><strong>Nilai default</strong>: <code translate="no">-1.0</code> (ambang batas dinamis)</p></td>
     <td><p>Pertahankan nilai default <code translate="no">-1.0</code> kecuali latensi pencarian yang telah difilter tidak memuaskan. Sesuaikan hanya jika Anda mengetahui profil selektivitas filter Anda: nilai yang lebih rendah akan beralih ke PQ + Refine lebih awal, mengutamakan kecepatan; nilai yang lebih mendekati <code translate="no">1.0</code> mempertahankan penelusuran graf hingga filter mempertahankan sebagian besar dataset yang memenuhi syarat, mengutamakan akurasi.</p></td>
   </tr>
   <tr>
     <td><p>Navigasi (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>Jumlah bit yang digunakan untuk mengkuantisasi vektor kueri guna estimasi jarak navigasi RaBitQ. Hanya berlaku untuk indeks yang dibangun dengan <code translate="no">quant_type="RABITQ"</code>. Menyetelnya ke <code translate="no">0</code> akan menggunakan kueri yang tidak dikuantisasi (FP32). Hal ini hanya memengaruhi penilaian navigasi; jarak hasil akhir tetap dihitung ulang dari vektor yang dibaca dari SSD.</p></td>
     <td><p><strong>Tipe</strong>: Bilangan bulat
 <strong>Rentang</strong>: [0, 8]</p>
<p><strong>Nilai default</strong>: <code translate="no">4</code></p></td>
     <td><p>Nilai default ` <code translate="no">4</code> ` menyeimbangkan kecepatan navigasi dan akurasi perkiraan. Kurangi nilainya untuk mempercepat penelusuran graf saat recall masih memiliki ruang; atur ke ` <code translate="no">0</code> ` saat recall tidak mencukupi dan latensi memungkinkan.</p></td>
   </tr>
</table>
