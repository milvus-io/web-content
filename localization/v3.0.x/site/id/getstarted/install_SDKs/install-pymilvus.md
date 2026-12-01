---
id: install-pymilvus.md
label: Install PyMilvus
related_key: SDK
summary: Pelajari cara menginstal SDK Python dari Milvus.
title: Menginstal Milvus Python SDK
---
<h1 id="Install-Milvus-Python-SDK" class="common-anchor-header">Menginstal Milvus Python SDK<button data-href="#Install-Milvus-Python-SDK" class="anchor-icon" translate="no">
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
    </button></h1><p>Halaman ini menjelaskan cara menginstal PyMilvus, SDK Python untuk Milvus, serta memilih dependensi opsional untuk basis data lokal atau model embedding.</p>
<h2 id="Requirements" class="common-anchor-header">Persyaratan<button data-href="#Requirements" class="anchor-icon" translate="no">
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
<li>PyMilvus 3.0.4 memerlukan Python 3.9 atau versi yang lebih baru untuk terhubung ke server Milvus jarak jauh.</li>
<li>Contoh Milvus Lite 3.2.2 lokal memerlukan Python 3.10 atau yang lebih baru serta platform yang didukung. Lihat <a href="/docs/id/milvus_lite.md">Jalankan Milvus Lite Secara Lokal</a>.</li>
<li>Pasang dependensi melalui <code translate="no">pip</code>. PyMilvus 3.0.4 memerlukan <code translate="no">protobuf&gt;=5.27.2</code>; jangan mem-pin <code translate="no">protobuf==3.20.0</code> secara terpisah. Anda tidak memerlukan <code translate="no">grpcio-tools</code> untuk menggunakan SDK ini.</li>
</ul>
<h2 id="Install-PyMilvus-via-pip" class="common-anchor-header">Instal PyMilvus melalui pip<button data-href="#Install-PyMilvus-via-pip" class="anchor-icon" translate="no">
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
    </button></h2><p>PyMilvus tersedia di <a href="https://pypi.org/project/pymilvus/">Python Package Index</a>.</p>
<div class="alert note">
Disarankan untuk menginstal versi PyMilvus yang sesuai dengan versi server Milvus yang telah Anda instal. Untuk informasi lebih lanjut, lihat <a href="/docs/id/release_notes.md">Catatan Rilis</a>.
</div>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus==3.0.4&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Proses ini menginstal klien untuk server Milvus jarak jauh. Proses ini tidak menginstal Milvus Lite atau model embedding.</p>
<p>Untuk basis data lokal yang digunakan dalam <a href="/docs/id/quickstart.md">Panduan Cepat</a>, instal paket tambahan ` <code translate="no">milvus-lite</code> ` dan paket Lite yang sesuai:</p>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus[milvus-lite]==3.0.4&quot;</span> <span class="hljs-string">&quot;milvus-lite==3.2.2&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Untuk alat bantu embedding, instal ekstensi terpisah " <code translate="no">model</code> ":</p>
<pre><code translate="no" class="language-bash">python3 -m pip install <span class="hljs-string">&quot;pymilvus[model]==3.0.4&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Di Windows, pip melewatkan paket tambahan " <code translate="no">milvus-lite</code> " dari PyMilvus 3.0.4 karena penanda platformnya. Perintah di atas secara eksplisit menyebutkan " <code translate="no">milvus-lite</code> ", sehingga akan terinstal di Windows selama paket " <code translate="no">faiss-cpu</code> " dan " <code translate="no">pyarrow</code> " tersedia untuk versi Python Anda.</p>
<h2 id="Verify-installation" class="common-anchor-header">Memverifikasi Instalasi<button data-href="#Verify-installation" class="anchor-icon" translate="no">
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
    </button></h2><p>Jika PyMilvus terinstal dengan benar, tidak akan ada pengecualian yang muncul saat Anda menjalankan perintah berikut.</p>
<pre><code translate="no" class="language-bash">python3 -c <span class="hljs-string">&quot;from pymilvus import MilvusClient&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>Ini memeriksa impor SDK, bukan koneksi server. Ikuti <a href="/docs/id/quickstart.md">Panduan Cepat</a> untuk membuat koleksi lokal, memasukkan data, dan menjalankan pencarian.</p>
<h2 id="Whats-next" class="common-anchor-header">Langkah selanjutnya<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Setelah menginstal PyMilvus, Anda dapat:</p>
<ul>
<li><p>Mempelajari operasi dasar Milvus:</p>
<ul>
<li><a href="/docs/id/manage-collections.md">Mengelola Koleksi</a></li>
<li><a href="/docs/id/manage-partitions.md">Mengelola Partisi</a></li>
<li><a href="/docs/id/insert-update-delete.md">Menyisipkan, Upsert, dan Menghapus</a></li>
<li><a href="/docs/id/single-vector-search.md">Pencarian Vektor Tunggal</a></li>
<li><a href="/docs/id/multi-vector-search.md">Pencarian Hibrida</a></li>
</ul></li>
<li><p>Jelajahi <a href="/api-reference/pymilvus/v3.0.x/About.md">referensi API PyMilvus</a></p></li>
</ul>
