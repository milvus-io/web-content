---
id: configure_grpc.md
related_key: configure
group: system_configuration.md
summary: Milvus 向けに gRPC を設定する方法について学びましょう。
---
<h1 id="grpc-related-Configurations" class="common-anchor-header">gRPC関連の設定<button data-href="#grpc-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><h2 id="grpcgracefulStopTimeout" class="common-anchor-header"><code translate="no">grpc.gracefulStopTimeout</code><button data-href="#grpcgracefulStopTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.gracefulStopTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        秒、グレースフルストップ完了までの待機時間      </td>
      <td>3秒、正常停止完了までの待機時間</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionLevel" class="common-anchor-header"><code translate="no">grpc.client.compressionLevel</code><button data-href="#grpcclientcompressionLevel" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionLevel">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC メッセージの圧縮レベル: fastest、default、better、best。</li>      
        <li>snappy および s2 には 4 つではなく 3 つの階層があるため、これらでは fastest と default の挙動は同一です。</li>      </td>
      <td>default</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionAlgorithm" class="common-anchor-header"><code translate="no">grpc.client.compressionAlgorithm</code><button data-href="#grpcclientcompressionAlgorithm" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionAlgorithm">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC 圧縮アルゴリズム：zstd、snappy、または s2。</li>      
        <li>すべての Milvus バージョンで認識されるのは zstd のみです。まだアップグレードされていないノードには、snappy や s2 のデコンプレッサーがなく</li>      
        <li>ため、これらのエンコーディングを拒否し、送信されたすべての RPC が失敗します。また、自動的なフォールバック機能はありません。</li>      
        <li>クラスタ内のすべてのノードがアップグレードされた後にのみ、この設定を変更してください。</li>      </td>
      <td>zstd</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionCRC" class="common-anchor-header"><code translate="no">grpc.client.compressionCRC</code><button data-href="#grpcclientcompressionCRC" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionCRC">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>zstd エンコーダがフレームごとのチェックサムを埋め込むかどうか。デフォルトはオフです。オンにすると、メッセージごとにスループットが低下します。</li>      
        <li>一方、TCP はすでにリンクのチェックサムを計算しており、zstd のエントロピー復号は破損したフレームを</li>      
        <li>ゴミデータを返すことはありません。ペイロードに対する検証済みのエンドツーエンドの整合性チェックがコストに見合う場合のみ、これを有効にしてください。</li>      
        <li>チェックサム付きでピアが書き込んだフレームは、いずれの場合でも検証されます。</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>
<h2 id="grpcclientcompressionConcurrency" class="common-anchor-header"><code translate="no">grpc.client.compressionConcurrency</code><button data-href="#grpcclientcompressionConcurrency" class="anchor-icon" translate="no">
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
    </button></h2><table id="grpc.client.compressionConcurrency">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>zstd エンコーダのステートプールのサイズ。GOMAXPROCS の倍数で指定します（デフォルトは 2）。また、この値は、各コーデックがメッセージごとのライターおよびリーダーを格納する free</li>      
        <li>リストのサイズも決定します。したがって、これは</li>      
        <li>圧縮が占有するメモリ量の上限となります。</li>      
        <li>圧縮は常に、RPC を処理する gRPC ゴルーチン上でインラインで実行されます。これはスレッド数ではありません。</li>      
        <li>zstd エンコーダの場合、これは同時に圧縮できる RPC の数の上限となります。すべての状態が</li>      
        <li>借用されると、別の状態が返されるまでそれ以降の呼び出し元はブロックされるため、プールのサイズが小さすぎると、負荷がかかった際のスループットが低下します。</li>      
        <li>デコードではこのプールは使用されません。着信メッセージには、代わりにプールされたストリーミングデコーダが使用されます。</li>      
        <li>エンコーダプールは、このプロセスが最初にメッセージを圧縮する際に割り当てられます。起動時には割り当てられず、その後、</li>      
        <li>一度に割り当てられます――そのコストはこの値 × GOMAXPROCS × 状態ごとのサイズとなります。最速時で約2.6MB、</li>      
        <li>、6.5MB（「better」設定時）、36MB（「best」設定時）となります。状態の大部分は履歴バッファで構成されており、これは</li>      
        <li>その状態が128KBを超えるメッセージを1回受信したときにのみ割り当てられるため、RSSはこの数値に2段階を経て到達します。</li>      
        <li>したがって、高い compressionLevel でこれを増やすにはコストがかかります。</li>      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
