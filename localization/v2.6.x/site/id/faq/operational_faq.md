---
id: operational_faq.md
summary: >-
  Temukan jawaban atas pertanyaan-pertanyaan yang sering diajukan mengenai
  operasional di Milvus.
title: Pertanyaan Umum (FAQ) Operasional
---
<h1 id="Operational-FAQ" class="common-anchor-header">Pertanyaan Umum (FAQ) Operasional<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">Apa itu delegator QueryNode, dan apa saja tanggung jawabnya?</h4><p>Saat sebuah koleksi dimuat, QueryNode berlangganan ke saluran DML untuk pesan insert dan delete yang berasal dari antrian pesan. QueryNode yang berlangganan ke saluran-saluran ini, yang dikenal sebagai delegator, bertanggung jawab atas:</p>
<ul>
<li>Mengelola segmen yang bertambah yang memerlukan memori tambahan akibat proses penyisipan yang sedang berlangsung.</li>
<li>Menerima pesan penghapusan dan meneruskannya ke QueryNode lain yang menyimpan segmen terkait.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Bagaimana cara mengidentifikasi node delegator untuk sebuah koleksi?</h4><p>Gunakan Birdwatcher.</p>
<p>Instal Birdwatcher sesuai <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">petunjuk ini</a>, lalu jalankan perintah berikut:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Parameter apa saja yang dapat disesuaikan jika penggunaan memori node kueri tidak seimbang?</h4><p>Terkadang, penggunaan memori node kueri bervariasi karena beberapa di antaranya bertindak sebagai delegator yang menggunakan lebih banyak RAM. Jika penggunaan memori delegator tinggi, sesuaikan `queryCoord.delegatorMemoryOverloadFactor` untuk memindahkan segmen yang disegel ke node lain dan mengurangi penggunaan RAM.</p>
<ul>
<li>Nilai defaultnya adalah 0,1.</li>
<li>Meningkatkan nilai ini (misalnya, menjadi 0,3 atau lebih tinggi) akan menyebabkan sistem memindahkan lebih banyak segmen tertutup dari delegator yang kelebihan beban ke QueryNodes lain, sehingga membantu menyeimbangkan penggunaan memori. Anda juga dapat mencoba meningkatkan nilai hingga 1, yang berarti tidak ada segmen tertutup yang akan dimuat di node delegator.</li>
</ul>
<p>Jika Anda tidak ingin me-restart cluster, Anda dapat memodifikasi konfigurasi Milvus menggunakan birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Bagaimana cara mengatur `shard_num` untuk sebuah koleksi?</h4><p>Sebagai praktik terbaik, untuk koleksi dengan vektor berdimensi 768, disarankan untuk menggunakan setidaknya 1 shard per ~100 juta vektor. Untuk kasus penggunaan penulisan yang intensif, gunakan 4 shard per ~100 juta vektor.</p>
<p>Misalnya, jika Anda memiliki 100 juta vektor, gunakan 1–4 shard. Jika Anda memiliki 500 juta vektor, gunakan 5–10 shard.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Bagaimana jika saya gagal menarik gambar Docker Milvus dari Docker Hub?</h4><p>Jika Anda gagal mengunduh gambar Docker Milvus dari Docker Hub, coba tambahkan cermin registri lainnya.</p>
<p>Pengguna dari Tiongkok Daratan dapat menambahkan URL “https://registry.docker-cn.com” ke array registry-mirrors di <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Apakah Docker satu-satunya cara untuk menginstal dan menjalankan Milvus?</h4><p>Docker adalah cara yang efisien untuk menerapkan Milvus, tetapi bukan satu-satunya cara. Anda juga dapat menerapkan Milvus dari kode sumber. Hal ini memerlukan Ubuntu (18.04 atau lebih tinggi) atau CentOS (7 atau lebih tinggi). Lihat <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">Membangun Milvus dari Kode Sumber</a> untuk informasi lebih lanjut.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Apa saja faktor utama yang memengaruhi recall?</h4><p>Recall terutama dipengaruhi oleh jenis indeks dan parameter pencarian.</p>
<p>Untuk indeks FLAT, Milvus melakukan pemindaian menyeluruh dalam sebuah koleksi, dengan hasil 100%.</p>
<p>Untuk indeks IVF, parameter nprobe menentukan cakupan pencarian di dalam koleksi. Meningkatkan nilai nprobe akan meningkatkan proporsi vektor yang dicari dan nilai recall, tetapi akan menurunkan kinerja kueri.</p>
<p>Untuk indeks HNSW, parameter `ef` menentukan luas pencarian pada graf. Meningkatkan nilai `ef` akan meningkatkan jumlah titik yang dicari pada graf serta nilai recall, namun akan menurunkan kinerja kueri.</p>
<p>Untuk informasi lebih lanjut, lihat <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">Indeks Vektor</a>.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Mengapa perubahan yang saya lakukan pada berkas konfigurasi tidak berlaku?</h4><p>Milvus tidak mendukung modifikasi berkas konfigurasi selama runtime. Anda harus me-restart Milvus Docker agar perubahan berkas konfigurasi berlaku.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Bagaimana cara mengetahui apakah Milvus telah berhasil dimulai?</h4><p>Jika Milvus dijalankan menggunakan Docker Compose, jalankan perintah ` <code translate="no">docker ps</code> ` untuk melihat berapa banyak kontainer Docker yang sedang berjalan dan memeriksa apakah layanan Milvus telah dimulai dengan benar.</p>
<p>Untuk Milvus standalone, Anda seharusnya dapat melihat setidaknya tiga kontainer Docker yang sedang berjalan, satu di antaranya adalah layanan Milvus dan dua lainnya adalah layanan manajemen dan penyimpanan etcd. Untuk informasi lebih lanjut, lihat <a href="/docs/id/v2.6.x/install_standalone-docker.md">Menginstal Milvus Standalone</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Mengapa waktu dalam berkas log berbeda dengan waktu sistem?</h4><p>Perbedaan waktu ini biasanya disebabkan oleh fakta bahwa mesin host tidak menggunakan Waktu Universal Terkoordinasi (UTC).</p>
<p>File log di dalam gambar Docker menggunakan UTC secara default. Jika mesin host Anda tidak menggunakan UTC, masalah ini mungkin terjadi.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Bagaimana cara mengetahui apakah CPU saya mendukung Milvus?</h4><p>Operasi komputasi Milvus bergantung pada dukungan CPU terhadap set instruksi ekstensi SIMD (Single Instruction, Multiple Data). Apakah CPU Anda mendukung set instruksi ekstensi SIMD sangat penting untuk pembuatan indeks dan pencarian kesamaan vektor di dalam Milvus. Pastikan CPU Anda mendukung setidaknya salah satu dari set instruksi SIMD berikut:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Jalankan perintah `lscpu` untuk memeriksa apakah CPU Anda mendukung set instruksi SIMD yang disebutkan di atas:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Mengapa Milvus menampilk <code translate="no">illegal instruction</code> ” saat startup?</h4><p>Milvus memerlukan CPU Anda untuk mendukung salah satu set instruksi SIMD berikut: SSE4.2, AVX, AVX2, atau AVX512. CPU harus mendukung setidaknya salah satu dari set instruksi tersebut agar Milvus dapat beroperasi dengan normal. Kesalahan " <code translate="no">illegal instruction</code> " yang muncul saat startup menandakan bahwa CPU Anda tidak mendukung salah satu dari keempat set instruksi tersebut.</p>
<p>Lihat <a href="/docs/id/v2.6.x/prerequisite-docker.md">Dukungan CPU untuk Set Instruksi SIMD</a>.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Apakah saya dapat menginstal Milvus di Windows?</h4><p>Ya. Anda dapat menginstal Milvus di Windows baik dengan mengkompilasi dari kode sumber maupun dari paket biner.</p>
<p>Lihat <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Menjalankan Milvus di Windows</a> untuk mempelajari cara menginstal Milvus di Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Saya mengalami kesalahan saat menginstal pymilvus di Windows. Apa yang harus saya lakukan?</h4><p>Silakan coba gunakan perintah berikut untuk memperbarui pymilvus ke versi terbaru.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Apakah saya bisa mengimplementasikan Milvus saat tidak terhubung ke internet?</h4><p>Ya. Anda dapat menginstal Milvus di lingkungan offline. Lihat " <a href="/docs/id/v2.6.x/install_offline-helm.md">Menginstal Milvus Secara Offline</a> " untuk informasi lebih lanjut.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Di mana saya bisa menemukan log yang dihasilkan oleh Milvus?</h4><p>Log Milvus secara default dicetak ke stout (output standar) dan stderr (kesalahan standar), namun kami sangat menyarankan untuk mengalihkan log Anda ke volume persisten di lingkungan produksi. Untuk melakukannya, perbarui ` <code translate="no">log.file.rootPath</code> ` di <strong>`milvus.yaml</strong>`. Dan jika Anda mengimplementasikan Milvus dengan chart ` <code translate="no">milvus-helm</code> `, Anda juga perlu mengaktifkan log persistence terlebih dahulu melalui ` <code translate="no">--set log.persistence.enabled=true</code>`.</p>
<p>Jika Anda tidak mengubah konfigurasi tersebut, menggunakan perintah `kubectl logs <pod-name> ` atau `docker logs CONTAINER` juga dapat membantu Anda menemukan log tersebut.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">Bisakah saya membuat indeks untuk suatu segmen sebelum memasukkan data ke dalamnya?</h4><p>Ya, bisa. Namun, kami menyarankan untuk memasukkan data secara bertahap, dengan ukuran setiap batch tidak melebihi 256 MB, sebelum mengindeks setiap segmen.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Bisakah saya berbagi instance etcd di antara beberapa instance Milvus?</h4><p>Ya, Anda dapat berbagi instance etcd di antara beberapa instance Milvus. Untuk melakukannya, Anda perlu mengubah ` <code translate="no">etcd.rootPath</code> ` menjadi nilai terpisah untuk setiap instance Milvus di berkas konfigurasi masing-masing sebelum menjalankannya.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">Apakah saya dapat berbagi instance Pulsar di antara beberapa instance Milvus?</h4><p>Ya, Anda dapat berbagi satu instance Pulsar di antara beberapa instance Milvus. Untuk melakukannya, Anda dapat</p>
<ul>
<li>Jika multi-tenancy diaktifkan pada instance Pulsar Anda, pertimbangkan untuk mengalokasikan tenant atau namespace terpisah untuk setiap instance Milvus. Untuk melakukannya, Anda perlu mengubah ` <code translate="no">pulsar.tenant</code> ` atau ` <code translate="no">pulsar.namespace</code> ` dalam berkas konfigurasi instance Milvus Anda menjadi nilai unik untuk masing-masing instance sebelum menjalankannya.</li>
<li>Jika Anda tidak berencana mengaktifkan multi-tenancy pada instans Pulsar Anda, pertimbangkan untuk mengubah ` <code translate="no">msgChannel.chanNamePrefix.cluster</code> ` dalam berkas konfigurasi setiap instans Milvus Anda menjadi nilai unik masing-masing sebelum menjalankannya.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">Apakah saya dapat berbagi satu instance MinIO di antara beberapa instance Milvus?</h4><p>Ya, Anda dapat berbagi instance MinIO di antara beberapa instance Milvus. Untuk melakukannya, Anda perlu mengubah ` <code translate="no">minio.rootPath</code> ` menjadi nilai unik untuk setiap instance Milvus di berkas konfigurasi masing-masing sebelum menjalankannya.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Bagaimana cara menangani pesan kesalahan " <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>"?</h4><p>Pesan kesalahan " <code translate="no">Illegal uri [example.db]</code> " menunjukkan bahwa Anda mencoba terhubung ke Milvus Lite menggunakan versi PyMilvus yang lebih lama yang tidak mendukung jenis koneksi ini. Untuk mengatasi masalah ini, perbarui instalasi PyMilvus Anda ke versi minimal 2.4.2, yang sudah mendukung koneksi ke Milvus Lite.</p>
<p>Anda dapat memperbarui PyMilvus menggunakan perintah berikut:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Mengapa hasil yang saya dapatkan lebih sedikit daripada " <code translate="no">limit</code> " yang saya tentukan dalam pencarian/kueri saya?</h4><p>Ada beberapa alasan mengapa Anda mungkin menerima hasil yang lebih sedikit daripada batas yang Anda tentukan ( <code translate="no">limit</code> ):</p>
<ul>
<li><p><strong>Data Terbatas</strong>: Koleksi tersebut mungkin tidak memiliki cukup entitas untuk memenuhi batas yang Anda minta. Jika jumlah total entitas dalam koleksi kurang dari batas tersebut, Anda tentu saja akan mendapatkan hasil yang lebih sedikit.</p></li>
<li><p><strong>Kunci utama yang duplikat</strong>: Hasil pencarian atau kueri dapat berisi kunci utama unik yang lebih sedikit daripada yang diminta jika beberapa entitas berbagi kunci yang sama. Lihat <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">Bagaimana cara mengidentifikasi entitas dengan kunci utama yang duplikat?</a>.</p></li>
<li><p><strong>Kecocokan Tidak Cukup</strong>: Ekspresi penyaringan pencarian Anda mungkin terlalu ketat, sehingga entitas yang memenuhi ambang batas kesamaan menjadi lebih sedikit. Jika kondisi yang ditetapkan untuk pencarian terlalu ketat, entitas yang cocok tidak akan cukup, sehingga menghasilkan hasil yang lebih sedikit dari yang diharapkan.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Bagaimana cara mengidentifikasi entitas dengan kunci utama yang duplikat?</h4><p>Hasil kueri dan pencarian vektor dapat mengabaikan entitas yang berbagi kunci utama. Meningkatkan batas pencarian atau menelusuri hasil kueri menggunakan iterator kueri tetap dapat melewatkan catatan yang duplikat.</p>
<p>Untuk audit di seluruh koleksi, gunakan <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus Spark Connector</a> yang kompatibel. Pertama, uji pemindaian dengan versi Milvus, versi konektor, dan konfigurasi penyimpanan yang sama. Masukkan dua baris yang memiliki kunci utama yang sama namun berbeda pada bidang lain, dan pastikan pemindaian mengembalikan kedua baris tersebut.</p>
<p>Pindai koleksi target ke dalam DataFrame Spark. Kelompokkan baris berdasarkan kunci utama, pertahankan kunci dengan jumlah lebih dari satu, dan gabungkan kembali kunci-kunci tersebut ke DataFrame yang sama untuk mengambil baris yang cocok. Jika Anda tidak dapat memverifikasi bahwa pemindaian mencakup catatan yang ingin Anda audit, anggap hasilnya sebagai inventaris parsial.</p>
<p>Untuk contoh integrasi, lihat <a href="/docs/id/v2.6.x/integrate_with_spark.md">Menggunakan Apache Spark dengan Milvus</a>.</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. Apa penyebabnya dan bagaimana cara mengatasinya?</h4><p>Kesalahan ini terjadi saat Anda mencoba menggunakan Milvus Lite pada platform Windows. Milvus Lite dirancang terutama untuk lingkungan Linux dan mungkin tidak memiliki dukungan bawaan untuk Windows.</p>
<p>Solusinya adalah menggunakan lingkungan Linux:</p>
<ul>
<li>Gunakan sistem operasi berbasis Linux atau mesin virtual untuk menjalankan Milvus Lite.</li>
<li>Pendekatan ini akan memastikan kompatibilitas dengan dependensi dan fungsionalitas pustaka tersebut.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Apa itu kesalahan “panjang melebihi panjang maksimum” di Milvus, dan bagaimana cara memahaminya serta mengatasinya?</h4><p>Kesalahan “panjang melebihi panjang maksimum” di Milvus terjadi ketika ukuran elemen data melebihi ukuran maksimum yang diperbolehkan untuk suatu koleksi atau bidang. Berikut adalah beberapa contoh dan penjelasannya:</p>
<ul>
<li><p>Kesalahan bidang JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Kesalahan panjang string: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Kesalahan bidang VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Untuk memahami dan mengatasi kesalahan ini:</p>
<ul>
<li>Perlu dipahami bahwa ` <code translate="no">len(str)</code> ` dalam Python mewakili jumlah karakter, bukan ukuran dalam byte.</li>
<li>Untuk tipe data berbasis string seperti VARCHAR dan JSON, gunakan <code translate="no">len(bytes(str, encoding='utf-8'))</code> untuk menentukan ukuran sebenarnya dalam byte, yang merupakan nilai yang digunakan Milvus untuk "max-length".</li>
</ul>
<p>Contoh dalam Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. Apa penyebabnya dan bagaimana cara mengatasinya?</h4><p>Kesalahan ini menunjukkan bahwa Anda mencoba terhubung ke Milvus Lite menggunakan versi pymilvus yang lebih lama yang tidak mendukungnya. Untuk mengatasinya, perbarui instalasi pymilvus Anda ke versi 2.4.2 atau yang lebih baru. Versi ini mendukung koneksi ke Milvus Lite. Untuk memperbarui, gunakan perintah berikut:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Masih ada pertanyaan?</h4><p>Anda dapat:</p>
<ul>
<li>Melihat <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> di GitHub. Jangan ragu untuk mengajukan pertanyaan, berbagi ide, dan membantu orang lain.</li>
<li>Bergabunglah dengan <a href="https://discuss.milvus.io/">Forum Milvus</a> atau <a href="https://discord.com/invite/8uyFbECzPX">saluran Discord</a> kami untuk mendapatkan dukungan dan berinteraksi dengan komunitas open-source kami.</li>
</ul>
