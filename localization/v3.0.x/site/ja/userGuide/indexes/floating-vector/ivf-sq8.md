---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  IVF_SQ8
  インデックスは、大規模な類似性検索の課題に対処するために設計された、量子化に基づくインデックス作成アルゴリズムです。このインデックスタイプは、網羅的検索手法と比較して、はるかに少ないメモリ使用量で高速な検索を実現します。
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>IVF_SQ8インデックス</strong>は、大規模な類似性検索の課題に対処するために設計された、<strong>量子化に基づく</strong>インデックス作成アルゴリズムです。このインデックスタイプは、網羅的検索手法と比較して、はるかに少ないメモリ使用量で高速な検索を実現します。</p>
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
    </button></h2><p>IVF_SQ8インデックスは、以下の2つの主要な構成要素に基づいて構築されています。</p>
<ul>
<li><p><strong>インバーテッドファイル（IVF）</strong>：データをクラスタに整理し、検索アルゴリズムが最も関連性の高いベクトルのサブセットのみに焦点を当てられるようにします。</p></li>
<li><p><strong>スカラー量子化（SQ8）</strong>：ベクトルをよりコンパクトな形式に圧縮し、高速な類似度計算に必要な精度を維持しつつ、メモリ使用量を大幅に削減します。</p></li>
</ul>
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
    </button></h3><p>IVFは、本に索引を作成するようなものです。すべてのページ（この場合はすべてのベクトル）をスキャンする代わりに、索引で特定のキーワード（クラスター）を検索することで、関連するページ（ベクトル）を素早く見つけることができます。 このシナリオでは、ベクトルはクラスターにグループ化されており、アルゴリズムはクエリベクトルに近い数個のクラスター内を検索します。</p>
<p>その仕組みは以下の通りです：</p>
<ol>
<li><p><strong>クラスタリング：</strong>ベクトルデータセットは、k-means などのクラスタリングアルゴリズムを用いて、指定された数のクラスタに分割されます。各クラスタには、中心点（そのクラスタを代表するベクトル）があります。</p></li>
<li><p><strong>割り当て：</strong>各ベクトルは、そのベクトルに最も近いセントロイドを持つクラスターに割り当てられます。</p></li>
<li><p><strong>逆インデックス：</strong>各クラスターのセントロイドを、そのクラスターに割り当てられたベクトルのリストにマッピングするインデックスが作成されます。</p></li>
<li><p><strong>検索：</strong>最近傍検索を行う際、検索アルゴリズムはクエリベクトルを各クラスターのセントロイドと比較し、最も有望なクラスターを1つまたは複数選択します。その後、検索範囲は選択されたクラスター内のベクトルに絞り込まれます。</p></li>
</ol>
<p>技術的な詳細については、<a href="/docs/ja/ivf-flat.md">IVF_FLAT</a>を参照してください。</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>スカラー量子化（SQ）は、高次元ベクトルの値を、より小さくコンパクトな表現に置き換えることで、そのサイズを縮小する手法です。<strong>SQ8</strong>バリアントでは、ベクトルの各次元の値を格納するために、一般的な 32 ビット浮動小数点数の代わりに 8 ビット整数を使用します。これにより、データの格納に必要なメモリ量が大幅に削減されます。</p>
<p>Milvus では、デフォルトで 8 ビットのバリアントが適用されます。メモリが極端に不足している場合は、インデックス構築パラメータ `<code translate="no">sq_type</code> ` を使用して、精度を多少犠牲にする代わりに、より軽量な `<code translate="no">SQ6</code> ` または `<code translate="no">SQ4</code> ` バリアントに切り替えることもできます。詳細については、<a href="/docs/ja/ivf-sq8.md#Index-building-params">「インデックス構築パラメータ」</a>を参照してください。</p>
<p>SQ8の動作は以下の通りです：</p>
<ol>
<li><p><strong>範囲の特定：</strong>まず、ベクトル内の最小値と最大値を特定します。この範囲が量子化の境界を定義します。</p></li>
<li><p><strong>正規化：</strong>次の式を使用して、ベクトルの値を 0 から 1 の範囲に正規化します：</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>これにより、すべての値が標準化された範囲内で比例的にマッピングされ、圧縮の準備が整います。</p></li>
<li><p><strong>8ビット圧縮：</strong>正規化された値に255（8ビット整数の最大値）を掛け、その結果を最も近い整数に丸めます。これにより、各値が実質的に8ビット表現に圧縮されます。</p></li>
</ol>
<p>次元値が 1.2 で、最小値が -1.7、最大値が 2.3 であると仮定します。次の図は、SQ8 を適用して float32 値を int8 整数に変換する方法を示しています。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>IVF_SQ8 インデックスは、IVF と SQ8 を組み合わせて、類似性検索を効率的に実行します。</p>
<ol>
<li><p><strong>IVFは検索範囲を絞り込みます</strong>：データセットはクラスターに分割され、クエリが発行されると、IVFはまずクエリをクラスターの中心点と比較し、最も関連性の高いクラスターを選択します。</p></li>
<li><p><strong>SQ8は距離計算を高速化します</strong>。選択されたクラスタ内で、SQ8はベクトルを8ビットの整数に圧縮し、メモリ使用量を削減して距離計算を高速化します。</p></li>
</ol>
<p>IVF を使用して検索範囲を絞り込み、SQ8 を使用して計算を高速化することで、IVF_SQ8 は高速な検索とメモリ効率の両方を実現します。</p>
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
    </button></h2><p>Milvus のベクトルフィールドに<code translate="no">IVF_SQ8</code> インデックスを構築するには、<code translate="no">add_index()</code> メソッドを使用し、<code translate="no">index_type</code> 、<code translate="no">metric_type</code> 、およびインデックスの追加パラメータを指定します。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>この設定では：</p>
<ul>
<li><p><code translate="no">index_type</code>: 構築するインデックスのタイプ。この例では、値を<code translate="no">IVF_SQ8</code> に設定します。</p></li>
<li><p><code translate="no">metric_type</code>: ベクトル間の距離を計算するために使用されるメソッド。サポートされている値には、<code translate="no">COSINE</code> 、<code translate="no">L2</code> 、および<code translate="no">IP</code> があります。詳細については、<a href="/docs/ja/metric.md">「メトリックタイプ</a>」を参照してください。</p></li>
<li><p><code translate="no">params</code>: インデックスの構築に関する追加の設定オプション。</p>
<ul>
<li><code translate="no">nlist</code>: インデックス構築時に k-means アルゴリズムを使用して作成するクラスタの数。</li>
</ul>
<p><code translate="no">IVF_SQ8</code> インデックスで使用可能な構築パラメータの詳細については、「<a href="/docs/ja/ivf-sq8.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: 候補を検索するクラスタ数。</li>
</ul>
<p><code translate="no">IVF_SQ8</code> インデックスで使用可能な検索パラメータの詳細については、「<a href="/docs/ja/ivf-sq8.md#Index-specific-search-params">インデックス固有の検索パラメータ</a>」を参照してください。</p></li>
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
    </button></h3><p>次の表は、<code translate="no">params</code> で<a href="/docs/ja/ivf-sq8.md#Build-index">インデックスを構築する</a>際に設定できるパラメータの一覧です。</p>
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
     <td><p><strong>型</strong>: 整数
<strong>範囲</strong>: [1, 65536]</p>
<p><strong>デフォルト値</strong>：<code translate="no">128</code></p></td>
     <td><p><code translate="no">nlist</code> の値を大きくすると、より精細なクラスターが作成されリコール率が向上しますが、インデックス構築時間が長くなります。データセットのサイズと利用可能なリソースに基づいて最適化してください。
 ほとんどの場合、[32, 4096]の範囲内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>ベクトルの圧縮に使用されるスカラー量子化のバリエーションです。<code translate="no">SQ8</code> は各次元の値を8ビット整数として格納します。<code translate="no">SQ6</code> および<code translate="no">SQ4</code> は、精度を犠牲にする代わりに、メモリ使用量を削減するために、それぞれ6ビットおよび4ビットのコードを格納します。</p></td>
     <td><p><strong>型</strong>: 文字列
<strong>範囲</strong>: [<code translate="no">SQ4</code>,<code translate="no">SQ6</code>,<code translate="no">SQ8</code>]</p>
<p><strong>デフォルト値</strong>：<code translate="no">SQ8</code></p></td>
     <td><p>デフォルトの `<code translate="no">SQ8</code> ` は、メモリ使用量と精度のバランスが取れています。
 メモリ負荷が極めて高く、わずかな精度の低下が許容できる場合にのみ、`<code translate="no">SQ6</code> ` または `<code translate="no">SQ4</code> ` を選択してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>検索中に精緻化ステップを適用するかどうかを制御するブール値のフラグです。精緻化では、クエリベクトルと候補ベクトル間の正確な距離を計算することで、初期の結果を再ランク付けします。</p></td>
     <td><p><strong>型</strong>: ブール値
<strong>範囲</strong>: [<code translate="no">true</code>,<code translate="no">false</code>]</p>
<p><strong>デフォルト値</strong>：<code translate="no">false</code></p></td>
     <td><p>高い精度が不可欠であり、検索時間のわずかな遅延を許容できる場合は、<code translate="no">true</code> に設定してください。速度を優先し、精度のわずかな低下を許容できる場合は、<code translate="no">false</code> を使用してください。</p>
<p><code translate="no">refine</code> が<code translate="no">true</code> に設定されている場合、<code translate="no">refine_type</code> も設定する必要があります。そうしないと、精緻化は行われません。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>絞り込み処理中に使用されるデータの精度を決定します。この精度は、圧縮ベクトルの精度（<code translate="no">sq_type</code> パラメータで設定されたもの）よりも高くなければなりません。<code translate="no">refine</code> が<code translate="no">true</code> に設定されている場合に必須です。</p></td>
     <td><p><strong>型</strong>: 文字列
<strong>範囲</strong>: [<code translate="no">SQ6</code>,<code translate="no">SQ8</code>,<code translate="no">BF16</code>,<code translate="no">FP16</code>,<code translate="no">FP32</code>,<code translate="no">FLAT</code>]</p>
<p><strong>デフォルト値</strong>：なし</p></td>
     <td><p>メモリ消費量は増えますが、最高の精度を求める場合は<code translate="no">FP32</code> または<code translate="no">FLAT</code> を、より優れた圧縮率を求める場合は<code translate="no">SQ6</code>/<code translate="no">SQ8</code> を使用してください。<code translate="no">BF16</code> および<code translate="no">FP16</code> は、両者のバランスが取れた選択肢となります。</p></td>
   </tr>
</table>
<p>デフォルトでは、IVF_SQ8は、最適化されたk-means実装<strong>であるSuperKMeans</strong>（<code translate="no">use_super_kmeans</code> のデフォルトは<code translate="no">true</code> ）を使用して、<code translate="no">nlist</code> パーティションを作成するk-meansクラスタリングを学習します。ベクトルの次元が32未満の場合、インデックス構築は自動的に標準のk-meansクラスタリングに切り替わります。 SuperKMeansを無効にするには、インデックス構築の<code translate="no">params</code> 内で、<code translate="no">use_super_kmeans</code> を<code translate="no">false</code> に設定してください。</p>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/ivf-sq8.md#Search-on-index">インデックスでの検索時に</a> <code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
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
     <td><p><strong>型</strong>: 整数
<strong>範囲</strong>: [1,<em>nlist</em>]</p>
<p><strong>デフォルト値</strong>：<code translate="no">8</code></p></td>
     <td><p>値を大きくすると、検索対象となるクラスタの数が増え、検索範囲を広げることでリコール率が向上しますが、その代償としてクエリのレイテンシが増加します。
速度と精度のバランスをとるには、<code translate="no">nprobe</code> を<code translate="no">nlist</code> に比例して設定してください。</p>
<p>ほとんどの場合、[1, nlist] の範囲内の値を設定することを推奨します。</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>リファインメント（再ランク付け）段階で、要求された上位 K 件の結果に対して、追加で検討される候補の数を制御する倍率。<code translate="no">refine</code> が<code translate="no">true</code> に設定されてインデックスが構築されている場合にのみ適用されます。</p></td>
     <td><p><strong>型</strong>: Float
<strong>範囲</strong>: [1,<em>float_max</em>)</p>
<p><strong>デフォルト値</strong>：<code translate="no">1</code></p></td>
     <td><p><code translate="no">refine_k</code> の値を高く設定すると、リコール率と精度が向上する可能性がありますが、検索時間とリソース使用量も増加します。値が1の場合、絞り込み処理では初期のトップKの結果のみが考慮されます。</p></td>
   </tr>
</table>
