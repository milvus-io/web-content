---
id: import-data.md
order: 1
title: Impor Data
summary: >-
  Halaman ini menjelaskan langkah-langkah untuk mengimpor data yang telah
  disiapkan.
---
<h1 id="Import-data" class="common-anchor-header">Impor data<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>Halaman ini menjelaskan prosedur untuk mengimpor data yang telah disiapkan.</p>
<h2 id="Before-you-start" class="common-anchor-header">Sebelum memulai<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>Anda telah menyiapkan data Anda dan membuatnya tersedia di Milvus dengan salah satu cara berikut:</p>
<ul>
<li><p>Menyimpan data ke dalam bucket Milvus.</p>
<p>Jika belum, Anda harus menggunakan <strong>RemoteBulkWriter</strong> untuk menyiapkan data Anda terlebih dahulu, dan pastikan bahwa data yang telah disiapkan telah ditransfer ke bucket Milvus pada instance MinIO yang dijalankan bersamaan dengan instance Milvus Anda. Untuk detailnya, lihat <a href="/docs/id/prepare-source-data.md">Siapkan Data Sumber</a>.</p></li>
<li><p>Simpan data di bucket eksternal yang kompatibel dengan S3 dan biarkan tugas impor membacanya secara langsung.</p>
<p>Impor massal biasa dapat membaca berkas JSON, JSONL, CSV, Parquet, dan NumPy langsung dari bucket eksternal yang kompatibel dengan S3 menggunakan opsi impor " <code translate="no">storage.*</code> " per permintaan, tanpa perlu menyalin berkas tersebut ke bucket Milvus terlebih dahulu. Untuk detailnya, lihat " <a href="#Import-from-an-external-S3-compatible-bucket">Impor dari bucket eksternal yang kompatibel dengan S3</a>".</p></li>
</ul></li>
<li><p>Anda telah membuat koleksi dengan skema yang Anda gunakan untuk mempersiapkan data Anda. Jika belum, lihat <a href="/docs/id/manage-collections.md">Kelola Koleksi</a>.</p></li>
</ul>
<div class="language-python">
<p>Potongan kode berikut ini membuat koleksi sederhana dengan skema yang ditentukan. Untuk informasi lebih lanjut mengenai parameter, lihat <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> dan <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> di referensi SDK.</p>
</div>
<div class="language-java">
<p>Potongan kode berikut ini membuat koleksi sederhana dengan skema yang ditentukan. Untuk informasi lebih lanjut mengenai parameter, lihat <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> di referensi SDK.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">Impor data<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Jika pipa Anda dapat mencoba kembali permintaan impor yang gagal atau habis waktunya, beri tanda pada pekerjaan tersebut dengan kunci idempotensi; lihat <a href="/docs/id/idempotent-import.md">Impor Massal Idempoten</a>.</p>
<p>Untuk mengimpor data yang telah disiapkan, Anda harus membuat pekerjaan impor sebagai berikut:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Isi permintaan berisi dua bidang:</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>Nama koleksi tujuan.</p></li>
<li><p><code translate="no">files</code></p>
<p>Daftar dari daftar jalur file relatif terhadap jalur akar bucket Milvus pada instance MinIO yang dijalankan bersamaan dengan instance Milvus Anda. Sub-daftar yang mungkin adalah sebagai berikut:</p>
<ul>
<li><p><strong>File JSON</strong></p>
<p>Jika berkas yang disiapkan berformat JSON, <strong>setiap sub-daftar harus berisi jalur ke satu berkas JSON yang telah disiapkan</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>File Parquet</strong></p>
<p>Jika berkas yang disiapkan berformat Parquet, <strong>setiap sub-daftar harus berisi jalur ke satu berkas Parquet yang telah disiapkan</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>Hasil yang mungkin diperoleh adalah sebagai berikut:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">Impor dari bucket eksternal yang kompatibel dengan S3<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>Alih-alih menyalin berkas ke bucket Milvus, Anda dapat mengarahkan tugas impor langsung ke bucket eksternal yang kompatibel dengan S3 dengan meneruskan opsi ` <code translate="no">storage.*</code> ` dalam peta ` <code translate="no">options</code> ` pada badan permintaan. Pekerjaan impor tersebut kemudian memiliki koneksi sumber khusus: semua file data dibaca dari bucket sumber yang Anda tentukan, sementara segmen, indeks, file perantara, dan hasil impor tetap ditulis ke penyimpanan yang telah dikonfigurasi di kluster tersebut.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>Opsi</th><th>Persyaratan / nilai default</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>Opsional. Hanya <code translate="no">remote</code> yang didukung dan ini merupakan nilai default.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>Wajib. Sebuah host atau <code translate="no">host:port</code>, tanpa skema, kredensial, jalur, kueri, atau fragmen, misalnya <code translate="no">s3.us-east-1.amazonaws.com</code>.</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>Diperlukan. Nama bucket S3 yang valid.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>Diperlukan. Kunci akses statis dari bucket sumber.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>Wajib. Kunci rahasia statis yang sesuai dengan kunci akses.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>Boolean opsional, secara default bernilai ` <code translate="no">true</code> `.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>Opsional. Jika diabaikan, penemuan wilayah melalui SDK penyimpanan akan berlaku.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>Boolean opsional, secara default bernilai ` <code translate="no">false</code> `.</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>Nama opsi peka huruf besar/kecil. Menyertakan opsi apa pun yang ber <code translate="no">storage.*</code> memerlukan konfigurasi sumber yang lengkap dan mandiri: sumber tidak pernah mewarisi kredensial kluster, pengaturan IAM, bucket, atau jalur akar. Opsi yang hilang, duplikat, tidak dikenal, atau berformat salah akan menyebabkan permintaan gagal sebelum pekerjaan dijadwalkan.</li>
<li><code translate="no">files</code> adalah kunci objek lengkap <strong>relatif terhadap bucket sumber</strong>, seperti <code translate="no">exports/part-000.parquet</code>. Awalan <code translate="no">/</code> dan skema URI (<code translate="no">s3://</code>, <code translate="no">https://</code>) ditolak, dan kunci diteruskan ke bucket sumber apa adanya: tidak ada jalur akar yang ditambahkan di depan, dan komponen titik atau pemisah yang berulang tidak dinormalisasi. Kunci yang mengandung tanda titik dua tetap valid.</li>
<li>Izin baca objek (GET/HEAD) sudah cukup jika ` <code translate="no">storage.region</code> ` disertakan; jika `region` diabaikan, mungkin diperlukan penemuan lokasi bucket. Proses impor hanya membaca dari bucket sumber — kegagalan sumber tidak akan beralih ke pembacaan bucket Milvus.</li>
<li><code translate="no">storage.*</code> Nilai-nilai, termasuk kredensial, disamarkan dalam log dan dihapus dari tugas impor begitu tugas tersebut mencapai status akhir.</li>
</ul>
</div>
<p><strong>Batasan impor bucket eksternal</strong></p>
<ul>
<li><code translate="no">storage.*</code> Opsi hanya didukung untuk impor file biasa (JSON, JSONL, CSV, Parquet, NumPy). Opsi tersebut tidak dapat digabungkan dengan pemulihan cadangan, impor berbasis snapshot, atau impor segmen yang hanya dapat dihapus.</li>
<li>Impor bucket eksternal ditolak pada klaster dengan topologi replikasi (CDC), bahkan ketika impor biasa pada klaster yang direplikasi diaktifkan dengan komit manual.</li>
<li>Semua proxy, koordinator, dan pekerja impor di kluster harus ditingkatkan ke versi yang mendukung opsi-opsi ini sebelum Anda menggunakannya. Pekerja versi lama akan mengabaikan opsi yang tidak dikenal tanpa pemberitahuan dan membaca dari penyimpanan kluster sebagai gantinya.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> parameter<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> adalah pembungkus tipis di sekit <code translate="no">POST /v2/vectordb/jobs/import/create</code>. Selain
contoh di atas, ia mengekspos parameter berikut (PyMilvus 2.6 dan seterusnya).</p>
<table>
<thead>
<tr><th>Parameter</th><th>Tipe</th><th>Deskripsi</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>Alamat server, misalnya <code translate="no">http://127.0.0.1:19530</code> atau <code translate="no">https://api.cloud.zilliz.com</code>.</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>Koleksi tujuan.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>Database tujuan. Dikirim sebagai header <code translate="no">DB-Name</code> untuk RBAC.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>File yang sudah tersedia di instance Milvus, misalnya di MinIO. Ini adalah <strong>jalur di sisi server, bukan URL objek</strong>. Setiap sub-daftar adalah satu berkas JSON atau Parquet, atau satu set berkas NumPy. Ketika <code translate="no">options</code> membawa pengaturan sumber <code translate="no">storage.*</code>, setiap entri justru merupakan kunci objek relatif terhadap bucket sumber eksternal; lihat <a href="#Import-from-an-external-S3-compatible-bucket">Impor dari bucket eksternal yang kompatibel dengan S3</a>.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>Partisi tujuan. Diteruskan melalui argumen kata kunci tambahan, bukan parameter yang dideklarasikan, sehingga mudah terlewatkan dalam tanda tangan fungsi. Biarkan kosong untuk koleksi yang menggunakan kunci partisi.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>URL objek tunggal di penyimpanan objek cloud. Digantikan oleh <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>URL objek di penyimpanan objek cloud, misalnya <code translate="no">s3://bucket/prefix/1.parquet</code>. Setiap sub-daftar adalah satu objek atau satu awalan yang diakhiri dengan <code translate="no">/</code>. Gunakan ini <strong>sebagai pengganti</strong> <code translate="no">files</code>; keduanya adalah transportasi yang berbeda, bukan sinonim.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>ID kluster Zilliz Cloud.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>ID proyek Zilliz Cloud, untuk basis data proyek.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>Wilayah basis data proyek.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>Kunci API, atau <code translate="no">username:password</code> untuk instans yang dihosting sendiri.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td>Kredensial penyimpanan objek untuk <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>Token sesi untuk kredensial penyimpanan objek jangka pendek.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>Volume Zilliz Cloud yang akan diimpor. Membutuhkan <code translate="no">data_paths</code>.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td>Jalur di dalam <code translate="no">volume_name</code>. Setiap subdaftar merupakan satu berkas atau satu awalan yang diakhiri dengan <code translate="no">/</code>.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> atau <code translate="no">str</code></td><td>Verifikasi sertifikat TLS server; <code translate="no">True</code> secara default. Sebuah string diperlakukan sebagai jalur bundel CA.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> atau <code translate="no">tuple</code></td><td>Sertifikat klien untuk TLS timbal balik: jalur berkas, atau pasangan <code translate="no">('cert', 'key')</code>.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>Header HTTP tambahan yang digabungkan ke dalam permintaan; nilai pemanggil yang diutamakan. Gunakan ini untuk mengirim kunci idempotensi, misalnya <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code>; lihat <a href="/docs/id/idempotent-import.md">Impor Massal Idempotensi</a>.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>Opsi impor tambahan diteruskan ke server dalam badan permintaan, seperti ` <code translate="no">auto_commit</code>`, atau kunci ` <code translate="no">storage.*</code> ` yang membaca berkas sumber dari bucket eksternal yang kompatibel dengan S3; lihat <a href="#Import-from-an-external-S3-compatible-bucket">Impor dari bucket eksternal yang kompatibel dengan S3</a>.</td></tr>
</tbody>
</table>
<p>Argumen kata kunci yang tersisa diteruskan ke <code translate="no">requests.post</code>, sehingga <code translate="no">timeout</code> dan <code translate="no">proxies</code>
berfungsi seperti di sana. Pembungkus ini mengirimkan batas waktu 20 detik secara default.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">Impor snapshot dalam replikasi CDC<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>Impor berbasis snapshot mendukung satu opsi tambahan yang memotong bagian akhir snapshot pada titik flush per-saluran di kluster sumber sehingga pemutaran ulang CDC tidak menduplikasinya. Impor berbasis snapshot ke dalam koleksi yang sudah ada merupakan bagian dari alat cadangan dan pemulihan, bukan alur impor reguler; untuk detailnya, lihat <a href="/docs/id/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">dokumentasi Milvus CDC</a>.</p>
<h2 id="Check-import-progress" class="common-anchor-header">Periksa kemajuan impor<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>Setelah Anda mendapatkan ID tugas impor, Anda dapat memeriksa kemajuan impor sebagai berikut:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Respons yang mungkin muncul adalah sebagai berikut:</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">Daftar Pekerjaan Impor<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Anda dapat menampilkan daftar semua tugas impor yang terkait dengan koleksi tertentu sebagai berikut:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Nilai-nilai yang mungkin adalah sebagai berikut:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Limitations" class="common-anchor-header">Batasan<button data-href="#Limitations" class="anchor-icon" translate="no">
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
<li><p>Ukuran setiap file impor tidak boleh melebihi <strong>16 GB</strong>.</p></li>
<li><p>Jumlah maksimum berkas per permintaan impor tidak boleh melebihi <strong>1024</strong>. Setiap permintaan impor dapat menampung data sebanyak 16 GB per berkas * 1024 berkas = 16 TB.</p></li>
<li><p>Jumlah maksimum permintaan impor yang berjalan secara bersamaan dibatasi hingga 1. <strong>024</strong>.</p></li>
</ul>
<ul>
<li><p>Hanya satu nama partisi yang dapat ditentukan dalam permintaan impor. Jika tidak ada nama partisi yang ditentukan, data akan dimasukkan ke dalam partisi default. Selain itu, Anda tidak dapat menetapkan nama partisi dalam permintaan impor jika Anda telah menetapkan Kunci Partisi di koleksi target.</p></li>
<li><p>Opsi " <code translate="no">storage.*</code> " yang membaca berkas sumber dari bucket eksternal hanya berlaku untuk impor berkas biasa. Opsi ini tidak dapat digabungkan dengan pemulihan cadangan, impor berbasis snapshot, impor segmen "delete-only", atau topologi replikasi (CDC). Untuk detailnya, lihat <a href="#Import-from-an-external-S3-compatible-bucket">"Impor dari bucket eksternal yang kompatibel dengan S3</a>".</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">Batasan<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>Sebelum mengimpor data, pastikan Anda telah memahami batasan-batasan terkait perilaku Milvus berikut ini:</p>
<ul>
<li><p>Batasan terkait perilaku "Load":</p>
<ul>
<li>Jika koleksi telah dimuat sebelum impor, Anda dapat menggunakan fungsi " <code translate="no">refresh_load</code> " untuk memuat data yang baru diimpor setelah proses impor selesai.</li>
</ul></li>
<li><p>Batasan terkait perilaku kueri &amp; pencarian:</p>
<ul>
<li><p>Sebelum status pekerjaan impor menjadi <strong>"Selesai"</strong>, data yang baru diimpor dijamin tidak akan terlihat dalam kueri dan pencarian.</p></li>
<li><p>Setelah status pekerjaan menjadi " <strong>Selesai</strong>",</p>
<ul>
<li><p>jika koleksi belum dimuat, Anda dapat menggunakan fungsi ` <code translate="no">load</code> ` untuk memuat data yang baru diimpor.</p></li>
<li><p>Jika koleksi sudah dimuat, Anda dapat memanggil ` <code translate="no">load(is_refresh=True)</code> ` untuk memuat data yang diimpor.</p></li>
</ul></li>
</ul></li>
<li><p>Batasan terkait perilaku penghapusan:</p>
<ul>
<li><p>Sebelum status pekerjaan impor menjadi <strong>"Selesai</strong>", penghapusan tidak dijamin dan mungkin berhasil atau tidak.</p></li>
<li><p>Penghapusan setelah status pekerjaan menjadi " <strong>Selesai</strong> " dijamin akan berhasil.</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">Rekomendasi<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>Kami sangat merekomendasikan penggunaan fitur impor multi-file, yang memungkinkan Anda mengunggah beberapa file dalam satu permintaan. Metode ini tidak hanya menyederhanakan proses impor tetapi juga secara signifikan meningkatkan kinerja impor. Selain itu, dengan menggabungkan unggahan Anda, Anda dapat mengurangi waktu yang dihabiskan untuk pengelolaan data dan membuat alur kerja Anda lebih efisien.</p>
