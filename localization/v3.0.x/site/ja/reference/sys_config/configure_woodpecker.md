---
id: configure_woodpecker.md
related_key: configure
group: system_configuration.md
summary: Milvus用にWoodpeckerを設定する方法について学びましょう。
---
<h1 id="woodpecker-related-Configurations" class="common-anchor-header">woodpecker 関連の設定<button data-href="#woodpecker-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>Woodpeckerに関連する設定。最近のミューテーション操作のMilvusログの管理、出力ストリーミングログの管理、および組み込みログの順次読み取り・書き込みの提供に使用されます。</p>
<h2 id="woodpeckermetatype" class="common-anchor-header"><code translate="no">woodpecker.meta.type</code><button data-href="#woodpeckermetatype" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.meta.type">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        メタデータプロバイダのタイプ。現在は etcd のみをサポートしています。      </td>
      <td>etcd</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckermetaprefix" class="common-anchor-header"><code translate="no">woodpecker.meta.prefix</code><button data-href="#woodpeckermetaprefix" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.meta.prefix">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        メタデータプロバイダのプレフィックス。etcd.rootPath が先頭に付加されます。デフォルトは woodpecker です。レガシーのルート「woodpecker/」プレフィックスの下に既存の woodpecker メタデータが存在しない etcd でのみ有効です。レガシーメタデータが検出された場合、下位互換性を確保するためにレガシーのプレフィックスが再利用されます。      </td>
      <td>woodpecker</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendqueueSize" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.queueSize</code><button data-href="#woodpeckerclientsegmentAppendqueueSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.queueSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        各ログの送信待ちメッセージ用のキューのサイズ。      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxRetries" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxRetries</code><button data-href="#woodpeckerclientsegmentAppendmaxRetries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxRetries">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        セグメントの追加操作に対する再試行の最大回数。      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxBatchEntries" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code><button data-href="#woodpeckerclientsegmentAppendmaxBatchEntries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxBatchEntries">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        クライアント側のグループコミット：連続する追加操作を最大で1つの AddEntries リクエストにまとめます。機会主義的（すでにキューに入れられている操作のみをバッチ処理し、負荷が低い場合はレイテンシを増加させません）。バッチ処理を無効にするには、1に設定してください。      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxBatchBytes" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code><button data-href="#woodpeckerclientsegmentAppendmaxBatchBytes" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxBatchBytes">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        結合されたバッチのペイロードの最大合計サイズ（バイト）。デフォルトは 2MB です。バッチは、maxBatchEntries に達するか、ペイロードが maxBatchBytes に達すると閉じられます。最初のエントリは常に含まれるため、バッチはバイト制限を 1 エントリ分超過する場合があります。 バイト制限を解除するには 0 に設定します（maxBatchEntries によってのみ制限されます）。maxBatchEntries &lt;= 1 の場合は無視されます。      </td>
      <td>2000000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendsendTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.sendTimeout</code><button data-href="#woodpeckerclientsegmentAppendsendTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.sendTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        サービスモードにおいて、追加ストリームを開き、1つのレプリカからバッファされた応答を受信するためのタイムアウト。耐久性確認応答および追加処理の総遅延は含まれません。再起動が必要です。正の値でない持続時間については、Woodpeckerのデフォルト値が適用されます。      </td>
      <td>2s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxSize" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxSize</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        セグメントの最大サイズ。      </td>
      <td>256M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxInterval" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxInterval</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxInterval">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        2 つのセグメント間の最大間隔。デフォルトは 10 分です。      </td>
      <td>10m</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxBlocks" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxBlocks</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxBlocks" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxBlocks">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        1 セグメント内のブロックの最大数      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditormaxInterval" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.maxInterval</code><button data-href="#woodpeckerclientauditormaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.maxInterval">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        2つの監査操作間の最大間隔。デフォルトは10秒です。      </td>
      <td>10s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditorcompactionAttemptTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.compactionAttemptTimeout</code><button data-href="#woodpeckerclientauditorcompactionAttemptTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.compactionAttemptTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>このクライアントが、1つのログストアノードが1つのコンパクション要求に応答するのを待機する時間。</li>      
        <li>これは gRPC の期限としてノードに送信され、ノードは自身の上限</li>      
        <li>(woodpecker.logstore.segmentCompactionPolicy.timeout) を上乗せして適用し、2 つのうち短い方が適用されます。</li>      
        <li>その上限値に合わせてこの値を上げてください。ノードの上限値より高い値に設定されている限り、この値だけでは効果はありません。</li>      </td>
      <td>330秒</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditorcompactionPassBudget" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.compactionPassBudget</code><button data-href="#woodpeckerclientauditorcompactionPassBudget" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.compactionPassBudget">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>1 つの監査サイクルがコンパクションを開始し続ける期間。これは開始の期限であり、サイクルの上限ではありません。</li>      
        <li>：期限が過ぎるとそれ以上のセグメントは開始されませんが、すでに実行中のセグメントは完了するため、サイクルは</li>      
        <li>1セグメント分だけこの時間を超過する可能性があります。この値を大きくすると、監査処理の他のパス</li>      
        <li>（状態の切り捨て、スナップショットの公開、孤立セグメントのスイープ）の適時性と引き換えに、コンパクションのスループットを向上させるために、この値を大きく設定します。</li>      </td>
      <td>60秒</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadenabled" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.enabled</code><button data-href="#woodpeckerclientdirectReadenabled" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.enabled">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Woodpecker クライアントが、サービス ストレージ モードで、シールのついたセグメントをオブジェクト ストレージから直接読み取るかどうか。      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadmaxBatchSize" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.maxBatchSize</code><button data-href="#woodpeckerclientdirectReadmaxBatchSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.maxBatchSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        サービスストレージモードでオブジェクトストレージから直接読み込む際の最大バッチサイズ。      </td>
      <td>16M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadmaxFetchThreads" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.maxFetchThreads</code><button data-href="#woodpeckerclientdirectReadmaxFetchThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.maxFetchThreads">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        オブジェクトストレージからの Woodpecker ダイレクト読み取りで使用される、同時フェッチスレッドの最大数。      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumselectNodesTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.selectNodesTimeout</code><button data-href="#woodpeckerclientquorumselectNodesTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.selectNodesTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        サービスモードにおいて、1つのシードに対する1回のSelectNodes呼び出しのタイムアウト。タイムアウトが切れると、次のシードへの試行が可能になります。再起動が必要です。正の値でない持続時間指定の場合、Woodpeckerのデフォルト値が適用されます。      </td>
      <td>2s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumBufferPools" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumBufferPools</code><button data-href="#woodpeckerclientquorumquorumBufferPools" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumBufferPools">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>クォーラムバッファプール：さまざまな目的のためのノードグループを定義します</li>      
        <li>以下の設定例を参照してください：</li>      
        <li>  - name: region1 # リージョンプールの名前</li>      
        <li>    seeds: [n1,n2,n3] # このプールのシードノードアドレスのリスト</li>      
        <li>  - name: region2 # リージョンプールの名前</li>      
        <li>    seeds: [n4,n5,n6] # このプールのシードノードアドレスのリスト</li>      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategyaffinityMode" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.affinityMode</code><button data-href="#woodpeckerclientquorumquorumSelectStrategyaffinityMode" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.affinityMode">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ノード選択ルールのアフィニティモード。有効な値: [soft, hard]      </td>
      <td>soft</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategyreplicas" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code><button data-href="#woodpeckerclientquorumquorumSelectStrategyreplicas" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.replicas">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        クォーラム・アンサンブル内のレプリカ数。有効な値：[3, 5]      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategystrategy" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.strategy</code><button data-href="#woodpeckerclientquorumquorumSelectStrategystrategy" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.strategy">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ノード選択戦略</li>      
        <li>有効な値: [random, single-az-single-rg, single-az-multi-rg, multi-az-single-rg, multi-az-multi-rg, cross-region, custom]</li>      
        <li>random: ノードはランダムに選択されます</li>      
        <li>single-az-single-rg: 同じアベイラビリティゾーンおよびリソースグループ内のすべてのノード</li>      
        <li>single-az-multi-rg: 同一のアベイラビリティゾーン内、複数のリソースグループ</li>      
        <li>multi-az-single-rg: 複数のアベイラビリティゾーン、単一のリソースグループ</li>      
        <li>multi-az-multi-rg: 複数のアベイラビリティゾーンおよびリソースグループ</li>      
        <li>cross-region: 最大限の耐久性を確保するため、異なるリージョンにまたがるノード</li>      
        <li>custom: 以下に定義されたカスタム式を使用</li>      </td>
      <td>random</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategycustomPlacement" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.customPlacement</code><button data-href="#woodpeckerclientquorumquorumSelectStrategycustomPlacement" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.customPlacement">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ノード選択用のカスタム式（戦略が「カスタム」の場合にのみ使用されます）</li>      
        <li>以下の設定例を参照してください：</li>      
        <li>  - name: replica-1</li>      
        <li>    region: "default-region-pool"</li>      
        <li>    az: "az-1"</li>      
        <li>    resourceGroup: "rg.*"</li>      
        <li>  - name: replica-2</li>      
        <li>    リージョン: "default-region-pool"</li>      
        <li>    AZ: "az-2"</li>      
        <li>    リソースグループ: "rg.*"</li>      
        <li>  - name: replica-3</li>      
        <li>    リージョン: "default-region-pool"</li>      
        <li>    AZ: "az.*"</li>      
        <li>    リソースグループ: "rg.*"</li>      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcdialTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.dialTimeout</code><button data-href="#woodpeckerclientgrpcdialTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.dialTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Woodpecker クライアントがログストアに接続を試みる際の最小タイムアウト。Milvus 内部の gRPC クライアントとは独立しています。再起動が必要です。正の値でない持続時間指定の場合、Woodpecker のデフォルト値が維持されます。      </td>
      <td>1秒</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffbaseDelay" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.baseDelay</code><button data-href="#woodpeckerclientgrpcconnectBackoffbaseDelay" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.baseDelay">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Woodpeckerログストアへの接続試行が失敗した後の初期遅延。RPC再試行の遅延ではありません。再起動が必要です。正の値でない場合、Woodpeckerのデフォルト値が維持されます。      </td>
      <td>100ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffmultiplier" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.multiplier</code><button data-href="#woodpeckerclientgrpcconnectBackoffmultiplier" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.multiplier">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        接続バックオフの増加倍率。有限かつ1以上である必要があります。再起動が必要です。      </td>
      <td>1.6</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffjitter" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.jitter</code><button data-href="#woodpeckerclientgrpcconnectBackoffjitter" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.jitter">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        接続バックオフのジッタ率。0 から 1 の間の値。再起動が必要です。      </td>
      <td>0.2</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffmaxDelay" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.maxDelay</code><button data-href="#woodpeckerclientgrpcconnectBackoffmaxDelay" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.maxDelay">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        最大接続バックオフ遅延。baseDelay 以上でなければなりません。無効なバックオフ設定の場合、Woodpecker のデフォルト値がグループとして適用されます。再起動が必要です。正の値でない持続時間については、Woodpecker のデフォルト値が適用されます。      </td>
      <td>3s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentReadactiveTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRead.activeTimeout</code><button data-href="#woodpeckerclientsegmentReadactiveTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRead.activeTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        サービスモードにおけるアクティブセグメントのレプリカ読み取りごとのタイムアウト。タイムアウトしたパスは、settledTimeout を使用して再試行できます。settledTimeout を超えてはなりません。無効なペアについては、Woodpecker のデフォルト値が適用されます。再起動が必要です。正の値でない持続時間については、Woodpecker のデフォルト値が適用されます。      </td>
      <td>3s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentReadsettledTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRead.settledTimeout</code><button data-href="#woodpeckerclientsegmentReadsettledTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRead.settledTimeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        その他のセグメントおよび埋め込みストレージのレプリカ読み取りごとのタイムアウト、およびアクティブセグメントのより長い再試行パス。オブジェクトストレージへの直接読み取りには適用されません。再起動が必要です。正でない持続時間値は、Woodpeckerのデフォルト値が適用されます。      </td>
      <td>20s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientskipRangeRefreshInterval" class="common-anchor-header"><code translate="no">woodpecker.client.skipRangeRefreshInterval</code><button data-href="#woodpeckerclientskipRangeRefreshInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.skipRangeRefreshInterval">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ストールしたリーダーからの要求があった際、オペレーターが宣言したスキップ範囲のバックグラウンド更新間の最小間隔。読み取りはキャッシュされたコピーを使用します。リーダーからのティック報告も伝播に影響します。キャッシュの最大有効期間ではありません。再起動が必要です。1秒未満の値はWoodpeckerのデフォルト値が適用され、秒単位で丸められます。      </td>
      <td>10秒</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxInterval" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxInterval</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxInterval">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        2回の同期操作間の最大間隔。デフォルトは200ミリ秒です。      </td>
      <td>200ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxIntervalForLocalStorage" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxIntervalForLocalStorage</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxIntervalForLocalStorage" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxIntervalForLocalStorage">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        2回の同期操作間の最大間隔（ローカルストレージバックエンド）。デフォルトは10ミリ秒です。      </td>
      <td>10ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxIntervalForService" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxIntervalForService</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxIntervalForService" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxIntervalForService">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Woodpecker のサービス・ストレージモード（woodpecker.storage.type=service）における 2 つの同期操作間の最大間隔。デフォルトは 10 ミリ秒です。スタンドアロンの Woodpecker ログストアサーバー（staged-storage ライター）でのみ有効であり、Milvus の組み込みモードでは消費されません。 間隔を長くすると、フラッシュごとに結合されるエントリ数が増え、小ロットで高同時実行数の書き込みにおいて QPS が向上しますが、その分、耐久性に関するレイテンシが最大でその分だけ増加します。これにより、Woodpecker の組み込みのデフォルト値である 1 ミリ秒から間隔が長くなり、既存のサービスモードのデプロイメントにおける同期の頻度が変更されることに注意してください。      </td>
      <td>10ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxBytes" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxBytes</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxBytes" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxBytes">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        書き込みバッファの最大サイズ（バイト単位）。      </td>
      <td>256M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxEntries" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxEntries</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxEntries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxEntries">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        書き込みバッファの最大エントリ数。      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushRetries" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushRetries</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushRetries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushRetries">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        書き込みバッファの最大サイズ（バイト単位）。      </td>
      <td>5</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicyretryInterval" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.retryInterval</code><button data-href="#woodpeckerlogstoresegmentSyncPolicyretryInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.retryInterval">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        2回の再試行間の最大間隔。デフォルトは1000ミリ秒です。      </td>
      <td>1000ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushSize</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        フラッシュするフラグメントの最大サイズ（バイト単位）。      </td>
      <td>2M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushThreads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushThreads</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushThreads">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        データをフラッシュするためのスレッドの最大数。      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxSize</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        マージされたファイルの最大サイズ。      </td>
      <td>2M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxParallelUploads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxParallelUploads</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxParallelUploads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxParallelUploads">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        コンパクション用の並列アップロードスレッドの最大数。      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxParallelReads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxParallelReads</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxParallelReads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxParallelReads">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        コンパクション用の並列読み取りスレッドの最大数。      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicytimeout" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicytimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.timeout">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ログストアノード上で 1 回のコンパクションが実行される最大時間の上限。これはノードのガードレールであり、</li>      
        <li>テナントごとのポリシーではありません。1つのノードはこの単一の値に基づいて多数のログを処理するため、この制限は、どの</li>      
        <li>リクエストがノードのコンパクションリソースを無期限に占有できないようにするためのものです。</li>      </td>
      <td>300秒</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxInflightMemory" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxInflightMemory</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxInflightMemory" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxInflightMemory">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ログストアノードが、サービスするすべてのログに対して、一度に実行するコンパクションのために確保するメモリ量</li>      
        <li>。ポッドのシェアではなく絶対値：コンパクションの有用な同時実行数は、メモリよりもはるかに早く</li>      
        <li>オブジェクトストレージの帯域幅が、メモリよりもはるかに早く飽和するため、ノードが大きくなっても割り当て量を大きくする必要はありません。</li>      
        <li>maxSize または maxParallelUploads とともにこの値を上げると、1 回のコンパクションにかかるコストが増加します。</li>      
        <li>この値を超えるコンパクションはキューに入れられることなく拒否され、後の監査サイクルで再試行されます。</li>      </td>
      <td>1000000000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymemoryHighWatermark" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymemoryHighWatermark" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Logstore ノードのメモリ使用量が、その上限のこの割合を超えた時点で、新しいコンパクションの受け入れを停止します</li>      
        <li>制限のこの割合を超えた時点で、何がメモリを使用しているかに関係なく、新しいコンパクテーションの受け入れを停止します。上記の maxInflightMemory は、コンパクテーションのみを考慮したものです。</li>      
        <li>コンテナのメモリ制限値が読み取れる場合にのみ適用されます。ベアメタル環境で制限が設定されていない場合、または検出が</li>      
        <li>に失敗した場合は、ホストメモリに対して測定を行うのではなく、この設定はスキップされます。</li>      </td>
      <td>0.7</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresyncSchedulermaxWorkers" class="common-anchor-header"><code translate="no">woodpecker.logstore.syncScheduler.maxWorkers</code><button data-href="#woodpeckerlogstoresyncSchedulermaxWorkers" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.syncScheduler.maxWorkers">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>ログストアノードの共有フラッシュプール内のワーカーを、単純なカウントとして表します。各ワーカーは、フラッシュ処理が実行中の間、fdatasync でブロックされます</li>      
        <li>の処理中にブロックされるため、これは CPU 使用率ではなく、同時同期処理の上限を制限します。</li>      
        <li>ボリュームのIOPS予算に基づいて調整してください：ワーカー数 ≈ 目標IOPS × fsyncレイテンシ。デバイスの</li>      
        <li>が飽和状態を超えると、ワーカー数を増やしてもスループットは向上せず、むしろキューの蓄積を招くことになります。</li>      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentReadPolicymaxBatchSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentReadPolicy.maxBatchSize</code><button data-href="#woodpeckerlogstoresegmentReadPolicymaxBatchSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentReadPolicy.maxBatchSize">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        バッチの最大サイズ（バイト単位）。      </td>
      <td>16M</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentReadPolicymaxFetchThreads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentReadPolicy.maxFetchThreads</code><button data-href="#woodpeckerlogstoresegmentReadPolicymaxFetchThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentReadPolicy.maxFetchThreads">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        データを取得するためのスレッドの最大数。      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoreretentionPolicyttl" class="common-anchor-header"><code translate="no">woodpecker.logstore.retentionPolicy.ttl</code><button data-href="#woodpeckerlogstoreretentionPolicyttl" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.retentionPolicy.ttl">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        切り捨てられたセグメントの有効期間（秒単位）。デフォルトは72時間。      </td>
      <td>72h</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstorefencePolicyconditionWrite" class="common-anchor-header"><code translate="no">woodpecker.logstore.fencePolicy.conditionWrite</code><button data-href="#woodpeckerlogstorefencePolicyconditionWrite" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.fencePolicy.conditionWrite">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>組み込みモードでの条件付き書き込みを有効にします。デフォルトは「auto」で、ストレージが条件付き書き込みをサポートしているかどうかを自動的に検出します。</li>      
        <li>有効な値：[auto、enable、disable]</li>      </td>
      <td>auto</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerstoragetype" class="common-anchor-header"><code translate="no">woodpecker.storage.type</code><button data-href="#woodpeckerstoragetype" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.storage.type">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ストレージプロバイダのタイプ。有効な値：[minio, local, service]      </td>
      <td>minio</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerstoragerootPath" class="common-anchor-header"><code translate="no">woodpecker.storage.rootPath</code><button data-href="#woodpeckerstoragerootPath" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.storage.rootPath">
  <thead>
    <tr>
      <th class="width80">説明</th>
      <th class="width20">デフォルト値</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        「default」を指定した場合、ルートは localStorage.path/wp になります。組み込みのローカルストレージを使用する場合は、localStorage.path を設定してください。Milvus がその wp サブディレクトリを作成します。起動前に、明示的に設定されたローカルルートを用意してください。      </td>
      <td>default</td>
    </tr>
  </tbody>
</table>
