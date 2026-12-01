---
id: function-chain-overview.md
title: Gambaran Umum Rantai FungsiCompatible with Milvus 3.0.0+
summary: >-
  Pelajari bagaimana Function Chain mendefinisikan alur kerja (pipeline)
  pengurutan ulang yang terurut dan menyadari tahap (stage-aware) di seluruh L0,
  L1, dan L2 untuk pencarian dan pencarian hibrida.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Gambaran Umum Rantai Fungsi<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>Rantai Fungsi mendefinisikan pipa pengurutan ulang yang terurut dan per-permintaan atas kandidat yang dihasilkan oleh pencarian Milvus dan <a href="/docs/id/multi-vector-search.md">pencarian hibrida</a>. Karena setiap operasi dapat menggunakan nilai yang dihasilkan sebelumnya dalam rantai yang sama, Anda dapat secara eksplisit menyatakan kebijakan fusi multi-langkah, penilaian, pengurutan, dan pemangkasan kandidat.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Mengapa rantai fungsi ada<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Pertimbangkan aplikasi pencarian konten. Pencarian vektor memeringkat artikel berdasarkan kesamaan semantik, tetapi kesamaan semantik saja jarang mencerminkan kebijakan peringkat secara menyeluruh. Aplikasi tersebut mungkin juga perlu memprioritaskan artikel terbaru dan konten yang dianggap populer oleh pembaca.</p>
<p>Kebijakan peringkat tersebut bukanlah perhitungan tunggal: setiap langkah bergantung pada nilai yang dihasilkan oleh langkah-langkah sebelumnya. Rantai Fungsi memodelkan ketergantungan ini sebagai pipa yang terurut:</p>
<ol>
<li>Ubah waktu publikasi setiap artikel menjadi skor kemutakhiran.</li>
<li>Gabungkan kesamaan vektor, kemutakhiran, dan popularitas yang dinormalisasi menjadi satu skor peringkat.</li>
<li>Urutkan kandidat berdasarkan skor gabungan tersebut.</li>
<li>Simpan kandidat teratas.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Cara kerja Function Chain<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Rantai Fungsi memproses kandidat pencarian melalui urutan <strong>operator</strong>yang teratur—langkah-langkah individual yang mengubah kumpulan kandidat, seperti menghitung nilai (<code translate="no">map</code>), menyusun ulang hasil pencarian (<code translate="no">sort</code>), memangkas hasil (<code translate="no">limit</code>), atau menggabungkan sub-pencarian hibrida (<code translate="no">merge</code>). Contoh pencarian artikel di bawah ini mengikuti satu rantai mulai dari masukan, melalui setiap operator, hingga respons pencarian akhir.</p>
<h3 id="Inputs" class="common-anchor-header">Masukan<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Sebelum operator mana pun dijalankan, pencarian vektor membandingkan vektor kueri dengan bidang " <code translate="no">embedding</code> " yang tersimpan dan menghasilkan himpunan kandidat awal. Diagram ini menunjukkan bagaimana bidang dari koleksi dan nilai dari pencarian vektor masuk ke dalam rantai:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Masukan kandidat yang masuk ke Rantai Fungsi</span>
  
 </span></p>
<p>Setiap kandidat memasuki rantai dengan tiga kategori nilai:</p>
<ul>
<li><strong>Bidang sistem</strong>: Milvus menyediakan kunci utama di <code translate="no">$id</code> (hanya baca) dan hasil pencarian vektor awal di <code translate="no">$score</code> (dapat dibaca dan ditulis).</li>
<li><strong>Kolom masukan koleksi</strong>: Milvus secara otomatis mengambil kolom koleksi apa pun yang dirujuk oleh ekspresi rantai—dalam hal ini, <code translate="no">published_at</code> dan <code translate="no">popularity</code>.</li>
<li><strong>Sinyal turunan</strong>: <code translate="no">published_at</code> adalah nilai <code translate="no">TIMESTAMPTZ</code> yang mewakili waktu absolut, bukan sinyal peringkat yang dapat dibandingkan, sehingga rantai mengubahnya menjadi skor numerik. Sebaliknya, <code translate="no">popularity</code> sudah menyimpan skor yang telah dihitung sebelumnya, dengan prinsip semakin tinggi semakin baik, yang dinormalisasi ke <code translate="no">[0, 1]</code>, sehingga rantai menggunakannya secara langsung.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Eksekusi langkah demi langkah<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Setiap operator mengubah himpunan kandidat dan meneruskan kandidat yang telah diperbarui ke operator berikutnya. Diagram ini menelusuri lima kandidat yang sama melalui empat operator:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Alur kandidat langkah demi langkah melalui map, sort, dan limit</span>
  
 </span></p>
<p>Rantai tersebut memproses kandidat secara berurutan:</p>
<ol>
<li><strong>Menurunkan skor " <code translate="no">freshness</code> "</strong>: Operator " <code translate="no">map</code> " pertama mengevaluasi ekspresi peluruhan atas " <code translate="no">published_at</code> " dan menulis skor "recency" ke variabel perantara bernama " <code translate="no">freshness</code>". Variabel perantara hanya ada selama eksekusi permintaan.</li>
<li><strong>Menulis ulang <code translate="no">$score</code></strong>: Operator <code translate="no">map</code> kedua menghitung kombinasi tertimbang (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) dan menulis hasilnya kembali ke <code translate="no">$score</code>. Memperbarui <code translate="no">$score</code> mengubah skor kandidat tanpa mengubah urutan atau jumlah kandidat.</li>
<li><strong>Mengurutkan kandidat</strong>: Operator ` <code translate="no">sort</code> ` mengurutkan ulang kandidat berdasarkan nilai ` <code translate="no">$score</code> ` yang telah ditulis ulang secara menurun dan menggunakan ` <code translate="no">$id</code> ` secara naik sebagai penentu urutan yang pasti jika terjadi seri.</li>
<li><strong>Pertahankan kandidat teratas</strong>: Operator ` <code translate="no">limit(3)</code> ` mempertahankan tiga kandidat pertama dalam urutan tersebut dan menghapus sisanya.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Periksa arah dan skala sinyal sebelum menggabungkan input.</strong> Kombinasi tertimbang menerapkan bobot Anda secara langsung ke nilai input mentah tanpa menormalkannya. Sebelum menggabungkan <code translate="no">$score</code> dengan sinyal bisnis, pastikan setiap sinyal mengarah ke arah yang sama dan mencakup rentang yang sebanding—misalnya, skor <code translate="no">COSINE</code> tidak dijamin berada dalam rentang <code translate="no">[0, 1]</code> untuk setiap dataset. Lihat <a href="/docs/id/metric.md">Jenis Metrik</a> untuk semantik skor jarak dan kemiripan.</p>
</blockquote>
</div>
<p>Ketika permintaan pencarian berisi beberapa vektor kueri, Milvus menerapkan rantai tersebut secara independen pada kandidat masing-masing vektor kueri.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Hasil yang dikembalikan oleh pencarian<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Rantai Fungsi tidak mengubah bidang koleksi mana yang muncul dalam respons pencarian, dan tidak pernah memodifikasi entitas yang disimpan. Diagram ini mengilustrasikan pemisahan ini menggunakan contoh artikel dengan <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Masukan Rantai Fungsi versus proyeksi keluaran respons pencarian</span>
  
 </span></p>
<ul>
<li><strong>Input peringkat diambil secara internal</strong>: Milvus membaca <code translate="no">published_at</code> dan <code translate="no">popularity</code> karena ekspresi rantai merujuknya, tanpa menambahkannya ke respons.</li>
<li><strong>Variabel perantara tetap berada di dalam sistem</strong>: Nilai seperti <code translate="no">freshness</code> hanya ada selama eksekusi rantai dan tidak pernah muncul di <code translate="no">output_fields</code>.</li>
<li><strong>Kolom respons tetap dikendalikan oleh <code translate="no">output_fields</code></strong>: Setiap hasil yang dikembalikan mencakup ID-nya, skor akhir, dan hanya kolom koleksi yang diminta di <code translate="no">output_fields</code> (di sini, <code translate="no">title</code>). Sertakan <code translate="no">published_at</code> atau <code translate="no">popularity</code> di <code translate="no">output_fields</code> hanya jika aplikasi Anda membutuhkannya dikembalikan.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Memilih tahap: L0, L1, dan L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Setiap <code translate="no">FunctionChain</code> mendeklarasikan tahap eksekusi (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code>, atau <code translate="no">L2_RERANK</code>). Di Milvus, pencarian dieksekusi secara bertahap di seluruh QueryNodes dan Proxy: setiap QueryNode mencari segmen yang dimuatnya dan menggabungkan hasilnya, sedangkan Proxy menggabungkan hasil dari semua QueryNode yang berpartisipasi sebelum mengembalikan respons.</p>
<p>Diagram ini menunjukkan letak ketiga tahap tersebut dalam alur tersebut. QueryNode × N mewakili QueryNodes yang berpartisipasi, sedangkan Proxy merupakan komponen terpisah:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Tahapan eksekusi Rantai Fungsi di seluruh QueryNodes dan Proxy</span>
  
 </span></p>
<p>Pilih tahap yang sesuai dengan cakupan dan kemampuan yang dibutuhkan oleh kebijakan peringkat Anda:</p>
<table>
<thead>
<tr><th style="text-align:left">Tahap</th><th style="text-align:left">Di mana dijalankan</th><th style="text-align:left">Kapan memilihnya</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Per segmen di QueryNode, sebelum hasil segmen digabungkan</td><td style="text-align:left">Lakukan penilaian ulang kandidat lebih awal agar mereka lolos dari pengurangan segmen, atau jalankan penilaian lokal di QueryNode seperti <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Per QueryNode setelah pengurangan segmen lokal, sebelum mengembalikan kandidat ke hulu</td><td style="text-align:left">Atur ulang atau pangkas kandidat secara lokal di setiap QueryNode untuk mengurangi data yang dikirim ke hulu.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Secara global di Proxy setelah hasil dari semua QueryNode digabungkan</td><td style="text-align:left"><strong>Pilihan default</strong> untuk peringkat multi-sinyal akhir, penataan ulang model eksternal (<code translate="no">fn.rerank_model(...)</code>), atau penggabungan sub-pencarian pencarian hibrida (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Perhatikan tiga aturan praktis berikut saat menetapkan tahap dalam kode:</p>
<ul>
<li><strong>Konfigurasikan hanya tahap yang Anda butuhkan</strong>: Sebagian besar alur kerja hanya memerlukan satu rantai <code translate="no">L2_RERANK</code>. Saat permintaan mencakup beberapa tahap, Milvus selalu menjalankannya dalam urutan <strong>L0 → L1 → L2</strong> terlepas dari urutan permintaan; variabel perantara tidak diteruskan antar tahap, dan tahap selanjutnya tidak dapat memulihkan kandidat yang telah dibuang sebelumnya.</li>
<li><strong>L0 dan L1 melakukan penyortiran secara otomatis; L2 tidak</strong>: Setelah rantai L0 atau L1 selesai, Milvus secara otomatis mengurutkan kandidat yang tersisa berdasarkan nilai " <code translate="no">$score</code> " yang menurun (dengan " <code translate="no">$id</code> " yang meningkat sebagai penentu jika terjadi seri) untuk reduksi hulu. Di L2, penulisan ulang " <code translate="no">$score</code> " tidak akan mengubah urutan hasil kecuali Anda menambahkan " <code translate="no">sort</code>" secara eksplisit.</li>
<li><strong>Pencarian biasa versus pencarian hibrida</strong>: Dalam pencarian biasa, L0, L1, dan L2 semuanya terikat pada satu permintaan pencarian. Dalam <a href="/docs/id/multi-vector-search.md">pencarian hibrida</a>, setiap sub-pencarian dapat secara opsional menjalankan rantai L0 atau L1-nya sendiri sebelum fusi, sementara satu rantai L2 tingkat atas dimulai dengan <code translate="no">merge</code> untuk menggabungkan sub-pencarian dan menerapkan penataan ulang peringkat akhir.</li>
</ul>
<p>Rantai Fungsi tidak dapat digabungkan dalam permintaan yang sama dengan pengurut ulang warisan (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/id/with-iterators.md">iterator pencarian</a>, atau <code translate="no">order_by</code>. Untuk daftar operator yang diizinkan secara tepat, persyaratan versi, dan batasan kompatibilitas, lihat <a href="/docs/id/function-chain-reference.md">Referensi Rantai Fungsi</a>.</p>
<h2 id="Next-steps" class="common-anchor-header">Langkah Selanjutnya<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Ikuti <a href="/docs/id/get-started-with-function-chain.md">panduan Memulai dengan Function Chain</a> untuk membangun dan menjalankan contoh peringkat artikel dari awal hingga akhir.</li>
<li>Gabungkan dan lakukan reranking kueri multi-vektor dalam <a href="/docs/id/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search dengan Function Chain</a>.</li>
<li>Hitung skor fitur tabel pada QueryNode di <a href="/docs/id/rerank-with-xgboost.md">Rerank menggunakan XGBoost</a>.</li>
<li>Bandingkan pendekatan dan konversikan pemeringkat yang sudah ada di <a href="/docs/id/choose-between-function-chain-and-rerank-functions.md">Pilih Antara Function Chain dan Fungsi Rerank</a>.</li>
<li>Lihat <a href="/docs/id/function-chain-reference.md">Referensi Function Chain</a> untuk mengetahui semua tahap yang didukung, operator (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), ekspresi bawaan (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), versi minimum, dan aturan kompatibilitas.</li>
</ul>
