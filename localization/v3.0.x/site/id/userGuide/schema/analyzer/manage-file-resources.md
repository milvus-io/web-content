---
id: manage-file-resources.md
title: Mengelola Sumber Daya Berkas
summary: >-
  Mendaftarkan dan mengelola berkas kamus eksternal yang dapat dimuat oleh
  penganalisis teks Milvus saat runtime.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Mengelola Sumber Daya Berkas<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>Sumber daya berkas</strong> adalah referensi yang terdaftar di server ke berkas kamus eksternal yang digunakan oleh penganalisis teks saat runtime. Di Milvus 3.0, empat komponen penganalisis dapat memuat kamusnya dari sumber daya berkas alih-alih dari array inline:</p>
<table>
   <tr>
     <th><p><strong>Komponen penganalisis</strong></p></th>
     <th><p><strong>Parameter yang menerima sumber daya berkas</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/id/jieba-tokenizer.md">Tokenizer Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/id/stop-filter.md">Filter penghenti</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/id/decompounder-filter.md">Filter pemisah kata majemuk</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/id/synonym-filter.md">Filter sinonim</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Sumber daya berkas memecahkan dua masalah praktis terkait array kamus inline:</p>
<ul>
<li><p>Kamus asli berukuran besar. Kosakata Jieba dalam bahasa Mandarin bisa mencapai puluhan ribu baris; tabel sinonim biasanya berisi ribuan aturan. Menyertakannya secara langsung ke dalam konfigurasi penganalisis tidak praktis.</p></li>
<li><p>Kamus yang sama biasanya digunakan bersama di seluruh koleksi. Dengan mendaftarkannya sekali, lalu merujuknya berdasarkan nama, skema tetap ringkas dan pembaruan kamus dapat dilakukan dalam satu operasi saja.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Jenis sumber daya berkas<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus mendukung dua jenis sumber daya berkas dengan tanggung jawab pengelolaan yang berbeda:</p>
<table>
   <tr>
     <th><p><strong>Jenis</strong></p></th>
     <th><p><strong>Di mana file tersebut disimpan</strong></p></th>
     <th><p><strong>Siapa yang mengelola berkas</strong></p></th>
     <th><p><strong>Kesesuaian</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Jarak jauh</strong></p></td>
     <td><p>Di penyimpanan objek (MinIO / S3 / GCS / Azure) yang sudah dikonfigurasi untuk digunakan oleh kluster Milvus Anda</p></td>
     <td><p>Milvus, melalui API klien <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Direkomendasikan untuk sebagian besar penerapan.</p></td>
   </tr>
   <tr>
     <td><p><strong>Lokal</strong></p></td>
     <td><p>Di jalur absolut yang sama pada sistem berkas lokal setiap komponen Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>Anda — memasang file tersebut sendiri, misalnya melalui volume Kubernetes</p></td>
     <td><p>Skenario open-source / self-hosted di mana Anda lebih memilih mengelola berkas kamus di luar Milvus.</p></td>
   </tr>
</table>
<p>Sisa halaman ini akan membahas kedua jenis tersebut, dimulai dengan jenis jarak jauh yang lebih umum.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Direktori yang diizinkan dan batasan ukuran<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 memperkenalkan batasan penerimaan yang berlaku untuk sumber daya <strong>yang baru dibuat</strong> dan kamus penganalisis:</p>
<table>
   <tr>
     <th><p><strong>Apa yang Anda tempatkan</strong></p></th>
     <th><p><strong>Tempat penyimpanan default</strong></p></th>
     <th><p><strong>Dikonfigurasi oleh</strong></p></th>
   </tr>
   <tr>
     <td><p>Sumber daya file jarak jauh (objek terdaftar)</p></td>
     <td><p>Kunci objek yang dimulai dengan <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — misalnya <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (awalan kunci objek lengkap; jika kosong, menggunakan akar penyimpanan ditambah <code translate="no">file_resource</code>; perlu dilakukan restart)</p></td>
   </tr>
   <tr>
     <td><p>Sumber daya file pada penyebaran di disk lokal</p></td>
     <td><p>Jalur absolut di bawah <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (default <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (direktori absolut; jalur permintaan lokal dapat bersifat relatif terhadapnya)</p></td>
   </tr>
   <tr>
     <td><p>Kamus penganalisis lokal (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Jalur di bawah <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (default <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (direktori absolut; jalur kamus relatif digabungkan ke dalamnya; perlu restart)</p></td>
   </tr>
</table>
<p>Batas ukuran, keduanya secara default <strong>64 MiB</strong>:</p>
<ul>
<li>Sumber daya file yang terdaftar: <code translate="no">common.fileResource.maxFileSize</code> (default <code translate="no">64m</code>). Milvus membaca objek selama <code translate="no">add_file_resource</code> dan menolak file yang lebih besar.</li>
<li>Kamus penganalisis: <code translate="no">function.analyzer.max_dict_size</code> (default <code translate="no">67108864</code> byte), diterapkan saat penganalisis baru atau yang diubah memuat kamusnya.</li>
</ul>
<p>Aturan kompatibilitas: <strong>pendaftaran dan skema yang sudah ada tidak diperiksa ulang.</strong> Sumber daya yang terdaftar sebelum batas waktu tetap berfungsi, dan jalur kamus yang diselesaikan pada saat pembuatan skema tetap dipertahankan, sehingga skema yang dibuat sebelumnya tidak akan ditargetkan ulang jika Anda kemudian mengubah direktori dasar. Perubahan pada <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code>, dan <code translate="no">function.analyzer.max_dict_size</code> memerlukan restart.</p>
<h2 id="Prerequisites" class="common-anchor-header">Prasyarat<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Untuk sumber daya file <strong>jarak jauh</strong>, penyebaran Milvus Anda harus dikonfigurasi dengan penyimpanan objek. Sebagian besar penyebaran sudah demikian — periksa bagian <code translate="no">minio:</code> pada <code translate="no">milvus.yaml</code> (atau nilai Helm chart yang setara). Perhatikan nilai <code translate="no">bucketName</code> dan <code translate="no">rootPath</code>; Anda akan membutuhkannya saat mendaftarkan sumber daya file. Pendaftaran baru harus menempatkan objek di bawah awalan kunci objek yang diizinkan — secara default, akar penyimpanan ditambah <code translate="no">file_resource/</code> (lihat <a href="#allowed-directories-and-size-limits">Direktori yang diizinkan dan batas ukuran</a>).</p></li>
<li><p>Untuk sumber daya file <strong>lokal</strong>, Anda harus dapat menempatkan file di setiap pod/kontainer Milvus pada jalur absolut yang sama. Cara melakukannya bergantung pada penyebaran Anda (bind mount, volume yang didukung ConfigMap, kontainer inisialisasi, dll.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Mendaftarkan sumber daya file jarak jauh<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Mendaftarkan sumber daya file jarak jauh adalah alur kerja tiga langkah: <strong>unggah</strong> file ke penyimpanan objek, <strong>daftarkan</strong> ke Milvus dengan nama yang dipilih, lalu <strong>rujuk</strong> dari penganalisis mana pun yang membutuhkannya.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Langkah 1. Unggah berkas kamus ke penyimpanan objek<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Gunakan alat Anda sendiri (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code>, atau klien apa pun yang kompatibel dengan S3) untuk menempatkan berkas tersebut di bucket yang telah dikonfigurasi untuk digunakan oleh Milvus.</p>
<p>Misalnya, jika <code translate="no">milvus.yaml</code> berisi:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Mengunggah berkas bernama <code translate="no">chinese_terms.txt</code> di bawah subdirektori default <code translate="no">file_resource</code> akan menempatkan objek tersebut di <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>Argumen ` <code translate="no">path</code> ` yang akan Anda berikan ke ` <code translate="no">add_file_resource</code> ` pada Langkah 2 adalah <strong>kunci objek lengkap, termasuk awalan `rootPath` dan direktori ` <code translate="no">file_resource</code> `</strong> — untuk contoh di atas, ` <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>`. Subdirektori bersarang di bawah awalan diperbolehkan, misalnya ` <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>`. Dua kegagalan yang mungkin terjadi:</p>
<ul>
<li>Kunci di luar awalan yang diizinkan (misalnya, hanya <code translate="no">&quot;file/chinese_terms.txt&quot;</code> atau <code translate="no">&quot;chinese_terms.txt&quot;</code>) akan ditolak dengan pesan kesalahan <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Kunci di bawah awalan yang objeknya tidak ada akan ditolak dengan pesan kesalahan " <code translate="no">file resource path not exist</code> " — unggah berkasnya terlebih dahulu, lalu coba lagi.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Langkah 2. Daftarkan berkas tersebut dengan <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> validasi secara sinkron: panggilan hanya akan kembali setelah Milvus memastikan bahwa objek tersebut ada di <code translate="no">path</code> di penyimpanan objek yang dikonfigurasi <strong>dan</strong> ukurannya tidak melebihi batas (Milvus membaca objek pada saat pendaftaran; batas default adalah 64 MiB melalui <code translate="no">common.fileResource.maxFileSize</code>). Jika objek tidak ditemukan, panggilan ini akan memicu kesalahan " <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code>"; jika ukurannya terlalu besar, panggilan ini akan gagal dengan kesalahan " <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> " — perkecil ukuran berkas atau tingkatkan batas sebelum mencoba lagi.</p>
<p>Panggilan ini bersifat idempoten untuk pendaftaran yang tidak berubah: memanggil ` <code translate="no">add_file_resource</code> ` dua kali dengan ` <code translate="no">name</code> ` dan ` <code translate="no">path</code> ` yang sama tidak akan membuat duplikat, dan pendaftaran yang tidak berubah tidak akan diperiksa ulang. Mendaftarkan ` <code translate="no">name</code> ` yang sama dengan ` <code translate="no">path</code> ` yang berbeda akan gagal dengan kesalahan ` <code translate="no">file resource &lt;name&gt; already exists</code> ` — hapus sumber daya tersebut terlebih dahulu jika Anda perlu mengarahkan nama tersebut ke file lain.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Langkah 3. Merujuk sumber daya berkas dari penganalisis<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Di mana pun parameter penganalisis menerima referensi berkas (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), gunakan bentuk jarak jauh kanonik:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Keempat parameter penganalisis tersebut menggunakan bentuk yang sama; hanya kunci penganalisis di sekitarnya yang berbeda. Untuk contoh konkret per penganalisis, lihat tokenizer Jieba, filter Stop, filter Decompounder, dan filter Sinonim.</p>
<p>Nama parameternya adalah <code translate="no">resource_name</code> dan <code translate="no">file_name</code> — bukan <code translate="no">name</code> dan <code translate="no">file</code>. Menggunakan <code translate="no">name</code> / <code translate="no">file</code> (atau <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> alih-alih <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) akan memicu <code translate="no">MilvusException</code> saat pembuatan analis dengan pesan seperti <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">Daftar sumber daya berkas<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> mengembalikan daftar objek ` <code translate="no">FileResourceInfo</code> `, masing-masing dengan atribut ` <code translate="no">.name</code> ` dan ` <code translate="no">.path</code> `. Kluster kosong mengembalikan ` <code translate="no">[]</code>`. Tidak ada ` <code translate="no">get</code>` per sumber daya; ` <code translate="no">list_file_resources</code> ` adalah satu-satunya API baca.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Menghapus sumber daya berkas<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> adalah idempoten: memanggilnya untuk nama yang tidak ada akan mengembalikan <code translate="no">None</code> tanpa menimbulkan kesalahan.</p>
<p>Sebelum menghapus sumber daya berkas, hapus atau ubah koleksi apa pun yang konfigurasi penganalisisnya merujuk ke sumber daya tersebut. Menyimpan sumber daya berkas hingga tidak ada koleksi yang bergantung padanya akan menghindari risiko kegagalan pencarian penganalisis setelah sumber daya tersebut hilang.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Gunakan sumber daya berkas lokal<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Sumber daya file <strong>lokal</strong> mengarah langsung ke jalur pada sistem file lokal setiap komponen Milvus. Tidak ada panggilan ` <code translate="no">add_file_resource</code> ` — Milvus tidak melacak sumber daya lokal. Anda menempatkan file tersebut di jalur yang sama pada setiap pod atau kontainer yang relevan secara manual, lalu merujuknya berdasarkan jalur:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Jalur kamus lokal diselesaikan berdasarkan direktori kamus penganalisis — <code translate="no">function.analyzer.local_resource_path</code>, default <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (misalnya <code translate="no">/var/lib/milvus/data/analyzer</code>). Jalur <strong>relatif</strong> <code translate="no">path</code> digabungkan ke direktori tersebut, dan jalur absolut yang telah diselesaikan disimpan bersama skema, sehingga perubahan pada direktori dasar di kemudian hari tidak akan memengaruhi skema yang sudah ada. Jalur <strong>absolut</strong> harus berada di bawah direktori tersebut; jalur di luarnya akan ditolak, begitu pula jalur yang mengandung tautan simbolis (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). Berkas itu sendiri harus berupa berkas biasa, dan ukurannya dibatasi oleh <code translate="no">function.analyzer.max_dict_size</code> (default 64 MiB) saat penganalisis baru atau yang diubah memuatnya.</p>
<p>Perhatikan perbedaan direktori: kamus penganalisis lokal berada di bawah <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, sedangkan direktori <code translate="no">&lt;localStorage.path&gt;/file_resource</code> yang dijelaskan dalam <a href="#allowed-directories-and-size-limits">Direktori yang Diizinkan dan Batas Ukuran</a> berlaku untuk sumber daya yang dikelola melalui <code translate="no">add_file_resource</code> pada penyebaran di disk lokal.</p>
<p>Sumber daya berkas lokal hanya berlaku pada implementasi di mana Anda mengontrol sistem berkas DataNodes, QueryNodes, dan StreamingNodes — umumnya Milvus yang dihosting sendiri pada bare-metal atau pada kluster Kubernetes di mana Anda dapat menambahkan pemasangan volume. File tersebut harus berada di jalur absolut yang persis sama di setiap komponen; jika tidak, beberapa node akan gagal saat memuat penganalisis.</p>
<p>File tersebut dibuka saat penganalisis pertama kali dibuat. Jika jalur tersebut tidak ada pada saat itu, pembuatan penganalisis akan gagal dengan pesan " <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code>".</p>
<h2 id="Considerations" class="common-anchor-header">Pertimbangan<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>Ketersediaan di seluruh kluster tidak terjadi secara instan.</strong> Setelah ` <code translate="no">add_file_resource</code> ` kembali, Milvus menyinkronkan berkas tersebut ke setiap komponen yang membutuhkannya. Selama jendela waktu singkat ini, koleksi yang merujuk pada sumber daya tersebut mungkin gagal dibuat di node yang belum disinkronkan. Solusi umumnya adalah mencoba kembali panggilan pembuatan setelah beberapa detik.</p></li>
<li><p><strong>Hapus hanya jika tidak ada koleksi yang bergantung pada sumber daya tersebut.</strong> Hapus atau ubah konfigurasi koleksi mana pun yang pengaturannya merujuk ke sumber daya tersebut sebelum memanggil ` <code translate="no">remove_file_resource</code>`, untuk menghindari pencarian pengatur yang gagal menemukan berkas.</p></li>
<li><p><strong>Hanya metadata.</strong> ` <code translate="no">list_file_resources()</code> ` mengembalik <code translate="no">name</code>, dan ` <code translate="no">path</code> ` — tidak ada informasi ukuran, checksum, waktu unggah, atau metadata lainnya. Catat versi kamus menggunakan konvensi penamaan Anda sendiri jika diperlukan.</p></li>
</ul>
