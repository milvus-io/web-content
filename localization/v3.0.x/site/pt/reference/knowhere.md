---
id: knowhere.md
summary: Saiba mais sobre o Knowhere no Milvus.
title: Knowhere
---
<h1 id="Knowhere" class="common-anchor-header">Knowhere<button data-href="#Knowhere" class="anchor-icon" translate="no">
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
    </button></h1><p>Este tópico apresenta o Knowhere, o motor principal de execução vetorial do Milvus.</p>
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
    </button></h2><p>O Knowhere é o motor central de execução vetorial do Milvus, que incorpora várias bibliotecas de pesquisa de similaridade vetorial, incluindo <a href="https://github.com/facebookresearch/faiss">o Faiss</a>, <a href="https://github.com/nmslib/hnswlib">o Hnswlib</a> e <a href="https://github.com/spotify/annoy">o Annoy</a>. O Knowhere também foi concebido para suportar computação heterogénea. Controla em que hardware (CPU ou GPU) se deve executar a criação de índices e os pedidos de pesquisa. É daí que o Knowhere recebe o seu nome — saber onde executar as operações. Mais tipos de hardware, incluindo DPU e TPU, serão suportados em versões futuras.</p>
<h2 id="Knowhere-in-the-Milvus-architecture" class="common-anchor-header">O Knowhere na arquitetura do Milvus<button data-href="#Knowhere-in-the-Milvus-architecture" class="anchor-icon" translate="no">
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
    </button></h2><p>A figura abaixo ilustra a posição do Knowhere na arquitetura do Milvus.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/knowhere_architecture.png" alt="Knowhere" class="doc-image" id="knowhere" /> 
   <span>Knowhere</span>
  
 </span></p>
<p>A camada mais inferior é o hardware do sistema. Acima desta encontram-se as bibliotecas de indexação de terceiros. Na camada superior, o Knowhere interage com o nó de indexação e o nó de consulta através do CGO, que permite que os pacotes Go chamem código C.</p>
<h2 id="Knowhere-advantages" class="common-anchor-header">Vantagens do Knowhere<button data-href="#Knowhere-advantages" class="anchor-icon" translate="no">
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
    </button></h2><p>Seguem-se as vantagens do Knowhere em relação ao Faiss.</p>
<h4 id="Support-for-BitsetView" class="common-anchor-header">Suporte para BitsetView</h4><p>O Milvus introduz um mecanismo de bitset para implementar a «eliminação suave». Um vetor eliminado de forma suave continua a existir na base de dados, mas não será considerado durante uma pesquisa de similaridade de vetores ou uma consulta.</p>
<p>Cada bit num conjunto de bits corresponde a um vetor indexado. Se um vetor estiver marcado como «1» no conjunto de bits, isso significa que esse vetor foi submetido a uma eliminação suave e não será considerado durante uma pesquisa de vetores. O parâmetro do conjunto de bits é aplicado a todas as APIs de consulta de índices Faiss expostas no Knowhere, incluindo índices de CPU e GPU.</p>
<p>Para mais informações sobre o mecanismo do conjunto de bits, consulte <a href="/docs/pt/bitset.md">bitset</a>.</p>
<h4 id="Support-for-multiple-similarity-metrics-for-indexing-binary-vectors" class="common-anchor-header">Suporte a várias métricas de similaridade para a indexação de vetores binários</h4><p>O Knowhere suporta <a href="/docs/pt/metric.md#HAMMING-distance">Hamming</a>, <a href="/docs/pt/metric.md#JACCARD-distance">Jaccard</a>, Tanimoto, Superstructure e Substructure. Jaccard e Tanimoto podem ser utilizados para medir a semelhança entre dois conjuntos de amostras, enquanto Superstructure e Substructure podem ser utilizados para medir a semelhança de estruturas químicas.</p>
<h4 id="Support-for-AVX512-instruction-set" class="common-anchor-header">Suporte ao conjunto de instruções AVX512</h4><p>Para além <a href="https://en.wikipedia.org/wiki/AArch64">do AArch64</a>, <a href="https://en.wikipedia.org/wiki/SSE4#SSE4.2">SSE4.2</a> e <a href="https://en.wikipedia.org/wiki/Advanced_Vector_Extensions">AVX2</a>, os conjuntos de instruções já suportados pelo Faiss, o Knowhere também suporta <a href="https://en.wikipedia.org/wiki/AVX-512">o AVX512</a>, o que pode <a href="https://milvus.io/blog/milvus-performance-AVX-512-vs-AVX2.md">melhorar o desempenho da criação de índices e das consultas em 20% a 30%</a> em comparação com o AVX2.</p>
<h4 id="Automatic-SIMD-instruction-selection" class="common-anchor-header">Seleção automática de instruções SIMD</h4><p>O Knowhere suporta a invocação automática das instruções SIMD adequadas (por exemplo, SIMD SSE, AVX, AVX2 e AVX512) em qualquer processador CPU (tanto em plataformas locais como na nuvem), para que os utilizadores não precisem de especificar manualmente o sinalizador SIMD (por exemplo, «-msse4») durante a compilação.</p>
<p>O Knowhere foi desenvolvido através da refatoração da base de código do Faiss. As funções comuns (por exemplo, cálculo de similaridade) que dependem de acelerações SIMD foram isoladas. Em seguida, para cada função, são implementadas quatro versões (ou seja, SSE, AVX, AVX2, AVX512), sendo cada uma colocada num ficheiro-fonte separado. Posteriormente, os ficheiros-fonte são compilados individualmente com o sinalizador SIMD correspondente. Assim, em tempo de execução, o Knowhere pode escolher automaticamente as instruções SIMD mais adequadas com base nos sinalizadores atuais da CPU e, em seguida, ligar os ponteiros de função corretos através de hooking.</p>
<h4 id="Other-performance-optimization" class="common-anchor-header">Outras otimizações de desempenho</h4><p>Leia <a href="https://www.cs.purdue.edu/homes/csjgwang/pubs/SIGMOD21_Milvus.pdf">«Milvus: Um Sistema de Gestão de Dados Vetoriais Concebido para o Efeito»</a> para saber mais sobre a otimização de desempenho do Knowhere.</p>
<h2 id="Knowhere-code-structure" class="common-anchor-header">Estrutura do código do Knowhere<button data-href="#Knowhere-code-structure" class="anchor-icon" translate="no">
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
    </button></h2><p>O cálculo no Milvus envolve principalmente operações vetoriais e escalares. O Knowhere lida apenas com as operações de indexação vetorial.</p>
<p>Um índice é uma estrutura de dados independente dos dados vetoriais originais. Geralmente, a indexação requer quatro etapas: criar um índice, treinar os dados, inserir os dados e construir um índice. Em algumas aplicações de IA, o treino do conjunto de dados é separado da pesquisa vetorial. Os dados dos conjuntos de dados são primeiro treinados e, em seguida, inseridos numa base de dados vetorial como o Milvus para a pesquisa de similaridade. Por exemplo, os conjuntos de dados abertos sift1M e sift1B diferenciam os dados para treino dos dados para teste.</p>
<p>No entanto, no Knowhere, os dados para treino e para pesquisa são os mesmos. O Knowhere treina todos os dados de um <a href="https://milvus.io/blog/deep-dive-1-milvus-architecture-overview.md#Segments">segmento</a> e, em seguida, insere todos os dados treinados e constrói um índice para os mesmos.</p>
<h4 id="DataObj-base-class" class="common-anchor-header"><code translate="no">DataObj</code>: classe base</h4><p><code translate="no">DataObj</code> é a classe base de todas as estruturas de dados no Knowhere. ` <code translate="no">Size()</code> ` é o único método virtual em ` <code translate="no">DataObj</code>`. A classe `Index` herda de ` <code translate="no">DataObj</code> ` com um campo denominado «size_». A classe `Index` também possui dois métodos virtuais — ` <code translate="no">Serialize()</code> ` e ` <code translate="no">Load()</code>`. A classe ` <code translate="no">VecIndex</code> `, derivada de ` <code translate="no">Index</code> `, é a classe base virtual para todos os índices vetoriais. ` <code translate="no">VecIndex</code> ` fornece métodos que incluem ` <code translate="no">Train()</code>`, ` <code translate="no">Query()</code>`, ` <code translate="no">GetStatistics()</code>` e ` <code translate="no">ClearStatistics()</code>`.</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/Knowhere_base_classes.png" alt="base class" class="doc-image" id="base-class" /> 
   <span>classe base</span>
  
 </span></p>
<p>Outros tipos de índice estão listados à direita na figura acima.</p>
<ul>
<li><p>O índice Faiss tem duas classes base: ` <code translate="no">FaissBaseIndex</code> ` para todos os índices em vetores de ponto flutuante e ` <code translate="no">FaissBaseBinaryIndex</code> ` para todos os índices em vetores binários.</p></li>
<li><p><code translate="no">GPUIndex</code> é a classe base para todos os índices Faiss para GPU.</p></li>
<li><p><code translate="no">OffsetBaseIndex</code> é a classe base para todos os índices desenvolvidos internamente. Dado que apenas os IDs dos vetores são armazenados num ficheiro de índice, o tamanho do ficheiro para vetores de 128 dimensões pode ser reduzido em 2 ordens de grandeza.</p></li>
</ul>
<h4 id="IDMAP-brute-force-search" class="common-anchor-header"><code translate="no">IDMAP</code>: pesquisa por força bruta</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IDMAP.png" alt="IDMAP" class="doc-image" id="idmap" /> 
   <span>IDMAP</span>
  
 </span></p>
<p>Tecnicamente falando, o ` <code translate="no">IDMAP</code> ` não é um índice, mas sim utilizado para pesquisa por força bruta. Quando os vetores são inseridos na base de dados, não é necessário nem o treino de dados nem a construção de índices. As pesquisas serão realizadas diretamente nos dados dos vetores inseridos.</p>
<p>No entanto, por uma questão de consistência do código, o ` <code translate="no">IDMAP</code> ` também herda da classe ` <code translate="no">VecIndex</code> `, com todas as suas interfaces virtuais. A utilização do ` <code translate="no">IDMAP</code> ` é idêntica à de outros índices.</p>
<h4 id="IVF-indices" class="common-anchor-header">Índices IVF</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/IVF.png" alt="IVF" class="doc-image" id="ivf" /> 
   <span>IVF</span>
  
 </span></p>
<p>Os índices IVF (ficheiro invertido) são os mais utilizados. A classe ` <code translate="no">IVF</code> ` deriva de ` <code translate="no">VecIndex</code> ` e ` <code translate="no">FaissBaseIndex</code>`, e estende-se ainda a ` <code translate="no">IVFSQ</code> ` e ` <code translate="no">IVFPQ</code>`. ` <code translate="no">GPUIVF</code> ` deriva de ` <code translate="no">GPUIndex</code> ` e ` <code translate="no">IVF</code>`. Por sua vez, ` <code translate="no">GPUIVF</code> ` estende-se ainda a ` <code translate="no">GPUIVFSQ</code> ` e ` <code translate="no">GPUIVFPQ</code>`.</p>
<p><code translate="no">IVFSQHybrid</code> é um índice híbrido desenvolvido internamente. Um quantizador grosseiro é executado na GPU, enquanto a pesquisa no bucket é realizada na CPU. Este tipo de índice consegue reduzir a ocorrência de cópias de memória entre a CPU e a GPU, tirando partido do poder de computação da GPU. O <code translate="no">IVFSQHybrid</code> tem a mesma taxa de recuperação que o <code translate="no">GPUIVFSQ</code>, mas apresenta um melhor desempenho.</p>
<p>A estrutura da classe base para índices binários é relativamente mais simples. <code translate="no">BinaryIDMAP</code> e <code translate="no">BinaryIVF</code> derivam de <code translate="no">FaissBaseBinaryIndex</code> e <code translate="no">VecIndex</code>.</p>
<h4 id="Third-party-indices" class="common-anchor-header">Índices de terceiros</h4><p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/third_party_index.png" alt="third-party indices" class="doc-image" id="third-party-indices" /> 
   <span>índices de terceiros</span>
  
 </span></p>
<p>Atualmente, apenas dois tipos de índices de terceiros são suportados, para além do Faiss: o índice baseado em árvore <code translate="no">Annoy</code> e o índice baseado em grafo <code translate="no">HNSW</code>. Estes dois índices de terceiros, comuns e frequentemente utilizados, derivam ambos de <code translate="no">VecIndex</code>.</p>
<h2 id="Adding-indices-to-Knowhere" class="common-anchor-header">Adicionar índices ao Knowhere<button data-href="#Adding-indices-to-Knowhere" class="anchor-icon" translate="no">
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
    </button></h2><p>Se pretender adicionar novos índices ao Knowhere, pode, em primeiro lugar, consultar os índices existentes:</p>
<ul>
<li><p>Para adicionar índices baseados em quantização, consulte <code translate="no">IVF_FLAT</code>.</p></li>
<li><p>Para adicionar índices baseados em grafos, consulte <code translate="no">HNSW</code>.</p></li>
<li><p>Para adicionar índices baseados em árvores, consulte <code translate="no">Annoy</code>.</p></li>
</ul>
<p>Depois de consultar o índice existente, pode seguir os passos abaixo para adicionar um novo índice ao Knowhere.</p>
<ol>
<li><p>Adicione o nome do novo índice em <code translate="no">IndexEnum</code>. O tipo de dados é string.</p></li>
<li><p>Adicione uma verificação de validação de dados ao novo índice no ficheiro <code translate="no">ConfAdapter.cpp</code>. A verificação de validação destina-se principalmente a validar os parâmetros para o treino de dados e a consulta.</p></li>
<li><p>Crie um novo ficheiro para o novo índice. A classe base do novo índice deve incluir ` <code translate="no">VecIndex</code>` e a interface virtual necessária de ` <code translate="no">VecIndex</code>`.</p></li>
<li><p>Adicione a lógica de construção do novo índice em <code translate="no">VecIndexFactory::CreateVecIndex()</code>.</p></li>
<li><p>Adicione um teste unitário no diretório « <code translate="no">unittest</code> ».</p></li>
</ol>
<h2 id="Whats-next" class="common-anchor-header">Próximos passos<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h2><p>Depois de aprender como o Knowhere funciona no Milvus, talvez também queira:</p>
<ul>
<li><p>Conhecer <a href="/docs/pt/index.md">os vários tipos de índices suportados pelo Milvus</a>.</p></li>
<li><p>Conhecer <a href="/docs/pt/bitset.md">o mecanismo</a> de <a href="/docs/pt/bitset.md">bitset</a>.</p></li>
<li><p>Compreender <a href="/docs/pt/data_processing.md">como os dados são processados</a> no Milvus.</p></li>
</ul>
