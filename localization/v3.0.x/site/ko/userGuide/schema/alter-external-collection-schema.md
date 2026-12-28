---
id: alter-external-collection-schema.md
title: 외부 컬렉션 스키마 변경Compatible with Milvus 3.0.x
summary: 기존 외부 컬렉션에서 외부 데이터 소스의 추가 필드를 노출하는 방법을 알아보세요.
beta: Milvus 3.0.x
---
<h1 id="Alter-External-Collection-Schema" class="common-anchor-header">외부 컬렉션 스키마 변경<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.x</span><button data-href="#Alter-External-Collection-Schema" class="anchor-icon" translate="no">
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
    </button></h1><p>외부 컬렉션을 생성한 후에도 외부 데이터 소스는 종종 변화합니다. 예를 들어, 이미 임베딩을 저장하고 있는 레이크하우스 테이블에 나중에 점수, 카테고리 또는 타임스탬프와 같은 새로운 스칼라 필드가 추가될 수 있으며, 이러한 필드는 쿼리 결과에 반환하거나 필터에 사용하고자 할 수 있습니다.</p>
<p>외부 컬렉션을 다시 생성하거나 소스 데이터를 Milvus로 복사하는 대신, 외부 데이터 소스의 기존 필드에 매핑되는 Milvus 필드를 추가하십시오. 필드를 추가한 후 외부 컬렉션을 새로 고침하면 쿼리 및 검색에서 새 필드를 사용할 수 있습니다. 또한 기존 StructArray 필드에 하위 필드를 추가하여 소스 데이터가 제공하는 하위 열을 노출할 수도 있습니다.</p>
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
    </button></h2><ul>
<li>현재 외부 컬렉션은 생성 후 필드 추가를 지원합니다. 필드 삭제, 필드 이름 변경, 필드 데이터 유형 변경, 벡터 차원 변경 또는 <code translate="no">external_field</code> 재매핑과 같은 기타 스키마 변경은 지원되지 않습니다.</li>
<li>외부 데이터 소스의 열을 기반으로 하는 필드만 추가할 수 있습니다. 이 작업은 기존 외부 필드를 Milvus 필드에 매핑합니다. 외부 데이터 소스에 새 필드를 생성하거나 소스 데이터를 백필하지는 않습니다. 소스 데이터에 해당 열이 제공되기 전에 필드를 선언할 수 있습니다. 추가된 StructArray 하위 필드의 경우, 새로 고침 시 매핑을 게시하기 전에 모든 소스 파일에서 호환되는 하위 열이 있는지 유효성 검사를 수행하며, 그렇지 않은 경우 실패합니다. 추가된 최상위 필드의 경우, 새로 고침 시 첫 번째 소스 파일만 유효성 검사를 수행합니다. 새로 고침 시 추가된 필드의 데이터가 첫 번째 세그먼트에만 포함되는 새로운 세그먼트가 생성될 수 있으므로, 새로 고침 전에 모든 소스 파일에 호환되는 최상위 열이 포함되어 있는지 확인하십시오.</li>
<li>사전 계산된 스파스 벡터 필드를 기존 외부 컬렉션에 추가할 수 있습니다. 이 필드를 null 허용으로 선언하고, ` <code translate="no">external_field</code>`를 사용하여 소스 열에 매핑한 다음, 컬렉션을 새로 고침하십시오. 생성 후에는 BM25 함수와 그 출력 필드를 추가할 수 없지만, 외부 컬렉션은 생성 시(예: Parquet 형식) BM25 함수와 그 스파스 출력 필드를 정의할 수 있습니다.</li>
<li>Milvus 3.0.7부터, <code translate="no">milvus-table</code> 형식을 사용하는 컬렉션에서만 기존 외부 컬렉션에 전체 StructArray 필드를 추가할 수 있습니다. 이 필드는 소스 스냅샷에 아직 존재할 필요가 없습니다. 소스 데이터보다 먼저 선언할 수 있으며, 새로 고침 과정에서 소스 열에 바인딩되고 소스 파일이 유효성 검사됩니다. 다른 형식의 외부 컬렉션은 전체 StructArray 필드 추가를 지원하지 않으므로, 컬렉션을 생성할 때 컬렉션 스키마에서 해당 필드를 정의해야 합니다. 자세한 내용은 <a href="#Add-a-whole-StructArray-field">전체 StructArray 필드 추가를</a> 참조하십시오.</li>
<li>Milvus 3.0.8부터 <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> 또는 <code translate="no">iceberg-table</code> 형식을 사용하는 외부 컬렉션에서도 기존 StructArray 필드에 하위 필드를 추가할 수 있습니다(<code translate="no">milvus-table</code> 는 Milvus 3.0.7부터 이를 지원해 왔습니다). 서브필드 추가 방법은 관리형 컬렉션과 동일한 규칙을 따릅니다. 즉, 필드 이름으로 <code translate="no">structArray[subfield]</code> 경로를 사용하고, 서브필드를 null 허용으로 선언한 다음, 동일한 이름의 소스 자식 필드에 매핑해야 합니다. 서브필드 이름 변경은 지원되지 않습니다. 자세한 내용은 <a href="#Add-a-subfield-to-an-existing-StructArray-field">‘기존 StructArray 필드에 서브필드 추가’를</a> 참조하십시오.</li>
</ul>
<h2 id="Add-a-field" class="common-anchor-header">필드 추가<button data-href="#Add-a-field" class="anchor-icon" translate="no">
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
    </button></h2><p>외부 컬렉션에 필드를 추가하기 전에, 해당 필드가 외부 데이터 소스에 이미 존재하는지 확인하십시오. 그런 다음 ` <code translate="no">add_collection_field()</code> `를 호출하여 ` <code translate="no">external_field</code> `를 외부 데이터 소스의 필드 이름으로 설정함으로써 Milvus에서 해당 필드를 노출시킵니다. ` <code translate="no">data_type</code> `는 외부 데이터 소스의 필드와 일치하는 Milvus 데이터 유형으로 설정하십시오. 예를 들어, 매핑된 필드가 배정밀도 값을 저장하는 경우 ` <code translate="no">DataType.DOUBLE</code>`를 사용하십시오.</p>
<p>관리되는 컬렉션과 달리, 추가된 필드의 값은 외부 컬렉션을 새로 고친 후에 외부 데이터 소스에서 읽혀집니다.</p>
<h3 id="Add-a-scalar-field" class="common-anchor-header">스칼라 필드 추가<button data-href="#Add-a-scalar-field" class="anchor-icon" translate="no">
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
    </button></h3><p>쿼리 결과에 필드를 반환하거나 필터에서 사용하려면 <code translate="no">add_collection_field()</code> 을 사용하여 스칼라 필드를 추가하십시오. 다음 예제는 외부 데이터 소스의 <code translate="no">score</code> 필드에 매핑되는 <code translate="no">score</code> 필드를 추가합니다.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
from pymilvus import DataType, MilvusClient
<p>client = MilvusClient(
uri="http://localhost:19530",
token="root:Milvus",
)</p>
<p>client.add_collection_field(
collection_name="product_embeddings",
field_name="score",
data_type=DataType.DOUBLE,
nullable=True,
# 다음 줄 강조 표시
external_field="score",
)</p>
<pre><code translate="no">
```java
<span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust"><span class="hljs-keyword">use</span> milvus::v2 <span class="hljs-keyword">as</span> sdk;
<span class="hljs-keyword">use</span> milvus::v2::error::<span class="hljs-type">Result</span>;
<span class="hljs-keyword">use</span> milvus::v2::prelude::*;

<span class="hljs-keyword">let</span> <span class="hljs-variable">client</span> = ClientV2::<span class="hljs-title function_ invoke__">new</span>(
    &amp;ConnectConfig::<span class="hljs-title function_ invoke__">new</span>()
        .<span class="hljs-title function_ invoke__">uri</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .<span class="hljs-title function_ invoke__">token</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>),
).<span class="hljs-keyword">await</span>?;

client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;score&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::Double)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;score&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">const</span> { <span class="hljs-title class_">MilvusClient</span>, <span class="hljs-title class_">DataType</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">&quot;@zilliz/milvus2-sdk-node&quot;</span>);

<span class="hljs-keyword">const</span> address = <span class="hljs-string">&quot;http://localhost:19530&quot;</span>;
<span class="hljs-keyword">const</span> token = <span class="hljs-string">&quot;root:Milvus&quot;</span>;
<span class="hljs-keyword">const</span> client = <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClient</span>({address, token});

<span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">Double</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;score&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table. To add a</span>
<span class="hljs-comment"># StructArray field to a milvus-table external collection, use</span>
<span class="hljs-comment"># POST /v2/vectordb/collections/struct_fields/add instead. See</span>
<span class="hljs-comment"># Add a StructArray field for details.</span>
<button class="copy-code-btn"></button></code></pre>
<p>이 예시에서 ‘ <code translate="no">score</code> ’는 Milvus 필드 이름이며, ‘ <code translate="no">external_field=&quot;score&quot;</code> ’는 이를 외부 데이터 소스의 ‘ <code translate="no">score</code> ’ 필드에 매핑합니다. 컬렉션이 이미 생성된 후에 필드가 추가되었으므로 ‘ <code translate="no">nullable=True</code> ’를 설정해야 합니다.</p>
<h3 id="Add-a-vector-field" class="common-anchor-header">벡터 필드 추가<button data-href="#Add-a-vector-field" class="anchor-icon" translate="no">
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
    </button></h3><p>외부 데이터 소스에 벡터 값이 이미 포함되어 있는 경우 벡터 필드를 추가할 수도 있습니다. 외부 데이터 소스의 벡터 필드와 일치하도록 벡터 <code translate="no">data_type</code> 및 <code translate="no">dim</code> 을 설정하십시오.</p>
<p>다음 예제는 <code translate="no">image_embedding_v2</code> 라는 이름의 밀집 벡터 필드를 추가합니다.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
client.add_collection_field(
    collection_name="product_embeddings",
    field_name="image_embedding_v2",
    data_type=DataType.FLOAT_VECTOR,
    dim=768,
    nullable=True,
    # 다음 줄 강조 표시
    external_field="image_embedding_v2",
)
```
<pre><code translate="no" class="language-java"><span class="hljs-comment">// Note: milvus-sdk-java does not support adding a field to an</span>
<span class="hljs-comment">// external collection as of v3.0.10 (addCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-comment">// Note: The Go SDK does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of client/v3.0.0 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">add_collection_field</span>(
    sdk::request::collection::AddCollectionFieldRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">field</span>(
            sdk::FieldSchema::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">data_type</span>(sdk::DataType::FloatVector)
                .<span class="hljs-title function_ invoke__">dimension</span>(<span class="hljs-number">768</span>)
                .<span class="hljs-title function_ invoke__">nullable</span>(<span class="hljs-literal">true</span>)
                .<span class="hljs-title function_ invoke__">external_field</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-comment">// Note: milvus-sdk-cpp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.3 (AddCollectionField() routes through</span>
<span class="hljs-comment">// AlterCollectionSchema, which rejects external collections).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">addCollectionField</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
   <span class="hljs-attr">field</span>: {
     <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
     <span class="hljs-attr">data_type</span>: <span class="hljs-title class_">DataType</span>.<span class="hljs-property">FloatVector</span>,
     <span class="hljs-attr">dim</span>: <span class="hljs-number">768</span>,
     <span class="hljs-attr">nullable</span>: <span class="hljs-literal">true</span>,
     <span class="hljs-attr">external_field</span>: <span class="hljs-string">&#x27;image_embedding_v2&#x27;</span>,
   },
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp"><span class="hljs-comment">// Note: milvus-sdk-csharp does not support adding a field to an external</span>
<span class="hljs-comment">// collection as of v3.0.0 (AddCollectionFieldAsync cannot set the</span>
<span class="hljs-comment">// external_field mapping).</span>
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Note: The RESTful API does not support adding a field to an external</span>
<span class="hljs-comment"># collection (POST /v2/vectordb/collections/fields/add routes through</span>
<span class="hljs-comment"># AlterCollectionSchema, which rejects external collections). This applies</span>
<span class="hljs-comment"># to external collections in formats other than milvus-table.</span>
<button class="copy-code-btn"></button></code></pre>
<p>추가된 벡터 필드에 대해 벡터 검색을 실행할 계획이라면, 외부 컬렉션을 새로 고치기 전에 해당 필드에 대한 인덱스를 생성하십시오.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
 <a href="#java">   Java</a>
 <a href="#go">   Go</a>
 <a href="#rust">   Rust</a>
 <a href="#cpp">   C++</a>
 <a href="#javascript">   NodeJS</a>
 <a href="#csharp">   C#</a>
 <a href="#bash">   cURL</a>
</div>
```python
index_params = client.prepare_index_params()
<p>index_params.add_index(
field_name="image_embedding_v2",
index_type="AUTOINDEX",
metric_type="COSINE",
)</p>
<p>client.create_index(
collection_name="product_embeddings",
index_params=index_params,
)</p>
<pre><code translate="no">
```java
<span class="hljs-keyword">import</span> io.milvus.v2.client.ConnectConfig;
<span class="hljs-keyword">import</span> io.milvus.v2.client.MilvusClientV2;
<span class="hljs-keyword">import</span> io.milvus.v2.common.IndexParam;
<span class="hljs-keyword">import</span> io.milvus.v2.service.index.request.CreateIndexReq;
<span class="hljs-keyword">import</span> java.util.Collections;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.request.RefreshExternalCollectionReq;
<span class="hljs-keyword">import</span> io.milvus.v2.service.utility.response.RefreshExternalCollectionResp;

<span class="hljs-type">ConnectConfig</span> <span class="hljs-variable">connectConfig</span> <span class="hljs-operator">=</span> ConnectConfig.builder()
        .uri(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
        .token(<span class="hljs-string">&quot;root:Milvus&quot;</span>)
        .build();
<span class="hljs-type">MilvusClientV2</span> <span class="hljs-variable">client</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">MilvusClientV2</span>(connectConfig);

<span class="hljs-type">IndexParam</span> <span class="hljs-variable">indexParam</span> <span class="hljs-operator">=</span> IndexParam.builder()
        .fieldName(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
        .indexType(IndexParam.IndexType.AUTOINDEX)
        .metricType(IndexParam.MetricType.COSINE)
        .build();
client.createIndex(CreateIndexReq.builder()
        .collectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .indexParams(Collections.singletonList(indexParam))
        .build());
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-go"><span class="hljs-keyword">import</span> (
    <span class="hljs-string">&quot;context&quot;</span>
    <span class="hljs-string">&quot;fmt&quot;</span>

    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/entity&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/index&quot;</span>
    <span class="hljs-string">&quot;github.com/milvus-io/milvus/client/v3/milvusclient&quot;</span>
)

ctx := context.Background()
client, err := milvusclient.New(ctx, &amp;milvusclient.ClientConfig{
    Address: <span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    APIKey:  <span class="hljs-string">&quot;root:Milvus&quot;</span>,
})
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<span class="hljs-keyword">defer</span> client.Close(ctx)

_, err = client.CreateIndex(ctx, milvusclient.NewCreateIndexOption(
    <span class="hljs-string">&quot;product_embeddings&quot;</span>, <span class="hljs-string">&quot;image_embedding_v2&quot;</span>,
    index.NewAutoIndex(index.MetricType(entity.COSINE))))
<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
    fmt.Println(err.Error())
    <span class="hljs-comment">// handle error</span>
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-rust">client.<span class="hljs-title function_ invoke__">create_index</span>(
    sdk::request::index::CreateIndexRequest::<span class="hljs-title function_ invoke__">builder</span>()
        .<span class="hljs-title function_ invoke__">collection_name</span>(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
        .<span class="hljs-title function_ invoke__">index_param</span>(
            sdk::IndexParam::<span class="hljs-title function_ invoke__">new</span>()
                .<span class="hljs-title function_ invoke__">field_name</span>(<span class="hljs-string">&quot;image_embedding_v2&quot;</span>)
                .<span class="hljs-title function_ invoke__">index_type</span>(sdk::IndexType::AutoIndex)
                .<span class="hljs-title function_ invoke__">metric_type</span>(sdk::MetricType::Cosine),
        )
        .<span class="hljs-title function_ invoke__">build</span>()?,
).<span class="hljs-keyword">await</span>?;
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-cpp"><span class="hljs-meta">#<span class="hljs-keyword">include</span> </span>
<span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&quot;milvus/MilvusClientV2.h&quot;</span></span>

<span class="hljs-keyword">auto</span> client = milvus::MilvusClientV2::<span class="hljs-built_in">Create</span>();
<span class="hljs-keyword">auto</span> status = client-&gt;<span class="hljs-built_in">Connect</span>(milvus::<span class="hljs-built_in">ConnectParam</span>(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>).<span class="hljs-built_in">WithToken</span>(<span class="hljs-string">&quot;root:Milvus&quot;</span>));
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">CreateIndex</span><span class="hljs-params">(milvus::CreateIndexRequest()
                                 .WithCollectionName(<span class="hljs-string">&quot;product_embeddings&quot;</span>)
                                 .AddIndex(std::move(index_desc)))</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    <span class="hljs-function">std::cout <span class="hljs-title">RefreshExternalCollection</span><span class="hljs-params">(request, response)</span></span>;
<span class="hljs-keyword">if</span> (!status.<span class="hljs-built_in">IsOk</span>()) {
    std::cout &lt;&lt; status.<span class="hljs-built_in">Message</span>() &lt;&lt; std::endl;
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-javascript"><span class="hljs-keyword">await</span> client.<span class="hljs-title function_">refreshExternalCollection</span>({
   <span class="hljs-attr">collection_name</span>: <span class="hljs-string">&#x27;product_embeddings&#x27;</span>,
 });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-csharp">RefreshExternalCollectionResp resp = <span class="hljs-keyword">await</span> client.RefreshExternalCollectionAsync(
    <span class="hljs-keyword">new</span> RefreshExternalCollectionReq
    {
        CollectionName = <span class="hljs-string">&quot;product_embeddings&quot;</span>
    });
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-bash"><span class="hljs-built_in">export</span> CLUSTER_ENDPOINT=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>
<span class="hljs-built_in">export</span> TOKEN=<span class="hljs-string">&quot;root:Milvus&quot;</span>

curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/jobs/external_collection/refresh&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;product_embeddings&quot;
}&#x27;</span> 
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>외부 컬렉션이 로드된 경우, 새로 고침이 완료된 후 컬렉션을 해제하고 다시 로드해야 추가된 필드를 쿼리할 수 있습니다.</p>
</div>
<h2 id="Add-a-StructArray-field" class="common-anchor-header">StructArray 필드 추가<button data-href="#Add-a-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h2><p>생성 후 외부 컬렉션의 StructArray 스키마를 소스 형식에 따라 다음 두 가지 방법으로 확장할 수 있습니다:</p>
<ul>
<li><code translate="no">external_field</code> 을 통해 소스 스냅샷 스키마의 StructArray 필드에 매핑하여<strong>전체 StructArray 필드를 추가합니다</strong>. 이 기능은 Milvus 3.0.7부터 <code translate="no">milvus-table</code> 외부 컬렉션에서만 지원됩니다.</li>
<li><code translate="no">structArray[subfield]</code> 경로를 필드 이름으로 사용하여<strong>기존 StructArray 필드에 하위 필드를 추가합니다</strong>. 이 하위 필드는 동일한 이름을 가진 소스 자식 필드에 매핑되며, null이 허용되어야 합니다. Milvus 3.0.8부터 이 기능은 <code translate="no">milvus-table</code> 외에도 <code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> 또는 <code translate="no">iceberg-table</code> 형식을 사용하는 외부 컬렉션에서 지원됩니다.</li>
</ul>
<h3 id="Add-a-whole-StructArray-field" class="common-anchor-header">StructArray 필드 전체 추가<button data-href="#Add-a-whole-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">milvus-table</code> 외부 컬렉션에서는 Milvus 3.0.7부터 <code translate="no">external_field</code> 을 통해 소스 스냅샷 스키마의 StructArray 필드에 매핑함으로써, 생성 후 전체 StructArray 필드를 추가할 수 있습니다. 해당 필드는 소스 스냅샷에 아직 존재할 필요가 없으며, 소스 데이터보다 먼저 선언할 수 있습니다. 리프레시 시, 리프레시 작업은 해당 필드를 소스 열에 바인딩하고 소스 파일을 검증합니다. 소스 스냅샷에 해당 열이 여전히 존재하지 않으면 리프레시 작업이 실패하고 이전 리비전이 활성 상태로 유지됩니다. 필드가 추가된 후에는 위에서 설명한 대로 외부 컬렉션을 리프레시하고, 릴리스한 다음 다시 로드하십시오.</p>
<p>다음 예제에서는 소스 스냅샷의 ` <code translate="no">extra</code> ` 필드에 매핑되는 ` <code translate="no">extra</code> `이라는 전체 StructArray 필드를 추가합니다.</p>
<div class="multipleCode">
   <a href="#bash">cURL</a>
</div>
<pre><code translate="no" class="language-bash">curl --request POST \
--url <span class="hljs-string">&quot;<span class="hljs-variable">${CLUSTER_ENDPOINT}</span>/v2/vectordb/collections/struct_fields/add&quot;</span> \
--header <span class="hljs-string">&quot;Authorization: Bearer <span class="hljs-variable">${TOKEN}</span>&quot;</span> \
--header <span class="hljs-string">&quot;Content-Type: application/json&quot;</span> \
-d <span class="hljs-string">&#x27;{
    &quot;collectionName&quot;: &quot;snapshot_external_collection&quot;,
    &quot;schema&quot;: {
        &quot;fieldName&quot;: &quot;extra&quot;,
        &quot;dataType&quot;: &quot;Array&quot;,
        &quot;elementDataType&quot;: &quot;Struct&quot;,
        &quot;externalField&quot;: &quot;extra&quot;,
        &quot;nullable&quot;: true,
        &quot;fields&quot;: [
            {&quot;fieldName&quot;: &quot;weight&quot;, &quot;dataType&quot;: &quot;Array&quot;, &quot;elementDataType&quot;: &quot;Double&quot;, &quot;elementTypeParams&quot;: {&quot;max_capacity&quot;: &quot;8&quot;}}
        ]
    }
}&#x27;</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Add-a-subfield-to-an-existing-StructArray-field" class="common-anchor-header">기존 StructArray 필드에 하위 필드 추가<button data-href="#Add-a-subfield-to-an-existing-StructArray-field" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus 3.0.8부터 Parquet, Lance, Vortex 및 Iceberg 소스를 기반으로 하는 외부 컬렉션에서는 컬렉션 스키마에 이미 존재하는 StructArray 필드에 하위 필드를 추가할 수 있습니다. <code translate="no">milvus-table</code> 형식은 Milvus 3.0.7부터 이 기능을 지원해 왔습니다.</p>
<p>관리형 컬렉션과 마찬가지로, <code translate="no">structArray[subfield]</code> 경로를 필드 이름으로 지정하여 <code translate="no">add_collection_field()</code> 를 호출하고, 하위 필드를 null 허용으로 선언합니다. 하위 필드는 부모 StructArray 필드의 매핑된 소스 열 아래에 있는 동일한 이름의 소스 자식 필드를 읽습니다. <code translate="no">milvus-table</code> 이외의 형식을 사용하는 외부 컬렉션의 경우, 새 하위 필드의 ` <code translate="no">external_field</code> `을 자식 열 이름이나 전체 경로 <code translate="no">parent_external_field[child]</code> 중 하나로 설정하십시오. ` <code translate="no">external_field</code> `을 생략해도 부모의 소스 열에 있는 동일한 이름의 자식으로 매핑이 해결됩니다. 하위 필드 이름 변경은 지원되지 않습니다. RESTful API에서는 <code translate="no">POST /v2/vectordb/collections/fields/add</code> 을 사용하여 필드 이름과 동일한 대괄호 경로(예: <code translate="no">metadata[tag]</code>)를 지정하고, <code translate="no">externalField</code> 을 소스 자식 열로 설정하십시오. RESTful 요청에는 SDK의 편의 기능이 없으므로 서브필드 유형을 명시적으로 선언해야 합니다. <code translate="no">dataType</code> 을 <code translate="no">Array</code> 으로 설정하고, <code translate="no">elementDataType</code> 을 자식 데이터 유형(예: <code translate="no">VarChar</code>)으로, <code translate="no">elementNullable</code> 을 <code translate="no">true</code> 으로 설정하십시오. <code translate="no">nullable</code> 를 생략하십시오. 서버는 부모 StructArray 필드에서 하위 필드의 행 수준 null 허용 여부를 상속받으며, null이 허용되지 않는 부모 필드의 하위 필드에 대해 <code translate="no">nullable</code> 를 설정하는 요청은 거부합니다.</p>
<p><code translate="no">milvus-table</code> 외부 컬렉션의 경우, 하위 필드가 소스 스냅샷에 아직 존재할 필요도 없습니다. 소스 데이터보다 먼저 선언할 수 있으며, 새로 고침 과정에서 해당 필드를 소스 자식 필드에 바인딩하고 소스 파일을 검증합니다. 소스에 해당 자식 열이 없는 경우 검증에 실패합니다. 다음 예제는 기존 <code translate="no">metadata</code> StructArray 필드에 <code translate="no">tag</code> 하위 필드를 추가합니다.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;snapshot_external_collection&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>서브필드가 추가된 후에는 위에서 설명한 대로 외부 컬렉션을 새로 고치고, 해제했다가 다시 로드하십시오.</p>
<p>다른 형식을 사용하는 외부 컬렉션의 경우, 하위 열은 소스 새로 고침과 함께 나중에 추가될 수 있습니다. 즉, 소스에서 해당 열을 아직 제공하지 않더라도 스키마 변경은 성공적으로 수행됩니다. 다음 예제는 Parquet 소스를 기반으로 하는 외부 컬렉션의 기존 <code translate="no">metadata</code> StructArray 필드에, <code translate="no">VARCHAR</code> 유형의 null 허용 가능한 <code translate="no">tag</code> 하위 필드를 추가합니다.</p>
<div class="multipleCode">
   <a href="#python">Python</a>
</div>
<pre><code translate="no" class="language-python">client.add_collection_field(
    collection_name=<span class="hljs-string">&quot;product_embeddings&quot;</span>,
    field_name=<span class="hljs-string">&quot;metadata[tag]&quot;</span>,
    data_type=DataType.VARCHAR,
    max_length=<span class="hljs-number">64</span>,
    nullable=<span class="hljs-literal">True</span>,
<span class="highlighted-wrapper-line">    external_field=<span class="hljs-string">&quot;tag&quot;</span>,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>여기서 <code translate="no">metadata[tag]</code> 는 Milvus 하위 필드 경로이며, <code translate="no">external_field=&quot;tag&quot;</code> 는 이를 <code translate="no">metadata</code> StructArray 필드가 매핑하는 소스 열 아래의 자식 열 <code translate="no">tag</code> 에 매핑합니다. 부모 필드가 <code translate="no">doc_meta</code> 와 같이 이름이 변경된 소스 열에 매핑된 경우, 매핑은 <code translate="no">doc_meta[tag]</code> 로 해결되며, 소스에서는 <code translate="no">doc_meta</code> 아래에 <code translate="no">tag</code> 를 제공해야 합니다. 성공적인 새로고침이 수행되어 새로운 매핑이 게시되기 전까지는, <code translate="no">metadata[tag]</code> 를 참조하는 쿼리 및 검색이 실패하며, 외부 컬렉션을 새로고침하고 다시 로드하라는 오류 메시지가 표시됩니다. 반면, <code translate="no">metadata</code> 의 기존 하위 필드는 계속 작동합니다.</p>
<p>다음과 같이 새 하위 필드를 쿼리 가능하게 설정하십시오:</p>
<ol>
<li>위에서 설명한 대로 외부 컬렉션을 새로 고침하십시오. 새 리비전을 게시하기 전에, 새로 고침 프로세스는 모든 소스 파일을 StructArray 스키마에 대해 유효성 검사합니다. 소스 파일에 자식 열이 포함되어 있지 않거나, 데이터 유형이 선언된 하위 필드와 호환되지 않는 경우, 새로 고침 작업이 실패하고 그 사유가 보고되며 이전 리비전은 활성 상태로 유지됩니다. 즉, 기존 하위 필드는 계속 작동하며, 소스 데이터를 수정하고 다시 새로 고침할 수 있습니다. 유지된 세그먼트의 소스 파일에 이미 자식 열이 포함되어 있는 경우, 새로 고침 작업은 해당 세그먼트의 필드 바인딩만 업데이트합니다.</li>
<li>위에서 설명한 대로 컬렉션이 로드된 경우, 업데이트된 리비전이 표시되도록 컬렉션을 해제하고 다시 로드하십시오.</li>
</ol>
<div class="alert note">
<p><code translate="no">ArrayOfVector</code> 하위 필드와 같은 벡터 하위 필드에 대해 벡터 검색을 실행할 계획이라면, 새로 고침이 성공한 후 컬렉션을 다시 로드하기 전에 해당 필드에 대한 인덱스를 생성하십시오.</p>
</div>
<p><code translate="no">parquet</code>, <code translate="no">lance-table</code>, <code translate="no">vortex</code> 및 <code translate="no">iceberg-table</code> 외부 컬렉션의 경우, 전체 StructArray 필드를 추가하는 기능은 여전히 지원되지 않습니다. 컬렉션을 생성할 때 컬렉션 스키마에서 StructArray 필드를 정의하십시오. 자세한 내용은 <a href="/docs/ko/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">외부 컬렉션에서 StructArray 필드 사용을</a> 참조하십시오.</p>
