---
id: aisaq.md
title: AISAQCompatible with Milvus 2.6.4+
summary: >-
  AISAQは、RAMの容量制限を超えずに数十億規模のデータセットを処理できるようDISKANNを拡張した、ディスクベースのベクトルインデックスです。圧縮されたベクトルをメモリ内に保持するDISKANNとは異なり、AISAQはすべてのデータをディスク上に保存し、パフォーマンスとストレージコストのバランスをとるための2つのモードを提供しています。
beta: Milvus 2.6.4+
---
<h1 id="AISAQ" class="common-anchor-header">AISAQ<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 2.6.4+</span><button data-href="#AISAQ" class="anchor-icon" translate="no">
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
    </button></h1><p>AISAQは、<a href="/docs/ja/diskann.md">DISKANNを</a>拡張し、最小限のDRAM使用量で数十億規模のデータセットを処理できるディスクベースのベクトルインデックスです。</p>
<p>圧縮されたベクトルをメモリ内に保持するDISKANNとは異なり、AISAQは「ニアゼロDRAMアーキテクチャ」を採用しており、すべてのデータ構造をSSD上に保持するように設計されています。</p>
<p>AISAQは、標準的なサーバーを使用して超大規模データベースを運用することを可能にすると同時に、パフォーマンスとストレージコストのバランスをとるための運用モードも提供します。</p>
<h2 id="How-AISAQ-works" class="common-anchor-header">AISAQの仕組み<button data-href="#How-AISAQ-works" class="anchor-icon" translate="no">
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
    </button></h2><p>上の図は、<strong>DISKANN</strong>、<strong>AISAQ-Performance</strong>、および<strong>AISAQ-Scale</strong> のストレージレイアウトを比較したもので、データ（生ベクトル、エッジリスト、PQ コード）が RAM とディスク間にどのように分散されているかを示しています。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/aisaq-vs-diskann.png" alt="Aisaq Vs Diskann" class="doc-image" id="aisaq-vs-diskann" /> 
   <span>AISAQ 対 DISKANN</span>
  
 </span></p>
<h3 id="Foundation-DISKANN-recap" class="common-anchor-header">基礎：DISKANNの概要<button data-href="#Foundation-DISKANN-recap" class="anchor-icon" translate="no">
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
    </button></h3><p>DISKANN では、生ベクトルとエッジリストはディスクに格納され、PQ 圧縮されたベクトルはメモリ（DRAM）に保持されます。</p>
<p>DISKANNがノード（例：<em>ベクトル0</em>）をトラバースする場合：</p>
<ul>
<li><p>ディスクから生ベクトル（<strong>raw_vector_0</strong>）とそのエッジリスト（<strong>edgelist_0</strong>）を読み込みます。</p></li>
<li><p>エッジリストは、次に訪問すべき隣接ノード（この例ではノード 2、3、5）を示しています。</p></li>
<li><p>生ベクトルは、ランキングのためにクエリベクトルまでの正確な距離を計算するために使用されます。</p></li>
<li><p>メモリ内の PQ データは、次の探索を導くための近似距離フィルタリングに使用されます。</p></li>
</ul>
<p>PQ データはすでに DRAM にキャッシュされているため、各ノードへのアクセスには 1 回のディスク I/O しか必要とせず、適度なメモリ使用量で高速なクエリを実現します。</p>
<p>これらのコンポーネントおよびパラメータの詳細については、<a href="/docs/ja/diskann.md">DISKANN</a> を参照してください。</p>
<h3 id="AISAQ-Operation-Modes" class="common-anchor-header">AISAQ の動作モード<button data-href="#AISAQ-Operation-Modes" class="anchor-icon" translate="no">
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
    </button></h3><p>AISAQ は、2 つの異なるユースケースに対応するために、2 つの動作モードを提供しています。</p>
<p>パフォーマンスモード：オンラインセマンティック検索など、大規模な環境で低レイテンシと高スループットを必要とするアプリケーション向けに最適化されています。</p>
<p>スケールモード：RAG やオフラインのセマンティック検索など、レイテンシの制約が比較的緩やかなアプリケーション向けに最適化されており、データセットを極めて大規模に、かつコスト効率良く拡張することが可能です。</p>
<h4 id="AISAQ-performance-mode" class="common-anchor-header">AISAQ-パフォーマンスモード</h4><p><strong>AISAQ-パフォーマンスは</strong>、データのコロケーションと冗長化により低いIOPSを維持しつつ、PQデータをメモリからディスクへ移動させることで、「DRAM使用量をほぼゼロ」に抑えます。</p>
<ul>
<li><p>各ノードの生ベクトル、エッジリスト、およびその近隣ノードの PQ データは、ディスク上にまとめて保存されます。</p></li>
<li><p>このレイアウトにより、ノード（例えば、ベクトル 0）へのアクセスには、依然として 1 回のディスク I/O だけで済みます。</p></li>
<li><p>PQ データは複数のノードの近くに冗長的に保存されるため、インデックスファイルのサイズが大幅に増大し、より多くのディスク容量を消費することになります。</p></li>
</ul>
<h4 id="AISAQ-scale-mode" class="common-anchor-header">AISAQ-scale モード</h4><p><strong>AISAQ-scale は</strong>、対象アプリケーションのパフォーマンス要件を満たしつつ、ディスク容量の使用量を削減することに重点を置いています。</p>
<p>このモードでは、</p>
<ul>
<li><p>PQ データは、冗長性を持たずにディスク上に個別に格納されます。</p></li>
<li><p>この設計により、インデックスのサイズは最小限に抑えられますが、グラフの探索中にI/O操作が増加します。</p></li>
<li><p>このIOPSのオーバーヘッドを軽減するため、AISAQでは以下の2つの最適化を導入しています：</p>
<ul>
<li><p>データの局所性を向上させるために、PQベクトルを優先度順にソートする再配置アルゴリズム。</p></li>
<li><p>頻繁にアクセスされるPQデータをキャッシュする、DRAM内のPQキャッシュ（pq_read_page_cache_size）。</p></li>
</ul></li>
</ul>
<h2 id="Example-configuration" class="common-anchor-header">構成例<button data-href="#Example-configuration" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">knowhere:</span>
  <span class="hljs-attr">AISAQ:</span>
    <span class="hljs-attr">build:</span>
      <span class="hljs-attr">max_degree:</span> <span class="hljs-number">56</span> <span class="hljs-comment"># Controls the maximum number of connections (edges) each data point can have in the Vamana graph</span>
      <span class="hljs-attr">search_list_size:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># During index construction, this parameter defines the size of the candidate pool used when searching for the nearest neighbors for each node. For every node being added to the graph, the algorithm maintains a list of the search_list_size best candidates found so far. The search for neighbors stops when this list can no longer be improved. From this final candidate pool, the top max_degree nodes are selected to form the final edges</span>
      <span class="hljs-attr">inline_pq:</span> <span class="hljs-number">-1</span> <span class="hljs-comment"># Number of PQ vectors stored inline per Index node (read when node is accessed, to reduce IO)</span>
      <span class="hljs-attr">rearrange:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Re-arrange the PQ vectors data structure to improve data locality and reduce disk accesses during search (ignored in performance mode)</span>
      <span class="hljs-attr">num_entry_points:</span> <span class="hljs-number">100</span> <span class="hljs-comment"># Number of candidate entry points to optimize search entry-point selection</span>
      <span class="hljs-attr">pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.125</span> <span class="hljs-comment"># Controls the size of the PQ codes (compressed representations of data points) compared to the size of the uncompressed data</span>
      <span class="hljs-attr">disk_pq_code_budget_gb_ratio:</span> <span class="hljs-number">0.25</span> <span class="hljs-comment"># Controls the size of the PQ codes of the high precision vectors stored in the index (used for re-ranking), compared to the size of the uncompressed data</span>
      <span class="hljs-attr">pq_cache_size:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># PQ vectors cache size in DRAM (bytes). The PQ vectors cache is loaded during Index load and used during search to reduce IOs (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_io_engine:</span> <span class="hljs-string">aio</span> <span class="hljs-comment"># IO engine used to read PQ vectors from disk; one of {aio, uring} (only the default aio engine is currently active)</span>
      <span class="hljs-attr">search_cache_budget_gb_ratio:</span> <span class="hljs-number">0</span> <span class="hljs-comment"># Controls the amount of DRAM to be used for caching frequently accessed index nodes. This cache is loaded during index load and used during search to reduce IOs</span>
    <span class="hljs-attr">search:</span>
      <span class="hljs-attr">search_list:</span> <span class="hljs-number">16</span> <span class="hljs-comment"># During a search operation, this parameter determines the size of the candidate pool that the algorithm maintains as it traverses the graph. A larger value increases the chances of finding the true nearest neighbors (higher recall) but also increases search latency</span>
      <span class="hljs-attr">beamwidth:</span> <span class="hljs-number">2</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read the index nodes</span>
      <span class="hljs-attr">vectors_beamwidth:</span> <span class="hljs-number">1</span> <span class="hljs-comment"># Controls the degree of parallelism during search by determining the maximum number of parallel disk I/O requests to read groups of neighboring PQ vectors (ignored in performance mode)</span>
      <span class="hljs-attr">pq_read_page_cache_size:</span> <span class="hljs-number">5242880</span> <span class="hljs-string">(5MiB)</span> <span class="hljs-comment"># PQ read cache size in DRAM per search thread (bytes). It caches frequently accessed data pages containing PQ vectors (ignored in performance mode and applicable only when rearrange is true). The PQ read cache memory is reused across all AISAQ segments</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="AISAQ-parameters" class="common-anchor-header">AISAQのパラメータ<button data-href="#AISAQ-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>AISAQ は、DISKANN からいくつかのパラメータを継承しています。<code translate="no">max_degree</code> 、<code translate="no">search_list_size</code> 、および<code translate="no">pq_code_budget_gb_ratio</code> です。</p>
<p>DiskANN とは異なり、AISAQ は PQ ナビゲーションのみをサポートしており、DiskANN が提供する RABITQ ナビゲーションコーデックはサポートしていません。</p>
<h3 id="Index-building-params" class="common-anchor-header">インデックス構築パラメータ<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>これらのパラメータは、AISAQ インデックスの構築方法に影響を与えます。これらを調整することで、インデックスのサイズ、構築時間、および検索品質に影響を与える可能性があります。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>推奨設定</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">max_degree</code></p></td>
     <td><p>Vamana グラフ内で、各データポイントが持つことができる接続（エッジ）の最大数を制御します。</p></td>
     <td><p><strong>タイプ</strong>：整数</p><p><strong>範囲</strong>: [1, 512]</p><p><strong>デフォルト値</strong>：<code translate="no">56</code></p></td>
     <td><p>値を大きくするとグラフの密度が高くなり、リコール率（より関連性の高い結果が見つかる確率）が向上する可能性がありますが、メモリ使用量と構築時間も増加します。ほとんどの場合、この範囲内（[10, 100]）の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_list_size</code></p></td>
     <td><p>インデックスの構築中、このパラメータは各ノードの最近傍を検索する際に使用される候補プールのサイズを定義します。グラフに追加される各ノードについて、アルゴリズムはそれまでに発見された search_list_size 個の最良の候補のリストを維持します。 このリストがこれ以上改善できなくなった時点で、近傍の検索は停止します。この最終的な候補プールから、上位 max_degree 個のノードが選択され、最終的なエッジが形成されます。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[1, 512]</p><p><strong>デフォルト値</strong>：<code translate="no">100</code></p></td>
     <td><p>search_list_size の値を大きくすると、各ノードの真の最近傍が見つかる可能性が高まり、その結果、グラフの品質が向上し、検索性能（リコール）が向上する可能性があります。ただし、その代償として、インデックスの構築時間が大幅に長くなります。このパラメータは、常に max_degree 以上の値に設定する必要があります。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inline_pq</code></p></td>
     <td><p>インデックスノードごとにインラインで格納される PQ ベクトルの数（ノードへのアクセス時に読み込まれ、I/O を削減するため）</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[0,<em>max_degree</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">-1</code></p></td>
     <td><p><code translate="no">inline_pq</code> の値を大きくするとパフォーマンスは向上しますが、ディスク容量が増加します。</p><p>スケールモードのAISAQでは、<code translate="no">inline_pq</code> を0に設定してください。</p><p>スケールモードのAISAQをさらに最適化するには、<code translate="no">inline_pq</code> を-1に設定し、インデックス内の未使用領域をPQベクトルで自動的に埋めるようにします。</p><p>パフォーマンスモードのAISAQでは、<code translate="no">inline_pq</code><em>をmax_degreeに</em>設定してください。</p><p><code translate="no">inline_pq</code> 0 から<em>max_degree</em>までの設定値により、パフォーマンスとディスク容量の消費量のバランスを調整できます。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">rearrange</code></p></td>
     <td><p>PQ ベクトルのデータ構造を再編成して、データの局所性を向上させ、検索中のディスクアクセスを削減します（パフォーマンスモードでは無視されます）。</p></td>
     <td><p><strong>タイプ</strong>：ブール値</p><p><strong>範囲</strong>：[true, false]</p><p><strong>デフォルト値</strong>:<code translate="no">true</code></p></td>
     <td><p>true の場合、メモリとインデックス構築時間のわずかな増加のみで、検索中の I/O を削減します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">num_entry_points</code></p></td>
     <td><p>検索エントリポイントの選択を最適化するための候補エントリポイントの数。</p></td>
     <td><p><strong>型</strong>: 整数</p><p><strong>範囲</strong>: [0, 1000]</p><p><strong>デフォルト値</strong>:<code translate="no">100</code></p></td>
     <td><p>この値を高く設定すると、より近いエントリポイントから検索を開始できるため、検索時間が短縮される場合があります。</p><p>セグメントが大きい場合は、より大きな値を設定してください（例：10Mベクトル以上の場合は1000を使用）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_code_budget_gb_ratio</code></p></td>
     <td><p>非圧縮データのサイズと比較した PQ コード（データポイントの圧縮表現）のサイズを制御します。</p></td>
     <td><p><strong>型</strong>：浮動小数点数</p><p><strong>範囲</strong>: (0.0, 0.25]</p><p><strong>デフォルト値</strong>：<code translate="no">0.125</code></p></td>
     <td><p>この比率が大きいほど、検索結果の精度は高くなり、元のベクトルに関するより多くの情報が効果的に保存されますが、検索時の計算複雑度は高くなります。</p><p>ほとんどの場合、この範囲（0.0417, 0.25]）内の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">disk_pq_code_budget_gb_ratio</code></p></td>
     <td><p>インデックスに保存された高精度ベクトルの PQ コードのサイズ（再ランク付けに使用）を、非圧縮データのサイズと比較して制御します。</p></td>
     <td><p><strong>型</strong>：浮動小数点数</p><p><strong>範囲</strong>：[0, 0.25]</p><p><strong>デフォルト値</strong>：<code translate="no">0.25</code></p></td>
     <td><p>デフォルト値の 0.25 では、ベクトルは元のサイズの 25% に量子化され（4 倍の圧縮率）、精度への影響を比較的最小限に抑えながらディスク使用量を削減します。</p><p>再ランク付け用にディスクインデックスに完全精度のベクトルを格納するには、値を 0 に設定します。値を大きくするとリコール率は向上しますが、ディスク使用量が増加します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_cache_size</code></p></td>
     <td><p>DRAM 内の PQ ベクトルキャッシュのサイズ（バイト単位）。PQ ベクトルキャッシュはインデックスの読み込み時にロードされ、検索時に I/O を削減するために使用されます（パフォーマンスモードでは無視されます）。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[0, 1073741824]</p><p><strong>デフォルト値</strong>：<code translate="no">0</code></p></td>
     <td><p>キャッシュサイズを大きくするとクエリのパフォーマンスは向上しますが、DRAMの使用量が増加します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_io_engine</code></p></td>
     <td><p>ディスクから PQ ベクトルを読み取るために使用される I/O エンジン。この設定は、インデックスの読み込み時に適用されます。</p></td>
     <td><p><strong>型</strong>: 文字列</p><p><strong>オプション</strong>：<code translate="no">aio</code> 、<code translate="no">uring</code></p><p><strong>デフォルト値</strong>:<code translate="no">aio</code></p></td>
     <td><p>デフォルト値（<code translate="no">aio</code> ）のままにします。現在、デフォルトの<code translate="no">aio</code> エンジンのみが有効です。<code translate="no">uring</code> は将来の使用のために予約されています。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_cache_budget_gb_ratio</code></p></td>
     <td><p>頻繁にアクセスされるインデックスノードのキャッシュに使用するDRAMの量を制御します</p><p>このキャッシュはインデックスの読み込み時にロードされ、検索時にIOを削減するために使用されます。</p></td>
     <td><p><strong>型</strong>：Float</p><p><strong>範囲</strong>：[0.0, 0.3)</p><p><strong>デフォルト値</strong>:<code translate="no">0</code></p></td>
     <td><p>値が大きいほど、キャッシュ用に割り当てられるメモリ量が増え、ディスク I/O は減少しますが、システムメモリの消費量は増えます。値が小さいほど、キャッシュに使用するメモリ量が減り、ディスクアクセスが必要になる可能性が高まります。</p></td>
   </tr>
</table>
<h3 id="Index-search-params" class="common-anchor-header">インデックス検索パラメータ<button data-href="#Index-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>これらのパラメータは、AISAQによる検索の動作に影響を与えます。これらを調整することで、検索速度、レイテンシ、およびリソース使用量に影響を与える可能性があります。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>調整のヒント</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>検索処理中、このパラメータは、アルゴリズムがグラフを走査する際に維持する候補プールのサイズを決定します。値を大きくすると、真の最近傍を見つける確率が高まります（リコール率の向上）が、検索のレイテンシも増加します。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[topk, int32_max]</p><p><strong>デフォルト値</strong>：<code translate="no">16</code></p></td>
     <td><p>パフォーマンスと精度のバランスを適切に保つためには、この値を、取得したい結果の数（top_k）と同等か、それよりわずかに大きい値に設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">beamwidth</code></p></td>
     <td><p>インデックスノードを読み込むための並列ディスクI/Oリクエストの最大数を指定することで、検索中の並列化の度合いを制御します。</p></td>
     <td><p><strong>型</strong>: 整数</p><p><strong>範囲</strong>: [1, 16]</p><p><strong>デフォルト値</strong>:<code translate="no">2</code></p></td>
     <td><p>値を大きくすると並列度が高まり、高性能な CPU や SSD を搭載したシステムでは検索が高速化されます。ただし、設定値が高すぎると、リソースの競合が過度に発生する可能性があります。</p><p>ほとんどの場合、値を 2 に設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">vectors_beamwidth</code></p></td>
     <td><p>隣接する PQ ベクトルのグループを読み取るための並列ディスク I/O リクエストの最大数を指定することで、検索時の並列化の度合いを制御します（パフォーマンスモードでは無視されます）。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[1, 4]（<em>beamwidth</em>以下である必要があります）</p><p><strong>デフォルト値</strong>:<code translate="no">1</code></p></td>
     <td><p>値を大きくすると並列度が高まり、高性能な CPU や SSD を搭載したシステムでは検索が高速化されます。ただし、各隣接する PQ ベクトルグループには最大 max_degree 個のベクトルが含まれる可能性があるため、この値を高く設定しすぎると、リソースの競合が過度に発生する恐れがあります。</p><p>ほとんどの場合、値を 1 に設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">pq_read_page_cache_size</code></p></td>
     <td><p>検索スレッドごとのDRAM内のPQ読み取りキャッシュサイズ（バイト）。PQベクトルを含む頻繁にアクセスされるデータページをキャッシュします（パフォーマンスモードでは無視され、rearrangeがtrueの場合にのみ適用されます）。</p><p>PQ 読み取りキャッシュメモリは、すべての AISAQ セグメントで再利用されます。</p></td>
     <td><p><strong>タイプ</strong>：整数</p><p><strong>範囲</strong>：[0, 33554432]</p><p><strong>デフォルト値</strong>：<code translate="no">5242880 (5MiB)</code></p></td>
     <td><p>キャッシュを大きくするとクエリのパフォーマンスは向上しますが、DRAMの使用量も増加します。</p><p>推奨値は、小規模セグメント（1 Mベクトル）で2 MiB、中規模セグメント（50 Mベクトル）で5 MiB、大規模セグメント（250 Mベクトル）で10 MiBの範囲です。</p></td>
   </tr>
</table>
