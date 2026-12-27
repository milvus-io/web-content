---
id: import-data.md
order: 1
title: Importar dados
summary: Esta página mostra o procedimento para importar os dados preparados.
---
<h1 id="Import-data" class="common-anchor-header">Importar dados<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h1><p>Esta página mostra o procedimento para importar os dados preparados.</p>
<h2 id="Before-you-start" class="common-anchor-header">Antes de começar<button data-href="#Before-you-start" class="anchor-icon" translate="no">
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
<li><p>Já preparou os seus dados e disponibilizou-os ao Milvus de uma das seguintes formas:</p>
<ul>
<li><p>Colocá-los no bucket do Milvus.</p>
<p>Caso contrário, deve utilizar <strong>o RemoteBulkWriter</strong> para preparar os seus dados primeiro e garantir que os dados preparados já foram transferidos para o bucket do Milvus na instância do MinIO iniciada juntamente com a sua instância do Milvus. Para mais detalhes, consulte <a href="/docs/pt/prepare-source-data.md">«Preparar dados de origem</a>».</p></li>
<li><p>Mantenha-os num bucket externo compatível com S3 e deixe que a tarefa de importação os leia diretamente.</p>
<p>Uma importação em massa normal pode ler ficheiros JSON, JSONL, CSV, Parquet e NumPy diretamente de um bucket externo compatível com S3, utilizando as opções de importação « <code translate="no">storage.*</code> » por pedido, sem copiar primeiro os ficheiros para o bucket do Milvus. Para mais detalhes, consulte <a href="#Import-from-an-external-S3-compatible-bucket">«Importar de um bucket externo compatível com S3</a>».</p></li>
</ul></li>
<li><p>Já criou uma coleção com o esquema que utiliza para preparar os seus dados. Caso contrário, consulte <a href="/docs/pt/manage-collections.md">«Gerir coleções</a>».</p></li>
</ul>
<div class="language-python">
<p>O seguinte fragmento de código cria uma coleção simples com o esquema indicado. Para mais informações sobre parâmetros, consulte <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_schema.md"><code translate="no">create_schema()</code></a> e <a href="https://milvus.io/api-reference/pymilvus/v2.4.x/MilvusClient/Collections/create_collection.md"><code translate="no">create_collection()</code></a> na referência do SDK.</p>
</div>
<div class="language-java">
<p>O trecho de código a seguir cria uma coleção simples com o esquema indicado. Para mais informações sobre parâmetros, consulte <a href="https://milvus.io/api-reference/java/v2.4.x/v1/Collection/createCollection.md"><code translate="no">createCollection()</code></a> na referência do SDK.</p>
</div>
<h2 id="Import-data" class="common-anchor-header">Importar dados<button data-href="#Import-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Se o seu pipeline puder repetir uma solicitação de importação que tenha falhado ou atingido o tempo limite, identifique a tarefa com uma chave de idempotência; consulte <a href="/docs/pt/idempotent-import.md">Importação em massa idempotente</a>.</p>
<p>Para importar os dados preparados, tem de criar uma tarefa de importação da seguinte forma:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Bulk-insert data from a set of Parquet files already uploaded to the MinIO server</span>
resp = bulk_import(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
    files=[[<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/1.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/2.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/3.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/4.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/5.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/6.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/7.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/8.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/9.parquet&#x27;</span>],
           [<span class="hljs-string">&#x27;a1e18323-a658-4d1b-95a7-9907a4391bcf/10.parquet&#x27;</span>]],
)

job_id = resp.json()[<span class="hljs-string">&#x27;data&#x27;</span>][<span class="hljs-string">&#x27;jobId&#x27;</span>]
<span class="hljs-built_in">print</span>(job_id)
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> String <span class="hljs-title function_">bulkImport</span><span class="hljs-params">(List&lt;List&lt;String&gt;&gt; batchFiles)</span> <span class="hljs-keyword">throws</span> InterruptedException {
    <span class="hljs-type">MilvusImportRequest</span> <span class="hljs-variable">milvusImportRequest</span> <span class="hljs-operator">=</span> MilvusImportRequest.builder()
            .collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>)
            .files(batchFiles)
            .build();
    <span class="hljs-type">String</span> <span class="hljs-variable">bulkImportResult</span> <span class="hljs-operator">=</span> BulkImport.bulkImport(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, milvusImportRequest);
    System.out.println(bulkImportResult);

    <span class="hljs-type">JsonObject</span> <span class="hljs-variable">bulkImportObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(bulkImportResult, JsonObject.class);
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImportObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;jobId&quot;</span>).getAsString();
    System.out.println(<span class="hljs-string">&quot;Create a bulkInert task, job id: &quot;</span> + jobId);
    <span class="hljs-keyword">return</span> jobId;
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/create&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;files&quot;: [
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet&quot;
        ],
        [
            &quot;/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet&quot;
        ]
    ],
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>O corpo da solicitação contém dois campos:</p>
<ul>
<li><p><code translate="no">collectionName</code></p>
<p>O nome da coleção de destino.</p></li>
<li><p><code translate="no">files</code></p>
<p>Uma lista de listas de caminhos de ficheiros relativos ao caminho raiz do bucket Milvus na instância MinIO iniciada juntamente com a sua instância Milvus. As sublistas possíveis são as seguintes:</p>
<ul>
<li><p><strong>Ficheiros JSON</strong></p>
<p>Se o ficheiro preparado estiver no formato JSON, <strong>cada sublista deve conter o caminho para um único ficheiro JSON preparado</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/d1782fa1-6b65-4ff3-b05a-43a436342445/1.json&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
<li><p><strong>Ficheiros Parquet</strong></p>
<p>Se o ficheiro preparado estiver no formato Parquet, <strong>cada sublista deve conter o caminho para um único ficheiro Parquet preparado</strong>.</p>
<pre><code translate="no">[
    <span class="hljs-string">&quot;/a6fb2d1c-7b1b-427c-a8a3-178944e3b66d/1.parquet&quot;</span>
]
<button class="copy-code-btn"></button></code></pre></li>
</ul></li>
</ul>
<p>O resultado possível é o seguinte:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448707763884413158&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h3 id="Import-from-an-external-S3-compatible-bucket" class="common-anchor-header">Importação a partir de um bucket externo compatível com S3<button data-href="#Import-from-an-external-S3-compatible-bucket" class="anchor-icon" translate="no">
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
    </button></h3><p>Em vez de copiar ficheiros para o bucket do Milvus, pode direcionar uma tarefa de importação diretamente para um bucket externo compatível com S3, passando as opções d <code translate="no">storage.*</code> no mapa <code translate="no">options</code> do corpo do pedido. A tarefa de importação passa então a dispor de uma ligação de origem dedicada: todos os ficheiros de dados são lidos a partir do bucket de origem que especificar, enquanto os segmentos, índices, ficheiros intermédios e resultados da importação continuam a ser gravados no armazenamento configurado do próprio cluster.</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;target&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;files&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-000.parquet&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;exports/part-001.parquet&quot;</span><span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;options&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;storage.endpoint&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;s3.us-east-1.amazonaws.com&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.bucket&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;source-bucket&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.accessKeyID&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-access-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.secretAccessKey&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;&lt;source-secret-key&gt;&quot;</span><span class="hljs-punctuation">,</span>
        <span class="hljs-attr">&quot;storage.region&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;us-east-1&quot;</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th>Opção</th><th>Requisito / valor predefinido</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">storage.type</code></td><td>Opcional. Apenas <code translate="no">remote</code> é suportado e é o valor predefinido.</td></tr>
<tr><td><code translate="no">storage.endpoint</code></td><td>Obrigatório. Um host ou <code translate="no">host:port</code>, sem esquema, credenciais, caminho, consulta ou fragmento, por exemplo, <code translate="no">s3.us-east-1.amazonaws.com</code>.</td></tr>
<tr><td><code translate="no">storage.bucket</code></td><td>Obrigatório. Um nome de bucket S3 válido.</td></tr>
<tr><td><code translate="no">storage.accessKeyID</code></td><td>Obrigatório. Chave de acesso estática do bucket de origem.</td></tr>
<tr><td><code translate="no">storage.secretAccessKey</code></td><td>Obrigatório. Chave secreta estática correspondente à chave de acesso.</td></tr>
<tr><td><code translate="no">storage.useSSL</code></td><td>Booleano opcional, <code translate="no">true</code> por predefinição.</td></tr>
<tr><td><code translate="no">storage.region</code></td><td>Opcional. Quando omitido, aplica-se a deteção da região através do SDK de armazenamento.</td></tr>
<tr><td><code translate="no">storage.useVirtualHost</code></td><td>Valor booleano opcional, com o valor predefinido « <code translate="no">false</code> ».</td></tr>
</tbody>
</table>
<div class="alert note">
<ul>
<li>Os nomes das opções distinguem maiúsculas de minúsculas. A definição de qualquer opção <code translate="no">storage.*</code> requer uma configuração de origem completa e autónoma: a origem nunca herda as credenciais do cluster, as definições do IAM, o bucket ou o caminho raiz. Opções em falta, duplicadas, desconhecidas ou com formato incorreto provocam a falha do pedido antes de a tarefa ser agendada.</li>
<li><code translate="no">files</code> são chaves de objeto completas <strong>relativas ao bucket de origem</strong>, tais como <code translate="no">exports/part-000.parquet</code>. Os « <code translate="no">/</code> » e esquemas de URI (<code translate="no">s3://</code>, <code translate="no">https://</code>) no início são rejeitados, e as chaves são passadas para o bucket de origem tal como estão: não é acrescentado nenhum caminho raiz, e os componentes com ponto ou separadores repetidos não são normalizados. As chaves que contêm dois pontos permanecem válidas.</li>
<li>As permissões de leitura de objetos (GET/HEAD) são suficientes quando é fornecido <code translate="no">storage.region</code>; uma região omitida pode exigir a descoberta da localização do bucket. A importação apenas lê a partir do bucket de origem — uma falha na origem nunca recorre à leitura do bucket do Milvus.</li>
<li><code translate="no">storage.*</code> Os valores, incluindo credenciais, são ocultados nos registos e removidos da tarefa de importação assim que esta atinge um estado final.</li>
</ul>
</div>
<p><strong>Limitações das importações de baldes externos</strong></p>
<ul>
<li><code translate="no">storage.*</code> As opções só são suportadas para importações de ficheiros normais (JSON, JSONL, CSV, Parquet, NumPy). Não podem ser combinadas com restaurações de cópias de segurança, importações baseadas em instantâneos ou importações de segmentos apenas para eliminação.</li>
<li>As importações de buckets externos são rejeitadas num cluster com uma topologia de replicação (CDC), mesmo quando as importações normais em clusters de replicação estão ativadas com commit manual.</li>
<li>Todos os proxies, coordenadores e trabalhadores de importação no cluster devem ser atualizados para uma versão que suporte estas opções antes de as utilizar. Os trabalhadores mais antigos ignoram silenciosamente as opções desconhecidas e, em vez disso, leem a partir do armazenamento do cluster.</li>
</ul>
<h2 id="bulkimport-parameters" class="common-anchor-header"><code translate="no">bulk_import</code> parâmetros<button data-href="#bulkimport-parameters" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">bulk_import()</code> é um invólucro simples em torno de ` <code translate="no">POST /v2/vectordb/jobs/import/create</code>`. Para além do
exemplo acima, expõe os seguintes parâmetros (PyMilvus 2.6 e versões posteriores).</p>
<table>
<thead>
<tr><th>Parâmetro</th><th>Tipo</th><th>Descrição</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">url</code></td><td><code translate="no">str</code></td><td>Endereço do servidor, por exemplo, <code translate="no">http://127.0.0.1:19530</code> ou <code translate="no">https://api.cloud.zilliz.com</code>.</td></tr>
<tr><td><code translate="no">collection_name</code></td><td><code translate="no">str</code></td><td>Coleção de destino.</td></tr>
<tr><td><code translate="no">db_name</code></td><td><code translate="no">str</code></td><td>Base de dados de destino. Enviada como o cabeçalho <code translate="no">DB-Name</code> para RBAC.</td></tr>
<tr><td><code translate="no">files</code></td><td><code translate="no">list[list[str]]</code></td><td>Ficheiros já disponíveis para a instância do Milvus, por exemplo, no MinIO. Trata-se de <strong>caminhos do lado do servidor, não de URLs de objetos</strong>. Cada sublista corresponde a um ficheiro JSON ou Parquet, ou a um conjunto de ficheiros NumPy. Quando <code translate="no">options</code> contém definições de origem <code translate="no">storage.*</code>, cada entrada é, em vez disso, uma chave de objeto relativa ao bucket de origem externo; consulte <a href="#Import-from-an-external-S3-compatible-bucket">Importar de um bucket externo compatível com S3</a>.</td></tr>
<tr><td><code translate="no">partition_name</code></td><td><code translate="no">str</code></td><td>Partição de destino. Passada através de argumentos-chave adicionais em vez de um parâmetro declarado, pelo que é fácil não a reparar na assinatura. Deixe-a em branco para coleções que utilizem uma chave de partição.</td></tr>
<tr><td><code translate="no">object_url</code></td><td><code translate="no">str</code></td><td>URL de um único objeto no armazenamento de objetos na nuvem. Substituído por <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">object_urls</code></td><td><code translate="no">list[list[str]]</code></td><td>URLs de objetos no armazenamento de objetos na nuvem, por exemplo, <code translate="no">s3://bucket/prefix/1.parquet</code>. Cada sublista corresponde a um objeto ou a um prefixo que termina em <code translate="no">/</code>. Utilize isto <strong>em vez de</strong> <code translate="no">files</code>; os dois são meios de transporte diferentes, não sinónimos.</td></tr>
<tr><td><code translate="no">cluster_id</code></td><td><code translate="no">str</code></td><td>ID do cluster da Zilliz Cloud.</td></tr>
<tr><td><code translate="no">project_id</code></td><td><code translate="no">str</code></td><td>ID do projeto na Zilliz Cloud, para bases de dados do projeto.</td></tr>
<tr><td><code translate="no">region_id</code></td><td><code translate="no">str</code></td><td>Região da base de dados do projeto.</td></tr>
<tr><td><code translate="no">api_key</code></td><td><code translate="no">str</code></td><td>Chave API, ou <code translate="no">username:password</code> para uma instância auto-hospedada.</td></tr>
<tr><td><code translate="no">access_key</code> / <code translate="no">secret_key</code></td><td><code translate="no">str</code></td><td>Credenciais de armazenamento de objetos para <code translate="no">object_urls</code>.</td></tr>
<tr><td><code translate="no">token</code></td><td><code translate="no">str</code></td><td>Token de sessão para credenciais de armazenamento de objetos de curto prazo.</td></tr>
<tr><td><code translate="no">volume_name</code></td><td><code translate="no">str</code></td><td>Volume da Zilliz Cloud a partir do qual se pretende importar. Requer <code translate="no">data_paths</code>.</td></tr>
<tr><td><code translate="no">data_paths</code></td><td><code translate="no">list[list[str]]</code></td><td>Caminhos no interior de <code translate="no">volume_name</code>. Cada sublista corresponde a um ficheiro ou a um prefixo que termina em <code translate="no">/</code>.</td></tr>
<tr><td><code translate="no">verify</code></td><td><code translate="no">bool</code> ou <code translate="no">str</code></td><td>Verifique o certificado TLS do servidor; <code translate="no">True</code> por predefinição. Uma cadeia de caracteres é tratada como um caminho para o pacote de CA.</td></tr>
<tr><td><code translate="no">cert</code></td><td><code translate="no">str</code> ou <code translate="no">tuple</code></td><td>Certificado de cliente para TLS mútuo: um caminho de ficheiro ou um par <code translate="no">('cert', 'key')</code>.</td></tr>
<tr><td><code translate="no">headers</code></td><td><code translate="no">dict[str, str]</code></td><td>Cabeçalhos HTTP adicionais incorporados na solicitação; os valores do chamador prevalecem. Utilize-o para enviar uma chave de idempotência, por exemplo, <code translate="no">{IDEMPOTENCY_KEY_HEADER: &quot;nightly-2026-09-07-batch-3&quot;}</code>; consulte <a href="/docs/pt/idempotent-import.md">Importação em massa idempotente</a>.</td></tr>
<tr><td><code translate="no">options</code></td><td><code translate="no">dict</code></td><td>Opções de importação adicionais encaminhadas para o servidor no corpo da solicitação, tais como <code translate="no">auto_commit</code>, ou as chaves <code translate="no">storage.*</code> que leem ficheiros de origem a partir de um bucket externo compatível com S3; consulte <a href="#Import-from-an-external-S3-compatible-bucket">Importação a partir de um bucket externo compatível com S3</a>.</td></tr>
</tbody>
</table>
<p>Quaisquer argumentos de palavra-chave restantes são encaminhados para <code translate="no">requests.post</code>, pelo que <code translate="no">timeout</code> e <code translate="no">proxies</code>
funcionam tal como ali. O wrapper envia um tempo limite de 20 segundos por predefinição.</p>
<h2 id="Snapshot-imports-in-CDC-replication" class="common-anchor-header">Importações de instantâneos na replicação CDC<button data-href="#Snapshot-imports-in-CDC-replication" class="anchor-icon" translate="no">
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
    </button></h2><p>As importações baseadas em instantâneos suportam mais uma opção que elimina a parte final do instantâneo no ponto de limpeza por canal do cluster de origem, para que a reprodução do CDC não a duplique. As importações baseadas em instantâneos para uma coleção existente fazem parte das ferramentas de cópia de segurança e restauração, em vez do fluxo normal de importação; para mais detalhes, consulte a <a href="/docs/pt/bulk_import_in_cdc_replication.md#Snapshot-sourced-imports-and-the-CDC-time-boundary">documentação do Milvus CDC</a>.</p>
<h2 id="Check-import-progress" class="common-anchor-header">Verificar o progresso da importação<button data-href="#Check-import-progress" class="anchor-icon" translate="no">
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
    </button></h2><p>Assim que obtiver um ID de tarefa de importação, pode verificar o progresso da importação da seguinte forma:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> get_import_progress

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># Get bulk-insert job progress</span>
resp = get_import_progress(
    url=url,
    job_id=<span class="hljs-string">&quot;453265736269038336&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">getImportProgress</span><span class="hljs-params">(String jobId)</span> {
    <span class="hljs-keyword">while</span> (<span class="hljs-literal">true</span>) {
        System.out.println(<span class="hljs-string">&quot;Wait 5 second to check bulkInsert job state...&quot;</span>);
        <span class="hljs-keyword">try</span> {
            TimeUnit.SECONDS.sleep(<span class="hljs-number">5</span>);
        } <span class="hljs-keyword">catch</span> (InterruptedException e) {
            <span class="hljs-keyword">break</span>;
        }

        <span class="hljs-type">MilvusDescribeImportRequest</span> <span class="hljs-variable">request</span> <span class="hljs-operator">=</span> MilvusDescribeImportRequest.builder()
                .jobId(jobId)
                .build();
        <span class="hljs-type">String</span> <span class="hljs-variable">getImportProgressResult</span> <span class="hljs-operator">=</span> BulkImport.getImportProgress(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, request);

        <span class="hljs-type">JsonObject</span> <span class="hljs-variable">getImportProgressObject</span> <span class="hljs-operator">=</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Gson</span>().fromJson(getImportProgressResult, JsonObject.class);
        <span class="hljs-type">String</span> <span class="hljs-variable">state</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;state&quot;</span>).getAsString();
        <span class="hljs-type">String</span> <span class="hljs-variable">progress</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;progress&quot;</span>).getAsString();
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Failed&quot;</span>.equals(state)) {
            <span class="hljs-type">String</span> <span class="hljs-variable">reason</span> <span class="hljs-operator">=</span> getImportProgressObject.getAsJsonObject(<span class="hljs-string">&quot;data&quot;</span>).get(<span class="hljs-string">&quot;reason&quot;</span>).getAsString();
            System.out.printf(<span class="hljs-string">&quot;The job %s failed, reason: %s%n&quot;</span>, jobId, reason);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> (<span class="hljs-string">&quot;Completed&quot;</span>.equals(state)) {
            System.out.printf(<span class="hljs-string">&quot;The job %s completed%n&quot;</span>, jobId);
            <span class="hljs-keyword">break</span>;
        } <span class="hljs-keyword">else</span> {
            System.out.printf(<span class="hljs-string">&quot;The job %s is running, state:%s progress:%s%n&quot;</span>, jobId, state, progress);
        }
    }
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    List&lt;List&lt;String&gt;&gt; batchFiles = uploadData();
    <span class="hljs-type">String</span> <span class="hljs-variable">jobId</span> <span class="hljs-operator">=</span> bulkImport(batchFiles);
    getImportProgress(jobId);
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/describe&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;jobId&quot;: &quot;449839014328146739&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>A resposta possível é a seguinte:</p>
<pre><code translate="no">{
    <span class="hljs-string">&quot;code&quot;</span>: <span class="hljs-number">200</span>,
    <span class="hljs-string">&quot;data&quot;</span>: {
        <span class="hljs-string">&quot;collectionName&quot;</span>: <span class="hljs-string">&quot;quick_setup&quot;</span>,
        <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:13Z&quot;</span>,
        <span class="hljs-string">&quot;details&quot;</span>: [
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146740 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/1.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31567874</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">100000</span>
            },
            {
                <span class="hljs-string">&quot;completeTime&quot;</span>: <span class="hljs-string">&quot;2024-05-18T02:57:11Z&quot;</span>,
                <span class="hljs-string">&quot;fileName&quot;</span>: <span class="hljs-string">&quot;id:449839014328146741 paths:<span class="hljs-subst">\&quot;</span>/8ca44f28-47f7-40ba-9604-98918afe26d1/2.parquet<span class="hljs-subst">\&quot;</span> &quot;</span>,
                <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">31517224</span>,
                <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">100000</span>,
                <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
                <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
                <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>            
            }
        ],
        <span class="hljs-string">&quot;fileSize&quot;</span>: <span class="hljs-number">63085098</span>,
        <span class="hljs-string">&quot;importedRows&quot;</span>: <span class="hljs-number">200000</span>,
        <span class="hljs-string">&quot;jobId&quot;</span>: <span class="hljs-string">&quot;449839014328146739&quot;</span>,
        <span class="hljs-string">&quot;progress&quot;</span>: <span class="hljs-number">100</span>,
        <span class="hljs-string">&quot;state&quot;</span>: <span class="hljs-string">&quot;Completed&quot;</span>,
        <span class="hljs-string">&quot;totalRows&quot;</span>: <span class="hljs-number">200000</span>
    }
}
<button class="copy-code-btn"></button></code></pre>
<h2 id="List-Import-Jobs" class="common-anchor-header">Listar tarefas de importação<button data-href="#List-Import-Jobs" class="anchor-icon" translate="no">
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
    </button></h2><p>Pode listar todas as tarefas de importação relativas a uma coleção específica da seguinte forma:</p>
<div class="multipleCode">
 <a href="#python">Python</a>
 <a href="#java"> Java</a>
 <a href="#shell"> cURL</a>
</div>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> json
<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> list_import_jobs

url = <span class="hljs-string">f&quot;http://127.0.0.1:19530&quot;</span>

<span class="hljs-comment"># List bulk-insert jobs</span>
resp = list_import_jobs(
    url=url,
    collection_name=<span class="hljs-string">&quot;quick_setup&quot;</span>,
)

<span class="hljs-built_in">print</span>(json.dumps(resp.json(), indent=<span class="hljs-number">4</span>))
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-java"><span class="hljs-keyword">private</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">listImportJobs</span><span class="hljs-params">()</span> {
    <span class="hljs-type">MilvusListImportJobsRequest</span> <span class="hljs-variable">listImportJobsRequest</span> <span class="hljs-operator">=</span> MilvusListImportJobsRequest.builder().collectionName(<span class="hljs-string">&quot;quick_setup&quot;</span>).build();
    <span class="hljs-type">String</span> <span class="hljs-variable">listImportJobsResult</span> <span class="hljs-operator">=</span> BulkImport.listImportJobs(<span class="hljs-string">&quot;http://localhost:19530&quot;</span>, listImportJobsRequest);
    System.out.println(listImportJobsResult);
}

<span class="hljs-keyword">public</span> <span class="hljs-keyword">static</span> <span class="hljs-keyword">void</span> <span class="hljs-title function_">main</span><span class="hljs-params">(String[] args)</span> <span class="hljs-keyword">throws</span> Exception {
    listImportJobs();
}
<button class="copy-code-btn"></button></code></pre>
<pre><code translate="no" class="language-shell">export MILVUS_URI=&quot;localhost:19530&quot;

curl --request POST &quot;http://${MILVUS_URI}/v2/vectordb/jobs/import/list&quot; \
--header &quot;Content-Type: application/json&quot; \
--header &quot;Request-Timeout: 10&quot; \
--data-raw &#x27;{
    &quot;collectionName&quot;: &quot;quick_setup&quot;
}&#x27;
<button class="copy-code-btn"></button></code></pre>
<p>Os valores possíveis são os seguintes:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">200</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;data&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
        <span class="hljs-attr">&quot;records&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
            <span class="hljs-punctuation">{</span>
                <span class="hljs-attr">&quot;collectionName&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;quick_setup&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;jobId&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;448761313698322011&quot;</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;progress&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">50</span><span class="hljs-punctuation">,</span>
                <span class="hljs-attr">&quot;state&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Importing&quot;</span>
            <span class="hljs-punctuation">}</span>
        <span class="hljs-punctuation">]</span>
    <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Limitations" class="common-anchor-header">Limitações<button data-href="#Limitations" class="anchor-icon" translate="no">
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
<li><p>O tamanho de cada ficheiro de importação não deve exceder <strong>16 GB</strong>.</p></li>
<li><p>O número máximo de ficheiros por pedido de importação não deve exceder <strong>1024</strong>. Cada pedido de importação pode ter, no máximo, 16 GB por ficheiro * 1024 ficheiros = 16 TB de dados.</p></li>
<li><p>O número máximo de pedidos de importação simultâneos está limitado a <strong>1024</strong>.</p></li>
</ul>
<ul>
<li><p>Apenas um nome de partição pode ser especificado numa solicitação de importação. Se nenhum nome de partição for especificado, os dados serão inseridos na partição predefinida. Além disso, não é possível definir um nome de partição na solicitação de importação se tiver definido a Chave de Partição na coleção de destino.</p></li>
<li><p>As opções « <code translate="no">storage.*</code> » que lêem ficheiros de origem a partir de um bucket externo aplicam-se apenas a importações de ficheiros normais. Não podem ser combinadas com restaurações de cópias de segurança, importações baseadas em instantâneos, importações de segmentos apenas para eliminação ou topologias de replicação (CDC). Para mais detalhes, consulte <a href="#Import-from-an-external-S3-compatible-bucket">«Importar a partir de um bucket externo compatível com S3</a>».</p></li>
</ul>
<h2 id="Constraints" class="common-anchor-header">Restrições<button data-href="#Constraints" class="anchor-icon" translate="no">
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
    </button></h2><p>Antes de importar dados, certifique-se de que tomou conhecimento das restrições relativas aos seguintes comportamentos do Milvus:</p>
<ul>
<li><p>Restrições relativas ao comportamento «Load»:</p>
<ul>
<li>Se uma coleção já tiver sido carregada antes de uma importação, pode utilizar a função « <code translate="no">refresh_load</code> » para carregar os dados recém-importados após a conclusão da importação.</li>
</ul></li>
<li><p>Restrições relativas aos comportamentos de consulta e pesquisa:</p>
<ul>
<li><p>Enquanto o estado da tarefa de importação não estiver <strong>«Concluída»</strong>, os dados recém-importados não serão visíveis nas consultas e pesquisas.</p></li>
<li><p>Assim que o estado da tarefa for <strong>«Concluído»</strong>,</p>
<ul>
<li><p>se a coleção não estiver carregada, pode utilizar a função <code translate="no">load</code> para carregar os dados recém-importados.</p></li>
<li><p>Se a coleção já estiver carregada, pode chamar a função ` <code translate="no">load(is_refresh=True)</code> ` para carregar os dados importados.</p></li>
</ul></li>
</ul></li>
<li><p>Restrições relativas ao comportamento de eliminação:</p>
<ul>
<li><p>Antes de o estado da tarefa de importação passar para <strong>«Concluída»</strong>, a eliminação não é garantida e pode ou não ser bem-sucedida.</p></li>
<li><p>A eliminação após o estado da tarefa passar para <strong>«Concluída»</strong> tem sucesso garantido.</p></li>
</ul></li>
</ul>
<h2 id="Recommendations" class="common-anchor-header">Recomendações<button data-href="#Recommendations" class="anchor-icon" translate="no">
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
    </button></h2><p>Recomendamos vivamente a utilização da funcionalidade de importação de vários ficheiros, que permite carregar vários ficheiros numa única solicitação. Este método não só simplifica o processo de importação, como também aumenta significativamente o desempenho da importação. Além disso, ao consolidar os seus carregamentos, pode reduzir o tempo gasto na gestão de dados e tornar o seu fluxo de trabalho mais eficiente.</p>
