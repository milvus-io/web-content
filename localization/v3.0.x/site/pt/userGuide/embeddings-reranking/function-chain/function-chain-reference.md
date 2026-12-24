---
id: function-chain-reference.md
title: Referência à Cadeia de FunçõesCompatible with Milvus 3.0.0+
summary: >-
  Referência relativa às etapas da cadeia de funções, operadores, expressões
  incorporadas, regras de fusão de pesquisa híbrida e limites de
  compatibilidade.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Referência à Cadeia de Funções<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Utilize a Cadeia de Funções para personalizar a forma como os candidatos da pesquisa e <a href="/docs/pt/multi-vector-search.md">da pesquisa híbrida</a> são combinados, pontuados, ordenados e filtrados. Esta referência documenta a estrutura da cadeia, os operadores, as expressões integradas, o comportamento específico de cada fase, os requisitos mínimos de versão e os limites de compatibilidade.</p>
<p>Para um guia prático completo, consulte <a href="/docs/pt/get-started-with-function-chain.md">Introdução à Cadeia de Funções</a>. Para guias orientados para tarefas, consulte <a href="/docs/pt/rerank-hybrid-search-with-function-chain.md">Reclassificar a Pesquisa Híbrida com a Cadeia de Funções</a>, <a href="/docs/pt/rerank-with-xgboost.md">Reclassificar com o XGBoost</a> e <a href="/docs/pt/choose-between-function-chain-and-rerank-functions.md">Escolher entre a Cadeia de Funções e as Funções de Reclassificação</a>. Para o modelo de execução nos QueryNodes e no Proxy, consulte <a href="/docs/pt/function-chain-overview.md">Visão Geral da Cadeia de Funções</a>.</p>
<h2 id="Version-requirements" class="common-anchor-header">Requisitos de versão<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Versão mínima do servidor por funcionalidade:</p>
<table>
<thead>
<tr><th style="text-align:left">Funcionalidade</th><th style="text-align:left">Versão mínima do servidor</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Pesquisa comum <code translate="no">L0_RERANK</code> e <code translate="no">L2_RERANK</code>, incluindo <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> fase</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Pesquisa híbrida <code translate="no">merge</code> ao nível superior <code translate="no">L2_RERANK</code> e por subpesquisa <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Caminhos de campos dinâmicos (<code translate="no">$meta[...]</code>) como entradas de expressão</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Anatomia de uma cadeia de funções<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Uma cadeia de funções é composta por três camadas: uma <strong>fase</strong> de execução, uma sequência ordenada de <strong>operadores</strong> e <strong>expressões</strong> avaliadas no interior de operadores <code translate="no">map</code>.</p>
<p>O excerto estrutural abaixo omite os argumentos das expressões (preenchidos nas secções <a href="#operators">«Operadores»</a> e <a href="#built-in-expressions">«Expressões incorporadas»</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Cada camada desempenha um papel distinto:</p>
<table>
<thead>
<tr><th style="text-align:left">Camada</th><th style="text-align:left">Função</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Fase</strong></td><td style="text-align:left">Declara onde a cadeia é executada: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> ou <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Operadores</strong></td><td style="text-align:left">Transformações ordenadas aplicadas ao conjunto de candidatos: <code translate="no">merge</code> (apenas na pesquisa híbrida L2), <code translate="no">map</code>, <code translate="no">sort</code> e <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Expressões</strong></td><td style="text-align:left">Cálculos avaliados no interior de <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> e <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Passe uma cadeia ou uma lista de cadeias (no máximo uma por etapa) para ` <code translate="no">function_chains</code> ` em ` <code translate="no">search()</code>`, ` <code translate="no">hybrid_search()</code>` ou ` <code translate="no">AnnSearchRequest</code>`:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Operadores<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilize ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` como o <strong>primeiro e único</strong> operador de fusão numa cadeia de nível superior ` <code translate="no">L2_RERANK</code> ` para <a href="/docs/pt/multi-vector-search.md">pesquisa híbrida</a>. ` <code translate="no">merge</code> ` funde conjuntos de candidatos de todas as sub-pesquisas ` <code translate="no">AnnSearchRequest</code> `, deduplica os resultados por identidade do candidato, calcula o ` <code translate="no">$score</code>` fundido inicial e passa um conjunto de candidatos unificado para os operadores subsequentes ` <code translate="no">map</code>`, ` <code translate="no">sort</code>` e ` <code translate="no">limit</code> `.</p>
<p>O excerto estrutural abaixo mostra uma cadeia L2 híbrida de nível superior que começa com <code translate="no">merge</code>, juntamente com uma cadeia <code translate="no">L0_RERANK</code> opcional por sub-pesquisa num <code translate="no">AnnSearchRequest</code>:</p>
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
<p>Estratégias e parâmetros « <code translate="no">merge</code> » suportados:</p>
<table>
<thead>
<tr><th style="text-align:left">Estratégia</th><th style="text-align:left">Parâmetros aceites</th><th style="text-align:left">Comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (padrão <code translate="no">60</code>, finito em <code translate="no">(0, 16384)</code>), opcional <code translate="no">weights</code> (um valor flutuante em <code translate="no">[0, 1]</code> por sub-pesquisa)</td><td style="text-align:left">Fusão de classificações recíprocas entre sub-pesquisas. Rejeita <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Obrigatório <code translate="no">weights</code> (um valor float em <code translate="no">[0, 1]</code> por sub-pesquisa), opcional <code translate="no">norm_score</code> (o valor predefinido é <code translate="no">True</code> no PyMilvus; <code translate="no">false</code> no servidor, se omitido)</td><td style="text-align:left">Combinação linear ponderada das pontuações das sub-pesquisas. Rejeita <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Opcional <code translate="no">norm_score</code> (por predefinição, <code translate="no">True</code> no PyMilvus; <code translate="no">false</code> no servidor, se omitido)</td><td style="text-align:left">Mantém a pontuação máxima entre as sub-pesquisas. Rejeita <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Opcional <code translate="no">norm_score</code> (por predefinição, <code translate="no">True</code> no PyMilvus; <code translate="no">false</code> no servidor, se omitido)</td><td style="text-align:left">Soma as pontuações das sub-pesquisas. Rejeita <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Opcional <code translate="no">norm_score</code> (por predefinição, <code translate="no">True</code> no PyMilvus; <code translate="no">false</code> no servidor, se omitido)</td><td style="text-align:left">Calcula a média das pontuações nas sub-pesquisas que corresponderam ao candidato. Rejeita <code translate="no">weights</code> e <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Restrições para <code translate="no">merge</code>:</p>
<ul>
<li>Válido apenas no índice <code translate="no">0</code> de uma cadeia de nível superior <code translate="no">L2_RERANK</code> em <code translate="no">hybrid_search()</code>.</li>
<li>Rejeitado em <code translate="no">search()</code> normal e dentro de <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>Quando <code translate="no">weights</code> é especificado, o seu comprimento deve corresponder ao número de sub-pesquisas <code translate="no">AnnSearchRequest</code>, e cada peso deve ser finito e estar dentro de <code translate="no">[0, 1]</code>.</li>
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
    </button></h3><p><code translate="no">map(output, expr)</code> avalia uma expressão para cada candidato e grava o valor calculado em <code translate="no">output</code>. <code translate="no">map</code> não altera nem a ordem nem o número de candidatos, nem modifica as entidades armazenadas.</p>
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
<p>O destino <code translate="no">output</code> determina como as etapas posteriores utilizam o resultado:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> valor</th><th style="text-align:left">Função</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Nome definido pelo utilizador (por exemplo, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Armazena uma variável intermédia que pode ser lida através de « <code translate="no">col(&quot;freshness&quot;)</code> » em operadores posteriores da mesma cadeia. Não é devolvida em « <code translate="no">output_fields</code> ».</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Substitui o campo de sistema atual do candidato « <code translate="no">$score</code> » para cálculos subsequentes, ordenação e pontuação da resposta.</td></tr>
</tbody>
</table>
<p>Entre os campos do sistema, apenas <code translate="no">$score</code> é gravável; <code translate="no">$id</code> é de leitura única, e a gravação de qualquer outro nome de sistema com o prefixo <code translate="no">$</code> é rejeitada.</p>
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> reordena os candidatos de forma independente para cada vetor de consulta, sem alterar as pontuações nem remover candidatos.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parâmetro</th><th style="text-align:left">Finalidade</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Chave de ordenação principal como um nome de campo ou referência <code translate="no">col(...)</code> a um campo de coleção existente, campo do sistema ou variável intermédia.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Direção de ordenação primária: « <code translate="no">True</code> » (predefinição) coloca os valores maiores em primeiro lugar; « <code translate="no">False</code> » coloca os valores menores em primeiro lugar.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Chave secundária opcional (nome de campo ou <code translate="no">col(...)</code>) utilizada quando os valores primários são iguais. Ordena sempre em ordem ascendente.</td></tr>
</tbody>
</table>
<p>Escolha « <code translate="no">desc</code> » consoante se os valores mais altos ou mais baixos forem melhores — consulte <a href="/docs/pt/metric.md">«Tipos de métricas»</a> para as pontuações originais da pesquisa vetorial, ou faça corresponder a polaridade da sua pontuação reescrita após « <code translate="no">map</code> ». « <code translate="no">sort</code> » aceita referências a campos em vez de expressões de cálculo; calcule primeiro os valores derivados num « <code translate="no">map</code> » anterior.</p>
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> retém até <code translate="no">limit</code> candidatos da ordem atual por vetor de consulta, após ignorar <code translate="no">offset</code> candidatos. Não ordena os candidatos nem calcula pontuações.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Parâmetro</th><th style="text-align:left">Finalidade</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Número máximo de candidatos a reter após <code translate="no">offset</code>. Deve ser um número inteiro positivo.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Número de candidatos principais a ignorar antes de reter os resultados. Deve ser um número inteiro não negativo. O valor predefinido é <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>Colocar « <code translate="no">sort</code> » antes de « <code translate="no">limit</code> » ao selecionar os candidatos com melhor classificação. « <code translate="no">limit</code> » é um limite superior: se restarem menos candidatos após « <code translate="no">offset</code> », o Milvus retém apenas os que estão disponíveis e não recupera entidades adicionais.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Expressões integradas<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Passe expressões para <code translate="no">map(output, expr)</code> e faça referência a campos de entrada de coleções, campos do sistema (<code translate="no">$id</code>, <code translate="no">$score</code>) ou variáveis intermédias anteriores através de <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Entradas JSON e de campos dinâmicos<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Uma entrada de expressão também pode ser um caminho entre parênteses que lê um valor aninhado dentro de um campo JSON ou do <a href="/docs/pt/enable-dynamic-field.md">campo dinâmico</a>, utilizando a mesma sintaxe de identificador que as expressões de filtro:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>O Milvus resolve um nome de entrada nesta ordem: um nome exato de campo do esquema é resolvido como esse campo; uma referência entre colchetes cujo prefixo seja um campo JSON é resolvida como um caminho dentro desse campo; e uma referência do tipo <code translate="no">$meta[...]</code> é resolvida como um caminho dentro do campo dinâmico. Tudo o resto é rejeitado.</p>
<table>
<thead>
<tr><th style="text-align:left">Referência de entrada</th><th style="text-align:left">Resolução</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — nome simples que corresponde a um campo do esquema</td><td style="text-align:left">O campo da coleção.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — o prefixo é um campo JSON</td><td style="text-align:left">Caminho dentro desse campo JSON.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Caminho dentro do campo dinâmico.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — nome simples que não corresponde a nenhum campo do esquema</td><td style="text-align:left"><strong>Rejeitado.</strong> As entradas de campos dinâmicos devem utilizar a sintaxe explícita <code translate="no">$meta[...]</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> ou <code translate="no">col(&quot;$meta&quot;)</code> — raiz completa do JSON</td><td style="text-align:left"><strong>Rejeitado.</strong> Especifique um caminho em vez disso.</td></tr>
</tbody>
</table>
<p>Regras adicionais:</p>
<ul>
<li>As raízes JSON e os caminhos JSON não podem ser utilizados como saídas « <code translate="no">map</code> »; apenas as saídas nomeadas e « <code translate="no">$score</code> » são graváveis.</li>
<li>Uma entrada JSON-path requer um tipo de dados de entrada explícito. As sugestões suportadas são <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> e <code translate="no">VARCHAR</code>, e a sugestão deve corresponder ao tipo de valor JSON armazenado (<code translate="no">JSON</code>, por si só, é rejeitado). As entradas de campo simples aceitam uma sugestão opcional, que deve ser compatível com o tipo de dados do campo.</li>
</ul>
<p>As sugestões de tipo de dados são fornecidas por cada operador « <code translate="no">map</code> » através do parâmetro « <code translate="no">$input_data_types</code> » do operador: um array de valores de enumeração de tipos de dados, um por entrada da expressão na ordem de entrada, cujo comprimento deve ser igual ao número de entradas do operador.</p>
<div class="alert note">
<p><strong>Suporte do SDK</strong>: a partir das versões do SDK associadas ao Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), nenhum SDK expõe um parâmetro dedicado de sugestão de tipo — os construtores « <code translate="no">map()</code> » e « <code translate="no">fn.*</code> » do pymilvus não passam « <code translate="no">$input_data_types</code> », pelo que as entradas «JSON-path» e «dynamic-path» ainda não são utilizáveis através das APIs públicas do pymilvus. Até que o seu SDK exponha o parâmetro de sugestão, utilize em vez disso campos de esquema simples nas expressões.</p>
</div>
<p>Resumo das expressões integradas:</p>
<table>
<thead>
<tr><th style="text-align:left">Expressão</th><th style="text-align:left">Fases suportadas</th><th style="text-align:left">Campos de entrada</th><th style="text-align:left">Tipo de saída</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo numérico ou de tipo « <code translate="no">TIMESTAMPTZ</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code> em <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 ou mais campos numéricos</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 campo « <code translate="no">FLOAT</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Apenas L2</td><td style="text-align:left">1 campo « <code translate="no">VARCHAR</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 ou mais campos de características numéricas</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> converte a distância a partir de um ponto de referência numa pontuação de decaimento « <code translate="no">FLOAT</code> » no « <code translate="no">[0, 1]</code> ».</p>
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
<tr><th style="text-align:left">Parâmetro</th><th style="text-align:left">Obrigatório</th><th style="text-align:left">Restrições e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sim</td><td style="text-align:left"><code translate="no">col(...)</code> que faça referência a um campo numérico ou a um campo « <code translate="no">TIMESTAMPTZ</code> » (avaliado em microssegundos de época).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Curva de decaimento: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> ou <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Ponto de referência em que o valor de decaimento é igual a « <code translate="no">1.0</code> ». Deve utilizar a mesma unidade que « <code translate="no">value</code> ».</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Distância a partir de <code translate="no">origin</code> (para além de <code translate="no">offset</code>) onde a pontuação atinge <code translate="no">decay</code>. Deve ser <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Não</td><td style="text-align:left">Distância do patamar de decaimento zero em torno de <code translate="no">origin</code>. Deve ser <code translate="no">&gt;= 0</code>. O valor predefinido é <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">Não</td><td style="text-align:left">Pontuação-alvo à distância <code translate="no">origin ± (offset + scale)</code>. Deve satisfazer <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. O valor predefinido é <code translate="no">0.5</code>.</td></tr>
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> combina duas ou mais entradas numéricas num único valor <code translate="no">FLOAT</code>. Se algum valor de entrada de um candidato for NULL, o valor de saída combinado é NULL.</p>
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
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Cálculo</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Soma todos os valores de entrada (por predefinição).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Multiplica todos os valores de entrada.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Seleciona o menor valor de entrada.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Seleciona o maior valor de entrada.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Calcula a média aritmética de todos os valores introduzidos.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Multiplica cada valor de entrada pelo seu peso correspondente no « <code translate="no">weights</code> » e soma os produtos.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> É obrigatório quando se utiliza o modo « <code translate="no">mode=&quot;weighted&quot;</code> » (com um peso numérico por entrada na ordem correspondente) e é rejeitado em todos os outros modos. Os pesos expressam a importância relativa sem normalizar os intervalos de entrada — consulte <a href="/docs/pt/metric.md">«Tipos de métricas»</a> para a semântica das pontuações de distância e semelhança.</p>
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Arredonda um campo de entrada « <code translate="no">FLOAT</code> » (ponto flutuante de 32 bits) para « <code translate="no">decimal</code> » casas decimais e produz um valor « <code translate="no">FLOAT</code> ». Não são aceites entradas « <code translate="no">DOUBLE</code> » nem inteiras. Os valores «NULL» permanecem «NULL».</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> deve ser um número inteiro compreendido entre <code translate="no">0</code> e <code translate="no">6</code>. O arredondamento altera a própria pontuação numérica; se o arredondamento criar empates na pontuação, passe <code translate="no">tie_break_col</code> para um <code translate="no">sort</code> subsequente.</p>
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> é executado <strong>apenas</strong> no <strong>L2</strong> e chama um serviço externo de reclassificação para atribuir uma pontuação a um único campo de texto <code translate="no">VARCHAR</code> em relação a cadeias de consulta, produzindo uma pontuação <code translate="no">FLOAT</code>. Os valores de texto NULL são tratados como cadeias vazias.</p>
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
<tr><th style="text-align:left">Parâmetro</th><th style="text-align:left">Obrigatório</th><th style="text-align:left">Restrições e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Sim</td><td style="text-align:left"><code translate="no">col(...)</code> referenciando um campo de texto <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Lista não vazia de cadeias de consulta não vazias. O comprimento da lista deve corresponder ao número de vetores de consulta (<code translate="no">nq</code>) no pedido de pesquisa.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> e opções do fornecedor</td><td style="text-align:left">Sim</td><td style="text-align:left">Parâmetros do fornecedor de reclassificação externo encaminhados para o fornecedor configurado (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> ou <code translate="no">huggingface</code>). Consulte <a href="/docs/pt/model-ranker-overview.md">a Visão Geral do Model Ranker</a> para conhecer as opções e credenciais do fornecedor.</td></tr>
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> avalia um modelo UBJ XGBoost registado no QueryNode (<strong>L0</strong>) e gera uma pontuação de previsão « <code translate="no">FLOAT</code> ». Registe primeiro o ficheiro do modelo UBJ utilizando <a href="/docs/pt/manage-file-resources.md">«Gerir Recursos de Ficheiros</a>».</p>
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
<tr><th style="text-align:left">Parâmetro</th><th style="text-align:left">Obrigatório</th><th style="text-align:left">Restrições e comportamento</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Uma ou mais entradas de características numéricas posicionais <code translate="no">col(...)</code> que correspondam ao número e à ordem das características do modelo UBJ treinado. Não são suportados argumentos literais.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Sim</td><td style="text-align:left">Nome não vazio do recurso de ficheiro registado que aponta para o modelo UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">Não</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (aplica transformações de objetivo do modelo suportadas, como sigmoide para <code translate="no">binary:logistic</code>, por predefinição) ou <code translate="no">&quot;raw&quot;</code> (retorna a margem da árvore em bruto).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> não está disponível no L2 porque o Proxy não sincroniza recursos de ficheiro.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Comportamento específico do estágio<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>A etapa declarada controla quais operadores e expressões são permitidos, qual o âmbito de candidatos que a cadeia vê e se o Milvus aplica operações finais automáticas. Para orientação conceptual sobre a escolha entre L0, L1 e L2, consulte <a href="/docs/pt/function-chain-overview.md">a Visão Geral da Cadeia de Funções</a>.</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Matriz de capacidades dos estágios<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Todos os três estágios suportam ` <code translate="no">fn.decay(...)</code>`, ` <code translate="no">fn.num_combine(...)</code>` e ` <code translate="no">fn.round_decimal(...)</code>`. A matriz lista a disponibilidade de operadores e expressões específicas de cada estágio:</p>
<table>
<thead>
<tr><th style="text-align:left">Tipo de pesquisa</th><th style="text-align:left">Etapa</th><th style="text-align:left">Operadores suportados</th><th style="text-align:left">Expressões específicas da etapa</th><th style="text-align:left">Ordenação e paginação pós-cadeia</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Pesquisa normal</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordenação automática por « <code translate="no">$score</code> » DESC, « <code translate="no">$id</code> » ASC.</td></tr>
<tr><td style="text-align:left">Pesquisa normal</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordenação automática por <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC após todas as operações L1.</td></tr>
<tr><td style="text-align:left">Pesquisa normal</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Sem ordenação automática por <code translate="no">sort</code> ou <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Pesquisa híbrida (por <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Ordenação automática por « <code translate="no">$score</code> » DESC, « <code translate="no">$id</code> » ASC dentro dessa sub-pesquisa.</td></tr>
<tr><td style="text-align:left">Pesquisa híbrida (conforme <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Ordenação automática por <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC dentro dessa sub-pesquisa.</td></tr>
<tr><td style="text-align:left">Pesquisa híbrida (nível superior <code translate="no">hybrid_search</code>)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (obrigatória em primeiro lugar), seguida de <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Não há « <code translate="no">sort</code> » automático após operações do utilizador; se não for especificado um « <code translate="no">limit</code> » de nível 2, aplica-se o pedido híbrido <code translate="no">limit</code> e <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Detalhes de execução por fase<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Executa-se por segmento dentro de cada QueryNode antes da redução local do segmento. Como o Milvus ordena automaticamente os candidatos de cada segmento por <code translate="no">$score</code> em ordem decrescente (desempate por <code translate="no">$id</code> em ordem crescente) após o L0, a reescrita de <code translate="no">$score</code> altera quais candidatos sobrevivem à redução do segmento. <code translate="no">sort</code> e <code translate="no">limit</code> são rejeitados no L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: É executado em cada QueryNode após a redução de segmentos local e antes de devolver os candidatos a montante. As funções definidas pelo utilizador <code translate="no">sort</code> e <code translate="no">limit</code> são executadas localmente nesse QueryNode — os candidatos removidos por um <code translate="no">limit</code> de L1 não podem chegar à redução a montante ou a L2 — e o Milvus normaliza então os candidatos sobreviventes por ordem descendente de <code translate="no">$score</code> e ascendente de <code translate="no">$id</code> antes de os devolver a montante.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Executa-se no Proxy após a redução entre QueryNodes (e após <code translate="no">merge</code> na pesquisa híbrida). Na pesquisa normal, o Milvus não acrescenta um <code translate="no">sort</code> ou <code translate="no">limit</code> implícito; adicione explicitamente <code translate="no">sort</code> após reescrever <code translate="no">$score</code> para que a pontuação reescrita determine a ordem da resposta.</li>
</ul>
<p>As variáveis intermédias têm o seu âmbito estritamente limitado à cadeia que as criou. Não são transferidas entre etapas (<code translate="no">L0 → L1 → L2</code>), entre sub-pesquisas híbridas, nem de sub-pesquisas para uma cadeia híbrida L2 de nível superior.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Compatibilidade e limites<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Consulte as seguintes regras ao nível da solicitação ao combinar a Cadeia de Funções com outras funcionalidades de pesquisa:</p>
<table>
<thead>
<tr><th style="text-align:left">Funcionalidade ou configuração</th><th style="text-align:left">Compatibilidade com a Cadeia de Funções</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">ranker</code> / <code translate="no">function_score</code> (pesquisa normal)</td><td style="text-align:left"><strong>Não é compatível.</strong> A pesquisa comum rejeita pedidos que passem tanto pelo <code translate="no">function_chains</code> como pelo <code translate="no">ranker</code> (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">ranker</code> e <code translate="no">function_score</code> de versão antiga (pesquisa híbrida)</td><td style="text-align:left"><strong>Mutualmente exclusivos ao nível superior.</strong> O <code translate="no">function_chains</code> ao nível superior não pode ser combinado com um <code translate="no">ranker</code> ou <code translate="no">function_score</code> de formato antigo. As cadeias L0/L1 por sub-pesquisa podem coexistir com um <code translate="no">ranker</code> de formato antigo ao nível superior ou um <code translate="no">function_chains</code> de nível L2 ao nível superior, mas não com um <code translate="no">function_score</code> ao nível superior.</td></tr>
<tr><td style="text-align:left"><a href="/docs/pt/with-iterators.md">Iteradores de pesquisa</a></td><td style="text-align:left"><strong>Não compatível.</strong> A Function Chain não pode ser utilizada com iteradores de pesquisa (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Não é compatível.</strong> Os pedidos não podem especificar simultaneamente <code translate="no">order_by</code> e <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/pt/search-aggregation.md">Agregação de pesquisa</a></td><td style="text-align:left"><strong>L1 não é compatível.</strong> As cadeias de <code translate="no">L1_RERANK</code> não podem ser utilizadas com <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/pt/grouping-search.md">Pesquisa agrupada</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Suportada.</strong> Na pesquisa normal, as cadeias L1 e L2 aceitam <code translate="no">group_by_field</code>. Na pesquisa híbrida, o <code translate="no">group_by_field</code> ao nível do pedido é executado em cada subpesquisa, enquanto a cadeia L2 de nível superior é responsável pela ordenação e modelagem finais após <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Independente.</strong> O Milvus recupera automaticamente os campos da coleção referenciados pela cadeia sem os adicionar à resposta; apenas os campos listados em <code translate="no">output_fields</code> aparecem em cada entidade devolvida. Consulte <a href="/docs/pt/function-chain-overview.md">a Visão Geral da Cadeia de Funções</a> para conhecer o fluxo de projeção de entrada versus saída.</td></tr>
<tr><td style="text-align:left">Os campos do sistema</td><td style="text-align:left"><code translate="no">$id</code> é de leitura apenas; <code translate="no">$score</code> é legível e gravável. A gravação de qualquer outro nome de sistema com o prefixo <code translate="no">$</code> é rejeitada.</td></tr>
<tr><td style="text-align:left">Cardinalidade das etapas</td><td style="text-align:left">No máximo uma cadeia por etapa numa solicitação; etapas duplicadas e cadeias vazias (operadores nulos) são rejeitadas.</td></tr>
</tbody>
</table>
