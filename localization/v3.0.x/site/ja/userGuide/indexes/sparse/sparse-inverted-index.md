---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  SPARSE_INVERTED_INDEX インデックスは、Milvus
  が疎ベクトルを効率的に格納・検索するために使用するインデックスタイプです。このインデックスタイプは、逆インデックスの原理を活用して、疎データ向けの非常に効率的な検索構造を構築します。
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p><code translate="no">SPARSE_INVERTED_INDEX</code> インデックスは、Milvusが疎ベクトルを効率的に保存および検索するために使用するインデックスタイプです。このインデックスは、疎ベクトルの非ゼロ次元から逆構造を構築します。このインデックスは、BM25全文検索や、内積に基づく疎埋め込み検索に使用できます。</p>
<p>スパースベクトルフィールド、メトリックタイプ、および全文検索の詳細については、「<a href="/docs/ja/sparse_vector.md">スパースベクトル</a>」、「<a href="/docs/ja/metric.md">メトリックタイプ</a>」、「<a href="/docs/ja/full-text-search.md">全文検索</a>」を参照してください。</p>
<h2 id="Build-index" class="common-anchor-header">インデックスの構築<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvusでスパースベクトルフィールド上に<code translate="no">SPARSE_INVERTED_INDEX</code> インデックスを構築するには、<code translate="no">add_index()</code> メソッドを使用し、<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 、およびindexパラメータを指定します。</p>
<p>BM25全文検索の場合は、BM25関数によって生成された疎ベクトルフィールドに対してインデックスを構築します。<code translate="no">metric_type</code> を<code translate="no">BM25</code> に設定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>スパース埋め込み検索の場合は、外部で生成されたスパースベクトルを格納するスパースベクトルフィールドに対してインデックスを構築します。<code translate="no">metric_type</code> を<code translate="no">IP</code> に設定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>上記の設定において：</p>
<ul>
<li><p><code translate="no">index_type</code>: 構築するインデックスのタイプ。この値を `<code translate="no">SPARSE_INVERTED_INDEX</code>` に設定します。</p></li>
<li><p><code translate="no">metric_type</code>: スパースベクトル間の類似度を計算するために使用されるメトリック。有効な値：</p>
<ul>
<li><p><code translate="no">BM25</code>: 全文検索にBM25関連性スコアリングを使用します。</p></li>
<li><p><code translate="no">IP</code> (内積): 内積を用いて疎ベクトルの類似度を測定します。</p></li>
</ul>
<p>詳細については、「<a href="/docs/ja/metric.md">メトリックの種類</a>」および「<a href="/docs/ja/full-text-search.md">全文検索</a>」を参照してください。</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: インデックスの構築およびクエリ処理に使用されるアルゴリズム。有効な値:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Document-at-a-Time MaxScore クエリ処理。これは `<code translate="no">BM25</code>` のデフォルト設定です。背景については、「<a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">クエリ評価：戦略と最適化</a>」を参照してください。</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Document-at-a-Time WAND クエリ処理。このアルゴリズムは、topK 値が小さい場合やクエリが短い場合に適しています。背景については、「<a href="https://dl.acm.org/doi/10.1145/956863.956944">2 段階検索プロセスを用いた効率的なクエリ評価</a>」を参照してください。</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: 基本的な「Term-at-a-Time」クエリ処理。このオプションは、ベースラインとして、または平均ドキュメント長などのコレクション全体の統計情報に合わせてスコアリングを動的に調整する必要がある場合に使用します。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: ブロックレベルの最大スコアメタデータを用いた MaxScore クエリ処理。背景については、「<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Block-Max インデックスを用いた高速な Top-k ドキュメント検索</a>」を参照してください。</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: ブロックレベルの最大スコア・メタデータを用いた WAND クエリ処理。背景については、「<a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Block-Max インデックスを用いた高速な Top-k ドキュメント検索</a>」を参照してください。</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: 固定のドキュメントIDウィンドウに基づくスパース逆引きインデックスで、検索にSIMDアクセラレーションを採用しています。これは<code translate="no">IP</code> のデフォルト設定です。詳細については、<a href="https://arxiv.org/abs/2509.08395">SINDIの論文</a>を参照してください。</p></li>
</ul>
<p><code translate="no">inverted_index_algo</code> を指定しない場合、Milvusは<code translate="no">metric_type</code> に基づいてデフォルトのアルゴリズムを選択します：<code translate="no">BM25</code> の場合は<code translate="no">DAAT_MAXSCORE</code> 、<code translate="no">IP</code> の場合は<code translate="no">SINDI</code> です。</p>
<p><code translate="no">SPARSE_INVERTED_INDEX</code> インデックスで使用可能な構築パラメータの詳細については、「<a href="/docs/ja/sparse-inverted-index.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p></li>
</ul>
<p>インデックスパラメータの設定が完了したら、<code translate="no">create_index()</code> メソッドを直接使用するか、<code translate="no">create_collection</code> メソッドにインデックスパラメータを渡すことで、インデックスを作成できます。詳細については、「<a href="/docs/ja/create-collection.md">コレクションの作成</a>」を参照してください。</p>
<h2 id="Search-on-index" class="common-anchor-header">インデックスでの検索<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>インデックスの構築とエンティティの挿入が完了すると、そのインデックスに対して類似度検索を実行できます。</p>
<p>BM25 フルテキスト検索の場合は、クエリとして生のテキストを使用します。Milvus は、BM25 関数を通じてクエリテキストをスパースベクトルに変換します。</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>スパース埋め込み検索の場合は、クエリベクトルとしてスパースベクトル辞書を使用します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>デフォルトでは、Milvus はそのインデックスに設定された検索アルゴリズムを使用します。</p>
<p><code translate="no">SPARSE_INVERTED_INDEX</code> インデックスで使用可能な検索パラメータの詳細については、「<a href="/docs/ja/sparse-inverted-index.md#Index-specific-search-params">インデックス固有の検索パラメータ</a>」を参照してください。</p>
<h2 id="Index-params" class="common-anchor-header">インデックスパラメータ<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>このセクションでは、インデックスの構築およびインデックスでの検索に使用されるパラメータの概要を説明します。</p>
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
    </button></h3><p>次の表は、<code translate="no">params</code> で<a href="/docs/ja/sparse-inverted-index.md#Build-index">インデックスを構築する</a>際に設定できるパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>インデックスの構築およびクエリ実行に使用されるアルゴリズム。インデックスがクエリをどのように処理するかを決定します。</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>,<code translate="no">"DAAT_WAND"</code>,<code translate="no">"TAAT_NAIVE"</code>,<code translate="no">"BLOCK_MAX_MAXSCORE"</code>,<code translate="no">"BLOCK_MAX_WAND"</code>,<code translate="no">"SINDI"</code></p><p>デフォルト値：<code translate="no">BM25</code> の場合は<code translate="no">"DAAT_MAXSCORE"</code> 、<code translate="no">IP</code> の場合は<code translate="no">"SINDI"</code> 。</p></td>
     <td><p>k値が高いBM25フルテキスト検索ワークロードや、検索語句の多いクエリには、<code translate="no">"DAAT_MAXSCORE"</code> を使用してください。</p><p>k 値が小さい BM25 ワークロードや、クエリが短い場合は、<code translate="no">"DAAT_WAND"</code> を使用してください。</p><p><code translate="no">"TAAT_NAIVE"</code> は、ベースラインとして、または平均ドキュメント長などのコレクション全体の統計情報に合わせてスコアを動的に調整する必要がある場合に使用します。</p><p>クエリの絞り込みにブロックレベルの最大スコアメタデータを使用する場合は、<code translate="no">"BLOCK_MAX_MAXSCORE"</code> または<code translate="no">"BLOCK_MAX_WAND"</code> を使用してください。</p><p>`<code translate="no">"SINDI"</code> ` は、`<code translate="no">IP</code>` を使用したスパース埋め込み検索に使用します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>インデックス内のポスティングリスト値の保存精度を制御します。精度の低い型を使用すると、メモリ使用量が削減され、検索速度が向上しますが、リコール率が低下する可能性があります。選択された型はインデックスに永続化され、読み込み時に自動的に復元されます。</p></td>
     <td><p><code translate="no">IP</code> の場合：<code translate="no">fp16</code> （デフォルト）、<code translate="no">fp32</code> 、<code translate="no">e5m7</code></p><p><code translate="no">BM25</code> の場合：<code translate="no">u16</code> （デフォルト）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code> 、<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> 、<code translate="no">auto</code></p><p><code translate="no">u4_lut</code> は<code translate="no">u4_lut_u12</code> の別名です。詳細については、[量子化に関する注意事項](#Quantization-quant_type)を参照してください。</p></td>
     <td><p>メモリと精度のバランスを調整する必要がない限り、デフォルト設定を使用してください。</p><p><code translate="no">IP</code> の場合、完全精度のスコアリングを復元するには<code translate="no">fp32</code> を、フットプリントを最小限に抑えるには<code translate="no">e5m7</code> を使用してください（<code translate="no">sindi_window_size</code> 4096 を持つ SINDI、インデックスエンジンバージョン 11 以降、およびブロックコーデックなしが必要です）。</p><p><code translate="no">BM25</code> の場合、<code translate="no">u8</code> ではシールドされた SINDI インデックス（インデックスエンジンバージョン 11 以降）が必要です。<code translate="no">auto</code> は、<code translate="no">bm25_u8_max_overflow_ratio</code> に基づくシールドされた SINDI インデックスの場合は<code translate="no">u8</code> または<code translate="no">u16</code> を、その他のインデックスの場合は<code translate="no">u16</code> を選択します。</p><p>U4 LUT タイプには、リファイメントおよびブロックコーデックを使用せずに構築された、シールドされた SINDI BM25 インデックスが必要です（<code translate="no">u4_lut_u12</code> では<code translate="no">sindi_window_size</code> を 4096 に制限していますが、<code translate="no">u4_lut_u16</code> では最大 65535 まで許可されています）。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>SINDI以外のアルゴリズムで投稿リストを圧縮するために使用されるコーデック。SINDIインデックスは代わりに独自のウィンドウベースのエンコーディングを使用しており、<code translate="no">quant_type</code> の値<code translate="no">e5m7</code> およびU4 LUTでは、このパラメータを未設定にすることが明示的に要求されます。</p></td>
     <td><p><code translate="no">block_streamvbyte</code>,<code translate="no">block_maskedvbyte</code>,<code translate="no">block_adaptive</code></p><p>デフォルト値：インデックスエンジンバージョン11以降では<code translate="no">block_adaptive</code> 、それ以前のエンジンでは<code translate="no">block_streamvbyte</code> 。</p></td>
     <td><p>特定のコーデックが必要な場合を除き、設定しないままにしてください。<code translate="no">block_adaptive</code> は通常、圧縮率と速度のバランスが最も優れています。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>ブロック最大アルゴリズム `<code translate="no">BLOCK_MAX_MAXSCORE</code> ` および `<code translate="no">BLOCK_MAX_WAND</code>` で使用されるブロックのサイズ。<code translate="no">inverted_index_algo</code> がこれら 2 つの値のいずれかである場合にのみ適用されます。</p></td>
     <td><p>範囲：[1, 2147483647]</p><p>デフォルト値：128</p></td>
     <td><p>ブロックサイズを小さくすると、インデックスのサイズが大きくなるという代償を払う代わりに、よりきめ細かなクエリの絞り込みが可能になります。ワークロードのベンチマーク結果から別段の指示がない限り、デフォルト値のままにしておいてください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>SINDI アルゴリズムで使用されるドキュメント ID ウィンドウのサイズ。<code translate="no">inverted_index_algo</code> が<code translate="no">SINDI</code> の場合にのみ適用されます。</p></td>
     <td><p>範囲: [1024, 65535]</p><p>デフォルト値: 4096</p></td>
     <td><p>ウィンドウを小さくすると、クエリの絞り込み精度と検索速度は向上しますが、インデックスのサイズは大きくなります。逆に、ウィンドウを大きくするとその逆の現象が起こります。ベンチマークの結果で別段の指示がない限り、デフォルト値のままにしておいてください。<code translate="no">e5m7</code> を使用する場合は、この値を 4096 に設定する必要があります。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>完全なクエリ絞り込みをサポートする SINDI IP インデックスを構築します。これにより、検索時に `<code translate="no">refine_k</code> ` および `<code translate="no">refine_query_mass_percentage</code>` を通じて、粗い候補の正確な再ランク付けが可能になります。これは、<code translate="no">fp16</code> または<code translate="no">e5m7</code> 量子化が適用された<code translate="no">IP</code> フィールド上の SINDI インデックスにのみ適用されます。インデックスエンジンバージョン 11 以降が必要です。Milvus 3.0.5 以降で利用可能です。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>デフォルト値：<code translate="no">false</code></p></td>
     <td><p>IPスパース検索でより高いリコール率が必要であり、かつ追加の構築時間とメモリを許容できる場合は、<code translate="no">true</code> に設定してください。精緻化されたインデックスでの検索では、<code translate="no">drop_ratio_search</code> を設定することはできません。精緻化を制御するには、<code translate="no">refine_k</code> および<code translate="no">refine_query_mass_percentage</code> を調整してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>シールドされたSINDIインデックス内のドキュメントを並べ替え、データの局所性とクエリのプルーニングを改善します。検索結果には元の行IDが保持されます。シールドされたSINDIインデックスにのみ適用されます（データの成長中は無視されます）。インデックスエンジンバージョン11以降が必要です。Milvus 3.0.7以降で利用可能です。</p></td>
     <td><p><code translate="no">none</code> (デフォルト)、<code translate="no">bp_kmeans</code> （BPおよびk-meansによる再帰的二分探索）</p></td>
     <td><p>SINDIの検索速度が重要な、大規模で主に静的なコレクションには<code translate="no">bp_kmeans</code> を使用してください。構築時間が長くなります。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>実験的機能。</b>シールドされたSINDIインデックスに対して、ウィンドウ局所的なスコア範囲を有効にします。この範囲は、読み込み時に使用中のスコアラーを用いて再算出されます。<code translate="no">IP</code> (<code translate="no">fp16</code>) または<code translate="no">BM25</code> (<code translate="no">u8</code>,<code translate="no">u16</code>,<code translate="no">auto</code>) 量子化が適用されたシールド SINDI インデックスに適用されます。インデックスエンジンバージョン 10 以降が必要です。Milvus 3.0.8 以降で利用可能です。</p></td>
     <td><p><code translate="no">true</code>,<code translate="no">false</code></p><p>デフォルト値：<code translate="no">false</code></p></td>
     <td><p><code translate="no">false</code> のままにします。このオプションは実験的な機能です。ベンチマークやサポートガイダンスにより、ワークロードにメリットがあると示された場合にのみ有効にしてください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>BM25の<code translate="no">quant_type</code> が<code translate="no">auto</code> に設定されている場合、インデックスが<code translate="no">u8</code> の代わりに<code translate="no">u16</code> を選択するオーバーフロー投稿の最大比率です。<code translate="no">quant_type</code> が<code translate="no">auto</code> に設定されているBM25インデックスにのみ適用されます。Milvus 3.0.3以降で利用可能です。</p></td>
     <td><p>範囲：[0, 1]</p><p>デフォルト値: 0.0001 (0.01%)</p></td>
     <td><p>この値を大きくすると、<code translate="no">u16</code> がより頻繁に優先されます（スコアリングは安全になりますが、メモリ使用量が増加します）。小さくすると、<code translate="no">u8</code> が優先されます。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>BM25 スコアリングにおける用語頻度の飽和度を制御します。このパラメータは、<code translate="no">metric_type</code> が<code translate="no">BM25</code> の場合にのみ適用されます。</p></td>
     <td><p>推奨範囲：[1.2, 2.0]</p><p>デフォルト値：1.2</p></td>
     <td><p>この値を大きくすると、文書ランキングにおいて用語頻度に重みが増します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>BM25 スコアリングにおける文書長の正規化の強度を制御します。このパラメータは、<code translate="no">metric_type</code> が<code translate="no">BM25</code> の場合にのみ適用されます。</p></td>
     <td><p>範囲：[0, 1]</p><p>デフォルト値：0.75</p></td>
     <td><p>より強い長さの正規化を適用するには、より大きな値を使用します。ランキングに対する文書長の影響を軽減するには、より小さな値を使用します。</p></td>
   </tr>
</table>
<p><strong>非推奨のパラメータ</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: 非推奨。Milvus は下位互換性のためにこのパラメータを受け付けますが、スパースインデックスの構築方法にはもはや影響を与えません。クエリ実行時のノイズを低減するには、<code translate="no">drop_ratio_search</code> を使用してください。</p></li>
<li><p><code translate="no">refine_factor</code>: 互換性のために残されているレガシーな整数乗数。現在のスパース検索ではこのパラメータは使用されず、SINDIの精細化は<code translate="no">refine_k</code> によって制御されます。</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">量子化 (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus は、スパースインデックスのポスティングリストの値を、設定可能な精度で格納します。精度の低い型を使用すると、メモリ使用量が削減され、検索速度が向上しますが、リコール率が低下する可能性があります。</p>
<ul>
<li><p><strong>IPフィールド</strong>：<code translate="no">fp16</code> （デフォルト）、<code translate="no">fp32</code> 、および<code translate="no">e5m7</code> 。完全精度の内積スコアリングが必要な場合は<code translate="no">fp32</code> を、メモリ使用量を最優先する場合は<code translate="no">e5m7</code> を使用してください。<code translate="no">e5m7</code> を使用するには、<code translate="no">sindi_window_size</code> 4096、インデックスエンジンバージョン11以降、およびブロックコーデック未使用のSINDIアルゴリズムが必要です。</p></li>
<li><p><strong>BM25 フィールド</strong>：<code translate="no">u16</code> （デフォルト）、<code translate="no">u8</code> 、<code translate="no">u32</code> 、<code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code> 、<code translate="no">u4_lut_u16</code> 、および<code translate="no">auto</code> 。<code translate="no">u8</code> および U4 LUT タイプには、インデックスエンジンバージョン 11 以降のシールド SINDI インデックスが必要です。<code translate="no">auto</code> は、シールド SINDI インデックスの場合は<code translate="no">u8</code> または<code translate="no">u16</code> に（<code translate="no">bm25_u8_max_overflow_ratio</code> に基づいて）、その他のインデックスの場合は<code translate="no">u16</code> に解決されます。</p></li>
</ul>
<p>具体的な量子化タイプはインデックスに永続化され、インデックスの読み込み時に自動的に復元されるため、読み込み時に再度指定する必要はありません。</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">ポスティングリストの圧縮 (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>SINDI 以外のアルゴリズムの場合、ポスティングリストはブロックコーデック（<code translate="no">block_streamvbyte</code> 、<code translate="no">block_maskedvbyte</code> 、または<code translate="no">block_adaptive</code> ）を使用して圧縮されます。インデックスエンジンバージョン 11 以降では、デフォルトは<code translate="no">block_adaptive</code> です。それより古いエンジンでは、デフォルトは<code translate="no">block_streamvbyte</code> です。SINDI インデックスは独自のウィンドウベースのエンコーディングを使用しており、<code translate="no">e5m7</code> および U4 LUT 量子化タイプでは、このパラメータを明示的に未設定にしておく必要があります。 ほとんどの場合、このパラメータを設定する必要はありません。</p>
<h3 id="SINDI-tuning" class="common-anchor-header">SINDIのチューニング<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> （<code translate="no">IP</code> のデフォルトアルゴリズム）は、ドキュメントIDを固定サイズのウィンドウにグループ化し、これによりSIMDによるスコアリングの高速化とウィンドウレベルのプルーニングが可能になります。調整する可能性が最も高いパラメータは次のとおりです。</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: プルーニングの粒度（ウィンドウが小さい）とインデックスサイズ（ウィンドウが大きい）のトレードオフを制御します。デフォルトの 4096 は、ほとんどのワークロードに適しています。</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: 局所性とプルーニングを向上させるため、シールドされたSINDIインデックス内のドキュメントの順序を再配置します。主に静的な大規模コレクションでは、<code translate="no">bp_kmeans</code> を使用してください。</p></li>
<li><p><code translate="no">refine</code>: SINDI IPインデックスでフルクエリの絞り込みを有効にします。<code translate="no">refine</code> を<code translate="no">true</code> に設定してビルドし、検索時に<code translate="no">refine_k</code> および<code translate="no">refine_query_mass_percentage</code> を調整してリコール率を向上させてください。</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> また、<code translate="no">sindi_bm25_filter_threshold</code> ：SINDI ポスト処理の事前フィルタリングにおけるウィンドウローカルパスの割合に対する検索時の上限を設定します。ベンチマークの結果で特に問題がない限り、デフォルト設定のままにしておいてください。</p></li>
</ul>
<p><code translate="no">sindi_h2</code> は、シールドされたSINDIインデックス向けの実験的なビルド時オプションであり、デフォルトでは無効になっています。</p>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/sparse-inverted-index.md#Search-on-index">インデックスでの検索時に</a> <code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>検索時に無視する最小値の割合。ノイズの低減に役立ちます。</p></td>
     <td><p>範囲: [0.0, 1.0) （例: 0.2 を指定すると、値の最小 20% が無視されます）</p></td>
     <td><p>クエリベクトルの疎度とノイズレベルに基づいて、このパラメータを調整してください。</p><p>このパラメータは、検索中に除外される絶対値の小さい値の割合を制御します。この値を大きくする（例：<code translate="no">0.2</code> ）と、ノイズを低減し、より重要な成分に検索を絞り込むことができるため、精度と効率が向上する可能性があります。ただし、より多くの値を除外すると、関連性のある可能性のあるシグナルが除外され、リコール率が低下する恐れもあります。ワークロードに合わせて、リコール率と精度のバランスが取れた値を選択してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>検索時に使用されるクエリ処理アルゴリズムを上書きします。デフォルトでは、検索はインデックスの構築に使用されたアルゴリズムを継承します。</p></td>
     <td><p><code translate="no">INHERIT</code> (デフォルト)、<code translate="no">DAAT_MAXSCORE</code> 、<code translate="no">DAAT_WAND</code> 、<code translate="no">TAAT_NAIVE</code> 、<code translate="no">BLOCK_MAX_MAXSCORE</code> 、<code translate="no">BLOCK_MAX_WAND</code> 、<code translate="no">SINDI</code></p></td>
     <td><p>ほとんどの場合は設定しないでください。SINDIインデックスは<code translate="no">SINDI</code> または<code translate="no">INHERIT</code> のみをサポートします。その他のインデックスでは、検索時に<code translate="no">SINDI</code> を使用することはできません。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>インデックスにキャッシュされた各次元の最大スコアをスケーリングし、クエリ処理アルゴリズムが候補をどの程度積極的に絞り込むかを制御します。</p></td>
     <td><p>範囲：[0.5, 1.3]</p><p>デフォルト値: 1.05</p></td>
     <td><p>1.0 より大きい値は、候補の絞り込みが緩やかになります（リコールは高くなりますが、速度は低下します）。1.0 より小さい値は、候補の絞り込みが厳しくなります。ベンチマークの結果で特に指示がない限り、デフォルト値のままにしておいてください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>バルクウィンドウの MaxScore スコアリングパスが使用される、ゼロ以外のクエリエントリの最小有効数 (NNZ)。Milvus 3.0.3 以降で利用可能です。</p></td>
     <td><p>範囲：[0, 2147483647]</p><p>デフォルト値：20</p></td>
     <td><p>デフォルトのままにしてください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>SINDI IP ポスト処理のプリフィルタリングにおける、ウィンドウローカルパスの最大割合。これを<code translate="no">0</code> に設定すると、プリフィルタが無効になります。インデックスが<code translate="no">IP</code> でSINDIを使用している場合にのみ適用されます。Milvus 3.0.5以降で利用可能です。</p></td>
     <td><p>範囲: [0, 1]</p><p>デフォルト値: 1/512 (≈ 0.002)</p></td>
     <td><p>デフォルト値のままにしておいてください。値を小さくするとプリフィルタがより厳しくなり、リコール率を犠牲にして処理速度が向上します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>SINDI BM25 ポスト処理プリフィルタリングにおける、ウィンドウごとの最大通過率。これを `<code translate="no">0</code> ` に設定すると、プリフィルタが無効になります。インデックスが `<code translate="no">BM25</code>` とともに SINDI を使用している場合にのみ適用されます。Milvus 3.0.5 以降で利用可能です。</p></td>
     <td><p>範囲: [0, 1]</p><p>デフォルト値: 1/64 (≈ 0.0156)</p></td>
     <td><p>デフォルトのままにしておいてください。値を小さくするとプリフィルタがより厳格になり、リコール率を犠牲にして処理速度が向上します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>SINDIの精緻化で使用される粗い候補プールの乗数：プールサイズは<code translate="no">ceil(k × refine_k)</code> となります。<code translate="no">refine</code> が<code translate="no">true</code> に設定されて構築されたインデックスでのみ有効です。このようなインデックスでの検索では、<code translate="no">drop_ratio_search</code> を設定することはできません。トップk検索のみをサポートします（範囲検索およびイテレータにはデフォルト値が必要です）。Milvus 3.0.5以降で利用可能です。</p></td>
     <td><p>範囲: [1.0, +∞)</p><p>デフォルト値: 1.0</p></td>
     <td><p>検索のレイテンシを犠牲にして、精緻化されたインデックスでのリコール率を向上させるには、この値を（例えば 2.0–5.0 のように）大きくします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>SINDI 精緻化の粗いフェーズで保持されるクエリ重みの割合。インデックス化されたディメンションに適用されます。<code translate="no">refine</code> が<code translate="no">true</code> に設定されて構築されたインデックスでのみ有効です。top-k 検索のみをサポートします（範囲検索およびイテレータにはデフォルト値が必要です）。Milvus 3.0.5 以降で利用可能です。</p></td>
     <td><p>範囲: (0, 1]</p><p>デフォルト値：1.0</p></td>
     <td><p>非常に長いクエリにおいて粗いフェーズの計算コストを抑えるには、1.0より小さい値に設定してください。リコール損失が許容範囲内である場合は、1.0のままにしておいてください。</p></td>
   </tr>
</table>
