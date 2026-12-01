---
id: function-chain-overview.md
title: Panoramica sulla catena di funzioniCompatible with Milvus 3.0.0+
summary: >-
  Scopri come Function Chain definisce pipeline di riorganizzazione ordinate e
  sensibili alle fasi attraverso i livelli L0, L1 e L2 per la ricerca e la
  ricerca ibrida.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Panoramica sulla catena di funzioni<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>La catena di funzioni definisce una pipeline ordinata, con riclassificazione per ogni richiesta, sui candidati generati dalla ricerca Milvus e <a href="/docs/it/multi-vector-search.md">dalla ricerca ibrida</a>. Poiché ogni operazione può utilizzare i valori generati in precedenza nella stessa catena, è possibile definire in modo esplicito politiche di fusione, punteggio, ordinamento e selezione dei candidati in più fasi.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Perché esistono le catene di funzioni<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Si consideri un’applicazione di ricerca di contenuti. La ricerca vettoriale classifica gli articoli in base alla somiglianza semantica, ma la somiglianza da sola raramente riflette la politica di classificazione nella sua interezza. L’applicazione potrebbe anche dover privilegiare gli articoli recenti e i contenuti che i lettori hanno ritenuto più popolari.</p>
<p>Tale politica di classificazione non è un calcolo unico: ogni fase dipende dai valori generati dalle fasi precedenti. Function Chain modella questa dipendenza come una pipeline ordinata:</p>
<ol>
<li>Convertire la data di pubblicazione di ciascun articolo in un punteggio di attualità.</li>
<li>Combina la somiglianza vettoriale, la recency e la popolarità normalizzata in un unico punteggio di classificazione.</li>
<li>Ordina i candidati in base al punteggio combinato.</li>
<li>Conservare i candidati migliori.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Come funziona una Function Chain<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Una catena di funzioni elabora i candidati della ricerca attraverso una sequenza ordinata di <strong>operatori</strong>: singoli passaggi che trasformano l’insieme dei candidati, come il calcolo dei valori (<code translate="no">map</code>), il riordino dei risultati (<code translate="no">sort</code>), il filtraggio dei risultati (<code translate="no">limit</code>) o la fusione di sotto-ricerche ibride (<code translate="no">merge</code>). L’esempio di ricerca di articoli riportato di seguito segue un’unica catena dagli input, attraverso ciascun operatore, fino alla risposta finale della ricerca.</p>
<h3 id="Inputs" class="common-anchor-header">Input<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Prima che qualsiasi operatore venga eseguito, la ricerca vettoriale confronta il vettore di query con il campo « <code translate="no">embedding</code> » memorizzato e produce un insieme iniziale di candidati. Il diagramma mostra come i campi della collezione e i valori della ricerca vettoriale entrino nella catena:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Input dei candidati che entrano in una catena di funzioni</span>
  
 </span></p>
<p>Ogni candidato entra nella catena con tre categorie di valori:</p>
<ul>
<li><strong>Campi di sistema</strong>: Milvus fornisce la chiave primaria in ` <code translate="no">$id</code> ` (sola lettura) e il risultato iniziale della ricerca vettoriale in ` <code translate="no">$score</code> ` (leggibile e scrivibile).</li>
<li><strong>Campi di input della collezione</strong>: Milvus recupera automaticamente tutti i campi della collezione a cui fanno riferimento le espressioni della catena — in questo caso, <code translate="no">published_at</code> e <code translate="no">popularity</code>.</li>
<li><strong>Segnali derivati</strong>: <code translate="no">published_at</code> è un valore di <code translate="no">TIMESTAMPTZ</code> che rappresenta un tempo assoluto piuttosto che un segnale di ranking comparabile, quindi la catena lo trasforma in un punteggio numerico. Al contrario, <code translate="no">popularity</code> memorizza già un punteggio precalcolato (in cui un valore più alto è migliore) normalizzato rispetto a <code translate="no">[0, 1]</code>, quindi la catena lo utilizza direttamente.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Esecuzione passo dopo passo<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Ogni operatore trasforma l’insieme dei candidati e passa i candidati aggiornati all’operatore successivo. Il diagramma traccia lo stesso gruppo di cinque candidati attraverso quattro operatori:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Flusso passo dopo passo dei candidati attraverso map, sort e limit</span>
  
 </span></p>
<p>La catena elabora i candidati in ordine:</p>
<ol>
<li><strong>Deriva <code translate="no">freshness</code></strong>: il primo operatore <code translate="no">map</code> valuta un’espressione di decadimento su <code translate="no">published_at</code> e scrive il punteggio di recency in una variabile intermedia denominata <code translate="no">freshness</code>. Le variabili intermedie esistono solo durante l’esecuzione della richiesta.</li>
<li><strong>Riscrivi <code translate="no">$score</code></strong>: il secondo operatore <code translate="no">map</code> calcola una combinazione ponderata (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) e riscrive il risultato in <code translate="no">$score</code>. L’aggiornamento di <code translate="no">$score</code> modifica i punteggi dei candidati senza alterarne l’ordine o il numero.</li>
<li><strong>Ordina i candidati</strong>: l’operatore <code translate="no">sort</code> riordina i candidati in base al valore riscritto di <code translate="no">$score</code> in ordine decrescente e utilizza <code translate="no">$id</code> in ordine crescente come criterio deterministico di spareggio.</li>
<li><strong>Mantenere i candidati principali</strong>: l’operatore <code translate="no">limit(3)</code> mantiene i primi tre candidati in quell’ordine ed elimina il resto.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Verificare la direzione e la scala del segnale prima di combinare gli input.</strong> La combinazione ponderata applica i pesi direttamente ai valori grezzi di input senza normalizzarli. Prima di combinare l'<code translate="no">$score</code> con i segnali aziendali, verificare che ogni segnale punti nella stessa direzione e copra un intervallo comparabile; ad esempio, non è garantito che i punteggi dell'<code translate="no">COSINE</code> rientrino nell'<code translate="no">[0, 1]</code> per ogni set di dati. Vedere <a href="/docs/it/metric.md">Tipi di metriche</a> per la semantica dei punteggi di distanza e somiglianza.</p>
</blockquote>
</div>
<p>Quando una richiesta di ricerca contiene più vettori di query, Milvus applica la catena in modo indipendente ai candidati di ciascun vettore di query.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Cosa restituisce la ricerca<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Una catena di funzioni non modifica i campi della collezione che compaiono nella risposta di ricerca e non modifica mai le entità memorizzate. Il diagramma illustra questa separazione utilizzando l’esempio dell’articolo con <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Input della catena di funzioni rispetto alla proiezione dell’output della risposta di ricerca</span>
  
 </span></p>
<ul>
<li><strong>Gli input di ranking vengono recuperati internamente</strong>: Milvus legge <code translate="no">published_at</code> e <code translate="no">popularity</code> poiché le espressioni della catena fanno riferimento a essi, senza aggiungerli alla risposta.</li>
<li><strong>Le variabili intermedie rimangono interne</strong>: valori come <code translate="no">freshness</code> esistono solo durante l’esecuzione della catena e non compaiono mai in <code translate="no">output_fields</code>.</li>
<li><strong>I campi della risposta rimangono controllati da <code translate="no">output_fields</code></strong>: ogni risultato restituito include il proprio ID, il punteggio finale e solo i campi della raccolta richiesti in <code translate="no">output_fields</code> (in questo caso, <code translate="no">title</code>). Includere <code translate="no">published_at</code> o <code translate="no">popularity</code> in <code translate="no">output_fields</code> solo se la vostra applicazione ha bisogno che vengano restituiti.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Scelta di una fase: L0, L1 e L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Ogni <code translate="no">FunctionChain</code> dichiara una fase di esecuzione (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> o <code translate="no">L2_RERANK</code>). In Milvus, la ricerca viene eseguita in fasi tra i QueryNode e il Proxy: ogni QueryNode effettua la ricerca nei propri segmenti caricati e combina i risultati, mentre il Proxy combina i risultati di tutti i QueryNode partecipanti prima di restituire la risposta.</p>
<p>Il diagramma mostra dove si collocano le tre fasi in tale flusso. QueryNode × N rappresenta i QueryNode partecipanti, mentre Proxy è un componente separato:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Fasi di esecuzione della catena di funzioni tra i QueryNode e il Proxy</span>
  
 </span></p>
<p>Scegli la fase che corrisponde all’ambito e alle funzionalità richieste dalla tua politica di classificazione:</p>
<table>
<thead>
<tr><th style="text-align:left">Fase</th><th style="text-align:left">Dove viene eseguita</th><th style="text-align:left">Quando sceglierla</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Per segmento su un QueryNode, prima che i risultati dei segmenti vengano combinati</td><td style="text-align:left">Rivalutare i candidati in anticipo affinché superino la riduzione dei segmenti, oppure eseguire una valutazione locale su QueryNode, ad esempio <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Per ogni QueryNode dopo la riduzione locale dei segmenti, prima di restituire i candidati a monte</td><td style="text-align:left">Riordinare o ridurre i candidati localmente su ciascun QueryNode per ridurre la quantità di dati inviati a monte.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">A livello globale nel Proxy dopo che i risultati di tutti i QueryNode sono stati combinati</td><td style="text-align:left"><strong>Scelta predefinita</strong> per il ranking finale multisegnale, il re-ranking con modelli esterni (<code translate="no">fn.rerank_model(...)</code>) o la fusione di sotto-ricerche ibride (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Tenere a mente tre regole pratiche quando si assegnano le fasi nel codice:</p>
<ul>
<li><strong>Configurare solo le fasi necessarie</strong>: la maggior parte dei flussi di lavoro richiede una sola catena <code translate="no">L2_RERANK</code>. Quando una richiesta include più fasi, Milvus le esegue sempre nell’ordine <strong>L0 → L1 → L2</strong> indipendentemente dall’ordine della richiesta; le variabili intermedie non vengono trasferite tra le fasi e una fase successiva non può recuperare i candidati scartati in precedenza.</li>
<li><strong>L0 e L1 ordinano automaticamente; L2 no</strong>: al termine di una catena L0 o L1, Milvus ordina automaticamente i candidati sopravvissuti in ordine decrescente di <code translate="no">$score</code> (con <code translate="no">$id</code> in ordine crescente come criterio di spareggio) per la riduzione a monte. A L2, la riscrittura di <code translate="no">$score</code> non riordina i risultati a meno che non si aggiunga un <code translate="no">sort</code> esplicito.</li>
<li><strong>Ricerca ordinaria contro ricerca ibrida</strong>: nella ricerca ordinaria, L0, L1 e L2 sono tutte associate a un’unica richiesta di ricerca. Nella <a href="/docs/it/multi-vector-search.md">ricerca ibrida</a>, ogni ricerca secondaria può, facoltativamente, eseguire la propria catena L0 o L1 prima della fusione, mentre una catena L2 di primo livello inizia con <code translate="no">merge</code> per fondere le ricerche secondarie e applicare il riordino finale.</li>
</ul>
<p>Function Chain non può essere combinata nella stessa richiesta con i reranker legacy (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/it/with-iterators.md">gli iteratori di ricerca</a> o <code translate="no">order_by</code>. Per gli elenchi esatti degli operatori consentiti, i requisiti di versione e i limiti di compatibilità, consultare <a href="/docs/it/function-chain-reference.md">il Riferimento a Function Chain</a>.</p>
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
<li>Seguire <a href="/docs/it/get-started-with-function-chain.md">la guida "Introduzione a Function Chain</a> " per creare ed eseguire l’esempio di classificazione degli articoli dall’inizio alla fine.</li>
<li>Unire e riclassificare query multivettoriali in <a href="/docs/it/rerank-hybrid-search-with-function-chain.md">Rerank Hybrid Search con Function Chain</a>.</li>
<li>Assegnare un punteggio alle caratteristiche tabulari su QueryNode in <a href="/docs/it/rerank-with-xgboost.md">Rerank con XGBoost</a>.</li>
<li>Confronta gli approcci e converti i sistemi di classificazione esistenti in <a href="/docs/it/choose-between-function-chain-and-rerank-functions.md">"Scegli tra Function Chain e le funzioni di Rerank</a>".</li>
<li>Consulta <a href="/docs/it/function-chain-reference.md">la "Guida di riferimento a Function Chain</a> " per conoscere tutte le fasi supportate, gli operatori (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), le espressioni integrate (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), le versioni minime e le regole di compatibilità.</li>
</ul>
