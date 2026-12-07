---
id: index.md
related_key: index
summary: Milvusのインデックス機構。
title: インメモリインデックス
---
<h1 id="In-memory-Index" class="common-anchor-header">インメモリインデックス<button data-href="#In-memory-Index" class="anchor-icon" translate="no">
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
<p>このページは非推奨となっています。最新の情報については、「<a href="/docs/ja/index-explained.md">インデックスの解説</a>」を参照してください。</p>
</div>
<p>このトピックでは、Milvusがサポートするさまざまな種類のインメモリインデックス、それぞれに最適な使用シナリオ、および検索パフォーマンスを向上させるためにユーザーが設定できるパラメータについて説明します。ディスク上インデックスについては、「<strong><a href="/docs/ja/disk_index.md">ディスク上インデックス」を</a></strong>参照してください。</p>
<p>インデックス作成とは、データを効率的に整理するプロセスであり、大規模なデータセットに対する時間のかかるクエリを劇的に高速化することで、類似度検索を有効に機能させる上で重要な役割を果たします。</p>
<p>クエリのパフォーマンスを向上させるために、各ベクトルフィールドに対して<a href="/docs/ja/index-vector-fields.md">インデックス種別を指定</a>できます。</p>
<div class="alert note">
現在、ベクトルフィールドは 1 つのインデックス型のみをサポートしています。Milvus は、インデックス型を切り替える際に、古いインデックスを自動的に削除します。
</div>
<h2 id="ANNS-vector-indexes" class="common-anchor-header">ANNS ベクトルインデックス<button data-href="#ANNS-vector-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus がサポートするベクトルインデックス型のほとんどは、近似最近傍検索 (ANNS) アルゴリズムを使用しています。 通常、非常に時間がかかる正確な検索と比較して、ANNS の核心となる考え方は、最も正確な結果を返すことに限定されず、対象の近傍を検索することにあります。ANNS は、許容範囲内で精度を犠牲にすることで、検索効率を向上させます。</p>
<p>実装方法に応じて、ANNSベクトルインデックスは、ツリーベース、グラフベース、ハッシュベース、量子化ベースの4種類に分類されます。</p>
<h2 id="Indexes-supported-in-Milvus" class="common-anchor-header">Milvus でサポートされているインデックス<button data-href="#Indexes-supported-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvusは、扱うベクトル埋め込みの種類に応じて、<strong>浮動小数点埋め込み</strong>（浮動小数点ベクトルまたは密ベクトルとも呼ばれる）、<strong>バイナリ埋め込み</strong>（バイナリベクトルとも呼ばれる）、<strong>およびスパース埋め込み</strong>（スパースベクトルとも呼ばれる）といった、さまざまなインデックスタイプをサポートしています。</p>
<div class="filter">
 <a href="#floating">浮動小数点埋め込み</a>
 <a href="#binary"> バイナリ埋め込み</a>
 <a href="#sparse"> スパース埋め込み</a>
</div>
<div class="filter-floating">
<h3 id="Indexes-for-floating-point-embeddings" class="common-anchor-header">浮動小数点埋め込み用のインデックス<button data-href="#Indexes-for-floating-point-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>128次元の浮動小数点埋め込み（ベクトル）の場合、占有するストレージ容量は 128 × float のサイズ = 512 バイトとなります。また、浮動小数点埋め込みに使用される<a href="/docs/ja/metric.md">距離メトリックは</a>、ユークリッド距離（<code translate="no">L2</code> ）および内積（<code translate="no">IP</code> ）です。</p>
<p>CPUベースのANN検索において、これらのタイプの指標には、<code translate="no">FLAT</code> 、<code translate="no">IVF_FLAT</code> 、<code translate="no">IVF_PQ</code> 、<code translate="no">IVF_SQ8</code> 、<code translate="no">HNSW</code> 、<code translate="no">HNSW_SQ</code> 、<code translate="no">HNSW_PQ</code> 、<code translate="no">HNSW_PRQ</code> 、および<code translate="no">SCANN</code> が含まれます。</p>
</div>
<div class="filter-binary">
<h3 id="Indexes-for-binary-embeddings" class="common-anchor-header">バイナリ埋め込みのインデックス<button data-href="#Indexes-for-binary-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>128次元のバイナリ埋め込みの場合、その占有容量は 128 / 8 = 16 バイトとなります。また、バイナリ埋め込みに使用される距離メトリックには、<code translate="no">JACCARD</code> および<code translate="no">HAMMING</code> があります。</p>
<p>この種のインデックスには、<code translate="no">BIN_FLAT</code> および<code translate="no">BIN_IVF_FLAT</code> が含まれます。</p>
</div>
<div class="filter-sparse">
<h3 id="Indexes-for-sparse-embeddings" class="common-anchor-header">スパース埋め込み用のインデックス<button data-href="#Indexes-for-sparse-embeddings" class="anchor-icon" translate="no">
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
    </button></h3><p>スパース埋め込み用のインデックスは、<code translate="no">IP</code> および<code translate="no">BM25</code> （全文検索用）のメトリクスのみをサポートしています。</p>
<p>スパース埋め込みでサポートされるインデックス種別：<code translate="no">SPARSE_INVERTED_INDEX</code> 。</p>
<div class="alert note">
<p>Milvus 2.5.4以降、<code translate="no">SPARSE_WAND</code> は非推奨となっています。代わりに、互換性を維持しつつ同等の機能を得るために、<code translate="no">&quot;inverted_index_algo&quot;: &quot;DAAT_WAND&quot;</code> の使用が推奨されます。詳細については、「<a href="/docs/ja/sparse_vector.md#Set-Index-Parameters">Sparse Vector</a>」を参照してください。</p>
</div>
</div>
<div class="filter-floating table-wrapper">
<table id="floating">
<thead>
  <tr>
    <th>サポートされているインデックス</th>
    <th>分類</th>
    <th>シナリオ</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>FLAT</td>
    <td>該当なし</td>
    <td>
      <ul>
        <li>比較的小さなデータセット</li>
        <li>100%のリコール率が必要</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_FLAT</td>
    <td>該当なし</td>
    <td>
      <ul>
        <li>高速クエリ</li>
        <li>可能な限り高いリコール率が必要</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>IVF_SQ8</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>超高速クエリ</li>
        <li>メモリリソースが限られている</li>
        <li>リコール率のわずかな低下は許容</li>
      </ul>
    </td>
  </tr>  
  <tr>
    <td>IVF_PQ</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>高速クエリ</li>
        <li>メモリリソースが限られている</li>
        <li>リコール率のわずかな低下を許容</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW</td>
    <td>グラフベースのインデックス</td>
    <td>
      <ul>
        <li>極めて高速なクエリ</li>
        <li>可能な限り高いリコール率が必要</li>
        <li>大容量のメモリリソース</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>HNSW_SQ</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>超高速クエリ</li>
        <li>メモリリソースが限られている</li>
        <li>リコール率の若干の低下を許容</li>
      </ul>
    </td>
  </tr>
    <tr>
    <td>HNSW_PQ</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>中程度の速度のクエリ</li>
        <li>メモリリソースが極めて限られている</li>
        <li>リコール率において軽微な妥協を許容</li>
      </ul>
    </td>
  </tr>
    </tr>
    <tr>
    <td>HNSW_PRQ</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>中程度のクエリ速度</li>
        <li>メモリリソースが極めて限られている</li>
        <li>リコール率において軽微な妥協を許容</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>SCANN</td>
    <td>量子化ベースのインデックス</td>
    <td>
      <ul>
        <li>極めて高速なクエリ</li>
        <li>可能な限り高いリコール率が必要</li>
        <li>メモリリソースを大量に消費する</li>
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
    <th>サポートされるインデックス</th>
    <th>分類</th>
    <th>シナリオ</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>BIN_FLAT</td>
    <td>量子化ベースのインデックス</td>
    <td><ul>
      <li>比較的小さなデータセットに依存する。</li>
      <li>完全な精度が求められる。</li>
      <li>圧縮は行われない。</li>
      <li>正確な検索結果が保証されます。</li>
    </ul></td>
  </tr>
  <tr>
    <td>BIN_IVF_FLAT</td>
    <td>量子化ベースのインデックス</td>
    <td><ul>
      <li>高速クエリ</li>
      <li>可能な限り高いリコール率が必要</li>
    </ul></td>
  </tr>
</tbody>
</table>
</div>
<div class="filter-sparse table-wrapper">
<table id="sparse">
<thead>
  <tr>
    <th>対応インデックス</th>
    <th>分類</th>
    <th>シナリオ</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>SPARSE_INVERTED_INDEX</td>
    <td>逆引きインデックス</td>
    <td><ul>
      <li>比較的小さなデータセットに依存します。</li>
      <li>100% のリコール率が必要。</li>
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
    </button></h3><p>完全な精度が求められ、比較的小さな（100万規模の）データセットに依存するベクトル類似度検索アプリケーションには、FLAT インデックスが適しています。FLAT はベクトルを圧縮せず、正確な検索結果を保証できる唯一のインデックスです。 また、FLAT の検索結果は、リコール率が 100% 未満の他のインデックスによる検索結果との比較基準としても利用できます。</p>
<p>FLAT は、検索に網羅的なアプローチを採用しているため正確です。つまり、クエリごとに、対象の入力データがデータセット内のすべてのベクトルセットと比較されます。このため、FLAT は本リストの中で最も処理速度が遅いインデックスであり、膨大なベクトルデータのクエリにはあまり適していません。 MilvusのFLATインデックスには必要なパラメータはなく、使用するために追加のインデックス構築も不要です。</p>
<ul>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[オプション] 選択した距離メトリック。</td><td>「<a href="/docs/ja/metric.md">サポートされているメトリック</a>」を参照してください。</td></tr>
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
    </button></h3><p>IVF_FLAT は、ベクトルデータを<code translate="no">nlist</code> 個のクラスタ単位に分割し、対象の入力ベクトルと各クラスタの中心との距離を比較します。 システムがクエリを実行するように設定されているクラスタ数（<code translate="no">nprobe</code> ）に応じて、対象の入力ベクトルと、最も類似性の高いクラスタ内のベクトルとの比較のみに基づいて類似性検索結果が返されるため、クエリ時間が大幅に短縮されます。</p>
<p><code translate="no">nprobe</code> を調整することで、特定のシナリオにおいて精度と速度の理想的なバランスを見出すことができます。<a href="https://zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">IVF_FLAT のパフォーマンステストの結果は</a>、対象となる入力ベクトルの数 (<code translate="no">nq</code>) および検索対象のクラスタ数 (<code translate="no">nprobe</code>) が増加するにつれて、クエリ時間が急激に増加することを示しています。</p>
<p>IVF_FLATは最も基本的なIVFインデックスであり、各ユニットに格納されるエンコード済みデータは元のデータと一致しています。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>クラスタ単位の数</td><td>[1, 65536]</td><td>128</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<ul>
<li><p>一般的な検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>クエリ対象のユニット数</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範囲検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>検索結果が返されないバケットの最大数。<br/>これは範囲検索のパラメータであり、連続する空のバケットの数が指定された値に達した時点で検索プロセスを終了します。<br/>この値を大きくすると、検索時間は長くなりますが、リコール率は向上します。</td><td>[1, 65535]</td><td>2</td></tr>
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
    </button></h3><p>IVF_FLAT は圧縮を行わないため、生成されるインデックスファイルのサイズは、インデックス化されていない元のベクトルデータとほぼ同じになります。たとえば、元の 1B SIFT データセットが 476 GB の場合、その IVF_FLAT インデックスファイルはわずかに小さくなります（約 470 GB）。 すべてのインデックスファイルをメモリに読み込むと、470 GBのストレージを消費します。</p>
<p>ディスク、CPU、またはGPUのメモリリソースが限られている場合、IVF_FLATよりもIVF_SQ8の方が適しています。このインデックスタイプは、スカラー量子化（SQ）を実行することで、各FLOAT（4バイト）をUINT8（1バイト）に変換できます。 これにより、ディスク、CPU、および GPU メモリの消費量が 70～75% 削減されます。1B SIFT データセットの場合、IVF_SQ8 インデックスファイルに必要なストレージ容量はわずか 140 GB です。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>クラスタ単位の数</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<ul>
<li><p>一般的な検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>クエリ対象のユニット数</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範囲検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>検索結果が返されないバケットの最大数。<br/>これは範囲検索のパラメータであり、連続する空のバケットの数が指定された値に達した時点で検索プロセスを終了します。<br/>この値を大きくすると、検索時間は長くなりますが、リコール率は向上します。</td><td>[1, 65535]</td><td>2</td></tr>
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
    </button></h3><p><code translate="no">PQ</code> （積量子化）は、元の高次元ベクトル空間を<code translate="no">m</code> 個の低次元ベクトル空間の直積に均一に分解し、分解された低次元ベクトル空間を量子化します。 積量子化では、対象ベクトルとすべてのユニットの中心との間の距離を計算する代わりに、対象ベクトルと各低次元空間のクラスタリング中心との間の距離を計算することが可能であり、アルゴリズムの時間複雑度と空間複雑度を大幅に低減します。</p>
<p>IVF_PQ は、ベクトルの積を量子化する前に IVF インデックスクラスタリングを実行します。そのインデックスファイルは IVF_SQ8 よりもさらに小さいですが、ベクトルの検索時に精度が低下するという欠点もあります。</p>
<div class="alert note">
<p>インデックス構築パラメータおよび検索パラメータは、Milvusのディストリビューションによって異なります。まず、使用するMilvusのディストリビューションを選択してください。</p>
</div>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>クラスタ単位の数</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">m</code></td><td>積量子化の因子数</td><td><code translate="no">dim mod m == 0</code></td></tr>
<tr><td><code translate="no">nbits</code></td><td>[オプション] 各低次元ベクトルを格納するビット数。</td><td>[1, 24]（デフォルトは8）</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<ul>
<li><p>一般的な検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>クエリ対象のユニット数</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範囲検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>検索結果が返されないバケットの最大数。<br/>これは範囲検索のパラメータであり、連続する空のバケットの数が指定された値に達した時点で検索プロセスを終了させます。<br/>この値を大きくすると、検索時間は長くなりますが、リコール率は向上します。</td><td>[1, 65535]</td><td>2</td></tr>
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
    </button></h3><p>ScaNN (Scalable Nearest Neighbors) は、ベクトルクラスタリングおよび積の量子化という点で IVF_PQ と類似しています。両者の違いは、積の量子化の実装の詳細と、効率的な計算のための SIMD (Single-Instruction / Multi-data) の使用にあります。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>クラスタユニットの数</td><td>[1, 65536]</td></tr>
<tr><td><code translate="no">with_raw_data</code></td><td>インデックスに生データを含めるかどうか</td><td><code translate="no">True</code> または<code translate="no">False</code> 。デフォルトは<code translate="no">True</code> です。</td></tr>
</tbody>
</table>
  <div class="alert note">
<p>IVF_PQとは異なり、パフォーマンスを最適化するため、<code translate="no">m</code> および<code translate="no">nbits</code> にはデフォルト値が適用されます。</p>
  </div>
</li>
<li><p>検索パラメータ</p>
<ul>
<li><p>一般的な検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>クエリ対象のユニット数</td><td>[1, nlist]</td><td></td></tr>
<tr><td><code translate="no">reorder_k</code></td><td>クエリ対象となる候補ユニットの数</td><td>[<code translate="no">top_k</code>, ∞]</td><td><code translate="no">top_k</code></td></tr>
</tbody>
</table>
</li>
<li><p>範囲検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>検索結果が返されないバケットの最大数。<br/>これは範囲検索のパラメータであり、連続する空のバケットの数が指定された値に達した時点で検索プロセスを終了します。<br/>この値を大きくすると、検索時間は長くなりますが、リコール率は向上します。</td><td>[1, 65535]</td><td>2</td></tr>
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
    </button></h3><p>HNSW（Hierarchical Navigable Small World Graph）は、グラフベースのインデックス作成アルゴリズムです。特定のルールに従って、画像用の多層ナビゲーション構造を構築します。この構造では、上層ほど疎になりノード間の距離が遠くなり、下層ほど密になりノード間の距離が近くなります。 検索は最上層から開始され、その層内でターゲットに最も近いノードを見つけ、次に次の層へ移行して新たな検索を開始します。これを数回繰り返すことで、ターゲットの位置に素早く近づくことができます。</p>
<p>パフォーマンスを向上させるため、HNSWではグラフの各層におけるノードの最大次数<code translate="no">M</code> に制限しています。さらに、<code translate="no">efConstruction</code> （インデックス構築時）または<code translate="no">ef</code> （ターゲット検索時）を使用して、検索範囲を指定することができます。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M は、グラフにおける送信接続の最大数を定義します。ef および efConstruction が固定されている場合、M の値が大きいほど精度と実行時間が向上します。</td><td>[2, 2048]</td><td>なし</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction は、インデックス検索速度と構築速度のトレードオフを制御します。efConstruction パラメータを増加させると、インデックスの品質が向上する可能性がありますが、インデックス作成時間が長くなる傾向もあります。</td><td>[1, int_max]</td><td>なし</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>クエリの処理時間と精度のトレードオフを制御するパラメータです。<code translate="no">ef</code> の値が大きいほど、検索の精度は高くなりますが、処理時間は長くなります。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>なし</td></tr>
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
    </button></h3><p>スカラー量子化（SQ）は、浮動小数点データをその絶対値に基づいて有限の値の集合に離散化する技術です。例えば、<strong>SQ6は</strong>（2^6 = 64）個の離散値への量子化を表し、各浮動小数点数は6ビットを使用して符号化されます。 同様に、<strong>SQ8ではデータを</strong>（2^8 = 256）個の離散値に量子化し、各浮動小数点数は8ビットで表現されます。この量子化により、効率的な処理のためにデータの本質的な構造を維持しつつ、メモリ使用量を削減できます。</p>
<p>SQと組み合わせることで、HNSW_SQは、高いクエリ毎秒（QPS）パフォーマンスを維持しつつ、インデックスサイズと精度の間で制御可能なトレードオフを実現します。標準のHNSWと比較すると、インデックス構築時間はわずかに増加します。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M は、グラフにおける送信接続の最大数を定義します。ef および efConstruction が固定されている場合、M の値が大きいほど精度と実行時間が向上します。</td><td>[2, 2048]</td><td>なし</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction は、インデックス検索速度と構築速度のトレードオフを制御します。efConstruction パラメータを増加させると、インデックスの品質が向上する可能性がありますが、インデックス作成時間が長くなる傾向もあります。</td><td>[1, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">sq_type</code></td><td>スカラー量子化器のタイプ。</td><td><code translate="no">SQ6</code>、<code translate="no">SQ8</code> 、<code translate="no">BF16</code> 、<code translate="no">FP16</code></td><td><code translate="no">SQ8</code></td></tr>
<tr><td><code translate="no">refine</code></td><td>インデックス構築中に精緻化されたデータを保持するかどうか。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>リファインインデックスのデータ型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>なし</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>クエリの処理時間と精度のトレードオフを制御するパラメータです。<code translate="no">ef</code> の値が大きいほど、検索の精度は高くなりますが、処理時間は長くなります。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">refine_k</code></td><td><em>k</em> に対する refine の拡大率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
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
    </button></h3><p>PQの基本的な考え方は、ベクトルを<code translate="no">m</code> 個の部分ベクトルに分割し、それぞれがk-meansに基づいて2^{<em>nbits</em>}個の中心点を見つけ、各部分ベクトルが最も近い中心点をその近似部分ベクトルとして選択するというものです。 次に、すべての中心点を記録するため、各部分ベクトルは<code translate="no">nbits</code> としてエンコードでき、長さ<code translate="no">dim</code> の浮動小数点ベクトルは<em>m ⋅ nbits</em>ビットとしてエンコードできます。</p>
<p>PQと組み合わせることで、HNSW_PQはインデックスサイズと精度の間で制御可能なトレードオフを提供しますが、同じ圧縮率の場合、HNSW_SQよりもQPS値は低くなり、リコール率は高くなります。HNSW_SQと比較すると、インデックスの構築に時間がかかります。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M は、グラフにおける送信接続の最大数を定義します。ef および efConstruction が固定されている場合、M の値が大きいほど精度と実行時間が向上します。</td><td>[2, 2048]</td><td>なし</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction は、インデックス検索速度と構築速度のトレードオフを制御します。efConstruction パラメータを増加させると、インデックスの品質が向上する可能性がありますが、インデックス作成時間が長くなる傾向もあります。</td><td>[1, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">m</code></td><td>ベクトルを分割するサブベクトルグループの数。</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>各部分ベクトルグループを量子化するビット数。</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">refine</code></td><td>インデックス構築時に、精緻化されたデータを保持するかどうか。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>リファインインデックスのデータ型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>なし</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>クエリの処理時間と精度のトレードオフを制御するパラメータです。<code translate="no">ef</code> の値が大きいほど、検索の精度は高くなりますが、処理時間は長くなります。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">refine_k</code></td><td><em>k</em> に対する refine の拡大率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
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
    </button></h3><p>PRQはPQと類似しており、ベクトルを<code translate="no">m</code> のグループに分割します。各部分ベクトルは<code translate="no">nbits</code> として符号化されます。pq量子化が完了した後、ベクトルとpq量子化されたベクトルとの間の残差を計算し、その残差ベクトルに対してpq量子化を適用します。 合計で<code translate="no">nrq</code> 回の完全なpq量子化が行われるため、長さ<code translate="no">dim</code> の浮動小数点ベクトルは、<em>m ⋅ nbits ⋅ nrqビット</em>として符号化される。</p>
<p>Product Residual Quantizer (PRQ) と組み合わせることで、HNSW_PRQ はインデックスサイズと精度の間で、さらに高度に制御可能なトレードオフを実現します。同じ圧縮率において、HNSW_PQ とほぼ同等の QPS 値を持ち、より高いリコール率を実現します。 HNSW_PQと比較すると、インデックスの構築にかかる時間は数倍に増加する可能性があります。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">M</code></td><td>M は、グラフにおける送信接続の最大数を定義します。ef および efConstruction が固定されている場合、M の値が大きいほど精度と実行時間が向上します。</td><td>[2, 2048]</td><td>なし</td></tr>
<tr><td><code translate="no">efConstruction</code></td><td>ef_construction は、インデックス検索速度と構築速度のトレードオフを制御します。efConstruction パラメータを増加させると、インデックスの品質が向上する可能性がありますが、インデックス作成時間が長くなる傾向もあります。</td><td>[1, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">m</code></td><td>ベクトルを分割するサブベクトルグループの数。</td><td>[1, 65536]</td><td>32</td></tr>
<tr><td><code translate="no">nbits</code></td><td>各部分ベクトルグループを量子化するビット数。</td><td>[1, 24]</td><td>8</td></tr>
<tr><td><code translate="no">nrq</code></td><td>残差サブ量子化器の数。</td><td>[1, 16]</td><td>2</td></tr>
<tr><td><code translate="no">refine</code></td><td>インデックス構築時に精緻化されたデータを保持するかどうか。</td><td><code translate="no">true</code>,<code translate="no">false</code></td><td><code translate="no">false</code></td></tr>
<tr><td><code translate="no">refine_type</code></td><td>精緻化インデックスのデータ型。</td><td><code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code></td><td>なし</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">ef</code></td><td>クエリの処理時間と精度のトレードオフを制御するパラメータです。<code translate="no">ef</code> の値が大きいほど、検索精度は高くなりますが、処理時間は長くなります。</td><td>[<code translate="no">top_k</code>, int_max]</td><td>なし</td></tr>
<tr><td><code translate="no">refine_k</code></td><td><em>k</em> に対する refine の拡大率。</td><td>[1,<em>float_max</em>)</td><td><code translate="no">1</code></td></tr>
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
    </button></h3><p>このインデックスは、バイナリ埋め込みにのみ使用できる点を除き、FLAT と全く同じです。</p>
<p>完全な精度が求められ、比較的小規模（100万規模）のデータセットに依存するベクトル類似度検索アプリケーションには、BIN_FLAT インデックスが適しています。BIN_FLAT はベクトルを圧縮せず、正確な検索結果を保証できる唯一のインデックスです。 BIN_FLAT の結果は、リコール率が 100% 未満の他のインデックスによって生成された結果との比較基準としても使用できます。</p>
<p>BIN_FLAT の精度は、網羅的な検索アプローチを採用しているため高いものです。つまり、各クエリに対して、対象となる入力がデータセット内のベクトルとすべて比較されます。このため、BIN_FLAT は本リストの中で最も処理速度が遅いインデックスであり、膨大なベクトルデータのクエリにはあまり適していません。 Milvus には BIN_FLAT インデックス用のパラメータはなく、これを使用するためにデータのトレーニングや追加のストレージは必要ありません。</p>
<ul>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">metric_type</code></td><td>[オプション] 選択した距離メトリック。</td><td>「<a href="/docs/ja/metric.md">サポートされているメトリック</a>」を参照してください。</td></tr>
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
    </button></h3><p>このインデックスは、バイナリ埋め込みにのみ使用できる点を除き、IVF_FLATと全く同じです。</p>
<p>BIN_IVF_FLAT は、ベクトルデータを<code translate="no">nlist</code> 個のクラスタ単位に分割し、対象の入力ベクトルと各クラスタの中心との距離を比較します。 システムがクエリを実行するように設定されているクラスタ数（<code translate="no">nprobe</code> ）に応じて、対象の入力と最も類似したクラスタ内のベクトルとの比較のみに基づいて類似度検索結果が返されるため、クエリ時間が大幅に短縮されます。</p>
<p><code translate="no">nprobe</code> を調整することで、特定のシナリオにおいて精度と速度の理想的なバランスを見出すことができます。対象となる入力ベクトルの数（<code translate="no">nq</code> ）と検索対象のクラスタ数（<code translate="no">nprobe</code> ）の両方が増加すると、クエリ時間は急激に長くなります。</p>
<p>BIN_IVF_FLAT は最も基本的な BIN_IVF インデックスであり、各ユニットに格納されるエンコード済みデータは元のデータと一致しています。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nlist</code></td><td>クラスタ単位の数</td><td>[1, 65536]</td></tr>
</tbody>
</table>
</li>
<li><p>検索パラメータ</p>
<ul>
<li><p>一般的な検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td>クエリ対象のユニット数</td><td>[1, nlist]</td><td>8</td></tr>
</tbody>
</table>
</li>
<li><p>範囲検索</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th><th>デフォルト値</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">max_empty_result_buckets</code></td><td>検索結果が返されないバケットの最大数。<br/>これは範囲検索のパラメータであり、連続する空のバケットの数が指定された値に達した時点で検索プロセスを終了します。<br/>この値を大きくすると、検索時間は長くなりますが、リコール率は向上します。</td><td>[1, 65535]</td><td>2</td></tr>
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
    </button></h3><p>各次元は、その次元でゼロ以外の値を持つベクトルのリストを保持します。検索中、Milvus はクエリベクトルの各次元を順に処理し、それらの次元でゼロ以外の値を持つベクトルに対してスコアを計算します。</p>
<ul>
<li><p>インデックス構築パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">inverted_index_algo</code></td><td>インデックスの構築およびクエリに使用するアルゴリズム。詳細については、「<a href="/docs/ja/sparse_vector.md#Set-Index-Parameters">Sparse Vector</a>」を参照してください。</td><td><code translate="no">DAAT_MAXSCORE</code> (既定値)、<code translate="no">DAAT_WAND</code> 、<code translate="no">TAAT_NAIVE</code></td></tr>
<tr><td><code translate="no">bm25_k1</code></td><td>用語頻度の飽和度を制御します。値が大きいほど、文書ランキングにおける用語頻度の重要度が高くなります。</td><td>[1.2, 2.0]</td></tr>
<tr><td><code translate="no">bm25_b</code></td><td>文書の長さを正規化する程度を制御します。デフォルトは 0.75 です。</td><td>[0, 1]</td></tr>
</tbody>
</table>
  <div class="alert note">
<p><code translate="no">drop_ratio_build</code> パラメータは Milvus v2.5.4 以降で非推奨となっています。インデックス構築時には引き続き指定可能ですが、インデックスには実質的な影響を与えなくなります。</p>
  </div>
</li>
<li><p>検索パラメータ</p>
<table>
<thead>
<tr><th>パラメータ</th><th>説明</th><th>範囲</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">drop_ratio_search</code></td><td>検索プロセス中に除外される小さなベクトル値の割合です。このオプションを使用すると、クエリベクトル内の無視する最小値の比率を指定することで、検索プロセスを微調整できます。これにより、検索の精度とパフォーマンスのバランスを調整できます。<code translate="no">drop_ratio_search</code> に設定する値が小さいほど、これらの小さな値が最終スコアに与える影響は小さくなります。一部の小さな値を無視することで、精度への影響を最小限に抑えつつ、検索パフォーマンスを向上させることができます。</td><td>[0, 1]</td></tr>
</tbody>
</table>
</li>
</ul>
</div>
<h2 id="FAQ" class="common-anchor-header">よくある質問<button data-href="#FAQ" class="anchor-icon" translate="no">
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
<summary><font color="#4fc4f9">FLATインデックスとIVF_FLATインデックスの違いは何ですか？</font></summary></p>
<p>IVF_FLATインデックスは、ベクトル空間を<code translate="no">nlist</code> 個のクラスターに分割します。<code translate="no">nlist</code> のデフォルト値である16384を維持した場合、Milvusは対象ベクトルと全16384個のクラスターの中心との距離を比較し、<code translate="no">nprobe</code> 個の最寄りのクラスターを特定します。 次に、Milvusは対象ベクトルと選択されたクラスター内のベクトルとの距離を比較し、 個の最も近いクラスターを特定します。IVF_FLATとは異なり、FLATは対象ベクトルと各ベクトルとの距離を直接比較します。
</p>
<p>
したがって、ベクトルの総数が<code translate="no">nlist</code> に近似している場合、IVF_FLATとFLATでは、必要な計算方法や検索パフォーマンスにほとんど違いがありません。しかし、ベクトルの数が<code translate="no">nlist</code> の2倍、3倍、あるいはn倍に増加すると、IVF_FLATインデックスの優位性がますます顕著になっていきます。
</p>
<p>
詳細については、<a href="https://medium.com/unstructured-data-service/how-to-choose-an-index-in-milvus-4f3d15259212">「Milvusでのインデックスの選び方</a>」を参照してください。
</p>
</details>
<h2 id="Whats-next" class="common-anchor-header">次のステップ<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Milvusでサポートされている<a href="/docs/ja/metric.md">類似度メトリクス</a>について詳しくご覧ください。</li>
</ul>
