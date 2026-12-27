---
id: ivf-sq8.md
title: IVF_SQ8
summary: >-
  O índice IVF_SQ8 é um algoritmo de indexação baseado em quantização, concebido
  para dar resposta aos desafios da pesquisa de semelhanças em grande escala.
  Este tipo de índice permite pesquisas mais rápidas, com um consumo de memória
  muito menor em comparação com os métodos de pesquisa exaustiva.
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
    </button></h1><p>O índice <strong>IVF_SQ8</strong> é um algoritmo de indexação <strong>baseado em quantização</strong>, concebido para dar resposta aos desafios da pesquisa de semelhanças em grande escala. Este tipo de índice permite pesquisas mais rápidas com um consumo de memória muito menor, em comparação com os métodos de pesquisa exaustiva.</p>
<h2 id="Overview" class="common-anchor-header">Visão geral<button data-href="#Overview" class="anchor-icon" translate="no">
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
    </button></h2><p>O índice IVF_SQ8 assenta em dois componentes principais:</p>
<ul>
<li><p><strong>Ficheiro Invertido (IVF)</strong>: Organiza os dados em clusters, permitindo que o algoritmo de pesquisa se concentre apenas nos subconjuntos de vetores mais relevantes.</p></li>
<li><p><strong>Quantização Escalar (SQ8)</strong>: Comprime os vetores para uma forma mais compacta, reduzindo drasticamente a utilização de memória, mantendo simultaneamente precisão suficiente para cálculos rápidos de semelhança.</p></li>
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
    </button></h3><p>O IVF é semelhante à criação de um índice num livro. Em vez de percorrer todas as páginas (ou, no nosso caso, todos os vetores), procura-se palavras-chave específicas (agrupamentos) no índice para encontrar rapidamente as páginas relevantes (vetores). No nosso cenário, os vetores são agrupados em clusters, e o algoritmo irá pesquisar dentro de alguns clusters que estejam próximos do vetor de consulta.</p>
<p>Eis como funciona:</p>
<ol>
<li><p><strong>Agrupamento:</strong> O seu conjunto de dados de vetores é dividido num número especificado de clusters, utilizando um algoritmo de agrupamento como o k-means. Cada cluster tem um centroide (um vetor representativo do cluster).</p></li>
<li><p><strong>Atribuição:</strong> Cada vetor é atribuído ao cluster cujo centroide está mais próximo dele.</p></li>
<li><p><strong>Índice invertido:</strong> É criado um índice que mapeia cada centroide de cluster para a lista de vetores atribuídos a esse cluster.</p></li>
<li><p><strong>Pesquisa:</strong> Quando procura os vizinhos mais próximos, o algoritmo de pesquisa compara o seu vetor de consulta com os centroides dos clusters e seleciona o(s) cluster(s) mais promissor(es). A pesquisa é então restringida aos vetores dentro desses clusters selecionados.</p></li>
</ol>
<p>Para saber mais sobre os detalhes técnicos, consulte <a href="/docs/pt/ivf-flat.md">IVF_FLAT</a>.</p>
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
    </button></h3><p>A quantização escalar (SQ) é uma técnica utilizada para reduzir o tamanho de vetores de alta dimensão, substituindo os seus valores por representações mais pequenas e compactas. A variante <strong>SQ8</strong> utiliza inteiros de 8 bits em vez dos habituais números de ponto flutuante de 32 bits para armazenar cada valor de dimensão de um vetor. Isto reduz significativamente a quantidade de memória necessária para armazenar os dados.</p>
<p>O Milvus aplica a variante de 8 bits por predefinição. Se a memória for extremamente limitada, o parâmetro de construção de índices « <code translate="no">sq_type</code> » também permite mudar para as variantes mais leves « <code translate="no">SQ6</code> » ou « <code translate="no">SQ4</code> », com algum custo em termos de precisão. Para mais detalhes, consulte <a href="/docs/pt/ivf-sq8.md#Index-building-params">«Parâmetros de construção de índices</a>».</p>
<p>Eis como funciona o SQ8:</p>
<ol>
<li><p><strong>Identificação do intervalo:</strong> Em primeiro lugar, identifica-se os valores mínimo e máximo dentro do vetor. Este intervalo define os limites para a quantização.</p></li>
<li><p><strong>Normalização:</strong> Normalize os valores do vetor para um intervalo entre 0 e 1 utilizando a fórmula:</p>
<p><span class="katex-display" translate="no"><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>normalized_value</mtext><mo>=</mo><mfrac><mrow><mtext>value</mtext><mo>−</mo><mtext>min</mtext></mrow><mrow><mtext>max</mtext><mo>−</mo><mtext>min</mtext></mrow></mfrac></mrow><annotation encoding="application/x-tex">\text{normalized\_value} = \frac{\text{value} - \text{min}}{\text{max} - \text{min}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:1.0044em;vertical-align:-0.31em;"></span><span class="mord text"><span class="mord">normalized_value</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:2.1408em;vertical-align:-0.7693em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.3714em;"><span style="top:-2.314em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">max</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.677em;"><span class="pstrut" style="height:3em;"></span><span class="mord"><span class="mord text"><span class="mord">value</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mord text"><span class="mord">min</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.7693em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></span></p>
<p>Isto garante que todos os valores sejam mapeados proporcionalmente dentro de um intervalo padronizado, preparando-os para a compressão.</p></li>
<li><p><strong>Compressão de 8 bits:</strong> Multiplique o valor normalizado por 255 (o valor máximo para um inteiro de 8 bits) e arredonde o resultado para o inteiro mais próximo. Isto comprime efetivamente cada valor para uma representação de 8 bits.</p></li>
</ol>
<p>Suponha que tenha um valor de dimensão de 1,2, com um valor mínimo de -1,7 e um valor máximo de 2,3. A figura seguinte mostra como o SQ8 é aplicado para converter um valor float32 num inteiro int8.</p>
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
    </button></h3><p>O índice IVF_SQ8 combina IVF e SQ8 para realizar pesquisas de similaridade de forma eficiente:</p>
<ol>
<li><p><strong>O IVF restringe o âmbito da pesquisa</strong>: o conjunto de dados é dividido em clusters e, quando é emitida uma consulta, o IVF compara primeiro a consulta com os centróides dos clusters, selecionando os clusters mais relevantes.</p></li>
<li><p><strong>O SQ8 acelera os cálculos de distância</strong>: dentro dos clusters selecionados, o SQ8 comprime os vetores em inteiros de 8 bits, reduzindo o consumo de memória e acelerando os cálculos de distância.</p></li>
</ol>
<p>Ao utilizar o IVF para focar a pesquisa e o SQ8 para acelerar os cálculos, o IVF_SQ8 consegue simultaneamente tempos de pesquisa rápidos e eficiência na utilização da memória.</p>
<h2 id="Build-index" class="common-anchor-header">Criar índice<button data-href="#Build-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Para criar um índice « <code translate="no">IVF_SQ8</code> » num campo de vetores no Milvus, utilize o método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » e parâmetros adicionais para o índice.</p>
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
<p>Nesta configuração:</p>
<ul>
<li><p><code translate="no">index_type</code>: O tipo de índice a criar. Neste exemplo, defina o valor como « <code translate="no">IVF_SQ8</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: O método utilizado para calcular a distância entre vetores. Os valores suportados incluem <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Para mais detalhes, consulte <a href="/docs/pt/metric.md">Tipos</a> de <a href="/docs/pt/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opções de configuração adicionais para a criação do índice.</p>
<ul>
<li><code translate="no">nlist</code>: Número de clusters a criar utilizando o algoritmo k-means durante a criação do índice.</li>
</ul>
<p>Para saber mais sobre os parâmetros de criação disponíveis para o índice <code translate="no">IVF_SQ8</code>, consulte <a href="/docs/pt/ivf-sq8.md#Index-building-params">Parâmetros de criação</a> de <a href="/docs/pt/ivf-sq8.md#Index-building-params">índices</a>.</p></li>
</ul>
<p>Depois de configurados os parâmetros do índice, pode criar o índice utilizando diretamente o método ` <code translate="no">create_index()</code> ` ou passando os parâmetros do índice no método ` <code translate="no">create_collection</code> `. Para mais detalhes, consulte <a href="/docs/pt/create-collection.md">«Criar coleção</a>».</p>
<h2 id="Search-on-index" class="common-anchor-header">Pesquisa no índice<button data-href="#Search-on-index" class="anchor-icon" translate="no">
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
    </button></h2><p>Depois de o índice estar criado e as entidades inseridas, pode efetuar pesquisas de similaridade no índice.</p>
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
<p>Nesta configuração:</p>
<ul>
<li><p><code translate="no">params</code>: Opções de configuração adicionais para a pesquisa no índice.</p>
<ul>
<li><code translate="no">nprobe</code>: Número de clusters a pesquisar para encontrar candidatos.</li>
</ul>
<p>Para saber mais sobre os parâmetros de pesquisa disponíveis para o índice « <code translate="no">IVF_SQ8</code> », consulte <a href="/docs/pt/ivf-sq8.md#Index-specific-search-params">«Parâmetros de pesquisa específicos do índice</a>».</p></li>
</ul>
<h2 id="Index-params" class="common-anchor-header">Parâmetros do índice<button data-href="#Index-params" class="anchor-icon" translate="no">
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
    </button></h2><p>Esta secção apresenta uma visão geral dos parâmetros utilizados para criar um índice e realizar pesquisas nesse índice.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parâmetros de criação de índices<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados no <code translate="no">params</code> ao <a href="/docs/pt/ivf-sq8.md#Build-index">criar um índice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>O número de agrupamentos a criar utilizando o algoritmo k-means durante a construção do índice.</p></td>
     <td><p><strong>Tipo</strong>: Número inteiro
 <strong>Intervalo</strong>: [1, 65536]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">128</code></p></td>
     <td><p>Valores mais elevados de « <code translate="no">nlist</code> » melhoram a recuperação ao criar agrupamentos mais refinados, mas aumentam o tempo de construção do índice. Otimize com base no tamanho do conjunto de dados e nos recursos disponíveis.
Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="3"><p>SQ</p></td>
     <td><p><code translate="no">sq_type</code></p></td>
     <td><p>A variante de quantização escalar utilizada para comprimir vetores. O « <code translate="no">SQ8</code> » armazena cada valor de dimensão como um inteiro de 8 bits; o « <code translate="no">SQ6</code> » e o « <code translate="no">SQ4</code> » armazenam códigos de 6 e 4 bits, respetivamente, para uma menor ocupação de memória, em detrimento da precisão.</p></td>
     <td><p><strong>Tipo</strong>: String
 <strong>Intervalo</strong>: [<code translate="no">SQ4</code>, <code translate="no">SQ6</code>, <code translate="no">SQ8</code>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">SQ8</code></p></td>
     <td><p>O valor predefinido <code translate="no">SQ8</code> oferece um equilíbrio entre o consumo de memória e a precisão.
Escolha <code translate="no">SQ6</code> ou <code translate="no">SQ4</code> apenas quando a pressão sobre a memória for elevada e uma pequena perda de precisão for aceitável.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Um sinalizador booleano que controla se é aplicada uma etapa de refinamento durante a pesquisa. O refinamento envolve reclassificar os resultados iniciais através do cálculo das distâncias exatas entre o vetor de consulta e os candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Booleano
 <strong>Intervalo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">false</code></p></td>
     <td><p>Defina como <code translate="no">true</code> se for essencial uma elevada precisão e se puder tolerar tempos de pesquisa ligeiramente mais lentos. Utilize <code translate="no">false</code> se a velocidade for uma prioridade e se for aceitável um pequeno compromisso em termos de precisão.</p>
<p>Quando <code translate="no">refine</code> estiver definido como <code translate="no">true</code>, <code translate="no">refine_type</code> também deve ser definido; caso contrário, não é realizado qualquer refinamento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina a precisão dos dados utilizados durante o processo de refinamento. Esta precisão deve ser superior à dos vetores comprimidos (conforme definido pelo parâmetro <code translate="no">sq_type</code> ). Obrigatório quando <code translate="no">refine</code> estiver definido como <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: String
 <strong>Intervalo</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p>
<p><strong>Valor por predefinição</strong>: Nenhum</p></td>
     <td><p>Utilize <code translate="no">FP32</code> ou <code translate="no">FLAT</code> para obter a máxima precisão com um custo de memória mais elevado, ou <code translate="no">SQ6</code>/<code translate="no">SQ8</code> para uma melhor compressão. <code translate="no">BF16</code> e <code translate="no">FP16</code> oferecem uma alternativa equilibrada.</p></td>
   </tr>
</table>
<p>Por predefinição, o IVF_SQ8 treina o agrupamento k-means que cria as partições <code translate="no">nlist</code> utilizando <strong>o SuperKMeans</strong>, uma implementação otimizada do k-means (<code translate="no">use_super_kmeans</code> tem como predefinição <code translate="no">true</code>). Quando a dimensão do vetor é inferior a 32, a construção do índice recorre automaticamente ao agrupamento k-means padrão. Para desativar o SuperKMeans, defina ` <code translate="no">use_super_kmeans</code> ` como ` <code translate="no">false</code> ` na configuração de criação de índices <code translate="no">params</code>.</p>
<h3 id="Index-specific-search-params" class="common-anchor-header">Parâmetros de pesquisa específicos do índice<button data-href="#Index-specific-search-params" class="anchor-icon" translate="no">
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados em <code translate="no">search_params.params</code> ao <a href="/docs/pt/ivf-sq8.md#Search-on-index">efetuar uma pesquisa no índice</a>.</p>
<table>
   <tr>
     <th></th>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p>IVF</p></td>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>O número de agrupamentos a pesquisar para candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Número inteiro
 <strong>Intervalo</strong>: [1, <em>nlist</em>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">8</code></p></td>
     <td><p>Valores mais elevados permitem que sejam pesquisados mais agrupamentos, melhorando a recuperação ao expandir o âmbito da pesquisa, mas à custa de um aumento da latência da consulta.
Defina ` <code translate="no">nprobe</code> ` proporcionalmente a ` <code translate="no">nlist</code> ` para equilibrar velocidade e precisão.</p>
<p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>SQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>O fator de ampliação que controla quantos candidatos adicionais são analisados durante a fase de refinamento (reclassificação), em relação aos primeiros K resultados solicitados. Aplica-se apenas quando o índice é criado com <code translate="no">refine</code> definido como <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervalo</strong>: [1, <em>float_max</em>)</p>
<p><strong>Valor predefinido</strong>: <code translate="no">1</code></p></td>
     <td><p>Valores mais elevados de « <code translate="no">refine_k</code> » podem melhorar a recuperação e a precisão, mas também aumentam o tempo de pesquisa e o consumo de recursos. Um valor de 1 significa que o processo de refinamento considera apenas os primeiros K resultados.</p></td>
   </tr>
</table>
