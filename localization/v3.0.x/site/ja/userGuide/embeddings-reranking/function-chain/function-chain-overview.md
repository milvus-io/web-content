---
id: function-chain-overview.md
title: 関数チェーンの概要Compatible with Milvus 3.0.0+
summary: >-
  Function
  Chainが、検索およびハイブリッド検索において、L0、L1、L2にわたる順序付きかつステージを意識した再ランク付けパイプラインをどのように定義しているかについて解説します。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">関数チェーンの概要<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>ファンクションチェーンは、Milvus検索および<a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>によって生成された候補に対して、リクエストごとに順序付けられた再ランク付けパイプラインを定義します。各操作は、同じチェーン内の前の段階で生成された値を利用できるため、多段階の融合、スコアリング、順序付け、および候補の絞り込みポリシーを明示的に表現することができます。</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">ファンクションチェーンが存在する理由<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>コンテンツ検索アプリケーションを例に考えてみましょう。ベクトル検索は記事のセマンティック類似度に基づいてランク付けを行いますが、類似度だけではランキングポリシー全体を反映することはほとんどありません。このアプリケーションでは、最新の記事や、読者に人気のあるコンテンツを優先する必要があるかもしれません。</p>
<p>このランキングポリシーは単一の計算では成り立ちません。各ステップは、それ以前のステップで生成された値に依存しているからです。ファンクションチェーンは、この依存関係を順序付けられたパイプラインとしてモデル化します：</p>
<ol>
<li>各記事の公開日時を「新しさスコア」に変換する。</li>
<li>ベクトル類似度、新しさ、正規化された人気度を組み合わせて、1つのランキングスコアを算出する。</li>
<li>統合スコアに基づいて候補を並べ替える。</li>
<li>上位の候補を保持する。</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">ファンクションチェーンの仕組み<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>関数チェーンは、順序付けられた一連の<strong>演算子</strong>（値の計算（<code translate="no">map</code> ）、ヒットの並べ替え（<code translate="no">sort</code> ）、結果の絞り込み（<code translate="no">limit</code> ）、ハイブリッドサブ検索の統合（<code translate="no">merge</code> ）など、候補セットを変換する個々のステップ）を通じて検索候補を処理します。 以下の記事検索の例では、入力から各演算子を経て、最終的な検索レスポンスに至るまでの単一のチェーンを追跡しています。</p>
<h3 id="Inputs" class="common-anchor-header">入力<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>どの演算子が実行される前にも、ベクトル検索はクエリベクトルを保存された<code translate="no">embedding</code> フィールドと照合し、初期の候補セットを生成します。以下の図は、コレクションのフィールドとベクトル検索からの値がチェーンにどのように取り込まれるかを示しています：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>関数チェーンに入力される候補</span>
  
 </span></p>
<p>各候補は、以下の3つのカテゴリの値とともにチェーンに入力されます：</p>
<ul>
<li><strong>システムフィールド</strong>：Milvusは、<code translate="no">$id</code> に主キー（読み取り専用）を、<code translate="no">$score</code> にベクトル検索の初期結果（読み取り・書き込み可能）を提供します。</li>
<li><strong>コレクション入力フィールド</strong>：Milvusは、チェーンの式で参照されるコレクションフィールド（ここでは<code translate="no">published_at</code> および<code translate="no">popularity</code> ）を自動的に取得します。</li>
<li><strong>派生シグナル</strong>：<code translate="no">published_at</code> は、比較可能なランキングシグナルではなく絶対時間を表す<code translate="no">TIMESTAMPTZ</code> の値であるため、チェーンはこの値を数値スコアに変換します。対照的に、<code translate="no">popularity</code> には、<code translate="no">[0, 1]</code> で正規化された、値が大きいほど良い事前計算済みのスコアがすでに格納されているため、チェーンはこれを直接使用します。</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">ステップごとの実行<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>各オペレータは候補セットを変換し、更新された候補を次のオペレータに渡します。この図は、4つのオペレータを通過する同じ5つの候補の経路を示しています：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>map、sort、limit を通る候補の段階的な流れ</span>
  
 </span></p>
<p>チェーンは候補を順に処理します：</p>
<ol>
<li><strong> <code translate="no">freshness</code> の導出</strong>：最初の<code translate="no">map</code> オペレータは、<code translate="no">published_at</code> に対して減衰式を評価し、最新性スコアを<code translate="no">freshness</code> という名の中間変数に書き込みます。中間変数はリクエストの実行中にのみ存在します。</li>
<li><strong> <code translate="no">$score</code> の書き換え</strong>：2番目の<code translate="no">map</code> 演算子は、重み付けされた組み合わせ（<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> ）を計算し、その結果を<code translate="no">$score</code> に書き戻します。<code translate="no">$score</code> を更新すると、候補の順序や個数を変更することなく、候補のスコアが変更されます。</li>
<li><strong>候補のソート</strong>：<code translate="no">sort</code> 演算子は、書き換えられた<code translate="no">$score</code> を降順で並べ替え、<code translate="no">$id</code> を昇順で使用して、決定論的な同点処理を行います。</li>
<li><strong>上位の候補を保持する</strong>：<code translate="no">limit(3)</code> 演算子は、上位3つの候補をその順序のまま保持し、残りを削除します。</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>入力を結合する前に、シグナルの向きとスケールを確認してください。</strong>重み付き結合では、生入力値を正規化せずに、指定した重みを直接適用します<strong>。</strong> <code translate="no">$score</code> をビジネスシグナルと結合する前に、すべてのシグナルが同じ方向を指し、比較可能な範囲をカバーしていることを確認してください。たとえば、すべてのデータセットにおいて、<code translate="no">COSINE</code> のスコアが<code translate="no">[0, 1]</code> の範囲内に収まるとは限りません。距離および類似度スコアの意味論については、<a href="/docs/ja/metric.md">「メトリックタイプ」</a>を参照してください。</p>
</blockquote>
</div>
<p>検索リクエストに複数のクエリベクトルが含まれている場合、Milvusは各クエリベクトルの候補に対してチェーンを個別に適用します。</p>
<h3 id="What-the-search-returns" class="common-anchor-header">検索の結果<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>関数チェーンは、検索レスポンスに表示されるコレクションフィールドを変更することはなく、保存されたエンティティを修正することもありません。以下の図は、<code translate="no">output_fields=[&quot;title&quot;]</code> を使用した記事の例を用いて、この分離関係を示しています：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>関数チェーンの入力と検索レスポンスの出力プロジェクションの</span> </span>比較<span class="img-wrapper">
  
 </span></p>
<ul>
<li><strong>ランキングの入力データは内部的に取得されます</strong>。チェーン式が<code translate="no">published_at</code> および<code translate="no">popularity</code> を参照しているため、Milvusはこれらを読み取りますが、レスポンスには追加しません。</li>
<li><strong>中間変数は内部に留まります</strong>：<code translate="no">freshness</code> のような値は、チェーンの実行中にのみ存在し、<code translate="no">output_fields</code> には決して現れません。</li>
<li><strong>レスポンスフィールドは<code translate="no">output_fields</code> によって制御されます</strong>。返される各ヒットには、その ID、最終スコア、および<code translate="no">output_fields</code> で要求されたコレクションフィールド（ここでは<code translate="no">title</code> ）のみが含まれます。アプリケーションでそれらの返却が必要な場合にのみ、<code translate="no">published_at</code> または<code translate="no">popularity</code> を<code translate="no">output_fields</code> に含めてください。</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">ステージの選択：L0、L1、およびL2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>すべての<code translate="no">FunctionChain</code> は、実行ステージ（<code translate="no">L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 、または<code translate="no">L2_RERANK</code> ）を宣言します。Milvusでは、検索はQueryNodeとProxyにわたってステージごとに実行されます。各QueryNodeは、読み込まれたセグメントを検索して結果を結合し、Proxyは参加しているすべてのQueryNodeからの結果を結合してから応答を返します。</p>
<p>図は、そのフローにおいてこれら3つの段階がどこに位置するかを示しています。QueryNode × Nは参加しているQueryNodeを表し、Proxyは独立したコンポーネントです：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>QueryNodeおよびProxyにわたる関数チェーンの実行段階</span>
  
 </span></p>
<p>ランキングポリシーに必要な候補範囲と機能に合致する段階を選択してください：</p>
<table>
<thead>
<tr><th style="text-align:left">段階</th><th style="text-align:left">実行場所</th><th style="text-align:left">選択すべきタイミング</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">QueryNode上の各セグメントごとに、セグメント結果が結合される前</td><td style="text-align:left">候補を早期に再評価してセグメント削減を生き残らせるため、または<code translate="no">fn.xgboost(...)</code> などのQueryNodeローカルでのスコアリングを実行するため。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">各QueryNodeにおいて、ローカルでのセグメント削減後、候補を上流に返す前</td><td style="text-align:left">各QueryNodeで候補をローカルに並べ替えたり絞り込んだりして、上流に送信されるデータを削減します。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">すべてのQueryNodeからの結果が統合された後、Proxyでグローバルに</td><td style="text-align:left">最終的なマルチシグナルランキング、外部モデルによる再ランク付け (<code translate="no">fn.rerank_model(...)</code>)、またはハイブリッド検索のサブ検索の融合 (<code translate="no">merge</code>) を行う<strong>場合のデフォルトの選択肢です</strong>。</td></tr>
</tbody>
</table>
<p>コード内でステージを割り当てる際は、以下の3つの実用的なルールを念頭に置いてください：</p>
<ul>
<li><strong>必要なステージのみを設定する</strong>：ほとんどのワークフローでは、<code translate="no">L2_RERANK</code> チェーンが1つあれば十分です。リクエストに複数のステージが含まれる場合、Milvusはリクエストの順序に関係なく、常に<strong>L0 → L1 → L2の</strong>順序でそれらを実行します。中間変数はステージ間で引き継がれず、後のステージでは以前に破棄された候補を復元することはできません。</li>
<li><strong>L0とL1は自動的にソートされますが、L2はそうではありません</strong>：L0またはL1チェーンが終了した後、Milvusは上流の削減処理のために、残存する候補を<code translate="no">$score</code> の降順（同値の場合は<code translate="no">$id</code> の昇順）で自動的に並べ替えます。L2では、明示的に<code translate="no">sort</code> を追加しない限り、<code translate="no">$score</code> の書き換えによって結果の順序は変更されません。</li>
<li><strong>通常の検索とハイブリッド検索の比較</strong>：通常の検索では、L0、L1、およびL2はすべて単一の検索リクエストに紐付けられます。<a href="/docs/ja/multi-vector-search.md">ハイブリッド検索</a>では、各サブ検索は、融合前にオプションで独自の L0 または L1 チェーンを実行できますが、1 つのトップレベルの L2 チェーンは<code translate="no">merge</code> から開始され、サブ検索を融合して最終的な再ランク付けを適用します。</li>
</ul>
<p>Function Chain は、レガシーの再ランク付け機能（<code translate="no">ranker</code> /<code translate="no">function_score</code> ）、<a href="/docs/ja/with-iterators.md">検索イテレータ</a>、または<code translate="no">order_by</code> と同じリクエスト内で組み合わせることはできません。具体的な演算子の許可リスト、バージョン要件、および互換性の制限については、「<a href="/docs/ja/function-chain-reference.md">Function Chain リファレンス</a>」を参照してください。</p>
<h2 id="Next-steps" class="common-anchor-header">次の手順<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li><a href="/docs/ja/get-started-with-function-chain.md">「Function Chain の入門</a>」の手順に従って、記事ランキングのサンプルを最初から最後まで構築・実行してください。</li>
<li>「<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search</a>」で、<a href="/docs/ja/rerank-hybrid-search-with-function-chain.md">ファンクションチェーンを使用して</a>マルチベクトルクエリを融合および再ランク付けします。</li>
<li><a href="/docs/ja/rerank-with-xgboost.md">Rerank</a> において、<a href="/docs/ja/rerank-with-xgboost.md">XGBoost を使用して</a> QueryNode 上の表形式の特徴量にスコアを付けます。</li>
<li>「<a href="/docs/ja/choose-between-function-chain-and-rerank-functions.md">Function Chain と Rerank 関数の選択</a>」で、各アプローチを比較し、既存のランカーを変換してください。</li>
<li>サポートされているすべてのステージ、演算子（<code translate="no">merge</code> 、<code translate="no">map</code> 、<code translate="no">sort</code> 、<code translate="no">limit</code> ）、組み込み式（<code translate="no">decay</code> 、<code translate="no">num_combine</code> 、<code translate="no">round_decimal</code> 、<code translate="no">rerank_model</code> 、<code translate="no">xgboost</code> ）、最小バージョン、および互換性ルールについては、『<a href="/docs/ja/function-chain-reference.md">Function Chain リファレンス</a>』を参照してください。</li>
</ul>
