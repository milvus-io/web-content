---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  L'indice IVF_PQ è un algoritmo di indicizzazione basato sulla quantizzazione
  per la ricerca approssimativa del vicino più prossimo in spazi ad alta
  dimensionalità. Pur non essendo veloce quanto alcuni metodi basati su grafi,
  IVF_PQ richiede spesso una quantità di memoria significativamente inferiore,
  il che lo rende una scelta pratica per set di dati di grandi dimensioni.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>L'indice <strong>IVF_PQ</strong> è un algoritmo di indicizzazione <strong>basato sulla quantizzazione</strong> per la ricerca approssimativa del vicino più prossimo in spazi ad alta dimensionalità. Sebbene non sia veloce quanto alcuni metodi basati su grafi, <strong>IVF_PQ</strong> richiede spesso una quantità di memoria significativamente inferiore, rendendolo una scelta pratica per set di dati di grandi dimensioni.</p>
<h2 id="Overview" class="common-anchor-header">Panoramica<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p><strong>IVF_PQ</strong> sta per <strong>«Inverted File with Product Quantization»</strong>, un approccio ibrido che combina indicizzazione e compressione per una ricerca e un recupero efficienti dei vettori. Si avvale di due componenti fondamentali: <strong>l’Inverted File (IVF)</strong> e <strong>la Product Quantization (PQ)</strong>.</p>
<h3 id="IVF" class="common-anchor-header">IVF<button data-href="#IVF" class="anchor-icon" translate="no">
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
    </button></h3><p>L’IVF è simile alla creazione di un indice in un libro. Anziché scansionare ogni pagina (o, nel nostro caso, ogni vettore), si cercano parole chiave specifiche (cluster) nell’indice per individuare rapidamente le pagine (vettori) pertinenti. Nel nostro scenario, i vettori sono raggruppati in cluster e l’algoritmo effettuerà la ricerca all’interno di alcuni cluster vicini al vettore di query.</p>
<p>Ecco come funziona:</p>
<ol>
<li><p><strong>Raggruppamento in cluster:</strong> il set di dati dei vettori viene suddiviso in un numero specificato di cluster, utilizzando un algoritmo di clustering come k-means. Ogni cluster ha un centroide (un vettore rappresentativo del cluster).</p></li>
<li><p><strong>Assegnazione:</strong> ogni vettore viene assegnato al cluster il cui centroide è più vicino ad esso.</p></li>
<li><p><strong>Indice invertito:</strong> viene creato un indice che associa ogni centroide di cluster all’elenco dei vettori assegnati a quel cluster.</p></li>
<li><p><strong>Ricerca:</strong> quando si cercano i vicini più prossimi, l’algoritmo di ricerca confronta il vettore di query con i centri dei cluster e seleziona i cluster più promettenti. La ricerca viene quindi ristretta ai vettori all’interno di quei cluster selezionati.</p></li>
</ol>
<p>Per ulteriori informazioni sui dettagli tecnici, consultare <a href="/docs/it/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>La quantizzazione del prodotto (PQ)</strong> è un metodo di compressione per vettori ad alta dimensionalità che riduce significativamente i requisiti di archiviazione, consentendo al contempo operazioni di ricerca di similarità veloci.</p>
<p>Il processo PQ prevede le seguenti fasi chiave:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Scomposizione dimensionale</strong>: l’algoritmo inizia scomponendo ciascun vettore ad alta dimensionalità in <code translate="no">m</code> sottovettori di uguale dimensione. Questa scomposizione trasforma lo spazio originale a D dimensioni in <code translate="no">m</code> sottospazi disgiunti, dove ogni sottospazio contiene <em>D/m</em> dimensioni. Il parametro <code translate="no">m</code> controlla la granularità della scomposizione e influenza direttamente il rapporto di compressione.</p></li>
<li><p><strong>Generazione del codebook del sottospazio</strong>: all’interno di ciascun sottospazio, l’algoritmo applica <a href="https://en.wikipedia.org/wiki/K-means_clustering">il clustering k-means</a> per apprendere un insieme di vettori rappresentativi (centroidi). Questi centroidi formano collettivamente un codebook per quel sottospazio. Il numero di centroidi in ciascun codebook è determinato dal parametro <code translate="no">nbits</code>, dove ogni codebook contiene<sup>2nbits</sup> di centroidi. Ad esempio, se <code translate="no">nbits = 8</code>, ogni codebook conterrà 256 centroidi. A ciascun centroide viene assegnato un indice univoco composto da <code translate="no">nbits</code> bit.</p></li>
<li><p><strong>Quantizzazione</strong><strong>vettoriale</strong>: per ciascun sottovettore del vettore originale, il PQ identifica il suo centroide più vicino all’interno del sottospazio corrispondente utilizzando un tipo di metrica specifico. Questo processo mappa efficacemente ciascun sottovettore al vettore rappresentativo più vicino nel libro dei codici. Anziché memorizzare le coordinate complete del sottovettore, viene conservato solo l’indice del centroide corrispondente.</p></li>
<li><p><strong>Rappresentazione compressa</strong>: la rappresentazione compressa finale è costituita d <code translate="no">m</code> i indici, uno per ciascun sottospazio, denominati collettivamente <strong>codici PQ</strong>. Questa codifica riduce lo spazio di archiviazione richiesto da <em>D × 32</em> bit (ipotizzando numeri in virgola mobile a 32 bit) a <em>m</em> × <em>nbit</em>, ottenendo una compressione sostanziale pur preservando la capacità di approssimare le distanze vettoriali.</p></li>
</ol>
<p>Per ulteriori dettagli sulla regolazione e l’ottimizzazione dei parametri, consultare <a href="/docs/it/ivf-pq.md#Index-params">Parametri</a> di <a href="/docs/it/ivf-pq.md#Index-params">indice</a>.</p>
<div class="alert note">
<p>Si consideri un vettore con <em>D = 128</em> dimensioni che utilizza numeri in virgola mobile a 32 bit. Con i parametri PQ <em>m = 64</em> (sottovettori) e <em>nbits = 8</em> (quindi <em>k =</em><sup>2⁸</sup> <em>= 256</em> centroidi per sottospazio), è possibile confrontare i requisiti di memoria:</p>
<ul>
<li><p>Vettore originale: 128 dimensioni × 32 bit = 4.096 bit</p></li>
<li><p>Vettore compresso con PQ: 64 sottovettori × 8 bit = 512 bit</p></li>
</ul>
<p>Ciò rappresenta una riduzione di 8 volte dei requisiti di memoria.</p>
</div>
<p><strong>Calcolo della distanza con PQ</strong></p>
<p>Quando si esegue una ricerca di similarità con un vettore di query, il PQ consente un calcolo efficiente della distanza attraverso i seguenti passaggi:</p>
<ol>
<li><p><strong>Pre-elaborazione della query</strong></p>
<ul>
<li><p>Il vettore di query viene scomposto in <code translate="no">m</code> sottovettori, in linea con la struttura di scomposizione PQ originale.</p></li>
<li><p>Per ogni sottovettore di query e il relativo codebook (contenente<sup>2nbits</sup> di centroidi), si calcolano e si memorizzano le distanze rispetto a tutti i centroidi.</p></li>
<li><p>Ciò genera <code translate="no">m</code> tabelle di ricerca, dove ogni tabella contiene<sup>2nbits</sup> di distanze.</p></li>
</ul></li>
<li><p><strong>Approssimazione della distanza</strong></p>
<p>Per qualsiasi vettore del database rappresentato da codici PQ, la sua distanza approssimativa dal vettore di query viene calcolata come segue:</p>
<ul>
<li><p>Per ciascuno dei sottovettori <code translate="no">m</code>, recuperare la distanza precalcolata dalla tabella di ricerca corrispondente utilizzando l’indice del centroide memorizzato.</p></li>
<li><p>Sommare queste distanze <code translate="no">m</code> per ottenere la distanza approssimativa basata su un tipo di metrica specifico (ad es. la distanza euclidea).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>Ivf Pq 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>L’indice <strong>IVF_PQ</strong> combina i punti di forza di <strong>IVF</strong> e <strong>PQ</strong> per accelerare le ricerche. Il processo si svolge in due fasi:</p>
<ol>
<li><p><strong>Filtraggio grossolano con IVF</strong>: IVF suddivide lo spazio vettoriale in cluster, riducendo l’ambito di ricerca. Anziché valutare l’intero set di dati, l’algoritmo si concentra solo sui cluster più vicini al vettore di query.</p></li>
<li><p><strong>Confronto dettagliato con PQ</strong>: all’interno dei cluster selezionati, PQ utilizza rappresentazioni vettoriali compresse e quantizzate per calcolare rapidamente le distanze approssimative.</p></li>
</ol>
<p>Le prestazioni dell’indice <strong>IVF_PQ</strong> sono influenzate in modo significativo dai parametri che controllano sia l’algoritmo IVF che quello PQ. La regolazione di questi parametri è fondamentale per ottenere risultati ottimali per un determinato set di dati e una specifica applicazione. Informazioni più dettagliate su questi parametri e su come regolarli sono disponibili nella <a href="/docs/it/ivf-pq.md#Index-params">sezione Parametri dell’indice</a>.</p>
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
    </button></h2><p>Per creare un indice " <code translate="no">IVF_PQ</code> " su un campo vettoriale in Milvus, utilizzare il metodo ` <code translate="no">add_index()</code> `, specificando ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` e i parametri aggiuntivi per l’indice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In questa configurazione:</p>
<ul>
<li><p><code translate="no">index_type</code>: Il tipo di indice da creare. In questo esempio, impostare il valore su ` <code translate="no">IVF_PQ</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Il metodo utilizzato per calcolare la distanza tra i vettori. I valori supportati includono <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Per ulteriori dettagli, consultare <a href="/docs/it/metric.md">Tipi di metrica</a>.</p></li>
<li><p><code translate="no">params</code>: Opzioni di configurazione aggiuntive per la creazione dell’indice.</p>
<ul>
<li><code translate="no">m</code>: Numero di sottovettori in cui suddividere il vettore.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di creazione disponibili per l’indice <code translate="no">IVF_PQ</code>, consultare <a href="/docs/it/ivf-pq.md#Index-building-params">Parametri di creazione dell’indice</a>.</p></li>
</ul>
<p>Una volta configurati i parametri dell’indice, è possibile creare l’indice utilizzando direttamente il metodo ` <code translate="no">create_index()</code> ` oppure passando i parametri dell’indice nel metodo ` <code translate="no">create_collection</code> `. Per ulteriori dettagli, consultare la sezione <a href="/docs/it/create-collection.md">"Creazione di una raccolta"</a>.</p>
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
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>In questa configurazione:</p>
<ul>
<li><p><code translate="no">params</code>: Opzioni di configurazione aggiuntive per la ricerca sull’indice.</p>
<ul>
<li><code translate="no">nprobe</code>: Numero di cluster da cercare.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di ricerca disponibili per l'indice " <code translate="no">IVF_PQ</code> ", consultare <a href="/docs/it/ivf-pq.md#Index-specific-search-params">Parametri di ricerca specifici dell'indice</a>.</p></li>
</ul>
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
    </button></h3><p>La tabella seguente elenca i parametri che è possibile configurare in <code translate="no">params</code> durante <a href="/docs/it/ivf-pq.md#Build-index">la creazione di un indice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento per l'ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Il numero di cluster da creare utilizzando l'algoritmo k-means durante la creazione dell'indice.</p></td>
     <td><p><strong>Tipo</strong>: Intero <strong>Intervallo</strong>: [1, 65536]</p><p><strong>Valore predefinito</strong>: <code translate="no">128</code></p></td>
     <td><p>Valori più elevati di " <code translate="no">nlist</code> " migliorano il recall creando cluster più raffinati, ma aumentano il tempo di creazione dell'indice. Ottimizzare in base alle dimensioni del set di dati e alle risorse disponibili. Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>Il numero di sottovettori (utilizzati per la quantizzazione) in cui suddividere ciascun vettore ad alta dimensionalità durante il processo di quantizzazione.</p></td>
     <td><p><strong>Tipo</strong>: Intero <strong>Intervallo</strong>: [1, 65536]</p><p><strong>Valore predefinito</strong>: Nessuno</p></td>
     <td><p>Un valore più alto di ` <code translate="no">m</code> ` può migliorare la precisione, ma aumenta anche la complessità computazionale e l’utilizzo della memoria. ` <code translate="no">m</code> ` deve essere un divisore della dimensione del vettore (<em>D</em>) per garantire una corretta decomposizione. Un valore comunemente raccomandato è <em>m = D/2</em>.</p><p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>Il numero di bit utilizzati per rappresentare l’indice del centroide di ciascun sottovettore nella forma compressa. Determina direttamente la dimensione di ciascun codebook. Ogni codebook conterrà<sup>2nbit</sup> di centri di massa. Ad esempio, se <code translate="no">nbits</code> è impostato su 8, ogni sottovettore sarà rappresentato da un indice del centro di massa a 8 bit. Ciò consente di avere<sup>2⁸</sup> (256) possibili centri di massa nel codebook per quel sottovettore.</p></td>
     <td><p><strong>Tipo</strong>: Intero <strong>Intervallo</strong>: [1, 24]</p><p><strong>Valore predefinito</strong>: <code translate="no">8</code></p></td>
     <td><p>Un valore più alto di ` <code translate="no">nbits</code> ` consente di utilizzare codebook più grandi, portando potenzialmente a rappresentazioni più accurate dei vettori originali. Tuttavia, ciò comporta anche l’utilizzo di un maggior numero di bit per memorizzare ciascun indice, con conseguente riduzione della compressione. Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Un flag booleano che controlla se applicare una fase di affinamento durante la ricerca. L’affinamento comporta una nuova classificazione dei risultati iniziali calcolando le distanze esatte tra il vettore di query e i candidati.</p></td>
     <td><p><strong>Tipo</strong>: Booleano <strong>Intervallo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Valore predefinito</strong>: <code translate="no">false</code></p></td>
     <td><p>Impostare su <code translate="no">true</code> se è essenziale un’elevata precisione e si può tollerare un tempo di ricerca leggermente più lento. Utilizzare <code translate="no">false</code> se la velocità è una priorità e si accetta un leggero compromesso in termini di precisione.</p><p>Quando <code translate="no">refine</code> è impostato su <code translate="no">true</code>, è necessario impostare anche <code translate="no">refine_type</code>; in caso contrario, non viene eseguito alcun affinamento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina la precisione dei dati utilizzati durante il processo di affinamento. Questa precisione deve essere superiore a quella dei vettori compressi (come impostata dai parametri <code translate="no">m</code> e <code translate="no">nbits</code> ). Obbligatorio quando <code translate="no">refine</code> è impostato su <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Stringa <strong>Intervallo</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Valore predefinito</strong>: Nessuno</p></td>
     <td><p>Utilizzare <code translate="no">FP32</code> o <code translate="no">FLAT</code> per ottenere la massima precisione a un costo di memoria più elevato, oppure <code translate="no">SQ6</code>/<code translate="no">SQ8</code> per una migliore compressione. <code translate="no">BF16</code> e <code translate="no">FP16</code> offrono un'alternativa equilibrata.</p></td>
   </tr>
</table>
<p>Per impostazione predefinita, IVF_PQ addestra il clustering k-means che crea le partizioni <code translate="no">nlist</code> utilizzando <strong>SuperKMeans</strong>, un’implementazione ottimizzata di k-means (<code translate="no">use_super_kmeans</code>, il valore predefinito è <code translate="no">true</code>). Quando la dimensione del vettore è inferiore a 32, la creazione dell’indice ricorre automaticamente al clustering k-means standard. Per disabilitare SuperKMeans, impostare ` <code translate="no">use_super_kmeans</code> ` su ` <code translate="no">false</code> ` nel file di configurazione della creazione dell’indice ` <code translate="no">params</code>`.</p>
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
    </button></h3><p>La tabella seguente elenca i parametri configurabili in <code translate="no">search_params.params</code> durante <a href="/docs/it/ivf-pq.md#Search-on-index">la ricerca sull’indice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Il numero di cluster in cui cercare i candidati.</p></td>
     <td><p><strong>Tipo</strong>: Intero <strong>Intervallo</strong>: [1, <em>nlist</em>]</p><p><strong>Valore predefinito</strong>: <code translate="no">8</code></p></td>
     <td><p>Valori più elevati consentono di cercare un numero maggiore di cluster, migliorando il recall grazie all'ampliamento dell'ambito di ricerca, ma a scapito di una maggiore latenza della query. Impostare <code translate="no">nprobe</code> in modo proporzionale a <code translate="no">nlist</code> per bilanciare velocità e precisione.</p><p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Il fattore di amplificazione che controlla il numero di candidati aggiuntivi esaminati durante la fase di affinamento (riclassificazione), rispetto ai primi K risultati richiesti. Si applica solo quando l’indice è stato creato con <code translate="no">refine</code> impostato su <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float <strong>Intervallo</strong>: [1, <em>float_max</em>)</p><p><strong>Valore predefinito</strong>: <code translate="no">1</code></p></td>
     <td><p>Valori più elevati di ` <code translate="no">refine_k</code> ` possono migliorare il richiamo e l’accuratezza, ma aumentano anche il tempo di ricerca e l’utilizzo delle risorse. Un valore pari a 1 indica che il processo di affinamento considera solo i primi K risultati iniziali.</p></td>
   </tr>
</table>
