---
id: manage-file-resources.md
title: Gerir recursos de ficheiros
summary: >-
  Registar e gerir ficheiros de dicionário externos que os analisadores de texto
  do Milvus podem carregar em tempo de execução.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Gerir recursos de ficheiros<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p>Um <strong>recurso de ficheiro</strong> é uma referência registada no servidor a um ficheiro de dicionário externo que os analisadores de texto utilizam em tempo de execução. No Milvus 3.0, quatro componentes de análise podem carregar os seus dicionários a partir de um recurso de ficheiro, em vez de a partir de uma matriz embutida:</p>
<table>
   <tr>
     <th><p><strong>Componente de análise</strong></p></th>
     <th><p><strong>Parâmetro que aceita um recurso de ficheiro</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/pt/jieba-tokenizer.md">Tokenizador Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/pt/stop-filter.md">Filtro de paragem</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/pt/decompounder-filter.md">Filtro de decomposição</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/pt/synonym-filter.md">Filtro de sinónimos</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Os recursos de ficheiro resolvem dois problemas práticos relacionados com as matrizes de dicionários incorporadas:</p>
<ul>
<li><p>Os dicionários reais são grandes. Um vocabulário Jieba em chinês pode ter dezenas de milhares de linhas; as tabelas de sinónimos têm, normalmente, milhares de regras. Incorporá-los diretamente na configuração do analisador é impraticável.</p></li>
<li><p>O mesmo dicionário é normalmente partilhado entre coleções. Registá-lo uma única vez e, em seguida, referenciá-lo pelo nome, mantém os esquemas pequenos e torna as atualizações do dicionário uma única operação.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Tipos de recursos de ficheiro<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>O Milvus suporta dois tipos de recursos de ficheiro com responsabilidades de gestão diferentes:</p>
<table>
   <tr>
     <th><p><strong>Tipo</strong></p></th>
     <th><p><strong>Localização do ficheiro</strong></p></th>
     <th><p><strong>Quem gere o ficheiro</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Remoto</strong></p></td>
     <td><p>No armazenamento de objetos (MinIO / S3 / GCS / Azure) que o seu cluster Milvus já está configurado para utilizar</p></td>
     <td><p>Milvus, através das APIs de cliente <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Recomendado para a maioria das implementações.</p></td>
   </tr>
   <tr>
     <td><p><strong>Local</strong></p></td>
     <td><p>No mesmo caminho absoluto no sistema de ficheiros local de cada componente do Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>É o utilizador que monta o ficheiro, por exemplo, através de um volume do Kubernetes</p></td>
     <td><p>Cenários de código aberto / auto-hospedados em que prefere gerir os ficheiros de dicionário fora do Milvus.</p></td>
   </tr>
</table>
<p>O resto desta página aborda ambos os tipos, começando pelo tipo remoto, que é o mais comum.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Diretórios permitidos e limites de tamanho<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>O Milvus 3.0.8 introduz restrições de admissão que se aplicam a recursos <strong>recém-criados</strong> e a dicionários de analisadores:</p>
<table>
   <tr>
     <th><p><strong>O que está a colocar</strong></p></th>
     <th><p><strong>Onde deve estar localizado por predefinição</strong></p></th>
     <th><p><strong>Configurado por</strong></p></th>
   </tr>
   <tr>
     <td><p>Recursos de ficheiros remotos (objetos registados)</p></td>
     <td><p>Chaves de objeto que começam por <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — por exemplo, <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (prefixo completo da chave do objeto; se estiver vazio, utiliza a raiz do armazenamento mais <code translate="no">file_resource</code>; é necessário reiniciar)</p></td>
   </tr>
   <tr>
     <td><p>Recursos de ficheiros em implementações em disco local</p></td>
     <td><p>Caminhos absolutos em <code translate="no">&lt;localStorage.path&gt;/file_resource</code> (padrão: <code translate="no">/var/lib/milvus/data/file_resource</code>)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (diretório absoluto; os caminhos de pedidos locais podem ser relativos a este)</p></td>
   </tr>
   <tr>
     <td><p>Dicionários do analisador local (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Caminhos em <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (padrão <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (diretório absoluto; os caminhos relativos dos dicionários são anexados a ele; é necessário reiniciar)</p></td>
   </tr>
</table>
<p>Limites de tamanho, ambos com valor predefinido de <strong>64 MiB</strong>:</p>
<ul>
<li>Recursos de ficheiros registados: <code translate="no">common.fileResource.maxFileSize</code> (padrão <code translate="no">64m</code>). O Milvus lê o objeto durante <code translate="no">add_file_resource</code> e rejeita ficheiros maiores.</li>
<li>Dicionários do analisador: <code translate="no">function.analyzer.max_dict_size</code> (padrão <code translate="no">67108864</code> bytes), aplicados quando um analisador novo ou alterado carrega o seu dicionário.</li>
</ul>
<p>Regras de compatibilidade: <strong>os registos e esquemas existentes não são verificados novamente.</strong> Os recursos registados antes da existência do limite continuam a funcionar, e os caminhos dos dicionários resolvidos no momento da criação do esquema são mantidos; assim, os esquemas criados anteriormente não são reorientados se, posteriormente, alterar os diretórios base. As alterações a <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> e <code translate="no">function.analyzer.max_dict_size</code> requerem um reinício.</p>
<h2 id="Prerequisites" class="common-anchor-header">Pré-requisitos<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Para recursos de ficheiros <strong>remotos</strong>, a sua implementação do Milvus deve estar configurada com um armazenamento de objetos. A maioria das implementações já o está — verifique a secção <code translate="no">minio:</code> do seu <code translate="no">milvus.yaml</code> (ou os valores equivalentes no gráfico Helm). Tome nota dos valores <code translate="no">bucketName</code> e <code translate="no">rootPath</code>; irá precisar deles ao registar recursos de ficheiros. Os novos registos devem colocar o objeto sob o prefixo de chave de objeto permitido — por predefinição, a raiz do armazenamento mais <code translate="no">file_resource/</code> (consulte <a href="#allowed-directories-and-size-limits">Diretórios permitidos e limites de tamanho</a>).</p></li>
<li><p>Para recursos de ficheiros <strong>locais</strong>, deve ser possível colocar ficheiros em todos os pods/contentores do Milvus no mesmo caminho absoluto. A forma de o fazer depende da sua implementação (montagem de ligação, volume suportado por ConfigMap, contentor de inicialização, etc.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Registar um recurso de ficheiro remoto<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>O registo de um recurso de ficheiro remoto é um fluxo de trabalho em três etapas: <strong>carregar</strong> o ficheiro para o armazenamento de objetos, <strong>registá-lo</strong> no Milvus com um nome escolhido e, em seguida, <strong>referenciá-lo</strong> a partir de qualquer analisador que dele necessite.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Passo 1. Carregar o ficheiro de dicionário para o armazenamento de objetos<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilize as suas próprias ferramentas (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> ou qualquer cliente compatível com S3) para colocar o ficheiro no bucket que o Milvus está configurado para utilizar.</p>
<p>Por exemplo, se <code translate="no">milvus.yaml</code> contiver:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Carregar um ficheiro chamado <code translate="no">chinese_terms.txt</code> no subdiretório predefinido <code translate="no">file_resource</code> coloca o objeto em <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>O argumento <code translate="no">path</code> que irá passar para <code translate="no">add_file_resource</code> no Passo 2 é a <strong>chave completa do objeto, incluindo o prefixo rootPath e o diretório <code translate="no">file_resource</code> </strong> — para o exemplo acima, <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. São permitidos subdiretórios aninhados sob o prefixo, por exemplo, <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. Duas falhas a ter em conta:</p>
<ul>
<li>Uma chave fora do prefixo permitido (por exemplo, apenas <code translate="no">&quot;file/chinese_terms.txt&quot;</code> ou <code translate="no">&quot;chinese_terms.txt&quot;</code>) é rejeitada com o erro <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Uma chave sob o prefixo cujo objeto não exista é rejeitada com a mensagem « <code translate="no">file resource path not exist</code> » — carregue primeiro o ficheiro e, em seguida, tente novamente.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Passo 2. Registe o ficheiro com <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
    </button></h3><pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

client = MilvusClient(uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>)

client.add_file_resource(
    name=<span class="hljs-string">&quot;chinese_terms&quot;</span>,                <span class="hljs-comment"># short, unique name you&#x27;ll reference later</span>
    path=<span class="hljs-string">&quot;file/file_resource/chinese_terms.txt&quot;</span>,  <span class="hljs-comment"># complete object key: rootPath prefix + file_resource directory</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">add_file_resource</code> valida de forma síncrona: a chamada só retorna depois de o Milvus ter confirmado que o objeto existe em <code translate="no">path</code> no armazenamento de objetos configurado <strong>e</strong> que o seu tamanho não excede o limite (o Milvus lê o objeto no momento do registo; o limite predefinido é de 64 MiB através de <code translate="no">common.fileResource.maxFileSize</code>). Se o objeto não existir, a chamada gera um erro « <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code> »; se for demasiado grande, a chamada falha com um erro « <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> » — reduza o tamanho do ficheiro ou aumente o limite antes de tentar novamente.</p>
<p>A chamada é idempotente para um registo inalterado: chamar <code translate="no">add_file_resource</code> duas vezes com o mesmo <code translate="no">name</code> e <code translate="no">path</code> não cria duplicados, e um registo inalterado não é verificado novamente. Registar o mesmo <code translate="no">name</code> com um <code translate="no">path</code> diferente falha com <code translate="no">file resource &lt;name&gt; already exists</code> — remova primeiro o recurso se precisar de apontar o nome para outro ficheiro.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Passo 3. Referenciar o recurso de ficheiro a partir de um analisador<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Sempre que um parâmetro de analisador aceitar uma referência a um ficheiro (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), utilize a forma remota canónica:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Todos os quatro parâmetros do analisador utilizam o mesmo formato; apenas a chave do analisador que os envolve difere. Para exemplos concretos por analisador, consulte o tokenizador Jieba, o filtro Stop, o filtro Decompounder e o filtro de sinónimos.</p>
<p>Os nomes dos parâmetros são <code translate="no">resource_name</code> e <code translate="no">file_name</code> — e não <code translate="no">name</code> e <code translate="no">file</code>. A utilização de <code translate="no">name</code> / <code translate="no">file</code> (ou <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> em vez de <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) gera uma exceção <code translate="no">MilvusException</code> no momento da criação do analisador, com uma mensagem do tipo <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">Listar recursos de ficheiros<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">resources = client.list_file_resources()
<span class="hljs-keyword">for</span> r <span class="hljs-keyword">in</span> resources:
    <span class="hljs-built_in">print</span>(r.name, r.path)
<span class="hljs-comment"># chinese_terms file/file_resource/chinese_terms.txt</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">list_file_resources()</code> retorna uma lista de objetos « <code translate="no">FileResourceInfo</code> », cada um com os atributos « <code translate="no">.name</code> » e « <code translate="no">.path</code> ». O cluster vazio retorna « <code translate="no">[]</code> ». Não existe « <code translate="no">get</code> » por recurso; « <code translate="no">list_file_resources</code> » é a única API de leitura.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Remover um recurso de ficheiro<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><pre><code translate="no" class="language-python">client.remove_file_resource(name=<span class="hljs-string">&quot;chinese_terms&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">remove_file_resource</code> é idempotente: chamá-la para um nome que não existe devolve <code translate="no">None</code> sem gerar erros.</p>
<p>Antes de remover um recurso de ficheiro, elimine ou altere quaisquer coleções cujas configurações do analisador façam referência a ele. Manter um recurso de ficheiro até que nenhuma coleção dependa dele evita o risco de falhas nas pesquisas do analisador após a remoção do recurso.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Utilizar um recurso de ficheiro local<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Um recurso de ficheiro <strong>local</strong> aponta diretamente para um caminho no sistema de ficheiros local de cada componente do Milvus. Não há nenhuma chamada ` <code translate="no">add_file_resource</code> ` — o Milvus não rastreia recursos locais. Deve colocar o ficheiro no mesmo caminho em todos os pods ou contentores relevantes e, em seguida, referenciá-lo pelo caminho:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>Os caminhos dos dicionários locais são resolvidos em relação ao diretório de dicionários do analisador — <code translate="no">function.analyzer.local_resource_path</code>, por predefinição <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (ou seja, <code translate="no">/var/lib/milvus/data/analyzer</code>). Um <strong>caminho relativo</strong> <code translate="no">path</code> é anexado a esse diretório, e o caminho absoluto resolvido é persistido com o esquema, de modo que alterações posteriores no diretório base não redirecionam esquemas já existentes. Um caminho <strong>absoluto</strong> deve estar dentro desse diretório; caminhos fora dele são rejeitados, assim como caminhos que contenham um link simbólico (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). O próprio ficheiro deve ser um ficheiro normal, e o seu tamanho é limitado por <code translate="no">function.analyzer.max_dict_size</code> (padrão 64 MiB) quando um analisador novo ou alterado o carrega.</p>
<p>Note a distinção entre diretórios: os dicionários dos analisadores locais encontram-se em <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, enquanto o diretório <code translate="no">&lt;localStorage.path&gt;/file_resource</code>, descrito em <a href="#allowed-directories-and-size-limits">«Diretórios permitidos e limites de tamanho</a> », aplica-se aos recursos geridos através de <code translate="no">add_file_resource</code> em implementações em disco local.</p>
<p>Os recursos de ficheiros locais só são válidos em implementações em que controla os sistemas de ficheiros dos DataNodes, QueryNodes e StreamingNodes — normalmente um Milvus auto-hospedado em bare-metal ou num cluster Kubernetes onde é possível adicionar uma montagem de volume. O ficheiro deve existir exatamente no mesmo caminho absoluto em todos os componentes; caso contrário, alguns nós falham ao carregar o analisador.</p>
<p>O ficheiro é aberto quando o analisador é criado pela primeira vez. Se o caminho não existir nesse momento, a criação do analisador falha com a mensagem « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">Considerações<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>A disponibilidade em todo o cluster não é instantânea.</strong> Após o retorno de ` <code translate="no">add_file_resource</code> `, o Milvus sincroniza o ficheiro com todos os componentes que dele necessitam. Durante este breve intervalo, uma coleção que faça referência ao recurso poderá não ser criada nos nós que ainda não tenham sido sincronizados. A solução habitual consiste em repetir a chamada de criação após alguns segundos.</p></li>
<li><p><strong>Remova apenas quando nenhuma coleção depender do recurso.</strong> Elimine ou altere qualquer coleção cuja configuração do analisador faça referência ao recurso antes de chamar <code translate="no">remove_file_resource</code>, para evitar que o analisador não consiga localizar o ficheiro.</p></li>
<li><p><strong>Apenas metadados.</strong> <code translate="no">list_file_resources()</code> devolve <code translate="no">name</code> e <code translate="no">path</code> — não há tamanho, soma de verificação, hora de carregamento nem outros metadados. Acompanhe as versões do dicionário com a sua própria convenção de nomenclatura, se necessário.</p></li>
</ul>
