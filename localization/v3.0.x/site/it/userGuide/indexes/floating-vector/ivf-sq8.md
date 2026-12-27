---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  L'indice IVF_SQ8 è un algoritmo di indicizzazione basato sulla quantizzazione,
  progettato per affrontare le sfide poste dalle ricerche di similarità su larga
  scala. Questo tipo di indice consente di effettuare ricerche più veloci con un
  impiego di memoria notevolmente inferiore rispetto ai metodi di ricerca
  esaustiva.
---
<h1 id="IVFSQ8" class="common-anchor-header">IVF_SQ8<button data-href="#IVFSQ8" class="anchor-icon" translate="no">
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
    </button></h1><p>L'indice <strong>IVF_SQ8</strong> è un algoritmo di indicizzazione <strong>basato sulla quantizzazione</strong> progettato per affrontare le sfide poste dalle ricerche di similarità su larga scala. Questo tipo di indice consente ricerche più veloci con un ingombro di memoria molto inferiore rispetto ai metodi di ricerca esaustiva.</p>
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
    </button></h2><p>L’indice IVF_SQ8 si basa su due componenti chiave:</p>
<ul>
<li><p><strong>File invertito (IVF)</strong>: organizza i dati in cluster, consentendo all’algoritmo di ricerca di concentrarsi solo sui sottoinsiemi di vettori più rilevanti.</p></li>
<li><p><strong>Quantizzazione scalare (SQ8)</strong>: comprime i vettori in una forma più compatta, riducendo drasticamente l’utilizzo di memoria pur mantenendo una precisione sufficiente per calcoli di similarità rapidi.</p></li>
</ul>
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
    </button></h3><p>L'IVF è come creare un indice in un libro. Invece di scansionare ogni pagina (o, nel nostro caso, ogni vettore), si cercano parole chiave specifiche (cluster) nell'indice per trovare rapidamente le pagine (vettori) rilevanti. Nel nostro scenario, i vettori sono raggruppati in cluster e l’algoritmo effettuerà la ricerca all’interno di alcuni cluster vicini al vettore di query.</p>
<p>Ecco come funziona:</p>
<ol>
<li><p><strong>Raggruppamento:</strong> il set di dati dei vettori viene suddiviso in un numero specificato di cluster, utilizzando un algoritmo di clustering come k-means. Ogni cluster ha un centroide (un vettore rappresentativo del cluster).</p></li>
<li><p><strong>Assegnazione:</strong> ogni vettore viene assegnato al cluster il cui centroide è più vicino ad esso.</p></li>
<li><p><strong>Indice invertito:</strong> viene creato un indice che associa ogni centroide di cluster all’elenco dei vettori assegnati a quel cluster.</p></li>
<li><p><strong>Ricerca:</strong> quando si cercano i vicini più prossimi, l’algoritmo di ricerca confronta il vettore di query con i centri dei cluster e seleziona i cluster più promettenti. La ricerca viene quindi ristretta ai vettori all’interno di quei cluster selezionati.</p></li>
</ol>
<p>Per ulteriori informazioni sui dettagli tecnici, consultare <a href="/docs/it/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="SQ8" class="common-anchor-header">SQ8<button data-href="#SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>La quantizzazione scalare (SQ) è una tecnica utilizzata per ridurre le dimensioni dei vettori ad alta dimensionalità sostituendo i loro valori con rappresentazioni più piccole e compatte. La variante <strong>SQ8</strong> utilizza numeri interi a 8 bit invece dei tipici numeri in virgola mobile a 32 bit per memorizzare ogni valore di dimensione di un vettore. Ciò riduce notevolmente la quantità di memoria necessaria per memorizzare i dati.</p>
<p>Milvus applica la variante a 8 bit per impostazione predefinita. Se la memoria è estremamente limitata, il parametro di creazione dell’indice “ <code translate="no">sq_type</code> ” consente anche di passare alle varianti più leggere “ <code translate="no">SQ6</code> ” o “ <code translate="no">SQ4</code> ”, con un certo costo in termini di precisione. Per i dettagli, consultare <a href="/docs/it/ivf-sq8.md#Index-building-params">“Parametri di creazione dell’indice</a>”.</p>
<p>Ecco come funziona SQ8:</p>
<ol>
<li><p><strong>Identificazione dell’intervallo:</strong> innanzitutto, si identificano i valori minimo e massimo all’interno del vettore. Questo intervallo definisce i limiti per la quantizzazione.</p></li>
<li><p><strong>Normalizzazione:</strong> si normalizzano i valori del vettore in un intervallo compreso tra 0 e 1 utilizzando la formula:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Ciò garantisce che tutti i valori siano mappati proporzionalmente all’interno di un intervallo standardizzato, preparandoli per la compressione.</p></li>
<li><p><strong>Compressione a 8 bit:</strong> moltiplicare il valore normalizzato per 255 (il valore massimo per un intero a 8 bit) e arrotondare il risultato all’intero più vicino. Ciò comprime efficacemente ciascun valore in una rappresentazione a 8 bit.</p></li>
</ol>
<p>Supponiamo di avere un valore di dimensione pari a 1,2, con un valore minimo di -1,7 e un valore massimo di 2,3. La figura seguente mostra come viene applicato SQ8 per convertire un valore float32 in un intero int8.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-sq8.png" alt="Ivf Sq8" class="doc-image" id="ivf-sq8" /> 
   <span>Ivf Sq8</span>
  
 </span></p>
<h3 id="IVF-+-SQ8" class="common-anchor-header">IVF + SQ8<button data-href="#IVF-+-SQ8" class="anchor-icon" translate="no">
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
    </button></h3><p>L’indice IVF_SQ8 combina IVF e SQ8 per eseguire in modo efficiente ricerche di similarità:</p>
<ol>
<li><p><strong>IVF restringe l’ambito di ricerca</strong>: il set di dati viene suddiviso in cluster e, quando viene emessa una query, IVF confronta innanzitutto la query con i centroidi dei cluster, selezionando quelli più rilevanti.</p></li>
<li><p><strong>SQ8 accelera i calcoli di distanza</strong>: all’interno dei cluster selezionati, SQ8 comprime i vettori in interi a 8 bit, riducendo l’utilizzo di memoria e accelerando i calcoli di distanza.</p></li>
</ol>
<p>Utilizzando IVF per focalizzare la ricerca e SQ8 per velocizzare i calcoli, IVF_SQ8 garantisce sia tempi di ricerca rapidi che efficienza nella gestione della memoria.</p>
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
    </button></h2><p>Per creare un indice " <code translate="no">IVF_SQ8</code> " su un campo vettoriale in Milvus, utilizzare il metodo ` <code translate="no">add_index()</code> `, specificando ` <code translate="no">index_type</code>`, ` <code translate="no">metric_type</code>` e i parametri aggiuntivi per l’indice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_SQ8&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;nlist&quot;</span>: <span class="hljs-number">64</span>, <span class="hljs-comment"># Number of clusters to create using the k-means algorithm during index building</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>In questa configurazione:</p>
<ul>
<li><p><code translate="no">index_type</code>: Il tipo di indice da creare. In questo esempio, impostare il valore su ` <code translate="no">IVF_SQ8</code>`.</p></li>
<li><p><code translate="no">metric_type</code>: Il metodo utilizzato per calcolare la distanza tra i vettori. I valori supportati includono <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Per ulteriori dettagli, consultare <a href="/docs/it/metric.md">Tipi di metrica</a>.</p></li>
<li><p><code translate="no">params</code>: Opzioni di configurazione aggiuntive per la creazione dell’indice.</p>
<ul>
<li><code translate="no">nlist</code>: Numero di cluster da creare utilizzando l’algoritmo k-means durante la creazione dell’indice.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di creazione disponibili per l’indice <code translate="no">IVF_SQ8</code>, consultare <a href="/docs/it/ivf-sq8.md#Index-building-params">Parametri di creazione dell’indice</a>.</p></li>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span>, <span class="hljs-comment"># Number of clusters to search for candidates</span>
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
<li><code translate="no">nprobe</code>: Numero di cluster in cui cercare i candidati.</li>
</ul>
<p>Per ulteriori informazioni sui parametri di ricerca disponibili per l'indice <code translate="no">IVF_SQ8</code>, consultare <a href="/docs/it/ivf-sq8.md#Index-specific-search-params">Parametri di ricerca specifici dell'indice</a>.</p></li>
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
    </button></h3><p>La tabella seguente elenca i parametri che è possibile configurare in <code translate="no">params</code> durante <a href="/docs/it/ivf-sq8.md#Build-index">la creazione di un indice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Intero
 <strong>Intervallo</strong>: [1, 65536]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">128</code></p></td>
     <td><p>Valori più elevati di " <code translate="no">nlist</code> " migliorano il recall creando cluster più raffinati, ma aumentano il tempo di creazione dell'indice. Ottimizzare in base alle dimensioni del set di dati e alle risorse disponibili.
 Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>La variante di quantizzazione scalare utilizzata per comprimere i vettori. <code translate="no">SQ8</code> memorizza ogni valore di dimensione come un intero a 8 bit; <code translate="no">SQ6</code> e <code translate="no">SQ4</code> memorizzano codici a 6 e 4 bit per un ingombro di memoria minore a scapito della precisione.</p></td>
     <td><p><strong>Tipo</strong>: Stringa
 <strong>Intervallo</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>Il valore predefinito <code translate="no">SQ8</code> offre un equilibrio tra utilizzo della memoria e precisione.
 Scegliere <code translate="no">SQ6</code> o <code translate="no">SQ4</code> solo quando la pressione sulla memoria è elevata e una piccola perdita di precisione è accettabile.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Un flag booleano che determina se applicare una fase di affinamento durante la ricerca. L’affinamento comporta una nuova classificazione dei risultati iniziali calcolando le distanze esatte tra il vettore di query e i candidati.</p></td>
     <td><p><strong>Tipo</strong>: Booleano
 <strong>Intervallo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">false</code></p></td>
     <td><p>Impostare su <code translate="no">true</code> se è essenziale un’elevata precisione e si può tollerare un tempo di ricerca leggermente più lento. Utilizzare <code translate="no">false</code> se la velocità è una priorità ed è accettabile un leggero compromesso in termini di precisione.</p>
<p>Quando <code translate="no">refine</code> è impostato su <code translate="no">true</code>, è necessario impostare anche <code translate="no">refine_type</code>; in caso contrario, non viene eseguito alcun affinamento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina la precisione dei dati utilizzati durante il processo di affinamento. Questa precisione deve essere superiore a quella dei vettori compressi (come impostato dal parametro <code translate="no">sq_type</code> ). Obbligatorio quando <code translate="no">refine</code> è impostato su <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Stringa
 <strong>Intervallo</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Valore predefinito</strong>: Nessuno</p></td>
     <td><p>Utilizzare <code translate="no">FP32</code> o <code translate="no">FLAT</code> per ottenere la massima precisione a un costo di memoria più elevato, oppure <code translate="no">SQ6</code>/<code translate="no">SQ8</code> per una migliore compressione. <code translate="no">BF16</code> e <code translate="no">FP16</code> offrono un'alternativa equilibrata.</p></td>
   </tr>
</table>
<p>Per impostazione predefinita, IVF_SQ8 addestra il clustering k-means che crea le partizioni <code translate="no">nlist</code> utilizzando <strong>SuperKMeans</strong>, un’implementazione ottimizzata di k-means (<code translate="no">use_super_kmeans</code> imposta per default <code translate="no">true</code>). Quando la dimensione del vettore è inferiore a 32, la creazione dell’indice ricorre automaticamente al clustering k-means standard. Per disabilitare SuperKMeans, impostare ` <code translate="no">use_super_kmeans</code> ` su ` <code translate="no">false</code> ` nel file di configurazione della creazione dell’indice ` <code translate="no">params</code>`.</p>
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
    </button></h3><p>La tabella seguente elenca i parametri configurabili in <code translate="no">search_params.params</code> durante <a href="/docs/it/ivf-sq8.md#Search-on-index">la ricerca sull’indice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Intero
 <strong>Intervallo</strong>: [1, <em>nlist</em>]</p>
<p><strong>Valore predefinito</strong>: <code translate="no">8</code></p></td>
     <td><p>Valori più elevati consentono di cercare un numero maggiore di cluster, migliorando il recall grazie all'ampliamento dell'ambito di ricerca, ma a scapito di una maggiore latenza della query.
Impostare <code translate="no">nprobe</code> in modo proporzionale a <code translate="no">nlist</code> per bilanciare velocità e precisione.</p>
<p>Nella maggior parte dei casi, si consiglia di impostare un valore compreso in questo intervallo: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Il fattore di ingrandimento che controlla il numero di candidati aggiuntivi esaminati durante la fase di affinamento (riclassificazione), rispetto ai primi K risultati richiesti. Si applica solo quando l’indice è stato creato con ` <code translate="no">refine</code> ` impostato su ` <code translate="no">true</code>`.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervallo</strong>: [1, <em>float_max</em>)</p>
<p><strong>Valore predefinito</strong>: <code translate="no">1</code></p></td>
     <td><p>Valori più elevati di ` <code translate="no">refine_k</code> ` possono migliorare il richiamo e l’accuratezza, ma aumentano anche il tempo di ricerca e l’utilizzo delle risorse. Un valore pari a 1 indica che il processo di affinamento considera solo i primi K risultati iniziali.</p></td>
   </tr>
</table>
