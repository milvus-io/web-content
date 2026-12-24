---
id: configure_grpc.md
related_key: configure
group: system_configuration.md
summary: 瞭解如何為 Milvus 設定 GRPC。
---
<h1 id="grpc-related-Configurations" class="common-anchor-header">與 gRPC 相關的設定<button data-href="#grpc-related-Configurations" class="anchor-icon" translate="no">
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
      <th class="width80">說明</th>
      <th class="width20">預設值</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        秒，等待平穩停止完成的時間      </td>
      <td>3</td>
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
      <th class="width80">說明</th>
      <th class="width20">預設值</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC 訊息的壓縮層級：最快、預設、較佳、最佳。</li>      
        <li>snappy 和 s2 僅有三個層級而非四個，因此對它們而言，「最快」與「預設」的行為完全相同。</li>      </td>
      <td>預設</td>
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
      <th class="width80">說明</th>
      <th class="width20">預設值</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC 壓縮演算法：zstd、snappy 或 s2。</li>      
        <li>只有 zstd 能被所有 Milvus 版本所支援。尚未升級的節點沒有 snappy 或 s2 解壓縮器</li>      
        <li>，因此會拒絕此類編碼格式，導致發送至該節點的每個 RPC 請求皆會失敗，且沒有自動回退機制。</li>      
        <li>請僅在叢集中的每個節點均已升級後，才變更此設定。</li>      </td>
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
      <th class="width80">說明</th>
      <th class="width20">預設值</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>zstd 編碼器是否嵌入每幀校驗和。預設為關閉：這會降低每則訊息的吞吐量，</li>      
        <li>而 TCP 本身已對鏈路進行校驗，且 zstd 的熵解碼機制會直接拒絕受損幀，而非</li>      
        <li>傳回無效資料。若對有效載荷進行驗證過的端到端完整性檢查所帶來的效益值得此成本，則應啟用此功能。</li>      
        <li>無論是否啟用，對等節點寫入並附有校驗和的幀仍會進行驗證。</li>      </td>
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
      <th class="width80">說明</th>
      <th class="width20">預設值</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>zstd 編碼器狀態池的大小，以 GOMAXPROCS 的倍數表示（預設為 2）。此參數同時決定</li>      
        <li>清單的大小，每個編解碼器都會將其每則訊息的寫入器和讀取器存放於此，因此這是決定</li>      
        <li>記憶體壓縮所佔用的上限。</li>      
        <li>壓縮總是內嵌於處理 RPC 的 gRPC goroutine 中執行；這並非執行緒數量。</li>      
        <li>對於 zstd 編碼器而言，此數值代表可同時進行壓縮的 RPC 數量上限：一旦所有狀態皆被</li>      
        <li>借出後，後續呼叫者將阻塞直至其中一個狀態被釋出；因此，若池大小過小，在負載下會導致吞吐量下降。</li>      
        <li>解碼不會使用此池——傳入訊息會改用池中的串流解碼器。</li>      
        <li>編碼器池是在此進程壓縮第一則訊息時才分配的——啟動時不佔用任何資源，隨後會一次分配</li>      
        <li>一次分配完畢——其佔用空間為此數值 × GOMAXPROCS × 每個狀態的大小：最快時約 2.6MB，</li>      
        <li>預設值下為 3.6MB，在「較佳」模式下為 6.5MB，而在「最佳」模式下則為 36MB。狀態的大部分是由其歷史緩衝區組成，該緩衝區僅在</li>      
        <li>當該狀態接收到超過 128KB 的訊息時才會被分配一次，因此 RSS 會分兩步達到該數值。</li>      
        <li>因此，在較高的 compressionLevel 下提高此數值會造成較大開銷。</li>      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
