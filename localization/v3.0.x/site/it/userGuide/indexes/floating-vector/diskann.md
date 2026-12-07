---
id: diskann.md
title: DISKANN
summary: >-
  In contesti su larga scala, in cui i set di dati possono comprendere miliardi
  o addirittura trilioni di vettori, i metodi standard di indicizzazione in
  memoria (ad esempio, HNSW, IVF_FLAT) spesso non riescono a tenere il passo a
  causa dei limiti di memoria. DISKANN offre un approccio basato su disco che
  affronta queste sfide mantenendo un'elevata precisione e velocità di ricerca
  quando le dimensioni del set di dati superano la RAM disponibile.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>In scenari su larga scala, in cui i set di dati possono includere miliardi o addirittura trilioni di vettori, i metodi standard di indicizzazione in memoria (ad esempio, <a href="/docs/it/hnsw.md">HNSW</a>, <a href="/docs/it/ivf-flat.md">IVF_FLAT</a>) spesso non riescono a tenere il passo a causa dei limiti di memoria. <strong>DISKANN</strong> offre un approccio basato su disco che affronta queste sfide mantenendo un’elevata precisione e velocità di ricerca quando la dimensione del set di dati supera la RAM disponibile.</p>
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
    </button></h2><p><strong>DISKANN</strong> combina due tecniche chiave per una ricerca vettoriale efficiente:</p>
<ul>
<li><p><strong>Vamana Graph</strong> – Un indice <strong>basato su disco</strong> e <strong>su grafi</strong> che collega i punti dati (o vettori) per una navigazione efficiente durante la ricerca.</p></li>
<li><p><strong>Quantizzazione del prodotto (PQ)</strong> – Un metodo di compressione <strong>in memoria</strong> che riduce le dimensioni dei vettori, consentendo rapidi calcoli approssimativi della distanza tra i vettori.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Costruzione dell’indice<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Grafo Vamana</h4><p>Il grafico Vamana è fondamentale per la strategia basata su disco di DISKANN. È in grado di gestire set di dati molto grandi poiché non deve risiedere interamente in memoria né durante né dopo la costruzione.</p>
<p>La figura seguente mostra come viene costruito un grafico Vamana.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Connessioni casuali iniziali:</strong> ogni punto dati (vettore) è rappresentato come un nodo nel grafo. Questi nodi sono inizialmente collegati in modo casuale, formando una rete densa. In genere, un nodo parte con circa 500 archi (o connessioni) per garantire un'ampia connettività.</p></li>
<li><p><strong>Ottimizzazione per l’efficienza:</strong> il grafo casuale iniziale viene sottoposto a un processo di ottimizzazione per renderlo più efficiente nella ricerca. Ciò comporta due passaggi chiave:</p>
<ul>
<li><p><strong>Eliminazione degli archi ridondanti:</strong> l’algoritmo scarta le connessioni non necessarie in base alle distanze tra i nodi. Questa fase dà priorità agli archi di qualità superiore.</p>
<p>Il parametro ` <code translate="no">max_degree</code> ` limita il numero massimo di archi per nodo. Un valore più alto di ` <code translate="no">max_degree</code> ` produce un grafo più denso, che potenzialmente consente di trovare vicini più rilevanti (maggiore recall), ma aumenta anche l’utilizzo di memoria e il tempo di ricerca.</p></li>
<li><p><strong>Aggiunta di scorciatoie strategiche:</strong> Vamana introduce archi a lungo raggio, che collegano punti dati distanti tra loro nello spazio vettoriale. Queste scorciatoie consentono alle ricerche di spostarsi rapidamente attraverso il grafo, aggirando i nodi intermedi e velocizzando significativamente la navigazione.</p>
<p>Il parametro ` <code translate="no">search_list_size</code> ` determina l’ampiezza del processo di raffinamento del grafo. Un valore più alto di ` <code translate="no">search_list_size</code> ` estende la ricerca dei vicini durante la costruzione e può migliorare l’accuratezza finale, ma aumenta il tempo di creazione dell’indice.</p></li>
</ul></li>
</ol>
<p>Per ulteriori informazioni sulla regolazione dei parametri, consultare <a href="/docs/it/diskann.md#DISKANN-params">i parametri</a> di <a href="/docs/it/diskann.md#DISKANN-params">DISKANN</a>.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>DISKANN utilizza <strong>PQ</strong> per comprimere vettori ad alta dimensionalità in rappresentazioni più piccole (<strong>codici PQ</strong>), che vengono memorizzate in memoria per rapidi calcoli approssimativi della distanza.</p>
<p>Il parametro ` <code translate="no">pq_code_budget_gb_ratio</code> ` gestisce lo spazio di memoria dedicato alla memorizzazione di questi codici PQ. Rappresenta un rapporto tra la dimensione totale dei vettori (in gigabyte) e lo spazio allocato per la memorizzazione dei codici PQ. È possibile calcolare il budget effettivo per i codici PQ (in gigabyte) con questa formula:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>dove:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> è la dimensione totale dei vettori (in gigabyte).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> è un rapporto definito dall’utente, che rappresenta la frazione della dimensione totale dei dati riservata ai codici PQ. Questo parametro consente di trovare un compromesso tra precisione di ricerca e risorse di memoria. Per ulteriori informazioni sulla regolazione dei parametri, consultare <a href="/docs/it/diskann.md#Configure-DISKANN">le configurazioni DISKANN</a>.</p></li>
</ul>
<p>Per i dettagli tecnici sul metodo PQ sottostante, consultare <a href="/docs/it/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h3 id="Search-process" class="common-anchor-header">Processo di ricerca<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Una volta costruito l’indice (il grafo di Vamana su disco e i codici PQ in memoria), DISKANN esegue le ricerche ANN come segue:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Query e punto di ingresso:</strong> viene fornito un vettore di query per individuare i suoi vicini più prossimi. DISKANN parte da un punto di ingresso selezionato nel grafo di Vamana, spesso un nodo vicino al centroide globale del set di dati. Il centroide globale rappresenta la media di tutti i vettori, il che aiuta a minimizzare la distanza di percorrenza attraverso il grafo per trovare i vicini desiderati.</p></li>
<li><p><strong>Esplorazione del vicinato:</strong> l’algoritmo raccoglie potenziali vicini candidati (cerchi in rosso nella figura) dagli archi del nodo corrente, sfruttando i codici PQ in memoria per approssimare le distanze tra questi candidati e il vettore di query. Questi potenziali vicini candidati sono i nodi direttamente collegati al punto di ingresso selezionato tramite archi nel grafo di Vamana.</p></li>
<li><p><strong>Selezione dei nodi per un calcolo accurato della distanza:</strong> dai risultati approssimativi, viene selezionato un sottoinsieme dei vicini più promettenti (cerchi in verde nella figura) per valutazioni precise della distanza utilizzando i loro vettori originali non compressi. Ciò richiede la lettura dei dati dal disco, operazione che può richiedere molto tempo. DISKANN utilizza due parametri per controllare questo delicato equilibrio tra accuratezza e velocità:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Un rapporto che controlla l’ampiezza della ricerca, determinando quanti vicini candidati vengono selezionati in parallelo per esplorare i loro vicini. Un valore maggiore di <code translate="no">beam_width_ratio</code> comporta un’esplorazione più ampia, che può portare a una maggiore precisione ma aumenta anche il costo computazionale e l’I/O del disco. L’ampiezza del fascio, ovvero il numero di nodi selezionati, è determinata utilizzando la formula: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: La percentuale di memoria allocata per la memorizzazione nella cache dei dati su disco a cui si accede frequentemente. Questa memorizzazione nella cache contribuisce a ridurre al minimo l’I/O del disco, rendendo più veloci le ricerche ripetute poiché i dati sono già presenti in memoria.</p></li>
</ul>
<p>Per ulteriori informazioni sulla messa a punto dei parametri, consultare <a href="/docs/it/diskann.md#Configure-DISKANN">le configurazioni</a> di <a href="/docs/it/diskann.md#Configure-DISKANN">DISKANN</a>.</p></li>
<li><p><strong>Esplorazione iterativa:</strong> la ricerca affina in modo iterativo l’insieme dei candidati, eseguendo ripetutamente valutazioni approssimative (utilizzando PQ) seguite da verifiche precise (utilizzando i vettori originali dal disco) fino a quando non viene trovato un numero sufficiente di vicini.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Abilitare DISKANN in Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Per impostazione predefinita, <strong>DISKANN</strong> è disabilitato in Milvus per dare priorità alla velocità degli indici in memoria per i set di dati che rientrano comodamente nella RAM. Tuttavia, se si lavora con set di dati di grandi dimensioni o si desidera sfruttare la scalabilità e l’ottimizzazione SSD <strong>di DISKANN</strong>, è possibile abilitarlo facilmente.</p>
<p>Ecco come abilitare DISKANN in Milvus:</p>
<ol>
<li><p><strong>Aggiornare il file di configurazione di Milvus</strong></p>
<ol>
<li><p>Individuare il file di configurazione di Milvus<strong>.</strong> (Per i dettagli su come individuare questo file, consultare la documentazione di Milvus relativa alla configurazione.)</p></li>
<li><p>Individuare il parametro ` <code translate="no">queryNode.enableDisk</code> ` e impostare il suo valore su ` <code translate="no">true</code>`:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Ottimizzare lo storage per DISKANN</strong></p></li>
</ol>
<p>Per garantire le migliori prestazioni con DISKANN, si consiglia di archiviare i dati di Milvus su un SSD NVMe veloce. Ecco come procedere sia per le distribuzioni Milvus Standalone che per quelle in cluster:</p>
<ul>
<li><p><strong>Milvus Standalone</strong></p>
<ul>
<li><p>Montare la directory dei dati di Milvus su un SSD NVMe all’interno del container di Milvus. È possibile farlo nel file <code translate="no">docker-compose.yml</code> o utilizzando altri strumenti di gestione dei container.</p></li>
<li><p>Ad esempio, se l’SSD NVMe è montato su <code translate="no">/mnt/nvme</code>, si dovrebbe aggiornare la sezione <code translate="no">volumes</code>del file <code translate="no">docker-compose.yml</code> come segue:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Cluster Milvus</strong></p>
<ul>
<li><p>Montare la directory dei dati di Milvus su un SSD NVMe sia nel container QueryNode che in quello IndexNode. È possibile ottenere questo risultato tramite la configurazione di orchestrazione dei container.</p></li>
<li><p>Montando i dati su un SSD NVMe in entrambi i tipi di nodo, si garantiscono velocità di lettura e scrittura elevate sia per le operazioni di ricerca che per quelle di indicizzazione.</p></li>
</ul></li>
</ul>
<p>Una volta apportate queste modifiche, riavvia l’istanza di Milvus affinché le impostazioni abbiano effetto. Ora Milvus sfrutterà le funzionalità di DISKANN per gestire grandi set di dati, garantendo una ricerca vettoriale efficiente e scalabile.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Configurazione di DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>I parametri relativi a DISKANN possono essere configurati solo tramite il file di configurazione di Milvus (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Per i dettagli sulle descrizioni dei parametri, consultare <a href="/docs/it/diskann.md#DISKANN-params">i parametri DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">Parametri di DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>La messa a punto dei parametri di DISKANN consente di adattarne il comportamento al proprio set di dati specifico e al carico di lavoro di ricerca, trovando il giusto equilibrio tra velocità, precisione e utilizzo della memoria.</p>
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
    </button></h3><p>Questi parametri influenzano il modo in cui viene costruito l’indice DISKANN. La loro regolazione può influire sulle dimensioni dell’indice, sul tempo di costruzione e sulla qualità della ricerca.</p>
<div class="alert note">
<p>Tutti i parametri di creazione dell’indice elencati di seguito possono essere configurati esclusivamente tramite il file di configurazione di Milvus (<code translate="no">milvus.yaml</code>)</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento per l’ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Controlla il numero massimo di connessioni (spigoli) che ogni punto dati può avere nel grafico Vamana.</p></td>
     <td><p><strong>Tipo</strong>: Intero
 <strong>Intervallo</strong>: [1, 512]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">56</code></p></td>
     <td><p>Valori più alti creano grafici più densi, aumentando potenzialmente il recall (trovando risultati più rilevanti) ma aumentando anche l’utilizzo di memoria e il tempo di costruzione. 
 Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Durante la costruzione dell’indice, questo parametro definisce la dimensione del pool di candidati utilizzato nella ricerca dei vicini più prossimi per ciascun nodo. Per ogni nodo aggiunto al grafo, l’algoritmo mantiene un elenco dei migliori candidati <code translate="no">search_list_size</code> individuati fino a quel momento. La ricerca dei vicini si interrompe quando questo elenco non può più essere migliorato. Da questo insieme finale di candidati, vengono selezionati i primi <code translate="no">max_degree</code> nodi per formare gli archi finali.</p></td>
     <td><p><strong>Tipo</strong>: Intero
 <strong>Intervallo</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">100</code></p></td>
     <td><p>Un valore maggiore di <code translate="no">search_list_size</code> aumenta la probabilità di trovare i veri vicini più prossimi per ciascun nodo, il che può portare a un grafo di qualità superiore e a migliori prestazioni di ricerca (recall). Tuttavia, ciò comporta un tempo di creazione dell’indice significativamente più lungo. Dovrebbe sempre essere impostato su un valore maggiore o uguale a <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Controlla la quantità di memoria allocata per la memorizzazione nella cache delle parti del grafo a cui si accede frequentemente durante la costruzione dell’indice.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervallo</strong>: [0,0; 0,3)</p>
<p><strong>Valore predefinito</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Un valore più alto alloca più memoria per la cache, riducendo significativamente l’I/O su disco ma consumando più memoria di sistema. Un valore più basso utilizza meno memoria per la cache, aumentando potenzialmente la necessità di accedere al disco.
 Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [0,0; 0,3).</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Controlla la dimensione dei codici PQ (rappresentazioni compresse dei punti dati) rispetto alla dimensione dei dati non compressi.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervallo</strong>: (0,0; 0,25]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Un rapporto più elevato porta a risultati di ricerca più accurati, allocando una proporzione maggiore di memoria ai codici PQ, memorizzando così più informazioni sui vettori originali. Tuttavia, ciò richiede più memoria, limitando la capacità di gestire set di dati di grandi dimensioni.
 Un rapporto più basso riduce l’utilizzo di memoria ma potenzialmente sacrifica la precisione, poiché i codici PQ più piccoli conservano meno informazioni. Questo approccio è adatto a scenari in cui i vincoli di memoria sono un problema, consentendo potenzialmente l’indicizzazione di set di dati più grandi.</p>
<p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: (0,0625; 0,25]</p></td>
   </tr>
</table>
<h3 id="Index-specific-search-params" class="common-anchor-header">Parametri di ricerca specifici per l’indice<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Questi parametri influenzano il modo in cui DISKANN esegue le ricerche. La loro regolazione può influire sulla velocità di ricerca, sulla latenza e sull’utilizzo delle risorse.</p>
<div class="alert note">
<p>L'<code translate="no">BeamWidthRatio</code> e nell'elenco sottostante può essere configurato solo tramite il file di configurazione di Milvus (<code translate="no">milvus.yaml</code>)</p>
<p>I <code translate="no">search_list</code> i nell’elenco sottostante possono essere configurati esclusivamente nei parametri di ricerca dell’SDK.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Controlla il grado di parallelismo durante la ricerca determinando il numero massimo di richieste di I/O su disco in parallelo in relazione al numero di core della CPU disponibili.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervallo</strong>: [1, max(128 / numero di CPU, 16)]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Valori più alti aumentano il parallelismo, il che può velocizzare la ricerca su sistemi dotati di CPU potenti e SSD. Tuttavia, impostare un valore troppo alto potrebbe causare un'eccessiva contesa delle risorse.
 Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [1,0; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Durante un’operazione di ricerca, questo parametro determina la dimensione del pool di candidati che l’algoritmo mantiene mentre attraversa il grafo. Un valore più elevato aumenta le probabilità di trovare i veri vicini più prossimi (recall più elevato), ma aumenta anche la latenza della ricerca.</p></td>
     <td><p><strong>Tipo</strong>: Intero
 <strong>Intervallo</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">100</code></p></td>
     <td><p>Per un buon equilibrio tra prestazioni e precisione, si consiglia di impostare questo valore pari o leggermente superiore al numero di risultati che si desidera recuperare (top_k).</p></td>
   </tr>
</table>
