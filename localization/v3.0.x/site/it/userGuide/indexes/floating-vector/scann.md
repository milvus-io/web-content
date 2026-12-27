---
id: scann.md
title: SCANN
summary: >-
  Basato sulla libreria ScaNN di Google, l'indice SCANN di Milvus è progettato
  per affrontare le sfide legate alla scalabilità della ricerca di similarità
  vettoriale, raggiungendo un equilibrio tra velocità e precisione, anche su set
  di dati di grandi dimensioni che tradizionalmente rappresenterebbero una sfida
  per la maggior parte degli algoritmi di ricerca.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Basato sulla libreria <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> di Google, l’indice “ <code translate="no">SCANN</code> ” di Milvus è progettato per affrontare le sfide legate alla scalabilità della ricerca di similarità vettoriale, raggiungendo un equilibrio tra velocità e precisione, anche su set di dati di grandi dimensioni che tradizionalmente rappresenterebbero una sfida per la maggior parte degli algoritmi di ricerca.</p>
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
    </button></h2><p>ScaNN è stato sviluppato per risolvere una delle maggiori sfide nella ricerca vettoriale: individuare in modo efficiente i vettori più rilevanti in spazi ad alta dimensionalità, anche man mano che i set di dati diventano più grandi e complessi. La sua architettura suddivide il processo di ricerca vettoriale in fasi distinte:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Partizionamento</strong>: divide il set di dati in cluster. Questo metodo restringe lo spazio di ricerca concentrandosi solo su sottoinsiemi di dati rilevanti invece di scansionare l’intero set di dati, risparmiando tempo e risorse di elaborazione. ScaNN utilizza spesso algoritmi di clustering, come <a href="https://zilliz.com/blog/k-means-clustering">k-means</a>, per identificare i cluster, il che gli consente di eseguire ricerche di similarità in modo più efficiente.</p></li>
<li><p><strong>Quantizzazione</strong>: dopo la partizionatura, ScaNN applica un processo di quantizzazione noto come <a href="https://arxiv.org/abs/1908.10396">quantizzazione vettoriale anisotropica</a>. La quantizzazione tradizionale punta a minimizzare la distanza complessiva tra i vettori originali e quelli compressi, il che non è l’ideale per attività come <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">la ricerca del prodotto interno massimo (MIPS)</a>, in cui la somiglianza è determinata dal prodotto interno dei vettori piuttosto che dalla distanza diretta. La quantizzazione anisotropica, invece, dà priorità alla conservazione delle componenti parallele tra i vettori, ovvero le parti più importanti per il calcolo accurato dei prodotti interni. Questo approccio consente a ScaNN di mantenere un’elevata accuratezza MIPS allineando accuratamente i vettori compressi con la query, consentendo ricerche di similarità più veloci e precise.</p></li>
<li><p><strong>Riqualificazione</strong>: la fase di riqualificazione è il passo finale, in cui ScaNN perfeziona i risultati della ricerca ottenuti nelle fasi di partizionamento e quantizzazione. Questa riqualificazione applica calcoli precisi del prodotto interno ai vettori candidati principali, garantendo che i risultati finali siano altamente accurati. La ri-classificazione è fondamentale nei motori di raccomandazione ad alta velocità o nelle applicazioni di ricerca di immagini, dove il filtraggio e il clustering iniziali fungono da livello di approssimazione, mentre la fase finale garantisce che all’utente vengano restituiti solo i risultati più rilevanti.</p></li>
</ol>
<p>Le prestazioni di <code translate="no">SCANN</code> sono controllate da due parametri chiave che consentono di ottimizzare l’equilibrio tra velocità e precisione:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Controlla se i dati vettoriali originali vengono memorizzati insieme alle rappresentazioni quantizzate. Abilitando questo parametro si migliora la precisione durante il re-ranking, ma aumentano i requisiti di archiviazione.</p></li>
<li><p><code translate="no">reorder_k</code>: Determina il numero di candidati da perfezionare durante la fase finale di riordino. Valori più elevati migliorano la precisione ma aumentano la latenza della ricerca.</p></li>
</ul>
<p>Per indicazioni dettagliate su come ottimizzare questi parametri per il proprio caso d’uso specifico, consultare <a href="/docs/it/scann.md#Index-params">Parametri dell’indice</a>.</p>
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
    </button></h2><p>Per creare un indice " <code translate="no">SCANN</code> " su un campo vettoriale in Milvus, utilizzare il metodo ` <code translate="no">add_index()</code> `, specificando ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` e i parametri aggiuntivi per l’indice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In questa configurazione:</p>
<ul>
<li><p><code translate="no">index_type</code>: Il tipo di indice da creare. In questo esempio, impostare il valore su ` <code translate="no">SCANN</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Il metodo utilizzato per calcolare la distanza tra i vettori. I valori supportati includono <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Per ulteriori dettagli, consultare <a href="/docs/it/metric.md">Tipi di metrica</a>.</p></li>
<li><p><code translate="no">params</code>: Opzioni di configurazione aggiuntive per la creazione dell’indice.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Indica se memorizzare i dati vettoriali originali insieme alla rappresentazione quantizzata.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di creazione disponibili per l’indice <code translate="no">SCANN</code>, consultare <a href="/docs/it/scann.md#Index-building-params">Parametri di creazione dell’indice</a>.</p></li>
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
    </button></h2><p>Una volta creato l'indice e inserite le entità, è possibile eseguire ricerche di similarità sull'indice.</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;params&quot;</span>: {
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">10</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>In questa configurazione:</p>
<ul>
<li><p><code translate="no">params</code>: Opzioni di configurazione aggiuntive per la ricerca sull’indice.</p>
<ul>
<li><code translate="no">reorder_k</code>: Numero di candidati da restringere durante la fase di riclassificazione.</li>
<li><code translate="no">nprobe</code>: Numero di cluster da cercare.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di ricerca disponibili per l'indice " <code translate="no">SCANN</code> ", consultare <a href="/docs/it/scann.md#Index-specific-search-params">Parametri di ricerca specifici dell'indice</a>.</p></li>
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
    </button></h3><p>La tabella seguente elenca i parametri che è possibile configurare in <code translate="no">params</code> durante <a href="/docs/it/scann.md#Build-index">la creazione di un indice</a>.</p>
<table>
   <tr>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Numero di unità di cluster</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Un valore più alto <em>di nlist</em> aumenta l'efficienza del pruning e in genere accelera la ricerca grossolana, ma le partizioni possono diventare troppo piccole, il che potrebbe ridurre il recall; un valore più basso <em>di nlist</em> analizza cluster più grandi, migliorando il recall ma rallentando la ricerca.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Indica se utilizzare SuperKMeans, un'implementazione ottimizzata di k-means, per addestrare il quantizzatore approssimativo basato su IVF che crea le partizioni <code translate="no">nlist</code> durante la creazione dell'indice.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Intervallo</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valore predefinito</strong>: <code translate="no">true</code></p></td>
     <td><p>Nella maggior parte dei casi, mantenere il valore predefinito <code translate="no">true</code>. Quando la dimensione del vettore è inferiore a 32, la creazione dell’indice ricorre automaticamente al clustering k-means standard indipendentemente da questa impostazione.</p><p>Impostare il valore su <code translate="no">false</code> solo se è necessario riprodurre il comportamento di addestramento delle versioni precedenti di Milvus o se si riscontrano problemi di addestramento con l’impostazione predefinita.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Indica se memorizzare i dati vettoriali originali insieme alla rappresentazione quantizzata. Se abilitata, questa opzione consente calcoli di similarità più accurati durante la fase di riordino, utilizzando i vettori originali anziché approssimazioni quantizzate.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Intervallo</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valore predefinito</strong>: <code translate="no">true</code></p></td>
     <td><p>Impostare su <code translate="no">true</code> per <strong>una maggiore precisione di ricerca</strong> e quando lo spazio di archiviazione non è una preoccupazione primaria. I dati vettoriali originali consentono calcoli di similarità più precisi durante il re-ranking.</p><p>Impostare su <code translate="no">false</code> per <strong>ridurre il sovraccarico di archiviazione</strong> e l’utilizzo della memoria, specialmente per set di dati di grandi dimensioni. Tuttavia, ciò potrebbe comportare una precisione di ricerca leggermente inferiore, poiché la fase di riordino utilizzerà vettori quantizzati.</p><p><strong>Consigliato</strong>: utilizzare " <code translate="no">true</code> " per le applicazioni di produzione in cui la precisione è fondamentale.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>La dimensione di ciascun sottospazio nella fase di quantizzazione. Il numero di sottocuantizzatori è pari alla dimensione del vettore divisa per ` <code translate="no">sub_dim</code>`. La dimensione del vettore (<em>dim</em>) deve essere un multiplo di ` <code translate="no">sub_dim</code>`; in caso contrario, la creazione dell’indice fallisce.</p></td>
     <td><p><strong>Tipo</strong>: Intero</p><p><strong>Intervallo</strong>: [1, 65536]</p><p><strong>Valore predefinito</strong>: <code translate="no">2</code></p></td>
     <td><p>Nella maggior parte dei casi, mantenere il valore predefinito di <code translate="no">2</code>. Un valore maggiore di <code translate="no">sub_dim</code> comporta un numero inferiore di sottocuantizzatori, riducendo così le dimensioni dell’indice e la precisione della ricerca; un valore minore di <code translate="no">sub_dim</code> migliora la granularità della quantizzazione a scapito di un indice più grande e di una ricerca più lenta.</p><p>Assicurarsi che la dimensione del vettore sia un multiplo di <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>Per impostazione predefinita, SCANN addestra il quantizzatore grossolano basato su IVF che crea le partizioni <code translate="no">nlist</code> utilizzando <strong>SuperKMeans</strong>, un’implementazione ottimizzata di k-means (<code translate="no">use_super_kmeans</code> è impostato di default su <code translate="no">true</code>). Quando la dimensione del vettore è inferiore a 32, la creazione dell’indice ricorre automaticamente al clustering k-means standard. Per disabilitare SuperKMeans, impostare ` <code translate="no">use_super_kmeans</code> ` su ` <code translate="no">false</code> ` nel file di configurazione della creazione dell’indice ` <code translate="no">params</code>`.</p>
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
    </button></h3><p>La tabella seguente elenca i parametri configurabili in <code translate="no">search_params.params</code> durante <a href="/docs/it/scann.md#Search-on-index">la ricerca sull’indice</a>.</p>
<table>
   <tr>
     <th><p>Parametro</p></th>
     <th><p>Descrizione</p></th>
     <th><p>Intervallo di valori</p></th>
     <th><p>Suggerimento di ottimizzazione</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Controlla il numero di vettori candidati che vengono perfezionati durante la fase di riclassificazione. Questo parametro determina quanti dei migliori candidati, provenienti dalle fasi iniziali di partizionamento e quantizzazione, vengono rivalutati utilizzando calcoli di similarità più precisi. Se non viene impostato, <code translate="no">reorder_k</code> imposta per impostazione predefinita <em>il limite</em> (il numero di risultati TopK richiesti).</p></td>
     <td><p><strong>Tipo</strong>: Intero</p><p><strong>Intervallo</strong>: [1, <em>int_max</em>]</p><p><strong>Valore predefinito</strong>: <em>limite</em></p></td>
     <td><p>Un valore più elevato di ` <code translate="no">reorder_k</code> ` comporta generalmente <strong>una maggiore precisione della ricerca</strong>, poiché durante la fase finale di affinamento vengono presi in considerazione più candidati. Tuttavia, ciò <strong>aumenta</strong> anche <strong>il tempo di ricerca</strong> a causa del carico di calcolo aggiuntivo.</p><p>Il suo valore deve essere maggiore o uguale a <em>limit</em>; in caso contrario, la ricerca restituisce un errore.</p><p>Si consiglia di aumentare il valore di ` <code translate="no">reorder_k</code> ` quando è fondamentale ottenere un recall elevato e la velocità di ricerca è meno importante. Un buon punto di partenza è un valore compreso tra 2 e 5 volte l'<code translate="no">limit</code> e desiderato (numero di risultati TopK da restituire).</p><p>Si consiglia di ridurre il valore di ` <code translate="no">reorder_k</code> ` per dare priorità a ricerche più veloci, specialmente in scenari in cui è accettabile una leggera riduzione dell’accuratezza.</p><p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [<em>limite</em>, <em>limite</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>Il numero di cluster in cui cercare i candidati.</p></td>
     <td><p><strong>Tipo</strong>: Intero</p><p><strong>Intervallo</strong>: [1, <em>nlist</em>]</p><p><strong>Valore predefinito</strong>: <code translate="no">8</code></p></td>
     <td><p>Valori più alti consentono di cercare in un numero maggiore di cluster, migliorando il recall grazie all'ampliamento dell'ambito di ricerca, ma a costo di una maggiore latenza della query.</p><p>Impostare <code translate="no">nprobe</code> in modo proporzionale a <code translate="no">nlist</code> per bilanciare velocità e precisione.</p><p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [1, nlist].</p></td>
   </tr>
</table>
