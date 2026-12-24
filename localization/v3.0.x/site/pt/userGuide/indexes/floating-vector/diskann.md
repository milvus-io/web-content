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
<li><p><strong>Quantização de Produto (PQ)</strong> – Um método de compressão <strong>na memória</strong> que reduz o tamanho dos vetores, permitindo cálculos rápidos e aproximados da distância entre vetores. A partir do Milvus v3.0.6, também é possível escolher o RaBitQ para estes códigos de navegação na memória; consulte <a href="/docs/pt/diskann.md#RaBitQ-navigation-codes">os códigos de navegação do RaBitQ</a>.</p></li>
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
    </button></h3><h4 id="Vamana-graph" class="common-anchor-header">Grafo Vamana</h4><p>O gráfico Vamana é fundamental para a estratégia baseada em disco do DISKANN. É capaz de lidar com conjuntos de dados muito grandes, uma vez que não precisa de residir totalmente na memória durante ou após a construção.</p>
<p>A figura seguinte mostra como é construído um grafo de Vamana.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/diskann.png" alt="Diskann" class="doc-image" id="diskann" /> 
   <span>Diskann</span>
  
 </span></p>
<ol>
<li><p><strong>Ligações aleatórias iniciais:</strong> Cada ponto de dados (vetor) é representado como um nó no grafo. Estes nós são inicialmente ligados de forma aleatória, formando uma rede densa. Normalmente, um nó começa com cerca de 500 arestas (ou ligações) para garantir uma ampla conectividade.</p></li>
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
<h4 id="RaBitQ-navigation-codes" class="common-anchor-header">Códigos de navegação RaBitQ</h4><p>Desde o Milvus v3.0.6, o DISKANN pode utilizar o RaBitQ em vez do PQ para os códigos na memória que avaliam a navegação no grafo. Defina « <code translate="no">quant_type</code> » como « <code translate="no">&quot;RABITQ&quot;</code> » nos parâmetros de construção do índice; quando este parâmetro for omitido, o DISKANN constrói códigos de navegação PQ.</p>
<p>A codificação de navegação é configurada separadamente dos vetores comprimidos armazenados no SSD:</p>
<ul>
<li><code translate="no">quant_type</code> e <code translate="no">rbq_bits</code> controlam apenas os códigos na memória utilizados para estimar as distâncias entre a consulta e os vizinhos durante a percussão do grafo Vamana. <code translate="no">rbq_bits</code> define o número de bits por dimensão para estes códigos RaBitQ (1 a 9, <code translate="no">1</code> por predefinição quando omitido).</li>
<li>Os vetores armazenados no SSD não são afetados: podem permanecer descomprimidos para obter a maior precisão na pontuação final, ou ser comprimidos com PQ para poupar espaço em disco. Durante uma pesquisa, o DISKANN utiliza os códigos de navegação RaBitQ para classificar os candidatos e recalcula as distâncias dos resultados finais a partir dos vetores lidos do SSD, pelo que a codificação de navegação não afeta a precisão da pontuação final.</li>
</ul>
<p>Por exemplo, para criar um índice DISKANN com códigos de navegação RaBitQ de 4 bits:</p>
<pre><code translate="no" class="language-python">index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
    index_type=<span class="hljs-string">&quot;DISKANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;quant_type&quot;</span>: <span class="hljs-string">&quot;RABITQ&quot;</span>, <span class="hljs-comment"># Use RaBitQ codes for graph navigation</span>
        <span class="hljs-string">&quot;rbq_bits&quot;</span>: <span class="hljs-number">4</span> <span class="hljs-comment"># Bits per dimension for the RaBitQ navigation codes</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<p>Os códigos de navegação RaBitQ requerem vetores FP32 (<code translate="no">FLOAT_VECTOR</code> campos). Os únicos codecs de navegação suportados são <code translate="no">PQ</code> e <code translate="no">RABITQ</code> (distingue maiúsculas de minúsculas).</p>
</div>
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
    </button></h3><p>Assim que o índice (o grafo Vamana no disco e os códigos PQ na memória) estiver construído, o DISKANN realiza pesquisas ANN da seguinte forma:</p>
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
    </button></h2><p>Por predefinição, <strong>o DISKANN</strong> está desativado no Milvus para dar prioridade à velocidade dos índices em memória para conjuntos de dados que cabem confortavelmente na RAM. No entanto, se estiver a trabalhar com conjuntos de dados de grande dimensão ou quiser tirar partido da escalabilidade e da otimização para SSD <strong>do DISKANN</strong>, pode ativá-lo facilmente.</p>
<p>Veja como ativar o DISKANN no Milvus:</p>
<ol>
<li><p><strong>Atualizar o ficheiro de configuração do Milvus</strong></p>
<ol>
<li><p>Localize o seu ficheiro de configuração do Milvus<strong>.</strong> (Consulte a documentação do Milvus sobre Configuração para obter detalhes sobre como encontrar este ficheiro.)</p></li>
<li><p>Encontre o parâmetro « <code translate="no">queryNode.enableDisk</code> » e defina o seu valor para « <code translate="no">true</code> »:</p>
<pre><code translate="no" class="language-yaml"> <span class="hljs-attr">queryNode:</span>
     <span class="hljs-attr">enableDisk:</span> <span class="hljs-literal">true</span> <span class="hljs-comment"># Enables query nodes to load and search using the on-disk index</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol></li>
<li><p><strong>Otimizar o armazenamento para o DISKANN</strong></p></li>
</ol>
<p>Para garantir o melhor desempenho com o DISKANN, recomenda-se armazenar os dados do Milvus num SSD NVMe rápido. Veja aqui como fazer isso tanto para implementações do Milvus Standalone como para implementações em cluster:</p>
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
<li><p>Monte o diretório de dados do Milvus num SSD NVMe nos contentores QueryNode e IndexNode. Pode fazer isso através da sua configuração de orquestração de contentores.</p></li>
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
<p><code translate="no">MaxDegree</code>, <code translate="no">SearchListSize</code>, <code translate="no">PQCodeBudgetGBRatio</code> e <code translate="no">SearchCacheBudgetGBRatio</code> na lista abaixo só podem ser configurados através do seu ficheiro de configuração do Milvus (<code translate="no">milvus.yaml</code>)</p>
<p><code translate="no">accelerate_build</code>, <code translate="no">disk_pq_dims</code> e os parâmetros de navegação (<code translate="no">quant_type</code> e <code translate="no">rbq_bits</code>) são definidos nos parâmetros de compilação do índice, conforme ilustrado nos <a href="/docs/pt/diskann.md#RaBitQ-navigation-codes">códigos de navegação do RaBitQ</a>.</p>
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
     <td></td>
     <td><p><code translate="no">accelerate_build</code></p></td>
     <td><p>Ignora a segunda ronda de refinamento da construção do gráfico Vamana para que o índice seja construído mais rapidamente, à custa de uma ligeira diminuição da taxa de recuperação (construções cerca de 30% mais rápidas com uma regressão da taxa de recuperação de cerca de 1%).</p></td>
     <td><p><strong>Tipo</strong>: Booleano<br><strong>Intervalo</strong>: [<code translate="no">true</code>, <code translate="no">false</code>]<br><strong>Valor predefinido</strong>: <code translate="no">false</code></p></td>
     <td><p>Defina como <code translate="no">true</code> quando o tempo de construção do índice for mais importante do que o último ponto percentual de recall, como em reconstruções completas frequentes ou janelas de construção apertadas. Mantenha o valor predefinido <code translate="no">false</code> para obter o recall mais elevado.</p></td>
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
   <tr>
     <td></td>
     <td><p><code translate="no">disk_pq_dims</code></p></td>
     <td><p>Número de dimensões PQ utilizadas para comprimir os vetores armazenados no SSD. O « <code translate="no">0</code> » armazena os vetores não comprimidos no SSD, o que permite que a reavaliação final se aproxime da precisão exata. Um valor positivo armazena vetores comprimidos por PQ no SSD para poupar espaço em disco, em detrimento da taxa de recuperação. Quando a compressão estiver ativada, defina este valor para um número superior ao número de bytes utilizados pelos códigos PQ na memória.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro<br><strong>Valor predefinido</strong>: <code translate="no">0</code> (vetores não comprimidos no SSD)</p></td>
     <td><p>Mantenha o valor predefinido de <code translate="no">0</code> para obter a melhor taxa de recuperação. Defina um valor positivo apenas quando a capacidade do SSD for a restrição determinante; valores mais elevados preservam maior precisão, mas consomem mais espaço em disco.</p></td>
   </tr>
   <tr>
     <td><p>Navegação (RaBitQ)</p></td>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>O codec utilizado para os códigos na memória que avaliam a navegação no gráfico. « <code translate="no">PQ</code> » cria códigos de navegação PQ; « <code translate="no">RABITQ</code> » cria códigos de navegação RaBitQ (disponível desde o Milvus v3.0.6, apenas para campos de vetores FP32). Esta configuração é independente dos vetores comprimidos armazenados no SSD. Aplica-se à construção do índice; defina-a nos parâmetros de construção do índice.</p></td>
     <td><p><strong>Tipo</strong>: String<br><strong>Intervalo</strong>: [<code translate="no">PQ</code>, <code translate="no">RABITQ</code>]<br><strong>Valor predefinido</strong>: <code translate="no">PQ</code> (aplicado quando omitido)</p></td>
     <td><p>Mantenha o valor predefinido <code translate="no">PQ</code>, a menos que pretenda especificamente uma pontuação de navegação baseada em RaBitQ. Com <code translate="no">RABITQ</code>, o tamanho do código na memória varia linearmente com <code translate="no">rbq_bits</code>, pelo que o valor predefinido <code translate="no">1</code> mantém a pegada de navegação mais reduzida.</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">rbq_bits</code></p></td>
     <td><p>O número de bits por dimensão utilizado para codificar os códigos de navegação RaBitQ. Aplica-se apenas quando <code translate="no">quant_type</code> é <code translate="no">RABITQ</code>. Valores mais elevados melhoram as estimativas de navegação à custa do espaço de armazenamento na memória. Aplica-se à criação de índices; defina-o nos parâmetros de criação de índices.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro<br><strong>Intervalo</strong>: [1, 9]<br><strong>Valor predefinido</strong>: <code translate="no">1</code> (aplicado quando omitido)</p></td>
     <td><p>Aumente este valor (por exemplo, <code translate="no">4</code>) quando a taxa de recuperação for insuficiente e a latência da pesquisa o permitir. A precisão do lado da consulta é configurada separadamente no momento da pesquisa através de <code translate="no">rbq_bits_query</code>.</p></td>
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
<p>O <code translate="no">BeamWidthRatio</code> na lista abaixo só pode ser configurado através do seu ficheiro de configuração do Milvus (<code translate="no">milvus.yaml</code>)</p>
<p>Os « <code translate="no">search_list</code> » na lista abaixo só podem ser configurados nos parâmetros de pesquisa do SDK.</p>
<p>O « <code translate="no">rbq_bits_query</code> » na lista abaixo só pode ser configurado nos parâmetros de pesquisa do SDK e aplica-se apenas a índices criados com <code translate="no">quant_type="RABITQ"</code>.</p>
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
     <td><p>Durante uma operação de pesquisa, este parâmetro determina o tamanho do conjunto de candidatos que o algoritmo mantém à medida que percorre o grafo. Um valor maior aumenta as hipóteses de encontrar os verdadeiros vizinhos mais próximos (maior recall), mas também aumenta a latência da pesquisa.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro
 <strong>Intervalo</strong>: [1, <em>int_max</em>]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">max(limit, 16)</code>. Um valor explícito deve ser maior ou igual a <code translate="no">limit</code>.</p></td>
     <td><p>Para um bom equilíbrio entre desempenho e precisão, recomenda-se definir este valor igual ou ligeiramente superior ao número de resultados que pretende recuperar (top_k).</p></td>
   </tr>
   <tr>
     <td></td>
     <td><p><code translate="no">filter_threshold</code></p></td>
     <td><p>Limiar que determina quando uma pesquisa filtrada muda para a estratégia PQ + Refine, com base na fração do conjunto de dados restante após a filtragem: assim que a fração correspondente atingir este limiar, os candidatos são pontuados com códigos PQ e refinados em relação aos vetores lidos do SSD. Valores negativos permitem que o limiar seja escolhido dinamicamente com base em <code translate="no">limit</code>.</p></td>
     <td><p><strong>Tipo</strong>: Float<br><strong>Intervalo</strong>: [-1,0; 1,0]<br><strong>Valor predefinido</strong>: <code translate="no">-1.0</code> (limiar dinâmico)</p></td>
     <td><p>Mantenha o valor predefinido <code translate="no">-1.0</code>, a menos que a latência da pesquisa filtrada seja insatisfatória. Ajusta-o apenas quando conhecer o perfil de seletividade dos teus filtros: um valor mais baixo muda para PQ + Refine mais cedo, favorecendo a velocidade; um valor mais próximo de <code translate="no">1.0</code> mantém a travessia do grafo até que os filtros mantenham a maior parte do conjunto de dados elegível, favorecendo a precisão.</p></td>
   </tr>
   <tr>
     <td><p>Navegação (RaBitQ)</p></td>
     <td><p><code translate="no">rbq_bits_query</code></p></td>
     <td><p>O número de bits utilizados para quantizar o vetor de consulta para as estimativas de distância de navegação do RaBitQ. Aplica-se apenas a índices criados com <code translate="no">quant_type="RABITQ"</code>. Definir este valor para <code translate="no">0</code> utiliza a consulta não quantizada (FP32). Isto afeta apenas a pontuação da navegação; as distâncias dos resultados finais continuam a ser recalculadas a partir dos vetores lidos do SSD.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro
 <strong>Intervalo</strong>: [0, 8]</p>
<p><strong>Valor predefinido</strong>: <code translate="no">4</code></p></td>
     <td><p>O valor predefinido <code translate="no">4</code> equilibra a velocidade de navegação e a precisão da estimativa. Reduza-o para acelerar a percorreção do grafo quando a taxa de recuperação tiver margem; defina-o como <code translate="no">0</code> quando a taxa de recuperação for insuficiente e a latência o permitir.</p></td>
   </tr>
</table>
