---
id: scann.md
title: SCANN
summary: >-
  Baseado na biblioteca ScaNN da Google, o índice SCANN do Milvus foi concebido
  para dar resposta aos desafios de escalabilidade na pesquisa de similaridade
  vetorial, alcançando um equilíbrio entre velocidade e precisão, mesmo em
  grandes conjuntos de dados que, tradicionalmente, representariam um desafio
  para a maioria dos algoritmos de pesquisa.
---
<h1 id="SCANN" class="common-anchor-header">SCANN<button data-href="#SCANN" class="anchor-icon" translate="no">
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
    </button></h1><p>Alimentado pela biblioteca <a href="https://github.com/google-research/google-research/blob/master/scann%2FREADME.md">ScaNN</a> da Google, o índice « <code translate="no">SCANN</code> » no Milvus foi concebido para dar resposta aos desafios de escalabilidade na pesquisa de semelhança vetorial, alcançando um equilíbrio entre velocidade e precisão, mesmo em grandes conjuntos de dados que, tradicionalmente, representariam um desafio para a maioria dos algoritmos de pesquisa.</p>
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
    </button></h2><p>O ScaNN foi concebido para resolver um dos maiores desafios da pesquisa de vetores: encontrar de forma eficiente os vetores mais relevantes em espaços de alta dimensão, mesmo à medida que os conjuntos de dados se tornam maiores e mais complexos. A sua arquitetura divide o processo de pesquisa de vetores em etapas distintas:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="https://milvus-docs.s3.us-west-2.amazonaws.com/assets/scann.png" alt="Scann" class="doc-image" id="scann" /> 
   <span>Scann</span>
  
 </span></p>
<ol>
<li><p><strong>Particionamento</strong>: divide o conjunto de dados em clusters. Este método restringe o espaço de pesquisa, concentrando-se apenas em subconjuntos de dados relevantes, em vez de analisar todo o conjunto de dados, poupando tempo e recursos de processamento. O ScaNN utiliza frequentemente algoritmos de agrupamento, como <a href="https://zilliz.com/blog/k-means-clustering">o k-means</a>, para identificar clusters, o que lhe permite realizar pesquisas de similaridade de forma mais eficiente.</p></li>
<li><p><strong>Quantização</strong>: Após o particionamento, o ScaNN aplica um processo de quantização conhecido como <a href="https://arxiv.org/abs/1908.10396">quantização vetorial anisotrópica</a>. A quantização tradicional centra-se em minimizar a distância global entre os vetores originais e os comprimidos, o que não é ideal para tarefas como <a href="https://papers.nips.cc/paper/5329-asymmetric-lsh-alsh-for-sublinear-time-maximum-inner-product-search-mips.pdf">a Pesquisa do Produto Interno Máximo (MIPS)</a>, em que a semelhança é determinada pelo produto interno dos vetores, em vez da distância direta. A quantização anisotrópica, por sua vez, dá prioridade à preservação de componentes paralelos entre vetores, ou seja, as partes mais importantes para o cálculo preciso de produtos internos. Esta abordagem permite que o ScaNN mantenha uma elevada precisão no MIPS, alinhando cuidadosamente os vetores comprimidos com a consulta, o que possibilita pesquisas de similaridade mais rápidas e precisas.</p></li>
<li><p><strong>Reclassificação</strong>: A fase de reclassificação é o passo final, em que o ScaNN aperfeiçoa os resultados da pesquisa provenientes das etapas de particionamento e quantização. Esta reclassificação aplica cálculos precisos do produto escalar aos principais vetores candidatos, garantindo que os resultados finais sejam altamente precisos. A reclassificação é crucial em motores de recomendação de alta velocidade ou em aplicações de pesquisa de imagens, onde a filtragem e o agrupamento iniciais funcionam como uma camada preliminar, e a etapa final garante que apenas os resultados mais relevantes sejam apresentados ao utilizador.</p></li>
</ol>
<p>O desempenho do « <code translate="no">SCANN</code> » é controlado por dois parâmetros-chave que permitem ajustar o equilíbrio entre velocidade e precisão:</p>
<ul>
<li><p><code translate="no">with_raw_data</code>: Controla se os dados vetoriais originais são armazenados juntamente com as representações quantizadas. Ativar este parâmetro melhora a precisão durante a reclassificação, mas aumenta os requisitos de armazenamento.</p></li>
<li><p><code translate="no">reorder_k</code>: Determina quantos candidatos são refinados durante a fase final de reclassificação. Valores mais elevados melhoram a precisão, mas aumentam a latência da pesquisa.</p></li>
</ul>
<p>Para obter orientações detalhadas sobre como otimizar estes parâmetros para o seu caso de utilização específico, consulte <a href="/docs/pt/scann.md#Index-params">Parâmetros</a> do <a href="/docs/pt/scann.md#Index-params">índice</a>.</p>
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
    </button></h2><p>Para criar um índice « <code translate="no">SCANN</code> » num campo vetorial no Milvus, utilize o método « <code translate="no">add_index()</code> », especificando « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » e parâmetros adicionais para o índice.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># Prepare index building params</span>
index_params = MilvusClient.prepare_index_params()

index_params.add_index(
    field_name=<span class="hljs-string">&quot;your_vector_field_name&quot;</span>, <span class="hljs-comment"># Name of the vector field to be indexed</span>
<span class="highlighted-wrapper-line">    index_type=<span class="hljs-string">&quot;SCANN&quot;</span>, <span class="hljs-comment"># Type of the index to create</span></span>
    index_name=<span class="hljs-string">&quot;vector_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;L2&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={
        <span class="hljs-string">&quot;with_raw_data&quot;</span>: <span class="hljs-literal">True</span>, <span class="hljs-comment"># Whether to hold raw data</span>
    } <span class="hljs-comment"># Index building params</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Nesta configuração:</p>
<ul>
<li><p><code translate="no">index_type</code>: O tipo de índice a ser criado. Neste exemplo, defina o valor como « <code translate="no">SCANN</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: O método utilizado para calcular a distância entre vetores. Os valores suportados incluem <code translate="no">COSINE</code>, <code translate="no">L2</code> e <code translate="no">IP</code>. Para mais detalhes, consulte <a href="/docs/pt/metric.md">Tipos</a> de <a href="/docs/pt/metric.md">métricas</a>.</p></li>
<li><p><code translate="no">params</code>: Opções de configuração adicionais para a criação do índice.</p>
<ul>
<li><code translate="no">with_raw_data</code>: Se os dados vetoriais originais devem ser armazenados juntamente com a representação quantizada.</li>
</ul>
<p>Para saber mais sobre os parâmetros de criação disponíveis para o índice <code translate="no">SCANN</code>, consulte <a href="/docs/pt/scann.md#Index-building-params">Parâmetros de criação</a> do <a href="/docs/pt/scann.md#Index-building-params">índice</a>.</p></li>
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
        <span class="hljs-string">&quot;reorder_k&quot;</span>: <span class="hljs-number">10</span>, <span class="hljs-comment"># Number of candidates to refine</span>
        <span class="hljs-string">&quot;nprobe&quot;</span>: <span class="hljs-number">8</span> <span class="hljs-comment"># Number of clusters to search</span>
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
<li><code translate="no">reorder_k</code>: Número de candidatos a refinar durante a fase de reclassificação.</li>
<li><code translate="no">nprobe</code>: Número de clusters a pesquisar.</li>
</ul>
<p>Para saber mais sobre os parâmetros de pesquisa disponíveis para o índice « <code translate="no">SCANN</code> », consulte <a href="/docs/pt/scann.md#Index-specific-search-params">«Parâmetros de pesquisa específicos do índice</a>».</p></li>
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados no <code translate="no">params</code> ao <a href="/docs/pt/scann.md#Build-index">criar um índice</a>.</p>
<table>
   <tr>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">nlist</code></p></td>
     <td><p>Número de unidades de cluster</p></td>
     <td><p>[1, 65536]</p></td>
     <td><p>Um valor mais elevado <em>de nlist</em> aumenta a eficiência da poda e, normalmente, acelera a pesquisa grosseira, mas as partições podem ficar demasiado pequenas, o que pode reduzir a recuperação; um valor mais baixo <em>de nlist</em> analisa clusters maiores, melhorando a recuperação, mas tornando a pesquisa mais lenta.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">use_super_kmeans</code></p></td>
     <td><p>Indica se se deve utilizar o SuperKMeans, uma implementação otimizada do k-means, para treinar o quantizador grosseiro baseado em IVF que cria as partições « <code translate="no">nlist</code> » durante a construção do índice.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Intervalo</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valor predefinido</strong>: <code translate="no">true</code></p></td>
     <td><p>Na maioria dos casos, mantenha o valor predefinido de « <code translate="no">true</code> ». Quando a dimensão do vetor for inferior a 32, a criação do índice recorre automaticamente ao agrupamento k-means padrão, independentemente desta configuração.</p><p>Defina-o como « <code translate="no">false</code> » apenas se precisar de reproduzir o comportamento de treino de versões anteriores do Milvus ou se observar problemas de treino com a configuração predefinida.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">with_raw_data</code></p></td>
     <td><p>Determina se os dados vetoriais originais devem ser armazenados juntamente com a representação quantizada. Quando ativada, esta opção permite cálculos de similaridade mais precisos durante a fase de reclassificação, utilizando os vetores originais em vez de aproximações quantizadas.</p></td>
     <td><p><strong>Tipo</strong>: Booleano</p><p><strong>Intervalo</strong>: <code translate="no">true</code>, <code translate="no">false</code></p><p><strong>Valor predefinido</strong>: <code translate="no">true</code></p></td>
     <td><p>Defina como « <code translate="no">true</code> » para obter <strong>maior precisão na pesquisa</strong> e quando o espaço de armazenamento não for uma preocupação principal. Os dados vetoriais originais permitem cálculos de similaridade mais precisos durante a reclassificação.</p><p>Defina como « <code translate="no">false</code> » para <strong>reduzir a sobrecarga de armazenamento</strong> e a utilização de memória, especialmente em conjuntos de dados de grande dimensão. No entanto, isto pode resultar numa precisão de pesquisa ligeiramente inferior, uma vez que a fase de reclassificação utilizará vetores quantizados.</p><p><strong>Recomendado</strong>: Utilize « <code translate="no">true</code> » para aplicações de produção em que a precisão é fundamental.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sub_dim</code></p></td>
     <td><p>A dimensão de cada subespaço na fase de quantização. O número de subquantizadores é igual à dimensão do vetor dividida por « <code translate="no">sub_dim</code> ». A dimensão do vetor (<em>dim</em>) deve ser um múltiplo de « <code translate="no">sub_dim</code> »; caso contrário, a criação do índice falhará.</p></td>
     <td><p><strong>Tipo</strong>: Inteiro</p><p><strong>Intervalo</strong>: [1, 65536]</p><p><strong>Valor predefinido</strong>: <code translate="no">2</code></p></td>
     <td><p>Na maioria dos casos, mantenha o valor por predefinição de <code translate="no">2</code>. Um <code translate="no">sub_dim</code> maior resulta em menos subquantizadores, o que reduz o tamanho do índice e a precisão da pesquisa; um <code translate="no">sub_dim</code> menor melhora a granularidade da quantização, mas a custo de um índice maior e de uma pesquisa mais lenta.</p><p>Certifique-se de que a dimensão do vetor é um múltiplo de <code translate="no">sub_dim</code>.</p></td>
   </tr>
</table>
<p>Por predefinição, o SCANN treina o quantizador grosseiro baseado em IVF que cria as partições <code translate="no">nlist</code> utilizando <strong>o SuperKMeans</strong>, uma implementação otimizada do k-means (<code translate="no">use_super_kmeans</code> tem como predefinição <code translate="no">true</code>). Quando a dimensão do vetor é inferior a 32, a construção do índice recorre automaticamente ao agrupamento k-means padrão. Para desativar o SuperKMeans, defina ` <code translate="no">use_super_kmeans</code> ` como ` <code translate="no">false</code> ` no ficheiro de configuração de criação de índices ` <code translate="no">params</code>`.</p>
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados em <code translate="no">search_params.params</code> ao <a href="/docs/pt/scann.md#Search-on-index">efetuar uma pesquisa no índice</a>.</p>
<table>
   <tr>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">reorder_k</code></p></td>
     <td><p>Controla o número de vetores candidatos que são refinados durante a fase de reclassificação. Este parâmetro determina quantos dos principais candidatos, provenientes das fases iniciais de particionamento e quantização, são reavaliados utilizando cálculos de similaridade mais precisos. Se não for definido, o « <code translate="no">reorder_k</code> » utiliza, por predefinição, <em>o limite</em> (o número de resultados TopK solicitados).</p></td>
     <td><p><strong>Tipo</strong>: Inteiro</p><p><strong>Intervalo</strong>: [1, <em>int_max</em>]</p><p><strong>Valor por predefinição</strong>: <em>limite</em></p></td>
     <td><p>Um valor maior de « <code translate="no">reorder_k</code> » conduz geralmente a <strong>uma maior precisão da pesquisa</strong>, uma vez que são considerados mais candidatos durante a fase final de refinamento. No entanto, isto também <strong>aumenta o tempo de pesquisa</strong> devido ao cálculo adicional.</p><p>O seu valor deve ser maior ou igual a <em>«limit»</em>; caso contrário, a pesquisa devolve um erro.</p><p>Considere aumentar o « <code translate="no">reorder_k</code> » quando for essencial alcançar um elevado «recall» e a velocidade da pesquisa for menos importante. Um bom ponto de partida é 2 a 5 vezes o « <code translate="no">limit</code> » (resultados TopK a devolver) pretendido.</p><p>Considere diminuir o parâmetro « <code translate="no">reorder_k</code> » para dar prioridade a pesquisas mais rápidas, especialmente em cenários em que uma ligeira redução na precisão seja aceitável.</p><p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [<em>limite</em>, <em>limite</em> * 5].</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">nprobe</code></p></td>
     <td><p>O número de clusters a pesquisar para encontrar candidatos.</p></td>
     <td><p><strong>Tipo</strong>: Número inteiro</p><p><strong>Intervalo</strong>: [1, <em>nlist</em>]</p><p><strong>Valor predefinido</strong>: <code translate="no">8</code></p></td>
     <td><p>Valores mais elevados permitem que sejam pesquisados mais clusters, melhorando a taxa de recuperação ao expandir o âmbito da pesquisa, mas à custa de um aumento da latência da consulta.</p><p>Defina ` <code translate="no">nprobe</code> ` proporcionalmente a ` <code translate="no">nlist</code> ` para equilibrar velocidade e precisão.</p><p>Na maioria dos casos, recomendamos que defina um valor dentro deste intervalo: [1, nlist].</p></td>
   </tr>
</table>
