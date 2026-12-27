---
id: configure_grpc.md
related_key: configure
group: system_configuration.md
summary: Scopri come configurare gRPC per Milvus.
---
<h1 id="grpc-related-Configurations" class="common-anchor-header">Configurazioni relative a gRPC<button data-href="#grpc-related-Configurations" class="anchor-icon" translate="no">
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
      <th class="width80">Descrizione</th>
      <th class="width20">Valore predefinito</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        secondo, tempo di attesa per l'arresto graduale      </td>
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
      <th class="width80">Descrizione</th>
      <th class="width20">Valore predefinito</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Livello di compressione per i messaggi gRPC: fastest, default, better, best.</li>      
        <li>snappy e s2 hanno tre livelli anziché quattro, quindi "fastest" e "default" si comportano in modo identico per loro.</li>      </td>
      <td>predefinito</td>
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
      <th class="width80">Descrizione</th>
      <th class="width20">Valore predefinito</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>L'algoritmo di compressione gRPC: zstd, snappy o s2.</li>      
        <li>Solo zstd è supportato da tutte le versioni di Milvus. Un nodo che non è stato ancora aggiornato non dispone di un decompressore snappy o s2</li>      
        <li>e rifiuta tali codifiche, causando il fallimento di ogni RPC che gli viene inviato; non è previsto alcun fallback automatico.</li>      
        <li>Modificare questo valore solo dopo che tutti i nodi del cluster sono stati aggiornati.</li>      </td>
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
      <th class="width80">Descrizione</th>
      <th class="width20">Valore predefinito</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Se il codificatore zstd incorpora un checksum per ogni frame. Disattivato per impostazione predefinita: comporta una perdita di throughput su ogni messaggio,</li>      
        <li>mentre il TCP calcola già il checksum del collegamento e la decodifica entropica di zstd rifiuta un frame danneggiato anziché</li>      
        <li>restituire dati errati. Attivarlo nei casi in cui valga la pena sostenere il costo di un controllo di integrità end-to-end verificato sul payload.</li>      
        <li>I frame scritti da un peer con un checksum vengono comunque verificati in entrambi i casi.</li>      </td>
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
      <th class="width80">Descrizione</th>
      <th class="width20">Valore predefinito</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Dimensione del pool di stati del codificatore zstd, come multiplo di GOMAXPROCS (impostazione predefinita 2). Determina inoltre la dimensione della lista libera</li>      
        <li>in cui ogni codec colloca i propri scrittori e lettori per messaggio; rappresenta quindi il limite massimo della</li>      
        <li>memoria occupata dalla compressione.</li>      
        <li>La compressione viene sempre eseguita in linea sulla goroutine gRPC che gestisce l’RPC; non si tratta di un conteggio dei thread.</li>      
        <li>Per il codificatore zstd rappresenta il limite massimo del numero di RPC che possono essere compressi contemporaneamente: una volta che tutti gli stati sono stati</li>      
        <li>preso in prestito, i chiamanti successivi rimangono in attesa finché uno non viene restituito; pertanto, un pool troppo piccolo comporta una perdita di throughput sotto carico.</li>      
        <li>La decodifica non attinge a questo pool: un messaggio in entrata utilizza invece un decodificatore in streaming del pool.</li>      
        <li>Il pool di codificatori viene allocato al primo messaggio che questo processo comprime — nulla all’avvio, poi tutto</li>      
        <li>in una volta sola — e costa questo valore x GOMAXPROCS x la dimensione per stato: circa 2,6 MB nella configurazione più veloce, 3,6 MB</li>      
        <li>impostazione predefinita, 6,5 MB in modalità "migliore" e 36 MB in modalità "ottimale". La maggior parte di uno stato è costituita dal suo buffer di cronologia, che viene allocato solo</li>      
        <li>una volta che lo stato rileva un messaggio superiore a 128 KB, quindi l’RSS raggiunge tale cifra in due fasi.</li>      
        <li>Aumentare questo valore con un livello di compressione elevato è quindi oneroso.</li>      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
