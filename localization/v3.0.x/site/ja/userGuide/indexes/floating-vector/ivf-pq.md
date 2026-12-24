---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  IVF_PQインデックスは、高次元空間における近似最近傍検索のための量子化ベースのインデックス作成アルゴリズムである。一部のグラフベースの手法ほど高速ではないものの、IVF_PQは多くの場合、必要なメモリ量が大幅に少なく済むため、大規模なデータセットに対して実用的な選択肢となる。
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_PQインデックスは</strong>、高次元空間における近似最近傍検索のための<strong>量子化ベースの</strong>インデックス作成アルゴリズムです。一部のグラフベースの手法ほど高速ではありませんが、<strong>IVF_PQは</strong>多くの場合、必要なメモリ量が大幅に少なく済むため、大規模なデータセットに対して実用的な選択肢となります。</p>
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
    </button></h2><p><strong>IVF_PQは</strong>「<strong>Inverted File with Product Quantization</strong>」の略称であり、効率的なベクトル検索と取得のためにインデックス作成と圧縮を組み合わせたハイブリッドなアプローチです。このアルゴリズムは、<strong>インバーテッドファイル（IVF）</strong>と<strong>積量子化（PQ）</strong>という2つの主要な構成要素を活用しています。</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>IVFは、本に索引を作成するようなものです。すべてのページ（この場合はすべてのベクトル）をスキャンする代わりに、索引で特定のキーワード（クラスター）を検索することで、関連するページ（ベクトル）を素早く見つけ出します。 このシナリオでは、ベクトルはクラスターにグループ化されており、アルゴリズムはクエリベクトルに近い数個のクラスター内を検索します。</p>
<p>その仕組みは以下の通りです：</p>
<ol>
<li><p><strong>クラスタリング：</strong>ベクトルデータセットは、k-means などのクラスタリングアルゴリズムを用いて、指定された数のクラスタに分割されます。各クラスタには、中心点（そのクラスタを代表するベクトル）があります。</p></li>
<li><p><strong>割り当て：</strong>各ベクトルは、そのベクトルに最も近いセントロイドを持つクラスターに割り当てられます。</p></li>
<li><p><strong>逆インデックス：</strong>各クラスターのセントロイドを、そのクラスターに割り当てられたベクトルのリストにマッピングするインデックスが作成されます。</p></li>
<li><p><strong>検索：</strong>最近傍を検索する際、検索アルゴリズムはクエリベクトルを各クラスターのセントロイドと比較し、最も有望なクラスターを1つまたは複数選択します。その後、検索範囲は選択されたクラスター内のベクトルに絞り込まれます。</p></li>
</ol>
<p>技術的な詳細については、<a href="/docs/ja/ivf-flat.md">IVF_FLAT</a>を参照してください。</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>プロダクト量子化（PQ）</strong>は、高次元ベクトル向けの圧縮手法であり、ストレージ要件を大幅に削減しながら、高速な類似度検索操作を可能にします。</p>
<p>PQ プロセスには、以下の主要な段階が含まれます。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>次元分解</strong>：アルゴリズムは、まず各高次元ベクトルを<code translate="no">m</code> 個の等しいサイズのサブベクトルに分解することから始まります。この分解により、元のD次元空間は<code translate="no">m</code> 個の互いに交わらない部分空間に変換され、各部分空間は<em>D/m次元</em>を含みます。パラメータ<code translate="no">m</code> は、分解の粒度を制御し、圧縮率に直接影響を与えます。</p></li>
<li><p><strong>部分空間コードブックの生成</strong>：各部分空間内で、アルゴリズムは<a href="https://en.wikipedia.org/wiki/K-means_clustering">k-meansクラスタリングを</a>適用し、一連の代表ベクトル（中心点）を学習します。これらの中心点は、その部分空間のコードブックを構成します。 各コードブック内の中心点の数は、パラメータ<code translate="no">nbits</code> によって決定され、各コードブック<sup>には2nbits個の</sup>中心点が含まれます。例えば、<code translate="no">nbits = 8</code> の場合、各コードブックには256個の中心点が含まれます。各中心点には、<code translate="no">nbits</code> ビットの固有のインデックスが割り当てられます。</p></li>
<li><p><strong>ベクトル量子化</strong>：元のベクトル内の各部分ベクトルについて、PQは特定のメトリック型を用いて、対応する部分空間内で最も近い中心点を特定する。この処理により、各部分ベクトルはコードブック内の最も近い代表ベクトルに効果的にマッピングされる。部分ベクトルの座標全体を保存する代わりに、一致した中心点のインデックスのみが保持される。</p></li>
<li><p><strong>圧縮表現</strong>：最終的な圧縮表現は、各部分空間から1つずつ、合計<code translate="no">m</code> 個のインデックスで構成され、これらを総称<strong>してPQコード</strong>と呼びます。この符号化により、ストレージ要件<em>がD × 32ビット</em>（32ビット浮動小数点数を想定）<em>からm</em>×<em>nビット</em>に削減され、ベクトル間の距離を近似する能力を維持しつつ、大幅な圧縮を実現します。</p></li>
</ol>
<p>パラメータの調整および最適化に関する詳細については、「<a href="/docs/ja/ivf-pq.md#Index-params">インデックスパラメータ</a>」を参照してください。</p>
<div class="alert note">
<p>32ビット浮動小数点数を使用する、次元数<em>D = 128</em>のベクトルを例に考えてみましょう。PQパラメータ<em>m = 64</em>（部分ベクトル）および<em>nbits = 8</em>（したがって<em>k =</em><sup>2⁸</sup> <em>= 256</em>、各部分空間あたりの中心点数）の場合、必要な記憶容量を比較すると次のようになります：</p>
<ul>
<li><p>元のベクトル：128次元 × 32ビット = 4,096ビット</p></li>
<li><p>PQ圧縮ベクトル：64個のサブベクトル × 8ビット = 512ビット</p></li>
</ul>
<p>これにより、必要な記憶容量が8分の1に削減されます。</p>
</div>
<p><strong>PQを用いた距離計算</strong></p>
<p>クエリベクトルを用いた類似度検索を行う際、PQは以下の手順を通じて効率的な距離計算を可能にします：</p>
<ol>
<li><p><strong>クエリの前処理</strong></p>
<ul>
<li><p>クエリベクトルは、元のPQ分解構造に合わせて<code translate="no">m</code> 個のサブベクトルに分解されます。</p></li>
<li><p>各クエリ部分ベクトルとその対応するコードブック（<sup>2nビットの</sup>セントロイドを含む）について、すべてのセントロイドまでの距離を計算して保存します。</p></li>
<li><p>これにより、<code translate="no">m</code> 個のルックアップテーブルが生成され、各テーブルには<sup>2nbitsの</sup>距離が格納されます。</p></li>
</ul></li>
<li><p><strong>距離の近似</strong></p>
<p>PQ コードで表現される任意のデータベースベクトルについて、クエリベクトルまでの近似距離は次のように計算されます。</p>
<ul>
<li><p><code translate="no">m</code> 個のサブベクトルそれぞれについて、保存されたセントロイドインデックスを使用して、対応するルックアップテーブルから事前に計算された距離を取得します。</p></li>
<li><p>これらの<code translate="no">m</code> の距離を合計して、特定のメトリックタイプ（例えば、ユークリッド距離）に基づく近似距離を算出します。</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>IVF_PQ</strong>インデックスは、<strong>IVF</strong>と<strong>PQ</strong>の長所を組み合わせることで検索を高速化します。この処理は2つのステップで行われます：</p>
<ol>
<li><p><strong>IVF による粗いフィルタリング</strong>：IVF はベクトル空間をクラスタに分割し、検索範囲を絞り込みます。アルゴリズムはデータセット全体を評価するのではなく、クエリベクトルに最も近いクラスタのみに焦点を当てます。</p></li>
<li><p><strong>PQによる詳細な比較</strong>：選択されたクラスター内において、PQは圧縮および量子化されたベクトル表現を用いて、近似距離を高速に計算します。</p></li>
</ol>
<p><strong>IVF_PQインデックスの</strong>パフォーマンスは、IVFおよびPQの両アルゴリズムを制御するパラメータによって大きく左右されます。特定のデータセットやアプリケーションにおいて最適な結果を得るためには、これらのパラメータの調整が不可欠です。これらのパラメータおよび調整方法に関する詳細情報は、<a href="/docs/ja/ivf-pq.md#Index-params">「インデックスパラメータ」</a>に記載されています。</p>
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
    </button></h2><p>Milvusのベクトルフィールド上に<code translate="no">IVF_PQ</code> インデックスを構築するには、<code translate="no">add_index()</code> メソッドを使用し、<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 、およびインデックスの追加パラメータを指定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">index_type</code>: 構築するインデックスのタイプ。この例では、値を<code translate="no">IVF_PQ</code> に設定します。</p></li>
<li><p><code translate="no">metric_type</code>: ベクトル間の距離を計算するために使用されるメソッド。サポートされている値には、<code translate="no">COSINE</code> 、<code translate="no">L2</code> 、および<code translate="no">IP</code> があります。詳細については、<a href="/docs/ja/metric.md">「メトリックタイプ</a>」を参照してください。</p></li>
<li><p><code translate="no">params</code>: インデックスの構築に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">m</code>: ベクトルを分割するサブベクトルの数。</li>
</ul>
<p><code translate="no">IVF_PQ</code> インデックスで使用可能な構築パラメータの詳細については、「<a href="/docs/ja/ivf-pq.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p></li>
</ul>
<p>インデックスパラメータの設定が完了したら、`<code translate="no">create_index()</code> ` メソッドを直接使用するか、`<code translate="no">create_collection</code> ` メソッドにインデックスパラメータを渡すことで、インデックスを作成できます。詳細については、「<a href="/docs/ja/create-collection.md">コレクションの作成</a>」を参照してください。</p>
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
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">params</code>: インデックスでの検索に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">nprobe</code>: 検索対象のクラスタ数。</li>
</ul>
<p><code translate="no">IVF_PQ</code> インデックスで利用可能なその他の検索パラメータについては、「<a href="/docs/ja/ivf-pq.md#Index-specific-search-params">インデックス固有の検索パラメータ</a>」を参照してください。</p></li>
</ul>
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
    </button></h3><p>次の表は、<code translate="no">params</code> で<a href="/docs/ja/ivf-pq.md#Build-index">インデックスを構築する</a>際に設定できるパラメータの一覧です。</p>
<table>
   <tr>
     <th></th>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>インデックス構築時にk-meansアルゴリズムを使用して作成するクラスタの数。</p></td>
     <td><p><strong>タイプ</strong>: 整数<strong>範囲</strong>: [1, 65536]</p><p><strong>デフォルト値</strong>：<code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> の値を大きくすると、より精細なクラスターが作成されるためリコール率は向上しますが、インデックス構築時間は増加します。データセットのサイズと利用可能なリソースに基づいて最適化してください。ほとんどの場合、[32, 4096]の範囲内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>量子化処理中に、各高次元ベクトルを分割するサブベクトルの数（量子化に使用されます）。</p></td>
     <td><p><strong>型</strong>：整数<strong>範囲</strong>：[1, 65536]</p><p><strong>デフォルト値</strong>：なし</p></td>
     <td><p><code translate="no">m</code> <code translate="no">m</code> の値を大きくすると精度は向上しますが、計算の複雑さとメモリ使用量も増加します。適切な分解を行うためには、 はベクトルの次元（<em>D</em>）の約数でなければなりません。一般的に推奨される値は<em>m = D/2</em> です。</p><p>ほとんどの場合、[D/8, D] の範囲内の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>圧縮形式で各部分ベクトルの重心インデックスを表すために使用されるビット数です。これは各コードブックのサイズを直接決定します。 各コードブックには<sup>2n ビットの</sup>重心が含まれます。例えば、<code translate="no">nbits</code> が 8 に設定されている場合、各サブベクトルは 8 ビットの重心インデックスで表現されます。これにより、そのサブベクトルのコードブックには<sup>2⁸</sup>(256) 個の重心が含まれることになります。</p></td>
     <td><p><strong>型</strong>：整数<strong>範囲</strong>：[1, 24]</p><p><strong>デフォルト値</strong>：<code translate="no">8</code></p></td>
     <td><p><code translate="no">nbits</code> の値を大きくすると、コードブックを大規模にでき、元のベクトルをより正確に表現できる可能性があります。ただし、各インデックスの保存に多くのビットを使用することになり、圧縮率が低下します。ほとんどの場合、[1, 16]の範囲内の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>検索中に精緻化ステップを適用するかどうかを制御するブール値のフラグです。精緻化では、クエリベクトルと候補ベクトル間の正確な距離を計算することで、初期の結果を再ランク付けします。</p></td>
     <td><p><strong>型</strong>：ブール値<strong>範囲</strong>：[<code translate="no">true</code>,<code translate="no">false</code>]</p><p><strong>デフォルト値</strong>：<code translate="no">false</code></p></td>
     <td><p>高い精度が不可欠であり、検索時間が多少遅くなっても許容できる場合は、<code translate="no">true</code> に設定してください。速度を優先し、精度のわずかな低下が許容できる場合は、<code translate="no">false</code> を使用してください。</p><p><code translate="no">refine</code> を<code translate="no">true</code> に設定する場合は、<code translate="no">refine_type</code> も設定する必要があります。そうしないと、精緻化は行われません。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>絞り込み処理中に使用されるデータの精度を決定します。この精度は、圧縮ベクトルの精度（<code translate="no">m</code> および<code translate="no">nbits</code> パラメータで設定されたもの）よりも高くなければなりません。<code translate="no">refine</code> が<code translate="no">true</code> に設定されている場合に必須です。</p></td>
     <td><p><strong>型</strong>: 文字列<strong>範囲</strong>: [<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p><p><strong>デフォルト値</strong>：なし</p></td>
     <td><p>メモリ消費量は増えますが、最高の精度を得るには `<code translate="no">FP32</code> ` または `<code translate="no">FLAT</code> ` を使用し、圧縮率を高めるには `<code translate="no">SQ6</code>` または `<code translate="no">SQ8</code> ` を使用してください。`<code translate="no">BF16</code> ` および `<code translate="no">FP16</code> ` は、両者のバランスが取れた選択肢となります。</p></td>
   </tr>
</table>
<p>デフォルトでは、IVF_PQは、最適化されたk-means実装<strong>であるSuperKMeans</strong>（<code translate="no">use_super_kmeans</code> のデフォルトは<code translate="no">true</code> ）を使用して、<code translate="no">nlist</code> パーティションを作成するk-meansクラスタリングを学習します。ベクトルの次元が32未満の場合、インデックス構築は自動的に標準のk-meansクラスタリングに切り替わります。 SuperKMeansを無効にするには、インデックス構築の<code translate="no">params</code> 内で、<code translate="no">use_super_kmeans</code> を<code translate="no">false</code> に設定してください。</p>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/ivf-pq.md#Search-on-index">インデックスでの検索時に</a> <code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th></th>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>候補を検索するクラスタの数。</p></td>
     <td><p><strong>タイプ</strong>: 整数<strong>範囲</strong>: [1,<em>nlist</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">8</code></p></td>
     <td><p>値を大きくすると、検索対象となるクラスタの数が増え、検索範囲を広げることでリコール率が向上しますが、その代償としてクエリのレイテンシが増加します。<code translate="no">nprobe</code> を<code translate="no">nlist</code> に比例して設定し、速度と精度のバランスをとってください。</p><p>ほとんどの場合、[1, nlist] の範囲内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>リファインメント（再ランク付け）段階で、要求された上位 K 件の結果に対して、追加で検討される候補の数を制御する倍率。<code translate="no">refine</code> が<code translate="no">true</code> に設定されてインデックスが構築された場合にのみ適用されます。</p></td>
     <td><p><strong>タイプ</strong>：浮動小数点<strong>範囲</strong>：[1,<em>float_max</em>)</p><p><strong>デフォルト値</strong>：<code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> の値を高く設定すると、リコール率と精度が向上する可能性がありますが、検索時間とリソース使用量も増加します。値が1の場合、絞り込み処理では初期のトップK結果のみが考慮されます。</p></td>
   </tr>
</table>
