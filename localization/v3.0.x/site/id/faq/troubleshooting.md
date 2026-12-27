---
id: troubleshooting.md
summary: >-
  Mendiagnosis dan mengatasi kesalahan umum pada Milvus 3.0 terkait proses
  booting, Woodpecker WAL, StreamingNode, memori/mmap, RBAC, etcd, MinIO, dan
  API.
title: Pemecahan Masalah
---
<h1 id="Troubleshooting" class="common-anchor-header">Pemecahan Masalah<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>Halaman ini mencantumkan masalah umum yang sering terjadi saat melakukan deployment dan mengoperasikan Milvus, beserta perintah diagnostik, kunci konfigurasi yang telah diverifikasi, dan referensi kode kesalahan. Masalah yang tercantum di halaman ini terbagi ke dalam kategori berikut:</p>
<ul>
<li><a href="#boot-issues">Masalah saat boot</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Masalah Woodpecker WAL dan StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Penyesuaian memori, OOM, dan mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Masalah otentikasi dan RBAC</a></li>
<li><a href="#runtime-issues">Masalah saat runtime</a></li>
<li><a href="#api-issues">Masalah API</a></li>
<li><a href="#etcd-crash-issues">Masalah crash etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Konektivitas MinIO dan penyimpanan objek</a></li>
<li><a href="#common-error-codes">Kode kesalahan umum</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Masalah saat boot<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Kesalahan booting biasanya fatal dan menyebabkan kontainer atau pod Milvus berhenti saat inisialisasi. Periksa log startup terlebih dahulu:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Izin volume kontainer non-root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>Gambar kontainer Milvus 3.0 berjalan sebagai pengguna non-root <code translate="no">milvus:milvus</code> dan menulis status lokal di bawah <code translate="no">/var/lib/milvus</code> (termasuk <code translate="no">localStorage.path</code>, yang secara default berada di <code translate="no">/var/lib/milvus/data/</code>). Proses startup akan gagal dengan pesan " <code translate="no">permission denied</code> " jika direktori host yang dipasang melalui bind atau PersistentVolume dimiliki oleh <code translate="no">root</code> tanpa akses tulis bagi pengguna kontainer.</p>
<p>Untuk mengatasi kesalahan izin volume:</p>
<ol>
<li><p>Untuk pemasangan bind Docker, berikan kepemilikan atau izin tulis pada direktori data host sebelum memulai Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Untuk deployment Helm di Kubernetes, atur ` <code translate="no">securityContext.fsGroup</code> ` (dan ` <code translate="no">runAsUser</code> ` / ` <code translate="no">runAsGroup</code> ` jika diperlukan oleh kebijakan kluster Anda) di ` <code translate="no">values.yaml</code> ` agar PersistentVolume yang dipasang dapat ditulis oleh proses ` <code translate="no">milvus</code> `.</p></li>
<li><p>Pastikan bahwa <code translate="no">localStorage.path</code> adalah jalur sistem berkas <strong>absolut</strong> (lihat <a href="/docs/id/configure_localstorage.md">Konfigurasi terkait localStorage</a>). Milvus akan menolak untuk dimulai jika <code translate="no">localStorage.path</code> kosong atau relatif.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Ketidaksesuaian otentikasi etcd saat startup<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>Di Milvus 3.0, <code translate="no">etcd.auth.enabled</code> secara default diatur ke <code translate="no">true</code>, sedangkan <code translate="no">etcd.auth.userName</code> dan <code translate="no">etcd.auth.password</code> secara default diatur ke <code translate="no">etcdadmin</code> (lihat <a href="/docs/id/configure_etcd.md">Konfigurasi terkait etcd</a>). Jika Anda menjalankan Milvus pada kluster etcd eksternal tanpa otentikasi yang diaktifkan, atau menghapus kredensial sementara <code translate="no">etcd.auth.enabled</code> tetap <code translate="no">true</code>, proses startup akan gagal atau mengalami panik dengan pesan:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Untuk mengatasi masalah ini:</p>
<ul>
<li>Jika kluster etcd eksternal Anda tidak mewajibkan otentikasi, atur ` <code translate="no">etcd.auth.enabled: false</code> ` di ` <code translate="no">user.yaml</code> ` atau ` <code translate="no">milvus.yaml</code>`.</li>
<li>Jika kluster etcd eksternal Anda menerapkan otentikasi, konfigurasikan nilai <code translate="no">etcd.auth.userName</code> dan <code translate="no">etcd.auth.password</code> agar sesuai (atau variabel lingkungan <code translate="no">etcd_auth_userName</code> dan <code translate="no">etcd_auth_password</code>).</li>
<li>Etcd tertanam (<code translate="no">etcd.use.embed: true</code>) tidak mendukung otentikasi; Milvus secara otomatis menonaktifkan <code translate="no">etcd.auth.enabled</code> dengan log peringatan saat etcd tertanam aktif.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Masalah Woodpecker WAL dan StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.x menggunakan <a href="/docs/id/woodpecker.md">Woodpecker</a> sebagai write-ahead log (WAL) cloud-native defaultnya dan <code translate="no">streamingNode</code> untuk melayani pembacaan append dan tail. Lihat <a href="/docs/id/mqtype-overview.md">Ikhtisar Antrian Pesan</a> dan <a href="/docs/id/configure_streamingnode.md">Konfigurasi terkait streamingNode</a> untuk detail arsitektur dan parameter.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Penyimpanan lokal Woodpecker ditolak dalam mode kluster<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>Penerapan terdistribusi (kluster) tidak dapat berbagi sistem file lokal di seluruh node. Memulai penerapan kluster dengan ` <code translate="no">woodpecker.storage.type: local</code> ` akan menyebabkan panik saat startup dengan pesan:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Untuk memperbaiki kesalahan ini:</p>
<ul>
<li>Atur ` <code translate="no">woodpecker.storage.type: minio</code> ` (default, didukung oleh penyimpanan objek S3/MinIO) atau ` <code translate="no">woodpecker.storage.type: service</code> ` (pod penyimpanan log Woodpecker khusus) untuk penyebaran terdistribusi.</li>
<li>Untuk penyebaran mandiri yang menggunakan <code translate="no">woodpecker.storage.type: local</code>, biarkan <code translate="no">woodpecker.storage.rootPath: default</code> (yang mengarah ke <code translate="no">&lt;localStorage.path&gt;/wp</code>) atau buat terlebih dahulu direktori kustom apa pun sebelum proses startup.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Batas waktu penulisan Woodpecker dan batasan ukuran pesan<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Jika penulisan mengalami timeout atau gagal selama penambahan WAL:</p>
<ul>
<li>Periksa batasan group commit di sisi klien: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (default <code translate="no">2000000</code> byte / 2 MB) membatasi total muatan satu batch penambahan WAL yang digabungkan, dan <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (default <code translate="no">1000</code>) membatasi jumlah penambahan yang dapat dimuat di dalamnya. Sebuah batch akan dikirim sebagai satu permintaan begitu salah satu batasan tercapai.</li>
<li>Dalam mode layanan, periksa kesehatan pod logstore Woodpecker, keterjangkauan etcd (<code translate="no">woodpecker.meta.type: etcd</code>), dan pengaturan batas waktu klien (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, default <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, default <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, default <code translate="no">3</code>).</li>
<li>Periksa tekanan pemadatan logstore jika penyimpanan bertambah atau pemadatan gagal (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, default <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, default <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Konektivitas StreamingNode dan kemacetan waktu tick<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Kesalahan seperti kode <code translate="no">11</code> (<code translate="no">time tick long delay</code>) atau <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) menandakan bahwa <code translate="no">streamingNode</code> tidak dapat menambahkan data ke WAL atau memperbarui cap waktu saluran:</p>
<ol>
<li>Periksa log pod <code translate="no">streamingNode</code> dan pastikan port <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) dapat diakses dari pod Proxy dan QueryNode.</li>
<li>Pastikan batas pesan gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> dan <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, keduanya secara default sebesar <code translate="no">268435456</code> byte / 256 MiB) sesuai dengan beban kerja dan pengaturan Proxy Anda.</li>
<li>Periksa status WAL balancer di log dan tinjau parameter <code translate="no">streaming.walBalancer.*</code> (lihat <a href="/docs/id/configure_streaming.md">Konfigurasi terkait streaming</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Penyesuaian memori, OOM, dan mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>Penghentian akibat kehabisan memori (<code translate="no">OOMKilled</code> di Kubernetes), kode kesalahan <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>), atau kode kesalahan <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) terjadi ketika koleksi yang dimuat melebihi RAM QueryNode atau DataNode yang tersedia.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Aktifkan pemetaan memori (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>Di Milvus 3.0, <code translate="no">queryNode.mmap.vectorField</code> dan <code translate="no">queryNode.mmap.jsonShredding</code> secara default diatur ke <code translate="no">true</code>, sedangkan <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code>, dan <code translate="no">queryNode.mmap.growingMmapEnabled</code> secara default diatur ke <code translate="no">false</code> (lihat <a href="/docs/id/configure_querynode.md">Konfigurasi terkait queryNode</a> dan <a href="/docs/id/mmap.md">Gunakan mmap</a>).</p>
<p>Untuk mengurangi penggunaan RAM oleh QueryNode:</p>
<ul>
<li>Aktifkan mmap untuk tipe data tambahan di <code translate="no">milvus.yaml</code> (atau per koleksi/bidang melalui properti koleksi):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (mengurangi penggunaan RAM segmen yang berkembang dengan mengorbankan latensi kueri yang lebih tinggi pada data yang tidak disegel)</li>
</ul></li>
<li>Pantau kapasitas disk lokal pada QueryNodes saat mmap diaktifkan: <code translate="no">queryNode.maxDiskUsagePercentage</code> secara default diatur ke <code translate="no">95</code> dan <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> secara default diatur ke <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Penolakan kuota dan perlindungan memori<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>Di Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> dan <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> secara default diatur ke <code translate="no">true</code> (lihat <a href="/docs/id/configure_quotaandlimits.md">Konfigurasi terkait quotaAndLimits</a>):</p>
<ul>
<li>Penulisan akan dibatasi ketika penggunaan memori DataNode atau QueryNode melebihi <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) dan ditolak dengan kode <code translate="no">3</code> atau <code translate="no">9</code> jika melebihi <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Permintaan insert atau upsert tunggal yang ukurannya melebihi <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (default <code translate="no">-1</code>, artinya tidak ada batasan ukuran; lihat <a href="/docs/id/configure_quotaandlimits.md">Konfigurasi terkait quotaAndLimits</a>) atau <code translate="no">proxy.grpc.serverMaxRecvSize</code> (default <code translate="no">134217728</code> byte / 128 MiB; lihat <a href="/docs/id/configure_proxy.md">Konfigurasi terkait proxy</a>) akan ditolak. Pada penerapan Milvus 3.0 default, <code translate="no">proxy.grpc.serverMaxRecvSize</code> adalah batas efektif per permintaan. Pisahkan unggahan besar menjadi beberapa bagian yang lebih kecil atau gunakan impor massal.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Masalah otentikasi dan RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Lihat <a href="/docs/id/authenticate.md">Otentikasi Akses Pengguna</a> dan <a href="/docs/id/rbac.md">Aktifkan RBAC</a> untuk detail pengaturan.</p>
<ul>
<li><strong>Permintaan klien gagal dengan kode " <code translate="no">1400</code> " (<code translate="no">not authenticated</code>) atau " <code translate="no">1800</code> " (<code translate="no">user hasn't authenticated</code>):</strong> Jika " <code translate="no">common.security.authorizationEnabled</code> " diatur ke " <code translate="no">true</code> " (default <code translate="no">false</code>; lihat <a href="/docs/id/configure_common.md">konfigurasi terkait</a>), berikan " <code translate="no">token</code> " yang valid (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) saat menginisialisasi " <code translate="no">MilvusClient</code>". Kata sandi root bawaan secara default adalah " <code translate="no">common.security.defaultRootPassword</code> " (<code translate="no">Milvus</code>) hingga diganti.</li>
<li><strong>Permintaan klien gagal dengan kode <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> Pastikan pengguna telah diberi peran dengan hak akses yang diperlukan untuk kluster, basis data, atau koleksi. Periksa <code translate="no">common.security.enablePublicPrivilege</code> (default <code translate="no">true</code>) jika mengandalkan pemberian hak akses peran publik.</li>
<li><strong>Titik akhir manajemen pada port <code translate="no">9091</code> mengembalikan <code translate="no">401</code> atau <code translate="no">403</code>:</strong> Ketika <code translate="no">common.security.adminAuthEnabled</code> adalah <code translate="no">true</code> (default <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code>, dan konsol web memerlukan otentikasi HTTP Basic sebagai <code translate="no">root</code>, dan permintaan tanpa header <code translate="no">Origin</code> atau Fetch Metadata harus menyertakan <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Masalah saat runtime<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Kesalahan yang terjadi selama runtime dapat menyebabkan penurunan kinerja kueri atau gangguan layanan. Sebelum melakukan perubahan pada kluster:</p>
<ol>
<li>Pastikan kompatibilitas versi antara server Milvus dan klien SDK Anda.</li>
<li>Periksa status kluster dan komponen menggunakan <a href="/docs/id/milvus-webui.md">Milvus WebUI</a> atau <a href="/docs/id/birdwatcher_overview.md">Birdwatcher</a>.</li>
<li>Periksa log koordinator dan pekerja untuk kesalahan node offline (<code translate="no">902</code>), saluran tidak tersedia (<code translate="no">503</code>), atau batas disk (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Masalah API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Kesalahan API terjadi selama panggilan RPC atau RESTful antara klien Anda dan Milvus Proxy, dan dikembalikan secara sinkron atau asinkron.</p>
<p>Dalam <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> menampilkan tiga bidang secara langsung dari server <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: kode kesalahan Milvus numerik (lihat <a href="#common-error-codes">Kode kesalahan umum</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> ketika server mengklasifikasikan kegagalan sebagai masukan pemanggil yang tidak valid (perbaiki permintaan daripada mencoba ulang).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> ketika mencoba ulang permintaan yang sama dengan backoff mungkin berhasil.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Masalah crash etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Pod etcd dalam status tertunda<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>Cluster etcd menggunakan PVC secara default. Pastikan <code translate="no">StorageClass</code> yang valid telah dikonfigurasi sebelumnya di cluster Kubernetes Anda dan bahwa volume dapat diikat.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Pod etcd mengalami crash<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Saat pod etcd mengalami crash dengan pesan " <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code>", masuk ke pod tersebut dan hapus berkas ` <code translate="no">/bitnami/etcd/data/member_id</code> `.</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Beberapa pod terus mengalami crash sementara <code translate="no">etcd-0</code> masih berjalan<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Jalankan perintah berikut jika beberapa pod etcd terus mengalami crash sementara <code translate="no">etcd-0</code> tetap dalam kondisi sehat:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Semua pod mengalami crash<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Saat semua pod etcd mengalami crash, salin berkas <code translate="no">/bitnami/etcd/data/member/snap/db</code> dan gunakan <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> untuk memeriksa dan mencadangkan basis data.</p>
<p>Semua metadata Milvus disimpan di bucket <code translate="no">key</code>. Cadangkan data di bucket ini (kunci di bawah awalan <code translate="no">by-dev/meta/session</code> tidak perlu dicadangkan) dan atur ulang StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">Konektivitas MinIO dan penyimpanan objek<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Kesalahan penyimpanan objek biasanya muncul sebagai kode <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>), atau <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Periksa pengaturan berikut di <code translate="no">milvus.yaml</code> (lihat <a href="/docs/id/configure_minio.md">Konfigurasi terkait minio</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> dan <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> secara default diatur ke <code translate="no">localhost:9000</code> (diganti oleh variabel lingkungan <code translate="no">MINIO_ADDRESS</code> ). Verifikasi resolusi DNS dan keterjangkauan port dari setiap pod DataNode, QueryNode, dan StreamingNode.</li>
<li><strong>Kredensial dan IAM:</strong> Verifikasi <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (atau <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), atau atur <code translate="no">minio.useIAM: true</code> dengan <code translate="no">minio.cloudProvider</code> yang sesuai (<code translate="no">aws</code>, <code translate="no">gcp</code>, atau <code translate="no">aliyun</code>).</li>
<li><strong>TLS dan bucket:</strong> Pastikan <code translate="no">minio.useSSL</code> (default <code translate="no">false</code>) dan <code translate="no">minio.ssl.tlsCACert</code> sesuai dengan titik akhir penyimpanan objek Anda, serta verifikasi bahwa <code translate="no">minio.bucketName</code> (default <code translate="no">a-bucket</code>) ada dan dapat ditulis oleh kredensial yang dikonfigurasi.</li>
<li><strong>Batas waktu:</strong> Jika unggahan segmen besar atau panggilan <code translate="no">ListObjects</code> mengalami batas waktu akibat latensi tinggi, periksa <code translate="no">minio.requestTimeoutMs</code> (default <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Kode kesalahan umum<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>Tabel di bawah ini mencantumkan kode kesalahan server Milvus 3.0 yang sering ditemui dan telah diverifikasi dari <code translate="no">pkg/util/merr/errors.go</code>. Gunakan <code translate="no">retriable</code> dan <code translate="no">is_input_error</code> untuk memutuskan apakah akan mencoba ulang dengan backoff atau memperbaiki permintaan/konfigurasi:</p>
<table>
<thead>
<tr><th style="text-align:right">Kode</th><th>Nama kesalahan</th><th style="text-align:center">Dapat dicoba ulang</th><th>Penyebab dan tindakan yang disarankan</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">Tidak</td><td>Operasi berhasil diselesaikan.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Ya</td><td>Layanan masih dalam proses inisialisasi; tunggu hingga pemeriksaan kesiapan selesai dan coba lagi.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Ya</td><td>Komponen target sementara tidak dapat dijangkau; periksa status pod dan coba lagi.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">Tidak</td><td>Batas memori terlampaui pada DataNode atau QueryNode; aktifkan mmap, kosongkan koleksi yang tidak terpakai, atau sesuaikan kapasitas memori.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Ya</td><td>Antrian permintaan bersamaan sudah penuh; terapkan penundaan klien atau sesuaikan replika Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">Tidak</td><td>Kuota disk atau batas disk lokal terlampaui; periks <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code>, dan ruang volume lokal.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Ya</td><td>Permintaan dibatasi oleh pembatas kuota/laju; lakukan penundaan (backoff) dan periksa pengaturan <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">Tidak</td><td>Kuota keras atau batas penolakan paksa telah tercapai (misalnya batas atas memori atau kuota disk); periksa <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">Tidak</td><td>Keterlambatan waktu WAL melebihi batas yang ditentukan di <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (default <code translate="no">1200</code> detik); periksa status Woodpecker/MQ dan StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Ya</td><td>Sumber daya cluster tidak mencukupi untuk operasi yang diminta; tingkatkan node pekerja atau coba lagi setelah beban menurun.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">Tidak</td><td>Koleksi tidak ada di database yang dipilih; verifikasi nama koleksi dan database.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">Tidak</td><td>Koleksi belum dimuat ke dalam memori; panggil ` <code translate="no">load_collection()</code> ` sebelum melakukan pencarian atau kueri.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">Tidak</td><td>Batas jumlah koleksi terlampaui; hapus koleksi yang tidak digunakan atau sesuaikan batasnya.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Ya</td><td>Pemuatan koleksi masih berlangsung atau mengalami gangguan sebagian; tunggu hingga pemuatan selesai dan coba lagi.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">Tidak</td><td>Definisi skema tidak valid (misalnya melebihi batas default <code translate="no">proxy.maxFieldNum</code> <code translate="no">256</code> atau batas default <code translate="no">proxy.maxVectorFieldNum</code> <code translate="no">10</code> ).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">Tidak</td><td>Data masukan tidak sesuai dengan skema koleksi; sesuaikan nama bidang, tipe, dan dimensi.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">Tidak</td><td>Partisi tidak ada dalam koleksi; verifikasi nama partisi.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">Tidak</td><td>Grup sumber daya yang ditentukan tidak ada; buat grup tersebut atau periksa namanya.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">Tidak</td><td>Saluran tidak tersedia di StreamingNode/QueryNode; periksa kesehatan StreamingNode dan WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Ya</td><td>Saluran <code translate="no">tSafe</code> berhenti bergerak maju; periksa StreamingNode dan keterlambatan konsumsi WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">Tidak</td><td>QueryNode gagal memuat segmen; periksa log QueryNode untuk kesalahan penyimpanan objek atau kerusakan indeks.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">Tidak</td><td>QueryNode kekurangan sumber daya memori, disk, atau GPU untuk memuat segmen; aktifkan mmap atau tambahkan kapasitas.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">Tidak</td><td>Indeks yang diminta tidak ada; buat indeks tersebut sebelum memuat atau mendeskripsikannya.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">Tidak</td><td>Database tujuan tidak ada; verifikasi <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">Tidak</td><td>Node pekerja offline; periksa restart pod, peristiwa OOM, dan kesehatan sesi etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">Tidak</td><td>Kegagalan I/O penyimpanan objek; periksa konektivitas MinIO/S3 dan konfigurasi <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">Tidak</td><td>Akses ke penyimpanan objek ditolak; periksa kebijakan bucket, peran IAM, atau kredensial.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">Tidak</td><td><code translate="no">minio.bucketName</code> yang dikonfigurasi tidak ada; buat bucket tersebut atau perbaiki <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">Tidak</td><td>Penyimpanan objek menolak kredensial; verifikasi <code translate="no">minio.accessKeyID</code> dan <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">Tidak</td><td>Payload tunggal melebihi batas penyimpanan/permintaan; kurangi ukuran batch.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">Tidak</td><td>Satu atau lebih parameter permintaan tidak valid; periksa pesan kesalahan untuk mengetahui bidang yang bermasalah.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">Tidak</td><td>Parameter permintaan yang wajib tidak ada.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">Tidak</td><td>Permintaan atau batch melebihi batas ukuran (seperti <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, default <code translate="no">-1</code> untuk tanpa batas, atau <code translate="no">proxy.grpc.serverMaxRecvSize</code>, default 128 MiB); bagi permintaan menjadi batch yang lebih kecil.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">Tidak</td><td>Klien belum diautentikasi; berikan kredensial <code translate="no">token</code> yang valid.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">Tidak</td><td>Pengguna yang telah diautentikasi tidak memiliki hak akses RBAC yang diperlukan untuk operasi ini.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">Tidak</td><td>Bidang yang dirujuk tidak ada dalam skema koleksi.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">Tidak</td><td>Permintaan RESTful API tidak menyertakan kredensial otentikasi yang valid.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">Tidak</td><td>Impor massal gagal karena file input yang tidak valid atau ketidaksesuaian skema; periksa detail tugas impor.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">Tidak</td><td>Kegagalan orkestrasi impor massal di sisi server atau kegagalan penyimpanan; periksa log DataCoord/DataNode dan status kesehatan penyimpanan objek.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">Tidak</td><td>Pelaksana fungsi bawaan atau eksternal (BM25, embedding, rerank, analyzer, atau PyUDF) gagal; periksa kredensial penyedia fungsi dan log.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">Tidak</td><td>Konteks permintaan dibatalkan oleh klien atau proxy hulu.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">Tidak</td><td>Permintaan melebihi batas waktunya (<code translate="no">context.DeadlineExceeded</code>); tingkatkan batas waktu klien atau selidiki latensi server sebelum mencoba kembali.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Dapatkan bantuan tambahan<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Jika Anda masih memerlukan bantuan untuk menyelesaikan masalah:</p>
<ul>
<li>Bergabunglah dengan <a href="https://discord.com/invite/8uyFbECzPX">saluran Discord Milvus</a> untuk bertanya kepada komunitas dan tim Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Laporkan masalah</a> di GitHub dengan mencantumkan versi Milvus, mode deployment, kode kesalahan, dan log yang relevan.</li>
</ul>
