---
id: ivf-flat.md
title: IVF_FLAT
summary: IVF_FLAT インデックスは、浮動小数点ベクトルの検索パフォーマンスを向上させることができるインデックス作成アルゴリズムです。
---
<h1 id="IVFFLAT" class="common-anchor-header">IVF_FLAT<button data-href="#IVFFLAT" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_FLATインデックス</strong>は、浮動小数点ベクトルの検索パフォーマンスを向上させることができるインデックス作成アルゴリズムです。</p>
<p>このインデックス・タイプは、高速なクエリ応答と高い精度が求められる大規模なデータセットに最適です。特に、データセットのクラスタリングによって検索空間を縮小でき、かつクラスタデータを格納するのに十分なメモリが利用可能な場合に有効です。</p>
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
    </button></h2><p><strong>「IVF_FLAT</strong>」という用語は「<strong>Inverted File Flat</strong>」の略であり、浮動小数点ベクトルのインデックス作成および検索に対する 2 層構造のアプローチを表しています。</p>
<ul>
<li><p><strong>Inverted File (IVF)：</strong> <a href="https://en.wikipedia.org/wiki/K-means_clustering">k-meansクラスタリング</a>を用いて、ベクトル空間を管理しやすい領域にクラスタリングすることを指します。各クラスタは<strong>中心点（セントロイド）</strong>によって表され、その中のベクトルの基準点として機能します。</p></li>
<li><p><strong>Flat：</strong>各クラスター内では、正確な距離計算を行うために、ベクトルが圧縮や量子化を行わずに元の形式（フラット構造）で格納されることを示します。</p></li>
</ul>
<p>その仕組みを以下の図に示します：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow.png" alt="IVF FLAT Workflow" class="doc-image" id="ivf-flat-workflow" /> 
   <span>IVF FLATのワークフロー</span>
  
 </span></p>
<p>このインデックス作成手法は検索処理を高速化しますが、潜在的な欠点もあります。クエリの埋め込みに対して最も近いと判定された候補が、必ずしも正確に最も近いものとは限らないのです。これは、クエリの埋め込みに最も近い埋め込みが、最も近い重心に基づいて選択されたクラスターとは異なるクラスターに存在する場合に発生し得ます（下の可視化を参照）。</p>
<p>この問題に対処するため、<strong>IVF_FLATでは</strong>以下の2つのハイパーパラメータを調整可能です：</p>
<ul>
<li><p><code translate="no">nlist</code>: k-meansアルゴリズムを使用して作成するパーティションの数を指定します。</p></li>
<li><p><code translate="no">nprobe</code>: 候補の検索時に考慮するパーティションの数を指定します。</p></li>
</ul>
<p>ここで、<code translate="no">nprobe</code> を1ではなく3に設定すると、次のような結果が得られます：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF-FLAT-workflow-2.png" alt="IVF FLAT Workflow 2" class="doc-image" id="ivf-flat-workflow-2" /> 
   <span>IVF FLAT ワークフロー 2</span>
  
 </span></p>
<p><code translate="no">nprobe</code> の値を大きくすることで、検索対象となるパーティションの数を増やすことができます。これにより、クエリに最も近い埋め込みが別のパーティションに存在する場合でも、それを見逃さないようにすることができます。ただし、評価すべき候補が増えるため、検索時間が長くなるという代償が伴います。インデックスパラメータの調整に関する詳細については、<a href="/docs/ja/ivf-flat.md#Index-params">「Index params」</a>を参照してください。</p>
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
    </button></h2><p>Milvusのベクトルフィールドに<code translate="no">IVF_FLAT</code> インデックスを構築するには、<code translate="no">add_index()</code> メソッドを使用し、<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 、およびインデックスの追加パラメータを指定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_FLAT&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters for the index</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">index_type</code>: 構築するインデックスのタイプ。この例では、値を<code translate="no">IVF_FLAT</code> に設定します。</p></li>
<li><p><code translate="no">metric_type</code>: ベクトル間の距離を計算するために使用されるメソッド。サポートされている値には、<code translate="no">COSINE</code> 、<code translate="no">L2</code> 、および<code translate="no">IP</code> があります。詳細については、<a href="/docs/ja/metric.md">「メトリックタイプ</a>」を参照してください。</p></li>
<li><p><code translate="no">params</code>: インデックスの構築に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">nlist</code>: データセットを分割するクラスタ数。</li>
</ul>
<p><code translate="no">IVF_FLAT</code> インデックスで使用可能な構築パラメータの詳細については、「<a href="/docs/ja/ivf-flat.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p></li>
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
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>,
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
<p><code translate="no">IVF_FLAT</code> インデックスで利用可能なその他の検索パラメータについては、「<a href="/docs/ja/ivf-flat.md#Index-specific-search-params">インデックス固有の検索パラメータ</a>」を参照してください。</p></li>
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
    </button></h3><p>次の表は、<code translate="no">params</code> で<a href="/docs/ja/ivf-flat.md#Build-index">インデックスを構築する</a>際に設定できるパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>インデックス構築時に k-means アルゴリズムを使用して作成するクラスタの数。各クラスタは中心点（セントロイド）によって表され、ベクトルのリストを格納します。このパラメータの値を大きくすると、各クラスタに含まれるベクトルの数が減り、より小さく、より焦点を絞ったパーティションが作成されます。</p></td>
     <td><p><strong>型</strong>：整数<strong>範囲</strong>：[1, 65536]</p><p><strong>デフォルト値</strong>：<code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> の値を大きくすると、より精細なクラスターが生成されリコール率が向上しますが、インデックス構築時間が長くなります。データセットのサイズと利用可能なリソースに基づいて最適化してください。ほとんどの場合、[32, 4096]の範囲内の値を設定することを推奨します。</p></td>
   </tr>
</table>
<p>デフォルトでは、IVF_FLATは、最適化されたk-means実装<strong>であるSuperKMeans</strong>（<code translate="no">use_super_kmeans</code> 、デフォルトは<code translate="no">true</code> ）を使用して、<code translate="no">nlist</code> のパーティションを作成するk-meansクラスタリングを学習します。ベクトルの次元が32未満の場合、インデックス構築は自動的に標準のk-meansクラスタリングに切り替わります。 SuperKMeansを無効にするには、インデックス構築の<code translate="no">params</code> 内で、<code translate="no">use_super_kmeans</code> を<code translate="no">false</code> に設定してください。</p>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/ivf-flat.md#Search-on-index">インデックスでの検索時に</a> <code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>候補を検索するクラスタの数。値が大きいほど、より多くのクラスタが検索対象となり、検索範囲を拡大することでリコール率が向上しますが、その代償としてクエリのレイテンシが増加します。</p></td>
     <td><p><strong>型</strong>: 整数<strong>範囲</strong>: [1,<em>nlist</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">8</code></p></td>
     <td><p>この値を大きくするとリコール率は向上しますが、検索速度が低下する可能性があります。速度と精度のバランスをとるために、<code translate="no">nprobe</code> を<code translate="no">nlist</code> に比例して設定してください。</p><p>ほとんどの場合、[1, nlist] の範囲内の値を設定することをお勧めします。</p></td>
   </tr>
</table>
