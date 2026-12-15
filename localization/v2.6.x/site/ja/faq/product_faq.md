---
id: product_faq.md
summary: 世界最先端のベクターデータベースに関するよくある質問の回答をご覧ください。
title: 製品に関するよくある質問
---
<h1 id="Product-FAQ" class="common-anchor-header">製品に関するよくある質問<button data-href="#Product-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="How-much-does-Milvus-cost" class="common-anchor-header">Milvusの価格はいくらですか？</h4><p>Milvusは100%無料のオープンソースプロジェクトです。</p>
<p>Milvusを本番環境や配布目的でご利用の際は、<a href="http://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a>を遵守してください。</p>
<p>Milvus を開発している Zilliz 社は、独自の分散インスタンスを構築・維持管理したくないユーザー向けに、フルマネージド型のクラウド版プラットフォームも提供しています。<a href="https://zilliz.com/cloud">Zilliz Cloud</a>はデータの信頼性を自動的に維持し、ユーザーは実際に使用した分だけ料金を支払うことができます。</p>
<h4 id="Does-Milvus-support-non-x86-architectures" class="common-anchor-header">Milvusはx86以外のアーキテクチャに対応していますか？</h4><p>はい、Milvusはx86およびARMアーキテクチャの両方をサポートしています。ARM64のサポートは、Dockerイメージ、RPM/DEBパッケージ、Milvus Liteなど、複数のデプロイオプションを通じて利用可能です。</p>
<p>x86プラットフォームの場合、最適なパフォーマンスを得るには、CPUがSSE4.2、AVX、AVX2、AVX512のいずれかの命令セットに対応している必要があります。ARMプラットフォームの場合、MilvusはApple M1/M2チップやその他のARM64システムを含む、ARM64ベースのプロセッサ上で動作します。</p>
<h4 id="Where-does-Milvus-store-data" class="common-anchor-header">Milvus はデータをどこに保存しますか？</h4><p>Milvus は、挿入データとメタデータの 2 種類のデータを扱います。</p>
<p>ベクトルデータ、スカラーデータ、コレクション固有のスキーマを含む挿入データは、増分ログとして永続ストレージに保存されます。 Milvusは、<a href="https://min.io/">MinIO</a>、<a href="https://aws.amazon.com/s3/?nc1=h_ls">AWS S3</a>、<a href="https://cloud.google.com/storage?hl=en#object-storage-for-companies-of-all-sizes">Google Cloud Storage</a>(GCS)、<a href="https://azure.microsoft.com/en-us/products/storage/blobs">Azure Blob Storage</a>、<a href="https://www.alibabacloud.com/product/object-storage-service">Alibaba Cloud OSS</a>、<a href="https://www.tencentcloud.com/products/cos">Tencent Cloud Object Storage</a>(COS) を含む、複数のオブジェクトストレージバックエンドをサポートしています。</p>
<p>メタデータはMilvus内部で生成されます。各Milvusモジュールには独自のメタデータがあり、これらはetcdに保存されます。</p>
<h4 id="Why-is-there-no-vector-data-in-etcd" class="common-anchor-header">なぜetcdにはベクトルデータがないのですか？</h4><p>etcdにはMilvusモジュールのメタデータが保存され、MinIOにはエンティティが保存されます。</p>
<h4 id="Does-Milvus-support-inserting-and-searching-data-simultaneously" class="common-anchor-header">Milvusはデータの挿入と検索を同時に行うことができますか？</h4><p>はい。挿入操作とクエリ操作は、互いに独立した2つの別々のモジュールによって処理されます。クライアントの観点からは、挿入されたデータがメッセージキューに入った時点で挿入操作は完了します。ただし、挿入されたデータは、クエリノードに読み込まれるまでは検索できません。 増分データを含む成長中のセグメントの場合、Milvusは、セグメントサイズが<code translate="no">dataCoord.segment.maxSize</code> ×<code translate="no">dataCoord.segment.sealProportion</code> で計算されるインデックス構築のしきい値に達していない場合でも、効率的な検索パフォーマンスを確保するために、自動的に暫定インデックスを構築します。この動作は、<a href="https://github.com/milvus-io/milvus/blob/master/configs/milvus.yaml#L440">Milvus設定ファイル内の</a>設定パラメータ<code translate="no">queryNode.segcore.interimIndex.enableIndex</code> を通じて制御できます。これを<code translate="no">true</code> に設定すると一時的なインデックス作成が有効になり（デフォルト）、<code translate="no">false</code> に設定すると無効になります。</p>
<h4 id="Can-vectors-with-duplicate-primary-keys-be-inserted-into-Milvus" class="common-anchor-header">プライマリキーが重複するベクトルをMilvusに挿入することはできますか？</h4><p>はい。標準的な<a href="/docs/ja/v2.6.x/insert-update-delete.md">挿入操作</a>では、主キーがすでに存在するかどうかはチェックされません。既存のキーを持つエンティティを挿入すると、同じキーを持つ別のエンティティが作成される可能性があります。</p>
<h4 id="When-vectors-with-duplicate-primary-keys-are-inserted-does-Milvus-treat-it-as-an-update-operation" class="common-anchor-header">プライマリキーが重複するベクトルが挿入された場合、Milvusはそれを更新操作として扱いますか？</h4><p>標準の挿入操作では、新しいエンティティが追加されます。プライマリキーを使用して既存のエンティティを更新するには、<a href="/docs/ja/v2.6.x/upsert-entities.md">upsert</a> を使用してください。</p>
<p>コレクション内にすでに存在する重複キーを確認するには、「<a href="/docs/ja/v2.6.x/operational_faq.md#how-do-i-identify-entities-with-duplicate-primary-keys">プライマリキーが重複しているエンティティを特定するにはどうすればよいですか？」</a>を参照してください。</p>
<h4 id="What-is-the-maximum-length-of-self-defined-entity-primary-keys" class="common-anchor-header">ユーザー定義のエンティティ主キーの最大長はどれくらいですか？</h4><p>エンティティの主キーは、非負の 64 ビット整数でなければなりません。</p>
<h4 id="What-is-the-maximum-amount-of-data-that-can-be-added-per-insert-operation" class="common-anchor-header">1回の挿入操作で追加できるデータの最大量はどれくらいですか？</h4><p>1回のINSERT操作で追加できるデータのサイズは、1,024 MBを超えてはなりません。これはgRPCによって課される制限です。</p>
<h4 id="Does-collection-size-impact-query-performance-when-searching-in-a-specific-partition" class="common-anchor-header">特定のパーティションを検索する場合、コレクションのサイズはクエリのパフォーマンスに影響しますか？</h4><p>いいえ。検索対象のパーティションが指定されている場合、Milvusは指定されたパーティションのみを検索します。</p>
<h4 id="Does-Milvus-need-to-load-the-entire-collection-when-partitions-are-specified-for-a-search" class="common-anchor-header">検索にパーティションを指定した場合、Milvusはコレクション全体を読み込む必要がありますか？</h4><p>検索に必要なデータによって異なります。検索結果に表示される可能性のあるすべてのパーティションは、検索前に読み込まれる必要があります。</p>
<ul>
<li>たとえば、特定のパーティションのみを検索したい場合は、すべてを読み込む必要はありません。<code translate="no">load_partition()</code> を呼び出して対象のパーティションを読み込み<em>、</em> <code translate="no">search()</code> メソッドの呼び出しでパーティションを指定してください<em>。</em></li>
<li>すべてのパーティションを検索したい場合は、<code translate="no">load_collection()</code> を呼び出して、すべてのパーティションを含むコレクション全体を読み込んでください。</li>
<li>検索前にコレクションまたは特定のパーティションの読み込みに失敗した場合、Milvusはエラーを返します。</li>
</ul>
<h4 id="Can-indexes-be-created-after-inserting-vectors" class="common-anchor-header">ベクトルの挿入後にインデックスを作成することはできますか？</h4><p>はい。以前に<code translate="no">create_index()</code> によってコレクションのインデックスが構築されている場合、Milvus はその後挿入されるベクトルに対して自動的にインデックスを構築します。ただし、Milvus は、新しく挿入されたベクトルがセグメント全体を埋めるまでインデックスを構築せず、新しく作成されるインデックスファイルは以前のものとは別個のものとなります。</p>
<h4 id="How-are-the-FLAT-and-IVFFLAT-indexes-different" class="common-anchor-header">FLAT インデックスと IVF_FLAT インデックスの違いは何ですか？</h4><p>IVF_FLAT インデックスは、ベクトル空間をリストクラスタに分割します。デフォルトのリスト値である 16,384 の場合、Milvus は対象ベクトルと 16,384 個のすべてのクラスタの重心との距離を比較し、最も近いクラスタを返します。 その後、Milvusは対象ベクトルと選択されたクラスター内のベクトルとの距離を比較し、最も近いベクトルを特定します。IVF_FLATとは異なり、FLATは対象ベクトルと他のすべてのベクトルとの距離を直接比較します。</p>
<p>ベクトルの総数が nlist にほぼ等しい場合、計算要件や検索パフォーマンスの点で、IVF_FLAT と FLAT の間に大きな差はありません。しかし、ベクトルの数が nlist の 2 倍以上になると、IVF_FLAT のパフォーマンス上の優位性が現れ始めます。</p>
<p>詳細については、「<a href="/docs/ja/v2.6.x/index.md">ベクトルインデックス</a>」を参照してください。</p>
<h4 id="How-does-Milvus-flush-data" class="common-anchor-header">Milvusはどのようにデータをフラッシュしますか？</h4><p>Milvusは、挿入されたデータがメッセージキューに取り込まれると成功を返します。ただし、この時点ではデータはまだディスクにフラッシュされていません。その後、Milvusのデータノードは、メッセージキュー内のデータを増分ログとして永続ストレージに書き込みます。<code translate="no">flush()</code> が呼び出されると、データノードはメッセージキュー内のすべてのデータを直ちに永続ストレージに書き込むよう強制されます。</p>
<h4 id="What-is-normalization-Why-is-normalization-needed" class="common-anchor-header">正規化とは何ですか？なぜ正規化が必要なのですか？</h4><p>正規化とは、ベクトルのノルムが1になるように変換するプロセスを指します。内積を用いてベクトルの類似度を計算する場合、ベクトルは正規化する必要があります。正規化後、内積はコサイン類似度と等しくなります。</p>
<p>詳細については、<a href="https://en.wikipedia.org/wiki/Unit_vector">ウィキペディアを</a>参照してください。</p>
<h4 id="Why-do-Euclidean-distance-L2-and-inner-product-IP-return-different-results" class="common-anchor-header">なぜユークリッド距離（L2）と内積（IP）では異なる結果が得られるのですか？</h4><p>正規化されたベクトルについては、ユークリッド距離（L2）は数学的に内積（IP）と等価です。これらの類似度指標で異なる結果が返される場合は、ベクトルが正規化されているかどうかを確認してください。</p>
<h4 id="Is-there-a-limit-to-the-total-number-of-collections-and-partitions-in-Milvus" class="common-anchor-header">Milvusにおけるコレクションとパーティションの総数に制限はありますか？</h4><p>はい。Milvusインスタンスでは、最大65,535個のコレクションを作成できます。既存のコレクション数を計算する際、Milvusはシャードとパーティションを含むすべてのコレクションをカウントします。</p>
<p>たとえば、すでに100個のコレクションを作成しており、そのうち60個には2つのシャードと4つのパーティションがあり、残りの40個には1つのシャードと12のパーティションがあると仮定します。現在のコレクション数は次のように計算できます：</p>
<pre><code translate="no">60 * 2 * 4 + 40 * 1 * 12 = 960
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-do-I-get-fewer-than-k-vectors-when-searching-for-topk-vectors" class="common-anchor-header"><code translate="no">topk</code> ベクトルを検索した際に、k個未満のベクトルしか得られないのはなぜですか？</h4><p>Milvusがサポートするインデックスのうち、IVF_FLATおよびIVF_SQ8はk-meansクラスタリング手法を実装しています。データ空間は<code translate="no">nlist</code> 個のクラスタに分割され、挿入されたベクトルはこれらのクラスタに分散されます。 その後、Milvusは<code translate="no">nprobe</code> 個の最も近いクラスターを選択し、対象ベクトルと選択されたクラスター内のすべてのベクトルとの距離を比較して、最終結果を返します。</p>
<p><code translate="no">nlist</code> および<code translate="no">topk</code> の値が大きく、nprobe の値が小さい場合、nprobe 個のクラスターに含まれるベクトルの数が<code translate="no">k</code> 未満になる可能性があります。そのため、<code translate="no">topk</code> 個の最近傍ベクトルを検索する際、返されるベクトルの数は<code translate="no">k</code> 未満となります。</p>
<p>これを回避するには、<code translate="no">nprobe</code> を大きくし、<code translate="no">nlist</code> と<code translate="no">k</code> を小さく設定してみてください。</p>
<p>詳細については、「<a href="/docs/ja/v2.6.x/index.md">Vector Index</a>」を参照してください。</p>
<h4 id="What-is-the-maximum-vector-dimension-supported-in-Milvus" class="common-anchor-header">Milvus でサポートされているベクトルの最大次元数は？</h4><p>Milvus はデフォルトで、最大 32,768 次元のベクトルを処理できます。<code translate="no">Proxy.maxDimension</code> の値を大きくすることで、より高次元のベクトルを扱うことが可能です。</p>
<h4 id="Does-Milvus-support-Apple-M1-CPU" class="common-anchor-header">MilvusはApple M1 CPUに対応していますか？</h4><p>はい、MilvusはApple M1/M2 CPUおよびその他のApple Siliconプロセッサに対応しています。Dockerイメージ、RPM/DEBパッケージ、およびMilvus Liteを通じてARM64がサポートされており、M1、M2、およびそれ以降のプロセッサを含むApple Siliconチップと互換性があります。</p>
<h4 id="What-data-types-does-Milvus-support-on-the-primary-key-field" class="common-anchor-header">Milvusは主キーフィールドでどのようなデータ型をサポートしていますか？</h4><p>現在のリリースでは、MilvusはINT64と文字列の両方をサポートしています。</p>
<h4 id="Is-Milvus-scalable" class="common-anchor-header">Milvusはスケーラブルですか？</h4><p>はい。Kubernetes上のHelm Chartを使用して、複数のノードからなるMilvusクラスターをデプロイできます。詳細については、<a href="/docs/ja/v2.6.x/scaleout.md">スケーリングガイド</a>を参照してください。</p>
<h4 id="What-are-growing-segment-and-sealed-segment" class="common-anchor-header">「成長セグメント」と「シールセグメント」とは何ですか？</h4><p>検索リクエストが送信されると、Milvusは増分データと履歴データの両方を検索します。 増分データとは最近の更新データを指し、これらは「成長セグメント」に格納されます。成長セグメントは、オブジェクトストレージに永続化される閾値に達するまでメモリにバッファリングされ、より効率的なインデックスが構築されます。一方、履歴データは少し前の更新データです。これらは「シール済みセグメント」にあり、オブジェクトストレージに永続化されています。 増分データと履歴データが合わせて、検索対象となるデータセット全体を構成します。この設計により、Milvusに取り込まれたデータは即座に検索可能になります。Milvus Distributedの場合、取り込まれたばかりのレコードがいつ検索結果に表示されるかを決定する要因は、より複雑になります。その詳細については、「<a href="https://milvus.io/docs/tune_consistency.md">一貫性レベル</a>」をご覧ください。</p>
<h4 id="Is-Milvus-available-for-concurrent-search" class="common-anchor-header">Milvusでは並列検索は可能ですか？</h4><p>はい。同じコレクションに対するクエリの場合、Milvusは増分データと履歴データを並行して検索します。ただし、異なるコレクションに対するクエリは順次実行されます。履歴データは極めて大規模なデータセットとなる可能性があるため、履歴データに対する検索は比較的時間がかかり、基本的に順次実行されます。</p>
<h4 id="Why-does-the-data-in-MinIO-remain-after-the-corresponding-collection-is-dropped" class="common-anchor-header">対応するコレクションが削除された後も、MinIO内のデータが残っているのはなぜですか？</h4><p>MinIO内のデータは、データのロールバックを容易にするため、一定期間保持されるように設計されています。</p>
<h4 id="Does-Milvus-support-message-engines-other-than-Pulsar" class="common-anchor-header">MilvusはPulsar以外のメッセージングエンジンもサポートしていますか？</h4><p>はい。Milvus 2.1.0 では Kafka がサポートされています。</p>
<h4 id="Whats-the-difference-between-a-search-and-a-query" class="common-anchor-header">検索とクエリの違いは何ですか？</h4><p>Milvusでは、ベクトル類似度検索は、類似度計算とベクトルインデックスによる高速化に基づいてベクトルを検索します。これに対し、ベクトルクエリは、ブール式に基づくスカラーフィルタリングを介してベクトルを検索します。 ブール式はスカラーフィールドまたは主キーフィールドでフィルタリングを行い、フィルタに一致するすべての結果を取得します。クエリでは、類似度メトリクスもベクトルインデックスも使用されません。</p>
<h4 id="Why-does-a-float-vector-value-have-a-precision-of-7-decimal-digits-in-Milvus" class="common-anchor-header">Milvus では、浮動小数点ベクトル値の精度はなぜ小数点以下 7 桁なのでしょうか？</h4><p>Milvusは、ベクトルをFloat32配列として格納することをサポートしています。Float32値の精度は小数点以下7桁です。1.3476964684980388のようなFloat64値であっても、Milvusはこれを1.347696として格納します。 したがって、Milvusからそのようなベクトルを取得すると、Float64値の精度は失われます。</p>
<h4 id="How-does-Milvus-handle-vector-data-types-and-precision" class="common-anchor-header">Milvusはベクトルのデータ型と精度をどのように扱っていますか？</h4><p>Milvusは、Binary、Float32、Float16、およびBFloat16のベクトル型をサポートしています。</p>
<ul>
<li>バイナリベクトル：バイナリデータを 0 と 1 のシーケンスとして格納し、画像処理や情報検索で使用されます。</li>
<li>Float32 ベクトル：デフォルトの保存形式で、小数点以下約 7 桁の精度を持ちます。Float64 値であっても Float32 の精度で保存されるため、取得時に精度が失われる可能性があります。</li>
<li>Float16およびBFloat16ベクトル：精度とメモリ使用量を削減します。Float16は帯域幅やストレージに制限のあるアプリケーションに適しており、BFloat16は表現範囲と効率のバランスが取れており、精度に大きな影響を与えることなく計算負荷を軽減するため、ディープラーニングで一般的に使用されます。</li>
</ul>
<h4 id="Does-Milvus-support-specifying-default-values-for-scalar-or-vector-fields" class="common-anchor-header">Milvusでは、スカラーフィールドやベクトルフィールドのデフォルト値の指定をサポートしていますか？</h4><p>現在、Milvus 2.4.x では、スカラーフィールドやベクトルフィールドのデフォルト値の指定はサポートされていません。この機能は今後のリリースで実装される予定です。</p>
<h4 id="Is-storage-space-released-right-after-data-deletion-in-Milvus" class="common-anchor-header">Milvusでは、データを削除するとすぐにストレージ領域が解放されますか？</h4><p>いいえ、Milvusでデータを削除しても、ストレージ領域は直ちに解放されません。データを削除するとエンティティは「論理的に削除済み」とマークされますが、実際の領域は即座に解放されない場合があります。その理由は以下の通りです：</p>
<ul>
<li><strong>コンパクション</strong>：Milvusはバックグラウンドで自動的にデータのコンパクションを行います。このプロセスでは、小さなデータセグメントを大きなセグメントに統合し、論理的に削除されたデータ（削除対象としてマークされたエンティティ）や、有効期限（TTL）を超えたデータを削除します。ただし、コンパクションでは新しいセグメントが生成されると同時に、古いセグメントは「Dropped」としてマークされます。</li>
<li><strong>ガベージコレクション</strong>：ガベージコレクション（GC）と呼ばれる別のプロセスが、これらの「Dropped」セグメントを定期的に削除し、それらが占有していたストレージ領域を解放します。これによりストレージの効率的な利用が確保されますが、削除から領域の解放までにわずかな遅延が生じる可能性があります。</li>
</ul>
<h4 id="Can-I-see-inserted-deleted-or-upserted-data-immediately-after-the-operation-without-waiting-for-a-flush" class="common-anchor-header">フラッシュを待たずに、操作直後に挿入、削除、またはアップサートされたデータを確認することはできますか？</h4><p>はい、Milvus では、ストレージとコンピューティングを分離したアーキテクチャを採用しているため、データの可視性はフラッシュ操作に直接結びついていません。一貫性レベルを設定することで、データの可読性を管理できます。</p>
<p>一貫性レベルを選択する際は、一貫性とパフォーマンスのトレードオフを考慮してください。即時の可視性が求められる操作には、「Strong」一貫性レベルを使用してください。書き込み速度を優先する場合は、より弱い一貫性レベルを選択してください（データがすぐに表示されない場合があります）。詳細については、<a href="/docs/ja/v2.6.x/tune_consistency.md">「一貫性」</a>を参照してください。</p>
<h4 id="After-enabling-the-partition-key-feature-what-is-the-default-value-of-numpartitions-in-Milvus-and-why" class="common-anchor-header">パーティションキー機能を有効にした場合、Milvusにおける<code translate="no">num_partitions</code> のデフォルト値は何か、またその理由は？</h4><p>パーティションキー機能が有効になっている場合、Milvusにおける<code translate="no">num_partitions</code> のデフォルト値は<code translate="no">16</code> に設定されます。このデフォルト値は、安定性とパフォーマンスの観点から選択されています。必要に応じて、<code translate="no">create_collection</code> 関数で値を指定することで、<code translate="no">num_partitions</code> の値を調整できます。</p>
<h4 id="Is-there-a-maximum-length-limit-for-scalar-filtering-expressions" class="common-anchor-header">スカラーフィルタリング式の最大長に制限はありますか？</h4><p>はい。スカラーフィルタリング式の最大長は、<code translate="no">milvus.yaml</code> 設定ファイルで定義されているRPC転送制限によって制限されます。具体的には、proxyセクション内の<code translate="no">serverMaxRecvSize</code> パラメータによって制限が設定されます。</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>デフォルトでは、各 RPC リクエストの最大サイズは 64MB です。したがって、処理を確実に成功させるためには、フィルタリング式の長さをこの制限以下に抑える必要があります。</p>
<h4 id="When-performing-a-bulk-vector-search-how-many-vectors-can-be-specified-at-once-Is-there-a-limit" class="common-anchor-header">一括ベクトル検索を実行する場合、一度に指定できるベクトルの数はいくつですか？制限はありますか？</h4><p>はい、一括ベクトル検索で指定できるベクトルの数は、<code translate="no">milvus.yaml</code> 設定ファイルで定義されているRPC転送サイズによって制限されます。この制限は、proxyセクション内の<code translate="no">serverMaxRecvSize</code> パラメータによって決定されます：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">proxy:</span>
  <span class="hljs-attr">grpc:</span>
    <span class="hljs-attr">serverMaxRecvSize:</span> <span class="hljs-number">67108864</span> <span class="hljs-comment"># The maximum size of each RPC request that the proxy can receive, unit: byte</span>
<button class="copy-code-btn"></button></code></pre>
<p>デフォルトでは、各 RPC リクエストの最大サイズは 64MB です。したがって、正常に実行するためには、次元データやメタデータを含めた入力ベクトルの合計サイズがこの制限以下でなければなりません。</p>
<h4 id="How-can-I-get-all-the-unique-value-of-a-given-scalar-field-from-a-collection" class="common-anchor-header">コレクションから特定のスカラーフィールドのすべての固有値を取得するにはどうすればよいですか？</h4><p>現時点では、これを実現する直接的な方法はありません。回避策として、query_iterator を使用して特定のフィールドのすべての値を取得し、その後手動で重複排除を行うことをお勧めします。Milvus 2.6 では、この機能に対する直接的なサポートを追加する予定です。query_iterator の使用例：</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># set up iterator</span>
iterator = client.query_iterator(
    collection_name=<span class="hljs-string">&quot;demo_collection&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;target&quot;</span>]
)
<span class="hljs-comment"># do iteration and store target values into value_set </span>
value_set = <span class="hljs-built_in">set</span>()
<span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
    res = iterator.<span class="hljs-built_in">next</span>()
    <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(res) == <span class="hljs-number">0</span>:
        <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;query iteration finished, close&quot;</span>)
        iterator.close()
        <span class="hljs-keyword">break</span>
    <span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-built_in">len</span>(res)):
        value_set.add(res[i][<span class="hljs-string">&quot;target&quot;</span>])

<span class="hljs-comment"># value_set will contain unique values for target column    </span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-are-the-limitations-of-using-dynamic-fields-For-example-are-there-size-limits-modification-methods-or-indexing-restrictions" class="common-anchor-header">動的フィールドの使用にはどのような制限がありますか？ 例えば、サイズ制限、変更方法、インデックス作成の制限などはありますか？</h4><p>動的フィールドは内部的にJSONフィールドとして表現されており、サイズ制限は65,536バイトです。upsert操作に対応しており、フィールドの追加や更新が可能です。ただし、Milvus 2.5.1の時点では、動的フィールドはインデックス作成に対応していません。JSONへのインデックス追加機能は、今後のリリースで導入される予定です。</p>
<h4 id="Does-Milvus-support-schema-changes" class="common-anchor-header">Milvusはスキーマの変更をサポートしていますか？</h4><p>Milvus バージョン 2.5.0 の時点では、スキーマの変更は、<code translate="no">mmap</code> パラメータなどのプロパティの調整といった特定の変更に限定されています。また、ユーザーはvarcharフィールドの<code translate="no">max_length</code> や、配列フィールドの<code translate="no">max_capacity</code> を変更することも可能です。ただし、スキーマ内のフィールドの追加や削除機能は今後のリリースで実装される予定であり、Milvus内でのスキーマ管理の柔軟性が向上する見込みです。</p>
<h4 id="Does-modifying-maxlength-for-VarChar-require-data-reorganization" class="common-anchor-header">VarCharのmax_lengthを変更する場合、データの再編成は必要ですか？</h4><p>いいえ、varcharフィールドの<code translate="no">max_length</code> を変更しても、コンパクションや再編成などのデータ再編成は必要ありません。この調整は主に、そのフィールドに新規挿入されるデータの検証基準を更新するものであり、既存のデータには影響を与えません。その結果、この変更は負荷が軽く、システムに大きなオーバーヘッドを課すことはありません。</p>
<h4 id="Still-have-questions" class="common-anchor-header">まだご質問がありますか？</h4><p>以下の方法があります：</p>
<ul>
<li>GitHubで<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>をご覧ください。質問をしたり、アイデアを共有したり、他のユーザーを支援したりすることを歓迎します。</li>
<li><a href="https://discord.com/invite/8uyFbECzPX">Discordチャンネル</a>に参加して、サポートを受けたり、オープンソースコミュニティと交流したりしてください。</li>
</ul>
