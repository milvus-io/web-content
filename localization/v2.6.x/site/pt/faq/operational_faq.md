---
id: operational_faq.md
summary: Encontre respostas às perguntas mais frequentes sobre as operações no Milvus.
title: Perguntas frequentes sobre o funcionamento
---
<h1 id="Operational-FAQ" class="common-anchor-header">Perguntas frequentes sobre o funcionamento<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">O que é um delegador do QueryNode e quais são as suas responsabilidades?</h4><p>Quando uma coleção é carregada, um QueryNode subscreve canais DML para receber mensagens de inserção e eliminação provenientes da fila de mensagens. O QueryNode que subscreve estes canais, conhecido como delegador, é responsável por:</p>
<ul>
<li>Gerir segmentos crescentes que requerem memória adicional devido a inserções contínuas.</li>
<li>Receber mensagens de eliminação e encaminhá-las para outros QueryNodes que contenham os segmentos relevantes.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Como identificar os nós delegadores de uma coleção?</h4><p>Utilize o Birdwatcher.</p>
<p>Instale o Birdwatcher seguindo <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">estas instruções</a> e, em seguida, execute o seguinte comando:</p>
<pre><code translate="no" class="language-shell">./birdwatcher
<span class="hljs-meta prompt_"># </span><span class="language-bash">Find delegator nodes <span class="hljs-keyword">for</span> your collection</span>
Milvus(my-release) &gt; show segment-loaded-grpc --collection &lt;your-collectionID&gt;

ServerID 2
Channel by-dev-rootcoord-dml_2, collection: 430123456789, version 1
Leader view for channel: by-dev-rootcoord-dml_2
Growing segments count: 1, ids: [430123456789_4]
<span class="hljs-meta prompt_">
# </span><span class="language-bash">Map server ID to pod IP</span>
Milvus(my-release) &gt; show session

Node(s) querynode
        ID: 1        Version: 2.4.0        Address: 10.0.0.4:19530
        ID: 2        Version: 2.4.0        Address: 10.0.0.5:19530
        ID: 3        Version: 2.4.0        Address: 10.0.0.6:19530
<button class="copy-code-btn"></button></code></pre>
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Que parâmetros podem ser ajustados se a utilização de memória dos nós de consulta estiver desequilibrada?</h4><p>Por vezes, a memória dos nós de consulta varia porque alguns atuam como delegadores, utilizando mais RAM. Se a memória de um delegador estiver elevada, ajuste o parâmetro `queryCoord.delegatorMemoryOverloadFactor` para transferir segmentos selados para outros nós e reduzir a utilização de RAM.</p>
<ul>
<li>O valor predefinido é 0,1.</li>
<li>Aumentar este valor (por exemplo, para 0,3 ou superior) fará com que o sistema transfira mais segmentos selados do delegador sobrecarregado para outros QueryNodes, ajudando a equilibrar a utilização da memória. Também pode tentar aumentar o valor até 1, o que significa que nenhum segmento selado será carregado nos nós delegadores.</li>
</ul>
<p>Se não quiser reiniciar o cluster, pode modificar a configuração do Milvus com o birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Como definir o `shard_num` para uma coleção?</h4><p>Como prática recomendada, para uma coleção com vetores de dimensão 768, recomenda-se utilizar pelo menos 1 shard por cada ~100 milhões de vetores. Para casos de utilização com grande volume de gravações, utilize 4 shards por cada ~100 milhões de vetores.</p>
<p>Por exemplo, se tiver 100 milhões de vetores, utilize 1 a 4 shards. Se tiver 500 milhões de vetores, utilize 5 a 10 shards.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">E se não conseguir descarregar a imagem do Milvus no Docker Hub?</h4><p>Se não conseguir descarregar a imagem Docker do Milvus a partir do Docker Hub, tente adicionar outros espelhos do registo.</p>
<p>Os utilizadores da China continental podem adicionar o URL «https://registry.docker-cn.com» à matriz registry-mirrors no ficheiro <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">O Docker é a única forma de instalar e executar o Milvus?</h4><p>O Docker é uma forma eficiente de implementar o Milvus, mas não é a única. Também pode implementar o Milvus a partir do código-fonte. Para tal, é necessário o Ubuntu (18.04 ou superior) ou o CentOS (7 ou superior). Consulte <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">«Compilar o Milvus a partir do código-fonte»</a> para obter mais informações.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Quais são os principais fatores que afetam a taxa de recuperação?</h4><p>A taxa de recuperação é afetada principalmente pelo tipo de índice e pelos parâmetros de pesquisa.</p>
<p>No caso do índice FLAT, o Milvus realiza uma varredura exaustiva dentro de uma coleção, com um retorno de 100%.</p>
<p>Para índices IVF, o parâmetro nprobe determina o âmbito de uma pesquisa dentro da coleção. Aumentar o valor de nprobe aumenta a proporção de vetores pesquisados e a taxa de recuperação, mas diminui o desempenho da consulta.</p>
<p>Para o índice HNSW, o parâmetro ef determina a amplitude da pesquisa no grafo. Aumentar o valor de ef aumenta o número de pontos pesquisados no grafo e a taxa de recuperação, mas diminui o desempenho da consulta.</p>
<p>Para mais informações, consulte <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">«Indexação de vetores</a>».</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Porque é que as minhas alterações aos ficheiros de configuração não entraram em vigor?</h4><p>O Milvus não suporta a modificação de ficheiros de configuração durante a execução. É necessário reiniciar o Milvus Docker para que as alterações nos ficheiros de configuração tenham efeito.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Como posso saber se o Milvus foi iniciado com sucesso?</h4><p>Se o Milvus for iniciado utilizando o Docker Compose, execute o comando « <code translate="no">docker ps</code> » para verificar quantos contentores Docker estão em execução e se os serviços do Milvus foram iniciados corretamente.</p>
<p>No caso do Milvus autónomo, deverá conseguir observar pelo menos três contentores Docker em execução, sendo um o serviço Milvus e os outros dois os serviços de gestão e armazenamento etcd. Para mais informações, consulte <a href="/docs/pt/v2.6.x/install_standalone-docker.md">Instalação do Milvus autónomo</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Por que razão a hora nos ficheiros de registo é diferente da hora do sistema?</h4><p>A diferença de hora deve-se normalmente ao facto de a máquina anfitriã não utilizar o Tempo Universal Coordenado (UTC).</p>
<p>Os ficheiros de registo dentro da imagem do Docker utilizam o UTC por predefinição. Se a sua máquina anfitriã não utilizar o UTC, este problema poderá ocorrer.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Como posso saber se a minha CPU suporta o Milvus?</h4><p>As operações de computação do Milvus dependem do suporte da CPU ao conjunto de instruções de extensão SIMD (Single Instruction, Multiple Data). O facto de a sua CPU suportar ou não o conjunto de instruções de extensão SIMD é crucial para a construção de índices e a pesquisa de similaridade vetorial no Milvus. Certifique-se de que a sua CPU suporta, pelo menos, um dos seguintes conjuntos de instruções SIMD:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Execute o comando lscpu para verificar se a sua CPU suporta os conjuntos de instruções SIMD acima mencionados:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Por que razão o Milvus apresenta a mensagem « <code translate="no">illegal instruction</code> » durante o arranque?</h4><p>O Milvus requer que a sua CPU suporte um conjunto de instruções SIMD: SSE4.2, AVX, AVX2 ou AVX512. A CPU deve suportar pelo menos um destes conjuntos para garantir que o Milvus funcione normalmente. Um erro « <code translate="no">illegal instruction</code> » devolvido durante o arranque sugere que a sua CPU não suporta nenhum dos quatro conjuntos de instruções acima referidos.</p>
<p>Consulte <a href="/docs/pt/v2.6.x/prerequisite-docker.md">o suporte da CPU ao conjunto de instruções SIMD</a>.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Posso instalar o Milvus no Windows?</h4><p>Sim. Pode instalar o Milvus no Windows, quer compilando a partir do código-fonte, quer a partir de um pacote binário.</p>
<p>Consulte <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">«Executar o Milvus no Windows»</a> para saber como instalar o Milvus no Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Recebi um erro ao instalar o pymilvus no Windows. O que devo fazer?</h4><p>Tente utilizar o seguinte comando para atualizar o pymilvus para a versão mais recente.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Posso implementar o Milvus sem ligação à Internet?</h4><p>Sim. Pode instalar o Milvus num ambiente offline. Consulte <a href="/docs/pt/v2.6.x/install_offline-helm.md">«Instalar o Milvus offline»</a> para obter mais informações.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Onde posso encontrar os registos gerados pelo Milvus?</h4><p>Por predefinição, o registo do Milvus é enviado para o `stout` (saída padrão) e para o `stderr` (erro padrão); no entanto, recomendamos vivamente que redirecione o seu registo para um volume persistente em produção. Para tal, atualize ` <code translate="no">log.file.rootPath</code> ` no ficheiro <strong>`milvus.yaml`</strong>. E se implementar o Milvus com um gráfico do ` <code translate="no">milvus-helm</code> `, também terá de ativar primeiro a persistência do registo através de ` <code translate="no">--set log.persistence.enabled=true</code>`.</p>
<p>Se não alterou a configuração, utilizar o comando `kubectl logs <pod-name> ` ou `docker logs CONTAINER` também pode ajudá-lo a encontrar o registo.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">Posso criar um índice para um segmento antes de inserir dados nele?</h4><p>Sim, pode. No entanto, recomendamos a inserção de dados em lotes, cada um dos quais não deve exceder 256 MB, antes de indexar cada segmento.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Posso partilhar uma instância do etcd entre várias instâncias do Milvus?</h4><p>Sim, pode partilhar uma instância do etcd entre várias instâncias do Milvus. Para tal, tem de alterar <code translate="no">etcd.rootPath</code> para um valor distinto para cada instância do Milvus nos ficheiros de configuração de cada uma, antes de as iniciar.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">Posso partilhar uma instância do Pulsar entre várias instâncias do Milvus?</h4><p>Sim, é possível partilhar uma instância do Pulsar entre várias instâncias do Milvus. Para tal, pode</p>
<ul>
<li>Se a multilocação estiver ativada na sua instância do Pulsar, considere atribuir um locatário ou espaço de nomes distinto para cada instância do Milvus. Para tal, é necessário alterar <code translate="no">pulsar.tenant</code> ou <code translate="no">pulsar.namespace</code> nos ficheiros de configuração das suas instâncias do Milvus para um valor único em cada uma delas antes de as iniciar.</li>
<li>Se não pretender ativar a multilocação na sua instância do Pulsar, considere alterar <code translate="no">msgChannel.chanNamePrefix.cluster</code> nos ficheiros de configuração das suas instâncias do Milvus para um valor único para cada uma antes de as iniciar.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">Posso partilhar uma instância do MinIO entre várias instâncias do Milvus?</h4><p>Sim, pode partilhar uma instância do MinIO entre várias instâncias do Milvus. Para tal, tem de alterar <code translate="no">minio.rootPath</code> para um valor único para cada instância do Milvus nos ficheiros de configuração de cada uma antes de as iniciar.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Como devo lidar com a mensagem de erro « <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> »?</h4><p>A mensagem de erro « <code translate="no">Illegal uri [example.db]</code> » indica que está a tentar ligar-se ao Milvus Lite utilizando uma versão anterior do PyMilvus que não suporta este tipo de ligação. Para resolver este problema, atualize a sua instalação do PyMilvus para, pelo menos, a versão 2.4.2, que inclui suporte para a ligação ao Milvus Lite.</p>
<p>Pode atualizar o PyMilvus utilizando o seguinte comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Porque é que estou a obter menos resultados do que o « <code translate="no">limit</code> » que defini na minha pesquisa/consulta?</h4><p>Existem várias razões pelas quais pode receber menos resultados do que o número de resultados ( <code translate="no">limit</code> ) que especificou:</p>
<ul>
<li><p><strong>Dados limitados</strong>: A coleção pode não ter entidades suficientes para cumprir o limite que solicitou. Se o número total de entidades na coleção for inferior ao limite, receberá naturalmente menos resultados.</p></li>
<li><p><strong>Chaves primárias duplicadas</strong>: Os resultados da pesquisa ou consulta podem conter menos chaves primárias distintas do que o solicitado quando várias entidades partilham uma chave. Consulte <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">«Como identificar entidades com chaves primárias duplicadas?</a>».</p></li>
<li><p><strong>Correspondências insuficientes</strong>: As suas expressões de filtragem de pesquisa podem ser demasiado rigorosas, resultando em menos entidades que cumpram o limiar de semelhança. Se as condições definidas para a pesquisa forem demasiado restritivas, não haverá entidades suficientes que correspondam, o que levará a menos resultados do que o esperado.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Como identificar entidades com chaves primárias duplicadas?</h4><p>Os resultados de consultas e de pesquisas vetoriais podem omitir entidades que partilham uma chave primária. Aumentar o limite de pesquisa ou percorrer os resultados da consulta com um iterador de consultas pode ainda assim não detetar registos duplicados.</p>
<p>Para uma auditoria a nível de coleção, utilize um <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">conector Milvus Spark</a> compatível. Primeiro, teste a varredura com a mesma versão do Milvus, versão do conector e configuração de armazenamento. Insira duas linhas que partilhem uma chave primária e difiram noutro campo e verifique se a varredura devolve ambas as linhas.</p>
<p>Faça a varredura da coleção de destino num DataFrame do Spark. Agrupe as linhas por chave primária, mantenha as chaves com uma contagem superior a um e junte essas chaves novamente ao mesmo DataFrame para recuperar as linhas correspondentes. Se não for possível verificar se a varredura abrange os registos que pretende auditar, considere os resultados como um inventário parcial.</p>
<p>Para exemplos de integração, consulte <a href="/docs/pt/v2.6.x/integrate_with_spark.md">«Utilizar o Apache Spark com o Milvus</a>».</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. O que causa isto e como pode ser resolvido?</h4><p>Este erro ocorre quando tenta utilizar o Milvus Lite numa plataforma Windows. O Milvus Lite foi concebido principalmente para ambientes Linux e pode não ter suporte nativo para o Windows.</p>
<p>A solução consiste em utilizar um ambiente Linux:</p>
<ul>
<li>Utilize um sistema operativo baseado em Linux ou uma máquina virtual para executar o Milvus Lite.</li>
<li>Esta abordagem garantirá a compatibilidade com as dependências e funcionalidades da biblioteca.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">O que são os erros «length exceeds max length» no Milvus e como podem ser compreendidos e resolvidos?</h4><p>Os erros «O comprimento excede o comprimento máximo» no Milvus ocorrem quando o tamanho de um elemento de dados ultrapassa o tamanho máximo permitido para uma coleção ou campo. Aqui estão alguns exemplos e explicações:</p>
<ul>
<li><p>Erro no campo JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Erro de comprimento de cadeia de caracteres: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Erro no campo VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Para compreender e resolver estes erros:</p>
<ul>
<li>É importante compreender que « <code translate="no">len(str)</code> » em Python representa o número de caracteres, e não o tamanho em bytes.</li>
<li>Para tipos de dados baseados em cadeias de caracteres, como VARCHAR e JSON, utilize ` <code translate="no">len(bytes(str, encoding='utf-8'))</code> ` para determinar o tamanho real em bytes, que é o que o Milvus utiliza para «max-length».</li>
</ul>
<p>Exemplo em Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. O que causa isto e como pode ser resolvido?</h4><p>Este erro indica que está a tentar ligar-se ao Milvus Lite utilizando uma versão anterior do pymilvus que não o suporta. Para resolver o problema, atualize a sua instalação do pymilvus para, pelo menos, a versão 2.4.2. Esta versão suporta a ligação ao Milvus Lite. Para atualizar, utilize o seguinte comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Ainda tem dúvidas?</h4><p>Pode:</p>
<ul>
<li>Consultar o <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> no GitHub. Não hesite em fazer perguntas, partilhar ideias e ajudar os outros.</li>
<li>Junte-se <a href="https://discuss.milvus.io/">ao</a> nosso <a href="https://discuss.milvus.io/">Fórum do Milvus</a> ou <a href="https://discord.com/invite/8uyFbECzPX">ao canal do Discord</a> para obter apoio e interagir com a nossa comunidade de código aberto.</li>
</ul>
