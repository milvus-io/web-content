---
id: diskann.md
title: DISKANN
summary: >-
  Em cenários de grande escala, em que os conjuntos de dados podem incluir
  milhares de milhões ou mesmo biliões de vetores, os métodos padrão de
  indexação em memória (por exemplo, HNSW, IVF_FLAT) muitas vezes não conseguem
  acompanhar o ritmo devido a limitações de memória. O DISKANN oferece uma
  abordagem baseada em disco que responde a estes desafios, mantendo uma elevada
  precisão e velocidade de pesquisa quando o tamanho do conjunto de dados excede
  a RAM disponível.
---
<h1 id="DISKANN" class="common-anchor-header">DISKANN<button data-href="#DISKANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Em cenários de grande escala, em que os conjuntos de dados podem incluir milhares de milhões ou mesmo biliões de vetores, os métodos padrão de indexação em memória (por exemplo, <a href="/docs/pt/hnsw.md">HNSW</a>, <a href="/docs/pt/ivf-flat.md">IVF_FLAT</a>) muitas vezes não conseguem acompanhar o ritmo devido a limitações de memória. <strong>O DISKANN</strong> oferece uma abordagem baseada em disco que responde a estes desafios, mantendo uma elevada precisão e velocidade de pesquisa quando o tamanho do conjunto de dados excede a RAM disponível.</p>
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
    </button></h2><p><strong>O DISKANN</strong> combina duas técnicas fundamentais para uma pesquisa vetorial eficiente:</p>
<ul>
<li><p><strong>Vamana Graph</strong> – Um índice <strong>baseado em disco</strong> e <strong>em grafos</strong> que liga pontos de dados (ou vetores) para uma navegação eficiente durante a pesquisa.</p></li>
<li><p><strong>Quantização de Produto (PQ)</strong> – Um método de compressão <strong>na memória</strong> que reduz o tamanho dos vetores, permitindo cálculos rápidos e aproximados da distância entre vetores.</p></li>
</ul>
<h3 id="Index-construction" class="common-anchor-header">Construção do índice<button data-href="#Index-construction" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Grafo Vamana</h4><p>O gráfico Vamana é fundamental para a estratégia baseada em disco do DISKANN. É capaz de lidar com conjuntos de dados muito grandes, uma vez que não precisa de residir na totalidade na memória durante ou após a construção.</p>
<p>A figura seguinte mostra como é construído um grafo Vamana.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Ligações aleatórias iniciais:</strong> Cada ponto de dados (vetor) é representado como um nó no grafo. Estes nós são inicialmente ligados de forma aleatória, formando uma rede densa. Normalmente, um nó começa com cerca de 500 arestas (ou ligações) para garantir uma conectividade ampla.</p></li>
<li><p><strong>Aperfeiçoamento para maior eficiência:</strong> O grafo aleatório inicial é submetido a um processo de otimização para o tornar mais eficiente na pesquisa. Isto envolve duas etapas principais:</p>
<ul>
<li><p><strong>Poda de arestas redundantes:</strong> O algoritmo descarta ligações desnecessárias com base nas distâncias entre os nós. Esta etapa dá prioridade às arestas de maior qualidade.</p>
<p>O parâmetro « <code translate="no">max_degree</code> » restringe o número máximo de arestas por nó. Um valor mais elevado de « <code translate="no">max_degree</code> » resulta num grafo mais denso, podendo encontrar vizinhos mais relevantes (maior recall), mas também aumenta o consumo de memória e o tempo de pesquisa.</p></li>
<li><p><strong>Adicionar atalhos estratégicos:</strong> O Vamana introduz arestas de longo alcance, ligando pontos de dados que se encontram distantes no espaço vetorial. Estes atalhos permitem que as pesquisas saltem rapidamente pelo grafo, contornando nós intermédios e acelerando significativamente a navegação.</p>
<p>O parâmetro « <code translate="no">search_list_size</code> » determina a amplitude do processo de refinamento do grafo. Um valor mais elevado de « <code translate="no">search_list_size</code> » alarga a pesquisa de vizinhos durante a construção e pode melhorar a precisão final, mas aumenta o tempo de construção do índice.</p></li>
</ul></li>
</ol>
<p>Para saber mais sobre o ajuste de parâmetros, consulte <a href="/docs/pt/diskann.md#DISKANN-params">os parâmetros</a> do <a href="/docs/pt/diskann.md#DISKANN-params">DISKANN</a>.</p>
<h4 id="PQ" class="common-anchor-header">PQ</h4><p>O DISKANN utiliza <strong>o PQ</strong> para comprimir vetores de alta dimensão em representações mais pequenas (<strong>códigos PQ</strong>), que são armazenadas na memória para cálculos rápidos de distâncias aproximadas.</p>
<p>O parâmetro « <code translate="no">pq_code_budget_gb_ratio</code> » gere a pegada de memória dedicada ao armazenamento destes códigos PQ. Representa uma relação entre o tamanho total dos vetores (em gigabytes) e o espaço alocado para armazenar os códigos PQ. Pode calcular o orçamento real para os códigos PQ (em gigabytes) com esta fórmula:</p>
<pre><code translate="no" class="language-plaintext">PQ Code Budget (GB) = vec_field_size_gb * pq_code_budget_gb_ratio
<button class="copy-code-btn"></button></code></pre>
<p>onde:</p>
<ul>
<li><p><code translate="no">vec_field_size_gb</code> é o tamanho total dos vetores (em gigabytes).</p></li>
<li><p><code translate="no">pq_code_budget_gb_ratio</code> é uma relação definida pelo utilizador, que representa a fração do tamanho total dos dados reservada para os códigos PQ. Este parâmetro permite um equilíbrio entre a precisão da pesquisa e os recursos de memória. Para mais informações sobre o ajuste de parâmetros, consulte <a href="/docs/pt/diskann.md#Configure-DISKANN">as configurações do DISKANN</a>.</p></li>
</ul>
<p>Para obter detalhes técnicos sobre o método PQ subjacente, consulte <a href="/docs/pt/ivf-pq.md#PQ">IVF_PQ</a>.</p>
<h3 id="Search-process" class="common-anchor-header">Processo de pesquisa<button data-href="#Search-process" class="anchor-icon" translate="no">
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
    </button></h3><p>Assim que o índice (o grafo de Vamana no disco e os códigos PQ na memória) estiver construído, o DISKANN realiza pesquisas ANN da seguinte forma:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann-2.png" alt="Diskann 2" class="doc-image" id="diskann-2" /> 
   <span>Diskann 2</span>
  
 </span></p>
<ol>
<li><p><strong>Consulta e ponto de entrada:</strong> É fornecido um vetor de consulta para localizar os seus vizinhos mais próximos. O DISKANN começa a partir de um ponto de entrada selecionado no grafo de Vamana, frequentemente um nó próximo do centroide global do conjunto de dados. O centroide global representa a média de todos os vetores, o que ajuda a minimizar a distância percorrida pelo grafo para encontrar os vizinhos desejados.</p></li>
<li><p><strong>Exploração da vizinhança:</strong> O algoritmo reúne potenciais vizinhos candidatos (círculos a vermelho na figura) a partir das arestas do nó atual, utilizando códigos PQ na memória para aproximar as distâncias entre esses candidatos e o vetor de consulta. Estes potenciais vizinhos candidatos são os nós diretamente ligados ao ponto de entrada selecionado através de arestas no grafo de Vamana.</p></li>
<li><p><strong>Seleção de nós para o cálculo preciso da distância:</strong> A partir dos resultados aproximados, é selecionado um subconjunto dos vizinhos mais promissores (círculos a verde na figura) para avaliações precisas da distância, utilizando os seus vetores originais, não comprimidos. Isto requer a leitura de dados do disco, o que pode ser demorado. O DISKANN utiliza dois parâmetros para controlar este equilíbrio delicado entre precisão e velocidade:</p>
<ul>
<li><p><code translate="no">beam_width_ratio</code>: Uma razão que controla a amplitude da pesquisa, determinando quantos vizinhos candidatos são selecionados em paralelo para explorar os seus vizinhos. Um valor maior de « <code translate="no">beam_width_ratio</code> » resulta numa exploração mais ampla, podendo conduzir a uma maior precisão, mas também aumentando o custo computacional e as E/S de disco. A largura do feixe, ou o número de nós selecionados, é determinada utilizando a fórmula: <code translate="no">Beam width = Number of CPU cores * beam_width_ratio</code>.</p></li>
<li><p><code translate="no">search_cache_budget_gb_ratio</code>: A proporção de memória alocada para armazenar em cache dados do disco acedidos com frequência. Este armazenamento em cache ajuda a minimizar as E/S de disco, tornando as pesquisas repetidas mais rápidas, uma vez que os dados já se encontram na memória.</p></li>
</ul>
<p>Para saber mais sobre o ajuste de parâmetros, consulte <a href="/docs/pt/diskann.md#Configure-DISKANN">as configurações do DISKANN</a>.</p></li>
<li><p><strong>Exploração iterativa:</strong> A pesquisa refina iterativamente o conjunto de candidatos, realizando repetidamente avaliações aproximadas (utilizando PQ) seguidas de verificações precisas (utilizando vetores originais do disco) até que seja encontrado um número suficiente de vizinhos.</p></li>
</ol>
<h2 id="Enable-DISKANN-in-Milvus" class="common-anchor-header">Ativar o DISKANN no Milvus<button data-href="#Enable-DISKANN-in-Milvus" class="anchor-icon" translate="no">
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
    </button></h2><p>Por predefinição, <strong>o DISKANN</strong> está desativado no Milvus para dar prioridade à velocidade dos índices na memória para conjuntos de dados que cabem confortavelmente na RAM. No entanto, se estiver a trabalhar com conjuntos de dados de grande dimensão ou quiser tirar partido da escalabilidade e da otimização para SSD <strong>do DISKANN</strong>, pode ativá-lo facilmente.</p>
<p>Veja como ativar o DISKANN no Milvus:</p>
<ol>
<li><p><strong>Atualizar o ficheiro de configuração do Milvus</strong></p>
<ol>
<li><p>Localize o seu ficheiro de configuração do Milvus<strong>.</strong> (Consulte a documentação do Milvus sobre Configuração para obter detalhes sobre como encontrar este ficheiro.)</p></li>
<li><p>Encontre o parâmetro « <code translate="no">queryNode.enableDisk</code> » e defina o seu valor como « <code translate="no">true</code> »:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Otimizar o armazenamento para o DISKANN</strong></p></li>
</ol>
<p>Para garantir o melhor desempenho com o DISKANN, recomenda-se armazenar os dados do Milvus num SSD NVMe rápido. Veja como fazer isto tanto para implementações do Milvus Standalone como para implementações em cluster:</p>
<ul>
<li><p><strong>Milvus Standalone</strong></p>
<ul>
<li><p>Monte o diretório de dados do Milvus num SSD NVMe dentro do contentor do Milvus. Pode fazer isso no ficheiro <code translate="no">docker-compose.yml</code> ou utilizando outras ferramentas de gestão de contentores.</p></li>
<li><p>Por exemplo, se o seu SSD NVMe estiver montado em <code translate="no">/mnt/nvme</code>, deverá atualizar a secção <code translate="no">volumes</code>do seu ficheiro <code translate="no">docker-compose.yml</code> da seguinte forma:</p></li>
</ul>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">volumes:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-string">/mnt/nvme/volumes/milvus:/var/lib/milvus</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Cluster Milvus</strong></p>
<ul>
<li><p>Monte o diretório de dados do Milvus num SSD NVMe tanto no contentor QueryNode como no IndexNode. Pode fazer isso através da sua configuração de orquestração de contentores.</p></li>
<li><p>Ao montar os dados num SSD NVMe em ambos os tipos de nó, garante velocidades rápidas de leitura e escrita tanto para operações de pesquisa como de indexação.</p></li>
</ul></li>
</ul>
<p>Depois de efetuar estas alterações, reinicie a sua instância do Milvus para que as definições entrem em vigor. Agora, o Milvus irá tirar partido das capacidades do DISKANN para lidar com grandes conjuntos de dados, proporcionando uma pesquisa vetorial eficiente e escalável.</p>
<h2 id="Configure-DISKANN" class="common-anchor-header">Configurar o DISKANN<button data-href="#Configure-DISKANN" class="anchor-icon" translate="no">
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
    </button></h2><p>Os parâmetros relacionados com o DISKANN só podem ser configurados através do seu ficheiro de configuração do Milvus (<code translate="no">milvus.yaml</code>):</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-comment"># milvus.yaml</span>
<span class="hljs-attr">common:</span>
  <span class="hljs-attr">DiskIndex:</span>
    <span class="hljs-attr">MaxDegree:</span> <span class="hljs-number">56</span>  <span class="hljs-comment"># Maximum degree of the Vamana graph</span>
    <span class="hljs-attr">SearchListSize:</span> <span class="hljs-number">100</span>  <span class="hljs-comment"># Size of the candidate list during building graph</span>
    <span class="hljs-attr">PQCodeBudgetGBRatio:</span> <span class="hljs-number">0.125</span>  <span class="hljs-comment"># Size limit on the PQ code (compared with raw data)</span>
    <span class="hljs-attr">SearchCacheBudgetGBRatio:</span> <span class="hljs-number">0.1</span> <span class="hljs-comment"># Ratio of cached node numbers to raw data</span>
    <span class="hljs-attr">BeamWidthRatio:</span> <span class="hljs-number">4</span> <span class="hljs-comment"># Ratio between the maximum number of IO requests per search iteration and CPU number</span>
<button class="copy-code-btn"></button></code></pre>
<p>Para obter detalhes sobre as descrições dos parâmetros, consulte <a href="/docs/pt/diskann.md#DISKANN-params">os parâmetros</a> do <a href="/docs/pt/diskann.md#DISKANN-params">DISKANN</a>.</p>
<h2 id="DISKANN-params" class="common-anchor-header">Parâmetros do DISKANN<button data-href="#DISKANN-params" class="anchor-icon" translate="no">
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
    </button></h2><p>O ajuste fino dos parâmetros do DISKANN permite-lhe adaptar o seu comportamento ao seu conjunto de dados específico e à sua carga de trabalho de pesquisa, alcançando o equilíbrio certo entre velocidade, precisão e utilização de memória.</p>
<h3 id="Index-building-params" class="common-anchor-header">Parâmetros de criação do índice<button data-href="#Index-building-params" class="anchor-icon" translate="no">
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
    </button></h3><p>Estes parâmetros influenciam a forma como o índice do DISKANN é construído. O seu ajuste pode afetar o tamanho do índice, o tempo de construção e a qualidade da pesquisa.</p>
<div class="alert note">
<p>Todos os parâmetros de construção do índice na lista abaixo só podem ser configurados através do seu ficheiro de configuração do Milvus (<code translate="no">milvus.yaml</code>)</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">MaxDegree</code></p></td>
     <td><p>Controla o número máximo de ligações (arestas) que cada ponto de dados pode ter no gráfico Vamana.</p></td>
     <td><p><strong>Tipo</strong>: Número inteiro
 <strong>Intervalo</strong>: [1, 512]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">56</code></p></td>
     <td><p>Valores mais elevados criam grafos mais densos, o que pode aumentar a taxa de recuperação (encontrar resultados mais relevantes), mas também aumenta o consumo de memória e o tempo de compilação. 
 Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [10, 100].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchListSize</code></p></td>
     <td><p>Durante a construção do índice, este parâmetro define o tamanho do conjunto de candidatos utilizado na procura dos vizinhos mais próximos para cada nó. Para cada nó adicionado ao gráfico, o algoritmo mantém uma lista dos <code translate="no">search_list_size</code> melhores candidatos encontrados até ao momento. A pesquisa de vizinhos termina quando esta lista já não pode ser melhorada. A partir deste conjunto final de candidatos, são selecionados os primeiros <code translate="no">max_degree</code> nós para formar as arestas finais.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro
 <strong>Intervalo</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">100</code></p></td>
     <td><p>Um valor maior de <code translate="no">search_list_size</code> aumenta a probabilidade de encontrar os verdadeiros vizinhos mais próximos para cada nó, o que pode resultar num grafo de maior qualidade e num melhor desempenho de pesquisa (recall). No entanto, isto tem como contrapartida um tempo de construção do índice significativamente mais longo. Deve ser sempre definido para um valor maior ou igual a <code translate="no">max_degree</code>.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">SearchCacheBudgetGBRatio</code></p></td>
     <td><p>Controla a quantidade de memória alocada para armazenar em cache partes do grafo acedidas com frequência durante a construção do índice.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervalo</strong>: [0,0; 0,3)</p>
<p><strong>Valor predefinido</strong>: <code translate="no">0.10</code></p></td>
     <td><p>Um valor mais elevado aloca mais memória para o armazenamento em cache, reduzindo significativamente a E/S do disco, mas consumindo mais memória do sistema. Um valor mais baixo utiliza menos memória para o armazenamento em cache, o que pode aumentar a necessidade de acesso ao disco.
Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [0,0; 0,3).</p></td>
   </tr>
   <tr>
     <td><p>PQ</p></td>
     <td><p><code translate="no">PQCodeBudgetGBRatio</code></p></td>
     <td><p>Controla o tamanho dos códigos PQ (representações comprimidas de pontos de dados) em comparação com o tamanho dos dados não comprimidos.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervalo</strong>: (0,0; 0,25]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">0.125</code></p></td>
     <td><p>Uma proporção mais elevada conduz a resultados de pesquisa mais precisos, ao alocar uma maior proporção de memória aos códigos PQ, armazenando efetivamente mais informação sobre os vetores originais. No entanto, isto requer mais memória, limitando a capacidade de processamento de grandes conjuntos de dados.
 Uma proporção mais baixa reduz o consumo de memória, mas pode comprometer a precisão, uma vez que os códigos PQ mais pequenos retêm menos informação. Esta abordagem é adequada para cenários em que as restrições de memória são uma preocupação, permitindo potencialmente a indexação de conjuntos de dados maiores.</p>
<p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: (0,0625, 0,25]</p></td>
   </tr>
</table>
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
    </button></h3><p>Estes parâmetros influenciam a forma como o DISKANN realiza as pesquisas. O seu ajuste pode afetar a velocidade de pesquisa, a latência e a utilização de recursos.</p>
<div class="alert note">
<p>O parâmetro « <code translate="no">BeamWidthRatio</code> » na lista abaixo só pode ser configurado através do seu ficheiro de configuração do Milvus (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">search_list</code> es na lista abaixo só podem ser configurados nos parâmetros de pesquisa do SDK.</p>
</div>
<table>
   <tr>
     <th></th>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p>Vamana</p></td>
     <td><p><code translate="no">BeamWidthRatio</code></p></td>
     <td><p>Controla o grau de paralelismo durante a pesquisa, determinando o número máximo de pedidos de E/S de disco em paralelo em relação ao número de núcleos de CPU disponíveis.</p></td>
     <td><p><strong>Tipo</strong>: Float
 <strong>Intervalo</strong>: [1, max(128 / número de CPUs, 16)]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">4.0</code></p></td>
     <td><p>Valores mais elevados aumentam o paralelismo, o que pode acelerar a pesquisa em sistemas com CPUs e SSDs potentes. No entanto, definir um valor demasiado elevado pode levar a uma contenção excessiva de recursos.
Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [1,0; 4,0].</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">search_list</code></p></td>
     <td><p>Durante uma operação de pesquisa, este parâmetro determina o tamanho do conjunto de candidatos que o algoritmo mantém à medida que percorre o grafo. Um valor mais elevado aumenta as hipóteses de encontrar os verdadeiros vizinhos mais próximos (maior recall), mas também aumenta a latência da pesquisa.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro
 <strong>Intervalo</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">100</code></p></td>
     <td><p>Para um bom equilíbrio entre desempenho e precisão, recomenda-se definir este valor igual ou ligeiramente superior ao número de resultados que pretende recuperar (top_k).</p></td>
   </tr>
</table>
