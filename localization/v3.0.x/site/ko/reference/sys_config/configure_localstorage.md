---
id: configure_localstorage.md
related_key: configure
group: system_configuration.md
summary: Milvus에서 localStorage를 설정하는 방법을 알아보세요.
---
<h1 id="localStorage-related-Configurations" class="common-anchor-header">localStorage 관련 설정<button data-href="#localStorage-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><h2 id="localStoragepath" class="common-anchor-header"><code translate="no">localStorage.path</code><button data-href="#localStoragepath" class="anchor-icon" translate="no">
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
    </button></h2><table id="localStorage.path">
  <thead>
    <tr>
      <th class="width80">설명</th>
      <th class="width20">기본값</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>MinIO 또는 S3 서비스에 대한 반복적인 액세스를 방지하기 위해 검색 또는 쿼리 시 벡터 데이터가 저장되는 로컬 경로입니다.</li>      
        <li>반드시 절대 파일 시스템 경로여야 합니다. 이 값이 상대 경로이거나 비어 있으면 Milvus가 시작되지 않습니다.</li>      
        <li>이전 버전에서 상대 경로를 사용하여 기록된 데이터의 마이그레이션은 지원되지 않습니다.</li>      
        <li>주의: Milvus를 일정 기간 사용한 후 이 매개변수를 변경하면 기존 데이터에 대한 액세스에 영향을 미칩니다.</li>      
        <li>Milvus를 처음 시작하기 전에 이 매개변수를 변경하는 것이 좋습니다.</li>      </td>
      <td>/var/lib/milvus/data/</td>
    </tr>
  </tbody>
</table>
