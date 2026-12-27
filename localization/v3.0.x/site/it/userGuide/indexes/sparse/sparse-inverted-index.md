---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  L'indice SPARSE_INVERTED_INDEX è un tipo di indice utilizzato da Milvus per
  memorizzare e cercare in modo efficiente vettori sparsi. Questo tipo di indice
  sfrutta i principi dell'indicizzazione invertita per creare una struttura di
  ricerca altamente efficiente per i dati sparsi.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>L'indice <code translate="no">SPARSE_INVERTED_INDEX</code> è un tipo di indice utilizzato da Milvus per memorizzare e cercare in modo efficiente vettori sparsi. Crea una struttura invertita a partire dalle dimensioni diverse da zero presenti nei vettori sparsi. È possibile utilizzare questo indice per la ricerca full-text BM25 e per la ricerca di embedding sparsi basata sul prodotto interno.</p>
<p>Per ulteriori informazioni sui campi di vettori sparsi, sui tipi di metrica e sulla ricerca full-text, consultare <a href="/docs/it/sparse_vector.md">Vettori sparsi</a>, <a href="/docs/it/metric.md">tipi di metrica</a> e <a href="/docs/it/full-text-search.md">ricerca full-text</a>.</p>
<h2 id="Build-index" class="common-anchor-header">Creazione dell’indice<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Per creare un indice " <code translate="no">SPARSE_INVERTED_INDEX</code> " su un campo di vettori sparsi in Milvus, utilizzare il metodo ` <code translate="no">add_index()</code> ` e specificare i parametri ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` e `index`.</p>
<p>Per la ricerca full-text BM25, creare l’indice sul campo vettoriale sparso generato da una funzione BM25. Impostare ` <code translate="no">metric_type</code> ` su ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Per la ricerca con embedding sparsi, creare l'indice su un campo vettoriale sparso che memorizza vettori sparsi generati esternamente. Impostare ` <code translate="no">metric_type</code> ` su ` <code translate="no">IP</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Nelle configurazioni precedenti:</p>
<ul>
<li><p><code translate="no">index_type</code>: Il tipo di indice da creare. Impostare questo valore su <code translate="no">SPARSE_INVERTED_INDEX</code>.</p></li>
<li><p><code translate="no">metric_type</code>: La metrica utilizzata per calcolare la similarità tra i vettori sparsi. Valori validi:</p>
<ul>
<li><p><code translate="no">BM25</code>: Utilizza il punteggio di rilevanza BM25 per la ricerca full-text.</p></li>
<li><p><code translate="no">IP</code> (Prodotto interno): misura la somiglianza dei vettori sparsi utilizzando il prodotto scalare.</p></li>
</ul>
<p>Per ulteriori dettagli, consultare <a href="/docs/it/metric.md">Tipi di metriche</a> e <a href="/docs/it/full-text-search.md">Ricerca full-text</a>.</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: L’algoritmo utilizzato per la creazione e l’interrogazione dell’indice. Valori validi:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Elaborazione delle query «Document-at-a-Time» con MaxScore. Questa è l’impostazione predefinita per <code translate="no">BM25</code>. Per ulteriori informazioni, consultare <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">Valutazione delle query: strategie e ottimizzazioni</a>.</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Elaborazione delle query WAND (Document-at-a-Time). Questo algoritmo è adatto per valori topK più piccoli o query più brevi. Per ulteriori informazioni, consultare <a href="https://dl.acm.org/doi/10.1145/956863.956944">Valutazione efficiente delle query tramite un processo di recupero a due livelli</a>.</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Elaborazione delle query "Term-at-a-Time" di base. Utilizzare questa opzione come riferimento o quando è necessario che il punteggio si adatti dinamicamente alle statistiche globali della raccolta, come la lunghezza media dei documenti.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Elaborazione delle query MaxScore con metadati del punteggio massimo a livello di blocco. Per ulteriori informazioni, consultare " <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Recupero più veloce dei documenti top-k utilizzando indici Block-Max</a>".</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Elaborazione delle query WAND con metadati del punteggio massimo a livello di blocco. Per ulteriori informazioni, consultare " <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">Recupero più veloce dei documenti Top-k utilizzando indici Block-Max</a>".</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Un indice invertito sparso basato su finestre fisse di ID documento, con accelerazione SIMD per la ricerca. Questa è l’impostazione predefinita per <code translate="no">IP</code>. Per i dettagli, consultare il <a href="https://arxiv.org/abs/2509.08395">documento SINDI</a>.</p></li>
</ul>
<p>Se non si specifica <code translate="no">inverted_index_algo</code>, Milvus seleziona l’algoritmo predefinito in base a <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> per <code translate="no">BM25</code> e <code translate="no">SINDI</code> per <code translate="no">IP</code>.</p>
<p>Per ulteriori informazioni sui parametri di creazione disponibili per l’indice <code translate="no">SPARSE_INVERTED_INDEX</code>, consultare <a href="/docs/it/sparse-inverted-index.md#Index-building-params">Parametri di creazione dell’indice</a>.</p></li>
</ul>
<p>Una volta configurati i parametri dell'indice, è possibile creare l'indice utilizzando direttamente il metodo ` <code translate="no">create_index()</code> ` oppure passando i parametri dell'indice nel metodo ` <code translate="no">create_collection</code> `. Per i dettagli, consultare la sezione <a href="/docs/it/create-collection.md">"Creazione di una raccolta"</a>.</p>
<h2 id="Search-on-index" class="common-anchor-header">Ricerca sull'indice<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Una volta creato l’indice e inserite le entità, è possibile eseguire ricerche di similarità sull’indice.</p>
<p>Per la ricerca full-text BM25, utilizzare il testo grezzo come query. Milvus converte il testo della query in un vettore sparso tramite la funzione BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Per la ricerca con embedding sparsi, utilizzare un dizionario di vettori sparsi come vettore di query.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>Per impostazione predefinita, Milvus utilizza l’algoritmo di ricerca configurato per l’indice.</p>
<p>Per ulteriori informazioni sui parametri di ricerca disponibili per l’indice “ <code translate="no">SPARSE_INVERTED_INDEX</code> ”, consultare <a href="/docs/it/sparse-inverted-index.md#Index-specific-search-params">Parametri di ricerca specifici dell’indice</a>.</p>
<h2 id="Index-params" class="common-anchor-header">Parametri dell’indice<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Questa sezione fornisce una panoramica dei parametri utilizzati per la creazione di un indice e per l’esecuzione di ricerche sull’indice.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parametri di creazione dell’indice<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>La tabella seguente elenca i parametri che è possibile configurare in <code translate="no">params</code> durante <a href="/docs/it/sparse-inverted-index.md#Build-index">la creazione di un indice</a>.</p>
<table>
   <tr>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>L'algoritmo utilizzato per la creazione e l'interrogazione dell'indice. Determina il modo in cui l'indice elabora le query.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Valore predefinito: <code translate="no">"DAAT_MAXSCORE"</code> per <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> per <code translate="no">IP</code>.</p></td>
     <td><p>Utilizzare <code translate="no">"DAAT_MAXSCORE"</code> per i carichi di lavoro di ricerca full-text BM25 con valori k elevati o per query con molti termini.</p><p>Utilizzare <code translate="no">"DAAT_WAND"</code> per carichi di lavoro BM25 con valori k bassi o query brevi.</p><p>Utilizzare <code translate="no">"TAAT_NAIVE"</code> come base di riferimento o quando è necessario che il punteggio si adatti dinamicamente alle statistiche globali della raccolta, come la lunghezza media dei documenti.</p><p>Utilizzare <code translate="no">"BLOCK_MAX_MAXSCORE"</code> o <code translate="no">"BLOCK_MAX_WAND"</code> per utilizzare i metadati del punteggio massimo a livello di blocco per il pruning delle query.</p><p>Utilizzare <code translate="no">"SINDI"</code> per la ricerca con embedding sparsi con <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Controlla la precisione di memorizzazione dei valori dell’elenco di posting nell’indice. I tipi a precisione inferiore riducono l’utilizzo della memoria e velocizzano la ricerca, possibilmente a scapito del recall. Il tipo scelto viene memorizzato nell’indice e ripristinato automaticamente al momento del caricamento.</p></td>
     <td><p>Per ` <code translate="no">IP</code>`: <code translate="no">fp16</code> (impostazione predefinita), <code translate="no">fp32</code>, <code translate="no">e5m7</code></p><p>Per <code translate="no">BM25</code>: <code translate="no">u16</code> (impostazione predefinita), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>, <code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code>, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> è un alias di <code translate="no">u4_lut_u12</code>. Per ulteriori dettagli, consultare le [note sulla quantizzazione](#Quantization-quant_type).</p></td>
     <td><p>Utilizzare le impostazioni predefinite a meno che non sia necessario regolare il compromesso tra memoria e precisione.</p><p>Per <code translate="no">IP</code>, utilizzare <code translate="no">fp32</code> per ripristinare il scoring a piena precisione, oppure <code translate="no">e5m7</code> per il minor ingombro possibile (richiede SINDI con <code translate="no">sindi_window_size</code> 4096, versione 11 o successiva del motore di indicizzazione e nessun codec a blocchi).</p><p>Per <code translate="no">BM25</code>, <code translate="no">u8</code> richiede un indice SINDI sigillato (versione del motore di indicizzazione 11 o successiva); <code translate="no">auto</code> sceglie <code translate="no">u8</code> o <code translate="no">u16</code> per gli indici SINDI sigillati basati su <code translate="no">bm25_u8_max_overflow_ratio</code>, e <code translate="no">u16</code> per gli altri indici.</p><p>I tipi di LUT U4 richiedono un indice SINDI BM25 sigillato, creato senza raffinamento e senza un codec a blocchi (<code translate="no">u4_lut_u12</code> limita <code translate="no">sindi_window_size</code> a 4096; <code translate="no">u4_lut_u16</code> ne consente fino a 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>Il codec utilizzato per comprimere gli elenchi di posting per algoritmi non SINDI. Gli indici SINDI utilizzano invece una propria codifica basata su finestre, e i valori <code translate="no">quant_type</code> <code translate="no">e5m7</code> e U4 LUT richiedono esplicitamente che questo parametro sia lasciato non impostato.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Valore predefinito: <code translate="no">block_adaptive</code> sul motore di indicizzazione versione 11 o successive; <code translate="no">block_streamvbyte</code> sui motori precedenti.</p></td>
     <td><p>Lasciare non impostato a meno che non sia necessario un codec specifico. <code translate="no">block_adaptive</code> offre generalmente il miglior compromesso tra compressione e velocità.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Dimensione dei blocchi utilizzati dagli algoritmi block-max <code translate="no">BLOCK_MAX_MAXSCORE</code> e <code translate="no">BLOCK_MAX_WAND</code>. Si applica solo quando <code translate="no">inverted_index_algo</code> è uno di questi due valori.</p></td>
     <td><p>Intervallo: [1, 2147483647]</p><p>Valore predefinito: 128</p></td>
     <td><p>Blocchi più piccoli consentono una potatura delle query più granulare a costo di un indice più grande. Mantenere il valore predefinito a meno che i test di benchmark sul proprio carico di lavoro non suggeriscano diversamente.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Dimensione delle finestre di document-id utilizzate dall’algoritmo SINDI. Si applica solo quando <code translate="no">inverted_index_algo</code> è <code translate="no">SINDI</code>.</p></td>
     <td><p>Intervallo: [1024, 65535]</p><p>Valore predefinito: 4096</p></td>
     <td><p>Finestre più piccole migliorano la granularità del pruning e la velocità di ricerca, ma aumentano le dimensioni dell’indice; finestre più grandi hanno l’effetto opposto. Mantenere il valore predefinito a meno che i benchmark non suggeriscano diversamente. L’opzione ` <code translate="no">e5m7</code> ` richiede che questo valore sia 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Crea un indice IP SINDI con supporto completo per il raffinamento delle query, che consente un accurato riordino dei candidati approssimativi in fase di ricerca tramite <code translate="no">refine_k</code> e <code translate="no">refine_query_mass_percentage</code>. Si applica solo agli indici SINDI su campi <code translate="no">IP</code> con quantizzazione <code translate="no">fp16</code> o <code translate="no">e5m7</code>. Richiede la versione 11 o successiva del motore di indicizzazione. Disponibile a partire da Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valore predefinito: <code translate="no">false</code></p></td>
     <td><p>Impostare su <code translate="no">true</code> quando la ricerca sparsa IP richiede un recall più elevato e si può sostenere un tempo di creazione e una memoria aggiuntivi. Le ricerche su indici raffinati non possono impostare <code translate="no">drop_ratio_search</code>; regolare <code translate="no">refine_k</code> e <code translate="no">refine_query_mass_percentage</code> per controllare la raffinazione.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Riordina i documenti all’interno di un indice SINDI sigillato per migliorare la località dei dati e il pruning delle query. I risultati della ricerca mantengono gli ID di riga originali. Si applica solo agli indici SINDI sigillati (viene ignorato mentre i dati sono ancora in crescita). Richiede la versione 11 o successiva del motore di indicizzazione. Disponibile a partire da Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (impostazione predefinita), <code translate="no">bp_kmeans</code> (bisecazione ricorsiva con miglioramenti BP e k-means)</p></td>
     <td><p>Utilizzare <code translate="no">bp_kmeans</code> per collezioni di grandi dimensioni e prevalentemente statiche in cui la velocità di ricerca SINDI è fondamentale. Aumenta i tempi di creazione.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Sperimentale.</b> Abilita i limiti di punteggio locali alla finestra per gli indici SINDI sigillati; i limiti vengono ricavati nuovamente al momento del caricamento utilizzando lo scorer in uso. Si applica agli indici SINDI sigillati con quantizzazione <code translate="no">IP</code> (<code translate="no">fp16</code>) o <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Richiede la versione 10 o successiva del motore di indicizzazione. Disponibile a partire da Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valore predefinito: <code translate="no">false</code></p></td>
     <td><p>Lasciare " <code translate="no">false</code>". Questa opzione è sperimentale: abilitarla solo quando i benchmark o le linee guida del supporto indicano un vantaggio per il proprio carico di lavoro.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Quando BM25 <code translate="no">quant_type</code> è <code translate="no">auto</code>, il rapporto massimo di inserimenti in overflow oltre il quale l’indice seleziona <code translate="no">u16</code> invece di <code translate="no">u8</code>. Si applica solo agli indici BM25 con <code translate="no">quant_type</code> impostato su <code translate="no">auto</code>. Disponibile a partire da Milvus 3.0.3.</p></td>
     <td><p>Intervallo: [0, 1]</p><p>Valore predefinito: 0,0001 (0,01%)</p></td>
     <td><p>Aumentare questo valore per privilegiare più spesso l’ <code translate="no">u16</code> (punteggio più sicuro, maggiore consumo di memoria); ridurlo per privilegiare l’ <code translate="no">u8</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Controlla la saturazione della frequenza dei termini per il punteggio BM25. Questo parametro si applica solo quando <code translate="no">metric_type</code> è <code translate="no">BM25</code>.</p></td>
     <td><p>Intervallo consigliato: [1,2; 2,0]</p><p>Valore predefinito: 1,2</p></td>
     <td><p>Aumentare questo valore per attribuire maggiore peso alla frequenza dei termini nel ranking dei documenti.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Controlla l’intensità della normalizzazione della lunghezza del documento per il punteggio BM25. Questo parametro si applica solo quando <code translate="no">metric_type</code> è <code translate="no">BM25</code>.</p></td>
     <td><p>Intervallo: [0, 1]</p><p>Valore predefinito: 0,75</p></td>
     <td><p>Utilizzare un valore più alto per applicare una normalizzazione della lunghezza più forte. Utilizzare un valore più basso per ridurre l'effetto della lunghezza del documento sul ranking.</p></td>
   </tr>
</table>
<p><strong>Parametri deprecati</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Obsoleto. Milvus accetta questo parametro per motivi di retrocompatibilità, ma esso non ha più alcun effetto sulla costruzione dell’indice sperso. Utilizzare <code translate="no">drop_ratio_search</code> per ridurre il rumore in fase di query.</p></li>
<li><p><code translate="no">refine_factor</code>: Moltiplicatore intero legacy mantenuto per motivi di compatibilità. L'attuale ricerca su indici sparsi non utilizza questo parametro; l'affinamento SINDI è controllato da <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Quantizzazione (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>Milvus memorizza i valori della lista di posting di un indice sparso con una precisione configurabile. Un tipo a precisione inferiore riduce l’utilizzo di memoria e migliora la velocità di ricerca, possibilmente a scapito del recall:</p>
<ul>
<li><p><strong>Campi IP</strong>: <code translate="no">fp16</code> (impostazione predefinita), <code translate="no">fp32</code> e <code translate="no">e5m7</code>. Utilizzare <code translate="no">fp32</code> quando è necessario un punteggio del prodotto interno a piena precisione, oppure <code translate="no">e5m7</code> quando la memoria è la preoccupazione principale. <code translate="no">e5m7</code> richiede l’algoritmo SINDI con <code translate="no">sindi_window_size</code> 4096, il motore di indicizzazione versione 11 o successiva e nessun codec a blocchi.</p></li>
<li><p><strong>Campi BM25</strong>: <code translate="no">u16</code> (impostazione predefinita), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> e <code translate="no">auto</code>. <code translate="no">u8</code> e i tipi U4 LUT richiedono un indice SINDI sigillato su un motore di indicizzazione versione 11 o successiva; <code translate="no">auto</code> viene risolto in <code translate="no">u8</code> o <code translate="no">u16</code> per gli indici SINDI sigillati (in base a <code translate="no">bm25_u8_max_overflow_ratio</code>) e in <code translate="no">u16</code> per gli altri indici.</p></li>
</ul>
<p>Il tipo di quantizzazione specifico viene memorizzato nell’indice e ripristinato automaticamente al momento del caricamento dell’indice, quindi non è necessario ripeterlo al momento del caricamento.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Compressione delle liste di posting (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Per gli algoritmi non SINDI, le liste di posting vengono compresse con un codec a blocchi: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> o <code translate="no">block_adaptive</code>. A partire dalla versione 11 del motore di indice, l’impostazione predefinita è <code translate="no">block_adaptive</code>; i motori precedenti utilizzano come impostazione predefinita <code translate="no">block_streamvbyte</code>. Gli indici SINDI utilizzano una propria codifica basata su finestre, e i tipi di quantizzazione <code translate="no">e5m7</code> e U4 LUT richiedono esplicitamente che questo parametro non venga impostato. Nella maggior parte dei casi non è necessario impostare questo parametro.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Ottimizzazione di SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (l’algoritmo predefinito per <code translate="no">IP</code>) raggruppa gli ID dei documenti in finestre di dimensione fissa, il che consente il scoring accelerato tramite SIMD e il pruning a livello di finestra. I parametri che molto probabilmente dovrete ottimizzare sono:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: controlla il compromesso tra la granularità del pruning (finestre più piccole) e la dimensione dell’indice (finestre più grandi). Il valore predefinito di 4096 è adatto alla maggior parte dei carichi di lavoro.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: riordina i documenti all’interno di un indice SINDI sigillato per una migliore località e potatura. Utilizzare <code translate="no">bp_kmeans</code> su raccolte di grandi dimensioni e prevalentemente statiche.</p></li>
<li><p><code translate="no">refine</code>: abilita il perfezionamento completo della query per gli indici IP SINDI. Eseguire la compilazione con ` <code translate="no">refine</code> ` impostato su ` <code translate="no">true</code> ` e ottimizzare ` <code translate="no">refine_k</code> ` e ` <code translate="no">refine_query_mass_percentage</code> ` in fase di ricerca per migliorare il richiamo.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> e <code translate="no">sindi_bm25_filter_threshold</code>: limiti in fase di ricerca sulla frazione del passaggio locale alla finestra del pre-filtraggio di posting SINDI. Lasciare i valori predefiniti a meno che i benchmark non suggeriscano diversamente.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> È un'opzione sperimentale in fase di compilazione per gli indici SINDI sigillati ed è disabilitata per impostazione predefinita.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Parametri di ricerca specifici dell’indice<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>La tabella seguente elenca i parametri configurabili in <code translate="no">search_params.params</code> durante <a href="/docs/it/sparse-inverted-index.md#Search-on-index">la ricerca sull’indice</a>.</p>
<table>
   <tr>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>La percentuale dei valori più piccoli da ignorare durante la ricerca, che contribuisce a ridurre il rumore.</p></td>
     <td><p>Intervallo: [0,0; 1,0) (ad esempio, 0,2 ignora il 20% dei valori più piccoli)</p></td>
     <td><p>Regolare questo parametro in base alla sparsità e al livello di rumore dei vettori di query.</p><p>Questo parametro controlla la percentuale di valori di bassa entità da scartare durante la ricerca. Aumentando questo valore (ad esempio, a <code translate="no">0.2</code>) è possibile ridurre il rumore e concentrare la ricerca su componenti più significative, migliorando così la precisione e l’efficienza. Tuttavia, scartare un numero maggiore di valori può anche ridurre il richiamo, escludendo segnali potenzialmente rilevanti. Scegliere un valore che garantisca un equilibrio tra richiamo e accuratezza per il proprio carico di lavoro.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Sovrascrive l’algoritmo di elaborazione delle query utilizzato al momento della ricerca. Per impostazione predefinita, la ricerca eredita l’algoritmo con cui è stato creato l’indice.</p></td>
     <td><p><code translate="no">INHERIT</code> (impostazione predefinita), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>Lasciare non impostato nella maggior parte dei casi. Un indice SINDI supporta solo <code translate="no">SINDI</code> o <code translate="no">INHERIT</code>; gli altri indici non possono utilizzare <code translate="no">SINDI</code> in fase di ricerca.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Ridimensiona i punteggi massimi per dimensione memorizzati nella cache dell’indice, controllando con quanta aggressività gli algoritmi di elaborazione delle query eliminano i candidati.</p></td>
     <td><p>Intervallo: [0,5; 1,3]</p><p>Valore predefinito: 1,05</p></td>
     <td><p>I valori superiori a 1,0 effettuano una selezione meno aggressiva (recall più sicuro, velocità inferiore); i valori inferiori a 1,0 effettuano una selezione più aggressiva. Lasciare il valore predefinito a meno che i benchmark non suggeriscano diversamente.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Numero minimo effettivo di voci di query diverse da zero (NNZ) a partire dal quale viene utilizzato il percorso di valutazione MaxScore della finestra di massa. Disponibile a partire da Milvus 3.0.3.</p></td>
     <td><p>Intervallo: [0, 2147483647]</p><p>Valore predefinito: 20</p></td>
     <td><p>Lasciare il valore predefinito.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Frazione massima di passaggi locali alla finestra per il prefiltraggio delle pubblicazioni IP SINDI. Impostando questo valore su <code translate="no">0</code> si disabilita il prefiltraggio. Si applica solo quando l’indice utilizza SINDI con <code translate="no">IP</code>. Disponibile a partire da Milvus 3.0.5.</p></td>
     <td><p>Intervallo: [0, 1]</p><p>Valore predefinito: 1/512 (≈ 0,002)</p></td>
     <td><p>Lasciare il valore predefinito. Valori più bassi rendono il pre-filtro più aggressivo, sacrificando il recall a favore della velocità.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Frazione massima di passaggi locali per finestra per il pre-filtraggio di posting SINDI BM25. Impostando questo valore su <code translate="no">0</code> si disabilita il pre-filtro. Si applica solo quando l’indice utilizza SINDI con <code translate="no">BM25</code>. Disponibile a partire da Milvus 3.0.5.</p></td>
     <td><p>Intervallo: [0, 1]</p><p>Valore predefinito: 1/64 (≈ 0,0156)</p></td>
     <td><p>Lasciare il valore predefinito. Valori inferiori rendono il pre-filtro più aggressivo, sacrificando il recall a favore della velocità.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Moltiplicatore per il pool di candidati approssimativi utilizzato dal raffinamento SINDI: la dimensione del pool è <code translate="no">ceil(k × refine_k)</code>. Ha effetto solo sugli indici creati con <code translate="no">refine</code> impostato su <code translate="no">true</code>; le ricerche su tali indici non possono impostare <code translate="no">drop_ratio_search</code>. Supporta solo la ricerca top-k (la ricerca per intervallo e gli iteratori richiedono il valore predefinito). Disponibile a partire da Milvus 3.0.5.</p></td>
     <td><p>Intervallo: [1,0, +∞)</p><p>Valore predefinito: 1,0</p></td>
     <td><p>Aumentare il valore (ad esempio, da 2,0 a 5,0) per migliorare il recall sugli indici raffinati a scapito della latenza di ricerca.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Frazione del peso complessivo della query conservata nella fase grossolana dell’ottimizzazione SINDI, applicata alle dimensioni indicizzate. Efficace solo sugli indici creati con ` <code translate="no">refine</code> ` impostato su ` <code translate="no">true</code>`. Supporta solo la ricerca top-k (la ricerca per intervallo e gli iteratori richiedono il valore predefinito). Disponibile a partire da Milvus 3.0.5.</p></td>
     <td><p>Intervallo: (0, 1]</p><p>Valore predefinito: 1,0</p></td>
     <td><p>Ridurre il valore al di sotto di 1,0 per rendere la fase grossolana più efficiente in caso di query molto lunghe; mantenere 1,0 a meno che la perdita di richiamo non sia accettabile.</p></td>
   </tr>
</table>
