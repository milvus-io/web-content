---
id: replica.md
summary: Milvus의 인메모리 복제본에 대해 알아보세요.
title: 인메모리 복제본
---
<h1 id="In-Memory-Replica" class="common-anchor-header">인메모리 복제본<button data-href="#In-Memory-Replica" class="anchor-icon" translate="no">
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
    </button></h1><p>이 항목에서는 성능과 가용성을 향상시키기 위해 작업 메모리 내에서 여러 세그먼트의 복제를 가능하게 하는 Milvus의 인메모리 복제(복제) 메커니즘을 소개합니다.</p>
<p>인메모리 복제본 구성 방법에 대한 자세한 내용은 <a href="/docs/ko/configure_querynode.md">‘쿼리 노드 관련 구성’을</a> 참조하십시오.</p>
<h2 id="Overview" class="common-anchor-header">개요<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/replica_availability.jpg" alt="Replica_Availiability" class="doc-image" id="replica_availiability" /> 
   <span>복제본 가용성</span>
  
 </span></p>
<p>인메모리 복제본을 사용하면 Milvus는 동일한 세그먼트를 여러 쿼리 노드에 로드할 수 있습니다. 한 쿼리 노드가 장애가 발생했거나 현재 검색 요청으로 바쁜 상태에서 다른 요청이 도착하면, 시스템은 동일한 세그먼트의 복제본을 보유한 유휴 쿼리 노드로 새 요청을 보낼 수 있습니다.</p>
<h3 id="Performance" class="common-anchor-header">성능<button data-href="#Performance" class="anchor-icon" translate="no">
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
    </button></h3><p>인메모리 레플리카를 사용하면 추가 CPU 및 메모리 리소스를 활용할 수 있습니다. 데이터셋 규모는 비교적 작지만 추가 하드웨어 리소스를 통해 읽기 처리량을 높이고자 할 때 매우 유용합니다. 전체 QPS(초당 쿼리 수) 및 처리량을 크게 향상시킬 수 있습니다.</p>
<h3 id="Availability" class="common-anchor-header">가용성<button data-href="#Availability" class="anchor-icon" translate="no">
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
    </button></h3><p>인메모리 복제본은 쿼리 노드가 중단될 경우 Milvus가 더 빠르게 복구할 수 있도록 돕습니다. 쿼리 노드에 장애가 발생하더라도 해당 세그먼트를 다른 쿼리 노드에 다시 불러올 필요가 없습니다. 대신, 데이터를 다시 불러오지 않고도 검색 요청을 새로운 쿼리 노드로 즉시 재전송할 수 있습니다. 여러 세그먼트 복제본을 동시에 유지함으로써, 시스템은 장애 전환 시 더 높은 복원력을 발휘합니다.</p>
<h2 id="Key-Concepts" class="common-anchor-header">핵심 개념<button data-href="#Key-Concepts" class="anchor-icon" translate="no">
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
    </button></h2><p>메모리 내 복제본은 복제본 그룹으로 구성됩니다. 각 복제본 그룹은 <a href="https://milvus.io/docs/v2.1.x/glossary.md#Sharding">샤드</a> 복제본을 포함합니다. 각 샤드 복제본은 샤드 내의 성장 중인 <a href="https://milvus.io/docs/v2.1.x/glossary.md#Segment">세그먼트</a> 와 봉인된 <a href="https://milvus.io/docs/v2.1.x/glossary.md#Segment">세그먼트</a> (즉, DML 채널)에 해당하는 스트리밍 복제본과 히스토리 복제본을 가지고 있습니다.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/replica_group.png" alt="An illustration of how in-memory replica works" class="doc-image" id="an-illustration-of-how-in-memory-replica-works" /> 
   <span>인메모리 복제본의 작동 방식에 대한 예시</span>
  
 </span></p>
<h3 id="Replica-group" class="common-anchor-header">레플리카 그룹<button data-href="#Replica-group" class="anchor-icon" translate="no">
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
    </button></h3><p>레플리카 그룹은 히스토리 데이터 및 레플리카를 처리하는 여러 <a href="https://milvus.io/docs/v2.1.x/four_layers.md#Query-node">쿼리 노드로</a> 구성됩니다.</p>
<h3 id="Shard-replica" class="common-anchor-header">샤드 레플리카<button data-href="#Shard-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>샤드 레플리카는 <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Shard">동일한 샤드에</a> 속하는 스트리밍 레플리카와 히스토리 레플리카로 구성됩니다. 레플리카 그룹 내 샤드 레플리카의 수는 지정된 컬렉션의 샤드 수에 따라 결정됩니다.</p>
<h3 id="Streaming-replica" class="common-anchor-header">스트리밍 레플리카<button data-href="#Streaming-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>스트리밍 레플리카는 동일한 DML 채널의 모든 <a href="https://milvus.io/docs/v2.1.x/glossary.md#Segment">증가 중인 세그먼트를</a> 포함합니다. 기술적으로 말하자면, 스트리밍 레플리카는 하나의 레플리카 내 단일 쿼리 노드에서만 제공되어야 합니다.</p>
<h3 id="Historical-replica" class="common-anchor-header">이력 레플리카<button data-href="#Historical-replica" class="anchor-icon" translate="no">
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
    </button></h3><p>히스토리컬 레플리카는 동일한 DML 채널의 모든 봉인된 세그먼트를 포함합니다. 하나의 히스토리컬 레플리카에 속한 봉인된 세그먼트는 동일한 레플리카 그룹 내의 여러 쿼리 노드에 분산될 수 있습니다.</p>
<h3 id="Shard-leader" class="common-anchor-header">샤드 리더<button data-href="#Shard-leader" class="anchor-icon" translate="no">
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
    </button></h3><p>샤드 리더는 샤드 리플리카 내에서 스트리밍 리플리카를 처리하는 쿼리 노드입니다.</p>
<h2 id="Design-Details" class="common-anchor-header">설계 세부 사항<button data-href="#Design-Details" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Balance" class="common-anchor-header">균형<button data-href="#Balance" class="anchor-icon" translate="no">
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
    </button></h3><p>로드해야 하는 새 세그먼트는 여러 개의 서로 다른 쿼리 노드에 할당됩니다. 검색 요청은 적어도 하나의 복제본이 성공적으로 로드되면 처리될 수 있습니다.</p>
<h3 id="Search" class="common-anchor-header">검색<button data-href="#Search" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Cache" class="common-anchor-header">캐시</h4><p>프록시는 세그먼트를 쿼리 노드에 매핑하는 캐시를 유지 관리하며, 이를 주기적으로 업데이트합니다. 프록시가 요청을 수신하면 Milvus는 캐시에서 검색이 필요한 모든 씰된 세그먼트를 가져와 이를 쿼리 노드에 균등하게 할당하려고 시도합니다.</p>
<p>증가 중인 세그먼트의 경우, 프록시는 채널-쿼리 노드 캐시도 유지 관리하며 해당 쿼리 노드로 요청을 전송합니다.</p>
<h4 id="Failover" class="common-anchor-header">장애 조치</h4><p>프록시의 캐시가 항상 최신 상태인 것은 아닙니다. 요청이 들어왔을 때 일부 세그먼트나 채널이 다른 쿼리 노드로 이동되었을 수 있습니다. 이 경우 프록시는 오류 응답을 수신하고, 캐시를 업데이트한 후 다른 쿼리 노드에 할당하려고 시도합니다.</p>
<p>캐시를 업데이트한 후에도 프록시가 세그먼트를 찾을 수 없는 경우, 해당 세그먼트는 무시됩니다. 이는 세그먼트가 압축된 경우에 발생할 수 있습니다.</p>
<p>캐시가 정확하지 않은 경우, 프록시는 일부 세그먼트를 놓칠 수 있습니다. DML 채널(증가 중인 세그먼트)을 가진 쿼리 노드는 검색 응답과 함께 프록시가 비교하여 캐시를 업데이트할 수 있는 신뢰할 수 있는 세그먼트 목록을 반환합니다.</p>
<h3 id="Enhancement" class="common-anchor-header">개선 사항<button data-href="#Enhancement" class="anchor-icon" translate="no">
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
    </button></h3><p>프록시는 검색 요청을 쿼리 노드에 완전히 균등하게 할당할 수 없으며, 쿼리 노드마다 검색 요청을 처리하는 데 사용할 수 있는 리소스가 다를 수 있습니다. 리소스의 롱테일 분포를 방지하기 위해, 프록시는 다른 쿼리 노드에 있는 활성 세그먼트를, 해당 세그먼트를 보유하고 있는 유휴 쿼리 노드에 할당합니다.</p>
