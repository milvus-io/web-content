---
id: rerank-with-xgboost.md
title: Riorganizzazione dei risultati con XGBoostCompatible with Milvus 3.0.0+
summary: >-
  Registrare un modello UBJ XGBoost addestrato come risorsa file e utilizzarlo
  in una catena di funzioni per ricalcolare il ranking dei candidati di ricerca
  su QueryNode.
beta: Milvus 3.0.0+
---
<h1 id="Rerank-with-XGBoost" class="common-anchor-header">Riorganizzazione dei risultati con XGBoost<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Rerank-with-XGBoost" class="anchor-icon" translate="no">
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
    </button></h1><p>Le pipeline di raccomandazione e di "learning-to-rank" spesso selezionano i candidati in base alla somiglianza vettoriale e poi li valutano con un modello tabulare di albero decisionale potenziato dal gradiente (gradient-boosted) su caratteristiche aziendali scalari quali prezzo, percentuale di clic o popolarità. Con Function Chain, Milvus valuta il modello XGBoost addestrato direttamente all’interno di QueryNode durante la ricerca, evitando una nuova interrogazione esterna e il ciclo completo di riorganizzazione dei risultati.</p>
<p>Questa guida illustra come esportare un modello XGBoost in formato UBJ, registrarlo come <a href="/docs/it/manage-file-resources.md">risorsa file</a> e utilizzarlo per il riordino dei risultati di ricerca.</p>
<h2 id="Limits" class="common-anchor-header">Limiti<button data-href="#Limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Prima di implementare un modello XGBoost per il riclassificamento tramite Function Chain, verifica che il tuo modello e lo schema soddisfino i seguenti vincoli:</p>
<ul>
<li><strong>Formato del modello</strong>: solo Universal Binary JSON (<strong>UBJ</strong>, <code translate="no">.ubj</code>). I formati JSON e binari legacy di XGBoost non sono supportati.</li>
<li><strong>Booster e alberi</strong>: supporta esclusivamente <code translate="no">gbtree</code> con <code translate="no">num_parallel_tree=1</code> e divisioni numeriche delle caratteristiche. Le divisioni categoriali, <code translate="no">gblinear</code> e <code translate="no">dart</code> vengono rifiutate.</li>
<li><strong>Obiettivi supportati</strong>: supporta esclusivamente <code translate="no">reg:squarederror</code> e <code translate="no">binary:logistic</code>.</li>
<li><strong>Campi delle caratteristiche</strong>: solo campi scalari numerici posizionali (<code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code>, <code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code>). Il numero e l’ordine degli argomenti devono corrispondere al modello addestrato. Gli argomenti letterali non sono supportati. I valori delle caratteristiche <code translate="no">NULL</code> vengono valutati come mancanti (<code translate="no">NaN</code>) e seguono la direzione di divisione predefinita addestrata per ciascun nodo.</li>
<li><strong>Disponibilità dello stadio</strong>: <code translate="no">fn.xgboost(...)</code> viene eseguito su <code translate="no">L0_RERANK</code> (punteggio per segmento su QueryNode) e non è disponibile su <code translate="no">L2_RERANK</code> poiché Proxy non sincronizza le risorse dei file. Se non si ha familiarità con gli stadi L0, L1 e L2, consultare <a href="/docs/it/function-chain-overview.md">Panoramica sulla catena di funzioni</a>.</li>
</ul>
<h2 id="Prerequisites" class="common-anchor-header">Prerequisiti<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Preparare la seguente configurazione per l’esportazione e la registrazione del file del modello:</p>
<ul>
<li>Archiviazione oggetti remota configurata per <a href="/docs/it/manage-file-resources.md">le risorse file</a>, insieme al nome del bucket e al prefisso <code translate="no">rootPath</code> (ad esempio, <code translate="no">minio.bucketName</code> e <code translate="no">minio.rootPath</code>).</li>
<li>Pacchetti Python per l’addestramento di un modello UBJ di esempio, il caricamento su S3/MinIO e la chiamata all’SDK client:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus xgboost minio numpy
<button class="copy-code-btn"></button></code></pre>
<h2 id="Train-and-export-a-UBJ-model" class="common-anchor-header">Addestrare ed esportare un modello UBJ<button data-href="#Train-and-export-a-UBJ-model" class="anchor-icon" translate="no">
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
    </button></h2><p>Addestrare un piccolo modello XGBoost di <code translate="no">binary:logistic</code> su due caratteristiche numeriche (<code translate="no">price_score</code> e <code translate="no">popularity</code>) e salvarlo in formato <code translate="no">.ubj</code>. L’ordine delle caratteristiche utilizzato durante l’addestramento (<code translate="no">[price_score, popularity]</code>) definisce l’esatto ordine posizionale da passare a <code translate="no">fn.xgboost(...)</code> al momento della ricerca:</p>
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
<h2 id="Upload-and-register-the-model-as-a-file-resource" class="common-anchor-header">Caricare e registrare il modello come risorsa file<button data-href="#Upload-and-register-the-model-as-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Caricare <code translate="no">product_ranker.ubj</code> nel bucket dell’object store utilizzato da Milvus, quindi registrare la chiave dell’oggetto con <code translate="no">add_file_resource()</code>.</p>
<p>Sostituisci l’endpoint MinIO, le credenziali, il nome del bucket e il prefisso <code translate="no">remote_path</code> in modo che corrispondano alla configurazione dell’object storage della tua distribuzione. La chiave dell’oggetto deve essere una chiave completa che inizi con la sottodirectory <code translate="no">file_resource</code> del tuo <code translate="no">rootPath</code> configurato — per una distribuzione con <code translate="no">rootPath: file</code>, ciò significa <code translate="no">file/file_resource/...</code> — e il file del modello non deve superare il limite di registrazione di 64 MiB (<code translate="no">common.fileResource.maxFileSize</code>). Consultare <a href="/docs/it/manage-file-resources.md">Gestione delle risorse di file</a> per le regole complete relative al prefisso della chiave dell’oggetto:</p>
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
<p><code translate="no">add_file_resource()</code> verifica in modo sincrono che l’oggetto esista all’indirizzo <code translate="no">remote_path</code> nel bucket configurato. I QueryNodes caricano in modo differito il modello UBJ in una cache in memoria alla prima richiesta di ricerca che fa riferimento a <code translate="no">product_xgb_ranker</code>.</p>
<h2 id="Run-L0-reranking-with-fnxgboost" class="common-anchor-header">Eseguire il riclassificamento L0 con <code translate="no">fn.xgboost</code><button data-href="#Run-L0-reranking-with-fnxgboost" class="anchor-icon" translate="no">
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
    </button></h2><p>Si consideri un catalogo di quattro prodotti in cui il prodotto <code translate="no">1</code> (<code translate="no">Budget cable</code>) corrisponde esattamente al vettore di query <code translate="no">[1.0, 0.0]</code> ma presenta un punteggio di <code translate="no">price_score</code> (<code translate="no">0.15</code>) e un punteggio di <code translate="no">popularity</code> (<code translate="no">0.20</code>) bassi, mentre i prodotti <code translate="no">2</code> (<code translate="no">Flagship headphones</code>) e <code translate="no">4</code> (<code translate="no">Studio microphone</code>) hanno punteggi delle caratteristiche molto più elevati e il prodotto <code translate="no">3</code> (<code translate="no">Travel adapter</code>) si colloca a metà.</p>
<p>Creare la collezione, inserire i quattro prodotti e riclassificare i candidati selezionati all’indirizzo <code translate="no">L0_RERANK</code>:</p>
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
<p>Risultato atteso (corrispondente alle probabilità locali di <code translate="no">binary:logistic</code> ):</p>
<pre><code translate="no" class="language-plaintext">2 0.7982 Flagship headphones
4 0.7754 Studio microphone
3 0.4066 Travel adapter
1 0.1912 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>Il prodotto <code translate="no">1</code> scende dal primo posto (in base alla sola somiglianza vettoriale) al quarto, mentre i prodotti <code translate="no">2</code> e <code translate="no">4</code> salgono ai primi due posti in base alle probabilità previste da <code translate="no">binary:logistic</code>.</p>
<p>Poiché <code translate="no">xgb_chain</code> viene eseguito su <code translate="no">L0_RERANK</code>, Milvus ordina automaticamente i candidati di ciascun segmento in base alla probabilità <code translate="no">$score</code> prevista da XGBoost in ordine decrescente (utilizzando <code translate="no">$id</code> in ordine crescente come criterio di spareggio) prima della riduzione dei segmenti. Non è necessario aggiungere un operatore <code translate="no">sort</code> a L0.</p>
<div class="alert note">
<blockquote>
<p>È inoltre possibile passare <code translate="no">col(&quot;$score&quot;)</code> come una delle caratteristiche posizionali a <code translate="no">fn.xgboost(...)</code> se il modello è stato addestrato utilizzando il punteggio di similarità vettoriale come caratteristica di input. Mantenere l’esatta posizione della caratteristica utilizzata durante l’addestramento.</p>
</blockquote>
</div>
<h2 id="Choose-between-default-and-raw-output" class="common-anchor-header">Scegliere tra l’output di ` <code translate="no">default</code> ` e quello di ` <code translate="no">raw</code> `<button data-href="#Choose-between-default-and-raw-output" class="anchor-icon" translate="no">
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
    </button></h2><p>Impostare il parametro ` <code translate="no">output</code> ` a seconda che il punteggio a valle richieda probabilità trasformate o margini dell’albero grezzi:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code></th><th style="text-align:left"><code translate="no">binary:logistic</code></th><th style="text-align:left"><code translate="no">reg:squarederror</code></th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (impostazione predefinita)</td><td style="text-align:left">Applica la trasformazione sigmoide e restituisce una probabilità in <code translate="no">(0, 1)</code>.</td><td style="text-align:left">Restituisce la previsione di regressione grezza.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;raw&quot;</code></td><td style="text-align:left">Restituisce il margine log-odds grezzo prima della sigmoide.</td><td style="text-align:left">Restituisce la previsione di regressione grezza.</td></tr>
</tbody>
</table>
<p>Per esaminare i margini grezzi dell'albero anziché le probabilità sigmoidi, impostare <code translate="no">output=&quot;raw&quot;</code>:</p>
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
<p>Risultato atteso (margini log-odds grezzi prima della sigmoide):</p>
<pre><code translate="no" class="language-plaintext">2 1.3752 Flagship headphones
4 1.2390 Studio microphone
3 -0.3780 Travel adapter
1 -1.4422 Budget cable
<button class="copy-code-btn"></button></code></pre>
<p>L'ordine di classificazione rimane identico poiché la funzione sigmoide è monotona, mentre i punteggi restituiti riflettono i margini log-odds grezzi (positivi per i prodotti con ranking più alto, negativi per quelli con ranking più basso).</p>
<h2 id="Update-or-remove-a-model-resource" class="common-anchor-header">Aggiornamento o rimozione di una risorsa del modello<button data-href="#Update-or-remove-a-model-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Per implementare un modello UBJ rieducato senza riavviare i QueryNodes, caricare il nuovo oggetto <code translate="no">.ubj</code> su una nuova chiave oggetto e registrarlo con un nuovo nome <code translate="no">model_resource</code> (oppure rimuovere e aggiungere nuovamente il nome della risorsa). I QueryNodes eliminano automaticamente gli handle dei modelli obsoleti presenti nella cache quando le risorse dei file si sincronizzano.</p>
<p>Rimuovere una risorsa modello dopo che nessuna ricerca attiva la fa più riferimento:</p>
<pre><code translate="no" class="language-python">client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">Pulizia<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>Eliminare la raccolta di esempio e rimuovere la risorsa file di esempio al termine:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
client.remove_file_resource(name=resource_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">Prossimi passi<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Esaminare tutti i parametri <code translate="no">fn.xgboost</code> e le regole di fase nella <a href="/docs/it/function-chain-reference.md">Guida di riferimento alla catena di funzioni</a>.</li>
<li>Combina il punteggio L0 XGBoost con la fusione di primo livello in " <a href="/docs/it/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search with Function Chain</a>".</li>
<li>Gestire le risorse file remote tra le diverse distribuzioni in " <a href="/docs/it/manage-file-resources.md">Gestione delle risorse file</a>".</li>
</ul>
