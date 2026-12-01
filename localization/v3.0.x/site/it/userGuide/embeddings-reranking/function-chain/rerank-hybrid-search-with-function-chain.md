---
id: rerank-hybrid-search-with-function-chain.md
title: >-
  Ricerca ibrida con riclassificazione tramite catena di funzioniCompatible with
  Milvus 3.0.3+
summary: >-
  Unire i risultati della ricerca ibrida multivettoriale con Function Chain,
  applicare un riordino multisegnale post-fusione e ricalcolare il punteggio dei
  singoli percorsi di richiamo.
beta: Milvus 3.0.3+
---
<h1 id="Rerank-Hybrid-Search-with-Function-Chain" class="common-anchor-header">Ricerca ibrida con riclassificazione tramite catena di funzioni<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.3+</span><button data-href="#Rerank-Hybrid-Search-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>Nella <a href="/docs/it/multi-vector-search.md">ricerca ibrida</a>, ogni ricerca secondaria recupera i candidati da un campo vettoriale diverso. I sistemi di classificazione autonomi, come Weighted Ranker o RRF Ranker, possono fondere tali insiemi di candidati, ma non sono in grado di applicare ulteriori passaggi di valutazione dopo la fusione né di ricalcolare il punteggio dei singoli percorsi di richiamo prima della fusione.</p>
<p>Questa guida illustra come utilizzare la catena di funzioni nella ricerca ibrida per unire i candidati tra le ricerche secondarie, ricalcolare la classifica dei risultati uniti in base a segnali aziendali quali l’attualità e la popolarità e, facoltativamente, ricalcolare il punteggio dei singoli percorsi di recupero prima dell’unione.</p>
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
    </button></h2><p>Prima di configurare Function Chain per la ricerca ibrida, consultare le seguenti regole (se non si ha familiarità con le fasi L0, L1 e L2, consultare <a href="/docs/it/function-chain-overview.md">Panoramica su Function Chain</a>):</p>
<ul>
<li><strong>Catena di primo livello (<code translate="no">L2_RERANK</code>, fusione post-richiamo in Proxy)</strong>: <code translate="no">hybrid_search()</code> accetta al massimo una catena di primo livello <code translate="no">L2_RERANK</code> e il suo primo (e unico) operatore <code translate="no">merge</code> deve apparire nel nodo di indice <code translate="no">0</code>.</li>
<li><strong>Catene di ricerca secondarie (<code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code>, punteggio per singolo richiamo su QueryNode)</strong>: Ogni <code translate="no">AnnSearchRequest</code> accetta solo catene <code translate="no">L0_RERANK</code> e/o <code translate="no">L1_RERANK</code> (<code translate="no">L2_RERANK</code> e <code translate="no">merge</code> vengono rifiutate all’interno delle ricerche secondarie). Le variabili intermedie non vengono trasferite tra le ricerche secondarie né nella catena L2 di primo livello.</li>
<li><strong>Esclusione reciproca</strong>: le catene di livello superiore <code translate="no">function_chains</code> non possono essere combinate con le catene legacy <code translate="no">ranker</code> o <code translate="no">function_score</code>. Le catene L0/L1 per singola ricerca secondaria possono coesistere con una catena legacy di livello superiore <code translate="no">ranker</code> o con una catena di livello superiore L2 <code translate="no">function_chains</code>, ma non con una catena di livello superiore <code translate="no">function_score</code>.</li>
</ul>
<h2 id="Prepare-a-multi-vector-collection" class="common-anchor-header">Preparare una raccolta multivettoriale<button data-href="#Prepare-a-multi-vector-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Si consideri una ricerca di articoli che recupera i candidati in due campi vettoriali —<code translate="no">title_vec</code> (semantica dei titoli) e <code translate="no">body_vec</code> (semantica del testo completo) — memorizzando al contempo <code translate="no">published_at</code> e un punteggio normalizzato <code translate="no">popularity</code> in <code translate="no">[0, 1]</code>.</p>
<p>Nel campione di quattro articoli riportato di seguito:</p>
<ul>
<li>L’articolo <code translate="no">101</code> corrisponde esattamente alla query <code translate="no">title_vec</code> (<code translate="no">[1.0, 0.0]</code>), ma presenta una corrispondenza debole per <code translate="no">body_vec</code>, risale a 60 giorni fa e ha una popolarità bassa (<code translate="no">0.20</code>).</li>
<li>L'articolo <code translate="no">102</code> è forte su entrambi i vettori, è stato pubblicato su <code translate="no">REFERENCE_TIME</code> ed è molto popolare (<code translate="no">0.90</code>).</li>
<li>L'articolo <code translate="no">103</code> è equilibrato su entrambi i vettori, risale a 15 giorni fa ed è popolare (<code translate="no">0.80</code>).</li>
<li>L'articolo <code translate="no">104</code> corrisponde esattamente alla query <code translate="no">body_vec</code> (<code translate="no">[1.0, 0.0]</code>), è stato pubblicato 5 giorni fa e ha la popolarità più alta (<code translate="no">0.95</code>).</li>
</ul>
<p>Connettiti a Milvus, crea la raccolta e inserisci i quattro articoli:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_hybrid_demo&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=<span class="hljs-literal">False</span>,
    enable_dynamic_field=<span class="hljs-literal">False</span>,
)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;published_at&quot;</span>, DataType.TIMESTAMPTZ)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;title_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)
schema.add_field(<span class="hljs-string">&quot;body_vec&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(field_name=<span class="hljs-string">&quot;title_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)
index_params.add_index(field_name=<span class="hljs-string">&quot;body_vec&quot;</span>, index_type=<span class="hljs-string">&quot;FLAT&quot;</span>, metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)

REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    <span class="hljs-keyword">return</span> (REFERENCE_TIME - timedelta(days=days_ago)).isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.4</span>, <span class="hljs-number">0.9165</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Hybrid search with function chains&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.95</span>, <span class="hljs-number">0.3122</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.1990</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Multi-signal ranking patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">15</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.85</span>, <span class="hljs-number">0.5268</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">0.92</span>, <span class="hljs-number">0.3919</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production indexing checklist&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">5</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;title_vec&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
        <span class="hljs-string">&quot;body_vec&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
]

client.insert(collection_name=collection_name, data=articles)
client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Fuse-sub-searches-and-apply-post-fusion-reranking" class="common-anchor-header">Unire le ricerche secondarie e applicare il riordino post-fusione<button data-href="#Fuse-sub-searches-and-apply-post-fusion-reranking" class="anchor-icon" translate="no">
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
    </button></h2><p>Definire due sotto-ricerche <code translate="no">AnnSearchRequest</code> — una su <code translate="no">title_vec</code> e una su <code translate="no">body_vec</code>— e passare una catena <code translate="no">L2_RERANK</code> di primo livello che inizi con <code translate="no">merge</code> e incorpori poi la freschezza e la popolarità:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

req_title = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

req_body = AnnSearchRequest(
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;body_vec&quot;</span>,
    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},
    limit=<span class="hljs-number">4</span>,
)

<span class="highlighted-comment-line">hybrid_l2_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_fresh_popular&quot;</span>)</span>
<span class="highlighted-comment-line">    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;published_at&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=REFERENCE_TIME_US,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * DAY_US,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;freshness&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">            mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">            weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))</span>
<span class="highlighted-comment-line">    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>

results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=hybrid_l2_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Risultato atteso:</p>
<pre><code translate="no" class="language-plaintext">102 0.9767 Hybrid search with function chains
104 0.8892 Production indexing checklist
103 0.8787 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>L'articolo <code translate="no">102</code> si classifica al primo posto perché combina una forte rilevanza del titolo e del corpo del testo con la massima attualità e un'elevata popolarità. L'articolo <code translate="no">104</code> supera <code translate="no">103</code> grazie alla sua attualità di 5 giorni e alla popolarità più elevata (<code translate="no">0.95</code>), mentre l'articolo <code translate="no">101</code>—nonostante una corrispondenza esatta con <code translate="no">title_vec</code> — esce dalla top 3 perché risale a 60 giorni fa e ha una popolarità bassa.</p>
<p>La catena viene eseguita in ordine dopo il completamento di entrambe le sotto-ricerche:</p>
<ol>
<li><code translate="no">merge(&quot;weighted&quot;, weights=[0.6, 0.4], norm_score=True)</code> deduplica i candidati tra <code translate="no">req_title</code> e <code translate="no">req_body</code> e scrive il punteggio fuso iniziale su <code translate="no">$score</code>.</li>
<li>Il primo <code translate="no">map</code> calcola <code translate="no">freshness</code> a partire da <code translate="no">published_at</code>.</li>
<li>Il secondo <code translate="no">map</code> combina i valori fusi <code translate="no">$score</code>, <code translate="no">freshness</code> e <code translate="no">popularity</code>, mentre il terzo <code translate="no">map</code> arrotonda <code translate="no">$score</code> a quattro cifre decimali.</li>
<li><code translate="no">sort</code> ordina i candidati in base al valore finale di <code translate="no">$score</code> in ordine decrescente (in caso di parità, in base a <code translate="no">$id</code> in ordine crescente), mentre <code translate="no">limit(3)</code> conserva i primi tre risultati.</li>
</ol>
<div class="alert note">
<blockquote>
<p>Se si omette <code translate="no">limit(...)</code> da una catena L2 ibrida di primo livello, Milvus applica <code translate="no">limit</code> e <code translate="no">offset</code> da <code translate="no">hybrid_search()</code>. Quando si include un L2 esplicito <code translate="no">limit(...)</code>, tale operatore controlla l'impaginazione finale.</p>
</blockquote>
</div>
<h2 id="Choose-a-merge-strategy" class="common-anchor-header">Scegliere una strategia di unione<button data-href="#Choose-a-merge-strategy" class="anchor-icon" translate="no">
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
    </button></h2><p>Selezionare la strategia « <code translate="no">merge</code> » (Migliore tra due) in base al fatto che le ricerche secondarie presentino distribuzioni dei punteggi comparabili:</p>
<table>
<thead>
<tr><th style="text-align:left">Strategia</th><th style="text-align:left">Quando sceglierla</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left">Le ricerche secondarie utilizzano metriche diverse o scale di punteggio incompatibili (come l'<code translate="no">COSINE</code> denso e l'<code translate="no">BM25</code> sparso), in cui la posizione in classifica è più importante dell'entità del punteggio grezzo.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">I punteggi di similarità grezzi sono significativi e si desiderano pesi espliciti per ogni percorso.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code>, <code translate="no">&quot;sum&quot;</code>, <code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Si desidera un'aggregazione dei punteggi con pesi uguali tra le ricerche secondarie senza pesi per percorso.</td></tr>
</tbody>
</table>
<p>Ad esempio, passare alla Reciprocal Rank Fusion basata sul rango senza segnali aziendali post-fusione modifica drasticamente la classifica:</p>
<pre><code translate="no" class="language-python">rrf_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

rrf_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=rrf_chain,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> rrf_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Risultato atteso:</p>
<pre><code translate="no" class="language-plaintext">101 0.0162 Vector search basics
102 0.0161 Hybrid search with function chains
103 0.0159 Multi-signal ranking patterns
<button class="copy-code-btn"></button></code></pre>
<p>Senza aggiustamenti di freschezza o popolarità, la RRF basata sul ranking riporta l’articolo <code translate="no">101</code> al primo posto poiché si classifica al primo posto nel percorso <code translate="no">title_vec</code>, a cui è assegnato un peso maggiore (<code translate="no">0.7</code>).</p>
<p>Per gli intervalli completi dei parametri e i valori predefiniti per ogni strategia di " <code translate="no">merge</code> ", consultare <a href="/docs/it/function-chain-reference.md">il Riferimento alla catena di funzioni</a>.</p>
<h2 id="Rescore-individual-sub-searches-at-L0-or-L1" class="common-anchor-header">Ricalcolare il punteggio delle singole sotto-ricerche a L0 o L1<button data-href="#Rescore-individual-sub-searches-at-L0-or-L1" class="anchor-icon" translate="no">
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
    </button></h2><p>Quando un percorso di richiamo necessita di una propria valutazione preliminare o di una selezione dei candidati prima della fusione, collegare una catena di " <code translate="no">L0_RERANK</code> " o " <code translate="no">L1_RERANK</code> " direttamente a quel <code translate="no">AnnSearchRequest</code>.</p>
<p>L'esempio riportato di seguito integra <code translate="no">popularity</code> in <code translate="no">req_title</code> a <code translate="no">L0_RERANK</code> lasciando inalterato <code translate="no">req_body</code>, quindi fonde entrambi i percorsi a livello superiore <code translate="no">L2_RERANK</code> senza fasi di <code translate="no">map</code> successive alla fusione:</p>
<pre><code translate="no" class="language-python"><span class="highlighted-comment-line">title_l0_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;title_popularity_l0&quot;</span>).<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">    <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">    fn.num_combine(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.8</span>, <span class="hljs-number">0.2</span>],</span>
<span class="highlighted-comment-line">    ),</span>
<span class="highlighted-comment-line">)</span>
<span class="highlighted-comment-line"></span>
<span class="highlighted-comment-line">req_title_with_l0 = AnnSearchRequest(</span>
<span class="highlighted-comment-line">    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],</span>
<span class="highlighted-comment-line">    anns_field=<span class="hljs-string">&quot;title_vec&quot;</span>,</span>
<span class="highlighted-comment-line">    param={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>, <span class="hljs-string">&quot;params&quot;</span>: {}},</span>
<span class="highlighted-comment-line">    limit=<span class="hljs-number">4</span>,</span>
<span class="highlighted-comment-line">    function_chains=title_l0_chain,</span>
<span class="highlighted-comment-line">)</span>

fusion_only_l2 = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;weighted_fusion&quot;</span>)
    .merge(<span class="hljs-string">&quot;weighted&quot;</span>, weights=[<span class="hljs-number">0.6</span>, <span class="hljs-number">0.4</span>], norm_score=<span class="hljs-literal">True</span>)
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)

sub_chain_results = client.hybrid_search(
    collection_name=collection_name,
    reqs=[req_title_with_l0, req_body],
    limit=<span class="hljs-number">3</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
    function_chains=fusion_only_l2,
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> sub_chain_results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>Risultato atteso:</p>
<pre><code translate="no" class="language-plaintext">102 0.8401 Hybrid search with function chains
103 0.8174 Multi-signal ranking patterns
104 0.8127 Production indexing checklist
<button class="copy-code-btn"></button></code></pre>
<p>Il punteggio <code translate="no">req_title</code> assegnato da <code translate="no">popularity</code> a L0 abbassa l'articolo <code translate="no">101</code> prima ancora che la fusione venga eseguita, facendolo uscire dalla top 3 senza aggiungere alcun operatore post-fusione <code translate="no">map</code>. Poiché in questo caso non viene applicato alcun decadimento di freschezza post-fusione, l'articolo <code translate="no">103</code> rimane davanti a <code translate="no">104</code>.</p>
<p>Quando una catena di ricerca secondaria riscrive <code translate="no">$score</code>, Milvus conserva il punteggio riscritto nella fusione di primo livello anziché rinormalizzarlo come metrica di distanza non modificata. Le variabili intermedie create in una catena di ricerca secondaria non vengono trasferite ad altre ricerche secondarie né alla catena L2 di primo livello.</p>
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
    </button></h2><p>Eliminare la raccolta di campioni al termine:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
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
<li>Esaminare tutte le strategie di <code translate="no">merge</code>, le matrici di fase e i limiti nella <a href="/docs/it/function-chain-reference.md">Guida di riferimento alla catena di funzioni</a>.</li>
<li>Scopri come assegnare un punteggio ai candidati con un modello addestrato a livello L0 in " <a href="/docs/it/rerank-with-xgboost.md">Rerank with XGBoost</a>".</li>
<li>Confronta gli approcci e converti le pipeline autonome di " <code translate="no">WeightedRanker</code> " o " <code translate="no">RRFRanker</code> " in " <a href="/docs/it/choose-between-function-chain-and-rerank-functions.md">Scegli tra Function Chain e Rerank Functions</a>".</li>
</ul>
