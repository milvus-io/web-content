---
id: manage-file-resources.md
title: ファイルリソースの管理
summary: Milvusのテキストアナライザが実行時に読み込める外部辞書ファイルを登録・管理します。
---
<h1 id="Manage-File-Resources" class="common-anchor-header">ファイルリソースの管理<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p><strong>ファイルリソース</strong>とは、テキストアナライザーが実行時に使用する外部辞書ファイルへの参照であり、サーバーに登録されたものです。Milvus 3.0 では、以下の 4 つのアナライザーコンポーネントが、インライン配列ではなくファイルリソースから辞書を読み込むことができます：</p>
<table>
   <tr>
     <th><p><strong>アナライザコンポーネント</strong></p></th>
     <th><p><strong>ファイルリソースを受け入れるパラメータ</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/ja/jieba-tokenizer.md">Jieba トークナイザー</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ja/stop-filter.md">ストップフィルター</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ja/decompounder-filter.md">複合語分解フィルター</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/ja/synonym-filter.md">同義語フィルター</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>ファイルリソースは、インライン辞書配列に関する2つの実用上の問題を解決します。</p>
<ul>
<li><p>実際の辞書は規模が大きい。中国語のJieba語彙は数万行にも及ぶことがあり、同義語テーブルは通常、数千のルールから構成される。これらをアナライザの設定にインラインで組み込むことは現実的ではない。</p></li>
<li><p>通常、同じ辞書は複数のコレクションで共有されます。一度登録して名前で参照することで、スキーマをコンパクトに保ち、辞書の更新を単一の操作で済ませることができます。</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">ファイルリソースの種類<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvusは、管理上の役割が異なる2種類のファイルリソースをサポートしています：</p>
<table>
   <tr>
     <th><p><strong>タイプ</strong></p></th>
     <th><p><strong>ファイルの保存場所</strong></p></th>
     <th><p><strong>ファイルの管理担当者</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>リモート</strong></p></td>
     <td><p>Milvusクラスターがすでに使用するように設定されているオブジェクトストア（MinIO / S3 / GCS / Azure）内</p></td>
     <td><p>Milvusは、<code translate="no">add_file_resource</code> /<code translate="no">remove_file_resource</code> /<code translate="no">list_file_resources</code> のクライアントAPIを介して</p></td>
     <td><p>ほとんどの導入環境で推奨されます。</p></td>
   </tr>
   <tr>
     <td><p><strong>ローカル</strong></p></td>
     <td><p>すべての Milvus コンポーネント（DataNode、QueryNode、StreamingNode）のローカルファイルシステム上の同じ絶対パス</p></td>
     <td><p>ユーザー自身が、たとえば Kubernetes ボリュームなどを介してファイルをマウントします。</p></td>
     <td><p>Milvus の外部で辞書ファイルを管理したい場合などの、オープンソース／セルフホストのシナリオ。</p></td>
   </tr>
</table>
<p>このページの残りの部分では、より一般的なリモートタイプから順に、両方のタイプについて解説します。</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">許可されるディレクトリとサイズ制限<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 では、<strong>新しく作成される</strong>リソースおよびアナライザーの辞書に適用されるアドミッション・バウンダリが導入されました：</p>
<table>
   <tr>
     <th><p><strong>配置先</strong></p></th>
     <th><p><strong>デフォルトでの配置先</strong></p></th>
     <th><p><strong>設定方法</strong></p></th>
   </tr>
   <tr>
     <td><p>リモートファイルリソース（登録済みオブジェクト）</p></td>
     <td><p><code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> で始まるオブジェクトキー — 例：<code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> （完全なオブジェクトキーのプレフィックス。空の場合は、ストレージルートに「<code translate="no">file_resource</code> 」が追加されます。再起動が必要です）</p></td>
   </tr>
   <tr>
     <td><p>ローカルディスク展開上のファイルリソース</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/file_resource</code> 以下の絶対パス（デフォルトは<code translate="no">/var/lib/milvus/data/file_resource</code> ）</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (絶対ディレクトリ。ローカルのリクエストパスはこれに対する相対パスとなる場合があります)</p></td>
   </tr>
   <tr>
     <td><p>ローカルアナライザ辞書 (<code translate="no">"type": "local"</code>)</p></td>
     <td><p><code translate="no">&lt;localStorage.path&gt;/analyzer</code> 配下のパス（デフォルトは<code translate="no">/var/lib/milvus/data/analyzer</code> ）</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (絶対ディレクトリ。相対的な辞書パスはこれに接頭辞として付加される。再起動が必要)</p></td>
   </tr>
</table>
<p>サイズ制限（いずれもデフォルトは<strong>64 MiB</strong>）：</p>
<ul>
<li>登録済みファイルリソース：<code translate="no">common.fileResource.maxFileSize</code> （デフォルト<code translate="no">64m</code> ）。Milvusは<code translate="no">add_file_resource</code> 中にオブジェクトを読み込み、これを超えるサイズのファイルは拒否します。</li>
<li>アナライザ辞書：<code translate="no">function.analyzer.max_dict_size</code> （デフォルトは<code translate="no">67108864</code> バイト）。新規または変更されたアナライザがその辞書をロードする際に適用されます。</li>
</ul>
<p>互換性ルール：<strong>既存の登録および既存のスキーマは再チェックされません。</strong>境界が設定される前に登録されたリソースは引き続き機能し、スキーマ作成時に解決された辞書パスは保持されるため、後でベースディレクトリを変更しても、以前に作成されたスキーマは再ターゲットされません。<code translate="no">common.fileResource.allowedPath</code> 、<code translate="no">function.analyzer.local_resource_path</code> 、および<code translate="no">function.analyzer.max_dict_size</code> の変更には再起動が必要です。</p>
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
    </button></h2><ul>
<li><p><strong>リモートファイルリソースを使用</strong>するには、Milvus デプロイメントがオブジェクトストアを使用して構成されている必要があります。ほとんどのデプロイメントではすでに構成されています。<code translate="no">milvus.yaml</code> の<code translate="no">minio:</code> セクション（または同等の Helm チャートの値）を確認してください。<code translate="no">bucketName</code> および<code translate="no">rootPath</code> の値に注意してください。ファイルリソースを登録する際にこれらが必要になります。 新規登録を行う際は、許可されたオブジェクトキーのプレフィックスの下にオブジェクトを配置する必要があります。デフォルトでは、ストレージのルートに<code translate="no">file_resource/</code> を付加したパスになります（<a href="#allowed-directories-and-size-limits">「許可されるディレクトリとサイズ制限」</a>を参照）。</p></li>
<li><p><strong>ローカルファイルリソースの場合</strong>、すべての Milvus ポッド／コンテナに、同じ絶対パスでファイルを配置できる必要があります。その方法は、デプロイメント構成（バインドマウント、ConfigMap ベースのボリューム、init コンテナなど）によって異なります。</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">リモートファイルリソースの登録<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>リモートファイルリソースの登録は、3つのステップからなるワークフローです。まず、オブジェクトストレージにファイルを<strong>アップロードし</strong>、次にMilvusで指定した名前で<strong>登録し</strong>、最後にそれを必要とする任意のアナライザーから<strong>参照します</strong>。</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">ステップ1. 辞書ファイルをオブジェクトストレージにアップロードする<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>独自のツール（<code translate="no">mc</code> 、<code translate="no">aws s3 cp</code> 、<code translate="no">boto3</code> 、または任意のS3互換クライアント）を使用して、Milvusが使用するように設定されているバケットにファイルを配置します。</p>
<p>たとえば、<code translate="no">milvus.yaml</code> に以下の内容が含まれている場合：</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">chinese_terms.txt</code> という名前のファイルをデフォルトの<code translate="no">file_resource</code> サブディレクトリ下にアップロードすると、そのオブジェクトは<code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code> に配置されます。</p>
<p>ステップ 2 で<code translate="no">add_file_resource</code> に渡す<code translate="no">path</code> 引数は<strong>、rootPath プレフィックスと<code translate="no">file_resource</code> ディレクトリを含む完全なオブジェクトキーです。</strong>上記の例では、<code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code> となります。プレフィックスの下にネストされたサブディレクトリも許可されています。例：<code translate="no">file/file_resource/dicts/chinese_terms.txt</code> 。想定される 2 つの失敗：</p>
<ul>
<li>許可されたプレフィックスの範囲外にあるキー（例：単に<code translate="no">&quot;file/chinese_terms.txt&quot;</code> や<code translate="no">&quot;chinese_terms.txt&quot;</code> など）は、エラー<code translate="no">file resource path is outside the configured directory</code> とともに拒否されます。</li>
<li>プレフィックス下のキーで、そのオブジェクトが存在しない場合は、<code translate="no">file resource path not exist</code> というエラーで拒否されます。まずファイルをアップロードしてから、再試行してください。</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">ステップ 2. ファイルを<code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> は同期的に検証を行います。Milvus が、設定されたオブジェクトストアの<code translate="no">path</code> にオブジェクトが存在し<strong>、</strong>そのサイズが制限を超えていないことを確認して初めて、呼び出しが返ります（Milvus は登録時にオブジェクトを読み取ります。<code translate="no">common.fileResource.maxFileSize</code> によるデフォルトの上限は 64 MiB です）。 オブジェクトが存在しない場合、呼び出しは<code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> を発生させます。サイズが大きすぎる場合、呼び出しは<code translate="no">size ... exceeds common.fileResource.maxFileSize</code> エラーで失敗します。再試行する前に、ファイルを縮小するか、制限値を引き上げてください。</p>
<p>この呼び出しは、変更されていない登録に対しては冪等です。つまり、同じ<code translate="no">name</code> と<code translate="no">path</code> を使用して<code translate="no">add_file_resource</code> を2回呼び出しても重複は生成されず、変更されていない登録は再チェックされません。同じ<code translate="no">name</code> を異なる<code translate="no">path</code> で登録しようとすると、<code translate="no">file resource &lt;name&gt; already exists</code> エラーが発生します。名前を別のファイルに割り当てる必要がある場合は、まずそのリソースを削除してください。</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">ステップ 3. アナライザーからファイルリソースを参照する<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>アナライザーのパラメーターでファイル参照を受け付ける箇所（<code translate="no">extra_dict_file</code> 、<code translate="no">stop_words_file</code> 、<code translate="no">word_list_file</code> 、<code translate="no">synonyms_file</code> ）では、標準的なリモート形式を使用してください：</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>これら4つのアナライザパラメータはすべて同じ構造を採用しており、異なるのは周囲のアナライザキーのみです。アナライザごとの具体的な例については、Jieba トークナイザ、ストップフィルター、複合語分解フィルター、および同義語フィルターを参照してください。</p>
<p>パラメータ名は<code translate="no">resource_name</code> および<code translate="no">file_name</code> であり、<code translate="no">name</code> や<code translate="no">file</code> ではありません。<code translate="no">name</code> /<code translate="no">file</code> （または<code translate="no">&quot;type&quot;: &quot;remote&quot;</code> の代わりに<code translate="no">&quot;type&quot;: &quot;resource&quot;</code> ）を使用すると、アナライザの作成時に<code translate="no">MilvusException</code> が発生し、「<code translate="no">resource name of remote file ... must be set</code> 」のようなメッセージが表示されます。</p>
<h2 id="List-file-resources" class="common-anchor-header">ファイルリソースの一覧<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> <code translate="no">FileResourceInfo</code> オブジェクトのリストを返します。各オブジェクトには、 および 属性があります。空のクラスタは を返します。リソースごとの は存在せず、 が唯一の読み取り用APIです。<code translate="no">.name</code> <code translate="no">.path</code> <code translate="no">[]</code> <code translate="no">get</code> <code translate="no">list_file_resources</code> </p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">ファイルリソースの削除<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> は冪等です。存在しない名前に対して呼び出した場合、例外を発生させることなく<code translate="no">None</code> を返します。</p>
<p>ファイルリソースを削除する前に、そのリソースを参照しているアナライザ設定を持つコレクションをすべて削除または変更してください。コレクションが依存しなくなるまでファイルリソースを残しておくことで、リソースが削除された後にアナライザの検索が失敗するリスクを回避できます。</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">ローカルファイルリソースの使用<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>ローカルファイル</strong>リソースは、各 Milvus コンポーネントのローカルファイルシステム上のパスを直接指します。<code translate="no">add_file_resource</code> の呼び出しはありません。Milvus はローカルリソースを追跡しないためです。関連するすべてのポッドまたはコンテナ上で、ファイルを手動で同じパスに配置し、パスで参照します:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>ローカル辞書のパスは、アナライザーの辞書ディレクトリ（<code translate="no">function.analyzer.local_resource_path</code> 、デフォルトは<code translate="no">&lt;localStorage.path&gt;/analyzer</code> 、つまり<code translate="no">/var/lib/milvus/data/analyzer</code> ）を基準に解決されます。<strong>相対パス</strong> <code translate="no">path</code> はそのディレクトリに結合され、解決された絶対パスはスキーマとともに永続化されるため、後でベースディレクトリが変更されても、既存のスキーマのターゲットが変更されることはありません。<strong>絶対パスは</strong>当該ディレクトリの下にある必要があります。その外にあるパスや、シンボリックリンク（<code translate="no">file path is outside the configured directory or contains a symbolic link</code> ）を含むパスは拒否されます。ファイル自体は通常ファイルでなければならず、新規または変更されたアナライザがそれを読み込む際、そのサイズは<code translate="no">function.analyzer.max_dict_size</code> （デフォルトは64 MiB）によって制限されます。</p>
<p>ディレクトリの区別に注意してください。ローカルアナライザの辞書は<code translate="no">&lt;localStorage.path&gt;/analyzer</code> 配下に存在しますが、「<a href="#allowed-directories-and-size-limits">許可されるディレクトリとサイズ制限</a>」で説明されている<code translate="no">&lt;localStorage.path&gt;/file_resource</code> ディレクトリは、ローカルディスク展開において<code translate="no">add_file_resource</code> を通じて管理されるリソースに適用されます。</p>
<p>ローカルファイルリソースは、DataNode、QueryNode、およびStreamingNodeのファイルシステムを管理できるデプロイメントでのみ有効です。典型的な例としては、ベアメタル上のセルフホスト型Milvus、またはボリュームマウントを追加できるKubernetesクラスターが挙げられます。 ファイルは、すべてのコンポーネントでまったく同じ絶対パスに存在する必要があります。そうでない場合、アナライザーの読み込み時に一部のノードでエラーが発生します。</p>
<p>ファイルは、アナライザーが最初に作成される際に開かれます。その時点でパスが存在しない場合、アナライザーの作成は「<code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> 」というエラーで失敗します。</p>
<h2 id="Considerations" class="common-anchor-header">考慮事項<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>クラスタ全体での利用可能状態は即座には実現されません。</strong> <code translate="no">add_file_resource</code> が返された後、Milvusはそのファイルを必要とするすべてのコンポーネントに同期させます。この短い期間中、そのリソースを参照するコレクションは、まだ同期が完了していないノードでは作成に失敗する可能性があります。一般的な対処法は、数秒後に作成呼び出しを再試行することです。</p></li>
<li><p><strong>リソースに依存するコレクションが一切ない場合にのみ削除してください。</strong> <code translate="no">remove_file_resource</code> を呼び出す前に、アナライザの設定で<strong>当該</strong>リソースを参照しているコレクションをすべて削除または変更し、ファイルが見つからないというアナライザの検索エラーを回避してください。</p></li>
<li><p><strong>メタデータのみです。</strong> <code translate="no">list_file_resources()</code> は、<code translate="no">name</code> および<code translate="no">path</code> を返します。サイズ、チェックサム、アップロード日時、その他のメタデータは含まれません。必要に応じて、独自の命名規則で辞書のバージョンを追跡してください。</p></li>
</ul>
