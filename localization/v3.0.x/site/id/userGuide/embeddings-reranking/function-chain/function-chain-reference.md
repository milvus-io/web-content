---
id: function-chain-reference.md
title: Referensi Rantai FungsiCompatible with Milvus 3.0.0+
summary: >-
  Referensi mengenai tahapan Rantai Fungsi, operator, ekspresi bawaan, aturan
  penggabungan pencarian hibrida, dan batasan kompatibilitas.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Referensi Rantai Fungsi<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Gunakan Function Chain untuk menyesuaikan cara kandidat pencarian dan <a href="/docs/id/multi-vector-search.md">pencarian hibrida</a> digabungkan, diberi skor, diurutkan, dan disaring. Referensi ini mendokumentasikan struktur rantai, operator, ekspresi bawaan, perilaku spesifik tahap, persyaratan versi minimum, dan batasan kompatibilitas.</p>
<p>Untuk panduan langkah demi langkah yang lengkap dan dapat dijalankan, lihat <a href="/docs/id/get-started-with-function-chain.md">Memulai dengan Rantai Fungsi</a>. Untuk panduan yang berorientasi pada tugas, lihat <a href="/docs/id/rerank-hybrid-search-with-function-chain.md">Menyusun Ulang Peringkat Pencarian Hibrida dengan Rantai Fungsi</a>, <a href="/docs/id/rerank-with-xgboost.md">Menyusun Ulang Peringkat dengan XGBoost</a>, dan <a href="/docs/id/choose-between-function-chain-and-rerank-functions.md">Memilih Antara Rantai Fungsi dan Fungsi Penyusunan Ulang Peringkat</a>. Untuk model eksekusi di seluruh QueryNodes dan Proxy, lihat <a href="/docs/id/function-chain-overview.md">Ikhtisar Rantai Fungsi</a>.</p>
<h2 id="Version-requirements" class="common-anchor-header">Persyaratan versi<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Versi server minimum berdasarkan kemampuan:</p>
<table>
<thead>
<tr><th style="text-align:left">Fitur</th><th style="text-align:left">Versi server minimum</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Pencarian biasa <code translate="no">L0_RERANK</code> dan <code translate="no">L2_RERANK</code>, termasuk <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> tahap</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Pencarian hibrida <code translate="no">merge</code> di tingkat atas <code translate="no">L2_RERANK</code> dan per-sub-pencarian <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Jalur bidang dinamis (<code translate="no">$meta[...]</code>) sebagai masukan ekspresi</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomi rantai fungsi<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Rantai fungsi terdiri dari tiga lapisan: <strong>tahap</strong> eksekusi, urutan <strong>operator</strong> yang teratur, dan <strong>ekspresi yang</strong> dievaluasi di dalam operator <code translate="no">map</code>.</p>
<p>Cuplikan struktur di bawah ini mengabaikan argumen ekspresi (diisi di bagian <a href="#operators">Operator</a> dan <a href="#built-in-expressions">Ekspresi bawaan</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Setiap lapisan memiliki peran yang berbeda:</p>
<table>
<thead>
<tr><th style="text-align:left">Lapisan</th><th style="text-align:left">Peran</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Tahap</strong></td><td style="text-align:left">Menentukan di mana rantai tersebut berjalan: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code>, atau <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Operator</strong></td><td style="text-align:left">Transformasi terurut yang diterapkan pada himpunan kandidat: <code translate="no">merge</code> (hanya pencarian hibrida L2), <code translate="no">map</code>, <code translate="no">sort</code>, dan <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Ekspresi</strong></td><td style="text-align:left">Perhitungan yang dievaluasi di dalam <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code>, dan <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Berikan satu rantai atau daftar rantai (paling banyak satu per tahap) ke ` <code translate="no">function_chains</code> ` di <code translate="no">search()</code>, <code translate="no">hybrid_search()</code>, atau <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operator<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Gunakan ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` sebagai operator penggabungan <strong>pertama dan satu-satunya</strong> dalam rantai ` <code translate="no">L2_RERANK</code> ` tingkat atas untuk <a href="/docs/id/multi-vector-search.md">pencarian hibrida</a>. ` <code translate="no">merge</code> ` menggabungkan himpunan kandidat dari semua sub-pencarian ` <code translate="no">AnnSearchRequest</code> `, menghilangkan duplikat hasil berdasarkan identitas kandidat, menghitung ` <code translate="no">$score</code>` yang digabungkan awal, dan meneruskan satu himpunan kandidat terpadu ke operator ` <code translate="no">map</code>`, ` <code translate="no">sort</code>`, dan ` <code translate="no">limit</code> ` berikutnya.</p>
<p>Cuplikan struktur di bawah ini menunjukkan rantai L2 hibrida tingkat atas yang dimulai dengan <code translate="no">merge</code>, bersama dengan rantai <code translate="no">L0_RERANK</code> opsional per-sub-pencarian pada <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Strategi dan parameter ` <code translate="no">merge</code> ` yang didukung:</p>
<table>
<thead>
<tr><th style="text-align:left">Strategi</th><th style="text-align:left">Parameter yang diterima</th><th style="text-align:left">Perilaku</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> ( <code translate="no">60</code> default, terbatas dalam <code translate="no">(0, 16384)</code>), <code translate="no">weights</code> opsional (satu bilangan floating-point dalam <code translate="no">[0, 1]</code> per sub-pencarian)</td><td style="text-align:left">Fusi Peringkat Timbal Balik di seluruh sub-pencarian. Menolak <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left"><code translate="no">weights</code> wajib (satu float di <code translate="no">[0, 1]</code> per sub-pencarian), <code translate="no">norm_score</code> opsional (defaultnya <code translate="no">True</code> di PyMilvus; <code translate="no">false</code> di server jika diabaikan)</td><td style="text-align:left">Kombinasi linier tertimbang dari skor sub-pencarian. Menolak <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> opsional (secara default <code translate="no">True</code> di PyMilvus; <code translate="no">false</code> di server jika diabaikan)</td><td style="text-align:left">Menyimpan skor maksimum di seluruh sub-pencarian. Menolak <code translate="no">weights</code> dan <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Opsional <code translate="no">norm_score</code> (secara default <code translate="no">True</code> di PyMilvus; <code translate="no">false</code> di server jika tidak disebutkan)</td><td style="text-align:left">Menjumlahkan skor dari berbagai sub-pencarian. Menolak <code translate="no">weights</code> dan <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Opsional <code translate="no">norm_score</code> (secara default <code translate="no">True</code> di PyMilvus; <code translate="no">false</code> di server jika tidak disebutkan)</td><td style="text-align:left">Menghitung rata-rata skor dari sub-pencarian yang cocok dengan kandidat. Menolak <code translate="no">weights</code> dan <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Batasan untuk <code translate="no">merge</code>:</p>
<ul>
<li>Hanya berlaku pada indeks <code translate="no">0</code> dari rantai <code translate="no">L2_RERANK</code> tingkat atas di <code translate="no">hybrid_search()</code>.</li>
<li>Ditolak dalam <code translate="no">search()</code> biasa dan di dalam <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>Ketika <code translate="no">weights</code> ditentukan, panjangnya harus sesuai dengan jumlah sub-pencarian <code translate="no">AnnSearchRequest</code>, dan setiap bobot harus terbatas serta berada dalam <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> mengevaluasi ekspresi untuk setiap kandidat dan menulis nilai yang dihitung ke <code translate="no">output</code>. <code translate="no">map</code> tidak mengubah urutan kandidat maupun jumlah kandidat, dan tidak memodifikasi entitas yang disimpan.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>Tujuan ` <code translate="no">output</code> ` menentukan bagaimana langkah-langkah selanjutnya menggunakan hasilnya:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> nilai</th><th style="text-align:left">Peran</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Nama yang ditentukan pengguna (misalnya, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Menyimpan variabel perantara yang dapat dibaca melalui <code translate="no">col(&quot;freshness&quot;)</code> pada operator selanjutnya dalam rantai yang sama. Tidak dikembalikan dalam <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Menggantikan bidang sistem <code translate="no">$score</code> kandidat saat ini untuk perhitungan, penyortiran, dan penilaian respons selanjutnya.</td></tr>
</tbody>
</table>
<p>Di antara bidang sistem, hanya <code translate="no">$score</code> yang dapat ditulis; <code translate="no">$id</code> bersifat read-only, dan penulisan nama sistem lain yang diawali dengan <code translate="no">$</code> akan ditolak.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> mengurutkan ulang kandidat secara independen untuk setiap vektor kueri tanpa mengubah skor atau menghapus kandidat.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Tujuan</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Kunci pengurutan utama sebagai nama bidang atau referensi <code translate="no">col(...)</code> ke bidang koleksi yang ada, bidang sistem, atau variabel perantara.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Arah pengurutan utama: <code translate="no">True</code> (default) menempatkan nilai yang lebih besar terlebih dahulu; <code translate="no">False</code> menempatkan nilai yang lebih kecil terlebih dahulu.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Kunci sekunder opsional (nama bidang atau <code translate="no">col(...)</code>) digunakan saat nilai utama sama. Selalu mengurutkan secara naik.</td></tr>
</tbody>
</table>
<p>Pilih ` <code translate="no">desc</code> ` berdasarkan apakah nilai yang lebih tinggi atau lebih rendah lebih baik—lihat <a href="/docs/id/metric.md">Jenis Metrik</a> untuk skor pencarian vektor asli, atau sesuaikan polaritas skor yang telah ditulis ulang setelah ` <code translate="no">map</code>`. ` <code translate="no">sort</code> ` menerima referensi bidang alih-alih ekspresi perhitungan; hitung nilai turunan terlebih dahulu dalam ` <code translate="no">map</code> ` yang mendahului.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> menyimpan hingga <code translate="no">limit</code> kandidat dari urutan saat ini per vektor kueri setelah melewati kandidat <code translate="no">offset</code>. Fungsi ini tidak mengurutkan kandidat atau menghitung skor.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Tujuan</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Jumlah maksimum kandidat yang akan disimpan setelah <code translate="no">offset</code>. Harus berupa bilangan bulat positif.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Jumlah kandidat teratas yang akan dilewati sebelum menyimpan hasil. Harus berupa bilangan bulat non-negatif. Nilai defaultnya adalah ` <code translate="no">0</code>`.</td></tr>
</tbody>
</table>
<p>Tempatkan ` <code translate="no">sort</code> ` sebelum ` <code translate="no">limit</code> ` saat memilih kandidat peringkat teratas. ` <code translate="no">limit</code> ` adalah batas atas: jika jumlah kandidat yang tersisa setelah ` <code translate="no">offset</code>` lebih sedikit, Milvus hanya akan mempertahankan kandidat yang tersedia dan tidak akan mengambil entitas tambahan.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Ekspresi bawaan<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Berikan ekspresi ke <code translate="no">map(output, expr)</code> dan rujuk bidang masukan koleksi, bidang sistem (<code translate="no">$id</code>, <code translate="no">$score</code>), atau variabel perantara sebelumnya melalui <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Masukan JSON dan bidang dinamis<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Masukan ekspresi juga dapat berupa jalur yang diapit kurung yang membaca nilai yang bersarang di dalam bidang JSON atau <a href="/docs/id/enable-dynamic-field.md">bidang dinamis</a>, menggunakan sintaks pengenal yang sama seperti ekspresi filter:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus menyelesaikan nama masukan dalam urutan berikut: nama bidang skema yang tepat diselesaikan ke bidang tersebut; referensi dalam kurung yang awalan-nya adalah bidang JSON diselesaikan sebagai jalur di dalam bidang tersebut; dan referensi <code translate="no">$meta[...]</code> diselesaikan sebagai jalur di dalam bidang dinamis. Selebihnya ditolak.</p>
<table>
<thead>
<tr><th style="text-align:left">Referensi masukan</th><th style="text-align:left">Penyelesaian</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — nama biasa yang cocok dengan bidang skema</td><td style="text-align:left">Bidang koleksi.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — awalan berupa bidang JSON</td><td style="text-align:left">Jalur di dalam bidang JSON tersebut.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Jalur di dalam bidang dinamis.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — nama tanpa awalan yang tidak cocok dengan bidang skema mana pun</td><td style="text-align:left"><strong>Ditolak.</strong> Input bidang dinamis harus menggunakan sintaks <code translate="no">$meta[...]</code> yang eksplisit.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> atau <code translate="no">col(&quot;$meta&quot;)</code> — akar JSON secara keseluruhan</td><td style="text-align:left"><strong>Ditolak.</strong> Tentukan jalur sebagai gantinya.</td></tr>
</tbody>
</table>
<p>Aturan tambahan:</p>
<ul>
<li>Akar JSON dan jalur JSON tidak dapat digunakan sebagai keluaran ` <code translate="no">map</code> `; hanya keluaran bernama dan ` <code translate="no">$score</code> ` yang dapat ditulis.</li>
<li>Masukan JSON-path memerlukan tipe data masukan yang eksplisit. Petunjuk yang didukung adalah <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code>, dan <code translate="no">VARCHAR</code>, dan petunjuk tersebut harus sesuai dengan tipe nilai JSON yang disimpan (<code translate="no">JSON</code> sendiri ditolak). Masukan bidang biasa dapat menggunakan petunjuk opsional, yang harus kompatibel dengan tipe data bidang tersebut.</li>
</ul>
<p>Petunjuk tipe data disediakan per operator ` <code translate="no">map</code> ` melalui parameter ` <code translate="no">$input_data_types</code> ` operator tersebut: sebuah array nilai enum tipe data, satu per input ekspresi sesuai urutan input, yang panjangnya harus sama dengan jumlah input operator.</p>
<div class="alert note">
<p><strong>Dukungan SDK</strong>: mulai dari rilis SDK yang dipasangkan dengan Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), tidak ada SDK yang menyediakan parameter petunjuk tipe khusus — pembuat ` <code translate="no">map()</code> ` dan ` <code translate="no">fn.*</code> ` di pymilvus tidak meneruskan ` <code translate="no">$input_data_types</code>`, sehingga masukan JSON-path dan dynamic-path belum dapat digunakan melalui API publik pymilvus. Sampai SDK Anda menyediakan parameter petunjuk tersebut, gunakanlah bidang skema biasa dalam ekspresi sebagai gantinya.</p>
</div>
<p>Ringkasan ekspresi bawaan:</p>
<table>
<thead>
<tr><th style="text-align:left">Ekspresi</th><th style="text-align:left">Tahap yang didukung</th><th style="text-align:left">Bidang masukan</th><th style="text-align:left">Tipe keluaran</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 bidang numerik atau <code translate="no">TIMESTAMPTZ</code> </td><td style="text-align:left"><code translate="no">FLOAT</code> di <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 atau lebih bidang numerik</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 bidang " <code translate="no">FLOAT</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">hanya L2</td><td style="text-align:left">1 bidang " <code translate="no">VARCHAR</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 atau lebih bidang fitur numerik</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> mengonversi jarak dari titik referensi menjadi skor pelemahan " <code translate="no">FLOAT</code> " dalam " <code translate="no">[0, 1]</code>".</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Wajib</th><th style="text-align:left">Batasan dan perilaku</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Ya</td><td style="text-align:left"><code translate="no">col(...)</code> merujuk pada bidang numerik atau bidang <code translate="no">TIMESTAMPTZ</code> (dievaluasi dalam mikrodetik epoch).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Kurva peluruhan: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code>, atau <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Titik referensi di mana skor peluruhan sama dengan <code translate="no">1.0</code>. Harus menggunakan satuan yang sama dengan <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Jarak dari <code translate="no">origin</code> (di luar <code translate="no">offset</code>) di mana skor mencapai <code translate="no">decay</code>. Harus berupa <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Tidak</td><td style="text-align:left">Jarak dataran tinggi tanpa peluruhan di sekitar <code translate="no">origin</code>. Harus berupa <code translate="no">&gt;= 0</code>. Nilai defaultnya adalah <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">Tidak</td><td style="text-align:left">Skor target pada jarak <code translate="no">origin ± (offset + scale)</code>. Harus memenuhi <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. Nilai defaultnya adalah <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> menggabungkan dua atau lebih masukan numerik menjadi satu nilai <code translate="no">FLOAT</code>. Jika ada nilai masukan untuk kandidat yang bernilai NULL, nilai keluaran gabungan juga akan bernilai NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Perhitungan</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Menjumlahkan semua nilai masukan (default).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Mengalikan semua nilai masukan.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Memilih nilai masukan terkecil.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Memilih nilai masukan terbesar.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Menghitung rata-rata aritmetika dari semua nilai masukan.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Mengalikan setiap input dengan bobot yang sesuai di <code translate="no">weights</code> dan menjumlahkan hasil perkalian tersebut.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> diperlukan saat menggunakan mode " <code translate="no">mode=&quot;weighted&quot;</code> " (dengan satu bobot numerik per nilai masukan dalam urutan yang sesuai) dan ditolak untuk semua mode lainnya. Bobot menyatakan tingkat kepentingan relatif tanpa menormalisasi rentang nilai masukan—lihat <a href="/docs/id/metric.md">Jenis Metrik</a> untuk semantik skor jarak dan kemiripan.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Membulatkan bidang masukan <code translate="no">FLOAT</code> (floating-point 32-bit) ke <code translate="no">decimal</code> desimal dan menghasilkan nilai <code translate="no">FLOAT</code>. Masukan <code translate="no">DOUBLE</code>, dan integer tidak diterima. Nilai NULL tetap NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> harus berupa bilangan bulat dari <code translate="no">0</code> hingga <code translate="no">6</code>. Pembulatan mengubah skor numerik itu sendiri; jika pembulatan menyebabkan skor seri, serahkan <code translate="no">tie_break_col</code> ke fungsi <code translate="no">sort</code> berikutnya.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> berjalan <strong>hanya</strong> di <strong>L2</strong> dan memanggil layanan model rerank eksternal untuk menilai satu bidang teks <code translate="no">VARCHAR</code> terhadap string kueri, menghasilkan skor <code translate="no">FLOAT</code>. Nilai teks NULL diperlakukan sebagai string kosong.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Wajib</th><th style="text-align:left">Batasan dan perilaku</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Ya</td><td style="text-align:left"><code translate="no">col(...)</code> merujuk ke satu bidang teks <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Daftar string kueri yang tidak kosong dan tidak kosong. Panjang daftar harus sesuai dengan jumlah vektor kueri (<code translate="no">nq</code>) dalam permintaan pencarian.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> dan opsi penyedia</td><td style="text-align:left">Ya</td><td style="text-align:left">Parameter penyedia rerank eksternal diteruskan ke penyedia yang dikonfigurasi (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code>, atau <code translate="no">huggingface</code>). Lihat <a href="/docs/id/model-ranker-overview.md">Ikhtisar Model Ranker</a> untuk opsi penyedia dan kredensial.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> mengevaluasi model UBJ XGBoost yang terdaftar di QueryNode (<strong>L0</strong>) dan menghasilkan skor prediksi <code translate="no">FLOAT</code>. Daftarkan berkas model UBJ terlebih dahulu menggunakan <a href="/docs/id/manage-file-resources.md">Manage File Resources</a>.</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parameter</th><th style="text-align:left">Diperlukan</th><th style="text-align:left">Batasan dan perilaku</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Satu atau lebih masukan fitur numerik " <code translate="no">col(...)</code> " posisional yang sesuai dengan jumlah dan urutan fitur model UBJ yang telah dilatih. Argumen literal tidak didukung.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Ya</td><td style="text-align:left">Nama sumber daya berkas terdaftar yang tidak kosong yang mengarah ke model UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">Tidak</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (menerapkan transformasi tujuan model yang didukung seperti sigmoid untuk <code translate="no">binary:logistic</code>, default) atau <code translate="no">&quot;raw&quot;</code> (mengembalikan margin pohon mentah).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> tidak tersedia di L2 karena Proxy tidak menyinkronkan sumber daya berkas.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Perilaku khusus tahap<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>Tahap yang dinyatakan mengontrol operator dan ekspresi mana yang diizinkan, cakupan kandidat mana yang dilihat oleh rantai, dan apakah Milvus menerapkan operasi trailing otomatis. Untuk panduan konseptual dalam memilih antara L0, L1, dan L2, lihat <a href="/docs/id/function-chain-overview.md">Ikhtisar Rantai Fungsi</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matriks kemampuan tahap<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Ketiga tahap tersebut mendukung ` <code translate="no">fn.decay(...)</code>`, ` <code translate="no">fn.num_combine(...)</code>`, dan ` <code translate="no">fn.round_decimal(...)</code>`. Matriks ini mencantumkan ketersediaan operator dan ekspresi yang spesifik untuk setiap tahap:</p>
<table>
<thead>
<tr><th style="text-align:left">Jenis pencarian</th><th style="text-align:left">Tahap</th><th style="text-align:left">Operator yang didukung</th><th style="text-align:left">Ekspresi khusus tahap</th><th style="text-align:left">Pengurutan dan paginasi pasca-rantai</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Pencarian biasa</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Penyortiran otomatis berdasarkan <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC.</td></tr>
<tr><td style="text-align:left">Pencarian biasa</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Penyortiran otomatis berdasarkan <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC setelah semua operasi L1.</td></tr>
<tr><td style="text-align:left">Pencarian biasa</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Tidak ada pengurutan otomatis <code translate="no">sort</code> atau <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Pencarian hibrida (per <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Penyortiran otomatis berdasarkan <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC dalam sub-pencarian tersebut.</td></tr>
<tr><td style="text-align:left">Pencarian hibrida (sesuai <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Penyortiran otomatis berdasarkan <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC dalam sub-pencarian tersebut.</td></tr>
<tr><td style="text-align:left">Pencarian hibrida ( <code translate="no">hybrid_search</code> tingkat atas)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (harus dilakukan terlebih dahulu), kemudian <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Tidak ada <code translate="no">sort</code> otomatis setelah operasi pengguna; jika tidak ditentukan <code translate="no">limit</code> L2, maka diterapkan permintaan hibrida <code translate="no">limit</code> dan <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Rincian eksekusi per tahap<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Dijalankan per segmen di dalam setiap QueryNode sebelum reduksi segmen lokal. Karena Milvus secara otomatis mengurutkan kandidat setiap segmen berdasarkan <code translate="no">$score</code> secara menurun (penyelesaian seri dilakukan dengan <code translate="no">$id</code> secara naik) setelah L0, penulisan ulang <code translate="no">$score</code> mengubah kandidat mana yang bertahan setelah reduksi segmen. <code translate="no">sort</code> dan <code translate="no">limit</code> ditolak pada L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Berjalan pada setiap QueryNode setelah reduksi segmen lokal dan sebelum mengembalikan kandidat ke hulu. Fungsi yang didefinisikan pengguna <code translate="no">sort</code> dan <code translate="no">limit</code> dijalankan secara lokal pada QueryNode tersebut—kandidat yang dihapus oleh <code translate="no">limit</code> pada L1 tidak dapat mencapai reduksi hulu atau L2—dan Milvus kemudian menormalisasi kandidat yang tersisa berdasarkan <code translate="no">$score</code> (urutan menurun) dan <code translate="no">$id</code> (urutan naik) sebelum mengembalikannya ke hulu.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Dijalankan di Proxy setelah reduksi lintas QueryNode (dan setelah <code translate="no">merge</code> dalam pencarian hibrida). Dalam pencarian biasa, Milvus tidak menambahkan <code translate="no">sort</code> atau <code translate="no">limit</code> secara implisit; tambahkan <code translate="no">sort</code> secara eksplisit setelah menulis ulang <code translate="no">$score</code> sehingga skor yang ditulis ulang menentukan urutan respons.</li>
</ul>
<p>Variabel perantara memiliki cakupan yang terbatas hanya pada rantai yang menciptakannya. Variabel tersebut tidak terbawa ke tahap berikutnya (<code translate="no">L0 → L1 → L2</code>), ke sub-pencarian hibrida lainnya, atau dari sub-pencarian ke rantai L2 hibrida tingkat atas.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Kompatibilitas dan batasan<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Tinjau aturan tingkat permintaan berikut saat menggabungkan Rantai Fungsi dengan fitur pencarian lainnya:</p>
<table>
<thead>
<tr><th style="text-align:left">Fitur atau pengaturan</th><th style="text-align:left">Kompatibilitas dengan Function Chain</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> versi lama (pencarian biasa)</td><td style="text-align:left"><strong>Tidak kompatibel.</strong> Pencarian biasa menolak permintaan yang lolos baik dari <code translate="no">function_chains</code> maupun <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> warisan (pencarian hibrida)</td><td style="text-align:left"><strong>Saling eksklusif di tingkat atas.</strong> <code translate="no">function_chains</code> tingkat atas tidak dapat digabungkan dengan <code translate="no">ranker</code> atau <code translate="no">function_score</code> warisan. Rantai L0/L1 per-sub-pencarian dapat berdampingan dengan <code translate="no">ranker</code> tingkat atas warisan atau <code translate="no">function_chains</code> tingkat atas L2, tetapi tidak dengan <code translate="no">function_score</code> tingkat atas.</td></tr>
<tr><td style="text-align:left"><a href="/docs/id/with-iterators.md">Iterator pencarian</a></td><td style="text-align:left"><strong>Tidak kompatibel.</strong> Rantai Fungsi tidak dapat digunakan bersama iterator pencarian (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Tidak kompatibel.</strong> Permintaan tidak dapat menentukan baik <code translate="no">order_by</code> maupun <code translate="no">function_chains</code> secara bersamaan.</td></tr>
<tr><td style="text-align:left"><a href="/docs/id/search-aggregation.md">Agregasi pencarian</a></td><td style="text-align:left"><strong>L1 tidak kompatibel.</strong> Rantai <code translate="no">L1_RERANK</code> tidak dapat digunakan bersama <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/id/grouping-search.md">Pencarian berkelompok</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Didukung.</strong> Dalam pencarian biasa, rantai L1 dan L2 menerima <code translate="no">group_by_field</code>. Dalam pencarian hibrida, <code translate="no">group_by_field</code> tingkat permintaan dijalankan di setiap sub-pencarian, sementara rantai L2 tingkat atas mengendalikan urutan akhir dan pembentukan setelah <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Independen.</strong> Milvus secara otomatis mengambil bidang koleksi yang dirujuk oleh rantai tanpa menambahkannya ke respons; hanya bidang yang tercantum di <code translate="no">output_fields</code> yang muncul di setiap entitas yang dikembalikan. Lihat <a href="/docs/id/function-chain-overview.md">Ikhtisar Rantai Fungsi</a> untuk alur proyeksi input versus output.</td></tr>
<tr><td style="text-align:left">Bidang sistem</td><td style="text-align:left"><code translate="no">$id</code> bersifat read-only; <code translate="no">$score</code> dapat dibaca dan ditulis. Penulisan nama sistem lain yang diawali dengan <code translate="no">$</code> akan ditolak.</td></tr>
<tr><td style="text-align:left">Kardinalitas tahap</td><td style="text-align:left">Paling banyak satu rantai per tahap dalam sebuah permintaan; tahap yang duplikat dan rantai kosong (operator nol) akan ditolak.</td></tr>
</tbody>
</table>
