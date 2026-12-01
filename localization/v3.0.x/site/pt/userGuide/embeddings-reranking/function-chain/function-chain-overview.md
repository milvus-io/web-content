---
id: function-chain-overview.md
title: Visão geral da cadeia de funçõesCompatible with Milvus 3.0.0+
summary: >-
  Saiba como o Function Chain define pipelines de reclassificação ordenados e
  sensíveis às fases nos níveis L0, L1 e L2 para pesquisa e pesquisa híbrida.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Visão geral da cadeia de funções<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>A Cadeia de Funções define um pipeline ordenado, reclassificado por pedido, sobre os candidatos produzidos pela pesquisa Milvus e <a href="/docs/pt/multi-vector-search.md">pela pesquisa híbrida</a>. Como cada operação pode utilizar valores produzidos anteriormente na mesma cadeia, é possível definir explicitamente políticas de fusão em várias etapas, pontuação, ordenação e filtragem de candidatos.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Por que razão existem as cadeias de funções<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Considere uma aplicação de pesquisa de conteúdos. A pesquisa vetorial classifica artigos com base na semelhança semântica, mas a semelhança por si só raramente reflete a política de classificação na íntegra. A aplicação pode também precisar de dar preferência a artigos recentes e a conteúdos que os leitores tenham considerado populares.</p>
<p>Essa política de classificação não é um cálculo único: cada etapa depende de valores produzidos por etapas anteriores. A Cadeia de Funções modela esta dependência como um pipeline ordenado:</p>
<ol>
<li>Converta a data de publicação de cada artigo numa pontuação de atualidade.</li>
<li>Combinar a semelhança vetorial, a recência e a popularidade normalizada numa única pontuação de classificação.</li>
<li>Ordene os candidatos de acordo com a pontuação combinada.</li>
<li>Retenha os melhores candidatos.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Como funciona uma cadeia de funções<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Uma cadeia de funções processa os candidatos de pesquisa através de uma sequência ordenada de <strong>operadores</strong>— passos individuais que transformam o conjunto de candidatos, tais como o cálculo de valores (<code translate="no">map</code>), a reordenação de resultados (<code translate="no">sort</code>), o filtragem de resultados (<code translate="no">limit</code>) ou a fusão de subpesquisas híbridas (<code translate="no">merge</code>). O exemplo de pesquisa de artigos abaixo segue uma única cadeia desde as suas entradas, passando por cada operador, até à resposta final da pesquisa.</p>
<h3 id="Inputs" class="common-anchor-header">Entradas<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Antes de qualquer operador ser executado, a pesquisa vetorial compara o vetor de consulta com o campo « <code translate="no">embedding</code> » armazenado e produz um conjunto inicial de candidatos. O diagrama mostra como os campos da coleção e os valores da pesquisa vetorial entram na cadeia:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Entradas candidatas que entram numa cadeia de funções</span>
  
 </span></p>
<p>Cada candidato entra na cadeia com três categorias de valores:</p>
<ul>
<li><strong>Campos do sistema</strong>: o Milvus fornece a chave primária em « <code translate="no">$id</code> » (só de leitura) e o resultado inicial da pesquisa vetorial em « <code translate="no">$score</code> » (legível e gravável).</li>
<li><strong>Campos de entrada da coleção</strong>: o Milvus recupera automaticamente quaisquer campos da coleção referenciados pelas expressões da cadeia — neste caso, <code translate="no">published_at</code> e <code translate="no">popularity</code>.</li>
<li><strong>Sinais derivados</strong>: <code translate="no">published_at</code> é um valor de <code translate="no">TIMESTAMPTZ</code> que representa um tempo absoluto, em vez de um sinal de classificação comparável, pelo que a cadeia o transforma numa pontuação numérica. Em contrapartida, <code translate="no">popularity</code> já armazena uma pontuação pré-calculada, do tipo «quanto mais alto, melhor», normalizada para <code translate="no">[0, 1]</code>, pelo que a cadeia a utiliza diretamente.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Execução passo a passo<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Cada operador transforma o conjunto de candidatos e passa os candidatos atualizados para o operador seguinte. O diagrama acompanha os mesmos cinco candidatos ao longo de quatro operadores:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Fluxo passo a passo dos candidatos através de `map`, `sort` e `limit`</span>
  
 </span></p>
<p>A cadeia processa os candidatos por ordem:</p>
<ol>
<li><strong>Derivar <code translate="no">freshness</code></strong>: O primeiro operador <code translate="no">map</code> avalia uma expressão de decaimento sobre <code translate="no">published_at</code> e grava a pontuação de recência numa variável intermédia denominada <code translate="no">freshness</code>. As variáveis intermédias existem apenas durante a execução do pedido.</li>
<li><strong>Reescrever <code translate="no">$score</code></strong>: O segundo operador <code translate="no">map</code> calcula uma combinação ponderada (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) e grava o resultado de volta em <code translate="no">$score</code>. A atualização de <code translate="no">$score</code> altera as pontuações dos candidatos sem alterar a ordem ou o número de candidatos.</li>
<li><strong>Ordenar os candidatos</strong>: O operador <code translate="no">sort</code> reordena os candidatos por ordem descendente do <code translate="no">$score</code> reescrito e utiliza o <code translate="no">$id</code> por ordem ascendente como critério determinístico de desempate.</li>
<li><strong>Manter os principais candidatos</strong>: O operador « <code translate="no">limit(3)</code> » mantém os três primeiros candidatos nessa ordem e remove os restantes.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Verifique a direção e a escala do sinal antes de combinar as entradas.</strong> A combinação ponderada aplica os seus pesos diretamente aos valores brutos de entrada, sem os normalizar. Antes de combinar o « <code translate="no">$score</code> » com sinais de negócio, verifique se todos os sinais apontam na mesma direção e abrangem um intervalo comparável — por exemplo, não é garantido que as pontuações do « <code translate="no">COSINE</code> » se enquadrem no « <code translate="no">[0, 1]</code> » para todos os conjuntos de dados. Consulte <a href="/docs/pt/metric.md">«Tipos de métricas»</a> para obter informações sobre a semântica das pontuações de distância e semelhança.</p>
</blockquote>
</div>
<p>Quando um pedido de pesquisa contém vários vetores de consulta, o Milvus aplica a cadeia de forma independente aos candidatos de cada vetor de consulta.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">O que a pesquisa devolve<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Uma Cadeia de Funções não altera quais os campos da coleção que aparecem na resposta da pesquisa e nunca modifica as entidades armazenadas. O diagrama ilustra esta separação utilizando o exemplo do artigo com <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Entradas da cadeia de funções versus projeção da saída da resposta de pesquisa</span>
  
 </span></p>
<ul>
<li><strong>As entradas de classificação são obtidas internamente</strong>: o Milvus lê <code translate="no">published_at</code> e <code translate="no">popularity</code> porque as expressões da cadeia fazem referência a elas, sem as adicionar à resposta.</li>
<li><strong>As variáveis intermédias permanecem internas</strong>: valores como <code translate="no">freshness</code> existem apenas durante a execução da cadeia e nunca aparecem em <code translate="no">output_fields</code>.</li>
<li><strong>Os campos de resposta continuam a ser controlados por <code translate="no">output_fields</code></strong>: cada resultado devolvido inclui o seu ID, pontuação final e apenas os campos de recolha solicitados em <code translate="no">output_fields</code> (neste caso, <code translate="no">title</code>). Inclua <code translate="no">published_at</code> ou <code translate="no">popularity</code> em <code translate="no">output_fields</code> apenas se a sua aplicação precisar que estes sejam devolvidos.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Escolha de uma fase: L0, L1 e L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Cada <code translate="no">FunctionChain</code> declara um estágio de execução (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> ou <code translate="no">L2_RERANK</code>). No Milvus, a pesquisa é executada em estágios nos QueryNodes e no Proxy: cada QueryNode pesquisa os seus segmentos carregados e combina os resultados, e o Proxy combina os resultados de todos os QueryNodes participantes antes de devolver a resposta.</p>
<p>O diagrama mostra onde se situam as três fases nesse fluxo. O QueryNode × N representa os QueryNodes participantes, e o Proxy é um componente separado:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Etapas de execução da cadeia de funções nos QueryNodes e no Proxy</span>
  
 </span></p>
<p>Escolha a fase que corresponda ao âmbito e às capacidades necessárias à sua política de classificação:</p>
<table>
<thead>
<tr><th style="text-align:left">Etapa</th><th style="text-align:left">Onde é executada</th><th style="text-align:left">Quando o escolher</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">Por segmento num QueryNode, antes de os resultados dos segmentos serem combinados</td><td style="text-align:left">Reavaliar os candidatos numa fase inicial para que sobrevivam à redução de segmentos, ou executar uma pontuação local no QueryNode, como <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">Por QueryNode, após a redução local de segmentos, antes de devolver os candidatos a montante</td><td style="text-align:left">Reordene ou reduza os candidatos localmente em cada QueryNode para diminuir o volume de dados enviados para a fase anterior.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Globalmente no Proxy, após a combinação dos resultados de todos os QueryNodes</td><td style="text-align:left"><strong>Opção predefinida</strong> para a classificação final com múltiplos sinais, reclassificação com modelo externo (<code translate="no">fn.rerank_model(...)</code>) ou fusão de sub-pesquisas híbridas (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>Tenha em mente três regras práticas ao atribuir etapas no código:</p>
<ul>
<li><strong>Configure apenas as etapas de que necessita</strong>: a maioria dos fluxos de trabalho necessita apenas de uma única cadeia de <code translate="no">L2_RERANK</code>. Quando um pedido inclui várias etapas, o Milvus executa-as sempre na ordem <strong>L0 → L1 → L2</strong>, independentemente da ordem do pedido; as variáveis intermédias não são transferidas entre etapas, e uma etapa posterior não pode recuperar candidatos descartados anteriormente.</li>
<li><strong>L0 e L1 ordenam automaticamente; L2 não</strong>: após a conclusão de uma cadeia L0 ou L1, o Milvus ordena automaticamente os candidatos sobreviventes por ordem decrescente de « <code translate="no">$score</code> » (com « <code translate="no">$id</code> » em ordem crescente como critério de desempate) para redução a montante. Em L2, a reescrita de « <code translate="no">$score</code> » não reordena os resultados, a menos que adicione explicitamente « <code translate="no">sort</code> ».</li>
<li><strong>Pesquisa comum versus pesquisa híbrida</strong>: Na pesquisa comum, L0, L1 e L2 associam-se todos a um único pedido de pesquisa. Na <a href="/docs/pt/multi-vector-search.md">pesquisa híbrida</a>, cada subpesquisa pode, opcionalmente, executar a sua própria cadeia L0 ou L1 antes da fusão, enquanto uma cadeia L2 de nível superior começa com <code translate="no">merge</code> para fundir as subpesquisas e aplicar a reclassificação final.</li>
</ul>
<p>A Function Chain não pode ser combinada na mesma solicitação com reclassificadores legados (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/pt/with-iterators.md">iteradores de pesquisa</a> ou <code translate="no">order_by</code>. Para listas de operadores permitidos exatas, requisitos de versão e limites de compatibilidade, consulte <a href="/docs/pt/function-chain-reference.md">a Referência da Function Chain</a>.</p>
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
<li>Siga <a href="/docs/pt/get-started-with-function-chain.md">o guia «Introdução à Function Chain»</a> para criar e executar o exemplo de classificação de artigos do início ao fim.</li>
<li>Combine e reclassifique consultas multivetoriais na <a href="/docs/pt/rerank-hybrid-search-with-function-chain.md">Pesquisa Híbrida de Reclassificação com a Cadeia de Funções</a>.</li>
<li>Atribua pontuações a características tabulares no QueryNode no <a href="/docs/pt/rerank-with-xgboost.md">Rerank com o XGBoost</a>.</li>
<li>Compare abordagens e converta classificadores existentes em <a href="/docs/pt/choose-between-function-chain-and-rerank-functions.md">«Escolher entre a Cadeia de Funções e as Funções de Rerank</a>».</li>
<li>Consulte <a href="/docs/pt/function-chain-reference.md">a «Referência da Function Chain»</a> para conhecer todas as etapas suportadas, os operadores (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), as expressões integradas (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), as versões mínimas e as regras de compatibilidade.</li>
</ul>
