---
id: diskann.md
title: DISKANN
summary: >-
  データセットに数十億、あるいは数兆ものベクトルが含まれるような大規模なシナリオでは、標準的なインメモリインデックス作成手法（HNSW、IVF_FLATなど）は、メモリの制限により処理が追いつかないことがよくあります。
  DISKANNは、データセットのサイズが利用可能なRAM容量を超えた場合でも、高い検索精度と速度を維持することで、こうした課題に対処するディスクベースのアプローチを提供します。
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>データセットに数十億、あるいは数兆ものベクトルが含まれるような大規模なシナリオでは、標準的なインメモリインデックス作成手法（<a href="/docs/ja/hnsw.md">HNSW</a>、<a href="/docs/ja/ivf-flat.md">IVF_FLATなど</a>）は、メモリの制約により処理速度が追いつかないことがよくあります。<strong>DISKANNは</strong>、データセットのサイズが利用可能なRAM容量を超える場合でも、高い検索精度と速度を維持することで、これらの課題に対処するディスクベースのアプローチを提供します。</p>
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
    </button></h2><p><strong>DISKANN は</strong>、効率的なベクトル検索のために 2 つの主要な技術を組み合わせています。</p>
<ul>
<li><p><strong>Vamana Graph</strong>– 検索時の効率的なナビゲーションのためにデータポイント（またはベクトル）を接続する、<strong>ディスクベースの</strong> <strong>グラフ型</strong>インデックス。</p></li>
<li><p><strong>Product Quantization (PQ)</strong>– ベクトルのサイズを縮小する<strong>インメモリ</strong>圧縮手法であり、ベクトル間の近似距離計算を高速化します。Milvus v3.0.6 以降では、これらのインメモリナビゲーションコードとして RaBitQ を選択することも可能です。<a href="/docs/ja/diskann.md#RaBitQ-navigation-codes">RaBitQ ナビゲーションコードを</a>参照してください。</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">インデックスの構築<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Vamanaグラフ</h4><p>Vamanaグラフは、DISKANNのディスクベース戦略の中核をなすものです。構築中や構築後にメモリに完全に格納する必要がないため、非常に大規模なデータセットを処理できます。</p>
<p>次の図は、Vamanaグラフの構築方法を示しています。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>初期のランダムな接続：</strong>各データポイント（ベクトル）は、グラフ内のノードとして表現されます。これらのノードは初期段階でランダムに接続され、密なネットワークを形成します。通常、ノードは広範な接続性を確保するため、約500本のエッジ（または接続）から始まります。</p></li>
<li><p><strong>効率化のための精緻化：</strong>初期のランダムグラフは、検索効率を高めるために最適化処理が施されます。これには2つの重要なステップが含まれます：</p>
<ul>
<li><p><strong>冗長なエッジの剪定：</strong>アルゴリズムは、ノード間の距離に基づいて不要な接続を削除します。このステップでは、より質の高いエッジが優先されます。</p>
<p><code translate="no">max_degree</code> パラメータは、ノードあたりの最大エッジ数を制限します。<code translate="no">max_degree</code> の値が高いほどグラフは密になり、より関連性の高い近傍（リコール率の向上）を見つけられる可能性が高まりますが、一方でメモリ使用量と検索時間も増加します。</p></li>
<li><p><strong>戦略的なショートカットの追加：</strong>Vamanaは、ベクトル空間上で遠く離れたデータポイントを結ぶ長距離エッジを導入します。これらのショートカットにより、検索は中間ノードを迂回してグラフ内を素早く移動でき、ナビゲーションが大幅に高速化されます。</p>
<p><code translate="no">search_list_size</code> パラメータは、グラフの精緻化プロセスの幅を決定します。<code translate="no">search_list_size</code> の値を大きくすると、構築中に近傍の検索範囲が拡大され、最終的な精度が向上する可能性がありますが、インデックス構築時間が長くなります。</p></li>
</ul></li>
</ol>
<p>パラメータの調整に関する詳細は、「<a href="/docs/ja/diskann.md#DISKANN-params">DISKANN params</a>」を参照してください。</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANNは<strong>PQ</strong>を使用して、高次元ベクトルをより小さな表現（<strong>PQコード</strong>）に圧縮し、これをメモリに格納することで、近似距離の高速計算を実現します。</p>
<p><code translate="no">pq_code_budget_gb_ratio</code> パラメータは、これらのPQコードの保存に割り当てられるメモリ使用量を管理します。これは、ベクトルの合計サイズ（ギガバイト単位）と、PQコードの保存に割り当てられた領域との比率を表します。実際のPQコードの割り当て容量（ギガバイト単位）は、次の式で計算できます：</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>ここで：</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> はベクトルの合計サイズ（ギガバイト単位）です。</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> は、PQコード用に確保されるデータ総容量の割合を表す、ユーザー定義の比率です。このパラメータにより、検索精度とメモリリソースのバランスを調整できます。パラメータの調整に関する詳細については、<a href="/docs/ja/diskann.md#Configure-DISKANN">DISKANNの設定</a>を参照してください。</p></li>
</ul>
<p>基盤となるPQ手法の技術的な詳細については、<a href="/docs/ja/ivf-pq.md#PQ">IVF_PQ</a>を参照してください。</p>
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">RaBitQナビゲーションコード</h4><p>Milvus v3.0.6以降、DISKANNでは、グラフナビゲーションのスコア付けを行うインメモリコードとして、PQの代わりにRaBitQを使用できるようになりました。インデックス構築パラメータで<code translate="no">quant_type</code> を<code translate="no">&quot;RABITQ&quot;</code> に設定してください。このパラメータを省略した場合、DISKANNはPQナビゲーションコードを構築します。</p>
<p>ナビゲーションのエンコーディングは、SSDに保存される圧縮ベクトルとは別に設定されます：</p>
<ul>
<li><code translate="no">quant_type</code> また、<code translate="no">rbq_bits</code> は、Vamanaグラフを探索する際にクエリと近傍ノード間の距離を推定するために使用されるメモリ内コードのみを制御します。<code translate="no">rbq_bits</code> は、これらのRaBitQコードの次元あたりのビット数を設定します（1～9、省略時はデフォルトで<code translate="no">1</code> ）。</li>
<li>SSD に保存されるベクトルには影響がありません。最終スコアの精度を最大限に高めるために非圧縮のままにすることも、ディスク容量を節約するために PQ で圧縮することも可能です。 検索中、DISKANN は RaBitQ ナビゲーションコードを使用して候補をランク付けし、SSD から読み込まれたベクトルからの最終結果の距離を再計算するため、ナビゲーションのエンコーディングは最終的なスコアリングの精度に影響を与えません。</li>
</ul>
<p>たとえば、4 ビットの RaBitQ ナビゲーションコードを使用して DISKANN インデックスを構築するには：</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>RaBitQナビゲーションコードには、FP32ベクトル（<code translate="no">FLOAT_VECTOR</code> フィールド）が必要です。サポートされているナビゲーションコーデックは、<code translate="no">PQ</code> および<code translate="no">RABITQ</code> （大文字と小文字を区別）のみです。</p>
</div>
<h3 id="Search-process" class="common-anchor-header">検索プロセス<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>インデックス（ディスク上のVamanaグラフおよびメモリ内のPQコード）が構築されると、DISKANNは次のようにANN検索を実行します：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>クエリとエントリポイント：</strong>クエリベクトルが与えられ、その最近傍を特定します。DISKANNは、Vamanaグラフ内の選択されたエントリポイント（多くの場合、データセットのグローバル重心に近いノード）から開始します。グローバル重心はすべてのベクトルの平均を表しており、目的の近傍を見つけるためのグラフ上の探索距離を最小限に抑えるのに役立ちます。</p></li>
<li><p><strong>近傍探索：</strong>アルゴリズムは、現在のノードの辺から潜在的な近傍候補（図中の赤い丸）を収集し、メモリ内のPQコードを活用して、これらの候補とクエリベクトルとの距離を近似します。これらの潜在的な近傍候補は、Vamanaグラフ内の辺を介して選択されたエントリポイントに直接接続されているノードです。</p></li>
<li><p><strong>正確な距離計算のためのノード選択：</strong>近似結果から、最も有望な近隣ノードのサブセット（図中の緑色の円）が選択され、元の非圧縮ベクトルを用いて正確な距離評価が行われます。これにはディスクからのデータ読み取りが必要となり、時間がかかる場合があります。DISKANNは、精度と速度のこの微妙なバランスを制御するために、2つのパラメータを使用します：</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: 検索の幅を制御する比率であり、近隣候補を並列に選択してその近隣を探索する数を決定します。<code translate="no">beam_width_ratio</code> の値が大きいほど探索範囲が広くなり、精度が向上する可能性がありますが、計算コストとディスクI/Oも増加します。ビーム幅、すなわち選択されるノード数は、次の式を用いて決定されます：<code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code> 。</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: 頻繁にアクセスされるディスクデータのキャッシュ用に割り当てられるメモリの割合です。このキャッシュによりディスクI/Oが最小限に抑えられ、データがすでにメモリ内にあるため、繰り返し検索が高速化されます。</p></li>
</ul>
<p>パラメータの調整について詳しくは、<a href="/docs/ja/diskann.md#Configure-DISKANN">DISKANN の設定</a>を参照してください。</p></li>
<li><p><strong>反復探索：</strong>検索では、候補のセットを反復的に絞り込み、十分な数の近傍が見つかるまで、（PQ を使用した）近似評価と（ディスクからの元のベクトルを使用した）精密チェックを繰り返し実行します。</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Milvus での DISKANN の有効化<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>デフォルトでは、RAMに余裕を持って収まるデータセットに対してインメモリインデックスの速度を優先するため、Milvusでは<strong>DISKANN</strong>は無効になっています。ただし、大規模なデータセットを扱う場合や、<strong>DISKANNの</strong>スケーラビリティとSSD最適化の利点を活用したい場合は、簡単に有効にすることができます。</p>
<p>MilvusでDISKANNを有効にする方法は以下の通りです：</p>
<ol>
<li><p><strong>Milvusの設定ファイルを更新する</strong></p>
<ol>
<li><p>Milvusの設定ファイルの場所を確認します<strong>。</strong>（このファイルの場所に関する詳細については、Milvusのドキュメントの「設定」セクションを参照してください。）</p></li>
<li><p><code translate="no">queryNode.enableDisk</code> パラメータを見つけ、その値を<code translate="no">true</code> に設定します：</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>DISKANN用にストレージを最適化する</strong></p></li>
</ol>
<p>DISKANNで最高のパフォーマンスを確保するには、Milvusデータを高速なNVMe SSDに保存することをお勧めします。Milvusスタンドアロンおよびクラスタ環境の両方での設定方法は以下の通りです：</p>
<ul>
<li><p><strong>Milvus スタンドアロン</strong></p>
<ul>
<li><p>Milvusコンテナ内のNVMe SSDにMilvusデータディレクトリをマウントします。これは<code translate="no">docker-compose.yml</code> ファイル内で設定するか、他のコンテナ管理ツールを使用して行うことができます。</p></li>
<li><p>たとえば、NVMe SSDが<code translate="no">/mnt/nvme</code> にマウントされている場合、<code translate="no">docker-compose.yml</code> の<code translate="no">volumes</code>セクションを次のように更新します：</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Milvus クラスタ</strong></p>
<ul>
<li><p>QueryNode および IndexNode の両方のコンテナで、Milvus データディレクトリを NVMe SSD にマウントします。これは、コンテナオーケストレーションの設定を通じて実現できます。</p></li>
<li><p>両方のノードタイプでデータを NVMe SSD にマウントすることで、検索およびインデックス作成操作の両方において高速な読み取りおよび書き込み速度を確保できます。</p></li>
</ul></li>
</ul>
<p>これらの変更を行った後、設定を有効にするために Milvus インスタンスを再起動してください。これで、Milvus は DISKANN の機能を活用して大規模なデータセットを処理し、効率的でスケーラブルなベクトル検索を実現します。</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">DISKANNの設定<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>DISKANN 関連のパラメータは、Milvus の設定ファイル（<code translate="no">milvus.yaml</code> ）を介してのみ設定できます：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>パラメータの詳細については、<a href="/docs/ja/diskann.md#DISKANN-params">DISKANN パラメータ</a>を参照してください。</p>
<h2 id="DISKANN-params" class="common-anchor-header">DISKANN パラメータ<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>DISKANNのパラメータを微調整することで、特定のデータセットや検索ワークロードに合わせて動作を最適化し、速度、精度、メモリ使用量の適切なバランスを実現できます。</p>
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
    </button></h3><p>これらのパラメータは、DISKANN インデックスの構築方法に影響を与えます。これらを調整することで、インデックスのサイズ、構築時間、および検索品質に影響を与える可能性があります。</p>
<div class="alert note">
<p><code translate="no">MaxDegree</code>以下のリストにある `<code translate="no">SearchListSize</code>`、`<code translate="no">PQCodeBudgetGBRatio</code>`、および `<code translate="no">SearchCacheBudgetGBRatio</code> ` は、Milvus 設定ファイル (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>、<code translate="no">disk_pq_dims</code> 、およびナビゲーションパラメータ（<code translate="no">quant_type</code> および<code translate="no">rbq_bits</code> ）は、<a href="/docs/ja/diskann.md#RaBitQ-navigation-codes">RaBitQ ナビゲーションコードに</a>示されているように、インデックス構築パラメータで設定されます。</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>調整の提案</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Vamana グラフにおいて、各データポイントが持つことができる接続（エッジ）の最大数を制御します。</p></td>
     <td><p><strong>型</strong>: 整数
<strong>範囲</strong>: [1, 512]</p>
<p><strong>デフォルト値</strong>：<code translate="no">56</code></p></td>
     <td><p>値を大きくするとグラフの密度が高くなり、リコール率（より関連性の高い結果が見つかる確率）が向上する可能性がありますが、メモリ使用量と構築時間も増加します。
 ほとんどの場合、この範囲内（[10, 100]）の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>インデックス構築中、このパラメータは各ノードの最近傍を検索する際に使用される候補プールのサイズを定義します。グラフに追加される各ノードについて、アルゴリズムはこれまでに発見された<code translate="no">search_list_size</code> の最良の候補のリストを維持します。 このリストがこれ以上改善できなくなった時点で、近傍の検索は停止します。この最終的な候補プールから、上位の<code translate="no">max_degree</code> ノードが選択され、最終的なエッジが形成されます。</p></td>
     <td><p><strong>型</strong>: 整数
<strong>範囲</strong>: [1,<em>int_max</em>]</p>
<p><strong>デフォルト値</strong>：<code translate="no">100</code></p></td>
     <td><p><code translate="no">search_list_size</code> の値を大きくすると、各ノードの真の最近傍が見つかる可能性が高まり、グラフの品質向上や検索性能（リコール）の向上につながります。ただし、その代償として、インデックスの構築時間が大幅に長くなります。この値は常に<code translate="no">max_degree</code> 以上の値に設定する必要があります。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>インデックス構築中に、グラフの頻繁にアクセスされる部分をキャッシュするために割り当てられるメモリ量を制御します。</p></td>
     <td><p><strong>型</strong>: Float
<strong>範囲</strong>: [0.0, 0.3)</p>
<p><strong>デフォルト値</strong>：<code translate="no">0.10</code></p></td>
     <td><p>値が大きいほど、キャッシュ用に割り当てられるメモリ量が増え、ディスクI/Oは大幅に減少しますが、システムメモリの消費量は増えます。値が小さいほど、キャッシュに使用するメモリ量が減り、ディスクアクセスの必要性が高まる可能性があります。
 ほとんどの場合、この範囲 [0.0, 0.3) 内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Vamanaグラフ構築の2回目の精緻化処理をスキップすることで、インデックスの構築を高速化します。その代償として、リコール率がわずかに低下します（構築速度は約30%向上しますが、リコール率は約1%低下します）。</p></td>
     <td><p><strong>タイプ</strong>：ブール値<br><strong>範囲</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]<br><strong>デフォルト値</strong>：<code translate="no">false</code></p></td>
     <td><p>頻繁な完全再構築や構築時間の制約が厳しい場合など、リコールの最後の1パーセントポイントよりもインデックスの構築時間を優先する場合は、<code translate="no">true</code> に設定します。最高のリコール率を得るには、デフォルトの<code translate="no">false</code> を維持してください。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>非圧縮データのサイズに対する PQ コード（データポイントの圧縮表現）のサイズを制御します。</p></td>
     <td><p><strong>型</strong>: Float
<strong>範囲</strong>: (0.0, 0.25]</p>
<p><strong>デフォルト値</strong>：<code translate="no">0.125</code></p></td>
     <td><p>比率を高く設定すると、PQコードに割り当てるメモリの割合が増え、元のベクトルに関するより多くの情報が効果的に保存されるため、検索結果の精度が向上します。ただし、これにはより多くのメモリが必要となり、大規模なデータセットを処理する能力が制限されます。
 比率を低く設定するとメモリ使用量は減少しますが、PQコードが小さくなることで保持される情報量が減るため、精度が低下する可能性があります。このアプローチは、メモリの制約が懸念されるシナリオに適しており、より大規模なデータセットのインデックス作成を可能にする可能性があります。</p>
<p>ほとんどの場合、この範囲内の値を設定することを推奨します：(0.0625, 0.25]</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>SSD上に保存されるベクトルの圧縮に使用するPQ次元の数です。「<code translate="no">0</code> 」を選択すると、非圧縮のベクトルがSSDに保存されるため、最終的な再スコアリングで完全な精度に近づけることができます。 正の値を設定すると、PQ圧縮されたベクトルがSSDに保存され、リコールの精度を多少犠牲にする代わりにディスク容量を節約できます。圧縮を有効にする場合は、この値をメモリ内のPQコードが使用するバイト数よりも大きく設定してください。</p></td>
     <td><p><strong>型</strong>：整数<br><strong>デフォルト値</strong>：<code translate="no">0</code> （SSD上に非圧縮ベクトルを保存）</p></td>
     <td><p>リコール率を最大化するには、デフォルト値の<code translate="no">0</code> を維持してください。SSD の容量が制約となる場合にのみ、正の値を設定してください。値が大きいほど精度は高くなりますが、ディスク容量をより多く消費します。</p></td>
   </tr>
   <tr>
     <td><p>ナビゲーション (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>グラフナビゲーションのスコア計算に使用するインメモリコードのコーデックです。<code translate="no">PQ</code> を設定すると PQ ナビゲーションコードが生成され、<code translate="no">RABITQ</code> を設定すると RaBitQ ナビゲーションコードが生成されます（Milvus v3.0.6 以降で利用可能、FP32 ベクトルフィールドのみ）。この設定は、SSD に保存された圧縮ベクトルとは独立しています。 インデックス構築に適用されます。インデックス構築パラメータで設定してください。</p></td>
     <td><p><strong>タイプ</strong>：文字列<br><strong>範囲</strong>：[<code translate="no">PQ</code>,<code translate="no">RABITQ</code>]<br><strong>デフォルト値</strong>：<code translate="no">PQ</code> （省略された場合に適用されます）</p></td>
     <td><p>RaBitQ ベースのナビゲーションスコアリングを特に希望する場合を除き、デフォルトの `<code translate="no">PQ</code> ` を維持してください。`<code translate="no">RABITQ</code>` の場合、メモリ内のコードサイズは `<code translate="no">rbq_bits</code>` に比例して増加するため、デフォルトの `<code translate="no">1</code> ` を維持することで、ナビゲーションのフットプリントを最小限に抑えることができます。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>RaBitQナビゲーションコードのエンコードに使用される、次元あたりのビット数。<code translate="no">quant_type</code> が<code translate="no">RABITQ</code> に設定されている場合にのみ適用されます。値を大きくすると、メモリ使用量が増加する代わりに、ナビゲーションの推定精度が向上します。インデックス構築時に適用され、インデックス構築パラメータで設定します。</p></td>
     <td><p><strong>型</strong>: 整数<br><strong>範囲</strong>：[1, 9]<br><strong>デフォルト値</strong>：<code translate="no">1</code> （省略された場合に適用される）</p></td>
     <td><p>リコール率が不十分で、かつ検索のレイテンシが許容範囲内である場合は、この値（例：<code translate="no">4</code> ）を高く設定してください。クエリ側の精度は、検索時に<code translate="no">rbq_bits_query</code> を通じて個別に設定されます。</p></td>
   </tr>
</table>
<h3 id="Index-specific-search-params" class="common-anchor-header">インデックス固有の検索パラメータ<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>これらのパラメータは、DISKANNによる検索の実行方法に影響を与えます。これらを調整すると、検索速度、レイテンシ、およびリソース使用量に影響を与える可能性があります。</p>
<div class="alert note">
<p>以下のリストにある `<code translate="no">BeamWidthRatio</code> ` は、Milvus 設定ファイル（<code translate="no">milvus.yaml</code> ）を介してのみ設定可能です。</p>
<p>以下のリストにある<code translate="no">search_list</code> は、SDKの検索パラメータでのみ設定可能です。</p>
<p>以下のリストにある<code translate="no">rbq_bits_query</code> は、SDKの検索パラメータでのみ設定可能であり、<code translate="no">quant_type="RABITQ"</code> で構築されたインデックスにのみ適用されます。</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの提案</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>利用可能な CPU コア数に対する並列ディスク I/O 要求の最大数を決定することで、検索中の並列化の度合いを制御します。</p></td>
     <td><p><strong>型</strong>: 浮動小数点数
<strong>範囲</strong>: [1, max(128 / CPU 数, 16)]</p>
<p><strong>デフォルト値</strong>：<code translate="no">4.0</code></p></td>
     <td><p>値を高く設定すると並列度が高まり、高性能なCPUやSSDを搭載したシステムでは検索速度が向上します。ただし、設定値が高すぎると、リソースの競合が過度に発生する可能性があります。
 ほとんどの場合、[1.0, 4.0]の範囲内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>検索処理中、このパラメータは、アルゴリズムがグラフを走査する際に維持する候補プールのサイズを決定します。値を大きくすると、真の最近傍を見つける確率が高まります（リコール率の向上）が、検索のレイテンシも増加します。</p></td>
     <td><p><strong>型</strong>：整数
<strong>範囲</strong>：[1,<em>int_max</em>]</p>
<p><strong>デフォルト値</strong>：<code translate="no">max(limit, 16)</code> 。明示的に指定する値は、<code translate="no">limit</code> 以上でなければなりません。</p></td>
     <td><p>パフォーマンスと精度のバランスを適切に保つためには、この値を、取得したい結果の数（top_k）と同等か、それよりわずかに大きい値に設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>フィルタリング後のデータセットの割合に基づいて、フィルタリング検索がいつ PQ + Refine 戦略に切り替わるかを決定する閾値。一致する割合がこの閾値に達すると、候補は PQ コードでスコア付けされ、SSD から読み込まれたベクトルに対して精緻化されます。負の値を指定すると、<code translate="no">limit</code> に基づいて閾値が動的に選択されます。</p></td>
     <td><p><strong>型</strong>：浮動小数点数<br><strong>範囲</strong>：[-1.0, 1.0]<br><strong>デフォルト値</strong>：<code translate="no">-1.0</code> （動的しきい値）</p></td>
     <td><p>フィルタリング後の検索の遅延が許容できない場合を除き、デフォルトの<code translate="no">-1.0</code> を維持してください。フィルタの選択性プロファイルが分かっている場合にのみ調整してください。値を小さくすると、より早い段階で PQ + Refine に移行し、速度が優先されます。<code translate="no">1.0</code> に近い値に設定すると、フィルタによってデータセットの大部分が適格な状態を維持している限り、グラフ探索が継続され、精度が優先されます。</p></td>
   </tr>
   <tr>
     <td><p>ナビゲーション (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>RaBitQのナビゲーション距離推定において、クエリベクトルを量子化するのに使用されるビット数です。<code translate="no">quant_type="RABITQ"</code> で構築されたインデックスにのみ適用されます。<code translate="no">0</code> に設定すると、量子化されていない（FP32）クエリが使用されます。これはナビゲーションのスコアリングにのみ影響し、最終結果の距離は依然としてSSDから読み込まれたベクトルから再計算されます。</p></td>
     <td><p><strong>型</strong>: 整数
<strong>範囲</strong>: [0, 8]</p>
<p><strong>デフォルト値</strong>：<code translate="no">4</code></p></td>
     <td><p>デフォルトの<code translate="no">4</code> は、ナビゲーション速度と推定精度のバランスが取れています。リコールに余裕がある場合は、この値を小さくしてグラフの探索を高速化してください。リコールが不足しており、レイテンシに余裕がある場合は、<code translate="no">0</code> に設定してください。</p></td>
   </tr>
</table>
