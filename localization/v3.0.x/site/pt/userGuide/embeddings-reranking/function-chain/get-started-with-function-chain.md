---
id: get-started-with-function-chain.md
title: Introdução à Function ChainCompatible with Milvus 3.0.0+
summary: >-
  Criar e executar uma cadeia de funções L2 de ponta a ponta que combine a
  semelhança vetorial, a atualidade e a popularidade para reordenar os
  resultados da pesquisa.
beta: Milvus 3.0.0+
---
<h1 id="Get-Started-with-Function-Chain" class="common-anchor-header">Introdução à Function Chain<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Get-Started-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>Suponha que esteja a criar uma pesquisa de artigos que deva dar prioridade a artigos recentes e populares, a par da relevância semântica. A pesquisa vetorial fornece candidatos iniciais e pontuações de similaridade, enquanto a coleção também armazena a data de publicação de cada artigo em <code translate="no">published_at</code> e uma pontuação de popularidade pré-calculada (em que quanto mais alta, melhor) em <code translate="no">popularity</code>.</p>
<p>Neste tutorial, irá criar uma coleção de cinco artigos, executar uma pesquisa vetorial de referência para observar a classificação baseada apenas na semelhança e, em seguida, aplicar uma Cadeia de Funções L2 que obtém a atualidade a partir de <code translate="no">published_at</code>, combina a atualidade e a popularidade com a semelhança vetorial e devolve os três artigos melhor classificados.</p>
<h2 id="Prerequisites" class="common-anchor-header">Pré-requisitos<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de começar, prepare o seguinte ambiente:</p>
<ul>
<li>Uma instância do Milvus em funcionamento (acessível em <code translate="no">http://localhost:19530</code>).</li>
<li>O SDK do cliente Milvus:</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus
<button class="copy-code-btn"></button></code></pre>
<h2 id="Prepare-the-sample-collection" class="common-anchor-header">Prepare a coleção de amostras<button data-href="#Prepare-the-sample-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>Ligue-se ao Milvus e prepare uma coleção descartável denominada <code translate="no">function_chain_quickstart</code>. Renomeie- <code translate="no">collection_name</code> se pretender preservar uma coleção existente com esse nome:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_quickstart&quot;</span>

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
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;FLAT&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>,
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Insira cinco artigos de amostra associados a um carimbo de data/hora de referência fixo (<code translate="no">2026-01-01T00:00:00Z</code>) para que as pontuações de atualidade e a ordem de classificação sejam reproduzíveis em cada execução. <code translate="no">published_at</code> fornece o carimbo de data/hora para o cálculo da atualidade, e <code translate="no">popularity</code> fornece uma pontuação pré-calculada normalizada para <code translate="no">[0, 1]</code>:</p>
<pre><code translate="no" class="language-python">REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    <span class="hljs-keyword">return</span> timestamp.isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Function chain quickstart&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.995</span>, <span class="hljs-number">0.1</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Ranking with multiple signals&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">30</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.2</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production vector search&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">10</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.8</span>, <span class="hljs-number">0.6</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">105</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Schema design patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.30</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;insert_count=<span class="hljs-subst">{insert_result[<span class="hljs-string">&#x27;insert_count&#x27;</span>]}</span>&quot;</span>)

client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>Confirme se todas as cinco entidades foram inseridas:</p>
<pre><code translate="no" class="language-plaintext">insert_count=5
<button class="copy-code-btn"></button></code></pre>
<h2 id="Run-a-baseline-search" class="common-anchor-header">Execute uma pesquisa de referência<button data-href="#Run-a-baseline-search" class="anchor-icon" translate="no">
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
    </button></h2><p>Recupere os cinco artigos classificados exclusivamente com base na semelhança <code translate="no">COSINE</code> antes de aplicar uma cadeia de funções:</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
    <span class="hljs-string">&quot;params&quot;</span>: {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> baseline[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>A pesquisa de referência devolve:</p>
<pre><code translate="no" class="language-plaintext">101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
<button class="copy-code-btn"></button></code></pre>
<p>O ID <code translate="no">101</code> ocupa o primeiro lugar porque a sua incorporação corresponde exatamente ao vetor de consulta — apesar de ter 60 dias e uma pontuação de popularidade baixa (<code translate="no">0.20</code>), enquanto o ID <code translate="no">102</code> é quase tão semelhante (<code translate="no">0.9950</code>), publicado em <code translate="no">REFERENCE_TIME</code> e muito mais popular (<code translate="no">0.90</code>).</p>
<h2 id="Define-and-run-the-L2-function-chain" class="common-anchor-header">Definir e executar a cadeia de funções L2<button data-href="#Define-and-run-the-L2-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Construa uma cadeia <code translate="no">L2_RERANK</code> (para comparar L2 com L0 e L1, consulte <a href="/docs/pt/function-chain-overview.md">a Visão Geral da Cadeia de Funções</a>) que calcule uma pontuação de atualidade a partir de <code translate="no">published_at</code>, combine <code translate="no">$score</code>, <code translate="no">freshness</code> e <code translate="no">popularity</code>, ordene os candidatos pela versão reescrita de <code translate="no">$score</code> e retenha os três artigos principais:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

<span class="highlighted-comment-line">multisignal_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(</span>
<span class="highlighted-comment-line">        FunctionChainStage.L2_RERANK,</span>
<span class="highlighted-comment-line">        name=<span class="hljs-string">&quot;multisignal_rerank&quot;</span>,</span>
<span class="highlighted-comment-line">    )</span>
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
<span class="highlighted-comment-line">    .sort(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        desc=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p>O Milvus executa estes operadores por ordem:</p>
<ol>
<li>O primeiro <code translate="no">map</code> avalia o decaimento exponencial em <code translate="no">published_at</code> (em microssegundos de época) e grava o resultado na variável intermédia <code translate="no">freshness</code>. Um artigo publicado em <code translate="no">REFERENCE_TIME</code> recebe <code translate="no">1.0</code>, e a pontuação divide-se pela metade a cada 30 dias a partir de <code translate="no">REFERENCE_TIME</code>.</li>
<li>O segundo <code translate="no">map</code> calcula <code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> e grava o resultado de volta em <code translate="no">$score</code>. A atualização de <code translate="no">$score</code> altera as pontuações sem reordenar os candidatos.</li>
<li><code translate="no">sort</code> ordena os candidatos pela função « <code translate="no">$score</code> » reescrita, em ordem decrescente, utilizando « <code translate="no">$id</code> » em ordem crescente para desempatar.</li>
<li><code translate="no">limit(3)</code> mantém os três primeiros candidatos nessa ordem.</li>
</ol>
<p>Para todas as opções de operadores e expressões, consulte <a href="/docs/pt/function-chain-reference.md">a Referência à Cadeia de Funções</a>.</p>
<div class="alert note">
<blockquote>
<p>Os pesos expressam a importância relativa sem normalizar as entradas. Antes de combinar sinais em produção, confirme que todos os sinais utilizam a mesma direção e uma escala comparável — em particular, não é garantido que as pontuações de <code translate="no">COSINE</code> se enquadrem em <code translate="no">[0, 1]</code>.</p>
</blockquote>
</div>
<p>Passe <code translate="no">multisignal_chain</code> para o mesmo pedido de pesquisa através de <code translate="no">function_chains</code>:</p>
<pre><code translate="no" class="language-python">results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=multisignal_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>A pesquisa reclassificada devolve:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
<button class="copy-code-btn"></button></code></pre>
<h2 id="Compare-the-results" class="common-anchor-header">Compare os resultados<button data-href="#Compare-the-results" class="anchor-icon" translate="no">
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
    </button></h2><p>A cadeia de funções atualiza as pontuações dos candidatos, altera a ordem de classificação e reduz a resposta a três resultados:</p>
<table>
<thead>
<tr><th style="text-align:left">Classificação</th><th style="text-align:left">Sem a cadeia</th><th style="text-align:left">Pontuação</th><th style="text-align:left">Com a cadeia</th><th style="text-align:left">Pontuação</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">1</td><td style="text-align:left">ID <code translate="no">101</code></td><td style="text-align:left">1,0000</td><td style="text-align:left">ID <code translate="no">102</code></td><td style="text-align:left">0,9865</td></tr>
<tr><td style="text-align:left">2</td><td style="text-align:left">ID <code translate="no">102</code></td><td style="text-align:left">0,9950</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,8659</td></tr>
<tr><td style="text-align:left">3</td><td style="text-align:left">ID <code translate="no">103</code></td><td style="text-align:left">0,9798</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8137</td></tr>
<tr><td style="text-align:left">4</td><td style="text-align:left">ID <code translate="no">104</code></td><td style="text-align:left">0,8000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
<tr><td style="text-align:left">5</td><td style="text-align:left">ID <code translate="no">105</code></td><td style="text-align:left">0,6000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
</tbody>
</table>
<p>O ID <code translate="no">102</code> passa para o primeiro lugar depois de a atualidade e a popularidade contribuírem para <code translate="no">$score</code>. O ID <code translate="no">104</code> entra no top três, e <code translate="no">limit(3)</code> elimina os restantes candidatos.</p>
<p>Verifique se <code translate="no">output_fields=[&quot;title&quot;]</code> controla a projeção da resposta independentemente dos campos lidos pela cadeia:</p>
<pre><code translate="no" class="language-python">first_hit = results[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

<span class="hljs-built_in">print</span>(first_hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{first_hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;published_at&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;popularity&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;freshness&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>A inspeção confirma que nem os campos de entrada da cadeia nem a sua variável intermédia aparecem em <code translate="no">entity</code>:</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 {&#x27;title&#x27;: &#x27;Function chain quickstart&#x27;}
False
False
False
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">Limpar<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>Elimine a coleção de amostras após concluir o tutorial:</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Next-steps" class="common-anchor-header">Próximos passos<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Combine o recall multivectorial e aplique a reclassificação pós-fusão na <a href="/docs/pt/rerank-hybrid-search-with-function-chain.md">Pesquisa Híbrida Rerank com Cadeia de Funções</a>.</li>
<li>Atribua pontuações às características tabulares no nível L0 na <a href="/docs/pt/rerank-with-xgboost.md">reclassificação com o XGBoost</a>.</li>
<li>Compare abordagens e converta os classificadores existentes em <a href="/docs/pt/choose-between-function-chain-and-rerank-functions.md">«Escolher entre a Cadeia de Funções e as Funções de Rerank</a>».</li>
<li>Consulte <a href="/docs/pt/function-chain-reference.md">a Referência da Cadeia de Funções</a> para todas as etapas suportadas (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code>, <code translate="no">L2_RERANK</code>), pesquisa híbrida <code translate="no">merge</code>, expressões integradas (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>) e regras de compatibilidade.</li>
<li>Leia <a href="/docs/pt/function-chain-overview.md">a Visão geral da cadeia de funções</a> para compreender como a cadeia de funções funciona nos QueryNodes e no Proxy.</li>
</ul>
