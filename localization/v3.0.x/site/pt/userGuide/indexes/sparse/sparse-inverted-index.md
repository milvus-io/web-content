---
id: sparse-inverted-index.md
title: SPARSE_INVERTED_INDEX
summary: >-
  O índice SPARSE_INVERTED_INDEX é um tipo de índice utilizado pelo Milvus para
  armazenar e pesquisar vetores esparsos de forma eficiente. Este tipo de índice
  recorre aos princípios da indexação invertida para criar uma estrutura de
  pesquisa altamente eficiente para dados esparsos.
---
<h1 id="SPARSEINVERTEDINDEX" class="common-anchor-header">SPARSE_INVERTED_INDEX<button data-href="#SPARSEINVERTEDINDEX" class="anchor-icon" translate="no">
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
    </button></h1><p>O índice « <code translate="no">SPARSE_INVERTED_INDEX</code> » é um tipo de índice utilizado pelo Milvus para armazenar e pesquisar vetores esparsos de forma eficiente. Este índice constrói uma estrutura invertida a partir das dimensões diferentes de zero nos vetores esparsos. Pode utilizar este índice para a pesquisa de texto completo BM25 e para a pesquisa de incorporação esparsa com base no produto escalar.</p>
<p>Para mais informações sobre campos de vetores esparsos, tipos de métricas e pesquisa de texto completo, consulte <a href="/docs/pt/sparse_vector.md">Vetor esparso</a>, <a href="/docs/pt/metric.md">tipos de métricas</a> e <a href="/docs/pt/full-text-search.md">pesquisa de texto completo</a>.</p>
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
    </button></h2><p>Para criar um índice « <code translate="no">SPARSE_INVERTED_INDEX</code> » num campo de vetores esparsos no Milvus, utilize o método « <code translate="no">add_index()</code> » e especifique os parâmetros « <code translate="no">index_type</code> », « <code translate="no">metric_type</code> » e «index».</p>
<p>Para a pesquisa de texto completo BM25, crie o índice no campo de vetores esparsos gerado por uma função BM25. Defina ` <code translate="no">metric_type</code> ` como ` <code translate="no">BM25</code>`.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

<span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_bm25_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;BM25&quot;</span>, <span class="hljs-comment"># Metric type used for full text search</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;DAAT_MAXSCORE&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Para a pesquisa de incorporação esparsa, crie o índice num campo de vetores esparsos que armazene vetores esparsos gerados externamente. Defina <code translate="no">metric_type</code> como <code translate="no">IP</code>.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare index building params</span>
index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;sparse_vector&quot;</span>, <span class="hljs-comment"># Name of the sparse vector field to index</span>
    index_type=<span class="hljs-string">&quot;SPARSE_INVERTED_INDEX&quot;</span>, <span class="hljs-comment"># Type of the index to create</span>
    index_name=<span class="hljs-string">&quot;sparse_ip_index&quot;</span>, <span class="hljs-comment"># Name of the index to create</span>
    metric_type=<span class="hljs-string">&quot;IP&quot;</span>, <span class="hljs-comment"># Metric type used to measure similarity</span>
    params={<span class="hljs-string">&quot;inverted_index_algo&quot;</span>: <span class="hljs-string">&quot;SINDI&quot;</span>},
)

client.create_index(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    index_params=index_params,
)
<button class="copy-code-btn"></button></code></pre>
<p>Nas configurações anteriores:</p>
<ul>
<li><p><code translate="no">index_type</code>: O tipo de índice a criar. Defina este valor como « <code translate="no">SPARSE_INVERTED_INDEX</code> ».</p></li>
<li><p><code translate="no">metric_type</code>: A métrica utilizada para calcular a semelhança entre vetores esparsos. Valores válidos:</p>
<ul>
<li><p><code translate="no">BM25</code>: Utiliza a pontuação de relevância BM25 para a pesquisa de texto completo.</p></li>
<li><p><code translate="no">IP</code> (Produto Interno): Mede a semelhança entre vetores esparsos utilizando o produto escalar.</p></li>
</ul>
<p>Para mais detalhes, consulte <a href="/docs/pt/metric.md">«Tipos</a> de <a href="/docs/pt/metric.md">métricas</a> » e <a href="/docs/pt/full-text-search.md">«Pesquisa de texto completo</a>».</p></li>
<li><p><code translate="no">params.inverted_index_algo</code>: O algoritmo utilizado para criar e consultar o índice. Valores válidos:</p>
<ul>
<li><p><code translate="no">&quot;DAAT_MAXSCORE&quot;</code>: Processamento de consultas «Document-at-a-Time» com MaxScore. Esta é a configuração predefinida para <code translate="no">BM25</code>. Para mais informações, consulte <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">«Avaliação</a> de <a href="https://dl.acm.org/doi/10.1016/0306-4573%2895%2900020-H">Consultas: Estratégias e Otimizações</a>».</p></li>
<li><p><code translate="no">&quot;DAAT_WAND&quot;</code>: Processamento de consultas WAND «Documento de cada vez». Este algoritmo é adequado para valores topK mais pequenos ou consultas mais curtas. Para mais informações, consulte <a href="https://dl.acm.org/doi/10.1145/956863.956944">«Avaliação eficiente de consultas utilizando um processo de recuperação de dois níveis</a>».</p></li>
<li><p><code translate="no">&quot;TAAT_NAIVE&quot;</code>: Processamento básico de consultas «Term-at-a-Time». Utilize esta opção como referência ou quando precisar que a pontuação se adapte dinamicamente às estatísticas globais da coleção, tais como o comprimento médio dos documentos.</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_MAXSCORE&quot;</code>: Processamento de consultas MaxScore com metadados de pontuação máxima ao nível do bloco. Para mais informações, consulte <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Recuperação mais rápida de documentos top-k utilizando índices Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;BLOCK_MAX_WAND&quot;</code>: Processamento de consultas WAND com metadados de pontuação máxima ao nível do bloco. Para mais informações, consulte <a href="https://dl.acm.org/doi/10.1145/2009916.2010048">«Recuperação mais rápida de documentos Top-k utilizando índices Block-Max</a>».</p></li>
<li><p><code translate="no">&quot;SINDI&quot;</code>: Um índice invertido esparso baseado em janelas fixas de ID de documento, com aceleração SIMD para a pesquisa. Esta é a configuração predefinida para <code translate="no">IP</code>. Para mais detalhes, consulte o <a href="https://arxiv.org/abs/2509.08395">artigo</a> sobre <a href="https://arxiv.org/abs/2509.08395">o SINDI</a>.</p></li>
</ul>
<p>Se não especificar <code translate="no">inverted_index_algo</code>, o Milvus seleciona o algoritmo predefinido com base em <code translate="no">metric_type</code>: <code translate="no">DAAT_MAXSCORE</code> para <code translate="no">BM25</code> e <code translate="no">SINDI</code> para <code translate="no">IP</code>.</p>
<p>Para saber mais sobre os parâmetros de criação disponíveis para o índice <code translate="no">SPARSE_INVERTED_INDEX</code>, consulte <a href="/docs/pt/sparse-inverted-index.md#Index-building-params">Parâmetros de criação</a> do <a href="/docs/pt/sparse-inverted-index.md#Index-building-params">índice</a>.</p></li>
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
    </button></h2><p>Depois de o índice estar construído e as entidades inseridas, pode efetuar pesquisas de similaridade no índice.</p>
<p>Para a pesquisa de texto completo BM25, utilize texto bruto como consulta. O Milvus converte o texto da consulta num vetor esparso através da função BM25.</p>
<pre><code translate="no" class="language-python">res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    data=[<span class="hljs-string">&quot;what is information retrieval?&quot;</span>],
    anns_field=<span class="hljs-string">&quot;sparse&quot;</span>,
    output_fields=[<span class="hljs-string">&quot;text&quot;</span>],
    limit=<span class="hljs-number">3</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>Para a pesquisa de incorporação esparsa, utilize um dicionário de vetores esparsos como vetor de consulta.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Prepare the query vector</span>
query_vector = [{<span class="hljs-number">1</span>: <span class="hljs-number">0.2</span>, <span class="hljs-number">50</span>: <span class="hljs-number">0.4</span>, <span class="hljs-number">1000</span>: <span class="hljs-number">0.7</span>}]

res = client.search(
    collection_name=<span class="hljs-string">&quot;your_collection_name&quot;</span>,
    anns_field=<span class="hljs-string">&quot;sparse_vector&quot;</span>,
    data=query_vector,
    limit=<span class="hljs-number">3</span>,
    search_params={<span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;IP&quot;</span>},
)
<button class="copy-code-btn"></button></code></pre>
<p>Por predefinição, o Milvus utiliza o algoritmo de pesquisa configurado para o índice.</p>
<p>Para saber mais sobre os parâmetros de pesquisa disponíveis para o índice « <code translate="no">SPARSE_INVERTED_INDEX</code> », consulte <a href="/docs/pt/sparse-inverted-index.md#Index-specific-search-params">«Parâmetros de pesquisa específicos do índice</a>».</p>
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados no <code translate="no">params</code> ao <a href="/docs/pt/sparse-inverted-index.md#Build-index">criar um índice</a>.</p>
<table>
   <tr>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_algo</code></p></td>
     <td><p>O algoritmo utilizado para criar e consultar o índice. Determina a forma como o índice processa as consultas.</p></td>
     <td><p><code translate="no">"DAAT_MAXSCORE"</code>, <code translate="no">"DAAT_WAND"</code>, <code translate="no">"TAAT_NAIVE"</code>, <code translate="no">"BLOCK_MAX_MAXSCORE"</code>, <code translate="no">"BLOCK_MAX_WAND"</code>, <code translate="no">"SINDI"</code></p><p>Valor predefinido: <code translate="no">"DAAT_MAXSCORE"</code> para <code translate="no">BM25</code>; <code translate="no">"SINDI"</code> para <code translate="no">IP</code>.</p></td>
     <td><p>Utilize <code translate="no">"DAAT_MAXSCORE"</code> para cargas de trabalho de pesquisa de texto completo do BM25 com valores k elevados ou consultas com muitos termos.</p><p>Utilize <code translate="no">"DAAT_WAND"</code> para cargas de trabalho BM25 com valores k pequenos ou consultas curtas.</p><p>Utilize <code translate="no">"TAAT_NAIVE"</code> como referência ou quando precisar que a pontuação se adapte dinamicamente às estatísticas globais da coleção, tais como o comprimento médio dos documentos.</p><p>Utilize <code translate="no">"BLOCK_MAX_MAXSCORE"</code> ou <code translate="no">"BLOCK_MAX_WAND"</code> para utilizar metadados de pontuação máxima ao nível do bloco para a poda de consultas.</p><p>Utilize <code translate="no">"SINDI"</code> para a pesquisa de incorporação esparsa com <code translate="no">IP</code>.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">quant_type</code></p></td>
     <td><p>Controla a precisão de armazenamento dos valores da lista de postagem no índice. Tipos de menor precisão reduzem o consumo de memória e aceleram a pesquisa, possivelmente à custa da recuperação. O tipo escolhido é guardado no índice e restaurado automaticamente no carregamento.</p></td>
     <td><p>Para ` <code translate="no">IP</code>`: ` <code translate="no">fp16</code> ` (predefinição), ` <code translate="no">fp32</code>`, <code translate="no">e5m7</code></p><p>Para ` <code translate="no">BM25</code>`: ` <code translate="no">u16</code> ` (padrão), ` <code translate="no">u8</code>`, ` <code translate="no">u32</code>`, ` <code translate="no">u4_lut</code>`, ` <code translate="no">u4_lut_u12</code>`, ` <code translate="no">u4_lut_u16</code>`, <code translate="no">auto</code></p><p><code translate="no">u4_lut</code> é um alias de <code translate="no">u4_lut_u12</code>. Para mais detalhes, consulte as [notas sobre quantização](#Quantization-quant_type).</p></td>
     <td><p>Utilize os valores predefinidos, a menos que seja necessário ajustar o equilíbrio entre memória e precisão.</p><p>Para <code translate="no">IP</code>, utilize <code translate="no">fp32</code> para restaurar a pontuação com precisão total, ou <code translate="no">e5m7</code> para o menor consumo de recursos (requer SINDI com <code translate="no">sindi_window_size</code> 4096, motor de indexação versão 11 ou posterior e sem codec de blocos).</p><p>Para <code translate="no">BM25</code>, <code translate="no">u8</code> requer um índice SINDI selado (motor de indexação versão 11 ou posterior); <code translate="no">auto</code> seleciona <code translate="no">u8</code> ou <code translate="no">u16</code> para índices SINDI selados com base em <code translate="no">bm25_u8_max_overflow_ratio</code>, e <code translate="no">u16</code> para outros índices.</p><p>Os tipos de LUT U4 requerem um índice SINDI BM25 selado, construído sem refinamento e sem um codec de blocos (<code translate="no">u4_lut_u12</code> limita <code translate="no">sindi_window_size</code> a 4096; <code translate="no">u4_lut_u16</code> permite até 65535).</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">inverted_index_codec</code></p></td>
     <td><p>O codec utilizado para comprimir listas de publicação para algoritmos que não sejam SINDI. Os índices SINDI utilizam, em vez disso, a sua própria codificação baseada em janelas, e os valores <code translate="no">quant_type</code> <code translate="no">e5m7</code> e U4 LUT exigem explicitamente que este parâmetro seja deixado por definir.</p></td>
     <td><p><code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code>, <code translate="no">block_adaptive</code></p><p>Valor predefinido: « <code translate="no">block_adaptive</code> » no motor de indexação versão 11 ou posterior; « <code translate="no">block_streamvbyte</code> » em motores mais antigos.</p></td>
     <td><p>Deixe por definir, a menos que necessite de um codec específico. O <code translate="no">block_adaptive</code> oferece geralmente o melhor equilíbrio entre compressão e velocidade.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">block_max_block_size</code></p></td>
     <td><p>Tamanho dos blocos utilizados pelos algoritmos `block-max`: ` <code translate="no">BLOCK_MAX_MAXSCORE</code> ` e ` <code translate="no">BLOCK_MAX_WAND</code>`. Aplica-se apenas quando ` <code translate="no">inverted_index_algo</code> ` for um destes dois valores.</p></td>
     <td><p>Intervalo: [1, 2147483647]</p><p>Valor predefinido: 128</p></td>
     <td><p>Blocos mais pequenos permitem uma poda de consultas mais refinada, à custa de um índice maior. Mantenha o valor predefinido, a menos que os testes de desempenho na sua carga de trabalho sugiram o contrário.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_window_size</code></p></td>
     <td><p>Tamanho das janelas de ID de documento utilizadas pelo algoritmo SINDI. Aplica-se apenas quando <code translate="no">inverted_index_algo</code> é <code translate="no">SINDI</code>.</p></td>
     <td><p>Intervalo: [1024, 65535]</p><p>Valor predefinido: 4096</p></td>
     <td><p>Janelas mais pequenas melhoram a granularidade da poda e a velocidade de pesquisa, mas aumentam o tamanho do índice; janelas maiores têm o efeito oposto. Mantenha o valor predefinido, a menos que os testes de desempenho sugiram o contrário. A opção « <code translate="no">e5m7</code> » requer que este valor seja 4096.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine</code></p></td>
     <td><p>Cria um índice IP SINDI com suporte completo ao refinamento de consultas, o que permite uma reclassificação precisa de candidatos aproximados no momento da pesquisa através de <code translate="no">refine_k</code> e <code translate="no">refine_query_mass_percentage</code>. Aplica-se apenas a índices SINDI em campos <code translate="no">IP</code> com quantização <code translate="no">fp16</code> ou <code translate="no">e5m7</code>. Requer a versão 11 ou posterior do motor de indexação. Disponível a partir do Milvus 3.0.5.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valor predefinido: <code translate="no">false</code></p></td>
     <td><p>Defina como « <code translate="no">true</code> » quando a pesquisa IP sparse necessitar de maior recall e houver disponibilidade para tempo de construção e memória adicionais. As pesquisas em índices refinados não podem definir « <code translate="no">drop_ratio_search</code> »; ajuste « <code translate="no">refine_k</code> » e « <code translate="no">refine_query_mass_percentage</code> » para controlar o refinamento.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_doc_reorder</code></p></td>
     <td><p>Reordena os documentos dentro de um índice SINDI selado para melhorar a localidade dos dados e a poda de consultas. Os resultados da pesquisa mantêm os IDs de linha originais. Aplica-se apenas a índices SINDI selados (ignorado enquanto os dados ainda estiverem a crescer). Requer a versão 11 ou posterior do motor de indexação. Disponível a partir do Milvus 3.0.7.</p></td>
     <td><p><code translate="no">none</code> (padrão), <code translate="no">bp_kmeans</code> (bisecção recursiva com ganhos de BP e k-means)</p></td>
     <td><p>Utilize « <code translate="no">bp_kmeans</code> » para coleções grandes e predominantemente estáticas, nas quais a velocidade de pesquisa do SINDI é importante. Aumenta o tempo de compilação.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_h2</code></p></td>
     <td><p><b>Experimental.</b> Ativa limites de pontuação locais por janela para índices SINDI selados; os limites são recalculados no momento do carregamento utilizando o sistema de pontuação em uso. Aplica-se a índices SINDI selados com quantização <code translate="no">IP</code> (<code translate="no">fp16</code>) ou <code translate="no">BM25</code> (<code translate="no">u8</code>, <code translate="no">u16</code>, <code translate="no">auto</code>). Requer a versão 10 ou posterior do motor de indexação. Disponível a partir do Milvus 3.0.8.</p></td>
     <td><p><code translate="no">true</code>, <code translate="no">false</code></p><p>Valor predefinido: <code translate="no">false</code></p></td>
     <td><p>Deixe « <code translate="no">false</code> ». Esta opção é experimental: ative-a apenas quando os testes de desempenho ou as orientações de suporte indicarem um benefício para a sua carga de trabalho.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_u8_max_overflow_ratio</code></p></td>
     <td><p>Quando BM25 <code translate="no">quant_type</code> é <code translate="no">auto</code>, a proporção máxima de registos de overflow acima da qual o índice seleciona <code translate="no">u16</code> em vez de <code translate="no">u8</code>. Aplica-se apenas a índices BM25 com <code translate="no">quant_type</code> definido como <code translate="no">auto</code>. Disponível a partir do Milvus 3.0.3.</p></td>
     <td><p>Intervalo: [0, 1]</p><p>Valor predefinido: 0,0001 (0,01%)</p></td>
     <td><p>Aumente este valor para dar preferência a « <code translate="no">u16</code> » com maior frequência (pontuação mais segura, mais memória); diminua-o para dar preferência a « <code translate="no">u8</code> ».</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_k1</code></p></td>
     <td><p>Controla a saturação da frequência dos termos na pontuação BM25. Este parâmetro aplica-se apenas quando <code translate="no">metric_type</code> é <code translate="no">BM25</code>.</p></td>
     <td><p>Intervalo recomendado: [1,2; 2,0]</p><p>Valor predefinido: 1,2</p></td>
     <td><p>Aumente este valor para atribuir maior peso à frequência dos termos na classificação dos documentos.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bm25_b</code></p></td>
     <td><p>Controla a intensidade da normalização do comprimento do documento para a pontuação BM25. Este parâmetro aplica-se apenas quando <code translate="no">metric_type</code> é <code translate="no">BM25</code>.</p></td>
     <td><p>Intervalo: [0, 1]</p><p>Valor predefinido: 0,75</p></td>
     <td><p>Utilize um valor mais elevado para aplicar uma normalização do comprimento mais forte. Utilize um valor mais baixo para reduzir o efeito do comprimento do documento na classificação.</p></td>
   </tr>
</table>
<p><strong>Parâmetros obsoletos</strong></p>
<ul>
<li><p><code translate="no">drop_ratio_build</code>: Obsoleto. O Milvus aceita este parâmetro por motivos de compatibilidade com versões anteriores, mas este já não tem qualquer efeito na forma como o índice esparso é construído. Utilize <code translate="no">drop_ratio_search</code> para reduzir o ruído no momento da consulta.</p></li>
<li><p><code translate="no">refine_factor</code>: Multiplicador inteiro legado mantido por motivos de compatibilidade. A pesquisa esparsa atual não utiliza este parâmetro; o refinamento SINDI é controlado por <code translate="no">refine_k</code>.</p></li>
</ul>
<h3 id="Quantization-quanttype" class="common-anchor-header">Quantização (<code translate="no">quant_type</code>)<button data-href="#Quantization-quanttype" class="anchor-icon" translate="no">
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
    </button></h3><p>O Milvus armazena os valores da lista de postagem de um índice esparso com uma precisão configurável. Um tipo de menor precisão reduz o consumo de memória e melhora a velocidade de pesquisa, possivelmente à custa da recuperação:</p>
<ul>
<li><p><strong>Campos IP</strong>: <code translate="no">fp16</code> (predefinição), <code translate="no">fp32</code> e <code translate="no">e5m7</code>. Utilize <code translate="no">fp32</code> quando necessitar de pontuação de produto interno com precisão total, ou <code translate="no">e5m7</code> quando a memória for a principal preocupação. <code translate="no">e5m7</code> requer o algoritmo SINDI com <code translate="no">sindi_window_size</code> 4096, o motor de índice versão 11 ou posterior e a ausência de codec de bloco.</p></li>
<li><p><strong>Campos BM25</strong>: <code translate="no">u16</code> (padrão), <code translate="no">u8</code>, <code translate="no">u32</code>, <code translate="no">u4_lut</code>/<code translate="no">u4_lut_u12</code>, <code translate="no">u4_lut_u16</code> e <code translate="no">auto</code>. <code translate="no">u8</code> e os tipos de LUT U4 requerem um índice SINDI selado na versão 11 ou posterior do motor de indexação; <code translate="no">auto</code> resolve para <code translate="no">u8</code> ou <code translate="no">u16</code> para índices SINDI selados (com base em <code translate="no">bm25_u8_max_overflow_ratio</code>) e para <code translate="no">u16</code> para outros índices.</p></li>
</ul>
<p>O tipo de quantização concreto é guardado no índice e restaurado automaticamente quando o índice é carregado, pelo que não é necessário repeti-lo no momento do carregamento.</p>
<h3 id="Posting-list-compression-invertedindexcodec" class="common-anchor-header">Compressão da lista de postagem (<code translate="no">inverted_index_codec</code>)<button data-href="#Posting-list-compression-invertedindexcodec" class="anchor-icon" translate="no">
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
    </button></h3><p>Para algoritmos que não sejam SINDI, as listas de postagem são comprimidas com um codec de blocos: <code translate="no">block_streamvbyte</code>, <code translate="no">block_maskedvbyte</code> ou <code translate="no">block_adaptive</code>. Na versão 11 ou posterior do motor de índices, o valor predefinido é <code translate="no">block_adaptive</code>; os motores mais antigos utilizam por predefinição <code translate="no">block_streamvbyte</code>. Os índices SINDI utilizam a sua própria codificação baseada em janelas, e os tipos de quantização <code translate="no">e5m7</code> e U4 LUT exigem explicitamente que este parâmetro seja deixado sem definição. Na maioria dos casos, não é necessário definir este parâmetro.</p>
<h3 id="SINDI-tuning" class="common-anchor-header">Ajuste do SINDI<button data-href="#SINDI-tuning" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">SINDI</code> (o algoritmo predefinido para <code translate="no">IP</code>) agrupa os IDs dos documentos em janelas de tamanho fixo, o que permite a pontuação acelerada por SIMD e a poda ao nível da janela. Os parâmetros que provavelmente terá de ajustar são:</p>
<ul>
<li><p><code translate="no">sindi_window_size</code>: controla o equilíbrio entre a granularidade da poda (janelas mais pequenas) e o tamanho do índice (janelas maiores). O valor predefinido de 4096 é adequado para a maioria das cargas de trabalho.</p></li>
<li><p><code translate="no">sindi_doc_reorder</code>: reordena os documentos dentro de um índice SINDI selado para melhorar a localidade e a poda. Utilize <code translate="no">bp_kmeans</code> em coleções grandes e predominantemente estáticas.</p></li>
<li><p><code translate="no">refine</code>: ativa o refinamento de consultas completas para índices SINDI IP. Compile com « <code translate="no">refine</code> » definido como « <code translate="no">true</code> » e ajuste « <code translate="no">refine_k</code> » e « <code translate="no">refine_query_mass_percentage</code> » no momento da pesquisa para melhorar a recuperação.</p></li>
<li><p><code translate="no">sindi_ip_filter_threshold</code> e <code translate="no">sindi_bm25_filter_threshold</code>: limites no momento da pesquisa para a fração de passagens locais da janela na pré-filtragem de postagem do SINDI. Mantenha os valores predefinidos, a menos que os testes de desempenho sugiram o contrário.</p></li>
</ul>
<p><code translate="no">sindi_h2</code> é uma opção experimental de compilação para índices SINDI selados e está desativada por predefinição.</p>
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
    </button></h3><p>A tabela seguinte lista os parâmetros que podem ser configurados em <code translate="no">search_params.params</code> durante <a href="/docs/pt/sparse-inverted-index.md#Search-on-index">a pesquisa no índice</a>.</p>
<table>
   <tr>
     <th><p>Parâmetro</p></th>
     <th><p>Descrição</p></th>
     <th><p>Intervalo de valores</p></th>
     <th><p>Sugestão de ajuste</p></th>
   </tr>
   <tr>
     <td><p><code translate="no">drop_ratio_search</code></p></td>
     <td><p>A proporção dos valores mais pequenos a ignorar durante a pesquisa, o que ajuda a reduzir o ruído.</p></td>
     <td><p>Intervalo: [0,0; 1,0) (por exemplo, 0,2 ignora os 20% dos valores mais pequenos)</p></td>
     <td><p>Ajuste este parâmetro com base na dispersão e no nível de ruído dos seus vetores de consulta.</p><p>Este parâmetro controla a proporção de valores de baixa magnitude que são descartados durante a pesquisa. Aumentar este valor (por exemplo, para <code translate="no">0.2</code>) pode reduzir o ruído e concentrar a pesquisa em componentes mais significativos, o que pode melhorar a precisão e a eficiência. No entanto, descartar mais valores também pode reduzir a recuperação, ao excluir sinais potencialmente relevantes. Escolha um valor que equilibre a recuperação e a precisão para a sua carga de trabalho.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">search_algo</code></p></td>
     <td><p>Substitui o algoritmo de processamento de consultas utilizado no momento da pesquisa. Por predefinição, a pesquisa herda o algoritmo com o qual o índice foi construído.</p></td>
     <td><p><code translate="no">INHERIT</code> (padrão), <code translate="no">DAAT_MAXSCORE</code>, <code translate="no">DAAT_WAND</code>, <code translate="no">TAAT_NAIVE</code>, <code translate="no">BLOCK_MAX_MAXSCORE</code>, <code translate="no">BLOCK_MAX_WAND</code>, <code translate="no">SINDI</code></p></td>
     <td><p>Deixe por definir na maioria dos casos. Um índice SINDI suporta apenas <code translate="no">SINDI</code> ou <code translate="no">INHERIT</code>; outros índices não podem utilizar <code translate="no">SINDI</code> no momento da pesquisa.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">dim_max_score_ratio</code></p></td>
     <td><p>Ajusta as pontuações máximas por dimensão armazenadas em cache no índice, controlando a intensidade com que os algoritmos de processamento de consultas eliminam candidatos.</p></td>
     <td><p>Intervalo: [0,5; 1,3]</p><p>Valor predefinido: 1,05</p></td>
     <td><p>Valores superiores a 1,0 reduzem a lista de candidatos de forma menos agressiva (recall mais seguro, velocidade mais baixa); valores inferiores a 1,0 reduzem a lista de candidatos de forma mais agressiva. Mantenha o valor predefinido, a menos que os testes de desempenho sugiram o contrário.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">bulk_query_nnz_threshold</code></p></td>
     <td><p>Número mínimo efetivo de entradas de consulta diferentes de zero (NNZ) a partir do qual é utilizado o percurso de pontuação MaxScore da janela em massa. Disponível a partir do Milvus 3.0.3.</p></td>
     <td><p>Intervalo: [0, 2147483647]</p><p>Valor predefinido: 20</p></td>
     <td><p>Mantenha o valor predefinido.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_ip_filter_threshold</code></p></td>
     <td><p>Fração máxima de passagem local da janela para a pré-filtragem de publicação de IP do SINDI. Definir este valor como « <code translate="no">0</code> » desativa o pré-filtro. Aplica-se apenas quando o índice utiliza o SINDI com « <code translate="no">IP</code> ». Disponível a partir do Milvus 3.0.5.</p></td>
     <td><p>Intervalo: [0, 1]</p><p>Valor predefinido: 1/512 (≈ 0,002)</p></td>
     <td><p>Mantenha o valor por predefinição. Valores mais baixos tornam o pré-filtro mais agressivo, sacrificando a recuperação em prol da velocidade.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">sindi_bm25_filter_threshold</code></p></td>
     <td><p>Fração máxima de passagens locais na janela para a pré-filtragem de publicação do SINDI BM25. Definir este valor como « <code translate="no">0</code> » desativa o pré-filtro. Aplica-se apenas quando o índice utiliza o SINDI com « <code translate="no">BM25</code> ». Disponível a partir do Milvus 3.0.5.</p></td>
     <td><p>Intervalo: [0, 1]</p><p>Valor predefinido: 1/64 (≈ 0,0156)</p></td>
     <td><p>Mantenha o valor por predefinição. Valores mais baixos tornam o pré-filtro mais agressivo, sacrificando a recuperação em prol da velocidade.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_k</code></p></td>
     <td><p>Multiplicador para o conjunto de candidatos preliminares utilizado pelo refinamento do SINDI: o tamanho do conjunto é <code translate="no">ceil(k × refine_k)</code>. Apenas tem efeito em índices criados com <code translate="no">refine</code> definido como <code translate="no">true</code>; as pesquisas nesses índices não podem definir <code translate="no">drop_ratio_search</code>. Suporta apenas a pesquisa top-k (a pesquisa por intervalo e os iteradores requerem o valor predefinido). Disponível a partir do Milvus 3.0.5.</p></td>
     <td><p>Intervalo: [1,0, +∞)</p><p>Valor predefinido: 1,0</p></td>
     <td><p>Aumente este valor (por exemplo, de 2,0 para 5,0) para melhorar a recuperação em índices refinados, em detrimento da latência da pesquisa.</p></td>
   </tr>
   <tr>
     <td><p><code translate="no">refine_query_mass_percentage</code></p></td>
     <td><p>Fração da massa de peso da consulta retida na fase grosseira do refinamento SINDI, aplicada às dimensões indexadas. Efetivo apenas em índices criados com ` <code translate="no">refine</code> ` definido como ` <code translate="no">true</code>`. Suporta apenas a pesquisa top-k (a pesquisa por intervalo e os iteradores requerem o valor predefinido). Disponível a partir do Milvus 3.0.5.</p></td>
     <td><p>Intervalo: (0, 1]</p><p>Valor predefinido: 1,0</p></td>
     <td><p>Reduza este valor para menos de 1,0 para tornar a fase grosseira mais eficiente em consultas muito longas; mantenha 1,0, a menos que a perda de recuperação seja aceitável.</p></td>
   </tr>
</table>
