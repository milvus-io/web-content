---
id: troubleshooting.md
summary: >-
  Diagnosticar e resolver erros comuns relacionados com o arranque do Milvus
  3.0, o Woodpecker WAL, o StreamingNode, a memória/mmap, o RBAC, o etcd, o
  MinIO e a API.
title: Resolução de problemas
---
<h1 id="Troubleshooting" class="common-anchor-header">Resolução de problemas<button data-href="#Troubleshooting" class="anchor-icon" translate="no">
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
    </button></h1><p>Esta página enumera problemas comuns que ocorrem durante a implementação e o funcionamento do Milvus, juntamente com comandos de diagnóstico, chaves de configuração verificadas e referências a códigos de erro. Os problemas apresentados nesta página dividem-se nas seguintes categorias:</p>
<ul>
<li><a href="#boot-issues">Problemas de arranque</a></li>
<li><a href="#woodpecker-wal-and-streamingnode-issues">Problemas com o Woodpecker WAL e o StreamingNode</a></li>
<li><a href="#memory-oom-and-mmap-tuning">Ajuste de memória, OOM e mmap</a></li>
<li><a href="#authentication-and-rbac-issues">Problemas de autenticação e RBAC</a></li>
<li><a href="#runtime-issues">Problemas de tempo de execução</a></li>
<li><a href="#api-issues">Problemas com a API</a></li>
<li><a href="#etcd-crash-issues">Problemas de falha do etcd</a></li>
<li><a href="#minio-and-object-storage-connectivity">Conectividade do MinIO e do armazenamento de objetos</a></li>
<li><a href="#common-error-codes">Códigos de erro comuns</a></li>
</ul>
<h2 id="Boot-issues" class="common-anchor-header">Problemas de arranque<button data-href="#Boot-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Os erros de arranque são normalmente fatais e provocam o encerramento do contentor ou pod do Milvus durante a inicialização. Verifique primeiro os registos de arranque:</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Docker</span>
docker logs &lt;your-milvus-container-id&gt;

<span class="hljs-comment"># Kubernetes</span>
kubectl logs -n &lt;namespace&gt; &lt;milvus-pod-name&gt; --previous
<button class="copy-code-btn"></button></code></pre>
<h3 id="Non-root-container-volume-permissions" class="common-anchor-header">Permissões de volume do contentor não-root<button data-href="#Non-root-container-volume-permissions" class="anchor-icon" translate="no">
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
    </button></h3><p>As imagens de contentor do Milvus 3.0 são executadas como o utilizador não-root <code translate="no">milvus:milvus</code> e gravam o estado local em <code translate="no">/var/lib/milvus</code> (incluindo <code translate="no">localStorage.path</code>, cujo valor predefinido é <code translate="no">/var/lib/milvus/data/</code>). A inicialização falha com o erro « <code translate="no">permission denied</code> » se um diretório do anfitrião montado por ligação (bind-mounted) ou um PersistentVolume for propriedade de <code translate="no">root</code> sem acesso de escrita para o utilizador do contentor.</p>
<p>Para resolver erros de permissão de volume:</p>
<ol>
<li><p>Para montagens «bind» do Docker, conceda a propriedade ou permissões de escrita nos diretórios de dados do anfitrião antes de iniciar o Milvus:</p>
<pre><code translate="no" class="language-bash">docker run --<span class="hljs-built_in">rm</span> --entrypoint <span class="hljs-built_in">id</span> milvusdb/milvus:v3.0.8
<span class="hljs-comment"># Update host volume ownership to match the container UID:GID (for example, 1000:1000)</span>
<span class="hljs-built_in">sudo</span> <span class="hljs-built_in">chown</span> -R &lt;uid&gt;:&lt;gid&gt; /path/to/volumes/milvus
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Para implementações Helm no Kubernetes, defina <code translate="no">securityContext.fsGroup</code> (e <code translate="no">runAsUser</code> / <code translate="no">runAsGroup</code>, se exigido pela política do seu cluster) em <code translate="no">values.yaml</code>, para que os PersistentVolumes montados sejam graváveis pelo processo <code translate="no">milvus</code>.</p></li>
<li><p>Verifique se <code translate="no">localStorage.path</code> é um caminho <strong>absoluto</strong> no sistema de ficheiros (consulte <a href="/docs/pt/configure_localstorage.md">as configurações relacionadas com o localStorage</a>). O Milvus recusa-se a iniciar se <code translate="no">localStorage.path</code> estiver vazio ou for um caminho relativo.</p></li>
</ol>
<h3 id="etcd-authentication-mismatch-at-startup" class="common-anchor-header">Incompatibilidade de autenticação do etcd no arranque<button data-href="#etcd-authentication-mismatch-at-startup" class="anchor-icon" translate="no">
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
    </button></h3><p>No Milvus 3.0, <code translate="no">etcd.auth.enabled</code> tem como valor predefinido <code translate="no">true</code>, enquanto <code translate="no">etcd.auth.userName</code> e <code translate="no">etcd.auth.password</code> têm como valor predefinido <code translate="no">etcdadmin</code> (consulte <a href="/docs/pt/configure_etcd.md">as configurações relacionadas com o etcd</a>). Se executar o Milvus num cluster etcd externo sem a autenticação ativada, ou se limpar as credenciais enquanto <code translate="no">etcd.auth.enabled</code> permanecer como <code translate="no">true</code>, a inicialização falhará ou entrará em pânico com a seguinte mensagem:</p>
<pre><code translate="no" class="language-text">etcd auth is enabled but userName or password is empty. Set etcd.auth.userName and etcd.auth.password in milvus.yaml, or via environment variables etcd_auth_userName and etcd_auth_password
<button class="copy-code-btn"></button></code></pre>
<p>Para resolver este problema:</p>
<ul>
<li>Se o seu cluster etcd externo não exigir autenticação, defina <code translate="no">etcd.auth.enabled: false</code> em <code translate="no">user.yaml</code> ou <code translate="no">milvus.yaml</code>.</li>
<li>Se o seu cluster etcd externo exigir autenticação, configure valores correspondentes para <code translate="no">etcd.auth.userName</code> e <code translate="no">etcd.auth.password</code> (ou as variáveis de ambiente <code translate="no">etcd_auth_userName</code> e <code translate="no">etcd_auth_password</code>).</li>
<li>O etcd incorporado (<code translate="no">etcd.use.embed: true</code>) não suporta autenticação; o Milvus desativa automaticamente o <code translate="no">etcd.auth.enabled</code> com um registo de aviso quando o etcd incorporado está ativo.</li>
</ul>
<h2 id="Woodpecker-WAL-and-StreamingNode-issues" class="common-anchor-header">Problemas com o WAL do Woodpecker e o StreamingNode<button data-href="#Woodpecker-WAL-and-StreamingNode-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>O Milvus 3.x utiliza <a href="/docs/pt/woodpecker.md">o Woodpecker</a> como o seu registo de gravação antecipada (WAL) nativo da nuvem por predefinição e o <code translate="no">streamingNode</code> para servir leituras de adição e de fim de sequência. Consulte <a href="/docs/pt/mqtype-overview.md">a Visão Geral da Fila de Mensagens</a> e <a href="/docs/pt/configure_streamingnode.md">as Configurações relacionadas com o streamingNode</a> para obter detalhes sobre a arquitetura e os parâmetros.</p>
<h3 id="Woodpecker-local-storage-rejected-in-cluster-mode" class="common-anchor-header">Armazenamento local do Woodpecker rejeitado no modo de cluster<button data-href="#Woodpecker-local-storage-rejected-in-cluster-mode" class="anchor-icon" translate="no">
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
    </button></h3><p>As implementações distribuídas (em cluster) não podem partilhar um sistema de ficheiros local entre nós. Ao iniciar uma implementação em cluster com o ` <code translate="no">woodpecker.storage.type: local</code> `, ocorre um erro de pânico no arranque com a mensagem:</p>
<pre><code translate="no" class="language-text">woodpecker with local storage is not supported in cluster mode, set woodpecker.storage.forceLocalStorage to true to override
<button class="copy-code-btn"></button></code></pre>
<p>Para corrigir este erro:</p>
<ul>
<li>Defina « <code translate="no">woodpecker.storage.type: minio</code> » (predefinição, suportado pelo armazenamento de objetos S3/MinIO) ou « <code translate="no">woodpecker.storage.type: service</code> » (pods dedicados ao armazenamento de registos do Woodpecker) para implementações distribuídas.</li>
<li>Para implementações autónomas que utilizem <code translate="no">woodpecker.storage.type: local</code>, mantenha <code translate="no">woodpecker.storage.rootPath: default</code> (que remete para <code translate="no">&lt;localStorage.path&gt;/wp</code>) ou crie previamente qualquer diretório personalizado antes do arranque.</li>
</ul>
<h3 id="Woodpecker-write-timeouts-and-message-size-limits" class="common-anchor-header">Tempos de espera de gravação do Woodpecker e limites de tamanho das mensagens<button data-href="#Woodpecker-write-timeouts-and-message-size-limits" class="anchor-icon" translate="no">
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
    </button></h3><p>Se as gravações atingirem o tempo limite ou falharem durante o acréscimo ao WAL:</p>
<ul>
<li>Verifique os limites de group commit do lado do cliente: <code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code> (padrão <code translate="no">2000000</code> bytes / 2 MB) limita a carga útil total de um lote de adição ao WAL agrupado, e <code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code> (padrão <code translate="no">1000</code>) limita o número de adições que este pode conter. Um lote é enviado como uma única solicitação assim que qualquer um dos limites for atingido.</li>
<li>No modo de serviço, verifique o estado do pod do armazenamento de registos do Woodpecker, a acessibilidade do etcd (<code translate="no">woodpecker.meta.type: etcd</code>) e as definições de tempo limite do cliente (<code translate="no">woodpecker.client.segmentAppend.sendTimeout</code>, valor predefinido <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.selectNodesTimeout</code>, valor predefinido <code translate="no">2s</code>; <code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code>, valor predefinido <code translate="no">3</code>).</li>
<li>Verifique a pressão de compactação do logstore se o armazenamento aumentar ou se as compactações falharem (<code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code>, predefinição <code translate="no">300s</code>; <code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code>, predefinição <code translate="no">0.7</code>).</li>
</ul>
<h3 id="StreamingNode-connectivity-and-time-tick-stalls" class="common-anchor-header">Problemas de conectividade e paralisação dos intervalos de tempo do StreamingNode<button data-href="#StreamingNode-connectivity-and-time-tick-stalls" class="anchor-icon" translate="no">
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
    </button></h3><p>Erros como o código <code translate="no">11</code> (<code translate="no">time tick long delay</code>) ou <code translate="no">505</code> (<code translate="no">channel tsafe stalled</code>) indicam que um <code translate="no">streamingNode</code> não consegue acrescentar dados ao WAL nem avançar os carimbos de data/hora do canal:</p>
<ol>
<li>Verifique os registos do pod « <code translate="no">streamingNode</code> » e confirme se a porta <code translate="no">22222</code> (<code translate="no">streamingNode.port</code>) está acessível a partir dos pods «Proxy» e «QueryNode».</li>
<li>Verifique se os limites das mensagens gRPC (<code translate="no">streamingNode.grpc.serverMaxRecvSize</code> e <code translate="no">streamingNode.grpc.serverMaxSendSize</code>, ambos com o valor predefinido de <code translate="no">268435456</code> bytes / 256 MiB) correspondem à sua carga de trabalho e às definições do Proxy.</li>
<li>Verifique o estado do equilibrador WAL nos registos e analise os parâmetros de <code translate="no">streaming.walBalancer.*</code> (consulte <a href="/docs/pt/configure_streaming.md">as configurações relacionadas com o streaming</a>).</li>
</ol>
<h2 id="Memory-OOM-and-mmap-tuning" class="common-anchor-header">Ajuste de memória, OOM e mmap<button data-href="#Memory-OOM-and-mmap-tuning" class="anchor-icon" translate="no">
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
    </button></h2><p>As interrupções por falta de memória (<code translate="no">OOMKilled</code> no Kubernetes), o código de erro <code translate="no">3</code> (<code translate="no">memory limit exceeded</code>) ou o código de erro <code translate="no">605</code> (<code translate="no">segment request resource failed</code>) ocorrem quando as coleções carregadas excedem a RAM disponível no QueryNode ou no DataNode.</p>
<h3 id="Enable-memory-mapping-mmap" class="common-anchor-header">Ativar o mapeamento de memória (mmap)<button data-href="#Enable-memory-mapping-mmap" class="anchor-icon" translate="no">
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
    </button></h3><p>No Milvus 3.0, <code translate="no">queryNode.mmap.vectorField</code> e <code translate="no">queryNode.mmap.jsonShredding</code> têm como valor predefinido <code translate="no">true</code>, enquanto <code translate="no">queryNode.mmap.vectorIndex</code>, <code translate="no">queryNode.mmap.scalarField</code>, <code translate="no">queryNode.mmap.scalarIndex</code> e <code translate="no">queryNode.mmap.growingMmapEnabled</code> têm como valor predefinido <code translate="no">false</code> (consulte <a href="/docs/pt/configure_querynode.md">«Configurações relacionadas com o queryNode»</a> e <a href="/docs/pt/mmap.md">«Utilizar mmap»</a>).</p>
<p>Para reduzir o consumo de RAM do QueryNode:</p>
<ul>
<li>Ative o mmap para tipos de dados adicionais em <code translate="no">milvus.yaml</code> (ou por coleção/campo através das propriedades da coleção):
<ul>
<li><code translate="no">queryNode.mmap.vectorIndex: true</code></li>
<li><code translate="no">queryNode.mmap.scalarField: true</code></li>
<li><code translate="no">queryNode.mmap.scalarIndex: true</code></li>
<li><code translate="no">queryNode.mmap.growingMmapEnabled: true</code> (reduz a RAM do segmento em crescimento, à custa de uma maior latência de consulta em dados não selados)</li>
</ul></li>
<li>Monitorize a capacidade do disco local nos QueryNodes quando o mmap estiver ativado: <code translate="no">queryNode.maxDiskUsagePercentage</code> tem como valor predefinido <code translate="no">95</code> e <code translate="no">queryNode.mmap.maxDiskUsagePercentageForMmapAlloc</code> tem como valor predefinido <code translate="no">50</code>.</li>
</ul>
<h3 id="Quota-and-memory-protection-rejections" class="common-anchor-header">Rejeições por quota e proteção de memória<button data-href="#Quota-and-memory-protection-rejections" class="anchor-icon" translate="no">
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
    </button></h3><p>No Milvus 3.0, <code translate="no">quotaAndLimits.enabled</code> e <code translate="no">quotaAndLimits.limitWriting.memProtection.enabled</code> têm como valor predefinido <code translate="no">true</code> (consulte <a href="/docs/pt/configure_quotaandlimits.md">as configurações relacionadas com quotaAndLimits</a>):</p>
<ul>
<li>As gravações são limitadas quando a utilização de memória do DataNode ou do QueryNode excede <code translate="no">0.85</code> (<code translate="no">dataNodeMemoryLowWaterLevel</code> / <code translate="no">queryNodeMemoryLowWaterLevel</code>) e rejeitadas com o código <code translate="no">3</code> ou <code translate="no">9</code> acima de <code translate="no">0.95</code> (<code translate="no">dataNodeMemoryHighWaterLevel</code> / <code translate="no">queryNodeMemoryHighWaterLevel</code>).</li>
<li>Os pedidos de inserção ou upsert únicos com tamanho superior a <code translate="no">quotaAndLimits.limits.maxInsertSize</code> (valor por defeito <code translate="no">-1</code>, o que significa que não há limite de tamanho; consulte <a href="/docs/pt/configure_quotaandlimits.md">as configurações relacionadas com quotaAndLimits</a>) ou <code translate="no">proxy.grpc.serverMaxRecvSize</code> (valor por defeito <code translate="no">134217728</code> bytes / 128 MiB; consulte <a href="/docs/pt/configure_proxy.md">as configurações relacionadas com o proxy</a>) são rejeitados. Nas implementações padrão do Milvus 3.0, <code translate="no">proxy.grpc.serverMaxRecvSize</code> é o limite efetivo por pedido. Divida os uploads de grande dimensão em lotes mais pequenos ou utilize a importação em massa.</li>
</ul>
<h2 id="Authentication-and-RBAC-issues" class="common-anchor-header">Problemas de autenticação e RBAC<button data-href="#Authentication-and-RBAC-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Consulte <a href="/docs/pt/authenticate.md">«Autenticar o acesso do utilizador</a> » e <a href="/docs/pt/rbac.md">«Ativar o RBAC»</a> para obter detalhes sobre a configuração.</p>
<ul>
<li><strong>Os pedidos do cliente falham com o código « <code translate="no">1400</code> » (<code translate="no">not authenticated</code>) ou « <code translate="no">1800</code> » (<code translate="no">user hasn't authenticated</code>):</strong> Quando « <code translate="no">common.security.authorizationEnabled</code> » for « <code translate="no">true</code> » (padrão <code translate="no">false</code>; consulte <a href="/docs/pt/configure_common.md">as configurações relacionadas com «common»</a>), forneça um « <code translate="no">token</code> » válido (<code translate="no">&quot;&lt;user&gt;:&lt;password&gt;&quot;</code>) ao inicializar « <code translate="no">MilvusClient</code> ». A palavra-passe de root incorporada tem como valor predefinido « <code translate="no">common.security.defaultRootPassword</code> » (<code translate="no">Milvus</code>) até ser alterada.</li>
<li><strong>Os pedidos do cliente falham com o código <code translate="no">1401</code> (<code translate="no">privilege not permitted</code>):</strong> Verifique se foi atribuída ao utilizador uma função com os privilégios necessários para o cluster, a base de dados ou a coleção. Verifique <code translate="no">common.security.enablePublicPrivilege</code> (por predefinição <code translate="no">true</code>) se estiver a utilizar concessões de funções públicas.</li>
<li><strong>Os pontos de extremidade de gestão na porta <code translate="no">9091</code> devolvem <code translate="no">401</code> ou <code translate="no">403</code>:</strong> Quando <code translate="no">common.security.adminAuthEnabled</code> é <code translate="no">true</code> (padrão <code translate="no">false</code>), <code translate="no">/management/*</code>, <code translate="no">/log/level</code>, <code translate="no">/eventlog</code>, <code translate="no">/debug/pprof/*</code> e a consola web exigem autenticação HTTP Basic como <code translate="no">root</code>, e os pedidos sem os cabeçalhos <code translate="no">Origin</code> ou Fetch Metadata devem incluir <code translate="no">X-Milvus-Admin-Request: true</code>.</li>
</ul>
<h2 id="Runtime-issues" class="common-anchor-header">Problemas de execução<button data-href="#Runtime-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Os erros que ocorrem durante a execução podem causar um desempenho reduzido nas consultas ou a interrupção do serviço. Antes de efetuar alterações no cluster:</p>
<ol>
<li>Verifique a compatibilidade de versões entre o servidor Milvus e o seu cliente SDK.</li>
<li>Verifique o estado do cluster e dos componentes utilizando <a href="/docs/pt/milvus-webui.md">a interface Web do Milvus</a> ou <a href="/docs/pt/birdwatcher_overview.md">o Birdwatcher</a>.</li>
<li>Inspecione os registos do coordenador e dos trabalhadores para detetar erros de nó offline (<code translate="no">902</code>), canal indisponível (<code translate="no">503</code>) ou limite de disco (<code translate="no">7</code>).</li>
</ol>
<h2 id="API-issues" class="common-anchor-header">Problemas com a API<button data-href="#API-issues" class="anchor-icon" translate="no">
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
    </button></h2><p>Os erros de API ocorrem durante chamadas RPC ou RESTful entre o seu cliente e o Milvus Proxy e são devolvidos de forma síncrona ou assíncrona.</p>
<p>Em <code translate="no">pymilvus</code>, <code translate="no">MilvusException</code> expõe três campos diretamente do servidor <code translate="no">Status</code>:</p>
<ul>
<li><code translate="no">e.code</code>: código numérico de erro do Milvus (consulte <a href="#common-error-codes">Códigos de erro comuns</a>).</li>
<li><code translate="no">e.is_input_error</code>: <code translate="no">True</code> quando o servidor classificou a falha como entrada inválida do chamador (corrija o pedido em vez de repetir a tentativa).</li>
<li><code translate="no">e.retriable</code>: <code translate="no">True</code> quando a repetição da mesma solicitação com backoff pode ser bem-sucedida.</li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusException

<span class="hljs-keyword">try</span>:
    res = client.search(...)
<span class="hljs-keyword">except</span> MilvusException <span class="hljs-keyword">as</span> e:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;code=<span class="hljs-subst">{e.code}</span>, input_error=<span class="hljs-subst">{e.is_input_error}</span>, retriable=<span class="hljs-subst">{e.retriable}</span>, msg=<span class="hljs-subst">{e.message}</span>&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h2 id="etcd-crash-issues" class="common-anchor-header">Problemas de falha do etcd<button data-href="#etcd-crash-issues" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="1-etcd-pod-pending" class="common-anchor-header">1. Pod do etcd em espera<button data-href="#1-etcd-pod-pending" class="anchor-icon" translate="no">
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
    </button></h3><p>O cluster etcd utiliza um PVC por predefinição. Certifique-se de que um <code translate="no">StorageClass</code> válido está pré-configurado no seu cluster Kubernetes e que os volumes podem ser ligados.</p>
<h3 id="2-etcd-pod-crash" class="common-anchor-header">2. Falha do pod do etcd<button data-href="#2-etcd-pod-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Quando um pod do etcd falhar com o erro « <code translate="no">Error: bad member ID arg (strconv.ParseUint: parsing &quot;&quot;: invalid syntax), expecting ID in Hex</code> », inicie sessão no pod e elimine o ficheiro « <code translate="no">/bitnami/etcd/data/member_id</code> ».</p>
<h3 id="3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="common-anchor-header">3. Vários pods continuam a falhar enquanto o <code translate="no">etcd-0</code> ainda está a funcionar<button data-href="#3-Multiple-pods-keep-crashing-while-etcd-0-is-still-running" class="anchor-icon" translate="no">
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
    </button></h3><p>Execute os seguintes comandos se vários pods do etcd continuarem a falhar enquanto o <code translate="no">etcd-0</code> permanecer em bom estado:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Delete the PVCs for etcd-1 and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=3
<button class="copy-code-btn"></button></code></pre>
<h3 id="4-All-pods-crash" class="common-anchor-header">4. Todos os pods falham<button data-href="#4-All-pods-crash" class="anchor-icon" translate="no">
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
    </button></h3><p>Quando todos os pods do etcd falham, copie o ficheiro <code translate="no">/bitnami/etcd/data/member/snap/db</code> e utilize <a href="https://github.com/etcd-io/bbolt"><code translate="no">bbolt</code></a> para inspecionar e fazer uma cópia de segurança da base de dados.</p>
<p>Todos os metadados do Milvus estão armazenados no bucket <code translate="no">key</code>. Faça uma cópia de segurança dos dados neste bucket (não é necessário fazer cópia de segurança das chaves com o prefixo <code translate="no">by-dev/meta/session</code> ) e reinicie o StatefulSet:</p>
<pre><code translate="no" class="language-bash">kubectl scale sts &lt;etcd-sts&gt; --replicas=0
<span class="hljs-comment"># Delete the PVCs for etcd-0, etcd-1, and etcd-2</span>
kubectl scale sts &lt;etcd-sts&gt; --replicas=1
<span class="hljs-comment"># Restore the backed-up key bucket data before scaling back up</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="MinIO-and-object-storage-connectivity" class="common-anchor-header">MinIO e conectividade com o armazenamento de objetos<button data-href="#MinIO-and-object-storage-connectivity" class="anchor-icon" translate="no">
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
    </button></h2><p>Os erros de armazenamento de objetos surgem normalmente como os códigos <code translate="no">1001</code> (<code translate="no">IO failed</code>), <code translate="no">1005</code> (<code translate="no">permission denied</code>), <code translate="no">1006</code> (<code translate="no">bucket not found</code>) ou <code translate="no">1007</code> (<code translate="no">invalid credentials</code>). Verifique as seguintes definições em <code translate="no">milvus.yaml</code> (consulte <a href="/docs/pt/configure_minio.md">as configurações relacionadas com o MinIO</a>):</p>
<ul>
<li><strong><code translate="no">minio.address</code> e <code translate="no">minio.port</code>:</strong> <code translate="no">minio.address</code> tem como valor predefinido <code translate="no">localhost:9000</code> (substituído pela variável de ambiente <code translate="no">MINIO_ADDRESS</code> ). Verifique a resolução de DNS e a acessibilidade da porta a partir de todos os pods DataNode, QueryNode e StreamingNode.</li>
<li><strong>Credenciais e IAM:</strong> Verifique <code translate="no">minio.accessKeyID</code> / <code translate="no">minio.secretAccessKey</code> (ou <code translate="no">MINIO_ACCESS_KEY_ID</code> / <code translate="no">MINIO_SECRET_ACCESS_KEY</code>), ou defina <code translate="no">minio.useIAM: true</code> com o <code translate="no">minio.cloudProvider</code> correspondente (<code translate="no">aws</code>, <code translate="no">gcp</code> ou <code translate="no">aliyun</code>).</li>
<li><strong>TLS e bucket:</strong> Confirme se <code translate="no">minio.useSSL</code> (padrão <code translate="no">false</code>) e <code translate="no">minio.ssl.tlsCACert</code> correspondem ao seu ponto de extremidade do armazenamento de objetos e verifique se <code translate="no">minio.bucketName</code> (padrão <code translate="no">a-bucket</code>) existe e se é gravável pelas credenciais configuradas.</li>
<li><strong>Tempos de espera:</strong> Se os uploads de segmentos grandes ou as chamadas <code translate="no">ListObjects</code> atingirem o tempo de espera em condições de alta latência, verifique <code translate="no">minio.requestTimeoutMs</code> (padrão <code translate="no">10000</code> ms).</li>
</ul>
<h2 id="Common-error-codes" class="common-anchor-header">Códigos de erro comuns<button data-href="#Common-error-codes" class="anchor-icon" translate="no">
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
    </button></h2><p>A tabela abaixo lista os códigos de erro do servidor Milvus 3.0 mais frequentes, verificados em <code translate="no">pkg/util/merr/errors.go</code>. Utilize <code translate="no">retriable</code> e <code translate="no">is_input_error</code> para decidir se deve tentar novamente com um intervalo de espera ou corrigir o pedido/configuração:</p>
<table>
<thead>
<tr><th style="text-align:right">Código</th><th>Nome do erro</th><th style="text-align:center">Repetível</th><th>Causa e ação recomendada</th></tr>
</thead>
<tbody>
<tr><td style="text-align:right"><code translate="no">0</code></td><td><code translate="no">Success</code></td><td style="text-align:center">Não</td><td>Operação concluída com sucesso.</td></tr>
<tr><td style="text-align:right"><code translate="no">1</code></td><td><code translate="no">ErrServiceNotReady</code></td><td style="text-align:center">Sim</td><td>O serviço ainda está a ser inicializado; aguarde as verificações de disponibilidade e tente novamente.</td></tr>
<tr><td style="text-align:right"><code translate="no">2</code></td><td><code translate="no">ErrServiceUnavailable</code></td><td style="text-align:center">Sim</td><td>O componente de destino está temporariamente inacessível; verifique o estado do pod e tente novamente.</td></tr>
<tr><td style="text-align:right"><code translate="no">3</code></td><td><code translate="no">ErrServiceMemoryLimitExceeded</code></td><td style="text-align:center">Não</td><td>Limite de memória excedido no DataNode ou no QueryNode; ative o mmap, liberte coleções não utilizadas ou aumente a memória.</td></tr>
<tr><td style="text-align:right"><code translate="no">4</code></td><td><code translate="no">ErrServiceTooManyRequests</code></td><td style="text-align:center">Sim</td><td>A fila de pedidos simultâneos está cheia; aplique um backoff do cliente ou aumente o número de réplicas do Proxy/QueryNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">7</code></td><td><code translate="no">ErrServiceDiskLimitExceeded</code></td><td style="text-align:center">Não</td><td>Quota de disco ou limite do disco local excedido; verifique o espaço em <code translate="no">quotaAndLimits.limitWriting.diskProtection.*</code> e no volume local.</td></tr>
<tr><td style="text-align:right"><code translate="no">8</code></td><td><code translate="no">ErrServiceRateLimit</code></td><td style="text-align:center">Sim</td><td>Pedido limitado pelo limitador de quota/taxa; reduza a frequência e verifique as definições de <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">9</code></td><td><code translate="no">ErrServiceQuotaExceeded</code></td><td style="text-align:center">Não</td><td>Alcançou-se a quota rígida ou o limite de recusa forçada (por exemplo, limite máximo de memória ou quota de disco); verifique <code translate="no">quotaAndLimits.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">11</code></td><td><code translate="no">ErrServiceTimeTickLongDelay</code></td><td style="text-align:center">Não</td><td>O atraso do intervalo de tempo do WAL excedeu o valor definido em <code translate="no">quotaAndLimits.limitWriting.ttProtection.maxTimeTickDelay</code> (padrão: <code translate="no">1200</code> s); verifique o estado do Woodpecker/MQ e do StreamingNode.</td></tr>
<tr><td style="text-align:right"><code translate="no">12</code></td><td><code translate="no">ErrServiceResourceInsufficient</code></td><td style="text-align:center">Sim</td><td>Recursos do cluster insuficientes para a operação solicitada; aumente a capacidade dos nós de trabalho ou tente novamente após a redução da carga.</td></tr>
<tr><td style="text-align:right"><code translate="no">100</code></td><td><code translate="no">ErrCollectionNotFound</code></td><td style="text-align:center">Não</td><td>A coleção não existe na base de dados selecionada; verifique os nomes da coleção e da base de dados.</td></tr>
<tr><td style="text-align:right"><code translate="no">101</code></td><td><code translate="no">ErrCollectionNotLoaded</code></td><td style="text-align:center">Não</td><td>A coleção não está carregada na memória; chame <code translate="no">load_collection()</code> antes de pesquisar ou efetuar uma consulta.</td></tr>
<tr><td style="text-align:right"><code translate="no">102</code></td><td><code translate="no">ErrCollectionNumLimitExceeded</code></td><td style="text-align:center">Não</td><td>Limite de contagem de coleções excedido; elimine as coleções não utilizadas ou ajuste os limites.</td></tr>
<tr><td style="text-align:right"><code translate="no">103</code></td><td><code translate="no">ErrCollectionNotFullyLoaded</code></td><td style="text-align:center">Sim</td><td>O carregamento da coleção ainda está em curso ou parcialmente prejudicado; aguarde a conclusão do carregamento e tente novamente.</td></tr>
<tr><td style="text-align:right"><code translate="no">105</code></td><td><code translate="no">ErrCollectionIllegalSchema</code></td><td style="text-align:center">Não</td><td>Definição de esquema inválida (por exemplo, excedendo <code translate="no">proxy.maxFieldNum</code> default <code translate="no">256</code> ou <code translate="no">proxy.maxVectorFieldNum</code> default <code translate="no">10</code>).</td></tr>
<tr><td style="text-align:right"><code translate="no">109</code></td><td><code translate="no">ErrCollectionSchemaMismatch</code></td><td style="text-align:center">Não</td><td>Os dados de entrada não correspondem ao esquema da recolha; alinhe os nomes dos campos, os tipos e as dimensões.</td></tr>
<tr><td style="text-align:right"><code translate="no">200</code></td><td><code translate="no">ErrPartitionNotFound</code></td><td style="text-align:center">Não</td><td>A partição não existe na coleção; verifique o nome da partição.</td></tr>
<tr><td style="text-align:right"><code translate="no">300</code></td><td><code translate="no">ErrResourceGroupNotFound</code></td><td style="text-align:center">Não</td><td>O grupo de recursos especificado não existe; crie-o ou verifique o nome.</td></tr>
<tr><td style="text-align:right"><code translate="no">503</code></td><td><code translate="no">ErrChannelNotAvailable</code></td><td style="text-align:center">Não</td><td>O canal não está disponível no StreamingNode/QueryNode; verifique o estado do StreamingNode e do WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">505</code></td><td><code translate="no">ErrChannelTSafeStalled</code></td><td style="text-align:center">Sim</td><td>O canal <code translate="no">tSafe</code> deixou de avançar; verifique o atraso no consumo do StreamingNode e do WAL.</td></tr>
<tr><td style="text-align:right"><code translate="no">604</code></td><td><code translate="no">ErrSegmentLoadFailed</code></td><td style="text-align:center">Não</td><td>O QueryNode não conseguiu carregar um segmento; verifique os registos do QueryNode para detetar erros de corrupção no armazenamento de objetos ou nos índices.</td></tr>
<tr><td style="text-align:right"><code translate="no">605</code></td><td><code translate="no">ErrSegmentRequestResourceFailed</code></td><td style="text-align:center">Não</td><td>O QueryNode não dispunha de recursos de memória, disco ou GPU suficientes para carregar um segmento; ative o mmap ou aumente a capacidade.</td></tr>
<tr><td style="text-align:right"><code translate="no">700</code></td><td><code translate="no">ErrIndexNotFound</code></td><td style="text-align:center">Não</td><td>O índice solicitado não existe; crie o índice antes de o carregar ou descrever.</td></tr>
<tr><td style="text-align:right"><code translate="no">800</code></td><td><code translate="no">ErrDatabaseNotFound</code></td><td style="text-align:center">Não</td><td>A base de dados de destino não existe; verifique <code translate="no">db_name</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">902</code></td><td><code translate="no">ErrNodeOffline</code></td><td style="text-align:center">Não</td><td>O nó de trabalho ficou offline; verifique os reinícios do pod, os eventos OOM e o estado da sessão do etcd.</td></tr>
<tr><td style="text-align:right"><code translate="no">1001</code></td><td><code translate="no">ErrIoFailed</code></td><td style="text-align:center">Não</td><td>Falha de E/S no armazenamento de objetos; verifique a conectividade do MinIO/S3 e a configuração de <code translate="no">minio.*</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1005</code></td><td><code translate="no">ErrIoPermissionDenied</code></td><td style="text-align:center">Não</td><td>Acesso negado ao armazenamento de objetos; verifique a política do bucket, a função IAM ou as credenciais.</td></tr>
<tr><td style="text-align:right"><code translate="no">1006</code></td><td><code translate="no">ErrIoBucketNotFound</code></td><td style="text-align:center">Não</td><td>O « <code translate="no">minio.bucketName</code> » configurado não existe; crie o bucket ou corrija <code translate="no">minio.bucketName</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1007</code></td><td><code translate="no">ErrIoInvalidCredentials</code></td><td style="text-align:center">Não</td><td>O armazenamento de objetos rejeitou as credenciais; verifique <code translate="no">minio.accessKeyID</code> e <code translate="no">minio.secretAccessKey</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1012</code></td><td><code translate="no">ErrIoEntityTooLarge</code></td><td style="text-align:center">Não</td><td>Uma única carga excede os limites de armazenamento/pedido; reduza o tamanho do lote.</td></tr>
<tr><td style="text-align:right"><code translate="no">1100</code></td><td><code translate="no">ErrParameterInvalid</code></td><td style="text-align:center">Não</td><td>Um ou mais parâmetros da solicitação são inválidos; verifique a mensagem de erro para identificar o campo em questão.</td></tr>
<tr><td style="text-align:right"><code translate="no">1101</code></td><td><code translate="no">ErrParameterMissing</code></td><td style="text-align:center">Não</td><td>Falta um parâmetro de pedido obrigatório.</td></tr>
<tr><td style="text-align:right"><code translate="no">1102</code></td><td><code translate="no">ErrParameterTooLarge</code></td><td style="text-align:center">Não</td><td>A solicitação ou o lote excede um limite de tamanho (como <code translate="no">quotaAndLimits.limits.maxInsertSize</code>, valor predefinido <code translate="no">-1</code> para sem limite, ou <code translate="no">proxy.grpc.serverMaxRecvSize</code>, valor predefinido 128 MiB); divida a solicitação em lotes mais pequenos.</td></tr>
<tr><td style="text-align:right"><code translate="no">1400</code></td><td><code translate="no">ErrPrivilegeNotAuthenticated</code></td><td style="text-align:center">Não</td><td>O cliente não está autenticado; forneça credenciais válidas de <code translate="no">token</code>.</td></tr>
<tr><td style="text-align:right"><code translate="no">1401</code></td><td><code translate="no">ErrPrivilegeNotPermitted</code></td><td style="text-align:center">Não</td><td>O utilizador autenticado não possui o privilégio RBAC necessário para esta operação.</td></tr>
<tr><td style="text-align:right"><code translate="no">1700</code></td><td><code translate="no">ErrFieldNotFound</code></td><td style="text-align:center">Não</td><td>O campo referido não existe no esquema da coleção.</td></tr>
<tr><td style="text-align:right"><code translate="no">1800</code></td><td><code translate="no">ErrNeedAuthenticate</code></td><td style="text-align:center">Não</td><td>A solicitação da API RESTful não contém credenciais de autenticação válidas.</td></tr>
<tr><td style="text-align:right"><code translate="no">2100</code></td><td><code translate="no">ErrImportFailed</code></td><td style="text-align:center">Não</td><td>A importação em massa falhou devido a ficheiros de entrada malformados ou incompatibilidade de esquemas; verifique os detalhes da tarefa de importação.</td></tr>
<tr><td style="text-align:right"><code translate="no">2101</code></td><td><code translate="no">ErrImportSysFailed</code></td><td style="text-align:center">Não</td><td>Falha na orquestração da importação em massa do lado do servidor ou no armazenamento; verifique os registos do DataCoord/DataNode e o estado do armazenamento de objetos.</td></tr>
<tr><td style="text-align:right"><code translate="no">2400</code></td><td><code translate="no">ErrFunctionFailed</code></td><td style="text-align:center">Não</td><td>Falha no executor de funções integrado ou externo (BM25, incorporação, reclassificação, analisador ou PyUDF); verifique as credenciais e os registos do fornecedor da função.</td></tr>
<tr><td style="text-align:right"><code translate="no">10000</code></td><td><code translate="no">CanceledCode</code></td><td style="text-align:center">Não</td><td>O contexto da solicitação foi cancelado pelo cliente ou pelo proxy a montante.</td></tr>
<tr><td style="text-align:right"><code translate="no">10001</code></td><td><code translate="no">TimeoutCode</code></td><td style="text-align:center">Não</td><td>A solicitação excedeu o seu prazo (<code translate="no">context.DeadlineExceeded</code>); aumente o tempo de espera do cliente ou investigue a latência do servidor antes de tentar novamente.</td></tr>
</tbody>
</table>
<h2 id="Get-additional-help" class="common-anchor-header">Obter ajuda adicional<button data-href="#Get-additional-help" class="anchor-icon" translate="no">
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
    </button></h2><p>Se ainda precisar de ajuda para resolver um problema:</p>
<ul>
<li>Junte-se ao <a href="https://discord.com/invite/8uyFbECzPX">canal do Milvus no Discord</a> para perguntar à comunidade e à equipa do Milvus.</li>
<li><a href="https://github.com/milvus-io/milvus/issues/new/choose">Registe um problema</a> no GitHub indicando a sua versão do Milvus, o modo de implementação, o código de erro e os registos relevantes.</li>
</ul>
