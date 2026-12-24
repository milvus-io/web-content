---
id: structarray-limits.md
title: StructArray の制限事項
summary: >-
  StructArray のサポート範囲には、スキーマ定義、挿入ペイロード、インデックス作成、検索モード、および StructArray
  独自のフィルターが含まれます。本番環境で StructArray の動作を利用する前に、このページを制限事項のリファレンスとしてご活用ください。
---
<h1 id="StructArray-Limits" class="common-anchor-header">StructArray の制限事項<button data-href="#StructArray-Limits" class="anchor-icon" translate="no">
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
    </button></h1><p>StructArray のサポート範囲は、スキーマ定義、ペイロードの挿入、インデックス作成、検索モード、および StructArray 固有のフィルターに及びます。本番環境で StructArray の動作に依存する前に、このページを制限事項のリファレンスとしてご利用ください。</p>
<p>StructArray の制限のほとんどは、StructArray スキーマモデル、ベクトルサブフィールドに選択した検索モード、およびコレクションが実行されている Milvus のバージョンのいずれかから生じます。</p>
<h2 id="Limits-at-a-glance" class="common-anchor-header">制限事項の概要<button data-href="#Limits-at-a-glance" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArray の主な制限は以下の通りです：</p>
<table>
<thead>
<tr><th>領域</th><th>制限</th></tr>
</thead>
<tbody>
<tr><td>スキーマの形状</td><td>Structは、Arrayフィールドの要素型としてのみ使用できます。Structは、最上位のコレクションフィールドとしてはサポートされていません。</td></tr>
<tr><td>サブフィールドのスキーマ</td><td>同じ StructArray フィールド内のすべての Struct 要素は、1 つの事前定義された Struct スキーマを共有します。</td></tr>
<tr><td>ネストされたサブフィールド</td><td>Milvus 3.0.6 以降、Struct は 1 階層のネストを持つスカラー型の<code translate="no">ARRAY</code> サブフィールドを含むことができます。ネストされた<code translate="no">Struct</code> 、<code translate="no">ArrayOfStruct</code> 、および JSON サブフィールドは、どのバージョンでもサポートされていません。</td></tr>
<tr><td>容量</td><td><code translate="no">max_capacity</code> は必須であり、1つのエンティティがStructArrayフィールドに格納できるStruct要素の数を制限します。</td></tr>
<tr><td>サブフィールドの変更</td><td>Milvus 3.0.6 以降では、既存の StructArray フィールドに要素が null 許容のサブフィールドを追加したり、サブフィールドを削除したりできるようになりました。それ以前のバージョンでは、StructArray フィールド全体を削除して再追加する必要があります。</td></tr>
<tr><td>サブフィールドのパス</td><td>インデックス、検索対象、出力フィールド、およびフィルターには、<code translate="no">chunks[emb]</code> のような<code translate="no">structArray[subfield]</code> 形式のパスを使用してください。<code translate="no">chunks.emb</code> は使用しないでください。</td></tr>
<tr><td>シェイプの挿入</td><td>StructArrayフィールドをオブジェクトの配列として挿入します。insertペイロード内ではパス構文を使用しないでください。</td></tr>
<tr><td>ベクトルインデックス</td><td>ベクトルフィールドまたはベクトルサブフィールドは、1つのインデックスのみを受け付けます。EmbeddingList検索と要素レベルの検索には、別々のベクトルサブフィールドを使用してください。</td></tr>
<tr><td>関数</td><td>StructArrayフィールド内のフィールドまたはサブフィールドでは、フィールド関数はサポートされていません。</td></tr>
<tr><td>Null 許容フィールド</td><td>Null可能なStructArrayフィールドはバージョン制限があります。行レベルのNullはStructArrayフィールド全体に適用されます。Milvus 3.0.6以降では、サブフィールドにおいて個々のStruct要素内でNull値を許可できるようになりました：スカラーまたはベクトルサブフィールドでは<code translate="no">nullable=True</code> 、配列サブフィールドでは<code translate="no">element_nullable=True</code> 。Struct要素自体はNullにはできません。</td></tr>
<tr><td>動的なフィールドの追加</td><td>既存のコレクションに StructArray フィールドを追加するには、バージョン制限があり、追加するフィールドが null 許容である必要があります。</td></tr>
</tbody>
</table>
<h2 id="Schema-limits" class="common-anchor-header">スキーマの制限<button data-href="#Schema-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArray スキーマには、以下の制限があります：</p>
<table>
<thead>
<tr><th>制限</th><th>詳細</th></tr>
</thead>
<tbody>
<tr><td>Structはトップレベルのフィールド型にはできません。</td><td>StructArrayフィールドを、`<code translate="no">datatype=DataType.ARRAY</code> `として、`<code translate="no">element_type=DataType.STRUCT</code> `および`<code translate="no">struct_schema</code>`を指定して作成します。</td></tr>
<tr><td>すべての要素は 1 つのスキーマを共有します。</td><td>StructArray フィールド内のすべての Struct 要素は、同じサブフィールドリストおよびサブフィールドのデータ型に従います。</td></tr>
<tr><td><code translate="no">max_capacity</code> は必須です。</td><td>1 つのエンティティに含まれる Struct 要素の数は、StructArray フィールドに設定された<code translate="no">max_capacity</code> を超えてはなりません。</td></tr>
<tr><td>スカラーの<code translate="no">ARRAY</code> サブフィールドには、サブフィールドごとの<code translate="no">max_capacity</code> があります。</td><td>スカラーの<code translate="no">ARRAY</code> サブフィールドは、その内部配列に対して<code translate="no">max_capacity</code> を宣言しており、Milvusは、内部配列がそのサブフィールドの宣言された容量を超えるStruct要素を拒否します。サブフィールド間で値が一致している必要はありません。値は0より大きく、<code translate="no">proxy.maxArrayCapacity</code> （デフォルトは4096）を超えてはなりません。</td></tr>
<tr><td>Milvus 3.0.6 以降では、サブフィールドの変更が可能です。</td><td>要素がnull可能なサブフィールドを追加するか、<code translate="no">chunks[lang]</code> のようなパスでサブフィールドを削除します。StructArrayフィールドの最後のサブフィールド、コレクションの最後のベクトルフィールド、または関数（Function）で使用されているサブフィールドは削除できません。以前のバージョンでは、StructArrayフィールドを削除し、更新されたスキーマで再度追加してください。</td></tr>
<tr><td>ネストされた Struct はサポートされていません。</td><td>Structには、ネストされた<code translate="no">Struct</code> 、<code translate="no">ArrayOfStruct</code> 、またはJSONサブフィールドを含めることはできません。Milvus 3.0.6以降、Structには1階層のネストを持つスカラー型の<code translate="no">ARRAY</code> サブフィールドを含めることができます。<code translate="no">ARRAY</code> サブフィールドはベクトルを保持できません。</td></tr>
<tr><td>StructArray 内での関数の使用はサポートされていません。</td><td>StructArrayのフィールドやそのサブフィールドに対してフィールド関数を定義しないでください。</td></tr>
<tr><td>サブフィールドはパーティションキーにすることはできません。</td><td><code translate="no">is_partition_key=True</code> は StructArray のサブフィールドでは拒否されます。パーティションキーは最上位のフィールドにのみ設定してください。</td></tr>
<tr><td>StructArray フィールドでは、フィールドプロパティに制限があります。</td><td>Milvus 3.0.6 以降、StructArray フィールドまたはサブフィールドパスに対する `<code translate="no">alter_collection_field()</code> ` では、`<code translate="no">mmap.enabled</code>`、`<code translate="no">field.description</code>`、および `<code translate="no">warmup</code>` のみが受け入れられます。<code translate="no">max_capacity</code> や<code translate="no">max_length</code> などのその他のプロパティは拒否されます。</td></tr>
<tr><td><code translate="no">VARCHAR</code> サブフィールドでのテキスト分析には、Milvus 3.0.8 が必要です。</td><td>Milvus 3.0.8 以降では、<code translate="no">enable_analyzer=True</code> および<code translate="no">enable_match=True</code> が設定されたスカラー型の<code translate="no">VARCHAR</code> サブフィールドは、<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、および<code translate="no">TEXT_MATCH_FUZZY</code> をサポートしており、Milvus はテキストインデックスを自動的に構築します。Milvus 3.0.6 および 3.0.7 では、サブフィールドにこれらのフラグを設定すると拒否されます。 この拒否処理が行われる前のバージョンでサブフィールドに保存されたアナライザーフラグは、アップグレード後も無効なままとなります。</td></tr>
</tbody>
</table>
<p>スキーマ作成の例については、「<a href="/docs/ja/create-structarray-field.md">StructArrayフィールドの作成</a>」を参照してください。</p>
<h2 id="Supported-subfield-data-types" class="common-anchor-header">サポートされているサブフィールドのデータ型<button data-href="#Supported-subfield-data-types" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArray サブフィールドは、物理的な配列形式のストレージにマッピングされます。次の表に、サポートされている物理型とサポートされていない物理型を示します。</p>
<table>
<thead>
<tr><th>Struct サブフィールドの物理型</th><th>サポート</th><th>備考</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">Array&lt;Bool&gt;</code></td><td>サポート対象</td><td>サブフィールドを `<code translate="no">DataType.BOOL</code>` として定義します。</td></tr>
<tr><td><code translate="no">Array&lt;Int8/Int16/Int32/Int64&gt;</code></td><td>サポート対象</td><td>サブフィールドを<code translate="no">DataType.INT8</code> 、<code translate="no">DataType.INT16</code> 、<code translate="no">DataType.INT32</code> 、または<code translate="no">DataType.INT64</code> として定義します。</td></tr>
<tr><td><code translate="no">Array&lt;Float/Double&gt;</code></td><td>サポート対象</td><td>サブフィールドを<code translate="no">DataType.FLOAT</code> または<code translate="no">DataType.DOUBLE</code> として定義します。</td></tr>
<tr><td><code translate="no">Array&lt;VarChar&gt;</code></td><td>サポート対象サブフィールドを xml-ph-0000@deepl.internal または xml-ph-0001@deepl.internal として定義します。</td><td>サブフィールドを<code translate="no">DataType.VARCHAR</code> として定義し、<code translate="no">max_length</code> を設定します。Milvus 3.0.8 以降では、<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、および<code translate="no">TEXT_MATCH_FUZZY</code> をサポートするために、オプションで<code translate="no">enable_analyzer=True</code> および<code translate="no">enable_match=True</code> を設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;FloatVector&gt;</code></td><td>サポート対象</td><td>サブフィールドを<code translate="no">DataType.FLOAT_VECTOR</code> として定義し、<code translate="no">dim</code> を設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;Float16Vector&gt;</code></td><td>サポート対象サブフィールドを xml-ph-0000@deepl.internal として定義し、xml-ph-0001@deepl.internal を設定します。</td><td>サブフィールドを<code translate="no">DataType.FLOAT16_VECTOR</code> として定義し、<code translate="no">dim</code> を設定します。サポート対象サブフィールドを として定義し、 を設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;BFloat16Vector&gt;</code></td><td>サポート対象</td><td>サブフィールドを「<code translate="no">DataType.BFLOAT16_VECTOR</code> 」として定義し、「<code translate="no">dim</code> 」に設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;Int8Vector&gt;</code></td><td>サポート対象</td><td>サブフィールドを「<code translate="no">DataType.INT8_VECTOR</code> 」として定義し、「<code translate="no">dim</code> 」に設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;BinaryVector&gt;</code></td><td>サポートされています</td><td>サブフィールドを「<code translate="no">DataType.BINARY_VECTOR</code> 」として定義し、「<code translate="no">dim</code> 」に設定します。</td></tr>
<tr><td><code translate="no">ArrayOfVector&lt;SparseFloatVector&gt;</code></td><td>サポートされていません</td><td>StructArray フィールドでは、スパースベクトルサブフィールドはサポートされていません。</td></tr>
<tr><td><code translate="no">Array&lt;String&gt;</code></td><td>サポートされていません</td><td>`<code translate="no">VARCHAR</code>` を使用し、`<code translate="no">String</code>` は使用しないでください。</td></tr>
<tr><td><code translate="no">Array&lt;JSON&gt;</code></td><td>サポートされていません</td><td>StructArray フィールドでは、JSON サブフィールドはサポートされていません。</td></tr>
<tr><td><code translate="no">Array&lt;Geometry&gt;</code></td><td>サポートされていません</td><td>StructArray フィールドでは、Geometry サブフィールドおよび GIS 関数はサポートされていません。</td></tr>
<tr><td><code translate="no">Array&lt;Text&gt;</code></td><td>サポートされていません</td><td>StructArray フィールドでは、Text サブフィールドはサポートされていません。</td></tr>
<tr><td><code translate="no">Array&lt;Timestamptz&gt;</code></td><td>サポートされていません</td><td>StructArray フィールドでは、Timestamptz サブフィールドおよび時刻指定式はサポートされていません。</td></tr>
<tr><td><code translate="no">Array&lt;Array&gt;</code></td><td>Milvus 3.0.6 以降でサポートされています</td><td>サブフィールドを、スカラーの `<code translate="no">element_type</code> ` と内部配列用の `<code translate="no">max_capacity</code> ` を持つ `<code translate="no">DataType.ARRAY</code> ` として定義します。これにより、各 Struct 要素が 1 つの内部配列を保持するようになります。サブフィールドの `<code translate="no">nullable=True</code> ` を設定して内部配列の null 値を許可し、`<code translate="no">element_nullable=True</code> ` を設定して内部の null 値を許可します。</td></tr>
<tr><td><code translate="no">Array</code> <code translate="no">Array</code> 、 、 、ベクトル、 、または<code translate="no">Array</code> <code translate="no">Array</code> <code translate="no">Struct</code> <code translate="no">ArrayOfStruct</code></td><td>サポートされていません</td><td>構造体内の配列のネストは 1 レベルに制限されており、内部の配列はベクトルを保持できず、ネストされた構造体や構造体の配列のサブフィールドはサポートされていません。</td></tr>
</tbody>
</table>
<h2 id="Nullable-and-dynamic-schema-limits" class="common-anchor-header">Null 許容および動的スキーマの制限<button data-href="#Nullable-and-dynamic-schema-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>以下の表は、以下の利用可能性に関する記述に従い、Nullable StructArray の動作および動的な StructArray フィールドの追加について説明しています：</p>
<table>
<thead>
<tr><th>機能</th><th>制限</th></tr>
</thead>
<tbody>
<tr><td>Null可能なStructArrayフィールド</td><td>以下の可用性に関する注意事項に従い、StructArrayの親に対して<code translate="no">nullable=True</code> を設定してください。Structのサブフィールドを個別にNULL許容として設定しないでください。</td></tr>
<tr><td>Python における NULL 値</td><td>PythonでStructArrayのNULL値を挿入するには、<code translate="no">None</code> を使用してください。<code translate="no">Null</code> や<code translate="no">null</code> は使用しないでください。</td></tr>
<tr><td>NULLの適用範囲</td><td>NULLはStructArrayフィールド全体に適用されます。たとえば、<code translate="no">chunks=None</code> は、<code translate="no">chunks</code> がNULL可能である場合にのみ有効です。</td></tr>
<tr><td>部分的にNullなStructArrayの値</td><td>StructArrayフィールドに有効な配列値が含まれている場合、同じ値内でNULLのサブフィールド配列と有効なサブフィールド配列を混在させてはなりません。</td></tr>
<tr><td>要素レベルのNULL</td><td>Milvus 3.0.6以降でサポートされています。スカラー、ベクトル、または<code translate="no">ARRAY</code> のサブフィールドでは、個々のStruct要素でNULL値を許可できます。スカラーまたはベクトルのサブフィールドでは<code translate="no">nullable=True</code> 、<code translate="no">ARRAY</code> のサブフィールドでは<code translate="no">element_nullable=True</code> を指定します。行レベルの<code translate="no">nullable</code> 設定は引き続きStructArrayの親から継承されます。サブフィールドで<code translate="no">nullable=True</code> を設定しても、行レベルのNULLではなく、要素レベルのNULLが有効になります。</td></tr>
<tr><td>Struct要素のnull</td><td><code translate="no">[null, {...}]</code> のように、Struct要素自体はnullにすることはできません。代わりに、その要素のサブフィールドの値をnullに設定してください。</td></tr>
<tr><td>省略されたサブフィールド</td><td>Milvus 3.0.6 以降では、Struct 要素から要素単位で null 許容のサブフィールドを省略することができ、Milvus はそのサブフィールドに対して null を格納します。要素単位で null 許容ではないサブフィールドは、すべての Struct 要素に存在する必要があります。以前のバージョンでは、すべての Struct 要素がすべてのサブフィールドを指定する必要がありました。</td></tr>
<tr><td>StructArrayフィールドの動的追加</td><td>以下の利用条件に従います。</td></tr>
<tr><td>動的追加におけるNull可能要件</td><td>既存のコレクションに追加される StructArray フィールドは、既存のエンティティには新しいフィールドの値がないため、Nullable でなければなりません。</td></tr>
<tr><td>動的追加後の既存のエンティティ</td><td>既存のエンティティは、追加されたStructArrayフィールドに対して<code translate="no">null</code> を返します。</td></tr>
<tr><td>動的追加のサブフィールド</td><td>Milvus 3.0.6以降でサポートされています。追加されるサブフィールドは<code translate="no">nullable=True</code> として作成する必要があります。また、追加される<code translate="no">ARRAY</code> サブフィールドは、内部配列内のnull値に対して<code translate="no">element_nullable=True</code> を返します。既存のエンティティは、各Struct要素内の新しいサブフィールドに対してnullを返し、StructArrayフィールドがnullであるエンティティはnullのままとなります。</td></tr>
</tbody>
</table>
<p>Milvus 3.0.0 以降のリリースでは、スタンドアロンおよび分散デプロイメントの両方で、Null 許容の StructArray フィールド、Null 許容のベクトル配列、および動的な StructArray フィールドの追加がサポートされています。以前のバージョンの Milvus では、これらの機能はサポートされていません。</p>
<p>Milvus 3.0.6 以降のリリースでは、さらに要素レベルの null 値、スカラー型の `<code translate="no">ARRAY</code> ` サブフィールド、および既存の `StructArray` フィールドのサブフィールドの追加や削除がサポートされています。これらの機能を利用するには、Storage V2 が必要です。</p>
<p>Milvus 3.0.7 以降、外部コレクションで StructArray フィールドがサポートされるようになりました。各 StructArray フィールドは、<code translate="no">external_field</code> を通じて Struct または Struct のリストであるソース列にマッピングされます。外部コレクション内では、要素が null 許容であるサブフィールドやスカラーの<code translate="no">ARRAY</code> サブフィールドが Struct サブフィールドとしてサポートされていますが、トップレベルフィールドとしては依然としてサポートされていません。 詳細については、「<a href="/docs/ja/create-structarray-field.md#Use-a-StructArray-field-in-an-external-collection--Milvus-307">外部コレクションでの StructArray フィールドの使用</a>」を参照してください。</p>
<p>Zilliz Cloud では、これらの機能は Milvus 3.0.0 以降を実行しているオンデマンド・クラスターで利用可能です。サービング・クラスターではサポートされていません。</p>
<p>Null 許容の StructArray フィールドを使用した挿入の例については、「<a href="/docs/ja/insert-data-into-structarray-fields.md">StructArray フィールドへのデータの挿入</a>」を参照してください。</p>
<h2 id="Insert-limits" class="common-anchor-header">挿入の制限<button data-href="#Insert-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArray の挿入ペイロードには、以下の制限があります。</p>
<table>
<thead>
<tr><th>制限</th><th>詳細</th></tr>
</thead>
<tbody>
<tr><td>ペイロードの形状</td><td>StructArrayフィールドは、<code translate="no">chunks: [{&quot;text&quot;: &quot;...&quot;, &quot;emb&quot;: [...]}]</code> のようなStructオブジェクトの配列として挿入してください。</td></tr>
<tr><td>サブフィールド名</td><td>各 Struct オブジェクト内では、<code translate="no">chunks[text]</code> のようなパスではなく、<code translate="no">text</code> や<code translate="no">emb</code> のようなサブフィールド名を使用してください。</td></tr>
<tr><td>スキーマとの整合性</td><td>各 Struct 要素は、Struct スキーマと一致している必要があります。Milvus 3.0.6 以降、Struct 要素内の要素（null 許容）サブフィールドは、省略するか、<code translate="no">null</code> に設定することができます。</td></tr>
<tr><td>容量</td><td>1つのエンティティに含まれるStruct要素の数は、<code translate="no">max_capacity</code> を超えてはなりません。</td></tr>
<tr><td>ベクトルの次元</td><td>ベクトル値は、そのベクトルサブフィールドに対して設定された<code translate="no">dim</code> と一致している必要があります。</td></tr>
<tr><td>検索モードの重複</td><td>EmbeddingList 検索と要素レベルの検索の両方が必要な場合は、ベクトルを 2 つの別々のベクトルサブフィールドに書き込んでください。</td></tr>
</tbody>
</table>
<h2 id="Index-and-metric-limits" class="common-anchor-header">インデックスおよびメトリックの制限<button data-href="#Index-and-metric-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArrayのベクトルサブフィールドは、EmbeddingList検索または要素レベル検索のいずれかに対してインデックス付けできます。各ベクトルフィールドまたはベクトルサブフィールドは1つのインデックスのみを受け入れるため、同じベクトルサブフィールドで両方のメトリックファミリーを使用することはできません。検索モードでは、以下のメトリックファミリーが使用されます：</p>
<table>
<thead>
<tr><th>検索モード</th><th>メトリックファミリー</th><th>結果レベル</th></tr>
</thead>
<tbody>
<tr><td>EmbeddingList検索</td><td><code translate="no">MAX_SIM</code>、<code translate="no">MAX_SIM_COSINE</code> 、<code translate="no">MAX_SIM_IP</code> 、<code translate="no">MAX_SIM_L2</code> 、またはバイナリ<code translate="no">MAX_SIM_*</code> メトリック</td><td>エンティティレベルの結果。</td></tr>
<tr><td>要素レベルの検索</td><td><code translate="no">L2</code> 、<code translate="no">IP</code> 、<code translate="no">COSINE</code> 、<code translate="no">HAMMING</code> などの通常のベクトルメトリクス、または<code translate="no">JACCARD</code></td><td>一致した要素のオフセットを含めることができる要素レベルの結果。</td></tr>
</tbody>
</table>
<p>両方のモードが必要な場合は、別々のベクトルサブフィールドを使用してください。たとえば、EmbeddingList 検索には<code translate="no">chunks[emb_list_vector]</code> を、要素レベルの検索には<code translate="no">chunks[emb]</code> を使用します。</p>
<p>StructArray のベクトルサブフィールドは、コレクションレベルの制限<code translate="no">proxy.maxVectorFieldNum</code> （デフォルトは 10）に対するベクトルフィールドとしてカウントされます。ベクトルサブフィールドがコレクション内の唯一のベクトルフィールドである StructArray フィールドは有効であり、そのようなフィールドを削除するとコレクションにベクトルフィールドがなくなる場合は、削除は拒否されます。 ベクトルフィールドおよびベクトルサブフィールドの総数は、ターゲットバージョンおよびサービスティアの制限範囲内に収めてください。</p>
<p>StructArray フィールドは、コレクションレベルのフィールド制限<code translate="no">proxy.maxFieldNum</code> （デフォルトは 256）にもカウントされます。各 StructArray フィールドは、1 にそのサブフィールドの数を加えた数としてカウントされます。動的フィールド (<code translate="no">$meta</code>) はカウントされません。この制限は、既存のコレクションにフィールドを追加する場合にも適用されます。</p>
<p>Milvus 3.0.6 以降、要素が null 許容のベクトルサブフィールドでは、通常のベクトルメトリックによる要素レベルの検索のみがサポートされます。<code translate="no">MAX_SIM*</code> メトリック、EmbeddingList インデックス、および EmbeddingList 検索は、要素が null 許容のベクトルサブフィールドでは拒否され、<code translate="no">AUTOINDEX</code> はそれらに対して<code translate="no">MAX_SIM*</code> メトリックを選択しません。 Nullベクトルは検索の対象外となります。スカラーインデックスは、要素がNull可能であるサブフィールドや、スカラーの<code translate="no">ARRAY</code> サブフィールドではサポートされていません。</p>
<p>サポートされているインデックス型およびメトリック型の組み合わせについては、「<a href="/docs/ja/index-structarray-fields.md">StructArray フィールドのインデックス</a>」を参照してください。</p>
<h2 id="Search-limits" class="common-anchor-header">検索の制限<button data-href="#Search-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArray の検索動作には、以下の制限があります。</p>
<table>
<thead>
<tr><th>検索の動作</th><th>サポートと制限</th></tr>
</thead>
<tbody>
<tr><td>基本的な EmbeddingList 検索</td><td><code translate="no">MAX_SIM*</code> メトリクスでインデックス付けされたStructArrayベクトルサブフィールドでサポートされています。エンティティレベルの結果を返します。</td></tr>
<tr><td>基本的な要素レベルの検索</td><td>通常のベクトルメトリクスでインデックス付けされたStructArrayベクトルサブフィールドでサポートされています。一致した要素のオフセットを返すことができます。</td></tr>
<tr><td>範囲検索</td><td>検索モードおよびターゲットバージョンのインデックス／メトリックのサポート状況に応じて利用可能です。要素レベルのStructArrayリクエストにおけるハイブリッド検索範囲の挙動については、ターゲットバージョンを確認してください。</td></tr>
<tr><td>グループ化検索</td><td>要素レベルのグループ化検索では、オフセットを返すことができます。要素レベルの StructArray リクエストにおけるハイブリッド検索のグループ化動作は、バージョンに依存します。</td></tr>
<tr><td>ハイブリッド検索</td><td>ハイブリッド検索リクエストには、対象バージョンがその検索の組み合わせをサポートしている場合にのみ、StructArray ベクトルサブフィールドのリクエストを含めることができます。各リクエストは、引き続きインデックス化されたベクトルサブフィールドのメトリックファミリーに従います。</td></tr>
<tr><td>オフセット出力</td><td>オフセットは、要素レベルの検索結果で利用可能です。EmbeddingList検索はエンティティレベルの結果を返し、主要な結果単位として要素オフセットを使用しません。</td></tr>
</tbody>
</table>
<h2 id="Filter-and-operator-limits" class="common-anchor-header">フィルタおよび演算子の制限<button data-href="#Filter-and-operator-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>StructArrayのスカラーフィルタリングは、<code translate="no">element_filter</code> や<code translate="no">MATCH_*</code> ファミリーなどのStructArray演算子によって処理されます。詳細な述語サポートマトリックスについては、「<a href="/docs/ja/struct-array-operators.md">StructArray演算子</a>」を参照してください。</p>
<p>大まかに言えば：</p>
<ul>
<li><p><code translate="no">$[subfield]</code> は、StructArray演算子の内部でのみ使用してください。</p></li>
<li><p>行レベルのフィルタ式では、StructArrayパスを直接参照することも可能です。具体的には、1つの要素の位置に対しては<code translate="no">chunks[0][section]</code> 、要素数に対しては<code translate="no">array_length(chunks)</code> 、要素間のサブフィールド値に対しては<code translate="no">array_contains(chunks[section], ...)</code> 、NULL許容のStructArrayフィールドに対しては<code translate="no">chunks is null</code> を使用します。</p></li>
<li><p>スカラー述語にはスカラーサブフィールドを使用してください。</p></li>
<li><p>ベクトルサブフィールドを<code translate="no">$[...]</code> のスカラー述語の入力として使用しないでください。</p></li>
</ul>
<ul>
<li>StructArray の要素レベルの述語では、JSON パス構文、JSON 関数、Geometry / GIS 関数、および Timestamptz 式はサポートされていません。Milvus 3.0.6 以降では、スカラー<code translate="no">ARRAY</code> サブフィールドに対して、<code translate="no">$[subfield]</code> 上で<code translate="no">array_contains</code> 、<code translate="no">array_contains_any</code> 、<code translate="no">array_contains_all</code> 、および<code translate="no">array_length</code> がサポートされ、すべてのサブフィールド型に対して<code translate="no">$[subfield] is null</code> /<code translate="no">is not null</code> がサポートされています。</li>
</ul>
<ul>
<li><code translate="no">VARCHAR</code> Milvus 3.0.8 以降では、スカラー型の<code translate="no">enable_match=True</code> サブフィールドに対して、<code translate="no">enable_analyzer=True</code> および<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、<code translate="no">TEXT_MATCH_FUZZY</code> がサポートされています。これらはネストされた配列サブフィールドではサポートされておらず、StructArray のテキスト一致サポートが導入される以前のバージョンで<code translate="no">VARCHAR</code> サブフィールドに保存されたアナライザフラグは、アップグレード後も無効なままとなります。 構文および要素ごとのマッチングのセマンティクスについては、「<a href="/docs/ja/struct-array-operators.md#Text-matching-on-VARCHAR-subfields--Milvus-308">VARCHAR サブフィールドでのテキストマッチング</a>」を参照してください。</li>
</ul>
<ul>
<li>Milvus 3.0.6 以降、Struct 要素のサブフィールド値が null の場合、その要素の述語は false ではなく unknown となります。<code translate="no">element_filter</code> は述語が true の要素のみを保持し、<code translate="no">MATCH_*</code> は unknown の要素をヒット外としてカウントします。詳細については、<a href="/docs/ja/struct-array-operators.md">「StructArray 演算子」を</a>参照してください。</li>
</ul>
<ul>
<li>単純なブール式ではなく、<code translate="no">$[has_code] == true</code> のような明示的なブール比較を使用することを推奨します。</li>
</ul>
<p><a id="Import-limits"></a></p>
<h2 id="Import-and-storage-limits" class="common-anchor-header">インポートおよび格納の制限<button data-href="#Import-and-storage-limits" class="anchor-icon" translate="no">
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
    </button></h2><table>
<thead>
<tr><th>制限</th><th>詳細</th></tr>
</thead>
<tbody>
<tr><td>ソースファイル形式</td><td>JSON、JSONL、CSV、および Parquet ファイルは、StructArray フィールドを含めることができます。NumPy ファイルは、トップレベルフィールドごとに 1 つのファイルとなり、StructArray データを提供することはできません。StructArray フィールドを含むコレクションには、JSON、CSV、または Parquet ファイルを使用してください。ファイルの形状については、「<a href="/docs/ja/prepare-source-data.md#StructArray-fields-in-source-files">ソースデータの準備</a>」を参照してください。</td></tr>
<tr><td>保存形式</td><td><code translate="no">ARRAY</code> 要素がNULLになり得るサブフィールドおよびスカラーの<code translate="no">ARRAY</code> サブフィールドには、Storage V2が必要です。これらのサブフィールドを使用するコレクションでは、Storage V1にアクセスできません。コレクションの作成やデータの挿入は成功したように見える場合がありますが、データのフラッシュ時に失敗し、これはサポートされていない状態となります。<code translate="no">common.storage.enableGrowingSourceFlush</code> が<code translate="no">true</code> に設定されたStorage V3では、要素がnull許容のサブフィールドまたはスカラーの サブフィールドを使用するリクエストは拒否されます。</td></tr>
<tr><td>外部コレクション</td><td>Milvus 3.0.7 以降、外部コレクションでは、<code translate="no">external_field</code> を通じてソース列にマッピングされた StructArray フィールドがサポートされています。要素が null 許容のサブフィールドおよびスカラー<code translate="no">ARRAY</code> サブフィールドは、外部コレクション内の Struct サブフィールドとしてはサポートされていますが、外部コレクションのトップレベルフィールドとしては依然としてサポートされていません。</td></tr>
<tr><td>バックアップの復元</td><td>Milvus 3.0.8 以降、バックアップからの復元では、要素が null 許容のサブフィールド、スカラー型の<code translate="no">ARRAY</code> サブフィールド、および追加または削除されたサブフィールドを持つコレクションが受け入れられます。復元先は、物理フィールド ID および型においてソースと一致している必要があり、欠落している要素が null 許容の列は null で埋められます。 復元処理では、バックアップデータと共に保存された削除レコードは再現されますが、バックアップデータファイルにまだマージされていなかった最新の削除は再現されないため、バックアップの直前に削除されたエンティティが、復元後に再び表示される可能性があります。</td></tr>
<tr><td>ダウングレード</td><td>要素がNULL許容のサブフィールドやスカラーの<code translate="no">ARRAY</code> サブフィールドを持つコレクションは、Milvus 3.0.6より前のリリースでは実行できません。古いリリースで書き込み先行ログを再生すると、パニックが発生します。Milvus 3.0.6以降に再アップグレードすることで、データは復旧します。</td></tr>
</tbody>
</table>
<p>復元を行う前に、ソースのフィールド ID を使用してターゲットコレクションを再作成してください。バックアップツールはコレクションの再作成時にこれらの ID を保持します。あるいは、同一の初期スキーマに対して、同じ一連のスキーマ変更を再適用してください。 サブフィールドが追加される前に書き込まれたセグメントは、欠落しているサブフィールドが要素としてNULL許容である場合、修復の必要はありません。インポート処理では、保存されている兄弟要素の要素数を基に、そのサブフィールドのNULL値を埋めます。NULL不可のサブフィールドのデータ、または必須のベクトル列が欠落しているセグメントは拒否されます。 ソースごとの詳細については、「<a href="/docs/ja/prepare-source-data.md#Backup-restore-sources">ソースデータの準備</a>」を参照してください。</p>
<h2 id="Related-pages" class="common-anchor-header">関連ページ<button data-href="#Related-pages" class="anchor-icon" translate="no">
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
    </button></h2><ol>
<li><p>StructArrayフィールドを作成するには、「<a href="/docs/ja/create-structarray-field.md">StructArrayフィールドの作成</a>」を参照してください。</p></li>
<li><p>データを挿入するには、「<a href="/docs/ja/insert-data-into-structarray-fields.md">StructArrayフィールドへのデータの挿入</a>」を参照してください。</p></li>
<li><p>ベクトルおよびスカラーインデックスを作成するには、「<a href="/docs/ja/index-structarray-fields.md">StructArray フィールドのインデックス付け</a>」を参照してください。</p></li>
<li><p>StructArray フィルターの構文を確認するには、「<a href="/docs/ja/struct-array-operators.md">StructArray 演算子</a>」を参照してください。</p></li>
</ol>
