---
id: ivf-pq.md
title: IVF_PQ
summary: >-
  O índice IVF_PQ é um algoritmo de indexação baseado em quantização para a
  pesquisa aproximada do vizinho mais próximo em espaços de alta dimensão.
  Embora não seja tão rápido como alguns métodos baseados em grafos, o IVF_PQ
  requer frequentemente uma quantidade significativamente menor de memória, o
  que o torna uma opção prática para grandes conjuntos de dados.
---
<h1 id="IVFPQ" class="common-anchor-header">IVF_PQ<button data-href="#IVFPQ" class="anchor-icon" translate="no">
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
    </button></h1><p>O índice <strong>IVF_PQ</strong> é um algoritmo de indexação <strong>baseado em quantização</strong> para a pesquisa aproximada do vizinho mais próximo em espaços de alta dimensão. Embora não seja tão rápido como alguns métodos baseados em grafos, <strong>o IVF_PQ</strong> requer frequentemente uma quantidade significativamente menor de memória, tornando-o uma escolha prática para grandes conjuntos de dados.</p>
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
    </button></h2><p><strong>IVF_PQ</strong> significa <strong>«Inverted File with Product Quantization»</strong>(Ficheiro <strong>Invertido</strong> com <strong>Quantização</strong> de <strong>Produto</strong>), uma abordagem híbrida que combina indexação e compressão para uma pesquisa e recuperação eficientes de vetores. Aproveita dois componentes principais: <strong>o Ficheiro Invertido (IVF)</strong> e <strong>a Quantização de Produto (PQ)</strong>.</p>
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
    </button></h3><p>O IVF é semelhante à criação de um índice num livro. Em vez de analisar todas as páginas (ou, no nosso caso, todos os vetores), procura-se palavras-chave específicas (clusters) no índice para encontrar rapidamente as páginas relevantes (vetores). No nosso cenário, os vetores são agrupados em clusters, e o algoritmo irá pesquisar dentro de alguns clusters que estejam próximos do vetor de consulta.</p>
<p>Eis como funciona:</p>
<ol>
<li><p><strong>Agrupamento em clusters:</strong> O seu conjunto de dados de vetores é dividido num número especificado de clusters, utilizando um algoritmo de agrupamento como o k-means. Cada cluster tem um centroide (um vetor representativo do cluster).</p></li>
<li><p><strong>Atribuição:</strong> Cada vetor é atribuído ao cluster cujo centroide está mais próximo dele.</p></li>
<li><p><strong>Índice invertido:</strong> É criado um índice que mapeia cada centroide de cluster para a lista de vetores atribuídos a esse cluster.</p></li>
<li><p><strong>Pesquisa:</strong> Quando procura os vizinhos mais próximos, o algoritmo de pesquisa compara o seu vetor de consulta com os centroides dos clusters e seleciona o(s) cluster(s) mais promissor(es). A pesquisa é então restringida aos vetores dentro desses clusters selecionados.</p></li>
</ol>
<p>Para saber mais sobre os seus detalhes técnicos, consulte <a href="/docs/pt/ivf-flat.md">IVF_FLAT</a>.</p>
<h3 id="PQ" class="common-anchor-header">PQ<button data-href="#PQ" class="anchor-icon" translate="no">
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
    </button></h3><p><strong>A Quantização de Produto (PQ)</strong> é um método de compressão para vetores de alta dimensão que reduz significativamente os requisitos de armazenamento, permitindo simultaneamente operações rápidas de pesquisa de similaridade.</p>
<p>O processo de PQ envolve as seguintes etapas principais:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-1.png" alt="Ivf Pq 1" class="doc-image" id="ivf-pq-1" /> 
   <span>Ivf Pq 1</span>
  
 </span></p>
<ol>
<li><p><strong>Decomposição dimensional</strong>: O algoritmo começa por decompor cada vetor de alta dimensão n <code translate="no">m</code> es subvetores de tamanho igual. Esta decomposição transforma o espaço original de D dimensões n <code translate="no">m</code> es subespaços disjuntos, em que cada subespaço contém <em>D/m</em> dimensões. O parâmetro <code translate="no">m</code> controla a granularidade da decomposição e influencia diretamente a taxa de compressão.</p></li>
<li><p><strong>Geração do livro de códigos do subespaço</strong>: Dentro de cada subespaço, o algoritmo aplica <a href="https://en.wikipedia.org/wiki/K-means_clustering">o agrupamento k-means</a> para aprender um conjunto de vetores representativos (centróides). Estes centróides formam, em conjunto, um livro de códigos para esse subespaço. O número de centroides em cada livro de códigos é determinado pelo parâmetro <code translate="no">nbits</code>, em que cada livro de códigos contém<sup>2nbits</sup> de centroides. Por exemplo, se <code translate="no">nbits = 8</code>, cada livro de códigos conterá 256 centroides. A cada centroide é atribuído um índice único com <code translate="no">nbits</code> bits.</p></li>
<li><p><strong>Quantização</strong><strong>vetorial</strong>: Para cada subvetor do vetor original, o PQ identifica o seu centroide mais próximo no subespaço correspondente, utilizando um tipo de métrica específico. Este processo mapeia efetivamente cada subvetor para o seu vetor representativo mais próximo no livro de códigos. Em vez de armazenar as coordenadas completas do subvetor, apenas é retido o índice do centroide correspondente.</p></li>
<li><p><strong>Representação comprimida</strong>: A representação comprimida final consiste em <code translate="no">m</code> es índices, um de cada subespaço, coletivamente designados por <strong>códigos PQ</strong>. Esta codificação reduz os requisitos de armazenamento de <em>D × 32</em> bits (assumindo números de ponto flutuante de 32 bits) para <em>m</em> × <em>nbits</em> bits, alcançando uma compressão substancial ao mesmo tempo que preserva a capacidade de aproximar distâncias vetoriais.</p></li>
</ol>
<p>Para mais detalhes sobre o ajuste e a otimização de parâmetros, consulte <a href="/docs/pt/ivf-pq.md#Index-params">Parâmetros</a> de <a href="/docs/pt/ivf-pq.md#Index-params">índice</a>.</p>
<div class="alert note">
<p>Considere um vetor com <em>D = 128</em> dimensões utilizando números de ponto flutuante de 32 bits. Com os parâmetros PQ <em>m = 64</em> (subvetores) e <em>nbits = 8</em> (portanto, <em>k =</em><sup>2⁸</sup> <em>= 256</em> centróides por subespaço), podemos comparar os requisitos de armazenamento:</p>
<ul>
<li><p>Vetor original: 128 dimensões × 32 bits = 4 096 bits</p></li>
<li><p>Vetor comprimido por PQ: 64 subvetores × 8 bits = 512 bits</p></li>
</ul>
<p>Isto representa uma redução de 8 vezes nos requisitos de armazenamento.</p>
</div>
<p><strong>Cálculo da distância com PQ</strong></p>
<p>Ao realizar uma pesquisa de similaridade com um vetor de consulta, o PQ permite um cálculo eficiente da distância através dos seguintes passos:</p>
<ol>
<li><p><strong>Pré-processamento da consulta</strong></p>
<ul>
<li><p>O vetor de consulta é decomposto em subvetores d <code translate="no">m</code>, correspondendo à estrutura de decomposição PQ original.</p></li>
<li><p>Para cada subvetor de consulta e o seu livro de códigos correspondente (contendo<sup>2nbits</sup> de centróides), calculam-se e armazenam-se as distâncias até todos os centróides.</p></li>
<li><p>Isto gera um <code translate="no">m</code> as tabelas de consulta, em que cada tabela contém<sup>2nbits</sup> de distâncias.</p></li>
</ul></li>
<li><p><strong>Aproximação da distância</strong></p>
<p>Para qualquer vetor da base de dados representado por códigos PQ, a sua distância aproximada ao vetor de consulta é calculada da seguinte forma:</p>
<ul>
<li><p>Para cada um dos subvetores « <code translate="no">m</code> », recuperar a distância pré-calculada da tabela de consulta correspondente, utilizando o índice do centroide armazenado.</p></li>
<li><p>Some estas distâncias « <code translate="no">m</code> » para obter a distância aproximada com base num tipo de métrica específico (por exemplo, distância euclidiana).</p></li>
</ul></li>
</ol>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/ivf-pq-2.png" alt="Ivf Pq 2" class="doc-image" id="ivf-pq-2" /> 
   <span>IVF PQ 2</span>
  
 </span></p>
<h3 id="IVF-+-PQ" class="common-anchor-header">IVF + PQ<button data-href="#IVF-+-PQ" class="anchor-icon" translate="no">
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
    </button></h3><p>O índice <strong>IVF_PQ</strong> combina os pontos fortes do <strong>IVF</strong> e <strong>do PQ</strong> para acelerar as pesquisas. O processo funciona em duas etapas:</p>
<ol>
<li><p><strong>Filtragem grosseira com IVF</strong>: o IVF divide o espaço vetorial em agrupamentos, reduzindo o âmbito da pesquisa. Em vez de avaliar todo o conjunto de dados, o algoritmo concentra-se apenas nos agrupamentos mais próximos do vetor de consulta.</p></li>
<li><p><strong>Comparação detalhada com PQ</strong>: Dentro dos clusters selecionados, o PQ utiliza representações vetoriais comprimidas e quantizadas para calcular rapidamente distâncias aproximadas.</p></li>
</ol>
<p>O desempenho do índice <strong>IVF_PQ</strong> é significativamente afetado pelos parâmetros que controlam os algoritmos IVF e PQ. O ajuste destes parâmetros é crucial para alcançar os resultados ótimos para um determinado conjunto de dados e aplicação. Informações mais detalhadas sobre estes parâmetros e sobre como ajustá-los podem ser encontradas em <a href="/docs/pt/ivf-pq.md#Index-params">Parâmetros do índice</a>.</p>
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
    </button></h2><p>Para criar um índice « <code translate="no">IVF_PQ</code> » num campo de vetores no Milvus, utilize o método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » e parâmetros adicionais para o índice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;IVF_PQ&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;m&quot;</span>: <span class="hljs-number">4</span>, <span class="hljs-comment"># Number of sub-vectors to split eahc vector into</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Nesta configuração:</p>
<ul>
<li><p><code translate="no">index_type</code>: O tipo de índice a ser criado. Neste exemplo, defina o valor como « <code translate="no">IVF_PQ</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: O método utilizado para calcular a distância entre vetores. Os valores suportados incluem <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Para mais detalhes, consulte <a href="/docs/pt/metric.md">Tipos</a> de <a href="/docs/pt/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opções de configuração adicionais para a criação do índice.</p>
<ul>
<li><code translate="no">m</code>: Número de subvetores em que o vetor deve ser dividido.</li>
</ul>
<p>Para saber mais sobre os parâmetros de criação disponíveis para o índice <code translate="no">IVF_PQ</code>, consulte <a href="/docs/pt/ivf-pq.md#Index-building-params">Parâmetros de criação</a> de <a href="/docs/pt/ivf-pq.md#Index-building-params">índices</a>.</p></li>
</ul>
<p>Depois de configurados os parâmetros do índice, pode criar o índice utilizando diretamente o método <code translate="no">create_index()</code> ou passando os parâmetros do índice no método <code translate="no">create_collection</code>. Para mais detalhes, consulte <a href="/docs/pt/create-collection.md">Criar coleção</a>.</p>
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
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of clusters to search</span>
    }
}

res = MilvusClient.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>, <span class="hljs-comment"># Collection name</span>
    anns_field=<span class="hljs-string">&quot;vector_field&quot;</span>, <span class="hljs-comment"># Vector field name</span>
    data=[[<span class="hljs-number">0.1</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.3</span>, <span class="hljs-number">0.4</span>, <span class="hljs-number">0.5</span>]],  <span class="hljs-comment"># Query vector</span>
    limit=<span class="hljs-number">3</span>,  <span class="hljs-comment"># TopK results to return</span>
    search_params=search_params
)
<button class="copy-code-btn"></button></code></pre>
<p>Nesta configuração:</p>
<ul>
<li><p><code translate="no">params</code>: Opções de configuração adicionais para a pesquisa no índice.</p>
<ul>
<li><code translate="no">nprobe</code>: Número de clusters a pesquisar.</li>
</ul>
<p>Para saber mais sobre os parâmetros de pesquisa disponíveis para o índice « <code translate="no">IVF_PQ</code> », consulte <a href="/docs/pt/ivf-pq.md#Index-specific-search-params">«Parâmetros de pesquisa específicos do índice</a>».</p></li>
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
    </button></h3><p>A tabela seguinte enumera os parâmetros que podem ser configurados no <code translate="no">params</code> ao <a href="/docs/pt/ivf-pq.md#Build-index">criar um índice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Número inteiro <strong>Intervalo</strong>: [1, 65536]</p><p><strong>Valor predefinido</strong>: <code translate="no">128</code></p></td>
     <td><p>Valores mais elevados de « <code translate="no">nlist</code> » melhoram a taxa de recuperação ao criar agrupamentos mais refinados, mas aumentam o tempo de criação do índice. Otimize com base no tamanho do conjunto de dados e nos recursos disponíveis. Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [32, 4096].</p></td>
   </tr>
   <tr>
     <td rowspan="4"><p>PQ</p></td>
     <td><p><code translate="no">m</code></p></td>
     <td><p>O número de subvetores (utilizados para a quantização) em que cada vetor de alta dimensão deve ser dividido durante o processo de quantização.</p></td>
     <td><p><strong>Tipo</strong>: Número inteiro <strong>Intervalo</strong>: [1, 65536]</p><p><strong>Valor predefinido</strong>: Nenhum</p></td>
     <td><p>Um valor mais elevado de <code translate="no">m</code> pode melhorar a precisão, mas também aumenta a complexidade computacional e o consumo de memória. <code translate="no">m</code> deve ser um divisor da dimensão do vetor (<em>D</em>) para garantir uma decomposição adequada. Um valor frequentemente recomendado é <em>m = D/2</em>.</p><p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [D/8, D].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nbits</code></p></td>
     <td><p>O número de bits utilizados para representar o índice do centroide de cada subvetor na forma comprimida. Determina diretamente o tamanho de cada livro de códigos. Cada livro de códigos conterá<sup>2nbits</sup> de centróides. Por exemplo, se <code translate="no">nbits</code> for definido como 8, cada subvetor será representado por um índice de centróide de 8 bits. Isto permite<sup>2⁸</sup> (256) centróides possíveis no livro de códigos para esse subvetor.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro <strong>Intervalo</strong>: [1, 24]</p><p><strong>Valor predefinido</strong>: <code translate="no">8</code></p></td>
     <td><p>Um valor mais elevado de « <code translate="no">nbits</code> » permite livros de códigos maiores, o que pode conduzir a representações mais precisas dos vetores originais. No entanto, isso também implica a utilização de mais bits para armazenar cada índice, resultando numa menor compressão. Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [1, 16].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Um sinalizador booleano que controla se é aplicada uma etapa de refinamento durante a pesquisa. O refinamento envolve reclassificar os resultados iniciais através do cálculo das distâncias exatas entre o vetor de consulta e os candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Booleano <strong>Intervalo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]</p><p><strong>Valor predefinido</strong>: <code translate="no">false</code></p></td>
     <td><p>Defina como <code translate="no">true</code> se for essencial uma elevada precisão e se puder tolerar tempos de pesquisa ligeiramente mais lentos. Utilize <code translate="no">false</code> se a velocidade for uma prioridade e se for aceitável um pequeno compromisso em termos de precisão.</p><p>Quando <code translate="no">refine</code> estiver definido como <code translate="no">true</code>, <code translate="no">refine_type</code> também deve ser definido; caso contrário, não é realizado qualquer refinamento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_type</code></p></td>
     <td><p>Determina a precisão dos dados utilizados durante o processo de refinamento. Esta precisão deve ser superior à dos vetores comprimidos (conforme definido pelos parâmetros <code translate="no">m</code> e <code translate="no">nbits</code> ). Obrigatório quando <code translate="no">refine</code> estiver definido como <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: String <strong>Intervalo</strong>: [<code translate="no">SQ6</code>, <code translate="no">SQ8</code>, <code translate="no">BF16</code>, <code translate="no">FP16</code>, <code translate="no">FP32</code>, <code translate="no">FLAT</code>]</p><p><strong>Valor por predefinição</strong>: Nenhum</p></td>
     <td><p>Utilize <code translate="no">FP32</code> ou <code translate="no">FLAT</code> para obter a máxima precisão com um custo de memória mais elevado, ou <code translate="no">SQ6</code>/<code translate="no">SQ8</code> para uma melhor compressão. <code translate="no">BF16</code> e <code translate="no">FP16</code> oferecem uma alternativa equilibrada.</p></td>
   </tr>
</table>
<p>Por predefinição, o IVF_PQ treina o agrupamento k-means que cria as partições <code translate="no">nlist</code> utilizando <strong>o SuperKMeans</strong>, uma implementação otimizada do k-means (<code translate="no">use_super_kmeans</code> tem como predefinição <code translate="no">true</code>). Quando a dimensão do vetor é inferior a 32, a construção do índice recorre automaticamente ao agrupamento k-means padrão. Para desativar o SuperKMeans, defina ` <code translate="no">use_super_kmeans</code> ` como ` <code translate="no">false</code> ` na configuração de criação de índices <code translate="no">params</code>.</p>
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados em <code translate="no">search_params.params</code> ao <a href="/docs/pt/ivf-pq.md#Search-on-index">efetuar uma pesquisa no índice</a>.</p>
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
     <td><p><strong>Tipo</strong>: Número inteiro <strong>Intervalo</strong>: [1, <em>nlist</em>]</p><p><strong>Valor predefinido</strong>: <code translate="no">8</code></p></td>
     <td><p>Valores mais elevados permitem que sejam pesquisados mais clusters, melhorando a taxa de recuperação ao expandir o âmbito da pesquisa, mas à custa de um aumento da latência da consulta. Defina <code translate="no">nprobe</code> proporcionalmente a <code translate="no">nlist</code> para equilibrar velocidade e precisão.</p><p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [1, nlist].</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>O fator de ampliação que controla quantos candidatos adicionais são analisados durante a fase de refinamento (reclassificação), em relação aos primeiros K resultados solicitados. Aplica-se apenas quando o índice é criado com <code translate="no">refine</code> definido como <code translate="no">true</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float <strong>Intervalo</strong>: [1, <em>float_max</em>)</p><p><strong>Valor predefinido</strong>: <code translate="no">1</code></p></td>
     <td><p>Valores mais elevados de « <code translate="no">refine_k</code> » podem melhorar a recuperação e a precisão, mas também aumentam o tempo de pesquisa e o consumo de recursos. Um valor de 1 significa que o processo de refinamento considera apenas os primeiros K resultados.</p></td>
   </tr>
</table>
