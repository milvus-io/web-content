---
id: faiss.md
title: FAISSCompatible with Milvus 3.0.0+
summary: >-
  Utilizzare il "pass-through" dell'indice FAISS per fornire le stringhe
  dell'indice FAISS e i parametri di ricerca specifici della factory in Milvus
  3.0.
beta: Milvus 3.0.0+
---
<h1 id="FAISS" class="common-anchor-header">FAISS<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#FAISS" class="anchor-icon" translate="no">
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
    </button></h1><p>Il tipo di indice " <code translate="no">FAISS</code> " è un'opzione di livello avanzato disponibile in Milvus 3.0.0 e versioni successive. Consente di specificare una <a href="https://github.com/facebookresearch/faiss/wiki/The-index-factory">stringa di creazione dell'indice Faiss</a> invece di selezionare un tipo di indice Milvus predefinito.</p>
<p>Utilizzare <code translate="no">FAISS</code> quando si dispone già di una ricetta Faiss collaudata e si necessita di un controllo diretto sulla sua composizione. Per le ricette comuni con un tipo di indice Milvus dedicato, è preferibile utilizzare il tipo dedicato poiché presenta un contratto di parametri stabile e documentato.</p>
<div class="alert note">
<p>Una stringa di factory accettata da Faiss a monte non è automaticamente supportata da Milvus. La compatibilità dipende dal tipo di campo vettoriale, dalla metrica, dalla dimensione, dai moduli Faiss compilati nell’immagine di Milvus e dal fatto che l’indice risultante supporti le operazioni richieste da Milvus.</p>
</div>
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
    </button></h2><ul>
<li><p><code translate="no">FAISS</code> supporta i campi <code translate="no">FLOAT_VECTOR</code> e <code translate="no">BINARY_VECTOR</code>. Non supporta i campi <code translate="no">FLOAT16_VECTOR</code>, <code translate="no">BFLOAT16_VECTOR</code>, <code translate="no">INT8_VECTOR</code> o <code translate="no">SPARSE_FLOAT_VECTOR</code>.</p></li>
<li><p>L'adattatore generico <code translate="no">FAISS</code> viene eseguito sulla CPU. Non si tratta di un tipo di indice Faiss per GPU.</p></li>
<li><p>Il parametro di compilazione <code translate="no">faiss_index_name</code> è obbligatorio. Milvus ne trasmette il valore a Faiss senza convertire la ricetta in un tipo di indice dedicato a Milvus.</p></li>
<li><p>I parametri di compilazione e di ricerca sono specifici per ogni factory. Un parametro supportato da una factory può essere rifiutato da un’altra.</p></li>
<li><p>Il filtraggio scalare richiede che l’indice Faiss sottostante supporti un selettore di ID. I test di Milvus 3.0.0 coprono la ricerca filtrata con le factory float <code translate="no">Flat</code>, <code translate="no">IVF64,Flat</code> e <code translate="no">HNSW16,Flat</code>. Non dare per scontato che ogni factory supporti i filtri o che gli indici binari <code translate="no">FAISS</code> supportino il filtraggio scalare.</p></li>
<li><p>Gli iteratori di ricerca non sono supportati.</p></li>
<li><p>L’adattatore non fornisce il recupero di vettori grezzi.</p></li>
<li><p>Il supporto della ricerca per intervallo dipende dalla factory. Float <code translate="no">Flat</code> è supportato nella versione attuale. Non utilizzare la ricerca per intervallo con indici binari <code translate="no">FAISS</code>.</p></li>
<li><p>Una factory può essere compilata con successo ma può comunque rifiutare alcune operazioni di ricerca di Milvus. Ad esempio, l'<code translate="no">PQ8x4</code> autonomo rifiuta il selettore utilizzato dalla ricerca con filtro scalare. Verificare separatamente l'utilizzo senza filtro.</p></li>
<li><p>In Milvus 3.0.0, verificare i punteggi di <code translate="no">COSINE</code> e le soglie di ricerca per intervallo dopo il ricaricamento di un indice. Knowhere v3.0.6 non ripristina lo stato di normalizzazione coseno dell’adattatore <code translate="no">FAISS</code> durante la deserializzazione.</p></li>
</ul>
<h2 id="How-it-works" class="common-anchor-header">Come funziona<button data-href="#How-it-works" class="anchor-icon" translate="no">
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
  
   <img translate="no" src="/docs/v3.0.x/assets/faiss-index-flow.png" alt="FAISS index passthrough workflow" class="doc-image" id="faiss-index-passthrough-workflow" /> 
   <span>Flusso di lavoro di passthrough dell’indice FAISS</span>
  
 </span></p>
<p>Per la creazione dell’indice, Milvus inoltra <code translate="no">faiss_index_name</code>, il tipo di campo vettoriale, la metrica e altri parametri di creazione all’adattatore Knowhere FAISS. L’adattatore chiama <code translate="no">faiss::index_factory()</code> per i campi <code translate="no">FLOAT_VECTOR</code> o <code translate="no">faiss::index_binary_factory()</code> per i campi <code translate="no">BINARY_VECTOR</code>. L’oggetto risultante è un indice Faiss nativo gestito attraverso il normale ciclo di vita degli indici di Milvus.</p>
<p>Per la ricerca, l’adattatore converte i parametri specifici della factory forniti nell’oggetto Faiss corrispondente <code translate="no">SearchParameters</code>. Per le factory float supportate, passa anche il bitset del filtro Milvus come selettore Faiss. Il supporto dei selettori è specifico per ogni factory e i test rilasciati non prevedono il filtraggio scalare per gli indici binari <code translate="no">FAISS</code>. Questo è il motivo per cui una ricetta può essere valida in Faiss autonomo ma rifiutare un’operazione richiesta dal percorso di ricerca di Milvus.</p>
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
    </button></h2><ul>
<li>Milvus 3.0.0 o versioni successive</li>
<li>PyMilvus 3.0.0 o versioni successive</li>
<li>Conoscenza della sintassi delle factory di indici Faiss e dei requisiti di addestramento della factory selezionata</li>
</ul>
<p>Per le istruzioni di installazione, consultare <a href="/docs/it/install-pymilvus.md">Installare PyMilvus</a>.</p>
<h2 id="Choose-a-factory-string" class="common-anchor-header">Scegliere una stringa di factory<button data-href="#Choose-a-factory-string" class="anchor-icon" translate="no">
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
    </button></h2><p>Una stringa di factory descrive un indice Faiss come una sequenza di componenti. Gli esempi seguenti sono stati testati con la versione Milvus 3.0.0. Questo elenco non è esaustivo.</p>
<table>
<thead>
<tr><th>Stringa della factory</th><th>Tipo di campo</th><th>Metriche verificate nei test di rilascio</th><th>Parametri di ricerca</th><th>Note</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">Flat</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code>, <code translate="no">IP</code>, <code translate="no">COSINE</code></td><td>Nessuno</td><td>Ricerca esatta.</td></tr>
<tr><td><code translate="no">IVF64,Flat</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code>, <code translate="no">IP</code>, <code translate="no">COSINE</code></td><td><code translate="no">nprobe</code></td><td>IVF con 64 liste invertite e vettori non compressi.</td></tr>
<tr><td><code translate="no">HNSW16,Flat</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code>, <code translate="no">IP</code>, <code translate="no">COSINE</code></td><td><code translate="no">efSearch</code></td><td>Grafo HNSW con memorizzazione vettoriale piatta.</td></tr>
<tr><td><code translate="no">OPQ16,IVF64,PQ16x4</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code></td><td>Specifico per Factory</td><td>Combina OPQ, IVF e PQ. Verifica le dimensioni dell’addestramento e il recall con i tuoi dati.</td></tr>
<tr><td><code translate="no">IVF64,PQ8x4,RFlat</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code></td><td><code translate="no">nprobe</code>, <code translate="no">k_factor</code></td><td>Utilizza un raffinatore piatto dopo il recupero dei candidati PQ.</td></tr>
<tr><td><code translate="no">PQ8x4</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code></td><td>Nessuno</td><td>Integra i test di rilascio. La ricerca con filtro scalare fallisce perché l’indice rifiuta il selettore; verificare separatamente l’utilizzo senza filtro.</td></tr>
<tr><td><code translate="no">BFlat</code></td><td><code translate="no">BINARY_VECTOR</code></td><td><code translate="no">HAMMING</code></td><td>Nessuno</td><td>Ricerca esatta per vettori binari.</td></tr>
<tr><td><code translate="no">SVSVamana64,LeanVec4x8</code></td><td><code translate="no">FLOAT_VECTOR</code></td><td><code translate="no">L2</code>, <code translate="no">IP</code>, <code translate="no">COSINE</code></td><td><code translate="no">search_window_size</code>, <code translate="no">search_buffer_capacity</code></td><td>Indice grafico SVS Vamana con compressione LeanVec. Richiede una build di Milvus con SVS abilitato e una CPU Intel per l'archiviazione LeanVec. Vedere <a href="/docs/it/../../integrations/search_with_svs_vamana.md">Ricerca con SVS Vamana e Milvus</a>.</td></tr>
</tbody>
</table>
<p>Le voci " <code translate="no">COSINE</code> " indicano la copertura dei test di verifica della build e della ricerca. Per Milvus 3.0.0, non garantiscono la correttezza del punteggio o della ricerca per intervallo dopo il ricaricamento dell'indice. Vedi <a href="#limits">Limiti</a>.</p>
<h2 id="Build-and-search-a-float-index" class="common-anchor-header">Creazione e ricerca di un indice float<button data-href="#Build-and-search-a-float-index" class="anchor-icon" translate="no">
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
    </button></h2><p>L’esempio seguente crea 3.000 vettori a 128 dimensioni. Ciò fornisce dati di addestramento sufficienti per la ricetta “ <code translate="no">IVF64,Flat</code> ” utilizzata nell’esempio. Espandi il blocco di configurazione ed eseguilo prima di creare e cercare nell’indice.</p>
<p><details></p>
<p><summary>Preparare la raccolta di vettori in formato float</summary></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> random

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
collection_name = <span class="hljs-string">&quot;faiss_float_example&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

rng = random.Random(<span class="hljs-number">42</span>)
vectors = [[rng.random() <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">128</span>)] <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">3000</span>)]

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;category&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">32</span>)
schema.add_field(<span class="hljs-string">&quot;vector&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">128</span>)

client.create_collection(collection_name=collection_name, schema=schema)

rows = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: i,
        <span class="hljs-string">&quot;category&quot;</span>: <span class="hljs-string">&quot;reference&quot;</span> <span class="hljs-keyword">if</span> i % <span class="hljs-number">2</span> == <span class="hljs-number">0</span> <span class="hljs-keyword">else</span> <span class="hljs-string">&quot;query&quot;</span>,
        <span class="hljs-string">&quot;vector&quot;</span>: vector,
    }
    <span class="hljs-keyword">for</span> i, vector <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(vectors)
]

client.insert(collection_name=collection_name, data=rows)
client.flush(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p></details></p>
<h3 id="Build-the-index" class="common-anchor-header">Creare l’indice<button data-href="#Build-the-index" class="anchor-icon" translate="no">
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
    </button></h3><p>Impostare ` <code translate="no">index_type</code> ` su ` <code translate="no">FAISS</code>` e utilizzare ` <code translate="no">faiss_index_name</code> ` per selezionare la ricetta nativa della factory Faiss.</p>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;vector&quot;</span>,
    index_name=<span class="hljs-string">&quot;faiss_ivf_flat&quot;</span>,
<span class="highlighted-comment-line">    index_type=<span class="hljs-string">&quot;FAISS&quot;</span>,</span>
<span class="highlighted-comment-line">    metric_type=<span class="hljs-string">&quot;L2&quot;</span>,</span>
<span class="highlighted-comment-line">    params={<span class="hljs-string">&quot;faiss_index_name&quot;</span>: <span class="hljs-string">&quot;IVF64,Flat&quot;</span>},</span>
)

client.create_index(collection_name=collection_name, index_params=index_params)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>La stringa di fabbrica <code translate="no">IVF64,Flat</code> crea un indice IVF con 64 liste invertite e memorizza i vettori non compressi in ciascuna lista.</p>
<h3 id="Search-the-index" class="common-anchor-header">Eseguire la ricerca nell’indice<button data-href="#Search-the-index" class="anchor-icon" translate="no">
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
    </button></h3><p>Impostare i parametri di ricerca specifici della factory all’interno di <code translate="no">search_params.params</code>. Per una factory IVF, <code translate="no">nprobe</code> controlla il numero di elenchi invertiti in cui Faiss effettua la ricerca.</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params = {</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;params&quot;</span>: {<span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>},</span>
<span class="highlighted-comment-line">}</span>

results = client.search(
    collection_name=collection_name,
    data=[vectors[<span class="hljs-number">0</span>]],
    anns_field=<span class="hljs-string">&quot;vector&quot;</span>,
    <span class="hljs-built_in">filter</span>=<span class="hljs-string">&#x27;category == &quot;reference&quot;&#x27;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;category&quot;</span>],
)

<span class="hljs-keyword">for</span> hits <span class="hljs-keyword">in</span> results:
    <span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> hits:
        <span class="hljs-built_in">print</span>(hit)
<button class="copy-code-btn"></button></code></pre>
<p>La query utilizza ` <code translate="no">nprobe=8</code>`, quindi Faiss esegue la ricerca in 8 delle 64 liste invertite. Il filtro limita i risultati alle entità il cui valore di ` <code translate="no">category</code> ` è ` <code translate="no">reference</code>`.</p>
<h2 id="Build-and-search-a-binary-index" class="common-anchor-header">Creazione e ricerca in un indice binario<button data-href="#Build-and-search-a-binary-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Per i campi <code translate="no">BINARY_VECTOR</code>, utilizzare una stringa di factory binaria come <code translate="no">BFlat</code> e una metrica binaria compatibile. Espandere il blocco di configurazione ed eseguirlo prima di creare e cercare nell’indice.</p>
<p><details></p>
<p><summary>Preparare la collezione di vettori binari</summary></p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> random

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)
collection_name = <span class="hljs-string">&quot;faiss_binary_example&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

rng = random.Random(<span class="hljs-number">7</span>)
vectors = [<span class="hljs-built_in">bytes</span>(rng.getrandbits(<span class="hljs-number">8</span>) <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">16</span>)) <span class="hljs-keyword">for</span> _ <span class="hljs-keyword">in</span> <span class="hljs-built_in">range</span>(<span class="hljs-number">300</span>)]

schema = client.create_schema(auto_id=<span class="hljs-literal">False</span>, enable_dynamic_field=<span class="hljs-literal">False</span>)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;binary_vector&quot;</span>, DataType.BINARY_VECTOR, dim=<span class="hljs-number">128</span>)

client.create_collection(collection_name=collection_name, schema=schema)
client.insert(
    collection_name=collection_name,
    data=[{<span class="hljs-string">&quot;id&quot;</span>: i, <span class="hljs-string">&quot;binary_vector&quot;</span>: vector} <span class="hljs-keyword">for</span> i, vector <span class="hljs-keyword">in</span> <span class="hljs-built_in">enumerate</span>(vectors)],
)
client.flush(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p></details></p>
<h3 id="Build-the-index" class="common-anchor-header">Creare l’indice<button data-href="#Build-the-index" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilizzare <code translate="no">BFlat</code> come stringa di factory e <code translate="no">HAMMING</code> come metrica per questo esempio di vettore binario.</p>
<pre><code translate="no" class="language-python">index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;binary_vector&quot;</span>,
    index_name=<span class="hljs-string">&quot;faiss_binary_flat&quot;</span>,
<span class="highlighted-comment-line">    index_type=<span class="hljs-string">&quot;FAISS&quot;</span>,</span>
<span class="highlighted-comment-line">    metric_type=<span class="hljs-string">&quot;HAMMING&quot;</span>,</span>
<span class="highlighted-comment-line">    params={<span class="hljs-string">&quot;faiss_index_name&quot;</span>: <span class="hljs-string">&quot;BFlat&quot;</span>},</span>
)

client.create_index(collection_name=collection_name, index_params=index_params)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Search-the-index" class="common-anchor-header">Eseguire la ricerca nell’indice<button data-href="#Search-the-index" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">BFlat</code> non dispone di parametri di ricerca specifici per la famiglia. Passare una mappatura <code translate="no">params</code> vuota durante la creazione della richiesta di ricerca.</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">search_params = {<span class="hljs-string">&quot;params&quot;</span>: {}}</span>

results = client.search(
    collection_name=collection_name,
    data=[vectors[<span class="hljs-number">0</span>]],
    anns_field=<span class="hljs-string">&quot;binary_vector&quot;</span>,
<span class="highlighted-wrapper-line">    search_params=search_params,</span>
    limit=<span class="hljs-number">5</span>,
)

<span class="hljs-keyword">for</span> hits <span class="hljs-keyword">in</span> results:
    <span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> hits:
        <span class="hljs-built_in">print</span>(hit)
<button class="copy-code-btn"></button></code></pre>
<p>Ogni vettore binario a 128 dimensioni è rappresentato da 16 byte. Per ulteriori informazioni, consultare <a href="/docs/it/binary-vector.md">Vettore binario</a>.</p>
<h2 id="Configure-build-and-search-parameters" class="common-anchor-header">Configurare i parametri di compilazione e ricerca<button data-href="#Configure-build-and-search-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p>Il tipo di indice <code translate="no">FAISS</code> presenta un parametro di creazione di tipo passthrough obbligatorio.</p>
<table>
<thead>
<tr><th>Parametro</th><th>Posizione</th><th>Descrizione</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">faiss_index_name</code></td><td><code translate="no">params</code> in <code translate="no">add_index()</code></td><td>La stringa della factory dell'indice Faiss. Ad esempio, <code translate="no">IVF64,Flat</code>.</td></tr>
</tbody>
</table>
<p>Impostare i parametri di ricerca specifici della factory all'interno di <code translate="no">search_params.params</code>. La tabella seguente elenca alcuni esempi comuni e non è esaustiva.</p>
<table>
<thead>
<tr><th>Parametro</th><th>Esempio di fabbrica</th><th>Descrizione</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">nprobe</code></td><td><code translate="no">IVF64,Flat</code></td><td>Numero di elenchi invertiti da cercare.</td></tr>
<tr><td><code translate="no">efSearch</code></td><td><code translate="no">HNSW16,Flat</code></td><td>Dimensione dell'elenco dei candidati alla ricerca HNSW.</td></tr>
<tr><td><code translate="no">k_factor</code></td><td><code translate="no">IVF64,PQ8x4,RFlat</code></td><td>Numero di candidati forniti al rifinatore in relazione al top-K richiesto.</td></tr>
<tr><td><code translate="no">search_window_size</code>, <code translate="no">search_buffer_capacity</code></td><td><code translate="no">SVSVamana64,LeanVec4x8</code></td><td>Dimensione della finestra di ricerca SVS Vamana e capacità del buffer. Vedere <a href="/docs/it/../../integrations/search_with_svs_vamana.md">Ricerca con SVS Vamana e Milvus</a>.</td></tr>
</tbody>
</table>
<p>Milvus inoltra solo i parametri aggiuntivi riconosciuti dall’adattatore. Le chiavi di build e di ricerca sconosciute che la famiglia di factory specifica non supporta vengono rifiutate. Milvus non gestisce uno schema di parametri universale per ogni possibile factory. Consultare la documentazione di Faiss relativa al factory selezionato, quindi verificare che l’intero flusso di compilazione e ricerca sia compatibile con l’esatta versione e immagine di Milvus che si intende distribuire.</p>
<h2 id="Handle-errors-and-unsupported-operations" class="common-anchor-header">Gestione degli errori e delle operazioni non supportate<button data-href="#Handle-errors-and-unsupported-operations" class="anchor-icon" translate="no">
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
<li><p>Se la stringa della factory non è valida o non è disponibile nella build di Milvus, la creazione dell’indice fallisce. Verificare lo stato dell’indice e il motivo dell’errore prima di caricare la collezione.</p></li>
<li><p>Se un parametro ha un tipo errato, la ricerca fallisce. Ad esempio, <code translate="no">nprobe=&quot;invalid&quot;</code> viene rifiutato perché <code translate="no">nprobe</code> deve essere numerico.</p></li>
<li><p>Se un parametro non è applicabile alla factory creata, l’adattatore lo rifiuta in quanto non supportato.</p></li>
<li><p>Se una factory non supporta il selettore Milvus, la ricerca filtrata può fallire anche quando la stessa factory è in grado di effettuare ricerche in Faiss standalone.</p></li>
<li><p>Non utilizzare <code translate="no">search_iterator()</code> con un indice <code translate="no">FAISS</code>.</p></li>
</ul>
<h2 id="Whats-next" class="common-anchor-header">Prossimi passi<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
<li>Scopri come sono organizzati gli indici di Milvus nella <a href="/docs/it/index-explained.md">sezione "Spiegazione degli indici"</a>.</li>
<li>Confronta i tipi di indice dedicati <a href="/docs/it/ivf-flat.md">IVF_FLAT</a> e <a href="/docs/it/hnsw.md">HNSW</a>.</li>
<li>Esamina <a href="/docs/it/metric.md">i tipi di metrica</a> prima di scegliere una metrica per la factory.</li>
</ul>
