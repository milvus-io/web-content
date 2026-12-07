---
id: knowhere.md
summary: Scopri Knowhere su Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>Questo argomento presenta Knowhere, il motore di esecuzione vettoriale principale di Milvus.</p>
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
    </button></h2><p>Knowhere è il motore di esecuzione vettoriale principale di Milvus, che integra diverse librerie di ricerca per similarità vettoriale, tra cui <a href="https://github.com/facebookresearch/faiss">Faiss</a>, <a href="https://github.com/nmslib/hnswlib">Hnswlib</a> e <a href="https://github.com/spotify/annoy">Annoy</a>. Knowhere è inoltre progettato per supportare il calcolo eterogeneo. Controlla su quale hardware (CPU o GPU) eseguire la creazione degli indici e le richieste di ricerca. È da qui che deriva il nome Knowhere: "sapere dove" eseguire le operazioni. Nelle versioni future saranno supportati ulteriori tipi di hardware, tra cui DPU e TPU.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">Knowhere nell’architettura di Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>La figura seguente illustra la posizione di Knowhere nell’architettura di Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>Il livello più in basso è costituito dall’hardware di sistema. Al di sopra di questo si trovano le librerie di indicizzazione di terze parti. Al livello superiore, Knowhere interagisce con il nodo di indicizzazione e il nodo di query tramite CGO, che consente ai pacchetti Go di richiamare codice C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Vantaggi di Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>Di seguito sono riportati i vantaggi di Knowhere rispetto a Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Supporto per BitsetView</h4><p>Milvus introduce un meccanismo basato sui bitset per realizzare la “cancellazione soft”. Un vettore sottoposto a cancellazione soft continua a esistere nel database, ma non verrà preso in considerazione durante una ricerca di similarità vettoriale o una query.</p>
<p>Ogni bit in un bitset corrisponde a un vettore indicizzato. Se un vettore è contrassegnato come “1” nel bitset, significa che tale vettore è stato sottoposto a cancellazione soft e non verrà preso in considerazione durante una ricerca vettoriale. Il parametro bitset viene applicato a tutte le API di interrogazione dell’indice Faiss esposte in Knowhere, inclusi gli indici CPU e GPU.</p>
<p>Per ulteriori informazioni sul meccanismo del bitset, consultare la pagina dedicata <a href="/docs/it/bitset.md">al bitset</a>.</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Supporto di più metriche di similarità per l’indicizzazione dei vettori binari</h4><p>Knowhere supporta <a href="/docs/it/metric.md#HAMMING-distance">Hamming</a>, <a href="/docs/it/metric.md#JACCARD-distance">Jaccard</a>, Tanimoto, Superstructure e Substructure. Jaccard e Tanimoto possono essere utilizzati per misurare la somiglianza tra due insiemi di campioni, mentre Superstructure e Substructure possono essere utilizzati per misurare la somiglianza delle strutture chimiche.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Supporto per il set di istruzioni AVX512</h4><p>Oltre ad <a href="https://en.wikipedia.org/wiki/AArch64">AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> e <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a>, i set di istruzioni già supportati da Faiss, Knowhere supporta anche <a href="https://en.wikipedia.org/wiki/AVX-512">AVX512</a>, che può <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">migliorare le prestazioni della creazione di indici e delle query dal 20% al 30%</a> rispetto ad AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Selezione automatica delle istruzioni SIMD</h4><p>Knowhere supporta l’invocazione automatica delle istruzioni SIMD appropriate (ad es. SIMD SSE, AVX, AVX2 e AVX512) su qualsiasi processore CPU (sia su piattaforme on-premise che su cloud), in modo che gli utenti non debbano specificare manualmente il flag SIMD (ad es. “-msse4”) durante la compilazione.</p>
<p>Knowhere è stato realizzato rifattorizzando il codice sorgente di Faiss. Le funzioni comuni (ad es. il calcolo della similarità) che si basano sulle accelerazioni SIMD sono state estraute. Successivamente, per ciascuna funzione, vengono implementate quattro versioni (ovvero SSE, AVX, AVX2, AVX512) e ciascuna viene inserita in un file sorgente separato. I file sorgente vengono quindi compilati individualmente con il flag SIMD corrispondente. Pertanto, in fase di esecuzione, Knowhere può scegliere automaticamente le istruzioni SIMD più adatte in base ai flag attuali della CPU e quindi collegare i puntatori di funzione corretti tramite hooking.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Altre ottimizzazioni delle prestazioni</h4><p>Leggi <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">Milvus: un sistema di gestione dei dati vettoriali appositamente progettato</a> per ulteriori informazioni sull’ottimizzazione delle prestazioni di Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Struttura del codice di Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>Il calcolo in Milvus prevede principalmente operazioni vettoriali e scalari. Knowhere gestisce esclusivamente le operazioni relative all’indicizzazione vettoriale.</p>
<p>Un indice è una struttura dati indipendente dai dati vettoriali originali. Generalmente, l’indicizzazione richiede quattro fasi: creazione di un indice, addestramento dei dati, inserimento dei dati e costruzione dell’indice. In alcune applicazioni di IA, l’addestramento dei set di dati è separato dalla ricerca vettoriale. I dati provenienti dai set di dati vengono prima addestrati e poi inseriti in un database vettoriale come Milvus per la ricerca per similarità. Ad esempio, i set di dati aperti sift1M e sift1B distinguono i dati destinati all’addestramento da quelli destinati al test.</p>
<p>Tuttavia, in Knowhere, i dati per l’addestramento e quelli per la ricerca sono gli stessi. Knowhere addestra tutti i dati in un <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">segmento</a>, quindi inserisce tutti i dati addestrati e costruisce un indice per essi.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: classe base</h4><p><code translate="no">DataObj</code> è la classe base di tutte le strutture dati in Knowhere. ` <code translate="no">Size()</code> ` è l’unico metodo virtuale in ` <code translate="no">DataObj</code>`. La classe `Index` eredita da ` <code translate="no">DataObj</code> ` con un campo denominato "size_". La classe `Index` dispone inoltre di due metodi virtuali: ` <code translate="no">Serialize()</code> ` e ` <code translate="no">Load()</code>`. La classe ` <code translate="no">VecIndex</code> `, derivata da ` <code translate="no">Index</code> `, è la classe base virtuale per tutti gli indici vettoriali. ` <code translate="no">VecIndex</code> ` fornisce metodi quali ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` e ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>classe base</span>
  
 </span></p>
<p>Alcuni altri tipi di indice sono elencati a destra nella figura sopra.</p>
<ul>
<li><p>L'indice Faiss ha due classi base: <code translate="no">FaissBaseIndex</code> per tutti gli indici su vettori in virgola mobile e <code translate="no">FaissBaseBinaryIndex</code> per tutti gli indici su vettori binari.</p></li>
<li><p><code translate="no">GPUIndex</code> è la classe base per tutti gli indici Faiss per GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> è la classe base per tutti gli indici sviluppati internamente. Dato che in un file di indice vengono memorizzati solo gli ID dei vettori, la dimensione del file per i vettori a 128 dimensioni può essere ridotta di 2 ordini di grandezza.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: ricerca a forza bruta</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>Tecnicamente parlando, <code translate="no">IDMAP</code> non è un indice, ma viene utilizzato per la ricerca a forza bruta. Quando i vettori vengono inseriti nel database, non sono necessari né l’addestramento dei dati né la creazione di indici. Le ricerche verranno condotte direttamente sui dati vettoriali inseriti.</p>
<p>Tuttavia, per garantire la coerenza del codice, <code translate="no">IDMAP</code> eredita anche dalla classe <code translate="no">VecIndex</code> con tutte le sue interfacce virtuali. L’utilizzo di <code translate="no">IDMAP</code> è identico a quello degli altri indici.</p>
<h4 id="IVF-indices" class="common-anchor-header">Indici IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Gli indici IVF (file invertito) sono quelli utilizzati più frequentemente. La classe ` <code translate="no">IVF</code> ` deriva da ` <code translate="no">VecIndex</code> ` e ` <code translate="no">FaissBaseIndex</code>`, ed estende ulteriormente ` <code translate="no">IVFSQ</code> ` e ` <code translate="no">IVFPQ</code>`. ` <code translate="no">GPUIVF</code> ` deriva da ` <code translate="no">GPUIndex</code> ` e ` <code translate="no">IVF</code>`. Successivamente, ` <code translate="no">GPUIVF</code> ` estende ulteriormente ` <code translate="no">GPUIVFSQ</code> ` e ` <code translate="no">GPUIVFPQ</code>`.</p>
<p><code translate="no">IVFSQHybrid</code> Si tratta di un indice ibrido sviluppato internamente. Un quantizzatore grossolano viene eseguito sulla GPU, mentre la ricerca nel bucket avviene sulla CPU. Questo tipo di indice è in grado di ridurre il numero di copie di memoria tra CPU e GPU sfruttando la potenza di calcolo della GPU. <code translate="no">IVFSQHybrid</code> presenta lo stesso tasso di richiamo di <code translate="no">GPUIVFSQ</code>, ma offre prestazioni migliori.</p>
<p>La struttura della classe base per gli indici binari è relativamente più semplice. <code translate="no">BinaryIDMAP</code> e <code translate="no">BinaryIVF</code> derivano da <code translate="no">FaissBaseBinaryIndex</code> e <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Indici di terze parti</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>Indici di terze parti</span>
  
 </span></p>
<p>Attualmente, oltre a Faiss, sono supportati solo due tipi di indici di terze parti: l’indice basato su albero <code translate="no">Annoy</code> e l’indice basato su grafo <code translate="no">HNSW</code>. Questi due indici di terze parti, comuni e di uso frequente, derivano entrambi da <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Aggiunta di indici a Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Se si desidera aggiungere nuovi indici a Knowhere, è possibile innanzitutto fare riferimento agli indici esistenti:</p>
<ul>
<li><p>Per aggiungere indici basati sulla quantizzazione, consultare <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Per aggiungere indici basati su grafi, consultare <code translate="no">HNSW</code>.</p></li>
<li><p>Per aggiungere indici basati su alberi, consultare <code translate="no">Annoy</code>.</p></li>
</ul>
<p>Dopo aver consultato l'indice esistente, puoi seguire i passaggi riportati di seguito per aggiungere un nuovo indice a Knowhere.</p>
<ol>
<li><p>Aggiungere il nome del nuovo indice nel file <code translate="no">IndexEnum</code>. Il tipo di dati è stringa.</p></li>
<li><p>Aggiungere un controllo di validazione dei dati sul nuovo indice nel file <code translate="no">ConfAdapter.cpp</code>. Il controllo di validazione serve principalmente a verificare i parametri per l’addestramento dei dati e le query.</p></li>
<li><p>Creare un nuovo file per il nuovo indice. La classe base del nuovo indice deve includere ` <code translate="no">VecIndex</code>` e l’interfaccia virtuale necessaria ` <code translate="no">VecIndex</code>`.</p></li>
<li><p>Aggiungere la logica di creazione dell’indice per il nuovo indice in <code translate="no">VecIndexFactory::CreateVecIndex()</code>.</p></li>
<li><p>Aggiungere un test unitario nella directory <code translate="no">unittest</code>.</p></li>
</ol>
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
    </button></h2><p>Dopo aver appreso come funziona Knowhere in Milvus, potresti anche voler:</p>
<ul>
<li><p>Scoprire <a href="/docs/it/index.md">i vari tipi di indici supportati da Milvus</a>.</p></li>
<li><p>Scoprire <a href="/docs/it/bitset.md">il meccanismo dei bit set</a>.</p></li>
<li><p>Comprendere <a href="/docs/it/data_processing.md">come vengono elaborati i dati</a> in Milvus.</p></li>
</ul>
