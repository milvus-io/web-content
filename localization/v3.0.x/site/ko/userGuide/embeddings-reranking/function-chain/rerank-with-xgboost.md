---
id: rerank-with-xgboost.md
title: XGBoost를 활용한 재순위 지정Compatible with Milvus 3.0.0+
summary: >-
  훈련된 UBJ XGBoost 모델을 파일 리소스로 등록하고, 이를 함수 체인(Function Chain)에서 사용하여 QueryNode에서
  검색 후보들의 순위를 재조정합니다.
beta: Milvus 3.0.0+
---
<h1 id="Rerank-with-XGBoost" class="common-anchor-header">XGBoost를 활용한 재순위 지정<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Rerank-with-XGBoost" class="anchor-icon" translate="no">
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
    </button></h1><p>추천 및 순위 학습 파이프라인은 종종 벡터 유사도를 기반으로 후보 항목을 선별한 후, 가격, 클릭률, 인기 등 스칼라 비즈니스 특징을 기반으로 한 표형 그라디언트 부스팅 결정 트리 모델을 통해 점수를 매깁니다. Function Chain을 통해 Milvus는 검색 과정에서 QueryNode 내부에서 직접 훈련된 XGBoost 모델을 평가하므로, 외부 재쿼리 및 재순위 지정으로 인한 왕복 처리를 피할 수 있습니다.</p>
<p>이 가이드에서는 XGBoost 모델을 UBJ 형식으로 내보내고, <a href="/docs/ko/manage-file-resources.md">파일 리소스로</a> 등록한 후 이를 사용하여 검색 후보를 재순위 지정하는 방법을 설명합니다.</p>
<h2 id="Limits" class="common-anchor-header">제한 사항<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Function Chain 재순위를 위해 XGBoost 모델을 배포하기 전에, 모델과 스키마가 다음 제약 조건을 충족하는지 확인하십시오.</p>
<ul>
<li><strong>모델 형식</strong>: Universal Binary JSON(<strong>UBJ</strong>, <code translate="no">.ubj</code>)만 지원됩니다. JSON 및 레거시 바이너리 XGBoost 형식은 지원되지 않습니다.</li>
<li><strong>부스터 및 트리</strong>: <code translate="no">num_parallel_tree=1</code> 및 숫자형 특징 분할(numeric feature splits)이 포함된 <code translate="no">gbtree</code> 만 지원합니다. 범주형 분할(categorical splits), <code translate="no">gblinear</code> 및 <code translate="no">dart</code> 는 허용되지 않습니다.</li>
<li><strong>지원되는 목적 함수</strong>: <code translate="no">reg:squarederror</code> 및 <code translate="no">binary:logistic</code> 만 지원합니다.</li>
<li><strong>특성 필드</strong>: 위치 기반 숫자 스칼라 필드만 허용됩니다(<code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code>, <code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code>). 인자 개수와 순서는 훈련된 모델과 일치해야 합니다. 리터럴 인자는 지원되지 않습니다. <code translate="no">NULL</code> 특성 값은 누락된 값(<code translate="no">NaN</code>)으로 평가되며, 각 노드의 훈련된 기본 분할 방향을 따릅니다.</li>
<li><strong>스테이지 사용 가능 여부</strong>: <code translate="no">fn.xgboost(...)</code> 는 <code translate="no">L0_RERANK</code> (QueryNode에서 세그먼트별 스코어링)에서 실행되며, Proxy가 파일 리소스를 동기화하지 않기 때문에 <code translate="no">L2_RERANK</code> 에서는 사용할 수 없습니다. L0, L1 및 L2 스테이지를 처음 사용하는 경우, <a href="/docs/ko/function-chain-overview.md">함수 체인 개요를</a> 참조하십시오.</li>
</ul>
<h2 id="Prerequisites" class="common-anchor-header">필수 조건<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>모델 파일을 내보내고 등록하려면 다음 설정을 준비하십시오:</p>
<ul>
<li><a href="/docs/ko/manage-file-resources.md">파일 리소스를</a> 위해 구성된 원격 객체 스토리지와 버킷 이름, <code translate="no">rootPath</code> 접두사(예: <code translate="no">minio.bucketName</code> 및 <code translate="no">minio.rootPath</code>).</li>
<li>샘플 UBJ 모델을 훈련하고, 이를 S3/MinIO에 업로드하며, 클라이언트 SDK를 호출하기 위한 Python 패키지:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus xgboost minio numpy
<button class="copy-code-btn"></button></code></pre>
<h2 id="Train-and-export-a-UBJ-model" class="common-anchor-header">UBJ 모델 훈련 및 내보내기<button data-href="#Train-and-export-a-UBJ-model" class="anchor-icon" translate="no">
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
    </button></h2><p>두 개의 숫자형 특징(<code translate="no">price_score</code> 및 <code translate="no">popularity</code>)을 사용하여 소규모 <code translate="no">binary:logistic</code> XGBoost 모델을 훈련하고, 이를 <code translate="no">.ubj</code> 형식으로 저장합니다. 훈련 시 사용된 특징 순서(<code translate="no">[price_score, popularity]</code>)는 검색 시 <code translate="no">fn.xgboost(...)</code> 에 전달하는 정확한 위치 순서를 정의합니다:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> numpy <span class="hljs-keyword">as</span> np
<span class="hljs-keyword">import</span> xgboost <span class="hljs-keyword">as</span> xgb

X_train = np.array(
    [
        [<span class="hljs-number">0.10</span>, <span class="hljs-number">0.15</span>],
        [<span class="hljs-number">0.20</span>, <span class="hljs-number">0.25</span>],
        [<span class="hljs-number">0.35</span>, <span class="hljs-number">0.20</span>],
        [<span class="hljs-number">0.45</span>, <span class="hljs-number">0.70</span>],
        [<span class="hljs-number">0.65</span>, <span class="hljs-number">0.35</span>],
        [<span class="hljs-number">0.72</span>, <span class="hljs-number">0.68</span>],
        [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.85</span>],
        [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.92</span>],
    ],
    dtype=np.float32,
)
y_train = np.array([<span class="hljs-number">0.0</span>, <span class="hljs-number">0.0</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>, <span class="hljs-number">0.95</span>, <span class="hljs-number">1.0</span>], dtype=np.float32)

dtrain = xgb.DMatrix(X_train, label=y_train)
booster = xgb.train(
    params={
        <span class="hljs-string">&quot;booster&quot;</span>: <span class="hljs-string">&quot;gbtree&quot;</span>,
        <span class="hljs-string">&quot;objective&quot;</span>: <span class="hljs-string">&quot;binary:logistic&quot;</span>,
        <span class="hljs-string">&quot;max_depth&quot;</span>: <span class="hljs-number">2</span>,
        <span class="hljs-string">&quot;min_child_weight&quot;</span>: <span class="hljs-number">0.1</span>,
        <span class="hljs-string">&quot;eta&quot;</span>: <span class="hljs-number">0.5</span>,
        <span class="hljs-string">&quot;base_score&quot;</span>: <span class="hljs-number">0.5</span>,
    },
    dtrain=dtrain,
    num_boost_round=<span class="hljs-number">6</span>,
)

<span class="highlighted-wrapper-line">booster.save_model(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Upload-and-register-the-model-as-a-file-resource" class="common-anchor-header">모델을 파일 리소스로 업로드하고 등록합니다<button data-href="#Upload-and-register-the-model-as-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">product_ranker.ubj</code> 파일을 Milvus에서 사용하는 오브젝트 스토어 버킷에 업로드한 다음, <code translate="no">add_file_resource()</code> 를 통해 해당 오브젝트 키를 등록합니다.</p>
<p>배포 환경의 오브젝트 스토리지 구성에 맞게 MinIO 엔드포인트, 자격 증명, 버킷 이름 및 <code translate="no">remote_path</code> 접두사를 변경하십시오. 오브젝트 키는 구성된 <code translate="no">rootPath</code> 의 <code translate="no">file_resource</code> 하위 디렉터리로 시작하는 완전한 키여야 합니다(예: <code translate="no">rootPath: file</code> 을 사용하는 배포 환경의 경우 <code translate="no">file/file_resource/...</code> ). 또한 모델 파일은 64 MiB 등록 제한(<code translate="no">common.fileResource.maxFileSize</code>)을 초과해서는 안 됩니다. 전체 객체 키 접두사 규칙에 대해서는 <a href="/docs/ko/manage-file-resources.md">‘파일 리소스 관리’를</a> 참조하십시오:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pathlib <span class="hljs-keyword">import</span> Path
<span class="hljs-keyword">from</span> minio <span class="hljs-keyword">import</span> Minio
<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># 1. Upload the UBJ file to the object store configured for your deployment.</span>
minio_client = Minio(
    <span class="hljs-string">&quot;localhost:9000&quot;</span>,
    access_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secret_key=<span class="hljs-string">&quot;minioadmin&quot;</span>,
    secure=<span class="hljs-literal">False</span>,
)
bucket_name = <span class="hljs-string">&quot;milvus-bucket&quot;</span>
remote_path = <span class="hljs-string">&quot;file/file_resource/xgboost/product_ranker.ubj&quot;</span>

minio_client.fput_object(bucket_name, remote_path, <span class="hljs-built_in">str</span>(Path(<span class="hljs-string">&quot;product_ranker.ubj&quot;</span>)))

<span class="hljs-comment"># 2. Register the uploaded object as a named file resource.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
resource_name = <span class="hljs-string">&quot;product_xgb_ranker&quot;</span>

<span class="highlighted-comment-line">client.add_file_resource(</span>
<span class="highlighted-comment-line">    name=resource_name,</span>
<span class="highlighted-comment-line">    path=remote_path,</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource()</code> 구성된 버킷의 <code translate="no">remote_path</code> 에 객체가 존재하는지 동기식으로 검증합니다. QueryNodes는 <code translate="no">product_xgb_ranker</code> 를 참조하는 첫 번째 검색 요청 시 UBJ 모델을 메모리 내 캐시에 지연 로드합니다.</p>
<h2 id="Run-L0-reranking-with-fnxgboost" class="common-anchor-header">다음과 같이 L0 재순위를 실행합니다. <code translate="no">fn.xgboost</code><button data-href="#Run-L0-reranking-with-fnxgboost" class="anchor-icon" translate="no">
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
    </button></h2><p>4개의 상품으로 구성된 카탈로그를 고려해 보겠습니다. 상품 <code translate="no">1</code> (<code translate="no">Budget cable</code>)은 쿼리 벡터 <code translate="no">[1.0, 0.0]</code> 과 정확히 일치하지만, <code translate="no">price_score</code> (<code translate="no">0.15</code>)와 <code translate="no">popularity</code> (<code translate="no">0.20</code>) 점수가 낮은 반면, 상품 <code translate="no">2</code> (<code translate="no">Flagship headphones</code>)과 <code translate="no">4</code> (<code translate="no">Studio microphone</code>)은 훨씬 더 높은 특징 점수를 가지고 있으며, 상품 <code translate="no">3</code> (<code translate="no">Travel adapter</code>)은 중간 수준입니다.</p>
<p>컬렉션을 생성하고, 네 가지 제품을 삽입한 다음, <code translate="no">L0_RERANK</code> 에서 리콜된 후보들을 재순위 지정해 보십시오:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

collection_name = <span class="hljs-string">&quot;function_chain_xgboost_demo&quot;</span>
<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;price_score&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;embedding&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

products = [
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">1</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Budget cable&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.15</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">2</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Flagship headphones&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.90</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.88</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.31</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">3</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Travel adapter&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.50</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.65</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.90</span>, <span class="hljs-number">0.44</span>]},
    {<span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Studio microphone&quot;</span>, <span class="hljs-string">&quot;price_score&quot;</span>: <span class="hljs-number">0.75</span>, <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.72</span>, <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.80</span>, <span class="hljs-number">0.60</span>]},
]

client.insert(collection_name=collection_name, data=products)
client.load_collection(collection_name=collection_name)

<span class="highlighted-comment-line">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_product_rerank&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price_score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=resource_name,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>

results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=xgb_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>예상 출력( <code translate="no">binary:logistic</code> 의 확률과 일치):</p>
<pre><code translate="no" class="language-plaintext">2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>제품 <code translate="no">1</code> 은 (순수한 벡터 유사도 기준) 1위에서 4위로 떨어지는 반면, 제품 <code translate="no">2</code> 과 <code translate="no">4</code> 은 예측된 <code translate="no">binary:logistic</code> 확률에 따라 상위 두 자리로 올라갑니다.</p>
<p><code translate="no">xgb_chain</code> 는 <code translate="no">L0_RERANK</code> 에서 실행되므로, Milvus는 세그먼트 축소 전에 각 세그먼트의 후보들을 XGBoost가 예측한 <code translate="no">$score</code> 값이 내림차순(동점 시 <code translate="no">$id</code> 값이 오름차순인 경우)으로 자동 정렬합니다. L0 단계에서 <code translate="no">sort</code> 연산자를 추가할 필요는 없습니다.</p>
<div class="alert note">
<blockquote>
<p>모델을 훈련할 때 벡터 유사도 점수를 입력 특징으로 사용했다면, <code translate="no">col(&quot;$score&quot;)</code> 를 <code translate="no">fn.xgboost(...)</code> 에 위치 특징 중 하나로 전달할 수도 있습니다. 훈련 시 사용된 정확한 특징 위치를 유지하십시오.</p>
</blockquote>
</div>
<h2 id="Choose-between-default-and-raw-output" class="common-anchor-header"><code translate="no">default</code> 와 <code translate="no">raw</code> 출력 중 하나를 선택하십시오<button data-href="#Choose-between-default-and-raw-output" class="anchor-icon" translate="no">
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
    </button></h2><p>하류 스코어링에서 변환된 확률(transformed probabilities)을 기대하는지, 아니면 원시 트리 마진(raw tree margins)을 기대하는지에 따라 <code translate="no">output</code> 매개변수를 설정하십시오:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code></th><th style="text-align:left"><code translate="no">binary:logistic</code></th><th style="text-align:left"><code translate="no">reg:squarederror</code></th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (기본값)</td><td style="text-align:left">시그모이드 변환을 적용하여 <code translate="no">(0, 1)</code> 형식의 확률을 반환합니다.</td><td style="text-align:left">원시 회귀 예측값을 반환합니다.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;raw&quot;</code></td><td style="text-align:left">시그모이드 변환 전의 원시 로그 오즈 마진을 반환합니다.</td><td style="text-align:left">원시 회귀 예측값을 반환합니다.</td></tr>
</tbody>
</table>
<p>시그모이드 확률 대신 원시 트리 마진을 확인하려면 <code translate="no">output=&quot;raw&quot;</code> 를 설정하십시오:</p>
<pre><code translate="no" class="language-python">xgb_raw_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_raw_margin&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
    fn.xgboost(
        col(<span class="hljs-string">&quot;price_score&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
        model_resource=resource_name,
<span class="highlighted-wrapper-line">        output=<span class="hljs-string">&quot;raw&quot;</span>,</span>
    ),
)

raw_results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=xgb_raw_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> raw_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>예상 출력(시그모이드 변환 전 원시 로그 오즈 마진):</p>
<pre><code translate="no" class="language-plaintext">2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>시그모이드 함수는 단조 증가하므로 순위는 동일하게 유지되지만, 반환된 점수는 원시 로그 오즈 마진을 반영합니다(순위가 높은 제품은 양수, 순위가 낮은 제품은 음수).</p>
<h2 id="Update-or-remove-a-model-resource" class="common-anchor-header">모델 리소스 업데이트 또는 제거<button data-href="#Update-or-remove-a-model-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>QueryNodes를 재시작하지 않고 재훈련된 UBJ 모델을 배포하려면, 새로운 <code translate="no">.ubj</code> 객체를 새로운 객체 키에 업로드하고 새로운 <code translate="no">model_resource</code> 이름 아래에 등록하십시오(또는 리소스 이름을 제거한 후 다시 추가하십시오). QueryNodes는 파일 리소스가 동기화될 때 오래된 캐시된 모델 핸들을 자동으로 제거합니다.</p>
<p>활성 검색에서 더 이상 참조하지 않는 모델 리소스를 제거하려면:</p>
<pre><code translate="no" class="language-python">client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">정리<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>작업이 완료되면 샘플 컬렉션을 삭제하고 샘플 파일 리소스를 제거합니다:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">다음 단계<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li><a href="/docs/ko/function-chain-reference.md">'Function Chain</a> Reference'에서 모든 <code translate="no">fn.xgboost</code> 매개변수와 스테이지 규칙을 검토하십시오.</li>
<li><a href="/docs/ko/rerank-hybrid-search-with-function-chain.md">'함수 체인을 사용한 하이브리드 검색 재순위 지정(Rerank Hybrid Search with Function Chain</a>)'에서 L0 XGBoost 스코어링과 최상위 융합을 결합하십시오.</li>
<li><a href="/docs/ko/manage-file-resources.md">'파일 리소스 관리'에서</a> 배포 간 원격 파일 리소스를 관리하십시오.</li>
</ul>
