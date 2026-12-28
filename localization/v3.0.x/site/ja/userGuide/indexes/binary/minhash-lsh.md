---
id: minhash-lsh.md
title: MINHASH_LSH
summary: MinHash LSH インデックスを使用して、大規模なテキストデータセットにおける近似重複の検出やジャッカード類似度検索を高速化します。
---
<h1 id="MINHASHLSH" class="common-anchor-header">MINHASH_LSH<button data-href="#MINHASHLSH" class="anchor-icon" translate="no">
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
    </button></h1><p>大規模な機械学習データセット、特に大規模言語モデル（LLM）のトレーニングコーパスのクリーニングといったタスクにおいて、効率的な重複排除と類似性検索は極めて重要です。数百万から数十億件ものドキュメントを扱う場合、従来の完全一致検索では処理速度が低下し、コストも高くなってしまいます。</p>
<p>Milvusの<strong>MINHASH_LSH</strong>インデックスは、2つの強力な技術を組み合わせることで、高速かつスケーラブルで正確な近似重複排除を実現します：</p>
<ul>
<li><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHash</a>：ドキュメントの類似度を推定するためのコンパクトなシグネチャ（または「フィンガープリント」）を迅速に生成します。</p></li>
<li><p><a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">局所性感受性ハッシュ（LSH）</a>：MinHashシグネチャに基づいて、類似したドキュメントのグループを迅速に特定します。</p></li>
</ul>
<p>このガイドでは、MilvusでMINHASH_LSHを使用するための概念、前提条件、設定、およびベストプラクティスについて解説します。</p>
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
    </button></h2><h3 id="Jaccard-similarity" class="common-anchor-header">ジャカード類似度<button data-href="#Jaccard-similarity" class="anchor-icon" translate="no">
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
    </button></h3><p>ジャカード類似度は、2 つの集合 A と B の重複度を測定するもので、形式的には次のように定義されます。</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>J</mi><mo stretchy="false">(</mo><mi>A</mi><mo separator="true">,</mo><mi>B</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∩</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow><mrow><mi mathvariant="normal">∣</mi><mi>A</mi><mo>∪</mo><mi>B</mi><mi mathvariant="normal">∣</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">J(A, B) = \frac{|A \cap B|}{|A \cup B|}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0962em;">J</span><span class="mopen">(</span><span class="mord mathnormal">A</span><span class="mpunct">,</span><span class="mspace" style="margin-right:0.1667em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.363em;vertical-align:-0.936em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.427em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∪</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord">∣</span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">∩</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mord">∣</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.936em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>その値は 0（完全に交わらない）から 1（同一）までの範囲をとります。</p>
<p>しかし、大規模データセット内のすべての文書ペア間でジャッカード類似度を正確に計算することは、計算コストが高くなります。<strong>n が</strong>大きい場合、時間とメモリの両方で<strong>O(n²) の計算量となります</strong>。このため、LLM トレーニング用コーパスのクリーニングやウェブ規模の文書分析といったユースケースでは、実用的な手法とは言えません。</p>
<h3 id="MinHash-signatures-Approximate-Jaccard-similarity" class="common-anchor-header">MinHashシグネチャ：ジャカード類似度の近似<button data-href="#MinHash-signatures-Approximate-Jaccard-similarity" class="anchor-icon" translate="no">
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
    </button></h3><p><a href="https://en.wikipedia.org/wiki/MinHash">MinHashは</a>、ジャカード類似度を効率的に推定する確率的手法です。これは、各集合をコンパクトな<strong>シグネチャベクトル</strong>に変換し、集合間の類似度を効率的に近似するのに十分な情報を保持することで機能します。</p>
<p><strong>中核となる考え方</strong>：</p>
<p>2つの集合が類似しているほど、それらのMinHashシグネチャが同じ位置で一致する可能性が高くなります。この特性により、MinHashは集合間のジャッカード類似度を近似することが可能になります。</p>
<p>この特性により、MinHashは集合全体を直接比較することなく、集合間の<strong>ジャカード類似度を近似</strong>することができます。</p>
<p>MinHashの処理には以下が含まれます：</p>
<ol>
<li><p><strong>シンギング</strong>：ドキュメントを、重複するトークンシーケンスの集合（シングル）に変換する</p></li>
<li><p><strong>ハッシュ化</strong>：各シンクルに複数の独立したハッシュ関数を適用する</p></li>
<li><p><strong>Min Selection</strong>：各ハッシュ関数について、すべてのシンブルにわたる<strong>最小の</strong>ハッシュ値を記録する</p></li>
</ol>
<p>以下の図に、このプロセスの全体像を示します：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/minhash-workflow.png" alt="Minhash Workflow" class="doc-image" id="minhash-workflow" /> 
   <span>MinHashのワークフロー</span>
  
 </span></p>
<div class="alert note">
<p>使用するハッシュ関数の数によって、MinHash シグネチャの次元が決まります。次元が高いほど近似精度は向上しますが、その分、ストレージ容量と計算負荷が増加します。</p>
</div>
<h3 id="LSH-for-MinHash" class="common-anchor-header">MinHash 向け LSH<button data-href="#LSH-for-MinHash" class="anchor-icon" translate="no">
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
    </button></h3><p>MinHashシグネチャは、文書間の正確なジャッカード類似度を計算するコストを大幅に削減しますが、シグネチャベクトルのすべてのペアを網羅的に比較することは、大規模な処理においては依然として非効率的です。</p>
<p>この問題を解決するために、<a href="https://zilliz.com/learn/Local-Sensitivity-Hashing-A-Comprehensive-Guide">LSHが</a>用いられます。LSHは、類似した項目が高い確率で同じ「バケット」にハッシュされるようにすることで、高速な近似類似度検索を可能にし、すべてのペアを直接比較する必要性を回避します。</p>
<p>そのプロセスは以下の通りです：</p>
<ol>
<li><p><strong>署名のセグメンテーション：</strong></p>
<p><em>n次元のMinHash</em> <em>署名をb個の</em>バンドに分割します。各バンド<em>にはr個の</em>連続したハッシュ値が含まれるため、署名の全長は次の式を満たします：<em>n = b × r</em>。</p>
<p>例えば、128次元のMinHashシグネチャ（<em>n = 128</em>）を32のバンド（<em>b = 32</em>）に分割した場合、各バンドには4つのハッシュ値（<em>r = 4</em>）が含まれます。</p></li>
<li><p><strong>バンドレベルでのハッシュ処理：</strong></p>
<p>セグメンテーション後、各バンドは標準的なハッシュ関数を用いて個別に処理され、バケットに割り当てられます。あるバンド内で2つの署名が同じハッシュ値を生成した場合、つまり同じバケットに分類された場合、それらは潜在的な一致候補とみなされます。</p></li>
<li><p><strong>候補の選定：</strong></p>
<p>少なくとも1つのバンドで衝突したペアが、類似性の候補として選択される。</p></li>
</ol>
<div class="alert note">
<p>なぜ有効なのか？</p>
<p>数学的に、2つの署名のジャッカード類似度<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s</span></span></span></span> である場合、</p>
<ul>
<li><p>それらが1つの行（ハッシュ位置）で同一である確率は<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">ss</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal">s</span></span></span></span>となり、</p></li>
<li><p>あるバンドのすべての<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">rr</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0278em;">r</span></span></span></span>行で一致する確率は<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><annotation encoding="application/x-tex">srs^r</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6644em;"></span><span class="mord"><span class="mord mathnormal">s</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span></span></span></span>となる</p></li>
<li><p><strong>少なくとも1つのバンドで</strong>一致する確率は<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>1−</mo><mo stretchy="false">(</mo><msup><mi>1−sr</mi></msup><msup><mo stretchy="false">)</mo></msup></mrow><annotation encoding="application/x-tex">b1 - (1 - s^r)^b</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mopen"></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen"> </span></span>(<span class="katex-base"><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="katex-base"><span class="mord"><span class="mord mathnormal"></span></span></span> <span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0991em;vertical-align:-0.25em;"></span><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;"> </span></span></span></span></span></span></span></span></span></span></span>s<span class="katex"><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="mord"><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.6644em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight" style="margin-right:0.0278em;">r</span></span></span></span></span></span></span></span><span class="mclose"><span class="mclose">)</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.8491em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="katex-sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">b</span></span></span></span></span></span></span></span></span></span></span></p></li>
</ul>
<p>詳細については、「<a href="https://en.wikipedia.org/wiki/Locality-sensitive_hashing">局所性感受性ハッシュ</a>」を参照のこと。</p>
</div>
<p>128次元のMinHashシグネチャを持つ3つのドキュメントを考えてみましょう：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-1.png" alt="Lsh Workflow 1" class="doc-image" id="lsh-workflow-1" /> 
   <span>LSH ワークフロー 1</span>
  
 </span></p>
<p>まず、LSHは128次元のシグネチャを、それぞれ4つの連続した値からなる32のバンドに分割します：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-2.png" alt="Lsh Workflow 2" class="doc-image" id="lsh-workflow-2" /> 
   <span>LSH ワークフロー 2</span>
  
 </span></p>
<p>次に、各バンドはハッシュ関数を用いて異なるバケットにハッシュ化されます。バケットを共有するドキュメントのペアが、類似性の候補として選択されます。以下の例では、ドキュメントAとドキュメントBは、<strong>バンド0</strong>でハッシュ結果が衝突するため、類似性の候補として選択されます：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/lsh-workflow-3.png" alt="Lsh Workflow 3" class="doc-image" id="lsh-workflow-3" /> 
   <span>LSH ワークフロー 3</span>
  
 </span></p>
<div class="alert note">
<p>バンドの数は、<code translate="no">mh_lsh_band</code> パラメータによって制御されます。詳細については、「<a href="/docs/ja/minhash-lsh.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p>
</div>
<h3 id="MHJACCARD-Comparing-MinHash-signatures" class="common-anchor-header">MHJACCARD: MinHash シグネチャの比較<button data-href="#MHJACCARD-Comparing-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>MinHashシグネチャは、固定長のバイナリベクトルを用いて、集合間のジャッカード類似度を近似します。しかし、これらのシグネチャは元の集合を保持していないため、<code translate="no">JACCARD</code> 、<code translate="no">L2</code> 、または<code translate="no">COSINE</code> などの標準的なメトリクスを直接適用して比較することはできません。</p>
<p>この問題に対処するため、Milvusでは、MinHash署名の比較に特化して設計された「<code translate="no">MHJACCARD</code> 」という専用のメトリックタイプを導入しています。</p>
<p>MilvusでMinHashを使用する場合：</p>
<ul>
<li><p>ベクトルフィールドの型は<code translate="no">BINARY_VECTOR</code></p></li>
<li><p><code translate="no">index_type</code> は<code translate="no">MINHASH_LSH</code> （または<code translate="no">BIN_FLAT</code> ）でなければなりません</p></li>
<li><p><code translate="no">metric_type</code> は次のように設定する必要があります<code translate="no">MHJACCARD</code></p></li>
</ul>
<p>他のメトリクスを使用すると、無効になるか、誤った結果が得られます。</p>
<p>このメトリック型に関する詳細については、<a href="/docs/ja/metric.md#MHJACCARD">MHJACCARD</a>を参照してください。</p>
<h3 id="Deduplication-workflow" class="common-anchor-header">重複排除ワークフロー<button data-href="#Deduplication-workflow" class="anchor-icon" translate="no">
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
    </button></h3><p>MinHash LSH を利用した重複排除プロセスにより、Milvus は、コレクションに挿入する前に、ほぼ重複するテキストや構造化レコードを効率的に特定して除外することができます。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/it9wwbcfwhft0rbwosacgltzneb.png" alt="It9wwbcfwhft0rbwosacgltzneb" class="doc-image" id="it9wwbcfwhft0rbwosacgltzneb" /> 
   <span>It9wwbcfwhft0rbwosacgltzneb</span>
  
 </span></p>
<ol>
<li><p><strong>チャンク化と前処理</strong>：入力されたテキストデータまたは構造化データ（レコード、フィールドなど）をチャンクに分割し、テキストを正規化（小文字化、句読点の削除）し、必要に応じてストップワードを削除します。</p></li>
<li><p><strong>特徴量の構築</strong>：MinHash に使用するトークンセットを構築します（例：テキストからのシングル、構造化データの場合は連結されたフィールドトークン）。</p></li>
<li><p><strong>MinHash シグネチャの生成</strong>：各チャンクまたはレコードに対して MinHash シグネチャを計算します。</p></li>
<li><p><strong>バイナリベクトルへの変換</strong>：シグネチャを、Milvus と互換性のあるバイナリベクトルに変換します。</p></li>
<li><p><strong>挿入前の検索</strong>：MinHash LSH インデックスを使用して、対象コレクション内で入力項目の近似重複を検索します。</p></li>
<li><p><strong>挿入および保存</strong>：一意のアイテムのみをコレクションに挿入します。これらは、将来の重複チェックのために検索可能になります。</p></li>
</ol>
<h2 id="Prerequisites" class="common-anchor-header">前提条件<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>MilvusでMinHash LSHを使用する前に、<strong>まずMinHash署名を</strong>生成する必要があります。これらのコンパクトなバイナリ署名は、集合間のジャッカード類似度を近似するものであり、Milvusにおける<code translate="no">MHJACCARD</code> ベースの検索に必須です。</p>
<div class="alert note">
<p><code translate="no">MINHASH_LSH</code> インデックス用のMinHashシグネチャは、次の2つの方法で準備できます。</p>
<ul>
<li><p>外部ツールを使用してシグネチャを独自に生成し、それらを BINARY_VECTOR フィールドに挿入する方法、または</p></li>
<li><p>組み込みの MinHash 関数を使用して、テキストから互換性のあるバイナリベクトルを自動的に生成する方法。MinHash 関数のエンドツーエンドのワークフローおよび設定オプションについては、「<a href="/docs/ja/minhash-function.md">MinHash 関数</a>」を参照してください。</p></li>
</ul>
</div>
<h3 id="Choose-a-method-to-generate-MinHash-signatures" class="common-anchor-header">MinHash 署名を生成する方法を選択する<button data-href="#Choose-a-method-to-generate-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>ワークロードに応じて、以下のいずれかを選択できます：</p>
<ul>
<li><p>簡便性を重視してPythonの <a href="https://ekzhu.github.io/datasketch/"><code translate="no">datasketch</code></a> を使用する（プロトタイピングに推奨）</p></li>
<li><p>大規模なデータセットには、分散ツール（Spark、Rayなど）を使用する</p></li>
<li><p>パフォーマンスの最適化が重要な場合は、カスタムロジック（NumPy、C++ など）を実装する</p></li>
</ul>
<p>このガイドでは、簡便さとMilvusの入力形式との互換性を考慮し、<code translate="no">datasketch</code> を使用します。</p>
<h3 id="Install-required-libraries" class="common-anchor-header">必要なライブラリをインストールする<button data-href="#Install-required-libraries" class="anchor-icon" translate="no">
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
    </button></h3><p>この例に必要なパッケージをインストールします：</p>
<pre><code translate="no" class="language-bash">pip install pymilvus datasketch numpy
<button class="copy-code-btn"></button></code></pre>
<h3 id="Generate-MinHash-signatures" class="common-anchor-header">MinHashシグネチャの生成<button data-href="#Generate-MinHash-signatures" class="anchor-icon" translate="no">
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
    </button></h3><p>256次元のMinHashシグネチャを生成します。各ハッシュ値は64ビット整数として表現されます。これは、<code translate="no">MINHASH_LSH</code> で想定されるベクトル形式に準拠しています。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

MINHASH_DIM = <span class="hljs-number">256</span>
HASH_BIT_WIDTH = <span class="hljs-number">64</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">generate_minhash_signature</span>(<span class="hljs-params">text, num_perm=MINHASH_DIM</span>) -&gt; <span class="hljs-built_in">bytes</span>:
    m = MinHash(num_perm=num_perm)
    <span class="hljs-keyword">for</span> token <span class="hljs-keyword">in</span> text.lower().split():
        m.update(token.encode(<span class="hljs-string">&quot;utf8&quot;</span>))
    <span class="hljs-keyword">return</span> m.hashvalues.astype(<span class="hljs-string">&#x27;&gt;u8&#x27;</span>).tobytes()  <span class="hljs-comment"># Returns 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<p>各シグネチャは 256 × 64 ビット = 2048 バイトです。このバイト文字列は、<code translate="no">BINARY_VECTOR</code> フィールドに直接挿入できます。Milvus で使用されるバイナリベクトルの詳細については、<a href="/docs/ja/binary-vector.md">「Binary Vector</a>」を参照してください。</p>
<h3 id="Optional-Prepare-raw-token-sets-for-refined-search" class="common-anchor-header">（オプション）生トークンセットの準備（絞り込み検索用）<button data-href="#Optional-Prepare-raw-token-sets-for-refined-search" class="anchor-icon" translate="no">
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
    </button></h3><p>デフォルトでは、Milvusは近似的な近傍を検索するためにMinHashシグネチャとLSHインデックスのみを使用します。これは高速ですが、誤検出が発生したり、類似度の高い結果が見落とされたりする可能性があります。</p>
<p><strong>正確なジャカード類似度</strong>を求める場合、Milvusでは元のトークンセットを使用する精緻化検索をサポートしています。これを有効にするには：</p>
<ul>
<li><p>トークンセットを独立した<code translate="no">VARCHAR</code> フィールドとして保存する</p></li>
<li><p><a href="/docs/ja/minhash-lsh.md#Build-index-parameters-and-create-collection">インデックス構築パラメータ</a>で<code translate="no">&quot;with_raw_data&quot;: True</code> を設定する</p></li>
<li><p><a href="/docs/ja/minhash-lsh.md#Perform-similarity-search">類似度検索を実行する</a>際に<code translate="no">&quot;mh_search_with_jaccard&quot;: True</code> を有効にする</p></li>
</ul>
<p><strong>トークンセットの抽出例</strong>：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">extract_token_set</span>(<span class="hljs-params">text: <span class="hljs-built_in">str</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    tokens = <span class="hljs-built_in">set</span>(text.lower().split())
    <span class="hljs-keyword">return</span> <span class="hljs-string">&quot; &quot;</span>.join(tokens)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Use-MinHash-LSH" class="common-anchor-header">MinHash LSHを使用する<button data-href="#Use-MinHash-LSH" class="anchor-icon" translate="no">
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
    </button></h2><p>MinHashベクトルと元のトークンセットの準備が整ったら、<code translate="no">MINHASH_LSH</code> を使用してMilvusでそれらを保存、インデックス作成、検索できます。</p>
<h3 id="Connect-to-your-cluster" class="common-anchor-header">クラスタに接続する<button data-href="#Connect-to-your-cluster" class="anchor-icon" translate="no">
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
    </button></h3><div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType
<span class="hljs-keyword">from</span> datasketch <span class="hljs-keyword">import</span> MinHash
<span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)  <span class="hljs-comment"># Update if your URI is different</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.InsertReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.SearchReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.request.data.BinaryVec;
<span class="hljs-keyword">import</span> io.milvus.v2.service.vector.response.SearchResp;
<span class="hljs-keyword">import</span> com.google.gson.Gson;
<span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> java.util.ArrayList;
<span class="hljs-keyword">import</span> java.util.Arrays;
<span class="hljs-keyword">import</span> java.util.List;
<span class="hljs-keyword">import</span> java.util.Collections;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;log&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/column&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()

client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">defer</span> client.Close(ctx)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;
<span class="hljs-keyword">use</span> std::collections::HashMap;

<span class="hljs-keyword">let</span> <span class="hljs-variable">config</span> = ConnectConfig::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>);
<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(&amp;config).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();

milvus::ConnectParam connect_param{<span class="hljs-string">&quot;http://localhost:19530&quot;</span>};
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(connect_param);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@zilliz/milvus2-sdk-node&#x27;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({ <span class="hljs-attr">address</span>: <span class="hljs-string">&#x27;http://localhost:19530&#x27;</span> });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-keyword">using</span> Milvus.Client.V2;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Types;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Collection;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dml;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Requests.Dql;
<span class="hljs-keyword">using</span> Milvus.Client.V2.Responses.Dql;

MilvusClientV2 client = <span class="hljs-keyword">new</span>(<span class="hljs-keyword">new</span> ConnectConfig
{
    Uri = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-comment">// Update if your URI is different</span>
    Username = <span class="hljs-string">&quot;root&quot;</span>,
    Password = <span class="hljs-string">&quot;Milvus&quot;</span>
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Define-collection-schema" class="common-anchor-header">コレクションスキーマの定義<button data-href="#Define-collection-schema" class="anchor-icon" translate="no">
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
    </button></h3><p>以下の方法でスキーマを定義します:</p>
<ul>
<li><p>主キー</p></li>
<li><p>MinHash 署名用の `<code translate="no">BINARY_VECTOR</code> ` フィールド</p></li>
<li><p>元のトークンセット用の<code translate="no">VARCHAR</code> フィールド（絞り込み検索が有効な場合）</p></li>
<li><p>オプションで、元のテキスト用の<code translate="no">document</code> フィールド</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">VECTOR_DIM = MINHASH_DIM * HASH_BIT_WIDTH  <span class="hljs-comment"># 256 × 64 = 16384 bits</span>

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BINARY_VECTOR, dim=VECTOR_DIM)
schema.add_field(<span class="hljs-string">&quot;token_set&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)  <span class="hljs-comment"># required for refinement</span>
schema.add_field(<span class="hljs-string">&quot;document&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">1000</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">int</span> <span class="hljs-variable">VECTOR_DIM</span> <span class="hljs-operator">=</span> <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder()
        .enableDynamicField(<span class="hljs-literal">false</span>)
        .build();
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;doc_id&quot;</span>).dataType(DataType.Int64).isPrimaryKey(<span class="hljs-literal">true</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).dataType(DataType.BinaryVector).dimension(VECTOR_DIM).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;token_set&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;document&quot;</span>).dataType(DataType.VarChar).maxLength(<span class="hljs-number">1000</span>).build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
schema := entity.NewSchema().
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;doc_id&quot;</span>).WithDataType(entity.FieldTypeInt64).WithIsPrimaryKey(<span class="hljs-literal">true</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;minhash_signature&quot;</span>).WithDataType(entity.FieldTypeBinaryVector).WithDim(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;token_set&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>)).
    WithField(entity.NewField().WithName(<span class="hljs-string">&quot;document&quot;</span>).WithDataType(entity.FieldTypeVarChar).WithMaxLength(<span class="hljs-number">1000</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = CollectionSchema::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">enable_dynamic_field</span>(<span class="hljs-literal">false</span>)
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;doc_id&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64).<span class="hljs-title function_ invoke__">primary_key</span>(<span class="hljs-literal">true</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::BinaryVector).<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">256</span> * <span class="hljs-number">64</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;token_set&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>))
    .<span class="hljs-title function_ invoke__">add_field</span>(FieldSchema::<span class="hljs-title function_ invoke__">new</span>().<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;document&quot;</span>).<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar).<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-type">const</span> <span class="hljs-type">int</span> VECTOR_DIM = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;  <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

milvus::CollectionSchemaPtr schema = std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;();
schema-&gt;<span class="hljs-built_in">AddField</span>({<span class="hljs-string">&quot;doc_id&quot;</span>, milvus::DataType::INT64, <span class="hljs-string">&quot;&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>});
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, milvus::DataType::BINARY_VECTOR).<span class="hljs-built_in">WithDimension</span>(VECTOR_DIM));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;token_set&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
schema-&gt;<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;document&quot;</span>, milvus::DataType::VARCHAR).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">1000</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-variable constant_">VECTOR_DIM</span> = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>; <span class="hljs-comment">// 256 × 64 = 16384 bits</span>

<span class="hljs-keyword">const</span> schema = [
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Int64</span>, <span class="hljs-attr">is_primary_key</span>: <span class="hljs-literal">true</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">BinaryVector</span>, <span class="hljs-attr">dim</span>: <span class="hljs-variable constant_">VECTOR_DIM</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;token_set&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
  { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;document&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">VarChar</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">1000</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// 256 × 64 = 16384 bits</span>
<span class="hljs-built_in">int</span> vectorDim = <span class="hljs-number">256</span> * <span class="hljs-number">64</span>;

CollectionSchema schema = <span class="hljs-keyword">new</span>()
{
    Fields =
    {
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;doc_id&quot;</span>, DataType.Int64, isPrimaryKey: <span class="hljs-literal">true</span>),
        <span class="hljs-keyword">new</span> FieldSchema(<span class="hljs-string">&quot;minhash_signature&quot;</span>, DataType.BinaryVector) { Dimension = vectorDim },
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-number">1000</span>), <span class="hljs-comment">// required for refinement</span>
        FieldSchema.CreateVarchar(<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-number">1000</span>)
    }
};
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">SCHEMA=<span class="hljs-string">&#x27;{
  &quot;autoId&quot;: false,
  &quot;enableDynamicField&quot;: false,
  &quot;fields&quot;: [
    {&quot;fieldName&quot;: &quot;doc_id&quot;, &quot;dataType&quot;: &quot;Int64&quot;, &quot;isPrimary&quot;: true},
    {&quot;fieldName&quot;: &quot;minhash_signature&quot;, &quot;dataType&quot;: &quot;BinaryVector&quot;, &quot;elementTypeParams&quot;: {&quot;dim&quot;: &quot;16384&quot;}},
    {&quot;fieldName&quot;: &quot;token_set&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}},
    {&quot;fieldName&quot;: &quot;document&quot;, &quot;dataType&quot;: &quot;VarChar&quot;, &quot;elementTypeParams&quot;: {&quot;max_length&quot;: &quot;1000&quot;}}
  ]
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Build-index-parameters-and-create-collection" class="common-anchor-header">インデックスパラメータの構築とコレクションの作成<button data-href="#Build-index-parameters-and-create-collection" class="anchor-icon" translate="no">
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
    </button></h3><p>ジャカード精緻化を有効にして<code translate="no">MINHASH_LSH</code> インデックスを構築する:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
    index_type=<span class="hljs-string">&quot;MINHASH_LSH&quot;</span>,
    metric_type=<span class="hljs-string">&quot;MHJACCARD&quot;</span>,
    params={
        <span class="hljs-string">&quot;mh_element_bit_width&quot;</span>: HASH_BIT_WIDTH,  <span class="hljs-comment"># Must match signature bit width</span>
        <span class="hljs-string">&quot;mh_lsh_band&quot;</span>: <span class="hljs-number">16</span>,                       <span class="hljs-comment"># Band count (256/16 = 16 hashes per band)</span>
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>                    <span class="hljs-comment"># Required for Jaccard refinement</span>
    }
)

client.create_collection(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema=schema, index_params=index_params)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .indexType(IndexParam.IndexType.MINHASH_LSH)
        .metricType(IndexParam.MetricType.MHJACCARD)
        .extraParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-number">64</span>);
            put(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-number">16</span>);
            put(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-literal">true</span>);
        }})
        .build();

client.createCollection(CreateCollectionReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .collectionSchema(schema)
        .indexParams(Collections.singletonList(indexParam))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">idx := index.NewMinHashLSHIndex(entity.MHJACCARD, <span class="hljs-number">16</span>).
    WithElementBitWidth(<span class="hljs-number">64</span>).
    WithRawData(<span class="hljs-literal">true</span>)

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, schema).
    WithIndexOptions(milvusclient.NewCreateIndexOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-string">&quot;minhash_signature&quot;</span>, idx)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">index_param</span> = IndexParam::<span class="hljs-title function_ invoke__">new</span>()
    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::MinhashLsh)
    .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
    .<span class="hljs-title function_ invoke__">extra_params</span>(HashMap::<span class="hljs-title function_ invoke__">from</span>([
        (<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;64&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;mh_lsh_band&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;16&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
        (<span class="hljs-string">&quot;with_raw_data&quot;</span>.<span class="hljs-title function_ invoke__">into</span>(), <span class="hljs-string">&quot;true&quot;</span>.<span class="hljs-title function_ invoke__">into</span>()),
    ]));

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">index_param</span>(index_param)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-function">milvus::IndexDesc <span class="hljs-title">index_vector</span><span class="hljs-params">(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::MINHASH_LSH, milvus::MetricType::MHJACCARD)</span></span>;
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>, <span class="hljs-string">&quot;64&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;mh_lsh_band&quot;</span>, <span class="hljs-string">&quot;16&quot;</span>);
index_vector.<span class="hljs-built_in">AddExtraParam</span>(<span class="hljs-string">&quot;with_raw_data&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>);

<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithCollectionSchema</span>(schema)
                                .<span class="hljs-built_in">AddIndex</span>(std::<span class="hljs-built_in">move</span>(index_vector)));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">fields</span>: schema,
  <span class="hljs-attr">index_params</span>: [{
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&#x27;MINHASH_LSH&#x27;</span>,
    <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
    <span class="hljs-attr">params</span>: { <span class="hljs-attr">mh_element_bit_width</span>: <span class="hljs-number">64</span>, <span class="hljs-attr">mh_lsh_band</span>: <span class="hljs-number">16</span>, <span class="hljs-attr">with_raw_data</span>: <span class="hljs-literal">true</span> },
  }],
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">IndexParam indexParam = <span class="hljs-keyword">new</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-string">&quot;vector_index&quot;</span>, IndexType.MinHashLsh, MetricType.MhJaccard)
{
    ExtraParams =
    {
        [<span class="hljs-string">&quot;mh_element_bit_width&quot;</span>] = <span class="hljs-number">64</span>, <span class="hljs-comment">// Must match signature bit width</span>
        [<span class="hljs-string">&quot;mh_lsh_band&quot;</span>] = <span class="hljs-number">16</span>,          <span class="hljs-comment">// Band count (256/16 = 16 hashes per band)</span>
        [<span class="hljs-string">&quot;with_raw_data&quot;</span>] = <span class="hljs-literal">true</span>       <span class="hljs-comment">// Required for Jaccard refinement</span>
    }
};

<span class="hljs-keyword">await</span> client.CreateCollectionAsync(<span class="hljs-keyword">new</span> CreateCollectionReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    Schema = schema,
    Indexes = [indexParam]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;schema\&quot;: <span class="hljs-variable">${SCHEMA}</span>,
    \&quot;indexParams\&quot;: [
        {
            \&quot;fieldName\&quot;: \&quot;minhash_signature\&quot;,
            \&quot;indexType\&quot;: \&quot;MINHASH_LSH\&quot;,
            \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
            \&quot;params\&quot;: {\&quot;mh_element_bit_width\&quot;: \&quot;64\&quot;, \&quot;mh_lsh_band\&quot;: \&quot;16\&quot;, \&quot;with_raw_data\&quot;: \&quot;true\&quot;}
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>インデックス構築パラメータの詳細については、「<a href="/docs/ja/minhash-lsh.md#Index-building-params">インデックス構築パラメータ</a>」を参照してください。</p>
<h3 id="Insert-data" class="common-anchor-header">データの挿入<button data-href="#Insert-data" class="anchor-icon" translate="no">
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
    </button></h3><p>各ドキュメントについて、以下を準備します:</p>
<ul>
<li><p>バイナリ形式のMinHash署名</p></li>
<li><p>シリアライズされたトークンセットの文字列</p></li>
<li><p>（オプション）元のテキスト</p></li>
</ul>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">documents = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
]

insert_data = []
<span class="hljs-keyword">for</span> i, doc <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(documents):
    sig = generate_minhash_signature(doc)
    token_str = extract_token_set(doc)
    insert_data.append({
        <span class="hljs-string">&quot;doc_id&quot;</span>: i,
        <span class="hljs-string">&quot;minhash_signature&quot;</span>: sig,
        <span class="hljs-string">&quot;token_set&quot;</span>: token_str,
        <span class="hljs-string">&quot;document&quot;</span>: doc
    })

client.insert(<span class="hljs-string">&quot;minhash_demo&quot;</span>, insert_data)
client.flush(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
String[] documents = {
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
String[] tokenSets = {
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
<span class="hljs-type">byte</span>[][] signatures = { signature0, signature1 };

<span class="hljs-type">Gson</span> <span class="hljs-variable">gson</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>();
List&lt;JsonObject&gt; rows = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
<span class="hljs-keyword">for</span> (<span class="hljs-type">int</span> <span class="hljs-variable">i</span> <span class="hljs-operator">=</span> <span class="hljs-number">0</span>; i &lt; documents.length; i++) {
    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">row</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
    row.addProperty(<span class="hljs-string">&quot;doc_id&quot;</span>, i);
    row.add(<span class="hljs-string">&quot;minhash_signature&quot;</span>, gson.toJsonTree(signatures[i]));
    row.addProperty(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets[i]);
    row.addProperty(<span class="hljs-string">&quot;document&quot;</span>, documents[i]);
    rows.add(row);
}

client.insert(InsertReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .data(rows)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
documents := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
}
tokenSets := []<span class="hljs-type">string</span>{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
}
signatures := [][]<span class="hljs-type">byte</span>{signature0, signature1}

result, err := client.Insert(ctx, milvusclient.NewColumnBasedInsertOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>).
    WithInt64Column(<span class="hljs-string">&quot;doc_id&quot;</span>, []<span class="hljs-type">int64</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>}).
    WithColumns(
        column.NewColumnBinaryVector(<span class="hljs-string">&quot;minhash_signature&quot;</span>, <span class="hljs-number">16384</span>, signatures),
        column.NewColumnVarChar(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        column.NewColumnVarChar(<span class="hljs-string">&quot;document&quot;</span>, documents),
    ))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
log.Println(<span class="hljs-string">&quot;insert count:&quot;</span>, result.InsertCount)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">documents</span> = [
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">token_sets</span> = [
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>,
];
<span class="hljs-keyword">let</span> <span class="hljs-variable">signatures</span>: [<span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt;; <span class="hljs-number">2</span>] = [signature0, signature1];

<span class="hljs-keyword">for</span> <span class="hljs-variable">i</span> <span class="hljs-keyword">in</span> <span class="hljs-number">0</span>..documents.<span class="hljs-title function_ invoke__">len</span>() {
    client
        .<span class="hljs-title function_ invoke__">insert</span>(
            InsertRequest::<span class="hljs-title function_ invoke__">builder</span>()
                .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                .<span class="hljs-title function_ invoke__">row</span>(json!({
                    <span class="hljs-string">&quot;doc_id&quot;</span>: i,
                    <span class="hljs-string">&quot;minhash_signature&quot;</span>: signatures[i],
                    <span class="hljs-string">&quot;token_set&quot;</span>: token_sets[i],
                    <span class="hljs-string">&quot;document&quot;</span>: documents[i],
                }))
                .<span class="hljs-title function_ invoke__">build</span>()?,
        )
        .<span class="hljs-keyword">await</span>?;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
std::vector&lt;std::vector&lt;<span class="hljs-type">uint8_t</span>&gt;&gt; signatures = {signature0, signature1};

milvus::EntityRows data = {
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">0</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">0</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>}},
    {{<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-number">1</span>}, {<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures[<span class="hljs-number">1</span>]},
     {<span class="hljs-string">&quot;token_set&quot;</span>, <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>},
     {<span class="hljs-string">&quot;document&quot;</span>, <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>}},
};

milvus::InsertResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Insert</span>(milvus::<span class="hljs-built_in">InsertRequest</span>()
                                .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                                .<span class="hljs-built_in">WithRowsData</span>(std::<span class="hljs-built_in">move</span>(data)),
                             response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-keyword">const</span> documents = [
  <span class="hljs-string">&#x27;machine learning algorithms process data automatically&#x27;</span>,
  <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> tokenSets = [
  <span class="hljs-string">&#x27;automatically learning data machine algorithms process&#x27;</span>,
  <span class="hljs-string">&#x27;learning uses deep neural networks to model patterns&#x27;</span>,
];
<span class="hljs-keyword">const</span> signatures = [signature0, signature1]; <span class="hljs-comment">// Buffer(2048) each</span>

<span class="hljs-keyword">const</span> rows = documents.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">doc, i</span>) =&gt;</span> ({
  <span class="hljs-attr">doc_id</span>: i,
  <span class="hljs-attr">minhash_signature</span>: signatures[i],
  <span class="hljs-attr">token_set</span>: tokenSets[i],
  <span class="hljs-attr">document</span>: doc,
}));

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">insert</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: rows,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch.</span>
<span class="hljs-comment">// `signatures[i]` corresponds to `documents[i]`.</span>
<span class="hljs-built_in">string</span>[] documents =
{
    <span class="hljs-string">&quot;machine learning algorithms process data automatically&quot;</span>,
    <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
};
<span class="hljs-built_in">string</span>[] tokenSets =
{
    <span class="hljs-string">&quot;automatically learning data machine algorithms process&quot;</span>,
    <span class="hljs-string">&quot;learning uses deep neural networks to model patterns&quot;</span>
};
ReadOnlyMemory&lt;<span class="hljs-built_in">byte</span>&gt;[] signatures = { signature0, signature1 }; <span class="hljs-comment">// 2048 bytes each</span>

<span class="hljs-keyword">await</span> client.InsertAsync(<span class="hljs-keyword">new</span> InsertReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    ColumnsData =
    [
        FieldData.Create(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-keyword">new</span> <span class="hljs-built_in">long</span>[] { <span class="hljs-number">0</span>, <span class="hljs-number">1</span> }),
        <span class="hljs-keyword">new</span> BinaryVectorFieldData(<span class="hljs-string">&quot;minhash_signature&quot;</span>, signatures),
        FieldData.Create(<span class="hljs-string">&quot;token_set&quot;</span>, tokenSets),
        FieldData.Create(<span class="hljs-string">&quot;document&quot;</span>, documents)
    ]
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signatures (2048 bytes each) generated externally, e.g. via datasketch,</span>
<span class="hljs-comment"># and base64-encoded for the REST insert.</span>
SIGNATURE_0=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>
SIGNATURE_1=<span class="hljs-string">&quot;&lt;base64 of the 2048-byte MinHash signature&gt;&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/insert&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [
        {
            \&quot;doc_id\&quot;: 0,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_0}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;automatically learning data machine algorithms process\&quot;,
            \&quot;document\&quot;: \&quot;machine learning algorithms process data automatically\&quot;
        },
        {
            \&quot;doc_id\&quot;: 1,
            \&quot;minhash_signature\&quot;: \&quot;<span class="hljs-variable">${SIGNATURE_1}</span>\&quot;,
            \&quot;token_set\&quot;: \&quot;learning uses deep neural networks to model patterns\&quot;,
            \&quot;document\&quot;: \&quot;deep learning uses neural networks to model patterns\&quot;
        }
    ]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Perform-similarity-search" class="common-anchor-header">類似度検索を実行する<button data-href="#Perform-similarity-search" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvusは、MinHash LSHを使用した2つの類似性検索モードをサポートしています：</p>
<ul>
<li><p><strong>近似検索</strong>— MinHashシグネチャとLSHのみを使用し、高速ですが確率的な結果が得られます。</p></li>
<li><p><strong>精密検索</strong>— 精度を高めるため、元のトークンセットを用いてジャッカード類似度を再計算します。</p></li>
</ul>
<h4 id="51-Prepare-the-query" class="common-anchor-header">5.1 クエリの準備</h4><p>類似性検索を実行するには、クエリ文書に対してMinHashシグネチャを生成します。このシグネチャは、データ挿入時に使用されたものと同じ次元およびエンコード形式と一致している必要があります。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
query_sig = generate_minhash_signature(query_text)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">String</span> <span class="hljs-variable">queryText</span> <span class="hljs-operator">=</span> <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-type">byte</span>[] querySignature = querySignatureBytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">queryText := <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
querySignature := querySignatureBytes
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">query_text</span> = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">query_signature</span>: <span class="hljs-type">Vec</span>&lt;<span class="hljs-type">u8</span>&gt; = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">std::string query_text = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
std::vector&lt;<span class="hljs-type">uint8_t</span>&gt; query_signature = query_signature_bytes;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> queryText = <span class="hljs-string">&#x27;deep learning uses neural networks to model patterns&#x27;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-keyword">const</span> querySignature = querySignatureBytes; <span class="hljs-comment">// Buffer(2048)</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-built_in">string</span> queryText = <span class="hljs-string">&quot;deep learning uses neural networks to model patterns&quot;</span>;
<span class="hljs-comment">// MinHash signature of the query text, generated externally (e.g., via datasketch).</span>
<span class="hljs-built_in">byte</span>[] querySignature = querySignatureBytes; <span class="hljs-comment">// 2048 bytes</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># MinHash signature of the query text, generated externally (e.g., via datasketch),</span>
<span class="hljs-comment"># and base64-encoded for the REST search request.</span>
QUERY_SIGNATURE=<span class="hljs-string">&quot;&lt;base64 of the query MinHash signature&gt;&quot;</span>

<span class="hljs-comment"># Load the collection before searching (REST does not auto-load).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/load&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--data <span class="hljs-string">&#x27;{&quot;collectionName&quot;: &quot;minhash_demo&quot;}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="52-Approximate-search-LSH-only" class="common-anchor-header">5.2 近似検索（LSHのみ）</h4><p>これは高速でスケーラブルですが、類似度の高い結果を見逃したり、誤検出が含まれたりする可能性があります：</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params={</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {}</span>
<span class="highlighted-comment-line">}</span>

approx_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(approx_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">approxResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(Collections.emptyMap())
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : approxResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithAnnParam(index.NewMinHashLSHAnnParam()).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-keyword">let</span> <span class="hljs-variable">sim</span> = entity.<span class="hljs-title function_ invoke__">get</span>(<span class="hljs-string">&quot;distance&quot;</span>).<span class="hljs-title function_ invoke__">unwrap_or_default</span>();
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
<span class="hljs-keyword">const</span> approx_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {},
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> approx_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    BinaryVectors = [querySignature],
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = <span class="hljs-keyword">new</span> SearchParameters
    {
        OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
    }
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Approximate search (LSH-only): uses only MinHash signatures and LSH.</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="53-Refined-search-recommended-for-accuracy" class="common-anchor-header">5.3 精密検索（精度重視の場合に推奨）：</h4><p>Milvusに保存されている元のトークンセットを使用して、正確なジャッカード比較を行うことができます。処理速度は若干遅くなりますが、品質が重視されるタスクには推奨されます：</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params = {</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;MHJACCARD&quot;</span>,</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>: <span class="hljs-literal">True</span>,  <span class="hljs-comment"># Enable real Jaccard computation</span></span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;refine_k&quot;</span>: <span class="hljs-number">5</span>                    <span class="hljs-comment"># Refine top 5 candidates</span></span>
<span class="highlighted-comment-line">    }</span>
<span class="highlighted-comment-line">}</span>

refined_results = client.search(
    collection_name=<span class="hljs-string">&quot;minhash_demo&quot;</span>,
    data=[query_sig],
    anns_field=<span class="hljs-string">&quot;minhash_signature&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>],
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>
)

<span class="hljs-keyword">for</span> i, hit <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(refined_results[<span class="hljs-number">0</span>]):
    sim = hit[<span class="hljs-string">&#x27;distance&#x27;</span>]
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;<span class="hljs-subst">{i+<span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{sim:<span class="hljs-number">.3</span>f}</span> | <span class="hljs-subst">{hit[<span class="hljs-string">&#x27;entity&#x27;</span>][<span class="hljs-string">&#x27;document&#x27;</span>]}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-type">SearchResp</span> <span class="hljs-variable">refinedResp</span> <span class="hljs-operator">=</span> client.search(SearchReq.builder()
        .collectionName(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
        .annsField(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
        .data(Collections.singletonList(<span class="hljs-keyword">new</span> <span class="hljs-title class_">BinaryVec</span>(querySignature)))
        .metricType(IndexParam.MetricType.MHJACCARD)
        .searchParams(<span class="hljs-keyword">new</span> <span class="hljs-title class_">java</span>.util.HashMap&lt;String, Object&gt;() {{
            put(<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-literal">true</span>);
            put(<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-number">5</span>);
        }})
        .limit(<span class="hljs-number">3</span>)
        .outputFields(Arrays.asList(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
        .build());

<span class="hljs-keyword">for</span> (SearchResp.SearchResult hit : refinedResp.getSearchResults().get(<span class="hljs-number">0</span>)) {
    <span class="hljs-type">double</span> <span class="hljs-variable">sim</span> <span class="hljs-operator">=</span> hit.getScore();
    System.out.printf(<span class="hljs-string">&quot;Similarity: %.3f | %s%n&quot;</span>, sim, hit.getEntity().get(<span class="hljs-string">&quot;document&quot;</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
resultSets, err := client.Search(ctx, milvusclient.NewSearchOption(<span class="hljs-string">&quot;minhash_demo&quot;</span>, <span class="hljs-number">3</span>, []entity.Vector{entity.BinaryVector(querySignature)}).
    WithANNSField(<span class="hljs-string">&quot;minhash_signature&quot;</span>).
    WithSearchParam(<span class="hljs-string">&quot;params&quot;</span>, <span class="hljs-string">`{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}`</span>).
    WithOutputFields(<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    log.Fatal(err)
}
<span class="hljs-keyword">for</span> _, resultSet := <span class="hljs-keyword">range</span> resultSets {
    docCol := resultSet.GetColumn(<span class="hljs-string">&quot;document&quot;</span>)
    <span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; resultSet.ResultCount; i++ {
        doc, _ := docCol.GetAsString(i)
        log.Printf(<span class="hljs-string">&quot;Similarity: %.3f | %s&quot;</span>, resultSet.Scores[i], doc)
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">let</span> <span class="hljs-keyword">mut </span><span class="hljs-variable">extra_params</span> = std::collections::HashMap::<span class="hljs-title function_ invoke__">new</span>();
extra_params.<span class="hljs-title function_ invoke__">insert</span>(<span class="hljs-string">&quot;params&quot;</span>.<span class="hljs-title function_ invoke__">to_string</span>(), <span class="hljs-string">r#&quot;{&quot;mh_search_with_jaccard&quot;:true,&quot;refine_k&quot;:5}&quot;#</span>.<span class="hljs-title function_ invoke__">to_string</span>());

<span class="hljs-keyword">let</span> <span class="hljs-variable">response</span> = client
    .<span class="hljs-title function_ invoke__">search</span>(
        SearchRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
            .<span class="hljs-title function_ invoke__">vector_field</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
            .<span class="hljs-title function_ invoke__">vectors</span>(SearchVectors::<span class="hljs-title function_ invoke__">Binary</span>(<span class="hljs-built_in">vec!</span>[query_signature]))
            .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::MhJaccard)
            .<span class="hljs-title function_ invoke__">limit</span>(<span class="hljs-number">3</span>)
            .<span class="hljs-title function_ invoke__">output_fields</span>([<span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span>])
            .<span class="hljs-title function_ invoke__">extra_params</span>(extra_params)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;

<span class="hljs-keyword">for</span> <span class="hljs-variable">result</span> <span class="hljs-keyword">in</span> response.<span class="hljs-title function_ invoke__">results</span>() {
    <span class="hljs-keyword">for</span> <span class="hljs-variable">row</span> <span class="hljs-keyword">in</span> result.<span class="hljs-title function_ invoke__">rows</span>()? {
        <span class="hljs-keyword">let</span> <span class="hljs-variable">entity</span> = row.<span class="hljs-title function_ invoke__">to_entity_row</span>()?;
        <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;{:?}&quot;</span>, entity);
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">auto</span> request = milvus::<span class="hljs-built_in">SearchRequest</span>()
                    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;minhash_demo&quot;</span>)
                    .<span class="hljs-built_in">WithAnnsField</span>(<span class="hljs-string">&quot;minhash_signature&quot;</span>)
                    .<span class="hljs-built_in">WithMetricType</span>(milvus::MetricType::MHJACCARD)
                    .<span class="hljs-built_in">WithExtraParams</span>({{<span class="hljs-string">&quot;mh_search_with_jaccard&quot;</span>, <span class="hljs-string">&quot;true&quot;</span>}, {<span class="hljs-string">&quot;refine_k&quot;</span>, <span class="hljs-string">&quot;5&quot;</span>}})
                    .<span class="hljs-built_in">WithLimit</span>(<span class="hljs-number">3</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;doc_id&quot;</span>)
                    .<span class="hljs-built_in">AddOutputField</span>(<span class="hljs-string">&quot;document&quot;</span>)
                    .<span class="hljs-built_in">AddBinaryVector</span>(query_signature);

milvus::SearchResponse response;
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Search</span>(request, response);
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}

<span class="hljs-keyword">auto</span> search_results = response.<span class="hljs-built_in">Results</span>();
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">auto</span>&amp; result : search_results.<span class="hljs-built_in">Results</span>()) {
    milvus::EntityRows rows;
    status = result.<span class="hljs-built_in">OutputRows</span>(rows);
    <span class="hljs-keyword">for</span> (<span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; row : rows) {
        std::cout &lt;&lt; row &lt;&lt; std::endl;
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-keyword">const</span> refined_results = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">search</span>({
  <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;minhash_demo&#x27;</span>,
  <span class="hljs-attr">data</span>: [querySignature],
  <span class="hljs-attr">anns_field</span>: <span class="hljs-string">&#x27;minhash_signature&#x27;</span>,
  <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&#x27;MHJACCARD&#x27;</span>,
  <span class="hljs-attr">params</span>: {
    <span class="hljs-attr">mh_search_with_jaccard</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">refine_k</span>: <span class="hljs-number">5</span>,
  },
  <span class="hljs-attr">limit</span>: <span class="hljs-number">3</span>,
  <span class="hljs-attr">output_fields</span>: [<span class="hljs-string">&#x27;doc_id&#x27;</span>, <span class="hljs-string">&#x27;document&#x27;</span>],
  <span class="hljs-attr">consistency_level</span>: <span class="hljs-string">&#x27;Strong&#x27;</span>,
});
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> hit <span class="hljs-keyword">of</span> refined_results.<span class="hljs-property">results</span>) {
  <span class="hljs-keyword">const</span> sim = hit.<span class="hljs-property">score</span>;
  <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`Similarity: <span class="hljs-subst">${sim.toFixed(<span class="hljs-number">3</span>)}</span> | <span class="hljs-subst">${hit.<span class="hljs-variable language_">document</span>}</span>`</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Refined search: re-computes the exact Jaccard similarity on the candidates.</span>
<span class="hljs-comment">// The JSON search params are passed under the &quot;params&quot; key (mirrors the Go SDK).</span>
<span class="hljs-keyword">var</span> searchParams = <span class="hljs-keyword">new</span> SearchParameters
{
    OutputFields = { <span class="hljs-string">&quot;doc_id&quot;</span>, <span class="hljs-string">&quot;document&quot;</span> }
};
searchParams.ExtraParameters[<span class="hljs-string">&quot;params&quot;</span>] = <span class="hljs-string">&quot;{\&quot;mh_search_with_jaccard\&quot;:true,\&quot;refine_k\&quot;:5}&quot;</span>;

SearchResp resp = <span class="hljs-keyword">await</span> client.SearchAsync(<span class="hljs-keyword">new</span> SearchReq
{
    CollectionName = <span class="hljs-string">&quot;minhash_demo&quot;</span>,
    BinaryVectors = [querySignature],
    VectorFieldName = <span class="hljs-string">&quot;minhash_signature&quot;</span>,
    MetricType = MetricType.MhJaccard,
    Limit = <span class="hljs-number">3</span>,
    Parameters = searchParams
});

<span class="hljs-keyword">for</span> (<span class="hljs-built_in">int</span> i = <span class="hljs-number">0</span>; i &lt; resp.Scores.Count; i++)
{
    Console.WriteLine(<span class="hljs-string">$&quot;<span class="hljs-subst">{i + <span class="hljs-number">1</span>}</span>. Similarity: <span class="hljs-subst">{resp.Scores[i]:F3}</span>&quot;</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># The REST API accepts only numeric values in search `params`, so the boolean</span>
<span class="hljs-comment"># `mh_search_with_jaccard` cannot be expressed. Use the approximate LSH search</span>
<span class="hljs-comment"># (refined Jaccard search is available via the SDKs).</span>
curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/entities/search&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
--header <span class="hljs-string">&quot;Request-Timeout: 10&quot;</span> \
--data <span class="hljs-string">&quot;{
    \&quot;collectionName\&quot;: \&quot;minhash_demo\&quot;,
    \&quot;data\&quot;: [\&quot;<span class="hljs-variable">${QUERY_SIGNATURE}</span>\&quot;],
    \&quot;annsField\&quot;: \&quot;minhash_signature\&quot;,
    \&quot;metricType\&quot;: \&quot;MHJACCARD\&quot;,
    \&quot;limit\&quot;: 3,
    \&quot;outputFields\&quot;: [\&quot;doc_id\&quot;, \&quot;document\&quot;]
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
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
    </button></h2><p>このセクションでは、インデックスの構築およびインデックスに対する検索の実行に使用されるパラメータの概要を説明します。</p>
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
    </button></h3><p>以下の表は、<code translate="no">params</code> で<a href="/docs/ja/minhash-lsh.md#Build-index-parameters-and-create-collection">インデックスを構築する</a>際に設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_element_bit_width</code></p></td>
     <td><p>MinHash 署名における各ハッシュ値のビット幅。8 で割り切れる値でなければなりません。</p></td>
     <td><p>8、16、32、64</p></td>
     <td><p>パフォーマンスと精度のバランスをとるには、<code translate="no">32</code> を使用してください。大規模なデータセットでより高い精度を得るには、<code translate="no">64</code> を使用してください。許容できる精度の低下を伴いながらもメモリを節約するには、<code translate="no">16</code> を使用してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_band</code></p></td>
     <td><p>LSH 用の MinHash 署名を分割するバンド数。リコールとパフォーマンスのトレードオフを制御します。</p></td>
     <td><p>[1,<em>署名長</em>]</p></td>
     <td><p>128次元のシグネチャの場合：最初は32バンド（1バンドあたり4値）から始めます。リコール率を高めるには64に増やし、パフォーマンスを向上させるには16に減らします。シグネチャの長さを均等に分割する必要があります。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_code_in_mem</code></p></td>
     <td><p>LSHハッシュコードを匿名メモリ（<code translate="no">true</code> ）に格納するか、メモリマッピング（<code translate="no">false</code> ）を使用するかを指定します。</p></td>
     <td><p>true, false</p></td>
     <td><p>大規模なデータセット（100万セット以上）では、メモリ使用量を削減するために<code translate="no">false</code> を使用します。検索速度を最大限に高める必要がある小規模なデータセットでは、<code translate="no">true</code> を使用します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_shared_bloom_filter</code></p></td>
     <td><p>すべての LSH バンドが、バンドごとに 1 つのブルームフィルタ (<code translate="no">false</code>) を使用するのではなく、1 つのブルームフィルタ (<code translate="no">true</code>) を共有するかどうか。1 つのフィルタを共有すると、ブルームフィルタが使用するメモリはバンド数に比例して削減されます。インデックスの読み込み時に有効になります。</p></td>
     <td><p>true、false</p><p><strong>デフォルト値</strong>：<code translate="no">false</code></p></td>
     <td><p>バンド数の多い大規模なデータセットでは、<code translate="no">true</code> に設定して、ブルームフィルタが使用するメモリを削減します。小規模なデータセットでは、検索のオーバーヘッドを抑えるために、デフォルトの<code translate="no">false</code> を維持してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_aligned_block_size</code></p></td>
     <td><p>インデックスファイルの書き込み時に、LSHバンドデータを整理するために使用されるブロックサイズ（バイト単位）。インデックスのディスク上のデータ形式を決定します。</p></td>
     <td><p>[4096,<em>int_max</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">4096</code></p></td>
     <td><p>デフォルト値の<code translate="no">4096</code> を維持してください。これにより、インデックスファイルが4 KBのストレージページサイズにアラインされます。より大きな値を設定すると、インデックスファイルのサイズが大きくなる代わりに、部分ページ読み取りが減少する可能性があります。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>精緻化のために、LSHコードとともに元のMinHashシグネチャを保存するかどうか。</p></td>
     <td><p>true, false</p></td>
     <td><p>高精度が求められ、ストレージコストが許容範囲内である場合は、<code translate="no">true</code> を使用します。精度をわずかに犠牲にしてストレージのオーバーヘッドを最小限に抑えるには、<code translate="no">false</code> を使用します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_bloom_false_positive_prob</code></p></td>
     <td><p>LSHバケットの最適化に使用されるブルームフィルタの誤検知確率。</p></td>
     <td><p>[0.0, 1.0]</p><p><strong>デフォルト値</strong>：<code translate="no">0.01</code></p></td>
     <td><p>メモリ使用量と精度のバランスをとるには、<code translate="no">0.01</code> を使用してください。値を小さくする（<code translate="no">0.001</code> ）と誤検知は減少しますが、メモリ使用量が増加します。値を大きくする（<code translate="no">0.05</code> ）とメモリを節約できますが、精度が低下する可能性があります。</p></td>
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
    </button></h3><p>以下の表は、<a href="/docs/ja/minhash-lsh.md#Perform-similarity-search">インデックスを検索する</a>際に<code translate="no">search_params.params</code> で設定可能なパラメータの一覧です。</p>
<table>
   <tr>
     <th><p>パラメータ</p></th>
     <th><p>説明</p></th>
     <th><p>値の範囲</p></th>
     <th><p>チューニングの推奨事項</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">mh_search_with_jaccard</code></p></td>
     <td><p>絞り込みの対象となる候補結果に対して、ジャカード類似度の厳密な計算を実行するかどうか。</p></td>
     <td><p>true、false</p></td>
     <td><p>高精度が要求されるアプリケーション（重複排除など）では、<code translate="no">true</code> を使用してください。わずかな精度の低下が許容できる場合は、より高速な近似検索を行うために<code translate="no">false</code> を使用してください。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>ジャカード精緻化の前に取得する候補の数。<code translate="no">mh_search_with_jaccard</code> が<code translate="no">true</code> の場合にのみ有効です。</p></td>
     <td><p>[1,<em>int_max</em>]</p><p><strong>デフォルト値</strong>：<code translate="no">1</code></p></td>
     <td><p>リコールとパフォーマンスのバランスを最適化するには、目標とする<em>top_k</em>の 2～5 倍に設定してください。値を大きくするとリコールは向上しますが、計算コストも増加します。</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">mh_lsh_batch_search</code></p></td>
     <td><p>複数のクエリを同時に処理するためのバッチ最適化を有効にするかどうか。</p></td>
     <td><p>true, false</p></td>
     <td><p>複数のクエリを同時に検索する場合は、スループットを向上させるために `<code translate="no">true</code> ` を使用してください。単一のクエリの場合、メモリのオーバーヘッドを削減するために `<code translate="no">false</code> ` を使用してください。</p></td>
   </tr>
</table>
