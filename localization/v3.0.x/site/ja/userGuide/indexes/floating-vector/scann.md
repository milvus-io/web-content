---
id: scann.md
title: SCANN
summary: >-
  GoogleのScaNNライブラリを基盤とするMilvusのSCANNインデックスは、ベクトル類似度検索のスケーラビリティに関する課題に対処するよう設計されており、従来はほとんどの検索アルゴリズムにとって課題となっていた大規模なデータセットにおいても、速度と精度のバランスを保っています。
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Googleの<a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a>ライブラリを基盤とするMilvusの<code translate="no">SCANN</code> インデックスは、ベクトル類似度検索のスケーラビリティに関する課題に対処するよう設計されており、従来はほとんどの検索アルゴリズムにとって課題となっていた大規模なデータセットにおいても、速度と精度のバランスを保ちます。</p>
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
    </button></h2><p>ScaNNは、ベクトル検索における最大の課題の一つ、すなわちデータセットがますます大規模かつ複雑化する中でも、高次元空間において最も関連性の高いベクトルを効率的に見つけ出すことを解決するために構築されています。そのアーキテクチャは、ベクトル検索のプロセスを以下の明確な段階に分割しています：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>パーティショニング</strong>：データセットをクラスターに分割します。この手法により、データセット全体をスキャンするのではなく、関連性の高いデータサブセットのみに焦点を当てることで検索空間を絞り込み、時間と処理リソースを節約します。ScaNNは、クラスターを特定するために<a href="https://zilliz.com/blog/k-means-clustering">k-meansなどの</a>クラスタリングアルゴリズムを頻繁に利用しており、これにより類似性検索をより効率的に実行できます。</p></li>
<li><p><strong>量子化</strong>：ScaNNは、パーティショニング後に「<a href="https://arxiv.org/abs/1908.10396">異方性ベクトル量子化</a>」と呼ばれる量子化プロセスを適用します。従来の量子化は、元のベクトルと圧縮されたベクトル間の全体的な距離を最小化することに重点を置いていますが、これは、類似性が直接的な距離ではなくベクトルの内積によって決定される<a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">最大内積検索（MIPS）</a>のようなタスクには適していません。 これに対し、異方性量子化は、ベクトル間の並列成分、すなわち正確な内積を計算するために最も重要な部分の保持を優先します。このアプローチにより、ScaNNは圧縮されたベクトルをクエリと慎重に整合させることで、高いMIPS精度を維持し、より高速かつ高精度な類似度検索を実現します。</p></li>
<li><p><strong>再ランク付け</strong>：再ランク付けフェーズは最終段階であり、ScaNNはここで、パーティショニングおよび量子化段階での検索結果を微調整します。この再ランク付けでは、上位の候補ベクトルに対して精密な内積計算を適用し、最終結果の高い精度を保証します。 再ランク付けは、初期のフィルタリングとクラスタリングが粗い層として機能し、最終段階で最も関連性の高い結果のみがユーザーに返される高速レコメンデーションエンジンや画像検索アプリケーションにおいて極めて重要です。</p></li>
</ol>
<p><code translate="no">SCANN</code> のパフォーマンスは、速度と精度のバランスを微調整できる2つの主要なパラメータによって制御されます：</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: 元のベクトルデータを量子化された表現とともに保存するかどうかを制御します。このパラメータを有効にすると、再ランク付け時の精度は向上しますが、ストレージ要件が増加します。</p></li>
<li><p><code translate="no">reorder_k</code>: 最終的な再ランク付けフェーズで絞り込まれる候補の数を決定します。値を大きくすると精度は向上しますが、検索のレイテンシが増加します。</p></li>
</ul>
<p>特定のユースケースに合わせてこれらのパラメータを最適化する方法の詳細については、「<a href="/docs/ja/scann.md#Index-params">インデックスパラメータ</a>」を参照してください。</p>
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
    </button></h2><p>Milvusのベクトルフィールド上に<code translate="no">SCANN</code> インデックスを構築するには、<code translate="no">add_index()</code> メソッドを使用し、<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 、およびインデックス用の追加パラメータを指定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">index_type</code>: 構築するインデックスのタイプ。この例では、値を<code translate="no">SCANN</code> に設定します。</p></li>
<li><p><code translate="no">metric_type</code>: ベクトル間の距離を計算するために使用されるメソッド。サポートされている値には、<code translate="no">COSINE</code> 、<code translate="no">L2</code> 、および<code translate="no">IP</code> があります。詳細については、<a href="/docs/ja/metric.md">「メトリックタイプ</a>」を参照してください。</p></li>
<li><p><code translate="no">params</code>: インデックスの構築に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">with_raw_data</code>: 量子化された表現とともに、元のベクトルデータを保存するかどうか。</li>
</ul>
<p><code translate="no">SCANN</code> インデックスで使用可能な構築パラメータの詳細については、「<a href="/docs/ja/scann.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">params</code>: インデックスでの検索に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">reorder_k</code>: 再ランク付けフェーズで絞り込む候補の数。</li>
<li><code translate="no">nprobe</code>: 検索対象とするクラスタの数。</li>
</ul>
<p><code translate="no">SCANN</code> インデックスで利用可能なその他の検索パラメータについては、「<a href="/docs/ja/scann.md#Index-specific-search-params">インデックス固有の検索パラメータ</a>」を参照してください。</p></li>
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
    </button></h3><p>次の表は、<code translate="no">params</code> で<a href="/docs/ja/scann.md#Build-index">インデックスを構築する</a>際に設定できるパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>クラスタ単位の数</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p><em>nlistの値</em>を大きくすると、プルーニングの効率が向上し、通常は粗い検索が高速化されますが、パーティションが小さくなりすぎてリコール率が低下する可能性があります。<em>nlistの値を</em>小さくすると、より大きなクラスターがスキャンされるため、リコール率は向上しますが、検索速度は低下します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>インデックス構築時に<code translate="no">nlist</code> パーティションを生成するIVFベースの粗量子化器をトレーニングするために、最適化されたk-means実装であるSuperKMeansを使用するかどうか。</p></td>
     <td><p><strong>タイプ</strong>：ブール値</p><p><strong>範囲</strong>：<code translate="no">true</code> 、<code translate="no">false</code></p><p><strong>デフォルト値</strong>：<code translate="no">true</code></p></td>
     <td><p>ほとんどの場合、デフォルト値の `<code translate="no">true</code>` のままにしておきます。ベクトルの次元が 32 未満の場合、この設定にかかわらず、インデックス構築は自動的に標準の k-means クラスタリングに切り替わります。</p><p>以前のMilvusバージョンのトレーニング動作を再現する必要がある場合、またはデフォルト設定でトレーニング上の問題が発生した場合にのみ、<code translate="no">false</code> に設定してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>元のベクトルデータを、量子化された表現とともに保存するかどうか。有効にすると、再ランク付けフェーズにおいて、量子化された近似値の代わりに元のベクトルを使用することで、より正確な類似度計算が可能になります。</p></td>
     <td><p><strong>タイプ</strong>：ブール値</p><p><strong>範囲</strong>：<code translate="no">true</code> 、<code translate="no">false</code></p><p><strong>デフォルト値</strong>：<code translate="no">true</code></p></td>
     <td><p><strong>検索精度を高めたい</strong>場合や、ストレージ容量が主な懸念事項でない場合は、<code translate="no">true</code> に設定してください。元のベクトルデータを使用することで、再ランク付け時の類似度計算がより正確になります。</p><p>特に大規模なデータセットの場合、<strong>ストレージのオーバーヘッド</strong>とメモリ使用量を<strong>削減</strong>するには、<code translate="no">false</code> に設定してください。ただし、再ランク付けフェーズでは量子化されたベクトルが使用されるため、検索精度がわずかに低下する可能性があります。</p><p><strong>推奨</strong>：精度が極めて重要な本番環境のアプリケーションでは、<code translate="no">true</code> を使用してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>量子化段階における各部分空間の次元。サブ量子化器の数は、ベクトルの次元を<code translate="no">sub_dim</code> で割った値に等しくなります。ベクトルの次元（<em>dim</em>）は<code translate="no">sub_dim</code> の倍数でなければなりません。そうでない場合、インデックスの構築に失敗します。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[1, 65536]</p><p><strong>デフォルト値</strong>：<code translate="no">2</code></p></td>
     <td><p>ほとんどの場合、デフォルト値の<code translate="no">2</code> を維持してください。<code translate="no">sub_dim</code> を大きくするとサブ量子化器の数が減り、インデックスのサイズと検索精度が低下します。<code translate="no">sub_dim</code> を小さくすると、インデックスのサイズが大きくなり検索速度が低下する代わりに、量子化の粒度が向上します。</p><p>ベクトルの次元が<code translate="no">sub_dim</code> の倍数であることを確認してください。</p></td>
   </tr>
</table>
<p>デフォルトでは、SCANNは、最適化されたk-means実装<strong>であるSuperKMeans</strong>（<code translate="no">use_super_kmeans</code> のデフォルト値は<code translate="no">true</code> ）を使用して<code translate="no">nlist</code> のパーティションを作成する、IVFベースの粗い量子化器を学習します。ベクトルの次元が32未満の場合、インデックス構築は自動的に標準のk-meansクラスタリングに切り替わります。 SuperKMeansを無効にするには、インデックス構築用の<code translate="no">params</code> 内で、<code translate="no">use_super_kmeans</code> を<code translate="no">false</code> に設定してください。</p>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/scann.md#Search-on-index">インデックスでの検索時に</a> <code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>調整のヒント</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>再ランク付けフェーズで絞り込まれる候補ベクトルの数を制御します。このパラメータは、初期のパーティショニングおよび量子化ステージから得られた上位の候補のうち、より精度の高い類似度計算を用いて再評価される候補の数を決定します。設定されていない場合、<code translate="no">reorder_k</code> はデフォルトで<em>limit</em>（要求された TopK 結果の数）に設定されます。</p></td>
     <td><p><strong>型</strong>：整数</p><p><strong>範囲</strong>：[1,<em>int_max</em>]</p><p><strong>デフォルト値</strong>：<em>limit</em></p></td>
     <td><p><code translate="no">reorder_k</code> の値を大きくすると、最終的な絞り込みフェーズでより多くの候補が検討されるため、一般的に<strong>検索精度が向上</strong>します。ただし、計算量が増えるため、<strong>検索時間も長くなります</strong>。</p><p>この値は<em>limit</em> 以上である必要があります。そうでない場合、検索はエラーを返します。</p><p>高いリコール率の達成が重要であり、検索速度はそれほど問題にならない場合は、<code translate="no">reorder_k</code> の値を大きくすることを検討してください。適切な開始値としては、目標とする<code translate="no">limit</code> （返す TopK 結果の数）の 2～5 倍が挙げられます。</p><p>特に、精度のわずかな低下が許容できるシナリオでは、検索速度を優先するために<code translate="no">reorder_k</code> を減らすことを検討してください。</p><p>ほとんどの場合、[<em>limit</em>,<em>limit</em>* 5] の範囲内の値を設定することをお勧めします。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>候補を検索するクラスタの数。</p></td>
     <td><p><strong>タイプ</strong>：整数</p><p><strong>範囲</strong>：[1,<em>nlist</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">8</code></p></td>
     <td><p>値を大きくすると、検索対象となるクラスタの数が増え、検索範囲が広がることでリコール率が向上しますが、その代償としてクエリのレイテンシが増加します。</p><p>速度と精度のバランスをとるには、<code translate="no">nprobe</code> を<code translate="no">nlist</code> に比例して設定してください。</p><p>ほとんどの場合、[1, nlist] の範囲内の値を設定することをお勧めします。</p></td>
   </tr>
</table>
