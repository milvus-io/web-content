---
id: manage-file-resources.md
title: Gestione delle risorse file
summary: >-
  Registra e gestisci i file di dizionario esterni che gli analizzatori di testo
  di Milvus possono caricare in fase di esecuzione.
---
<h1 id="Manage-File-Resources" class="common-anchor-header">Gestione delle risorse file<button data-href="#Manage-File-Resources" class="anchor-icon" translate="no">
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
    </button></h1><p>Una <strong>risorsa file</strong> è un riferimento registrato sul server a un file di dizionario esterno che gli analizzatori di testo utilizzano in fase di esecuzione. In Milvus 3.0, quattro componenti di analisi possono caricare i propri dizionari da una risorsa file anziché da un array inline:</p>
<table>
   <tr>
     <th><p><strong>Componente di analisi</strong></p></th>
     <th><p><strong>Parametro che accetta una risorsa file</strong></p></th>
   </tr>
   <tr>
     <td><p><a href="/docs/it/jieba-tokenizer.md">Tokenizzatore Jieba</a></p></td>
     <td><p><code translate="no">extra_dict_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/it/stop-filter.md">Filtro di stop</a></p></td>
     <td><p><code translate="no">stop_words_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/it/decompounder-filter.md">Filtro di scomposizione</a></p></td>
     <td><p><code translate="no">word_list_file</code></p></td>
   </tr>
   <tr>
     <td><p><a href="/docs/it/synonym-filter.md">Filtro dei sinonimi</a></p></td>
     <td><p><code translate="no">synonyms_file</code></p></td>
   </tr>
</table>
<p>Le risorse di file risolvono due problemi pratici legati agli array di dizionari in linea:</p>
<ul>
<li><p>I dizionari reali sono di grandi dimensioni. Un vocabolario cinese Jieba può contenere decine di migliaia di righe; le tabelle dei sinonimi contengono in genere migliaia di regole. Inserirle direttamente nella configurazione dell’analizzatore non è pratico.</p></li>
<li><p>Lo stesso dizionario viene solitamente condiviso tra le diverse raccolte. Registrarlo una sola volta, per poi farvi riferimento per nome, mantiene gli schemi di dimensioni ridotte e rende gli aggiornamenti del dizionario un'operazione singola.</p></li>
</ul>
<h2 id="File-resource-types" class="common-anchor-header">Tipi di risorse file<button data-href="#File-resource-types" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus supporta due tipi di risorse file con responsabilità di gestione diverse:</p>
<table>
   <tr>
     <th><p><strong>Tipo</strong></p></th>
     <th><p><strong>Dove si trova il file</strong></p></th>
     <th><p><strong>Chi gestisce il file</strong></p></th>
     <th><p><strong>Fit</strong></p></th>
   </tr>
   <tr>
     <td><p><strong>Remoto</strong></p></td>
     <td><p>Nell'archivio oggetti (MinIO / S3 / GCS / Azure) che il cluster Milvus è già configurato per utilizzare</p></td>
     <td><p>Milvus, tramite le API client <code translate="no">add_file_resource</code> / <code translate="no">remove_file_resource</code> / <code translate="no">list_file_resources</code> </p></td>
     <td><p>Consigliato per la maggior parte delle implementazioni.</p></td>
   </tr>
   <tr>
     <td><p><strong>Locale</strong></p></td>
     <td><p>Allo stesso percorso assoluto sul filesystem locale di ogni componente Milvus (DataNode, QueryNode, StreamingNode)</p></td>
     <td><p>È necessario montare il file autonomamente, ad esempio tramite un volume Kubernetes</p></td>
     <td><p>Scenari open-source / self-hosted in cui si preferisce gestire i file di dizionario al di fuori di Milvus.</p></td>
   </tr>
</table>
<p>Il resto di questa pagina illustra entrambi i tipi, iniziando da quello remoto, più comune.</p>
<h2 id="Allowed-directories-and-size-limits" class="common-anchor-header">Directory consentite e limiti di dimensione<button data-href="#Allowed-directories-and-size-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.8 introduce dei limiti di ammissione che si applicano alle risorse <strong>di nuova creazione</strong> e ai dizionari degli analizzatori:</p>
<table>
   <tr>
     <th><p><strong>Cosa si sta inserendo</strong></p></th>
     <th><p><strong>Dove deve essere collocato per impostazione predefinita</strong></p></th>
     <th><p><strong>Configurato da</strong></p></th>
   </tr>
   <tr>
     <td><p>Risorse file remote (oggetti registrati)</p></td>
     <td><p>Chiavi oggetto che iniziano con <code translate="no">&lt;minio.rootPath&gt;/file_resource/</code> — ad es. <code translate="no">file/file_resource/chinese_terms.txt</code></p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (prefisso completo della chiave dell’oggetto; se vuoto, viene utilizzata la radice di archiviazione più <code translate="no">file_resource</code>; è necessario un riavvio)</p></td>
   </tr>
   <tr>
     <td><p>Risorse file nelle distribuzioni su disco locale</p></td>
     <td><p>Percorsi assoluti sotto <code translate="no">&lt;localStorage.path&gt;/file_resource</code> ( <code translate="no">/var/lib/milvus/data/file_resource</code> predefinito)</p></td>
     <td><p><code translate="no">common.fileResource.allowedPath</code> (directory assoluta; i percorsi delle richieste locali possono essere relativi ad essa)</p></td>
   </tr>
   <tr>
     <td><p>Dizionari dell’analizzatore locale (<code translate="no">"type": "local"</code>)</p></td>
     <td><p>Percorsi in <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (impostazione predefinita <code translate="no">/var/lib/milvus/data/analyzer</code>)</p></td>
     <td><p><code translate="no">function.analyzer.local_resource_path</code> (directory assoluta; i percorsi relativi dei dizionari vengono aggiunti ad essa; è necessario un riavvio)</p></td>
   </tr>
</table>
<p>Limiti di dimensione, entrambi impostati di default a <strong>64 MiB</strong>:</p>
<ul>
<li>Risorse file registrate: <code translate="no">common.fileResource.maxFileSize</code> (impostazione predefinita <code translate="no">64m</code>). Milvus legge l’oggetto durante <code translate="no">add_file_resource</code> e rifiuta i file più grandi.</li>
<li>Dizionari dell’analizzatore: <code translate="no">function.analyzer.max_dict_size</code> (impostazione predefinita <code translate="no">67108864</code> byte), applicati quando un analizzatore nuovo o modificato carica il proprio dizionario.</li>
</ul>
<p>Regole di compatibilità: <strong>le registrazioni e gli schemi esistenti non vengono ricontrollati.</strong> Le risorse registrate prima che il limite fosse in vigore continuano a funzionare e i percorsi dei dizionari risolti al momento della creazione dello schema vengono mantenuti; pertanto, gli schemi creati in precedenza non vengono reindirizzati se in seguito si modificano le directory di base. Le modifiche a <code translate="no">common.fileResource.allowedPath</code>, <code translate="no">function.analyzer.local_resource_path</code> e <code translate="no">function.analyzer.max_dict_size</code> richiedono un riavvio.</p>
<h2 id="Prerequisites" class="common-anchor-header">Prerequisiti<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
<li><p>Per le risorse di file <strong>remote</strong>, la distribuzione di Milvus deve essere configurata con un archivio di oggetti. La maggior parte delle distribuzioni lo è già: controllare la sezione <code translate="no">minio:</code> del proprio <code translate="no">milvus.yaml</code> (o i valori equivalenti nel chart Helm). Prendere nota dei valori <code translate="no">bucketName</code> e <code translate="no">rootPath</code>; saranno necessari al momento della registrazione delle risorse di file. Le nuove registrazioni devono collocare l’oggetto sotto il prefisso consentito per la chiave dell’oggetto — per impostazione predefinita, la radice dello storage più <code translate="no">file_resource/</code> (vedere <a href="#allowed-directories-and-size-limits">Directory consentite e limiti di dimensione</a>).</p></li>
<li><p>Per le risorse di file <strong>locali</strong>, è necessario poter collocare i file su ogni pod/container Milvus allo stesso percorso assoluto. Il modo in cui farlo dipende dalla propria distribuzione (mount bind, volume supportato da ConfigMap, container init, ecc.).</p></li>
</ul>
<h2 id="Register-a-remote-file-resource" class="common-anchor-header">Registrazione di una risorsa file remota<button data-href="#Register-a-remote-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>La registrazione di una risorsa file remota prevede un flusso di lavoro in tre fasi: <strong>caricare</strong> il file nell’object storage, <strong>registrarlo</strong> in Milvus con un nome a scelta, quindi <strong>fare riferimento</strong> ad esso da qualsiasi analizzatore che ne abbia bisogno.</p>
<h3 id="Step-1-Upload-the-dictionary-file-to-object-storage" class="common-anchor-header">Fase 1. Caricare il file del dizionario nell’object storage<button data-href="#Step-1-Upload-the-dictionary-file-to-object-storage" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilizza i tuoi strumenti (<code translate="no">mc</code>, <code translate="no">aws s3 cp</code>, <code translate="no">boto3</code> o qualsiasi client compatibile con S3) per inserire il file nel bucket che Milvus è configurato per utilizzare.</p>
<p>Ad esempio, se <code translate="no">milvus.yaml</code> contiene:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">minio:</span>
  <span class="hljs-attr">bucketName:</span> <span class="hljs-string">milvus-bucket</span>
  <span class="hljs-attr">rootPath:</span> <span class="hljs-string">file</span>
<button class="copy-code-btn"></button></code></pre>
<p>Caricando un file denominato <code translate="no">chinese_terms.txt</code> nella sottodirectory predefinita <code translate="no">file_resource</code>, l’oggetto verrà collocato all’indirizzo <code translate="no">s3://milvus-bucket/file/file_resource/chinese_terms.txt</code>.</p>
<p>L’argomento <code translate="no">path</code> che passerete a <code translate="no">add_file_resource</code> nel Passo 2 è la <strong>chiave completa dell’oggetto, che include il prefisso rootPath e la directory <code translate="no">file_resource</code> </strong> — per l’esempio sopra, <code translate="no">path=&quot;file/file_resource/chinese_terms.txt&quot;</code>. Sono consentite sottodirectory annidate sotto il prefisso, ad esempio <code translate="no">file/file_resource/dicts/chinese_terms.txt</code>. Due errori da aspettarsi:</p>
<ul>
<li>Una chiave al di fuori del prefisso consentito (ad esempio, solo <code translate="no">&quot;file/chinese_terms.txt&quot;</code> o <code translate="no">&quot;chinese_terms.txt&quot;</code>) viene rifiutata con l’errore <code translate="no">file resource path is outside the configured directory</code>.</li>
<li>Una chiave all'interno del prefisso il cui oggetto non esiste viene rifiutata con l'errore <code translate="no">file resource path not exist</code> — caricare prima il file, quindi riprovare.</li>
</ul>
<h3 id="Step-2-Register-the-file-with-addfileresource" class="common-anchor-header">Passo 2. Registrare il file con <code translate="no">add_file_resource</code><button data-href="#Step-2-Register-the-file-with-addfileresource" class="anchor-icon" translate="no">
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
<p><code translate="no">add_file_resource</code> esegue la convalida in modo sincrono: la chiamata restituisce un risultato solo dopo che Milvus ha confermato che l’oggetto esiste all’indirizzo <code translate="no">path</code> nell’archivio oggetti configurato <strong>e</strong> che la sua dimensione non supera il limite (Milvus legge l’oggetto al momento della registrazione; il limite predefinito è di 64 MiB tramite <code translate="no">common.fileResource.maxFileSize</code>). Se l’oggetto non è presente, la chiamata genera un’eccezione di tipo <code translate="no">MilvusException(code=65535, &quot;file resource path not exist&quot;)</code>; se è troppo grande, la chiamata fallisce con un errore di tipo <code translate="no">size ... exceeds common.fileResource.maxFileSize</code> — ridurre le dimensioni del file o aumentare il limite prima di riprovare.</p>
<p>La chiamata è idempotente per una registrazione invariata: chiamare due volte ` <code translate="no">add_file_resource</code> ` con lo stesso ` <code translate="no">name</code> ` e ` <code translate="no">path</code> ` non crea duplicati, e una registrazione invariata non viene ricontrollata. La registrazione dello stesso ` <code translate="no">name</code> ` con un ` <code translate="no">path</code> ` diverso fallisce con ` <code translate="no">file resource &lt;name&gt; already exists</code> ` — rimuovere prima la risorsa se è necessario far puntare il nome a un altro file.</p>
<h3 id="Step-3-Reference-the-file-resource-from-an-analyzer" class="common-anchor-header">Passaggio 3. Fare riferimento alla risorsa file da un analizzatore<button data-href="#Step-3-Reference-the-file-resource-from-an-analyzer" class="anchor-icon" translate="no">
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
    </button></h3><p>Ogni volta che un parametro dell’analizzatore accetta un riferimento a un file (<code translate="no">extra_dict_file</code>, <code translate="no">stop_words_file</code>, <code translate="no">word_list_file</code>, <code translate="no">synonyms_file</code>), utilizzare la forma remota canonica:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;remote&quot;</span>,
    <span class="hljs-string">&quot;resource_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms&quot;</span>,    <span class="hljs-comment"># must match the name in add_file_resource</span>
    <span class="hljs-string">&quot;file_name&quot;</span>: <span class="hljs-string">&quot;chinese_terms.txt&quot;</span>,    <span class="hljs-comment"># filename only — Milvus uses this to identify the file inside the resource</span>
}
<button class="copy-code-btn"></button></code></pre>
<p>Tutti e quattro i parametri dell’analizzatore utilizzano la stessa struttura; differisce solo la chiave dell’analizzatore che li circonda. Per esempi concreti relativi a ciascun analizzatore, consultare il tokenizzatore Jieba, il filtro Stop, il filtro Decompounder e il filtro Sinonimi.</p>
<p>I nomi dei parametri sono <code translate="no">resource_name</code> e <code translate="no">file_name</code> — non <code translate="no">name</code> e <code translate="no">file</code>. L'uso di <code translate="no">name</code> / <code translate="no">file</code> (o <code translate="no">&quot;type&quot;: &quot;resource&quot;</code> al posto di <code translate="no">&quot;type&quot;: &quot;remote&quot;</code>) genera un'eccezione <code translate="no">MilvusException</code> al momento della creazione dell'analizzatore con un messaggio del tipo <code translate="no">resource name of remote file ... must be set</code>.</p>
<h2 id="List-file-resources" class="common-anchor-header">Elenco delle risorse dei file<button data-href="#List-file-resources" class="anchor-icon" translate="no">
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
<p><code translate="no">list_file_resources()</code> restituisce un elenco di oggetti <code translate="no">FileResourceInfo</code>, ciascuno con gli attributi <code translate="no">.name</code> e <code translate="no">.path</code>. Il cluster vuoto restituisce <code translate="no">[]</code>. Non esiste un'API <code translate="no">get</code> per singola risorsa; <code translate="no">list_file_resources</code> è l'unica API di lettura.</p>
<h2 id="Remove-a-file-resource" class="common-anchor-header">Rimuovere una risorsa file<button data-href="#Remove-a-file-resource" class="anchor-icon" translate="no">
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
<p><code translate="no">remove_file_resource</code> è idempotente: chiamarla per un nome che non esiste restituisce <code translate="no">None</code> senza generare un'eccezione.</p>
<p>Prima di rimuovere una risorsa file, eliminare o modificare eventuali collezioni le cui configurazioni dell’analizzatore fanno riferimento ad essa. Mantenere una risorsa file finché non vi sono più collezioni che dipendono da essa evita il rischio che le ricerche dell’analizzatore falliscano dopo che la risorsa è stata rimossa.</p>
<h2 id="Use-a-local-file-resource" class="common-anchor-header">Utilizzare una risorsa file locale<button data-href="#Use-a-local-file-resource" class="anchor-icon" translate="no">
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
    </button></h2><p>Una risorsa file <strong>locale</strong> punta direttamente a un percorso sul filesystem locale di ciascun componente di Milvus. Non è prevista alcuna chiamata ` <code translate="no">add_file_resource</code> `: Milvus non tiene traccia delle risorse locali. È necessario posizionare il file nello stesso percorso su ogni pod o container pertinente, quindi fare riferimento ad esso tramite il percorso:</p>
<pre><code translate="no" class="language-python">{
    <span class="hljs-string">&quot;type&quot;</span>: <span class="hljs-string">&quot;local&quot;</span>,
    <span class="hljs-string">&quot;path&quot;</span>: <span class="hljs-string">&quot;/var/lib/milvus/data/analyzer/chinese_terms.txt&quot;</span>,
}
<button class="copy-code-btn"></button></code></pre>
<p>I percorsi dei dizionari locali vengono risolti rispetto alla directory dei dizionari dell’analizzatore — <code translate="no">function.analyzer.local_resource_path</code>, per impostazione predefinita <code translate="no">&lt;localStorage.path&gt;/analyzer</code> (ovvero <code translate="no">/var/lib/milvus/data/analyzer</code>). A tale directory viene aggiunto un percorso <strong>relativo</strong> <code translate="no">path</code> e il percorso assoluto risolto viene memorizzato insieme allo schema, in modo che eventuali modifiche successive alla directory di base non comportino il reindirizzamento degli schemi già esistenti. Un percorso <strong>assoluto</strong> deve trovarsi all’interno di quella directory; i percorsi al di fuori di essa vengono rifiutati, così come quelli contenenti un collegamento simbolico (<code translate="no">file path is outside the configured directory or contains a symbolic link</code>). Il file stesso deve essere un file regolare e la sua dimensione è limitata da <code translate="no">function.analyzer.max_dict_size</code> (per impostazione predefinita 64 MiB) quando viene caricato da un analizzatore nuovo o modificato.</p>
<p>Si noti la distinzione tra le directory: i dizionari degli analizzatori locali risiedono in <code translate="no">&lt;localStorage.path&gt;/analyzer</code>, mentre la directory <code translate="no">&lt;localStorage.path&gt;/file_resource</code> descritta in <a href="#allowed-directories-and-size-limits">Directory consentite e limiti di dimensione</a> si applica alle risorse gestite tramite <code translate="no">add_file_resource</code> nelle distribuzioni su disco locale.</p>
<p>Le risorse di file locali sono valide solo nelle distribuzioni in cui si controllano i file system di DataNode, QueryNode e StreamingNode — in genere Milvus self-hosted su bare-metal o su un cluster Kubernetes in cui è possibile aggiungere un volume montato. Il file deve trovarsi esattamente nello stesso percorso assoluto su ogni componente; in caso contrario, alcuni nodi non riusciranno a caricare l’analizzatore.</p>
<p>Il file viene aperto al momento della prima creazione dell’analizzatore. Se in quel momento il percorso non esiste, la creazione dell’analizzatore fallisce con l’errore « <code translate="no">MilvusException(code=2000, &quot;IOError: No such file or directory&quot;)</code> ».</p>
<h2 id="Considerations" class="common-anchor-header">Considerazioni<button data-href="#Considerations" class="anchor-icon" translate="no">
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
<li><p><strong>La disponibilità a livello di cluster non è istantanea.</strong> Dopo il ritorno di ` <code translate="no">add_file_resource</code> `, Milvus sincronizza il file su ogni componente che ne ha bisogno. Durante questa breve finestra temporale, la creazione di una collezione che fa riferimento alla risorsa potrebbe non riuscire sui nodi che non hanno ancora effettuato la sincronizzazione. La soluzione tipica consiste nel riprovare la chiamata di creazione dopo alcuni secondi.</p></li>
<li><p><strong>Rimuovere solo quando nessuna raccolta dipende dalla risorsa.</strong> Eliminare o modificare qualsiasi raccolta la cui configurazione dell’analizzatore faccia riferimento alla risorsa prima di chiamare ` <code translate="no">remove_file_resource</code>`, per evitare che l’analizzatore non riesca a trovare il file durante le ricerche.</p></li>
<li><p><strong>Solo metadati.</strong> ` <code translate="no">list_file_resources()</code> ` restituisce ` <code translate="no">name</code> ` e ` <code translate="no">path</code> ` — non sono disponibili informazioni su dimensioni, checksum, ora di caricamento o altri metadati. Se necessario, tenere traccia delle versioni del dizionario utilizzando una propria convenzione di denominazione.</p></li>
</ul>
