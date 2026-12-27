---
id: configure_grpc.md
related_key: configure
group: system_configuration.md
summary: Milvus용 gRPC를 구성하는 방법을 알아보세요.
---
<h1 id="grpc-related-Configurations" class="common-anchor-header">gRPC 관련 설정<button data-href="#grpc-related-Configurations" class="anchor-icon" translate="no">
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
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        초, 그레이스풀 정지 완료까지의 대기 시간      </td>
      <td>3초</td>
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
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC 메시지의 압축 단계: fastest, default, better, best.</li>      
        <li>snappy와 s2는 4단계가 아닌 3단계로 구성되어 있으므로, 이 두 경우에서 fastest와 default는 동일하게 작동합니다.</li>      </td>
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
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>gRPC 압축 알고리즘: zstd, snappy 또는 s2.</li>      
        <li>모든 Milvus 버전에서 zstd만 지원됩니다. 아직 업그레이드되지 않은 노드는 snappy 또는 s2 압축 해제기를 가지고 있지 않아</li>      
        <li>따라서 해당 인코딩을 거부하고, 해당 노드로 전송된 모든 RPC 요청이 실패하며, 자동 대체 방식도 없습니다.</li>      
        <li>클러스터의 모든 노드가 업그레이드된 후에만 이 설정을 변경하십시오.</li>      </td>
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
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>zstd 인코더가 프레임별 체크섬을 포함할지 여부입니다. 기본적으로 꺼져 있습니다. 이 기능을 켜면 모든 메시지의 처리량이 저하되며,</li>      
        <li>반면 TCP는 이미 링크에 대한 체크섬을 계산하며, zstd의 엔트로피 디코딩은 손상된 프레임을</li>      
        <li>무의미한 데이터를 반환하는 대신 손상된 프레임을 거부합니다. 페이로드에 대한 검증된 종단 간 무결성 검사가 그 비용을 감수할 만한 가치가 있는 경우 이 옵션을 켜십시오.</li>      
        <li>체크섬이 포함된 프레임을 피어가 작성한 경우, 어떤 설정이든 여전히 검증됩니다.</li>      </td>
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
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>GOMAXPROCS의 배수(기본값 2)로 표시되는 zstd 인코더 상태 풀의 크기입니다. 또한 이 값은 각 코덱이 메시지별 라이터와 리더를 배치하는</li>      
        <li>목록의 크기도 결정하므로, 이는 메모리 압축이 보유할 수 있는 최대 용량을 제한하는 기준이 됩니다.</li>      
        <li>메모리 압축이 차지하는 양에 대한 상한선 역할을 합니다.</li>      
        <li>압축은 항상 RPC를 처리하는 gRPC 고루틴에서 인라인으로 실행되며, 이는 스레드 수가 아닙니다.</li>      
        <li>zstd 인코더의 경우, 이는 동시에 압축할 수 있는 RPC의 최대 수를 나타냅니다. 모든 상태가 한 번씩</li>      
        <li>차용되면, 다른 호출자들은 하나가 반환될 때까지 차단되므로, 풀 크기가 너무 작으면 부하 상태에서 처리량이 저하됩니다.</li>      
        <li>디코딩은 이 풀을 사용하지 않으며, 수신 메시지는 대신 풀에 포함된 스트리밍 디코더를 사용합니다.</li>      
        <li>인코더 풀은 이 프로세스가 압축하는 첫 번째 메시지에서 할당됩니다. 시작 시에는 할당되지 않으며, 이후 모든</li>      
        <li>한 번에 할당되며, 이 값 × GOMAXPROCS × 상태당 크기로 비용이 발생합니다. 가장 빠른 경우 대략 2.6MB,</li>      
        <li>기본값에서는 3.6MB, 향상 모드에서는 6.5MB, 최상 모드에서는 36MB입니다. 상태의 대부분은 히스토리 버퍼로 구성되며, 이 버퍼는</li>      
        <li>해당 상태가 128KB 이상의 메시지를 수신할 때만 할당되므로, RSS는 두 단계에 걸쳐 해당 수치에 도달합니다.</li>      
        <li>따라서 압축 수준(compressionLevel)이 높을 때 이 값을 늘리는 데는 많은 비용이 듭니다.</li>      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
