---
id: function-chain-reference.md
title: Riferimento alla catena di funzioniCompatible with Milvus 3.0.0+
summary: >-
  Guida alle fasi della catena di funzioni, agli operatori, alle espressioni
  predefinite, alle regole di unione nella ricerca ibrida e ai limiti di
  compatibilità.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Riferimento alla catena di funzioni<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Utilizza Function Chain per personalizzare il modo in cui i candidati della ricerca e <a href="/docs/it/multi-vector-search.md">della ricerca ibrida</a> vengono fusi, valutati, ordinati e ridotti. Questa guida documenta la struttura della catena, gli operatori, le espressioni predefinite, il comportamento specifico per ogni fase, i requisiti minimi di versione e i limiti di compatibilità.</p>
<p>Per una guida <a href="/docs/it/get-started-with-function-chain.md">pratica</a> completa ed eseguibile, consultare <a href="/docs/it/get-started-with-function-chain.md">Introduzione alla catena di funzioni</a>. Per guide orientate alle attività, consultare <a href="/docs/it/rerank-hybrid-search-with-function-chain.md">Riorganizzazione della ricerca ibrida con la catena di funzioni</a>, <a href="/docs/it/rerank-with-xgboost.md">Riorganizzazione con XGBoost</a> e <a href="/docs/it/choose-between-function-chain-and-rerank-functions.md">Scelta tra la catena di funzioni e le funzioni di riorganizzazione</a>. Per il modello di esecuzione tra QueryNode e Proxy, consultare <a href="/docs/it/function-chain-overview.md">Panoramica sulla catena di funzioni</a>.</p>
<h2 id="Version-requirements" class="common-anchor-header">Requisiti di versione<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Versione minima del server in base alle funzionalità:</p>
<table>
<thead>
<tr><th style="text-align:left">Funzionalità</th><th style="text-align:left">Versione minima del server</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Ricerca ordinaria <code translate="no">L0_RERANK</code> e <code translate="no">L2_RERANK</code>, inclusi <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Ricerca ibrida <code translate="no">merge</code> a livello superiore <code translate="no">L2_RERANK</code> e per ogni ricerca secondaria <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Percorsi dei campi dinamici (<code translate="no">$meta[...]</code>) come input delle espressioni</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomia di una catena di funzioni<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Una catena di funzioni è composta da tre livelli: una <strong>fase</strong> di esecuzione, una sequenza ordinata di <strong>operatori</strong> ed <strong>espressioni</strong> valutate all’interno degli operatori <code translate="no">map</code>.</p>
<p>L'estratto strutturale riportato di seguito omette gli argomenti delle espressioni (indicati nelle sezioni <a href="#operators">Operatori</a> ed <a href="#built-in-expressions">Espressioni integrate</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Ogni livello svolge un ruolo distinto:</p>
<table>
<thead>
<tr><th style="text-align:left">Livello</th><th style="text-align:left">Ruolo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Fase</strong></td><td style="text-align:left">Dichiara dove si esegue la catena: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> o <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Operatori</strong></td><td style="text-align:left">Trasformazioni ordinate applicate all'insieme dei candidati: <code translate="no">merge</code> (solo ricerca ibrida L2), <code translate="no">map</code>, <code translate="no">sort</code> e <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Espressioni</strong></td><td style="text-align:left">Calcoli valutati all’interno di <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> e <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Passare una catena o un elenco di catene (al massimo una per fase) a ` <code translate="no">function_chains</code> ` in <code translate="no">search()</code>, <code translate="no">hybrid_search()</code> o <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operatori<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilizzare ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` come <strong>primo e unico</strong> operatore di fusione in una catena di primo livello ` <code translate="no">L2_RERANK</code> ` per <a href="/docs/it/multi-vector-search.md">la ricerca ibrida</a>. ` <code translate="no">merge</code> ` fonde gli insiemi di candidati provenienti da tutte le sotto-ricerche ` <code translate="no">AnnSearchRequest</code> `, deduplica i risultati in base all’identità dei candidati, calcola l’ <code translate="no">$score</code> fuso iniziale e passa un unico insieme unificato di candidati agli operatori successivi ` <code translate="no">map</code>`, ` <code translate="no">sort</code>` e ` <code translate="no">limit</code> `.</p>
<p>Il frammento di codice riportato di seguito mostra una catena L2 ibrida di primo livello che inizia con <code translate="no">merge</code>, insieme a una catena opzionale <code translate="no">L0_RERANK</code> per ciascuna ricerca secondaria su un <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Strategie e parametri supportati per ` <code translate="no">merge</code> `:</p>
<table>
<thead>
<tr><th style="text-align:left">Strategia</th><th style="text-align:left">Parametri accettati</th><th style="text-align:left">Comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> ( <code translate="no">60</code> predefinito, finito in <code translate="no">(0, 16384)</code>), <code translate="no">weights</code> opzionale (un float in <code translate="no">[0, 1]</code> per ogni sotto-ricerca)</td><td style="text-align:left">Fusione dei ranghi reciproci tra le sotto-ricerche. Rifiuta <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Obbligatorio <code translate="no">weights</code> (un valore float in <code translate="no">[0, 1]</code> per ogni ricerca secondaria), facoltativo <code translate="no">norm_score</code> (impostazione predefinita <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> sul server se omesso)</td><td style="text-align:left">Combinazione lineare ponderata dei punteggi delle sotto-ricerche. Rifiuta <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left"><code translate="no">norm_score</code> opzionale (il valore predefinito in PyMilvus è <code translate="no">True</code>; <code translate="no">false</code> sul server se omesso)</td><td style="text-align:left">Mantiene il punteggio massimo tra le ricerche secondarie. Rifiuta <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Opzionale <code translate="no">norm_score</code> (il valore predefinito è <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> sul server se omesso)</td><td style="text-align:left">Somma i punteggi delle sotto-ricerche. Rifiuta <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Opzionale <code translate="no">norm_score</code> (impostazione predefinita: <code translate="no">True</code> in PyMilvus; <code translate="no">false</code> sul server se omesso)</td><td style="text-align:left">Calcola la media dei punteggi delle sotto-ricerche che hanno trovato corrispondenze con il candidato. Rifiuta <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Vincoli per <code translate="no">merge</code>:</p>
<ul>
<li>Valido solo all’indice <code translate="no">0</code> di una catena di primo livello <code translate="no">L2_RERANK</code> in <code translate="no">hybrid_search()</code>.</li>
<li>Rifiutata nell’ <code translate="no">search()</code> ordinaria e all’interno di <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>Quando viene specificato <code translate="no">weights</code>, la sua lunghezza deve corrispondere al numero di sotto-ricerche <code translate="no">AnnSearchRequest</code>, e ogni peso deve essere finito e rientrare in <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> valuta un'espressione per ogni candidato e scrive il valore calcolato in <code translate="no">output</code>. <code translate="no">map</code> non modifica né l'ordine né il numero dei candidati, né modifica le entità memorizzate.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>La destinazione <code translate="no">output</code> determina come i passaggi successivi utilizzano il risultato:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> valore</th><th style="text-align:left">Ruolo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Nome definito dall’utente (ad esempio, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Memorizza una variabile intermedia leggibile tramite <code translate="no">col(&quot;freshness&quot;)</code> negli operatori successivi della stessa catena. Non viene restituita in <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Sostituisce il campo di sistema <code translate="no">$score</code> corrente del candidato per i calcoli, l’ordinamento e il punteggio della risposta successivi.</td></tr>
</tbody>
</table>
<p>Tra i campi di sistema, solo <code translate="no">$score</code> è scrivibile; <code translate="no">$id</code> è di sola lettura e la scrittura di qualsiasi altro nome di sistema con prefisso <code translate="no">$</code> viene rifiutata.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> riordina i candidati in modo indipendente per ciascun vettore di query senza modificare i punteggi né rimuovere candidati.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parametro</th><th style="text-align:left">Scopo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Chiave di ordinamento primaria come nome di campo o riferimento <code translate="no">col(...)</code> a un campo di raccolta esistente, a un campo di sistema o a una variabile intermedia.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Direzione di ordinamento primaria: <code translate="no">True</code> (impostazione predefinita) posiziona i valori più grandi per primi; <code translate="no">False</code> posiziona i valori più piccoli per primi.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Chiave secondaria opzionale (nome campo o <code translate="no">col(...)</code>) utilizzata quando i valori primari sono uguali. Ordina sempre in ordine crescente.</td></tr>
</tbody>
</table>
<p>Scegliere <code translate="no">desc</code> a seconda che siano preferibili i valori più alti o quelli più bassi: consultare <a href="/docs/it/metric.md">Tipi di metriche</a> per i punteggi originali della ricerca vettoriale, oppure far corrispondere la polarità del punteggio riscritto dopo <code translate="no">map</code>. <code translate="no">sort</code> accetta riferimenti a campi anziché espressioni di calcolo; calcolare prima i valori derivati in un <code translate="no">map</code> precedente.</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> conserva fino a <code translate="no">limit</code> candidati dall’ordine corrente per ogni vettore di query dopo aver saltato i candidati <code translate="no">offset</code>. Non ordina i candidati né calcola i punteggi.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parametro</th><th style="text-align:left">Scopo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Numero massimo di candidati da conservare dopo <code translate="no">offset</code>. Deve essere un numero intero positivo.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Numero di candidati principali da saltare prima di conservare i risultati. Deve essere un numero intero non negativo. Il valore predefinito è <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>Posizionare ` <code translate="no">sort</code> ` prima di ` <code translate="no">limit</code> ` quando si selezionano i candidati con il punteggio più alto. ` <code translate="no">limit</code> ` è un limite superiore: se dopo ` <code translate="no">offset</code>` rimangono meno candidati, Milvus conserva solo quelli disponibili e non recupera entità aggiuntive.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Espressioni integrate<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Passare le espressioni a <code translate="no">map(output, expr)</code> e fare riferimento ai campi di input delle collezioni, ai campi di sistema (<code translate="no">$id</code>, <code translate="no">$score</code>) o a variabili intermedie precedenti tramite <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Input JSON e campi dinamici<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Un input di espressione può anche essere un percorso racchiuso tra parentesi che legge un valore annidato all’interno di un campo JSON o del <a href="/docs/it/enable-dynamic-field.md">campo dinamico</a>, utilizzando la stessa sintassi degli identificatori delle espressioni di filtro:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus risolve un nome di input in questo ordine: un nome esatto di campo dello schema viene risolto in quel campo; un riferimento tra parentesi il cui prefisso è un campo JSON viene risolto come percorso all’interno di quel campo; e un riferimento <code translate="no">$meta[...]</code> viene risolto come percorso all’interno del campo dinamico. Tutto il resto viene scartato.</p>
<table>
<thead>
<tr><th style="text-align:left">Riferimento di input</th><th style="text-align:left">Risoluzione</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — nome semplice corrispondente a un campo dello schema</td><td style="text-align:left">Il campo della collezione.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — il prefisso è un campo JSON</td><td style="text-align:left">Percorso all'interno di quel campo JSON.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Percorso all'interno del campo dinamico.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — nome semplice che non corrisponde a nessun campo dello schema</td><td style="text-align:left"><strong>Rifiutato.</strong> Gli input dei campi dinamici devono utilizzare la sintassi esplicita <code translate="no">$meta[...]</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> oppure <code translate="no">col(&quot;$meta&quot;)</code> — radice completa del JSON</td><td style="text-align:left"><strong>Rifiutato.</strong> Specificare invece un percorso.</td></tr>
</tbody>
</table>
<p>Regole aggiuntive:</p>
<ul>
<li>Le radici JSON e i percorsi JSON non possono essere utilizzati come output di tipo ` <code translate="no">map</code> `; sono scrivibili solo gli output con nome e ` <code translate="no">$score</code> `.</li>
<li>Un input JSON-path richiede un tipo di dati di input esplicito. I suggerimenti supportati sono <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> e <code translate="no">VARCHAR</code>, e il suggerimento deve corrispondere al tipo di valore JSON memorizzato (<code translate="no">JSON</code> viene rifiutato). Gli input di campo semplice accettano un suggerimento opzionale, che deve essere compatibile con il tipo di dati del campo.</li>
</ul>
<p>I suggerimenti sul tipo di dati vengono forniti per ciascun operatore <code translate="no">map</code> tramite il parametro <code translate="no">$input_data_types</code> dell’operatore: un array di valori enum del tipo di dati, uno per ogni input dell’espressione nell’ordine di immissione, la cui lunghezza deve essere pari al numero di input dell’operatore.</p>
<div class="alert note">
<p><strong>Supporto SDK</strong>: a partire dalle versioni dell’SDK abbinate a Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), nessun SDK espone un parametro dedicato per il tipo di dati — i builder ` <code translate="no">map()</code> ` e ` <code translate="no">fn.*</code> ` di pymilvus non passano ` <code translate="no">$input_data_types</code>`, pertanto gli input JSON-path e dynamic-path non sono ancora utilizzabili tramite le API pubbliche di pymilvus. Finché il proprio SDK non espone il parametro di tipo, fare riferimento invece ai campi dello schema semplice nelle espressioni.</p>
</div>
<p>Riepilogo delle espressioni integrate:</p>
<table>
<thead>
<tr><th style="text-align:left">Espressione</th><th style="text-align:left">Fasi supportate</th><th style="text-align:left">Campi di input</th><th style="text-align:left">Tipo di output</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo numerico o di tipo " <code translate="no">TIMESTAMPTZ</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code> in <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 o più campi numerici</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo " <code translate="no">FLOAT</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">solo L2</td><td style="text-align:left">1 campo " <code translate="no">VARCHAR</code> "</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 o più campi numerici relativi alle caratteristiche</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> converte la distanza da un punto di riferimento in un punteggio di decadimento " <code translate="no">FLOAT</code> " in <code translate="no">[0, 1]</code>.</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parametro</th><th style="text-align:left">Obbligatorio</th><th style="text-align:left">Vincoli e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sì</td><td style="text-align:left"><code translate="no">col(...)</code> che fa riferimento a un campo numerico o a un campo " <code translate="no">TIMESTAMPTZ</code> " (valutato in microsecondi di epoca).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Curva di decadimento: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> o <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Punto di riferimento in cui il punteggio di decadimento è pari a <code translate="no">1.0</code>. È necessario utilizzare la stessa unità di misura di <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Distanza da <code translate="no">origin</code> (oltre <code translate="no">offset</code>) in cui il punteggio raggiunge <code translate="no">decay</code>. Deve essere <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">No</td><td style="text-align:left">Distanza del plateau a decadimento zero intorno a <code translate="no">origin</code>. Deve essere <code translate="no">&gt;= 0</code>. Il valore predefinito è <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">No</td><td style="text-align:left">Punteggio target alla distanza <code translate="no">origin ± (offset + scale)</code>. Deve soddisfare <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. Il valore predefinito è <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> combina due o più input numerici in un unico valore <code translate="no">FLOAT</code>. Se un qualsiasi valore di input per un candidato è NULL, il valore di output combinato è NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Calcolo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Somma tutti i valori di input (impostazione predefinita).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Moltiplica tutti i valori di input.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Seleziona il valore di input più piccolo.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Seleziona il valore di input più grande.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Calcola la media aritmetica di tutti i valori immessi.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Moltiplica ciascun valore immesso per il peso corrispondente in « <code translate="no">weights</code> » e somma i prodotti.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> È richiesto quando si utilizza la modalità " <code translate="no">mode=&quot;weighted&quot;</code> " (con un peso numerico per ogni valore in ingresso nell'ordine corrispondente) e viene rifiutato per tutte le altre modalità. I pesi esprimono l'importanza relativa senza normalizzare gli intervalli di input; per la semantica dei punteggi di distanza e somiglianza, consultare la sezione <a href="/docs/it/metric.md">"Tipi di metrica"</a>.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Arrotonda un campo di input di tipo " <code translate="no">FLOAT</code> " (a virgola mobile a 32 bit) a <code translate="no">decimal</code> cifre decimali e restituisce un valore di tipo " <code translate="no">FLOAT</code> ". Non sono accettati input di tipo " <code translate="no">DOUBLE</code> " e interi. I valori NULL rimangono NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> deve essere un numero intero compreso tra <code translate="no">0</code> e <code translate="no">6</code>. L’arrotondamento modifica il punteggio numerico stesso; se l’arrotondamento crea parità di punteggio, passare <code translate="no">tie_break_col</code> a un successivo <code translate="no">sort</code>.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> viene eseguito <strong>solo</strong> a livello <strong>L2</strong> e chiama un servizio esterno di modello di riclassificazione per assegnare un punteggio a un singolo campo di testo <code translate="no">VARCHAR</code> rispetto alle stringhe di query, producendo un punteggio <code translate="no">FLOAT</code>. I valori di testo NULL vengono trattati come stringhe vuote.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parametro</th><th style="text-align:left">Obbligatorio</th><th style="text-align:left">Vincoli e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sì</td><td style="text-align:left"><code translate="no">col(...)</code> che fa riferimento a un campo di testo <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Elenco non vuoto di stringhe di query non vuote. La lunghezza dell’elenco deve corrispondere al numero di vettori di query (<code translate="no">nq</code>) presenti nella richiesta di ricerca.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> e opzioni del provider</td><td style="text-align:left">Sì</td><td style="text-align:left">Parametri del provider di riclassificazione esterno inoltrati al provider configurato (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> o <code translate="no">huggingface</code>). Vedere <a href="/docs/it/model-ranker-overview.md">Panoramica su Model Ranker</a> per le opzioni e le credenziali del provider.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> valuta un modello UBJ XGBoost registrato su QueryNode (<strong>L0</strong>) e restituisce un punteggio di previsione " <code translate="no">FLOAT</code> ". Registrare prima il file del modello UBJ utilizzando <a href="/docs/it/manage-file-resources.md">"Gestisci risorse file</a>".</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parametro</th><th style="text-align:left">Obbligatorio</th><th style="text-align:left">Vincoli e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Uno o più input numerici di caratteristiche " <code translate="no">col(...)</code> " posizionali che corrispondono al numero e all'ordine delle caratteristiche del modello UBJ addestrato. Gli argomenti letterali non sono supportati.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Sì</td><td style="text-align:left">Nome non vuoto della risorsa file registrata che punta al modello UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">No</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (applica le trasformazioni dell’obiettivo del modello supportate, come la sigmoide per <code translate="no">binary:logistic</code>, impostazione predefinita) oppure <code translate="no">&quot;raw&quot;</code> (restituisce il margine dell’albero grezzo).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> non è disponibile a L2 poiché Proxy non sincronizza le risorse file.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Comportamento specifico per lo stadio<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>Lo stage dichiarato controlla quali operatori ed espressioni sono consentiti, quale ambito candidato viene visto dalla catena e se Milvus applica operazioni finali automatiche. Per indicazioni concettuali sulla scelta tra L0, L1 e L2, consultare <a href="/docs/it/function-chain-overview.md">Panoramica sulla catena di funzioni</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matrice delle funzionalità delle fasi<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Tutte e tre le fasi supportano ` <code translate="no">fn.decay(...)</code>`, ` <code translate="no">fn.num_combine(...)</code>` e ` <code translate="no">fn.round_decimal(...)</code>`. La matrice elenca la disponibilità degli operatori e delle espressioni specifiche per ogni fase:</p>
<table>
<thead>
<tr><th style="text-align:left">Tipo di ricerca</th><th style="text-align:left">Fase</th><th style="text-align:left">Operatori supportati</th><th style="text-align:left">Espressioni specifiche per fase</th><th style="text-align:left">Ordinamento e impaginazione post-catena</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Ricerca ordinaria</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordinamento automatico in ordine decrescente (DESC) per <code translate="no">$score</code> e in ordine crescente (ASC) per <code translate="no">$id</code>.</td></tr>
<tr><td style="text-align:left">Ricerca ordinaria</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordinamento automatico per <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC dopo tutte le operazioni L1.</td></tr>
<tr><td style="text-align:left">Ricerca ordinaria</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Nessun ordinamento automatico <code translate="no">sort</code> o <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Ricerca ibrida (per <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordinamento automatico in ordine DESC per <code translate="no">$score</code>, in ordine ASC per <code translate="no">$id</code> all’interno di quella sotto-ricerca.</td></tr>
<tr><td style="text-align:left">Ricerca ibrida (secondo <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordinamento automatico in ordine decrescente ( <code translate="no">$score</code> DESC) e in ordine crescente ( <code translate="no">$id</code> ASC) all’interno di quella ricerca secondaria.</td></tr>
<tr><td style="text-align:left">Ricerca ibrida ( <code translate="no">hybrid_search</code> di primo livello)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (richiesta obbligatoria per prima), poi <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Nessun <code translate="no">sort</code> automatico dopo le operazioni dell’utente; se non è specificato un <code translate="no">limit</code> di livello 2, si applica la richiesta ibrida <code translate="no">limit</code> e <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Dettagli di esecuzione per fase<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Viene eseguito per ogni segmento all’interno di ciascun QueryNode prima della riduzione locale dei segmenti. Poiché Milvus ordina automaticamente i candidati di ciascun segmento in base all’ <code translate="no">$score</code> in ordine decrescente (con i casi di parità risolti in base all’ <code translate="no">$id</code> in ordine crescente) dopo L0, la riscrittura di <code translate="no">$score</code> modifica quali candidati sopravvivono alla riduzione dei segmenti. <code translate="no">sort</code> e <code translate="no">limit</code> vengono scartati a L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Viene eseguito su ciascun QueryNode dopo la riduzione locale dei segmenti e prima di restituire i candidati a monte. Le funzioni definite dall’utente <code translate="no">sort</code> e <code translate="no">limit</code> vengono eseguite localmente su quel QueryNode — i candidati rimossi da un <code translate="no">limit</code> di livello L1 non possono raggiungere la riduzione a monte o il livello L2 — e Milvus normalizza quindi i candidati sopravvissuti in ordine decrescente secondo <code translate="no">$score</code> e in ordine crescente secondo <code translate="no">$id</code> prima di restituirli a monte.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Viene eseguito nel Proxy dopo la riduzione tra i vari QueryNode (e dopo <code translate="no">merge</code> nella ricerca ibrida). Nella ricerca ordinaria, Milvus non aggiunge un <code translate="no">sort</code> o un <code translate="no">limit</code> implicito; aggiungere esplicitamente <code translate="no">sort</code> dopo aver riscritto <code translate="no">$score</code> in modo che il punteggio riscritto determini l’ordine delle risposte.</li>
</ul>
<p>Le variabili intermedie hanno un ambito strettamente limitato alla catena che le ha create. Non vengono trasferite tra le fasi (<code translate="no">L0 → L1 → L2</code>), tra le sotto-ricerche ibride, né dalle sotto-ricerche a una catena ibrida L2 di livello superiore.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Compatibilità e limiti<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Esaminare le seguenti regole a livello di richiesta quando si combina la Catena di Funzioni con altre funzionalità di ricerca:</p>
<table>
<thead>
<tr><th style="text-align:left">Funzionalità o impostazione</th><th style="text-align:left">Compatibilità con Function Chain</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> legacy (ricerca ordinaria)</td><td style="text-align:left"><strong>Non compatibile.</strong> La ricerca ordinaria rifiuta le richieste che superano sia <code translate="no">function_chains</code> che <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> legacy (ricerca ibrida)</td><td style="text-align:left"><strong>Si escludono a vicenda al livello superiore.</strong> Il parametro di ricerca di primo livello <code translate="no">function_chains</code> non può essere combinato con un parametro di ricerca legacy <code translate="no">ranker</code> o <code translate="no">function_score</code>. Le catene L0/L1 per singola ricerca secondaria possono coesistere con un parametro di ricerca legacy di primo livello <code translate="no">ranker</code> o con un parametro di ricerca di primo livello L2 <code translate="no">function_chains</code>, ma non con un parametro di ricerca di primo livello <code translate="no">function_score</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/it/with-iterators.md">Iteratori di ricerca</a></td><td style="text-align:left"><strong>Non compatibile.</strong> La catena di funzioni non può essere utilizzata con gli iteratori di ricerca (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Non compatibile.</strong> Le richieste non possono specificare contemporaneamente <code translate="no">order_by</code> e <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/it/search-aggregation.md">Aggregazione di ricerca</a></td><td style="text-align:left"><strong>L1 non compatibile.</strong> Le catene di <code translate="no">L1_RERANK</code> non possono essere utilizzate con <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/it/grouping-search.md">Ricerca raggruppata</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Supportata.</strong> Nella ricerca ordinaria, le catene L1 e L2 accettano <code translate="no">group_by_field</code>. Nella ricerca ibrida, <code translate="no">group_by_field</code> a livello di richiesta viene eseguito in ogni sotto-ricerca, mentre la catena L2 di livello superiore gestisce l’ordinamento e la modellazione finali dopo <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Indipendente.</strong> Milvus recupera automaticamente i campi della collezione a cui fa riferimento la catena senza aggiungerli alla risposta; solo i campi elencati in <code translate="no">output_fields</code> compaiono in ciascuna entità restituita. Vedere <a href="/docs/it/function-chain-overview.md">Panoramica sulle catene di funzioni</a> per il flusso di proiezione da input a output.</td></tr>
<tr><td style="text-align:left">I campi di sistema</td><td style="text-align:left"><code translate="no">$id</code> è di sola lettura; <code translate="no">$score</code> è leggibile e scrivibile. La scrittura di qualsiasi altro nome di sistema con prefisso <code translate="no">$</code> viene rifiutata.</td></tr>
<tr><td style="text-align:left">Cardinalità delle fasi</td><td style="text-align:left">Al massimo una catena per fase in una richiesta; le fasi duplicate e le catene vuote (operatori zero) vengono rifiutate.</td></tr>
</tbody>
</table>
