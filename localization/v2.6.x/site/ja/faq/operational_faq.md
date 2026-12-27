---
id: operational_faq.md
summary: Milvusの運用に関するよくある質問の回答をご覧ください。
title: 運用に関するよくある質問
---
<h1 id="Operational-FAQ" class="common-anchor-header">運用に関するよくある質問<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">QueryNode デリゲーターとは何ですか？また、その役割は何ですか？</h4><p>コレクションが読み込まれる際、QueryNodeはメッセージキューから送信される挿入および削除メッセージを受け取るために、DMLチャネルを購読します。これらのチャネルを購読するQueryNode（デリゲーターと呼ばれる）は、以下の役割を担います：</p>
<ul>
<li>継続的な挿入処理により追加のメモリを必要とする増加セグメントの管理。</li>
<li>削除メッセージを受信し、関連するセグメントを保持している他のQueryNodeにそれらを転送すること。</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">コレクションのデリゲーターノードを特定するにはどうすればよいですか？</h4><p>Birdwatcherを使用します。</p>
<p><a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">以下の手順</a>に従ってBirdwatcherをインストールし、次のコマンドを実行します：</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">クエリノードのメモリ使用量に不均衡が生じた場合、どのパラメータを調整できますか？</h4><p>一部のクエリノードがデリゲーターとして機能し、より多くのRAMを使用するため、クエリノード間のメモリ使用量にばらつきが生じることがあります。デリゲーターのメモリ使用量が高い場合は、queryCoord.delegatorMemoryOverloadFactor を調整して、シールドされたセグメントを他のノードにオフロードし、RAM使用量を削減してください。</p>
<ul>
<li>デフォルト値は 0.1 です。</li>
<li>この値を大きくする（例：0.3以上）と、システムは過負荷状態のデリゲーターから他のクエリノードへより多くのシールドセグメントをオフロードし、メモリ使用量のバランス調整に役立ちます。また、値を1まで増やすことも試すことができます。これにより、デリゲーターノードにはシールドセグメントが読み込まれなくなります。</li>
</ul>
<p>クラスタを再起動したくない場合は、birdwatcher を使用して milvus の設定を変更できます:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">コレクションの shard_num を設定するには？</h4><p>ベストプラクティスとして、次元が768のベクトルを含むコレクションの場合、約1億ベクトルあたり少なくとも1つのシャードを使用することを推奨します。書き込み負荷の高いユースケースでは、約1億ベクトルあたり4つのシャードを使用してください。</p>
<p>例えば、ベクトルが1億個ある場合は1～4シャードを使用します。ベクトルが5億個ある場合は、5～10シャードを使用します。</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Docker HubからMilvusのDockerイメージを取得できなかった場合はどうすればよいですか？</h4><p>Docker Hub から Milvus の Docker イメージの取得に失敗した場合は、他のレジストリミラーを追加してみてください。</p>
<p>中国本土のユーザーは、<strong>/etc.docker/daemon.json</strong> 内の registry-mirrors 配列に「https://registry.docker-cn.com」という URL を追加してください。</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Milvusのインストールと実行には、Dockerしか方法はありませんか？</h4><p>DockerはMilvusをデプロイするための効率的な方法ですが、唯一の方法ではありません。ソースコードからMilvusをデプロイすることも可能です。これにはUbuntu（18.04以降）またはCentOS（7以降）が必要です。詳細については、「<a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">ソースコードからのMilvusのビルド</a>」を参照してください。</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">リコールに影響を与える主な要因は何ですか？</h4><p>リコール率は主に、インデックスの種類と検索パラメータによって影響を受けます。</p>
<p>FLATインデックスの場合、Milvusはコレクション内を網羅的にスキャンし、100%のヒット率を実現します。</p>
<p>IVFインデックスの場合、nprobeパラメータによってコレクション内での検索範囲が決まります。nprobeの値を大きくすると、検索されるベクトルの割合とリコール率は向上しますが、クエリのパフォーマンスは低下します。</p>
<p>HNSWインデックスの場合、efパラメータによってグラフ検索の幅が決まります。efの値を大きくすると、グラフ上で検索されるノードの数とリコール率は向上しますが、クエリのパフォーマンスは低下します。</p>
<p>詳細については、「<a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">ベクトルインデックス</a>」を参照してください。</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">設定ファイルへの変更が反映されなかったのはなぜですか？</h4><p>Milvusは、実行中の設定ファイルの変更をサポートしていません。設定ファイルの変更を反映させるには、Milvus Dockerを再起動する必要があります。</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Milvusが正常に起動したかどうかを確認するにはどうすればよいですか？</h4><p>Docker Compose を使用して Milvus を起動した場合は、<code translate="no">docker ps</code> を実行して、実行中の Docker コンテナの数を確認し、Milvus サービスが正しく起動しているかを確認してください。</p>
<p>Milvus スタンドアロンの場合、少なくとも 3 つの Docker コンテナが実行されていることを確認できるはずです。そのうち 1 つが Milvus サービス、残りの 2 つが etcd 管理サービスおよびストレージサービスです。詳細については、<a href="/docs/ja/v2.6.x/install_standalone-docker.md">「Milvus スタンドアロンのインストール」</a>を参照してください。</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">ログファイルの時刻がシステム時刻と異なるのはなぜですか？</h4><p>この時間差は、通常、ホストマシンが協定世界時（UTC）を使用していないことが原因です。</p>
<p>Docker イメージ内のログファイルは、デフォルトで UTC を使用します。ホストマシンが UTC を使用していない場合、この問題が発生する可能性があります。</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">自分のCPUがMilvusに対応しているかどうかはどうすればわかりますか？</h4><p>Milvusの演算処理は、CPUがSIMD（Single Instruction, Multiple Data）拡張命令セットに対応しているかどうかに依存します。CPUがSIMD拡張命令セットに対応しているかどうかは、Milvus内でのインデックス構築およびベクトル類似度検索において極めて重要です。お使いのCPUが、以下のSIMD命令セットのうち少なくとも1つに対応していることを確認してください：</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>lscpu コマンドを実行して、お使いの CPU が上記の SIMD 命令セットに対応しているかどうかを確認してください：</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Milvusの起動時に「<code translate="no">illegal instruction</code> 」と表示されるのはなぜですか？</h4><p>Milvus を実行するには、お使いの CPU が SSE4.2、AVX、AVX2、または AVX512 のいずれかの SIMD 命令セットに対応している必要があります。Milvus が正常に動作するためには、CPU がこれら少なくとも 1 つに対応している必要があります。起動時に「<code translate="no">illegal instruction</code> 」というエラーが返される場合は、お使いの CPU が上記の 4 つの命令セットのいずれもサポートしていないことを示しています。</p>
<p>「<a href="/docs/ja/v2.6.x/prerequisite-docker.md">CPUのSIMD命令セットのサポート状況</a>」を参照してください。</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">WindowsにMilvusをインストールできますか？</h4><p>はい。ソースコードからコンパイルするか、バイナリパッケージを使用して、WindowsにMilvusをインストールできます。</p>
<p><a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Windows への Milvus</a>のインストール方法については、「<a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Windows での Milvus の実行</a>」を参照してください。</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Windowsでpymilvusをインストール中にエラーが発生しました。どうすればよいですか？</h4><p>以下のコマンドを実行して、pymilvusを最新バージョンに更新してみてください。</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">インターネットに接続していない状態でMilvusをデプロイできますか？</h4><p>はい。Milvusはオフライン環境でもインストールできます。詳細については、「<a href="/docs/ja/v2.6.x/install_offline-helm.md">Milvusのオフラインインストール</a>」をご覧ください。</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Milvus によって生成されたログはどこで確認できますか？</h4><p>Milvusのログはデフォルトでstout（標準出力）およびstderr（標準エラー出力）に出力されますが、本番環境ではログを永続ボリュームにリダイレクトすることを強く推奨します。これを行うには、<strong>milvus.yaml内の</strong> <code translate="no">log.file.rootPath</code> <strong>を</strong>更新してください。また、<code translate="no">milvus-helm</code> チャートを使用してMilvusをデプロイする場合は、まず<code translate="no">--set log.persistence.enabled=true</code> でログの永続化を有効にする必要があります。</p>
<p>設定を変更していない場合は、`kubectl logs<pod-name> ` または `docker logs CONTAINER` を実行することで、ログを見つけることができます。</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">セグメントにデータを挿入する前に、そのセグメントのインデックスを作成することはできますか？</h4><p>はい、可能です。ただし、各セグメントをインデックス化する前に、1回あたり256 MBを超えないようにデータをバッチ単位で挿入することをお勧めします。</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">複数の Milvus インスタンス間で 1 つの etcd インスタンスを共有できますか？</h4><p>はい、複数の Milvus インスタンス間で 1 つの etcd インスタンスを共有できます。そのためには、各 Milvus インスタンスを起動する前に、それぞれの設定ファイルで `<code translate="no">etcd.rootPath</code> ` をインスタンスごとに異なる値に変更する必要があります。</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">複数の Milvus インスタンス間で Pulsar インスタンスを共有できますか？</h4><p>はい、複数の Milvus インスタンス間で 1 つの Pulsar インスタンスを共有できます。そのためには、</p>
<ul>
<li>Pulsarインスタンスでマルチテナント機能が有効になっている場合は、Milvusインスタンスごとに個別のテナントまたはネームスペースを割り当てることを検討してください。そのためには、Milvusインスタンスの構成ファイル内で、<code translate="no">pulsar.tenant</code> または<code translate="no">pulsar.namespace</code> を、各インスタンスごとに一意の値に変更してから起動する必要があります。</li>
<li>Pulsarインスタンスでマルチテナント機能を有効にする予定がない場合は、Milvusインスタンスの構成ファイル内の<code translate="no">msgChannel.chanNamePrefix.cluster</code> を、各インスタンスごとに一意の値に変更してから起動することを検討してください。</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">1つのMinIOインスタンスを複数のMilvusインスタンスで共有することはできますか？</h4><p>はい、1つのMinIOインスタンスを複数のMilvusインスタンスで共有できます。そのためには、各Milvusインスタンスの構成ファイル内で、起動前に<code translate="no">minio.rootPath</code> を各インスタンスごとに一意の値に変更する必要があります。</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">「<code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> 」というエラーメッセージが表示された場合はどうすればよいですか？</h4><p>エラーメッセージ「<code translate="no">Illegal uri [example.db]</code> 」は、この接続タイプをサポートしていない古いバージョンの PyMilvus を使用して Milvus Lite に接続しようとしていることを示しています。この問題を解決するには、Milvus Lite への接続をサポートするバージョン 2.4.2 以上に PyMilvus をアップグレードしてください。</p>
<p>以下のコマンドを使用して、PyMilvus をアップグレードできます：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">検索/クエリで指定した<code translate="no">limit</code> よりも結果が少ないのはなぜですか？</h4><p>指定した<code translate="no">limit</code> よりも少ない結果が返される理由はいくつか考えられます：</p>
<ul>
<li><p><strong>データの制限</strong>：コレクションに含まれるエンティティの数が、指定した上限を満たすのに十分でない可能性があります。コレクション内のエンティティの総数が上限を下回っている場合、当然ながら結果の数は少なくなります。</p></li>
<li><p><strong>主キーの重複</strong>：複数のエンティティが同じキーを共有している場合、検索またはクエリの結果に含まれる一意の主キーの数が、要求された数より少なくなることがあります。<a href="#how-do-i-identify-entities-with-duplicate-primary-keys">「主キーが重複しているエンティティを特定するには？」を</a>参照<a href="#how-do-i-identify-entities-with-duplicate-primary-keys">してください</a>。</p></li>
<li><p><strong>一致するエンティティが不足している</strong>：検索フィルタリング式が厳しすぎるため、類似性の閾値を満たすエンティティが少なくなっている可能性があります。検索に設定された条件が厳しすぎると、一致するエンティティが十分になく、予想よりも少ない結果しか得られません。</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">重複する主キーを持つエンティティを特定するにはどうすればよいですか？</h4><p>クエリおよびベクトル検索の結果では、主キーを共有するエンティティが除外される場合があります。検索制限を緩和したり、クエリイテレータを使用してクエリ結果をページ単位で処理したりしても、重複レコードを見落とす可能性があります。</p>
<p>コレクション全体の監査を行うには、互換性のある<a href="https://github.com/zilliztech/spark-milvus#version-compatibility">Milvus Spark コネクタ</a>を使用してください。まず、同じ Milvus バージョン、コネクタバージョン、およびストレージ構成でスキャンをテストします。主キーを共有し、別のフィールドが異なる 2 行を挿入し、スキャンによって両方の行が返されることを確認します。</p>
<p>対象コレクションをスキャンしてSpark DataFrameに取り込みます。行を主キーでグループ化し、カウントが1より大きいキーを保持し、それらのキーを同じDataFrameに再結合して、一致する行を取得します。スキャンが監査対象のレコードを網羅していることを確認できない場合は、その結果を部分的なインベントリとして扱ってください。</p>
<p>統合の例については、<a href="/docs/ja/v2.6.x/integrate_with_spark.md">「Apache Spark と Milvus の併用」を</a>参照してください。</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. 原因と解決策は？</h4><p>このエラーは、WindowsプラットフォームでMilvus Liteを使用しようとした際に発生します。Milvus Liteは主にLinux環境向けに設計されており、Windowsに対するネイティブサポートがない可能性があります。</p>
<p>解決策は、Linux環境を利用することです：</p>
<ul>
<li>Linuxベースのオペレーティングシステムまたは仮想マシンを使用して、Milvus Liteを実行してください。</li>
<li>この方法により、ライブラリの依存関係や機能との互換性が確保されます。</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Milvusにおける「長さが最大長を超えています」というエラーとは何ですか？また、これをどのように理解し、対処すればよいですか？</h4><p>Milvusにおける「長さが最大長を超えています」というエラーは、データ要素のサイズがコレクションまたはフィールドの最大許容サイズを超えた場合に発生します。以下にいくつかの例と説明を示します：</p>
<ul>
<li><p>JSONフィールドのエラー：<code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>文字列の長さに関するエラー：<code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>VarCharフィールドのエラー：<code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>これらのエラーを理解し、対処するには：</p>
<ul>
<li>Pythonの<code translate="no">len(str)</code> は、バイト単位のサイズではなく、文字数を表していることを理解してください。</li>
<li>VARCHARやJSONのような文字列ベースのデータ型については、<code translate="no">len(bytes(str, encoding='utf-8'))</code> を使用して実際のバイト単位のサイズを算出してください。これが、Milvusが「max-length」として使用する値です。</li>
</ul>
<p>Pythonでの例:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. このエラーの原因と解決方法は？</h4><p>このエラーは、Milvus Liteをサポートしていない古いバージョンのpymilvusを使用してMilvus Liteに接続しようとしていることを示しています。これを解決するには、pymilvusをバージョン2.4.2以上にアップグレードしてください。このバージョンではMilvus Liteへの接続がサポートされています。アップグレードするには、次のコマンドを使用してください：</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">まだ質問がありますか？</h4><p>以下の方法があります：</p>
<ul>
<li>GitHubで<a href="https://github.com/milvus-io/milvus/issues">Milvus</a>をご覧ください。質問をしたり、アイデアを共有したり、他のユーザーを支援したりしてください。</li>
<li><a href="https://discuss.milvus.io/">Milvusフォーラム</a>や<a href="https://discord.com/invite/8uyFbECzPX">Discordチャンネル</a>に参加して、サポートを受けたり、オープンソースコミュニティと交流したりしてください。</li>
</ul>
