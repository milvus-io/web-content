---
id: create-an-external-collection.md
title: 外部コレクションの作成Compatible with Milvus 3.0.x
summary: >-
  外部コレクションとは、Milvusにおけるデータコレクションの一種であり、AWS
  S3やIcebergなどの外部ストレージシステムやデータベーステーブルから、データをMilvusにコピーすることなくアクセスするものです。これは、データレイク上のクエリ層として機能すると同時に、Milvusのクエリインターフェースとの互換性を維持します。
beta: Milvus 3.0.x
---
<h1 id="Create-an-External-Collection" class="common-anchor-header">外部コレクションの作成<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Create-an-External-Collection" class="anchor-icon" translate="no">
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
    </button></h1><p>外部コレクションとは、Milvusにおけるデータコレクションの一種であり、AWS S3やIcebergなどの外部ストレージシステムやデータベーステーブルから、データをMilvusにコピーすることなくアクセスするものです。これは、Milvusのクエリインターフェースとの互換性を維持しつつ、データレイク上のクエリレイヤーとして機能します。</p>
<div class="alert note">
<p>この機能を利用するには、Storage V3が必要です。有効化の手順や互換性に関する注意事項については、「<a href="/docs/ja/storage-v3.md">Storage V3</a>」を参照してください。</p>
</div>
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
    </button></h2><p>一般的なAIデータパイプラインでは、ユーザーはすでにAWS S3などのストレージシステム上に、Parquetやその他の形式でデータを保存している場合があります。Milvusがこの外部に保存されたデータを利用できるようにするには、通常、ETL（Extract-Transform-Load）パイプラインを使用して、Milvus独自のストレージにデータをインポートする必要があります。</p>
<p>この「データをMilvusに持ち込む」というワークフローでは、同期が困難な冗長なデータが生成され、データの整合性を確保するためのエンジニアリング上のメンテナンス負担が増大します。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/external-collection-bring-data-to-compute.png" alt="Bring data to compute workflow" class="doc-image" id="bring-data-to-compute-workflow" /> 
   </span>「<span class="img-wrapper"> <span>データをコンピュート環境に持ち込む」ワークフロー</span>
  
 </span></p>
<p>これらの問題を解決するため、Milvusは外部コレクション機能を提供しており、これにより、データの同期やETLパイプラインを気にすることなく、Milvusから外部に保存されたデータにアクセスできます。</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/external-collection-bring-compute-to-data.png" alt="Bring compute to data workflow" class="doc-image" id="bring-compute-to-data-workflow" /> 
   </span>「<span class="img-wrapper"> <span>データをコンピュートに持っていく」ワークフロー</span>
  
 </span></p>
<p>外部コレクションを作成すると、データに直接アクセスでき、データを保存している場所のまま保持できます。バックグラウンドで、Milvusはマニフェストファイルを作成し、Milvusのメタデータと外部データファイル内の行とのマッピングを記録します。マニフェストファイルの準備が整ったら、他の管理対象コレクションと同様に、外部コレクション内でインデックスを作成できます。</p>
<p>データが変更された場合、手動で1秒未満の更新をトリガーすることでメタデータが更新され、Milvusは常に最新の状態を維持します。</p>
<h2 id="Step-1-Create-schema" class="common-anchor-header">ステップ1：スキーマの作成<button data-href="#Step-1-Create-schema" class="anchor-icon" translate="no">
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
    </button></h2><p>マネージドコレクションの作成と同様に、外部コレクションを作成する前にもスキーマを作成する必要があります。ただし、そのスキーマはマネージドコレクションのものと若干異なります。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType

schema = MilvusClient.create_schema(
    external_source=<span class="hljs-string">&#x27;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&#x27;</span>,
    external_spec=<span class="hljs-string">&#x27;{
        &quot;format&quot;: &quot;parquet&quot;,
        &quot;extfs&quot;: {
            ...
        }
    }&#x27;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;

<span class="hljs-type">JsonObject</span> <span class="hljs-variable">externalSpec</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>();
externalSpec.addProperty(<span class="hljs-string">&quot;format&quot;</span>, <span class="hljs-string">&quot;parquet&quot;</span>);
externalSpec.add(<span class="hljs-string">&quot;extfs&quot;</span>, <span class="hljs-keyword">new</span> <span class="hljs-title class_">JsonObject</span>());

CreateCollectionReq.<span class="hljs-type">CollectionSchema</span> <span class="hljs-variable">schema</span> <span class="hljs-operator">=</span> CreateCollectionReq.CollectionSchema.builder()
        .externalSource(<span class="hljs-string">&quot;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&quot;</span>)
        .externalSpec(externalSpec)
        .build();
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

schema := entity.NewSchema().
    WithName(<span class="hljs-string">&quot;product_embeddings&quot;</span>).
    WithExternalSource(<span class="hljs-string">&quot;s3://my-bucket/embeddings/&quot;</span>).
    WithExternalSpec(<span class="hljs-string">`{&quot;format&quot;: &quot;parquet&quot;, &quot;extfs&quot;: { ... }}`</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-comment">// The Node.js SDK takes these values as createCollection() parameters</span>
<span class="hljs-keyword">const</span> external_source = <span class="hljs-string">&quot;s3://s3.&lt;region-id&gt;.amazonaws.com/&lt;bucket&gt;/&quot;</span>;
<span class="hljs-keyword">const</span> external_spec = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>({
    <span class="hljs-attr">format</span>: <span class="hljs-string">&quot;parquet&quot;</span>,
    <span class="hljs-attr">extfs</span>: {
        <span class="hljs-comment">// ...</span>
    },
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> fields=<span class="hljs-string">&#x27;[
        {
            &quot;fieldName&quot;: &quot;product_id&quot;,
            &quot;dataType&quot;: &quot;Int64&quot;,
            &quot;isPrimary&quot;: true
        },
        {
            &quot;fieldName&quot;: &quot;embedding&quot;,
            &quot;dataType&quot;: &quot;FloatVector&quot;,
            &quot;elementTypeParams&quot;: {
                &quot;dim&quot;: &quot;768&quot;
            }
        },
        {
            &quot;fieldName&quot;: &quot;product_name&quot;,
            &quot;dataType&quot;: &quot;VarChar&quot;,
            &quot;elementTypeParams&quot;: {
                &quot;max_length&quot;: 512
            }
        }
    ]&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<p>外部コレクションのスキーマを作成するには、ソースデータの URI、データ形式、および認証設定を指定する必要があります。</p>
<table>
   <tr>
     <th><p>パラメータ名</p></th>
     <th><p>パラメータの説明</p></th>
     <th><p>値の例</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">format</code></p></td>
     <td><p>ターゲットとなるソースデータの形式。Parquet ファイルの場合は<code translate="no">parquet</code> 、Lance データセットディレクトリの場合は<code translate="no">lance-table</code> 、Vortex ファイルの場合は<code translate="no">vortex</code> 、Iceberg テーブルの場合は<code translate="no">iceberg-table</code> を使用します。Iceberg の場合、<code translate="no">external_source</code> はテーブルのメタデータ JSON ファイルを指す必要があります。</p></td>
     <td><p><code translate="no">parquet</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">snapshot_id</code></p></td>
     <td><p>ソーステーブルのメタデータから取得した有効なスナップショットID。Iceberg（<code translate="no">iceberg-table</code> ）の場合、読み取るIcebergスナップショットを固定します。これを省略すると、<code translate="no">external_source</code> が指すメタデータJSONファイルの現在のスナップショットが読み込まれ、そのファイル以降に書き込まれたスナップショットは自動的に検出されません。 Lance (<code translate="no">lance-table</code>) の場合、特定の Lance データセットのバージョンを固定するため、データセットが上書きされた後もリフレッシュではそのバージョンが読み込まれ続けます。省略すると、常に最新の Lance バージョンが読み込まれます。このパラメータは、<code translate="no">format</code> を<code translate="no">iceberg-table</code> または<code translate="no">lance-table</code> に設定した場合にのみ適用されます。</p></td>
     <td><p><code translate="no">473984310232959286</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs</code></p></td>
     <td><p>文字列化されたJSON構造の外部ファイルシステム設定。</p></td>
     <td><p>--</p></td>
   </tr>
</table>
<p><details summary="Iceberg table example"></p>
<p>AWS S3上のIcebergテーブルの場合、以下の<code translate="no">external_spec</code> はIAM認証を使用します。Milvusのデプロイメントは、メタデータJSONおよびそれが参照するマニフェストファイルとデータファイルへのアクセス権を既に持っている必要があります。</p>
<p><code translate="no">external_source</code> を、<code translate="no">s3://s3.us-west-2.amazonaws.com/my-bucket/my-table/metadata/v1.metadata.json</code> などのメタデータファイルに設定してください。<code translate="no">snapshot_id</code> をそのファイル内の既存のスナップショット ID に置き換え、<code translate="no">extfs</code> をストレージ環境に合わせて調整してください。<code translate="no">snapshot_id</code> を省略すると、そのメタデータファイルの現在のスナップショットが読み込まれます。<code translate="no">v1.metadata.json</code> で更新しても、新しい<code translate="no">v2.metadata.json</code> は自動的に検出されません。新しいスナップショットに移行するには、<code translate="no">external_source</code> を新しいメタデータファイルに指定して、再度更新してください。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;iceberg-table&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;snapshot_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;473984310232959286&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>サポートされているストレージプロバイダーおよび Iceberg の制限については、「<a href="/docs/ja/storage-v3.md">Storage V3</a>」を参照してください。</p>
<p></details></p>
<p><details summary="Lance dataset example"></p>
<p>AWS S3上のLanceデータセットディレクトリの場合、<code translate="no">external_source</code> をデータセットディレクトリのURIに、<code translate="no">format</code> を<code translate="no">lance-table</code> に設定します。常に最新のバージョンを読み込むのではなく、特定のデータセットバージョンを固定するには、<code translate="no">snapshot_id</code> に目的のLanceバージョン番号を追加します。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;lance-table&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;snapshot_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;1&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">snapshot_id</code> バージョン番号は、JSON形式の数値または数値文字列（例:<code translate="no">&quot;1&quot;</code> ）として指定できます。コレクションの更新後、クエリによる<code translate="no">count(*)</code> やコレクションの<code translate="no">row_count</code> 統計情報などを参照して行数を比較し、そのバージョンのデータセットの行数と照合することで、固定されたバージョンが読み込まれていることを確認してください。<code translate="no">&quot;v2&quot;</code> のように整数として解析できない値は拒否されます。コレクションの作成や更新は、最新のバージョンに黙ってフォールバックするのではなく、無効な仕様エラーで失敗します。<code translate="no">snapshot_id</code> を省略すると、最新の Lance バージョンが読み込まれます。<code translate="no">0</code> および<code translate="no">-1</code> も、最新のバージョンとして扱われます。</p>
<p></details></p>
<p><details summary="Authentication Options"></p>
<p>認証設定を行うには、以下のオプションがあります：</p>
<h3 id="Use-AWS-AKSK" class="common-anchor-header">AWS AK/SK を使用する<button data-href="#Use-AWS-AKSK" class="anchor-icon" translate="no">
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
    </button></h3><p>このオプションは、セルフホスト型の MinIO または業務用に AK/SK を保有しているシナリオに適用されます。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;access_key_id&quot;</span><span class="hljs-punctuation">:</span>     <span class="hljs-string">&quot;AKIA..&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;access_key_value&quot;</span><span class="hljs-punctuation">:</span>  <span class="hljs-string">&quot;u4Lh...&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span>            <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span>    <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_virtual_host&quot;</span><span class="hljs-punctuation">:</span>  <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>パラメータ名</p></th>
     <th><p>パラメータの説明</p></th>
     <th><p>値の例</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.access_key_id</code></p></td>
     <td><p>アクセスキー ID</p></td>
     <td><p><code translate="no">AKIA...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.access_key_value</code></p></td>
     <td><p>アクセスキーの値</p></td>
     <td><p><code translate="no">u7LH...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>クラウドリージョン ID</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>クラウドプロバイダー ID</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>接続の確立に SSL を使用するかどうか。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_virtual_host</code></p></td>
     <td><p>バケットへのアクセスに仮想ホスティングを使用するかどうか。</p><p>詳細については、<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html">こちらの記事</a>をご参照ください。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
</table>
<h3 id="Use-AWS-IAM" class="common-anchor-header">AWS IAM を使用する<button data-href="#Use-AWS-IAM" class="anchor-icon" translate="no">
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
    </button></h3><p>このオプションは、Milvus が EC2 インスタンスまたは EKS クラスター上で実行されるシナリオに適用されます。この場合、AK/SK をハードコーディングする必要はありません。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;iam_endpoint&quot;</span><span class="hljs-punctuation">:</span>      <span class="hljs-string">&quot;https://sts.&lt;region&gt;.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span>            <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span>    <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span>           <span class="hljs-string">&quot;true&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>パラメータ名</p></th>
     <th><p>パラメータ名説明</p></th>
     <th><p>値の例</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_iam</code></p></td>
     <td><p>AWS IAM を使用するかどうか。</p><p>このオプションでは、これを `<code translate="no">"true"</code> ` に設定してください。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.iam_endpoint</code></p></td>
     <td><p>有効な AWS STS エンドポイント。 </p><p>詳細については、<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_region-endpoints.html">こちらの記事</a>をご参照ください。</p></td>
     <td><p><code translate="no">https:&ast;//&ast;sts.&lt;region&gt;.amazonaws.com</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>クラウドリージョン ID</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>クラウドプロバイダー ID</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>接続の確立に SSL を使用するかどうか。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
</table>
<h3 id="Use-Milvus-global-credentials" class="common-anchor-header">Milvusのグローバル認証情報の使用<button data-href="#Use-Milvus-global-credentials" class="anchor-icon" translate="no">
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
    </button></h3><p>このオプションは、外部データを Milvus バケットに保存する場合に適用され、<code translate="no">milvus.yaml</code> で指定された MinIO のグローバル設定を直接使用してデータにアクセスできます。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage_type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;remote&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Use-IAM-Role-ARN" class="common-anchor-header">IAM ロールの ARN を使用<button data-href="#Use-IAM-Role-ARN" class="anchor-icon" translate="no">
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
    </button></h3><p>このオプションは、組織が Milvus クラスターと、対象のデータファイルを格納するバケットの管理に異なる AWS アカウントを使用している場合に適用されます。</p>
<p>この場合、バケットの所有者は、以下の条件を満たす IAM ロールを作成する必要があります。</p>
<ul>
<li><p><code translate="no">AmazonS3FullAccess</code> 、またはバケットへのアクセスに関するよりきめ細かいポリシーをアタッチします。</p></li>
<li><p>ロールのトラストポリシーの [Condition] フィールドに、独自に定義した<code translate="no">sts:ExternalId</code> を含める。</p></li>
</ul>
<p>その後、バケットの所有者は、IAM ロールの ARN と外部 ID をあなたに提供する必要があります。そうすれば、それらの値を使用して<code translate="no">sts:AssumeRole</code> を呼び出し、IAM ロールをアサインすることができます。</p>
<p>以下は、許可された権限を持つ IAM ロールに紐付ける権限ポリシーの例です。要件に合わせて調整してください。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
                <span class="hljs-string">&quot;s3:ListBucket&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:GetBucketLocation&quot;</span>
            <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::SOURCE-DATA-BUCKET&quot;</span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
                <span class="hljs-string">&quot;s3:GetObject&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:PutObject&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-string">&quot;s3:DeleteObject&quot;</span>
            <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;Resource&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:s3:::SOURCE-DATA-BUCKET/*&quot;</span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>また、IAM ロールに関連付けられたトラスト ポリシーは、そのロールをアサームできるユーザーを定義します。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;2012-10-17&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;Statement&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;Effect&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Allow&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Principal&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;AWS&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::ACCOUNT_RUNNING_MILVUS:root&quot;</span>
      <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Action&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;sts:AssumeRole&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;Condition&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;StringEquals&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
          <span class="hljs-attr">&quot;sts:ExternalId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;YOUR_UNIQUE_EXTERNAL_ID&quot;</span>
        <span class="hljs-punctuation">}</span>
      <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>IAM ロールの ARN と外部 ID を入手したら、<code translate="no">external_spec</code> パラメータを次のように設定できます。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage_type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;remote&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_ssl&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;role_arn&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arn:aws:iam::306787000000:role/lentitude-bucket-role&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;external_id&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;YOUR_UNIQUE_EXTERNAL_ID&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;load_frequency&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;900&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
   <tr>
     <th><p>パラメータ名</p></th>
     <th><p>パラメータの説明</p></th>
     <th><p>値の例</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.cloud_provider</code></p></td>
     <td><p>クラウド プロバイダー ID</p></td>
     <td><p><code translate="no">aws</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.region</code></p></td>
     <td><p>クラウドリージョン ID</p></td>
     <td><p><code translate="no">us-west-2</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_ssl</code></p></td>
     <td><p>接続の確立に SSL を使用するかどうか。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.use_iam</code></p></td>
     <td><p>AWS IAM を使用するかどうか。</p><p>このオプションでは、これを「<code translate="no">"true"</code> 」に設定してください。</p></td>
     <td><p><code translate="no">true</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.role_arn</code></p></td>
     <td><p>バケット所有者から取得した IAM ロールの ARN。</p></td>
     <td><p><code translate="no">arn:aws:iam::306787000000:role/...</code></p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.external_id</code></p></td>
     <td><p>バケット所有者から取得した外部 ID。</p></td>
     <td><p>--</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">extfs.load_frequency</code></p></td>
     <td><p>一時認証情報の有効期間（TTL）を秒単位で指定します。</p></td>
     <td><p><code translate="no">900</code></p></td>
   </tr>
</table>
<h3 id="Use-a-credential-broker" class="common-anchor-header">認証情報ブローカーの使用<button data-href="#Use-a-credential-broker" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">external_spec</code> に静的な認証情報を埋め込む代わりに、Milvusに認証情報ブローカーサービスから有効期限付きのストレージ認証情報を取得させることができます。<code translate="no">extfs.credential_endpoint</code> をブローカーのHTTP(S)エンドポイントURLに設定してください。ブローカーから返される認証情報は外部データへのアクセスに使用され、ブローカーのエンドポイント自体はクラスターオペレーターによって許可リストに登録されている必要があります。 Milvusは、リフレッシュのたびに外部ソースと仕様を再検証します。オペレーターが<code translate="no">common.security.credentialBrokerAllowedEndpoints</code> からエンドポイントを削除し、すべてのMilvusコンポーネントを再起動した後、保存されたエンドポイントを再利用するリフレッシュジョブは、<code translate="no">external source/spec failed revalidation</code> エラーにより再検証に失敗します。</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;format&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;...&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;extfs&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;cloud_provider&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;aws&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-west-2&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;use_iam&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;true&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;credential_endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;https://broker.example.com/token?scope=s3&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p>必要な設定はストレージプロバイダーによって異なります：</p>
<table>
   <tr>
      <th><p>プロバイダー</p></th>
      <th><p>必要な設定（併せて設定が必要なもの）<code translate="no">credential_endpoint</code></p></th>
      <th><p>拒否される設定</p></th>
   </tr>
   <tr>
      <td><p>S3互換（<code translate="no">cloud_provider</code> 、<code translate="no">aws</code> 、<code translate="no">aliyun</code> 、または<code translate="no">tencent</code> ）</p></td>
      <td><p><code translate="no">region</code>、および<code translate="no">role_arn</code> （または、ブローカーがロールを引き受ける代わりに独自の IAM アイデンティティを使用させる場合は<code translate="no">use_iam: "true"</code> ）</p></td>
      <td><p><code translate="no">access_key_id</code>、<code translate="no">access_key_value</code> 、<code translate="no">anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>GCP（<code translate="no">cloud_provider</code> または<code translate="no">gcp</code> ）</p></td>
      <td><p><code translate="no">use_iam: "true"</code> ブローカー自身のIDを使用する場合、または<code translate="no">gcp_target_service_account</code> を使用してターゲットのサービスアカウントを代行する場合</p></td>
      <td><p><code translate="no">role_arn</code>、<code translate="no">access_key_id</code> 、<code translate="no">access_key_value</code> 、<code translate="no">external_id</code> 、<code translate="no">session_name</code> 、<code translate="no">anonymous</code></p></td>
   </tr>
   <tr>
      <td><p>Azure（<code translate="no">cloud_provider</code> または<code translate="no">azure</code> 、<code translate="no">azure://</code> をソース URI とするもの）</p></td>
      <td><p><code translate="no">access_key_id</code> にはストレージアカウント名に加え、<code translate="no">azure_client_id</code> 、<code translate="no">azure_tenant_id</code> 、および<code translate="no">region</code> が含まれます。<code translate="no">use_iam: "true"</code> の場合、ソースURIがAzure Storageのオーソリティ（<code translate="no">azure://&lt;authority&gt;/&lt;container&gt;/&lt;path&gt;</code> ）を指定しているときは、ストレージアカウント名のみが必要です。<code translate="no">azure://&lt;container&gt;/&lt;path&gt;</code> 形式の場合、オーソリティを解決するために<code translate="no">region</code> が依然として必要です。</p></td>
      <td><p><code translate="no">access_key_value</code>、<code translate="no">role_arn</code> 、<code translate="no">gcp_target_service_account</code> 、<code translate="no">anonymous</code> ；ブローカー IAM は<code translate="no">external_id</code> も拒否し、<code translate="no">session_name</code></p></td>
   </tr>
</table>
<div class="alert note">
<ul>
<li>クレデンシャルブローカーはスタンドアロンのクレデンシャルモードではありません。<code translate="no">credential_endpoint</code> と併せて、仕様にはそのプロバイダーのクラウド ID 設定を含める必要があります。S3 互換プロバイダーの場合は<code translate="no">role_arn</code> または<code translate="no">use_iam: &quot;true&quot;</code> 、GCP の場合は<code translate="no">use_iam: &quot;true&quot;</code> または<code translate="no">gcp_target_service_account</code> 、そして前述の Azure 設定です。これらの ID 設定は、互いに排他的であり、静的な AK/SK や<code translate="no">anonymous=true</code> とも排他的です。<code translate="no">external_spec</code> では、これらの中から正確に 1 つだけを使用できます。</li>
<li>オプションの<code translate="no">load_frequency</code> 設定は、一時的な認証情報の有効期間（TTL）を秒単位で指定するものです。S3互換およびGCPの認証情報ブローカー、ならびにAzureブローカーのIAMについては、900～3600の整数でなければなりません。Azureの非IAMブローカーモードでは、この範囲の制限は適用されません。</li>
<li>クラスタオペレーターは、<code translate="no">common.security.credentialBrokerAllowedEndpoints</code> にブローカーのエンドポイントを許可リストとして登録する必要があります。この設定のデフォルトは空のリストであり、これはすべての認証情報ブローカーのリクエストが拒否されることを意味します。詳細については、<a href="/docs/ja/configure_common.md#commonsecuritycredentialBrokerAllowedEndpoints">common.security.credentialBrokerAllowedEndpoints</a> を参照してください。</li>
</ul>
</div>
<p></details></p>
<h2 id="Step-2-Add-fields" class="common-anchor-header">ステップ 2: フィールドの追加<button data-href="#Step-2-Add-fields" class="anchor-icon" translate="no">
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
    </button></h2><p>スキーマの準備ができたら、次のようにフィールドを追加できます:</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">schema.add_field(
    field_name=<span class="hljs-string">&quot;product_id&quot;</span>,
    datatype=DataType.INT64,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;id&quot;</span> <span class="hljs-comment"># field name in the external data file</span>
)
schema.add_field(
    field_name=<span class="hljs-string">&quot;product_name&quot;</span>,
    datatype=DataType.VARCHAR,
    max_length=<span class="hljs-number">512</span>,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;name&quot;</span>
)
schema.add_field(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    datatype=DataType.FLOAT_VECTOR,
    dim=<span class="hljs-number">768</span>,
    <span class="hljs-comment"># highlight-next</span>
    external_field=<span class="hljs-string">&quot;vector&quot;</span>
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java">schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;product_id&quot;</span>)
        .dataType(DataType.Int64)
        .externalField(<span class="hljs-string">&quot;id&quot;</span>)
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;product_name&quot;</span>)
        .dataType(DataType.VarChar)
        .maxLength(<span class="hljs-number">512</span>)
        .externalField(<span class="hljs-string">&quot;name&quot;</span>)
        .build());
schema.addField(AddFieldReq.builder()
        .fieldName(<span class="hljs-string">&quot;embedding&quot;</span>)
        .dataType(DataType.FloatVector)
        .dimension(<span class="hljs-number">768</span>)
        .externalField(<span class="hljs-string">&quot;vector&quot;</span>)
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">schema = schema.
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;product_id&quot;</span>).
            WithDataType(entity.FieldTypeInt64).
            WithExternalField(<span class="hljs-string">&quot;id&quot;</span>),
    ).
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;product_name&quot;</span>).
            WithDataType(entity.FieldTypeVarChar).
            WithMaxLength(<span class="hljs-number">512</span>).
            WithExternalField(<span class="hljs-string">&quot;name&quot;</span>),
    ).
    WithField(
        entity.NewField().
            WithName(<span class="hljs-string">&quot;embedding&quot;</span>).
            WithDataType(entity.FieldTypeFloatVector).
            WithDim(<span class="hljs-number">768</span>).
            WithExternalField(<span class="hljs-string">&quot;vector&quot;</span>),
    )
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">schema</span> = schema
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;product_id&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::Int64)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;id&quot;</span>),
    )
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;product_name&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::VarChar)
            .<span class="hljs-title function_ invoke__">max_length</span>(<span class="hljs-number">512</span>)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;name&quot;</span>),
    )
    .<span class="hljs-title function_ invoke__">add_field</span>(
        FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
            .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;embedding&quot;</span>)
            .<span class="hljs-title function_ invoke__">data_type</span>(DataType::FloatVector)
            .<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">768</span>)
            .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;vector&quot;</span>),
    );
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;product_id&quot;</span>, milvus::DataType::INT64, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;id&quot;</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;product_name&quot;</span>, milvus::DataType::VARCHAR, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithMaxLength</span>(<span class="hljs-number">512</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;name&quot;</span>));
schema.<span class="hljs-built_in">AddField</span>(milvus::<span class="hljs-built_in">FieldSchema</span>(<span class="hljs-string">&quot;embedding&quot;</span>, milvus::DataType::FLOAT_VECTOR, <span class="hljs-string">&quot;&quot;</span>).<span class="hljs-built_in">WithDimension</span>(<span class="hljs-number">768</span>).<span class="hljs-built_in">WithExternalField</span>(<span class="hljs-string">&quot;vector&quot;</span>));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> schema = [
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;product_id&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;Int64&#x27;</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;id&#x27;</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;product_name&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;VarChar&#x27;</span>, <span class="hljs-attr">max_length</span>: <span class="hljs-number">512</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;name&#x27;</span> },
    { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;embedding&#x27;</span>, <span class="hljs-attr">data_type</span>: <span class="hljs-string">&#x27;FloatVector&#x27;</span>, <span class="hljs-attr">dim</span>: <span class="hljs-number">768</span>, <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;vector&#x27;</span> },
];
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> schema=<span class="hljs-string">&quot;{
    \&quot;externalSource\&quot;: \&quot;volume://my_volume/path/to/a/folder\&quot;,
    \&quot;externalSpec\&quot;: \&quot;{\\\&quot;format\\\&quot;: \\\&quot;parquet\\\&quot;}\&quot;,
    \&quot;fields\&quot;: <span class="hljs-variable">$fields</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li>トップレベルフィールドに加えて、外部コレクションには、外部データソース内の Struct または Struct のリストから要素が読み込まれる StructArray フィールドを含めることができます。詳細については、「<a href="/docs/ja/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">外部コレクションでの StructArray フィールドの使用</a>」を参照してください。</li>
<li>動的フィールドは、<code translate="no">milvus-table</code> 形式を使用する外部コレクションでのみ利用可能です。この形式では、非表示の<code translate="no">$meta</code> 列がソーススナップショットから提供されます。他の形式の外部コレクションで動的フィールドを有効化しようとすると失敗します。詳細については、<a href="/docs/ja/enable-dynamic-field.md">「動的フィールドの有効化</a>」を参照してください。</li>
</ul>
</div>
<h3 id="Map-precomputed-sparse-vectors" class="common-anchor-header">事前計算済みの疎ベクトルのマッピング<button data-href="#Map-precomputed-sparse-vectors" class="anchor-icon" translate="no">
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
    </button></h3><p>外部コレクションでは、ソースデータ内で値が事前計算済みの疎ベクトルフィールドを公開できます。このフィールドを<code translate="no">SPARSE_FLOAT_VECTOR</code> として宣言し、他のフィールドと同様に<code translate="no">external_field</code> を持つソース列にマッピングします。</p>
<pre><code translate="no" class="language-python">schema.add_field(
    field_name=<span class="hljs-string">&quot;sparse_vec&quot;</span>,
    datatype=DataType.SPARSE_FLOAT_VECTOR,
    external_field=<span class="hljs-string">&quot;sparse_vec&quot;</span> <span class="hljs-comment"># column name in the external data file</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>ソースファイル形式がサポートしている場合、ソース列には以下のいずれかの表現形式で疎ベクトルを格納できます：</p>
<table>
<thead>
<tr><th>表現形式</th><th>説明</th></tr>
</thead>
<tbody>
<tr><td>Arrow<code translate="no">map&lt;index, weight&gt;</code></td><td>整数インデックスと浮動小数点数の重みを持つ Arrow Map 列。</td></tr>
<tr><td>Arrow<code translate="no">struct&lt;indices: list&lt;I&gt;, values: list&lt;V&gt;&gt;</code></td><td>並列のインデックスと重みリストを持つ構造体（Struct）列。子リストは、<code translate="no">list</code> または<code translate="no">large_list</code> のいずれかです。</td></tr>
<tr><td>バイナリ</td><td>連続する<code translate="no">(uint32, float32)</code> のインデックス-重みペアをエンコードした生のバイトデータ。別途の<code translate="no">dim</code> は不要です。</td></tr>
</tbody>
</table>
<p>インデックス（<code translate="no">I</code> ）の型は、<code translate="no">int32</code> 、<code translate="no">uint32</code> 、<code translate="no">int64</code> 、または<code translate="no">uint64</code> のいずれかであり、重み（<code translate="no">V</code> ）の型は、<code translate="no">float32</code> または<code translate="no">float64</code> のいずれかです。</p>
<p>外部データを読み込む際、ソースファイルを変更することなく、行は昇順のインデックスに正規化されます。以下のソース行は拒否されます：</p>
<ul>
<li>重複するインデックスを含む行。</li>
<li>インデックスが範囲<code translate="no">[0, UINT32_MAX)</code> の範囲外にある行。</li>
<li>負または非有限の重みを持つ行、あるいは float32 に収まらない重みを持つ行。</li>
<li>完全な<code translate="no">(uint32, float32)</code> ペアを含まないバイナリ行。</li>
</ul>
<p>NULLの扱いは、行全体では寛容ですが、行内部では厳格です。NULL許容フィールドはNULL行を受け入れ、空の行は空のスパースベクトルのままとなり、2つの子リストが両方ともNULLであるNULLでないStructも空のベクトルを表します。ただし、NULLの子リストが1つしかないStruct、またはリスト内のインデックスや重みがNULLであるStructは拒否されます。</p>
<div class="alert note">
<ul>
<li>既に作成済みの外部コレクションにスパースベクトルフィールドを追加する場合は、他のフィールドと同様のスキーマ進化ルールに従います。つまり、<code translate="no">external_field</code> を使用してマッピングし、コレクションを更新します。進化の制限については、「<a href="/docs/ja/alter-external-collection-schema.md">外部コレクションスキーマの変更</a>」を参照してください。</li>
</ul>
</div>
<h2 id="Step-3-Create-a-collection" class="common-anchor-header">ステップ 3: コレクションの作成<button data-href="#Step-3-Create-a-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>スキーマにすべてのフィールドを追加したら、外部コレクションを作成できます。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient, DataType
<span class="hljs-keyword">import</span> time

<span class="hljs-comment"># connect the database</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>
)

client.use_database(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>
)
<span class="hljs-comment"># create the collection</span>
client.create_collection(
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>,
    schema=schema
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">import</span> com.google.gson.JsonObject;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.CreateCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.common.DataType;
<span class="hljs-keyword">import</span> io.milvus.v2.service.collection.request.AddFieldReq;
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.*;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.GetRefreshExternalCollectionProgressReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.GetRefreshExternalCollectionProgressResp;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionJobInfo;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;
<span class="hljs-keyword">import</span> java.util.concurrent.TimeUnit;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);
client.useDatabase(<span class="hljs-string">&quot;my_database&quot;</span>);
<span class="hljs-type">CreateCollectionReq</span> <span class="hljs-variable">createReq</span> <span class="hljs-operator">=</span> CreateCollectionReq.builder()
        .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
        .collectionSchema(schema)
        .build();
client.createCollection(createReq);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;time&quot;</span>
)

ctx, cancel := context.WithCancel(context.Background())
<span class="hljs-keyword">defer</span> cancel()
milvusAddr := <span class="hljs-string">&quot;http://localhost:19530&quot;</span>
token := <span class="hljs-string">&quot;root:Milvus&quot;</span>
client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: milvusAddr,
    APIKey: token,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
err = client.UseDatabase(ctx, milvusclient.NewUseDatabaseOption(<span class="hljs-string">&quot;my_database&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}

err = client.CreateCollection(ctx, milvusclient.NewCreateCollectionOption(<span class="hljs-string">&quot;test_collection&quot;</span>, schema))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2::prelude::*;
<span class="hljs-keyword">use</span> serde_json::json;

<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(
    &amp;ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>),
)
.<span class="hljs-keyword">await</span>?;

client.<span class="hljs-title function_ invoke__">use_database</span>(<span class="hljs-string">&quot;my_database&quot;</span>).<span class="hljs-keyword">await</span>?;

client
    .<span class="hljs-title function_ invoke__">create_collection</span>(
        CreateCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">schema</span>(schema)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;iostream&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;thread&gt;</span></span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;chrono&gt;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, <span class="hljs-string">&quot;root:Milvus&quot;</span>));
status = client-&gt;<span class="hljs-built_in">UseDatabase</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
status = client-&gt;<span class="hljs-built_in">CreateCollection</span>(milvus::<span class="hljs-built_in">CreateCollectionRequest</span>()
    .<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
    .<span class="hljs-built_in">WithCollectionSchema</span>(std::<span class="hljs-built_in">make_shared</span>&lt;milvus::CollectionSchema&gt;(schema)));
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">MilvusClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>;

<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({
    <span class="hljs-attr">address</span>: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    <span class="hljs-attr">token</span>: <span class="hljs-string">&quot;root:Milvus&quot;</span>,
});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">useDatabase</span>({ <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span> });

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">createCollection</span>({
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    schema,
    external_source,
    external_spec,
});
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> PROJECT_ENDPOINT=<span class="hljs-string">&#x27;http://localhost:19530&#x27;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&#x27;root:Milvus&#x27;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/collections/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;schema\&quot;: <span class="hljs-variable">$schema</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-4-Create-indexes" class="common-anchor-header">ステップ 4: インデックスの作成<button data-href="#Step-4-Create-indexes" class="anchor-icon" translate="no">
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
    </button></h2><p>マネージドコレクションの場合と同様に、外部コレクションのフィールドに対してインデックスを作成できます。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
<span class="hljs-comment"># Add indexes</span>
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>
)
index_params.add_index(
    field_name=<span class="hljs-string">&quot;product_name&quot;</span>,
    index_type=<span class="hljs-string">&quot;AUTOINDEX&quot;</span>
)
client.create_index(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>,
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>,
    index_params=index_params
)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParamForIdField</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;product_name&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .build();
<span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParamForVectorField</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;embedding&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
List&lt;IndexParam&gt; indexParams = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ArrayList</span>&lt;&gt;();
indexParams.add(indexParamForIdField);
indexParams.add(indexParamForVectorField);
<span class="hljs-type">CreateIndexReq</span> <span class="hljs-variable">createIndexReq</span> <span class="hljs-operator">=</span> CreateIndexReq.builder()
        .databaseName(<span class="hljs-string">&quot;my_database&quot;</span>)
        .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
        .indexParams(indexParams)
        .build();
client.createIndex(createIndexReq);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">collectionName := <span class="hljs-string">&quot;test_collection&quot;</span>

indexTask, err := client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;embedding&quot;</span>, index.NewAutoIndex(entity.COSINE)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}
err = indexTask.Await(ctx)
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}

_, err = client.CreateIndex(ctx,
    milvusclient.NewCreateIndexOption(collectionName, <span class="hljs-string">&quot;product_name&quot;</span>, index.NewAutoIndex(entity.L2)))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle err</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client
    .<span class="hljs-title function_ invoke__">create_index</span>(
        CreateIndexRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">index_param</span>(
                IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;embedding&quot;</span>)
                    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex)
                    .<span class="hljs-title function_ invoke__">metric_type</span>(MetricType::Cosine),
            )
            .<span class="hljs-title function_ invoke__">index_param</span>(
                IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                    .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;product_name&quot;</span>)
                    .<span class="hljs-title function_ invoke__">index_type</span>(IndexType::AutoIndex),
            )
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">milvus::CreateIndexRequest indexRequest;
indexRequest.<span class="hljs-built_in">WithDatabaseName</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
indexRequest.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>);
indexRequest.<span class="hljs-built_in">AddIndex</span>(milvus::<span class="hljs-built_in">IndexDesc</span>(<span class="hljs-string">&quot;embedding&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::AUTOINDEX, milvus::MetricType::COSINE));
indexRequest.<span class="hljs-built_in">AddIndex</span>(milvus::<span class="hljs-built_in">IndexDesc</span>(<span class="hljs-string">&quot;product_name&quot;</span>, <span class="hljs-string">&quot;&quot;</span>, milvus::IndexType::AUTOINDEX));
status = client-&gt;<span class="hljs-built_in">CreateIndex</span>(indexRequest);
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript">client.<span class="hljs-title function_">createIndex</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;product_name&quot;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;AUTOINDEX&quot;</span>
})
client.<span class="hljs-title function_">createIndex</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
    <span class="hljs-attr">field_name</span>: <span class="hljs-string">&quot;embedding&quot;</span>,
    <span class="hljs-attr">index_type</span>: <span class="hljs-string">&quot;AUTOINDEX&quot;</span>,
    <span class="hljs-attr">metric_type</span>: <span class="hljs-string">&quot;COSINE&quot;</span>
})
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> indexParams=<span class="hljs-string">&#x27;[
        {
            &quot;fieldName&quot;: &quot;embedding&quot;,
            &quot;metricType&quot;: &quot;COSINE&quot;,
            &quot;indexName&quot;: &quot;embedding&quot;,
            &quot;indexType&quot;: &quot;AUTOINDEX&quot;
        },
        {
            &quot;fieldName&quot;: &quot;product_name&quot;,
            &quot;indexName&quot;: &quot;product_name&quot;,
            &quot;indexType&quot;: &quot;AUTOINDEX&quot;
        }
    ]&#x27;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/indexes/create&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;indexParams\&quot;: <span class="hljs-variable">$indexParams</span>
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Step-5-Refresh-data" class="common-anchor-header">ステップ 5: データの更新<button data-href="#Step-5-Refresh-data" class="anchor-icon" translate="no">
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
    </button></h2><p>コレクションの準備が整ったら、データを更新して、データ用のメタデータとインデックスを作成します。</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#bash">   cURL</a>
</div>
<pre><code translate="no" class="language-python">job_id = client.refresh_external_collection(
    db_name=<span class="hljs-string">&quot;my_database&quot;</span>,
    collection_name=<span class="hljs-string">&quot;test_collection&quot;</span>
)
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    progress = client.get_refresh_external_collection_progress(job_id=job_id)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  <span class="hljs-subst">{progress.state}</span>: <span class="hljs-subst">{progress.progress}</span>%&quot;</span>)
    <span class="hljs-keyword">if</span> progress.state == <span class="hljs-string">&quot;RefreshCompleted&quot;</span>:
        elapsed = progress.end_time - progress.start_time
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Completed in <span class="hljs-subst">{elapsed}</span>ms&quot;</span>)
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">elif</span> progress.state == <span class="hljs-string">&quot;RefreshFailed&quot;</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;  Failed: <span class="hljs-subst">{progress.reason}</span>&quot;</span>)
        <span class="hljs-keyword">break</span>
    time.sleep(<span class="hljs-number">2</span>)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-type">RefreshExternalCollectionResp</span> <span class="hljs-variable">refreshResp</span> <span class="hljs-operator">=</span> client.refreshExternalCollection(
        RefreshExternalCollectionReq.builder()
                .databaseName(<span class="hljs-string">&quot;my_database&quot;</span>)
                .collectionName(<span class="hljs-string">&quot;test_collection&quot;</span>)
                .build());

<span class="hljs-type">long</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> refreshResp.getJobId();

<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    <span class="hljs-type">GetRefreshExternalCollectionProgressResp</span> <span class="hljs-variable">resp</span> <span class="hljs-operator">=</span> client.getRefreshExternalCollectionProgress(
            GetRefreshExternalCollectionProgressReq.builder()
                    .jobId(jobId)
                    .build());
    <span class="hljs-type">RefreshExternalCollectionJobInfo</span> <span class="hljs-variable">jobInfo</span> <span class="hljs-operator">=</span> resp.getJobInfo();
    <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;RefreshCompleted&quot;</span>.equals(jobInfo.getState())) {
        <span class="hljs-type">long</span> <span class="hljs-variable">elapsed</span> <span class="hljs-operator">=</span> jobInfo.getEndTime() - jobInfo.getStartTime();
        System.out.printf(<span class="hljs-string">&quot;  Refresh completed in %dms%n&quot;</span>, elapsed);
        <span class="hljs-keyword">break</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;RefreshFailed&quot;</span>.equals(jobInfo.getState())) {
        System.out.printf(<span class="hljs-string">&quot;  Refresh failed: %s%n&quot;</span>, jobInfo.getReason());
    }
    TimeUnit.SECONDS.sleep(<span class="hljs-number">2</span>);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go">refreshResult, err := client.RefreshExternalCollection(ctx,
    milvusclient.NewRefreshExternalCollectionOption(<span class="hljs-string">&quot;test_collection&quot;</span>))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
jobID := refreshResult.JobID
<span class="hljs-keyword">for</span> {
    progress, err := client.GetRefreshExternalCollectionProgress(ctx,
        milvusclient.NewGetRefreshExternalCollectionProgressOption(jobID))
    <span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
        fmt.Println(err.Error())
        <span class="hljs-comment">// handle error</span>
    }
    fmt.Printf(<span class="hljs-string">&quot;State: %s\n&quot;</span>, progress.State)
    <span class="hljs-keyword">if</span> progress.State == entity.RefreshStateCompleted {
        fmt.Println(<span class="hljs-string">&quot;Refresh completed!&quot;</span>)
        <span class="hljs-keyword">break</span>
    }
    <span class="hljs-keyword">if</span> progress.State == entity.RefreshStateFailed {
        fmt.Printf(<span class="hljs-string">&quot;Refresh failed: %s\n&quot;</span>, progress.Reason)
        <span class="hljs-keyword">break</span>
    }
    time.Sleep(<span class="hljs-number">2</span> * time.Second)
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">let</span> <span class="hljs-variable">refresh</span> = client
    .<span class="hljs-title function_ invoke__">refresh_external_collection</span>(
        RefreshExternalCollectionRequest::<span class="hljs-title function_ invoke__">builder</span>()
            .<span class="hljs-title function_ invoke__">database_name</span>(<span class="hljs-string">&quot;my_database&quot;</span>)
            .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;test_collection&quot;</span>)
            .<span class="hljs-title function_ invoke__">build</span>()?,
    )
    .<span class="hljs-keyword">await</span>?;
<span class="hljs-keyword">loop</span> {
    <span class="hljs-keyword">let</span> <span class="hljs-variable">progress</span> = client
        .<span class="hljs-title function_ invoke__">get_refresh_external_collection_progress</span>(
            GetRefreshExternalCollectionProgressRequest::<span class="hljs-title function_ invoke__">builder</span>()
                .<span class="hljs-title function_ invoke__">job_id</span>(refresh.<span class="hljs-title function_ invoke__">job_id</span>())
                .<span class="hljs-title function_ invoke__">build</span>()?,
        )
        .<span class="hljs-keyword">await</span>?;
    <span class="hljs-keyword">let</span> <span class="hljs-variable">job_info</span> = progress.<span class="hljs-title function_ invoke__">job_info</span>();
    <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  {}: {}%&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_state</span>().<span class="hljs-title function_ invoke__">as_str</span>(), job_info.<span class="hljs-title function_ invoke__">get_progress</span>());
    <span class="hljs-keyword">match</span> job_info.<span class="hljs-title function_ invoke__">get_state</span>() {
        RefreshExternalCollectionStateCode::Completed =&gt; {
            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  Completed in {}ms&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_end_time</span>() - job_info.<span class="hljs-title function_ invoke__">get_start_time</span>());
            <span class="hljs-keyword">break</span>;
        }
        RefreshExternalCollectionStateCode::Failed =&gt; {
            <span class="hljs-built_in">println!</span>(<span class="hljs-string">&quot;  Failed: {}&quot;</span>, job_info.<span class="hljs-title function_ invoke__">get_reason</span>());
            <span class="hljs-keyword">break</span>;
        }
        _ =&gt; tokio::time::<span class="hljs-title function_ invoke__">sleep</span>(std::time::Duration::<span class="hljs-title function_ invoke__">from_secs</span>(<span class="hljs-number">2</span>)).<span class="hljs-keyword">await</span>,
    }
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp">milvus::RefreshExternalCollectionRequest refreshRequest;
refreshRequest.<span class="hljs-built_in">WithDatabaseName</span>(<span class="hljs-string">&quot;my_database&quot;</span>);
refreshRequest.<span class="hljs-built_in">WithCollectionName</span>(<span class="hljs-string">&quot;test_collection&quot;</span>);
milvus::RefreshExternalCollectionResponse refreshResponse;
status = client-&gt;<span class="hljs-built_in">RefreshExternalCollection</span>(refreshRequest, refreshResponse);
<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    milvus::GetRefreshExternalCollectionProgressRequest progressRequest;
    progressRequest.<span class="hljs-built_in">WithJobID</span>(refreshResponse.<span class="hljs-built_in">JobID</span>());
    milvus::GetRefreshExternalCollectionProgressResponse progressResponse;
    status = client-&gt;<span class="hljs-built_in">GetRefreshExternalCollectionProgress</span>(progressRequest, progressResponse);
    <span class="hljs-type">const</span> <span class="hljs-keyword">auto</span>&amp; jobInfo = progressResponse.<span class="hljs-built_in">JobInfo</span>();
    std::cout &lt;&lt; <span class="hljs-string">&quot;  progress: &quot;</span> &lt;&lt; jobInfo.<span class="hljs-built_in">Progress</span>() &lt;&lt; <span class="hljs-string">&quot;%&quot;</span> &lt;&lt; std::endl;
    <span class="hljs-keyword">if</span> (jobInfo.<span class="hljs-built_in">State</span>() == milvus::RefreshExternalCollectionStateCode::COMPLETED) {
        std::cout &lt;&lt; <span class="hljs-string">&quot;  Completed in &quot;</span> &lt;&lt; (jobInfo.<span class="hljs-built_in">EndTime</span>() - jobInfo.<span class="hljs-built_in">StartTime</span>()) &lt;&lt; <span class="hljs-string">&quot;ms&quot;</span> &lt;&lt; std::endl;
        <span class="hljs-keyword">break</span>;
    } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (jobInfo.<span class="hljs-built_in">State</span>() == milvus::RefreshExternalCollectionStateCode::FAILED) {
        std::cout &lt;&lt; <span class="hljs-string">&quot;  Failed: &quot;</span> &lt;&lt; jobInfo.<span class="hljs-built_in">Reason</span>() &lt;&lt; std::endl;
        <span class="hljs-keyword">break</span>;
    }
    std::this_thread::<span class="hljs-built_in">sleep_for</span>(std::chrono::<span class="hljs-built_in">seconds</span>(<span class="hljs-number">2</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> job = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">refreshExternalCollection</span>({
    <span class="hljs-attr">db_name</span>: <span class="hljs-string">&quot;my_database&quot;</span>,
    <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&quot;test_collection&quot;</span>,
});
<span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
    <span class="hljs-keyword">const</span> progress = <span class="hljs-keyword">await</span> client.<span class="hljs-title function_">getRefreshExternalCollectionProgress</span>({ <span class="hljs-attr">job_id</span>: job.<span class="hljs-property">job_id</span> });
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">`<span class="hljs-subst">${progress.job_info.state}</span>: <span class="hljs-subst">${progress.job_info.progress}</span>%`</span>);
    <span class="hljs-keyword">if</span> (progress.<span class="hljs-property">job_info</span>.<span class="hljs-property">state</span> === <span class="hljs-string">&quot;RefreshCompleted&quot;</span> || progress.<span class="hljs-property">job_info</span>.<span class="hljs-property">state</span> === <span class="hljs-string">&quot;RefreshFailed&quot;</span>) <span class="hljs-keyword">break</span>;
    <span class="hljs-keyword">await</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Promise</span>(<span class="hljs-function">(<span class="hljs-params">resolve</span>) =&gt;</span> <span class="hljs-built_in">setTimeout</span>(resolve, <span class="hljs-number">2000</span>));
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${PROJECT_ENDPOINT}</span>/v2/vectordb/jobs/external_collection/refresh&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&quot;{
    \&quot;dbName\&quot;: \&quot;my_database\&quot;,
    \&quot;collectionName\&quot;: \&quot;test_collection\&quot;,
    \&quot;externalSource\&quot;: \&quot;volume://my_volume/path/to/a/folder\&quot;,
    \&quot;externalSpec\&quot;: \&quot;{\\\&quot;format\\\&quot;: \\\&quot;parquet\\\&quot;}\&quot;
}&quot;</span>
<button class="copy-code-btn"></button></code></pre>
<p>更新処理は非同期で行われるため、進行状況を監視するためのループを設定する必要があります。</p>
<div class="alert note">
<ul>
<li><p>更新処理では、データファイルのメタデータをスキャンし、それに応じてマニフェストファイルを生成します。通常、この処理には150～250ミリ秒かかります。</p></li>
<li><p>マニフェストファイルには、Milvus内のメタデータと外部ファイルの行との対応関係が記録されます。</p></li>
<li><p>ソースデータに更新があった場合は、Milvusを最新の状態に保つために、手動でリフレッシュを再度呼び出す必要があります。</p></li>
<li><p>挿入を行わずにすべてのアクティブなメタデータを削除する必要があるリフレッシュは、拒否されます。</p></li>
</ul>
</div>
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
    </button></h2><p>外部コレクションのリフレッシュが完了したら、コレクションのロードおよびリリースを行い、オンデマンドコンピューティング用のデータベース内のコレクションは検索やクエリを行うためにオンデマンドクラスタにアタッチする必要がある点を除き、他の管理対象コレクションと同様に、外部コレクションで類似性検索やクエリを実行できます。</p>
<p>検索、クエリ、取得、ハイブリッド検索などの DQL 操作を実行する前に、オンデマンドクラスタのコンピューティングリソースをアタッチするためのセッションを作成する必要があります。</p>
<p>後で、外部データソースに Milvus で公開したい別のフィールドが含まれるようになった場合は、外部コレクションのスキーマにフィールドを追加し、外部コレクションを再度更新してください。詳細については、「<a href="/docs/ja/alter-external-collection-schema.md">外部コレクションのスキーマの変更</a>」を参照してください。</p>
