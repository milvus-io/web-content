---
id: bulk_import_in_cdc_replication.md
summary: CDCレプリケーションを使用しているMilvusクラスターに対して、一括インポートを実行する方法について学びましょう。
title: CDCレプリケーションにおける一括インポート
---
<h1 id="Bulk-Import-in-CDC-Replication" class="common-anchor-header">CDCレプリケーションにおける一括インポート<button data-href="#Bulk-Import-in-CDC-Replication" class="anchor-icon" translate="no">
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
    </button></h1><p>このガイドでは、CDCレプリケーショントポロジの一部であるMilvusクラスターに対して一括インポートを実行する方法について説明します。レプリケーションを行うクラスターでは、プライマリクラスターとスタンバイクラスター全体でインポートが単一の順序付きポイントとしてコミットされるように、一括インポートでは2フェーズコミット（2PC）を使用する必要があります。</p>
<p>このガイドでは、プライマリ・クラスタをソース側の Milvus クラスタ、スタンバイ・クラスタをターゲット側の Milvus クラスタとします。</p>
<p>開始する前に、クラスタ間でCDCレプリケーションがすでに設定されていることを確認してください。詳細については、<a href="/docs/ja/set_up_cdc_replication.md">「CDCレプリケーションの設定</a>」を参照してください。</p>
<h2 id="Why-2PC-is-required" class="common-anchor-header">2PCが必要な理由<button data-href="#Why-2PC-is-required" class="anchor-icon" translate="no">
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
    </button></h2><p>通常のバルクインポートでは、インポートジョブが終了すると自動的にコミットされ、インポートされたデータが即座に表示されます。CDCレプリケーショントポロジーでは、プライマリクラスタとスタンバイクラスタがインポートされたデータを同じ論理的な時点で表示可能にする必要があるため、この動作は許可されません。</p>
<p>その代わりに、<code translate="no">auto_commit=false</code> を設定して、インポートを2フェーズコミットモードで実行してください：</p>
<ol>
<li><p><strong>インポートフェーズ</strong>：Milvusはプライマリクラスタにデータをロードし、インポートをスタンバイクラスタにレプリケートしますが、インポートされたデータは非可視のままです。インポートジョブは「<code translate="no">Uncommitted</code> 」状態で停止し、待機します。</p></li>
<li><p><strong>コミットフェーズ</strong>：プライマリクラスタ上でインポートジョブを明示的にコミットします。コミットは単一の順序付きフェンスとしてスタンバイクラスタにレプリケートされるため、両方のクラスタが同じ論理的な時点でインポートされたデータを可視化します。</p></li>
</ol>
<h2 id="Step-1-Enable-import-in-a-replicating-cluster" class="common-anchor-header">手順 1: レプリケーションクラスタでのインポートを有効にする<button data-href="#Step-1-Enable-import-in-a-replicating-cluster" class="anchor-icon" translate="no">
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
    </button></h2><p>レプリケーションクラスタでのインポートは、デフォルトでは無効になっています。プライマリクラスタとスタンバイクラスタの両方で、<code translate="no">dataCoord.import.enableInReplicatingCluster</code> を<code translate="no">true</code> に設定して有効にします。</p>
<p>Milvus Operator を使用して Milvus をデプロイする場合は、各 `<code translate="no">Milvus</code> ` リソースの `<code translate="no">spec.config</code> ` に以下の設定を追加してください:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">spec:</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">dataCoord:</span>
      <span class="hljs-attr">import:</span>
        <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">milvus.yaml</code> を通じて Milvus を直接設定する場合は、以下の設定を追加してください:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">dataCoord:</span>
  <span class="hljs-attr">import:</span>
    <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>この設定はリフレッシュ可能であるため、完全な再起動を行わなくても有効になります。</p>
<p>この設定を有効にすると、レプリケーションクラスタは<code translate="no">auto_commit=false</code> を含むインポートのみを受け入れます。以下の表に、一般的に拒否されるリクエストの一例を示します：</p>
<table>
<thead>
<tr><th>状況</th><th>エラーメッセージ</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">dataCoord.import.enableInReplicatingCluster</code> が有効になっていない</td><td><code translate="no">import in replicating cluster is not supported yet</code></td></tr>
<tr><td><code translate="no">auto_commit=true</code> が送信された</td><td><code translate="no">auto_commit=true import in replicating cluster is not supported</code></td></tr>
</tbody>
</table>
<h2 id="Step-2-Run-a-2PC-import" class="common-anchor-header">ステップ 2: 2PC インポートを実行する<button data-href="#Step-2-Run-a-2PC-import" class="anchor-icon" translate="no">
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
    </button></h2><p>すべてのインポート呼び出しをプライマリクラスタに対して実行してください。インポートされたデータとコミットの決定は自動的にスタンバイクラスタにレプリケートされるため、スタンバイクラスタ側でインポートを送信したりコミットしたりしないでください。</p>
<p>各クラスターは、それぞれのオブジェクトストレージからインポートファイルを読み取ります。インポートするファイルがプライマリおよびスタンバイの両方のオブジェクトストレージに存在することを確認してください。ファイルを両方のクラスターにアップロードするか、両方のクラスターが読み取れるオブジェクトストレージを使用できます。スタンバイクラスターにファイルが存在しない場合、レプリケートされたインポートは「オブジェクトが見つかりません」というエラーで失敗します。</p>
<p>以下の例では、<code translate="no">pymilvus.bulk_writer</code> の REST ベースのインポートヘルパーを使用しています。<code translate="no">url</code> の値は、他の API 呼び出しで使用するのと同じ Milvus アドレスです。</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import, commit_import, get_import_progress

primary_url = <span class="hljs-string">&quot;http://127.0.0.1:19530&quot;</span>
standby_url = <span class="hljs-string">&quot;http://127.0.0.1:19531&quot;</span>

collection_name = <span class="hljs-string">&quot;demo_collection&quot;</span>

<span class="hljs-comment"># Object-storage paths of the files to import. Prepare these files the same</span>
<span class="hljs-comment"># way as a normal bulk import, for example by using BulkWriter.</span>
files = [
    [<span class="hljs-string">&quot;import-data/part-1.parquet&quot;</span>],
]


<span class="hljs-keyword">def</span> <span class="hljs-title function_">wait_for_state</span>(<span class="hljs-params">url, job_id, target_state, timeout=<span class="hljs-number">600</span></span>):
    deadline = time.time() + timeout
    <span class="hljs-keyword">while</span> time.time() &lt; deadline:
        resp = get_import_progress(url=url, job_id=job_id)
        data = resp.json().get(<span class="hljs-string">&quot;data&quot;</span>, {})
        state = data.get(<span class="hljs-string">&quot;state&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;[<span class="hljs-subst">{url}</span>] job <span class="hljs-subst">{job_id}</span> state=<span class="hljs-subst">{state}</span>, progress=<span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;progress&#x27;</span>)}</span>&quot;</span>)

        <span class="hljs-keyword">if</span> state == target_state:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> state == <span class="hljs-string">&quot;Failed&quot;</span>:
            <span class="hljs-keyword">raise</span> RuntimeError(
                <span class="hljs-string">f&quot;import job <span class="hljs-subst">{job_id}</span> failed on <span class="hljs-subst">{url}</span>: <span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;reason&#x27;</span>)}</span>&quot;</span>
            )

        time.sleep(<span class="hljs-number">3</span>)

    <span class="hljs-keyword">raise</span> TimeoutError(<span class="hljs-string">f&quot;job <span class="hljs-subst">{job_id}</span> did not reach <span class="hljs-subst">{target_state}</span> on <span class="hljs-subst">{url}</span>&quot;</span>)


<span class="hljs-comment"># Start a 2PC import on the primary cluster. In a replicating cluster,</span>
<span class="hljs-comment"># auto_commit=false is required, and the job stops at the Uncommitted state.</span>
resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=files,
    options={<span class="hljs-string">&quot;auto_commit&quot;</span>: <span class="hljs-string">&quot;false&quot;</span>},
)
job_id = resp.json()[<span class="hljs-string">&quot;data&quot;</span>][<span class="hljs-string">&quot;jobId&quot;</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;started 2PC import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until both clusters report Uncommitted. The same job ID is used on the</span>
<span class="hljs-comment"># primary and standby clusters because the import is replicated through CDC.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)

<span class="hljs-comment"># Commit once on the primary cluster. Do not commit on the standby cluster.</span>
commit_import(url=primary_url, job_id=job_id)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;committed import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until the import is completed and visible on both clusters.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;import committed and visible on both clusters&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Why-wait-for-Uncommitted-on-both-clusters" class="common-anchor-header">両方のクラスターで<code translate="no">Uncommitted</code> を待つ理由<button data-href="#Why-wait-for-Uncommitted-on-both-clusters" class="anchor-icon" translate="no">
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
    </button></h3><p>スタンバイクラスタでのインポートが完了する前にコミットを行ってもデータが破損することはありませんが、コミットが適用される時点でスタンバイクラスタはまだ追いついていない状態です。プライマリクラスタとスタンバイクラスタの両方が<code translate="no">Uncommitted</code> を報告するまで待つことで、インポートされたデータが完全にレプリケートされ、両クラスタが同時にデータを公開できる状態にあることが確認できます。</p>
<h2 id="Step-3-Verify-the-data" class="common-anchor-header">ステップ 3: データの確認<button data-href="#Step-3-Verify-the-data" class="anchor-icon" translate="no">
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
    </button></h2><p>ジョブが「<code translate="no">Completed</code> 」状態に達すると、インポートされたエンティティは両方のクラスタで表示可能になります。プライマリクラスタでコレクションをロードしてクエリを実行し、次にスタンバイクラスタでコレクションを手動でロードせずに同じクエリを実行し、インポートされたエンティティが両方のクラスタに存在することを確認してください。</p>
<p>スタンバイクラスタは、スタンバイ状態にある間は読み取り専用です。インポート、コミット、その他の DDL または DCL 操作を、スタンバイクラスタに直接実行しないでください。これらの操作はプライマリクラスタで実行し、CDC レプリケーションによってスタンバイクラスタに適用されるようにしてください。</p>
<h2 id="Snapshot-sourced-imports-and-the-CDC-time-boundary" class="common-anchor-header">スナップショットをソースとするインポートとCDCの時間境界<button data-href="#Snapshot-sourced-imports-and-the-CDC-time-boundary" class="anchor-icon" translate="no">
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
    </button></h2><p>Parquet<a href="/docs/ja/manage-snapshots.md">ファイルではなくスナップショットからインポートして</a>CDC レプリケーションを行うクラスタの初期化を行う場合、追加の境界に関する問題が発生します。スナップショットバンドルはソースクラスタがフラッシュした直後に凍結されますが、そのバンドルには、CDC レプリケーションがアンカーされたフラッシュ位置<em>の後に</em>書き込まれた行が含まれている可能性があります。 その位置からCDCを再生しながらバンドル全体をインポートすると、スタンバイクラスタ上でスナップショットの末尾が重複してしまいます。</p>
<p>スナップショットをソースとするインポートでは、<code translate="no">snapshot_pch_end_ts</code> オプションを指定して、ソースのフラッシュポイントでバンドルを切り離してください。このオプションは、Milvus 3.0.8および3.0.5のホットフィックスリリースで利用可能です：</p>
<pre><code translate="no" class="language-python">resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=[[<span class="hljs-string">&quot;snapshots/demo_collection/metadata.json&quot;</span>]],  <span class="hljs-comment"># exact snapshot metadata path</span>
    options={
        <span class="hljs-string">&quot;backup&quot;</span>: <span class="hljs-string">&quot;true&quot;</span>,
        <span class="hljs-string">&quot;source_type&quot;</span>: <span class="hljs-string">&quot;snapshot&quot;</span>,
<span class="highlighted-wrapper-line">        <span class="hljs-string">&quot;snapshot_pch_end_ts&quot;</span>: <span class="hljs-string">&#x27;{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}&#x27;</span>,</span>
    },
)
<button class="copy-code-btn"></button></code></pre>
<p>値は、ソースコレクションの各書き込みチャネルを、そのチャネルのフラッシュ済みデータのタイムスタンプにマッピングする JSON オブジェクトです。例：<code translate="no">{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}</code> 。動作：</p>
<ul>
<li>境界値は<strong>包含的</strong>です。つまり、タイムスタンプが境界値と等しい行はインポートされますが、これらはCDC重複排除ルール（<code translate="no">TimeTick &lt;= checkpoint</code> ）に一致するため、リプレイされません。境界値を超える行はインポートから除外され、CDCリプレイに委ねられます。</li>
<li>各ソースファイルは、そのチャネルの境界値とジョブの<code translate="no">end_ts</code> 範囲のうち、小さい方の値まで読み込まれます。境界値を超えた削除操作も、早期に適用されるのではなく、CDCリプレイに委ねられます。</li>
<li>スナップショットデータに現れるすべての書き込みチャネルは、マップ内で名前が指定されている必要があります。スナップショットが使用するチャネルがマップから省略されているジョブは、展開中に失敗します。これにより、未カットのチャネルが黙ってインポートされるのを防ぎます。</li>
<li>このオプションは<code translate="no">source_type=snapshot</code> と組み合わせてのみ有効であり、それ以外のインポートジョブで指定された場合は拒否されます。値は、チャネル名とタイムスタンプを対応付けるJSONオブジェクトでなければならず、最大64 KiBで、各チャネル名は1回のみ指定可能です。形式が不正な値、空のマップ、およびスナップショットデータに属さないチャネル名は拒否されます。</li>
</ul>
<p>マップとCDCレプリケーションのチェックポイントの両方を、ソースクラスターでの同一の<code translate="no">FlushAll</code> 呼び出しから導出してください。FlushAllは各書き込みチャネルをそれぞれの位置でフラッシュし、その位置をレスポンスで報告するため、これらを境界として使用することで、インポートをチェックポイントと正確に整合させることができます。 チェックポイントより下限が設定されている場合、2つの間のギャップにある行が黙って失われます。上限が設定されている場合、重複する部分が複製されます。スナップショットのインポートフローで説明されているように、スナップショットの取得中およびカットが確定するまでは、ソースクラスター上のインポートジョブを一時停止してください。</p>
<h2 id="FAQ" class="common-anchor-header">よくある質問<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Which-cluster-should-I-run-the-import-and-commit-on" class="common-anchor-header">インポートとコミットはどちらのクラスタで実行すべきですか？<button data-href="#Which-cluster-should-I-run-the-import-and-commit-on" class="anchor-icon" translate="no">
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
    </button></h3><p>インポートとコミットはプライマリクラスタで実行してください。スタンバイクラスタは、CDCレプリケーションを通じて、インポートされたデータとコミットの両方を受け取ります。</p>
<h3 id="Do-I-need-to-commit-on-the-standby-cluster" class="common-anchor-header">スタンバイ・クラスタでコミットを行う必要がありますか？<button data-href="#Do-I-need-to-commit-on-the-standby-cluster" class="anchor-icon" translate="no">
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
    </button></h3><p>いいえ。プライマリクラスタでコミットを行うと、そのコミットは単一の順序付きフェンスとしてスタンバイクラスタにレプリケートされます。</p>
<h3 id="Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="common-anchor-header">なぜインポートが「<code translate="no">import in replicating cluster is not supported yet</code> 」というエラーで失敗するのですか？<button data-href="#Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">dataCoord.import.enableInReplicatingCluster</code> そのクラスタでは有効になっていません。プライマリクラスタとスタンバイクラスタの両方で、<code translate="no">true</code> に設定してください。</p>
<h3 id="Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="common-anchor-header"><code translate="no">auto_commit=true import in replicating cluster is not supported</code> が有効な場合、インポートが失敗するのはなぜですか？<button data-href="#Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="anchor-icon" translate="no">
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
    </button></h3><p>レプリケーションを行うクラスタでは、<code translate="no">auto_commit=false</code> を使用した 2PC インポートのみが受け入れられます。インポートリクエストで `<code translate="no">options={&quot;auto_commit&quot;: &quot;false&quot;}</code> ` を設定してください。</p>
<h3 id="Where-do-I-get-the-timestamps-for-snapshotpchendts" class="common-anchor-header"><code translate="no">snapshot_pch_end_ts</code> のタイムスタンプはどこから取得しますか？<button data-href="#Where-do-I-get-the-timestamps-for-snapshotpchendts" class="anchor-icon" translate="no">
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
    </button></h3><p>CDCレプリケーションのアンカーとなる、ソースクラスターからの<code translate="no">FlushAll</code> 呼び出しから取得します。FlushAllは各書き込みチャネルをその位置でフラッシュし、レスポンス内でチャネルごとの位置を報告します。それらの値を包含境界として使用し、同じレスポンスから導出されたチェックポイントからレプリケーションを再開してください。<code translate="no">FlushAll</code> の応答において、チャネルごとの位置情報は、物理チャネルとフラッシュされたメッセージの対応表である<code translate="no">flush_all_msgs</code> 内のメッセージのフラッシュタイムスタンプです。従来の<code translate="no">flush_all_ts</code> フィールドは、チャネル全体での最大位置を報告します。</p>
