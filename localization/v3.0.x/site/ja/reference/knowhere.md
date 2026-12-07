---
id: knowhere.md
summary: Milvusの「Knowhere」について詳しく知る。
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>このトピックでは、Milvusの中核となるベクトル実行エンジンであるKnowhereについて紹介します。</p>
<h2 id="Overview" class="common-anchor-header">概要<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>KnowhereはMilvusの中核となるベクトル実行エンジンであり、<a href="https://github.com/facebookresearch/faiss">Faiss</a>、<a href="https://github.com/nmslib/hnswlib">Hnswlib</a>、<a href="https://github.com/spotify/annoy">Annoyなど</a>、いくつかのベクトル類似度検索ライブラリを組み込んでいます。 また、Knowhereは異種混在コンピューティングに対応するよう設計されています。インデックス構築や検索リクエストをどのハードウェア（CPUまたはGPU）で実行するかを制御します。Knowhereという名称は、操作をどこで実行すべきか（knowing where）を「知る」ことに由来しています。今後のリリースでは、DPUやTPUを含む、さらに多くの種類のハードウェアがサポートされる予定です。</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">MilvusアーキテクチャにおけるKnowhere<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>下図は、MilvusアーキテクチャにおけるKnowhereの位置付けを示しています。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>最下層はシステムハードウェアです。その上にサードパーティ製のインデックスライブラリが配置されています。最上層では、KnowhereはCGOを介してインデックスノードおよびクエリノードと連携します。CGOにより、GoパッケージからCコードを呼び出すことが可能になります。</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Knowhereの利点<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>以下に、Faissと比較したKnowhereの利点を示します。</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">BitsetViewのサポート</h4><p>Milvusは、「ソフト削除」を実現するためにビットセットメカニズムを導入しています。ソフト削除されたベクトルはデータベース上に依然として存在しますが、ベクトル類似度検索やクエリの処理対象からは除外されます。</p>
<p>ビットセットの各ビットは、インデックス化されたベクトルに対応しています。ビットセット内でベクトルが「1」としてマークされている場合、そのベクトルはソフト削除されており、ベクトル検索には含まれません。このビットセットパラメータは、CPUおよびGPUインデックスを含め、Knowhereで公開されているすべてのFaissインデックスクエリAPIに適用されます。</p>
<p>ビットセットの仕組みに関する詳細については、<a href="/docs/ja/bitset.md">bitsetを</a>参照してください。</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">バイナリベクトルのインデックス作成における複数の類似度メトリクスのサポート</h4><p>Knowhereは、<a href="/docs/ja/metric.md#HAMMING-distance">ハミング</a>、<a href="/docs/ja/metric.md#JACCARD-distance">ジャカード</a>、タニモト、スーパーストラクチャー、サブストラクチャーをサポートしています。ジャカードとタニモトは2つのサンプルセット間の類似度を測定するために使用でき、スーパーストラクチャーとサブストラクチャーは化学構造の類似度を測定するために使用できます。</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">AVX512命令セットのサポート</h4><p><a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>、<a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a>、<a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a> といった、Faiss ですでにサポートされている命令セットに加え、Knowhere は<a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a> もサポートしています。これにより、AVX2 と比較して、<a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">インデックス構築およびクエリのパフォーマンスを 20% から 30% 向上させ</a>ることができます。</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">SIMD命令の自動選択</h4><p>Knowhereは、あらゆるCPUプロセッサ（オンプレミスおよびクラウドプラットフォームの両方）において、適切なSIMD命令（例：SIMD SSE、AVX、 AVX2、AVX512など）を自動的に呼び出す機能をサポートしており、これによりユーザーはコンパイル時にSIMDフラグ（例：「-msse4」）を手動で指定する必要がなくなります。</p>
<p>Knowhereは、Faissのコードベースをリファクタリングして構築されています。SIMDアクセラレーションに依存する共通機能（類似度計算など）が抽出されています。 その後、各関数について 4 つのバージョン（すなわち、SSE、AVX、AVX2、AVX512）が実装され、それぞれが個別のソースファイルに格納されます。そして、これらのソースファイルは、対応する SIMD フラグを指定して個別にコンパイルされます。 そのため、実行時、Knowhereは現在のCPUフラグに基づいて最適なSIMD命令を自動的に選択し、フッキングを使用して適切な関数ポインタをリンクすることができます。</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">その他のパフォーマンス最適化</h4><p>Knowhereのパフォーマンス最適化の詳細については、「<a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">Milvus: 専用に設計されたベクトルデータ管理システム</a>」をご覧ください。</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Knowhereのコード構造<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus における計算は、主にベクトル演算とスカラー演算で構成されています。Knowhere は、ベクトルインデックス作成に関する演算のみを処理します。</p>
<p>インデックスとは、元のベクトルデータとは独立したデータ構造のことです。一般的に、インデックス作成には、インデックスの作成、データの学習、データの挿入、インデックスの構築という 4 つのステップが必要です。一部の AI アプリケーションでは、データセットの学習とベクトル検索が分離されています。 データセットのデータは、まず学習され、その後、類似度検索のためにMilvusのようなベクトルデータベースに挿入されます。例えば、公開データセットのsift1Mやsift1Bでは、学習用データとテスト用データが区別されています。</p>
<p>しかし、Knowhereでは、学習用データと検索用データは同一です。Knowhereは<a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">セグメント</a>内のすべてのデータを学習させ、その後、学習済みのデータをすべて挿入して、それらに対するインデックスを構築します。</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: 基底クラス</h4><p><code translate="no">DataObj</code> は、Knowhereにおけるすべてのデータ構造の基底クラスです。`<code translate="no">Size()</code> `は、<code translate="no">DataObj</code> における唯一の仮想メソッドです。`Index`クラスは、`<code translate="no">DataObj</code> `を継承し、「size_」という名前のフィールドを持ちます。また、`Index`クラスには、`<code translate="no">Serialize()</code> `と`<code translate="no">Load()</code>`という2つの仮想メソッドがあります。`<code translate="no">Index</code> `から派生した`<code translate="no">VecIndex</code> `クラスは、すべてのベクトルインデックスの仮想基底クラスです。`<code translate="no">VecIndex</code> `は、`<code translate="no">Train()</code>`、`<code translate="no">Query()</code>`、`<code translate="no">GetStatistics()</code>`、および`<code translate="no">ClearStatistics()</code>`などのメソッドを提供します。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>基底クラス</span>
  
 </span></p>
<p>その他のインデックス型については、上の図の右側に一覧が示されています。</p>
<ul>
<li><p>Faiss インデックスには 2 つの基底クラスがあります。浮動小数点ベクトル上のすべてのインデックス用の<code translate="no">FaissBaseIndex</code> と、バイナリベクトル上のすべてのインデックス用の<code translate="no">FaissBaseBinaryIndex</code> です。</p></li>
<li><p><code translate="no">GPUIndex</code> は、すべての Faiss GPU インデックスの基底クラスです。</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> は、すべての自社開発インデックスの基底クラスです。インデックスファイルにはベクトル ID のみが格納されるため、128 次元のベクトルのファイルサイズは 2 桁縮小できます。</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: ブルートフォース検索</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>技術的に言えば、<code translate="no">IDMAP</code> はインデックスではなく、総当たり検索に使用されます。ベクトルがデータベースに挿入される際、データのトレーニングもインデックスの構築も必要ありません。検索は、挿入されたベクトルデータに対して直接行われます。</p>
<p>ただし、コードの一貫性を保つため、<code translate="no">IDMAP</code> も<code translate="no">VecIndex</code> クラスから継承し、そのすべての仮想インターフェースを備えています。<code translate="no">IDMAP</code> の使用方法は、他のインデックスと同様です。</p>
<h4 id="IVF-indices" class="common-anchor-header">IVFインデックス</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>IVF（インバーテッドファイル）インデックスは、最も頻繁に使用されるものです。<code translate="no">IVF</code> クラスは<code translate="no">VecIndex</code> および<code translate="no">FaissBaseIndex</code> から派生しており、さらに<code translate="no">IVFSQ</code> および<code translate="no">IVFPQ</code> へと拡張されています。<code translate="no">GPUIVF</code> は<code translate="no">GPUIndex</code> および<code translate="no">IVF</code> から派生しています。そして、<code translate="no">GPUIVF</code> はさらに<code translate="no">GPUIVFSQ</code> および<code translate="no">GPUIVFPQ</code> へと拡張されています。</p>
<p><code translate="no">IVFSQHybrid</code> は、独自に開発されたハイブリッドインデックスです。粗い量子化はGPU上で実行され、バケット内での検索はCPU上で行われます。このタイプのインデックスは、GPUの演算能力を活用することで、CPUとGPU間のメモリコピーの発生を削減できます。<code translate="no">IVFSQHybrid</code> は、<code translate="no">GPUIVFSQ</code> と同等のリコール率を持ちながら、より優れたパフォーマンスを発揮します。</p>
<p>バイナリインデックスの基底クラスの構造は比較的シンプルです。<code translate="no">BinaryIDMAP</code> と<code translate="no">BinaryIVF</code> は、それぞれ<code translate="no">FaissBaseBinaryIndex</code> および<code translate="no">VecIndex</code> から派生しています。</p>
<h4 id="Third-party-indices" class="common-anchor-header">サードパーティ製インデックス</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>サードパーティ製インデックス</span>
  
 </span></p>
<p>現在、Faiss 以外にサポートされているサードパーティ製インデックスは、ツリーベースのインデックス<code translate="no">Annoy</code> と、グラフベースのインデックス<code translate="no">HNSW</code> の 2 種類のみです。これら 2 つの一般的で頻繁に使用されるサードパーティ製インデックスは、いずれも<code translate="no">VecIndex</code> から派生しています。</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Knowhereへのインデックスの追加<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Knowhereに新しいインデックスを追加したい場合は、まず既存のインデックスを参照してください：</p>
<ul>
<li><p>量子化ベースのインデックスを追加するには、<code translate="no">IVF_FLAT</code> を参照してください。</p></li>
<li><p>グラフベースのインデックスを追加するには、<code translate="no">HNSW</code> を参照してください。</p></li>
<li><p>ツリーベースのインデックスを追加するには、<code translate="no">Annoy</code> を参照してください。</p></li>
</ul>
<p>既存のインデックスを参照した後、以下の手順に従って Knowhere に新しいインデックスを追加できます。</p>
<ol>
<li><p><code translate="no">IndexEnum</code> に新しいインデックスの名前を追加します。データ型は文字列です。</p></li>
<li><p>ファイル<code translate="no">ConfAdapter.cpp</code> 内で、新しいインデックスに対するデータ検証チェックを追加します。この検証チェックは、主にデータトレーニングおよびクエリのパラメータを検証するためのものです。</p></li>
<li><p>新しいインデックス用の新しいファイルを作成します。新しいインデックスの基底クラスには、<code translate="no">VecIndex</code> および<code translate="no">VecIndex</code> の必要な仮想インターフェースを含める必要があります。</p></li>
<li><p><code translate="no">VecIndexFactory::CreateVecIndex()</code> に、新しいインデックスの構築ロジックを追加します。</p></li>
<li><p><code translate="no">unittest</code> ディレクトリの下にユニットテストを追加します。</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">今後の予定<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus における Knowhere の仕組みを理解した後は、以下のことも試してみるとよいでしょう：</p>
<ul>
<li><p><a href="/docs/ja/index.md">Milvusがサポートするさまざまな種類のインデックス</a>について学ぶ。</p></li>
<li><p><a href="/docs/ja/bitset.md">ビットセットの仕組み</a>について学ぶ。</p></li>
<li><p>Milvus での<a href="/docs/ja/data_processing.md">データ処理の仕組み</a>を理解する。</p></li>
</ul>
