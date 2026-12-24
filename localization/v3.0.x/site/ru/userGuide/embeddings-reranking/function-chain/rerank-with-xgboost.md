---
id: rerank-with-xgboost.md
title: Переранжирование с помощью XGBoostCompatible with Milvus 3.0.0+
summary: >-
  Зарегистрируйте обученную модель UBJ XGBoost в качестве файлового ресурса и
  используйте её в цепочке функций для переранжирования кандидатов поиска в
  QueryNode.
beta: Milvus 3.0.0+
---
<h1 id="Rerank-with-XGBoost" class="common-anchor-header">Переранжирование с помощью XGBoost<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Rerank-with-XGBoost" class="anchor-icon" translate="no">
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
    </button></h1><p>В конвейерах рекомендаций и обучения ранжированию кандидаты часто отбираются по сходству векторов, а затем оцениваются с помощью табличной модели дерева решений с градиентным усилением на основе скалярных бизнес-характеристик, таких как цена, коэффициент кликов или популярность. Благодаря Function Chain Milvus оценивает вашу обученную модель XGBoost непосредственно внутри QueryNode во время поиска, что позволяет избежать внешнего повторного запроса и цикла переранжирования.</p>
<p>В этом руководстве показано, как экспортировать модель XGBoost в формате UBJ, зарегистрировать её в качестве <a href="/docs/ru/manage-file-resources.md">файлового ресурса</a> и использовать для переранжирования кандидатов поиска.</p>
<h2 id="Limits" class="common-anchor-header">Ограничения<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Перед развертыванием модели XGBoost для переранжирования с помощью Function Chain убедитесь, что ваша модель и схема соответствуют следующим ограничениям:</p>
<ul>
<li><strong>Формат модели</strong>: только Universal Binary JSON (<strong>UBJ</strong>, <code translate="no">.ubj</code>). Форматы JSON и устаревшие двоичные форматы XGBoost не поддерживаются.</li>
<li><strong>Бустер и деревья</strong>: поддерживаются только <code translate="no">gbtree</code> с <code translate="no">num_parallel_tree=1</code> и разделением по числовым признакам. Категориальные разделения, <code translate="no">gblinear</code> и <code translate="no">dart</code> отклоняются.</li>
<li><strong>Поддерживаемые цели</strong>: поддерживаются только <code translate="no">reg:squarederror</code> и <code translate="no">binary:logistic</code>.</li>
<li><strong>Поля признаков</strong>: Только позиционные числовые скалярные поля (<code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code>, <code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code>). Количество и порядок аргументов должны соответствовать обученной модели. Литеральные аргументы не поддерживаются. Значения признаков <code translate="no">NULL</code> оцениваются как отсутствующие (<code translate="no">NaN</code>) и следуют обученному по умолчанию направлению разделения каждого узла.</li>
<li><strong>Доступность этапа</strong>: « <code translate="no">fn.xgboost(...)</code> » выполняется на <code translate="no">L0_RERANK</code> (оценка по сегментам на QueryNode) и недоступна на <code translate="no">L2_RERANK</code>, поскольку Proxy не синхронизирует файловые ресурсы. Если вы не знакомы с этапами L0, L1 и L2, см. <a href="/docs/ru/function-chain-overview.md">раздел «Обзор цепочки функций</a>».</li>
</ul>
<h2 id="Prerequisites" class="common-anchor-header">Необходимые условия<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Подготовьте следующую конфигурацию для экспорта и регистрации файла модели:</p>
<ul>
<li>Удаленное хранилище объектов, настроенное для работы с <a href="/docs/ru/manage-file-resources.md">файловыми ресурсами</a>, а также имя вашего бакета и префикс <code translate="no">rootPath</code> (например, <code translate="no">minio.bucketName</code> и <code translate="no">minio.rootPath</code>).</li>
<li>Пакеты Python для обучения примерной модели UBJ, загрузки её в S3/MinIO и вызова клиентского SDK:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus xgboost minio numpy
<button class="copy-code-btn"></button></code></pre>
<h2 id="Train-and-export-a-UBJ-model" class="common-anchor-header">Обучение и экспорт модели UBJ<button data-href="#Train-and-export-a-UBJ-model" class="anchor-icon" translate="no">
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
    </button></h2><p>Обучите небольшую модель XGBoost с префиксом <code translate="no">binary:logistic</code> на основе двух числовых признаков (<code translate="no">price_score</code> и <code translate="no">popularity</code>) и сохраните её в формате <code translate="no">.ubj</code>. Порядок признаков, использованный во время обучения (<code translate="no">[price_score, popularity]</code>), определяет точный позиционный порядок, который вы передаёте в <code translate="no">fn.xgboost(...)</code> во время поиска:</p>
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
<h2 id="Upload-and-register-the-model-as-a-file-resource" class="common-anchor-header">Загрузите и зарегистрируйте модель в качестве файлового ресурса<button data-href="#Upload-and-register-the-model-as-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Загрузите файл <code translate="no">product_ranker.ubj</code> в корзину хранилища объектов, используемую Milvus, а затем зарегистрируйте ключ объекта с помощью команды <code translate="no">add_file_resource()</code>.</p>
<p>Замените конечную точку MinIO, учетные данные, имя корзины и префикс <code translate="no">remote_path</code> в соответствии с конфигурацией объектного хранилища вашего развертывания. Ключ объекта должен быть полным ключом, начинающимся с подкаталога <code translate="no">file_resource</code> вашего настроенного <code translate="no">rootPath</code> — для развертывания с <code translate="no">rootPath: file</code> это означает <code translate="no">file/file_resource/...</code> — а размер файла модели не должен превышать ограничение на регистрацию в 64 MiB (<code translate="no">common.fileResource.maxFileSize</code>). См. раздел <a href="/docs/ru/manage-file-resources.md">«Управление файловыми ресурсами»</a> для ознакомления с полными правилами префиксов ключей объектов:</p>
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
<p><code translate="no">add_file_resource()</code> синхронно проверяет, существует ли объект по адресу <code translate="no">remote_path</code> в настроенном бакете. QueryNodes отлагательно загружает модель UBJ в кэш в памяти при первом поисковом запросе, в котором упоминается <code translate="no">product_xgb_ranker</code>.</p>
<h2 id="Run-L0-reranking-with-fnxgboost" class="common-anchor-header">Запустите переранжирование L0 с помощью <code translate="no">fn.xgboost</code><button data-href="#Run-L0-reranking-with-fnxgboost" class="anchor-icon" translate="no">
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
    </button></h2><p>Рассмотрим каталог из четырёх товаров, в котором товар <code translate="no">1</code> (<code translate="no">Budget cable</code>) точно соответствует вектору запроса <code translate="no">[1.0, 0.0]</code>, но имеет низкие оценки по признакам <code translate="no">price_score</code> (<code translate="no">0.15</code>) и <code translate="no">popularity</code> (<code translate="no">0.20</code>), тогда как товары <code translate="no">2</code> (<code translate="no">Flagship headphones</code>) и <code translate="no">4</code> (<code translate="no">Studio microphone</code>) имеют гораздо более высокие оценки по признакам, а товар <code translate="no">3</code> (<code translate="no">Travel adapter</code>) находится посередине.</p>
<p>Создайте коллекцию, добавьте четыре продукта и переранжируйте отобранные кандидаты по адресу <code translate="no">L0_RERANK</code>:</p>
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
<p>Ожидаемый результат (соответствующий локальным вероятностям <code translate="no">binary:logistic</code> ):</p>
<pre><code translate="no" class="language-plaintext">2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>Продукт <code translate="no">1</code> опускается с первого места (по чистому сходству векторов) на четвёртое, в то время как продукты <code translate="no">2</code> и <code translate="no">4</code> перемещаются на первые два места на основе их прогнозируемых вероятностей <code translate="no">binary:logistic</code>.</p>
<p>Поскольку <code translate="no">xgb_chain</code> работает на <code translate="no">L0_RERANK</code>, Milvus автоматически сортирует кандидаты каждого сегмента по прогнозируемым XGBoost значениям <code translate="no">$score</code> в порядке убывания (с использованием <code translate="no">$id</code> в порядке возрастания в качестве критерия при равенстве) перед сокращением сегментов. Не нужно добавлять оператор <code translate="no">sort</code> на уровне L0.</p>
<div class="alert note">
<blockquote>
<p>Вы также можете передать <code translate="no">col(&quot;$score&quot;)</code> в качестве одной из позиционных характеристик в <code translate="no">fn.xgboost(...)</code>, если ваша модель обучалась с использованием векторного показателя сходства в качестве входной характеристики. Сохраните точное положение характеристики, использовавшееся во время обучения.</p>
</blockquote>
</div>
<h2 id="Choose-between-default-and-raw-output" class="common-anchor-header">Выберите между выходом « <code translate="no">default</code> » и « <code translate="no">raw</code> »<button data-href="#Choose-between-default-and-raw-output" class="anchor-icon" translate="no">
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
    </button></h2><p>Установите параметр <code translate="no">output</code> в зависимости от того, ожидаются ли в последующих этапах оценки преобразованные вероятности или исходные маржи дерева:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code></th><th style="text-align:left"><code translate="no">binary:logistic</code></th><th style="text-align:left"><code translate="no">reg:squarederror</code></th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (по умолчанию)</td><td style="text-align:left">Применяет сигмоидное преобразование и возвращает вероятность в формате « <code translate="no">(0, 1)</code> ».</td><td style="text-align:left">Возвращает исходный прогноз регрессии.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;raw&quot;</code></td><td style="text-align:left">Возвращает исходную маржу логарифма отношения шансов до применения сигмоидного преобразования.</td><td style="text-align:left">Возвращает исходный прогноз регрессии.</td></tr>
</tbody>
</table>
<p>Чтобы проанализировать исходные маржи дерева вместо сигмоидных вероятностей, установите <code translate="no">output=&quot;raw&quot;</code>:</p>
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
<p>Ожидаемый результат (исходные маржи логарифма отношения шансов до применения сигмоидного преобразования):</p>
<pre><code translate="no" class="language-plaintext">2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>Порядок ранжирования остаётся неизменным, поскольку сигмоидная функция является монотонной, в то время как возвращаемые оценки отражают исходные маржи логарифма шансов (положительные для продуктов с более высоким рейтингом, отрицательные — для продуктов с более низким рейтингом).</p>
<h2 id="Update-or-remove-a-model-resource" class="common-anchor-header">Обновление или удаление ресурса модели<button data-href="#Update-or-remove-a-model-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Чтобы развернуть переобученную модель UBJ без перезапуска QueryNodes, загрузите новый объект ` <code translate="no">.ubj</code> ` под новым ключом объекта и зарегистрируйте его под новым именем ` <code translate="no">model_resource</code> ` (или удалите и снова добавьте имя ресурса). QueryNodes автоматически удаляет устаревшие кэшированные дескрипторы моделей при синхронизации файловых ресурсов.</p>
<p>Удалите ресурс модели после того, как на него не будет ссылок в активных запросах:</p>
<pre><code translate="no" class="language-python">client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">Очистка<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>По завершении удалите коллекцию примеров и удалите ресурс файла с примерами:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">Следующие шаги<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Ознакомьтесь со всеми параметрами <code translate="no">fn.xgboost</code> и правилами этапов в <a href="/docs/ru/function-chain-reference.md">справочнике по цепочке функций</a>.</li>
<li>Объедините оценку L0 XGBoost с слиянием верхнего уровня в разделе <a href="/docs/ru/rerank-hybrid-search-with-function-chain.md">«Переранжирование гибридного поиска с помощью цепочки функций</a>».</li>
<li>Управляйте удалёнными файловыми ресурсами во всех развёртываниях в разделе <a href="/docs/ru/manage-file-resources.md">«Управление файловыми ресурсами</a>».</li>
</ul>
