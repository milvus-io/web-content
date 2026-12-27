---
id: operational_faq.md
summary: >-
  Trova le risposte alle domande più frequenti relative alle operazioni in
  Milvus.
title: Domande frequenti sull'operatività
---
<h1 id="Operational-FAQ" class="common-anchor-header">Domande frequenti sull'operatività<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">Che cos'è un delegatore QueryNode e quali sono le sue responsabilità?</h4><p>Quando viene caricata una raccolta, un QueryNode si abbona ai canali DML per i messaggi di inserimento ed eliminazione provenienti dalla coda dei messaggi. Il QueryNode che si abbona a questi canali, noto come delegatore, è responsabile di:</p>
<ul>
<li>Gestire i segmenti in crescita che richiedono memoria aggiuntiva a causa degli inserimenti in corso.</li>
<li>Ricevere i messaggi di eliminazione e inoltrarli ad altri QueryNode che contengono i segmenti pertinenti.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Come identificare i nodi delegatori per una collezione?</h4><p>Utilizzare Birdwatcher.</p>
<p>Installare Birdwatcher seguendo <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">queste istruzioni</a>, quindi eseguire il seguente comando:</p>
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
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Quali parametri è possibile regolare se l’utilizzo della memoria dei nodi di query è sbilanciato?</h4><p>A volte, l'utilizzo della memoria dei nodi di query varia perché alcuni fungono da delegatori e utilizzano più RAM. Se la memoria di un delegatore è elevata, regolare queryCoord.delegatorMemoryOverloadFactor per scaricare i segmenti sigillati su altri nodi e ridurre l'utilizzo della RAM.</p>
<ul>
<li>Il valore predefinito è 0,1.</li>
<li>Aumentando questo valore (ad esempio a 0,3 o superiore), il sistema trasferirà un maggior numero di segmenti sigillati dal delegatore sovraccarico ad altri QueryNode, contribuendo a bilanciare l'utilizzo della memoria. È inoltre possibile provare ad aumentare il valore fino a 1, il che significa che nessun segmento sigillato verrà caricato nei nodi delegatori.</li>
</ul>
<p>Se non si desidera riavviare il cluster, è possibile modificare la configurazione di Milvus tramite Birdwatcher:</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Come impostare `shard_num` per una collezione?</h4><p>Come best practice, per una collezione con vettori di dimensione 768, si raccomanda di utilizzare almeno 1 shard ogni ~100 milioni di vettori. Per casi d’uso con un carico di scrittura elevato, utilizzare 4 shard ogni ~100 milioni di vettori.</p>
<p>Ad esempio, se si dispone di 100 milioni di vettori, utilizzare da 1 a 4 shard. Se si dispone di 500 milioni di vettori, utilizzare da 5 a 10 shard.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Cosa fare se non riesco a scaricare l’immagine Docker di Milvus da Docker Hub?</h4><p>Se non si riesce a scaricare l’immagine Docker di Milvus da Docker Hub, provare ad aggiungere altri mirror del registro.</p>
<p>Gli utenti della Cina continentale possono aggiungere l’URL “https://registry.docker-cn.com” all’array registry-mirrors nel file <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Docker è l’unico modo per installare ed eseguire Milvus?</h4><p>Docker è un modo efficiente per distribuire Milvus, ma non l’unico. È possibile distribuire Milvus anche dal codice sorgente. Ciò richiede Ubuntu (18.04 o versioni successive) o CentOS (7 o versioni successive). Per ulteriori informazioni, consultare la sezione <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">Compilazione di Milvus dal codice sorgente</a>.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Quali sono i principali fattori che influenzano il recall?</h4><p>Il recall è influenzato principalmente dal tipo di indice e dai parametri di ricerca.</p>
<p>Per gli indici FLAT, Milvus esegue una scansione esaustiva all’interno di una collezione, con un ritorno del 100%.</p>
<p>Per gli indici IVF, il parametro nprobe determina l’ambito della ricerca all’interno della collezione. Aumentando nprobe si aumenta la percentuale di vettori cercati e il recall, ma si riduce la performance delle query.</p>
<p>Per gli indici HNSW, il parametro ef determina l’ampiezza della ricerca sul grafo. Aumentando ef si aumenta il numero di punti cercati sul grafo e il recall, ma si riduce la performance delle query.</p>
<p>Per ulteriori informazioni, consultare la sezione <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">Indicizzazione vettoriale</a>.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Perché le modifiche apportate ai file di configurazione non sono state applicate?</h4><p>Milvus non supporta la modifica dei file di configurazione durante l’esecuzione. È necessario riavviare Milvus Docker affinché le modifiche ai file di configurazione abbiano effetto.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Come faccio a sapere se Milvus si è avviato correttamente?</h4><p>Se Milvus viene avviato utilizzando Docker Compose, eseguire il comando ` <code translate="no">docker ps</code> ` per verificare quanti container Docker sono in esecuzione e controllare se i servizi Milvus sono stati avviati correttamente.</p>
<p>Per Milvus standalone, dovresti poter osservare almeno tre container Docker in esecuzione: uno è il servizio Milvus e gli altri due sono il servizio di gestione etcd e il servizio di archiviazione. Per ulteriori informazioni, consulta <a href="/docs/it/v2.6.x/install_standalone-docker.md">Installazione di Milvus Standalone</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Perché l’ora nei file di log è diversa dall’ora di sistema?</h4><p>La differenza di ora è solitamente dovuta al fatto che la macchina host non utilizza il Coordinated Universal Time (UTC).</p>
<p>I file di log all’interno dell’immagine Docker utilizzano l’UTC per impostazione predefinita. Se la macchina host non utilizza l’UTC, potrebbe verificarsi questo problema.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Come faccio a sapere se la mia CPU supporta Milvus?</h4><p>Le operazioni di calcolo di Milvus dipendono dal supporto da parte della CPU del set di istruzioni di estensione SIMD (Single Instruction, Multiple Data). Il supporto da parte della CPU del set di istruzioni di estensione SIMD è fondamentale per la creazione di indici e la ricerca di similarità vettoriale all’interno di Milvus. Assicurati che la tua CPU supporti almeno uno dei seguenti set di istruzioni SIMD:</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Eseguite il comando lscpu per verificare se la vostra CPU supporta i set di istruzioni SIMD sopra menzionati:</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Perché Milvus restituisce l'errore " <code translate="no">illegal instruction</code> " all'avvio?</h4><p>Milvus richiede che la CPU supporti un set di istruzioni SIMD: SSE4.2, AVX, AVX2 o AVX512. La CPU deve supportare almeno uno di questi per garantire il corretto funzionamento di Milvus. Un errore " <code translate="no">illegal instruction</code> " restituito durante l'avvio indica che la CPU non supporta nessuno dei quattro set di istruzioni sopra indicati.</p>
<p>Vedere <a href="/docs/it/v2.6.x/prerequisite-docker.md">il supporto della CPU per il set di istruzioni SIMD</a>.</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Posso installare Milvus su Windows?</h4><p>Sì. È possibile installare Milvus su Windows compilando il codice sorgente oppure utilizzando un pacchetto binario.</p>
<p>Vedere <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Eseguire Milvus su Windows</a> per sapere come installare Milvus su Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">Ho ricevuto un errore durante l’installazione di pymilvus su Windows. Cosa devo fare?</h4><p>Prova a utilizzare il seguente comando per aggiornare pymilvus all'ultima versione.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Posso distribuire Milvus senza connessione a Internet?</h4><p>Sì. È possibile installare Milvus in un ambiente offline. Consulta la sezione " <a href="/docs/it/v2.6.x/install_offline-helm.md">Installare Milvus offline</a> " per ulteriori informazioni.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Dove posso trovare i log generati da Milvus?</h4><p>Per impostazione predefinita, il log di Milvus viene inviato su stout (output standard) e stderr (errore standard); tuttavia, in ambiente di produzione consigliamo vivamente di reindirizzare il log su un volume persistente. Per farlo, aggiorna la riga ` <code translate="no">log.file.rootPath</code> ` nel file <strong>`milvus.yaml</strong>`. Inoltre, se distribuisci Milvus utilizzando il chart <code translate="no">milvus-helm</code>, devi prima abilitare la persistenza dei log tramite ` <code translate="no">--set log.persistence.enabled=true</code>`.</p>
<p>Se non avete modificato la configurazione, potete trovare il log anche utilizzando il comando `kubectl logs <pod-name> ` o `docker logs CONTAINER`.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">È possibile creare un indice per un segmento prima di inserirvi i dati?</h4><p>Sì, è possibile. Tuttavia, si consiglia di inserire i dati in batch, ciascuno dei quali non deve superare i 256 MB, prima di indicizzare ogni segmento.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Posso condividere un'istanza di etcd tra più istanze di Milvus?</h4><p>Sì, è possibile condividere un’istanza di etcd tra più istanze di Milvus. Per farlo, è necessario modificare il valore di ` <code translate="no">etcd.rootPath</code> ` assegnandogli un valore diverso per ciascuna istanza di Milvus nei rispettivi file di configurazione prima di avviarle.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">È possibile condividere un'istanza di Pulsar tra più istanze di Milvus?</h4><p>Sì, è possibile condividere un'istanza di Pulsar tra più istanze di Milvus. Per farlo, è possibile</p>
<ul>
<li>Se la multi-tenancy è abilitata sulla propria istanza Pulsar, si consiglia di allocare un tenant o uno spazio dei nomi separato per ciascuna istanza Milvus. A tal fine, è necessario modificare <code translate="no">pulsar.tenant</code> o <code translate="no">pulsar.namespace</code> nei file di configurazione delle proprie istanze Milvus, assegnando un valore univoco a ciascuna di esse prima di avviarle.</li>
<li>Se non si intende abilitare il multi-tenancy sull’istanza Pulsar, si consiglia di modificare <code translate="no">msgChannel.chanNamePrefix.cluster</code> nei file di configurazione delle istanze Milvus, assegnando a ciascuna un valore univoco prima di avviarle.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">È possibile condividere un'istanza MinIO tra più istanze Milvus?</h4><p>Sì, è possibile condividere un'istanza MinIO tra più istanze Milvus. A tal fine, è necessario modificare il parametro ` <code translate="no">minio.rootPath</code> ` nei file di configurazione di ciascuna istanza Milvus, assegnando un valore univoco a ciascuna di esse prima di avviarle.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Come posso risolvere il messaggio di errore " <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>"?</h4><p>Il messaggio di errore « <code translate="no">Illegal uri [example.db]</code> » indica che si sta tentando di connettersi a Milvus Lite utilizzando una versione precedente di PyMilvus che non supporta questo tipo di connessione. Per risolvere il problema, aggiornare l’installazione di PyMilvus almeno alla versione 2.4.2, che include il supporto per la connessione a Milvus Lite.</p>
<p>È possibile aggiornare PyMilvus utilizzando il seguente comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Perché ottengo meno risultati rispetto al numero di risultati ( <code translate="no">limit</code> ) che ho impostato nella mia ricerca/query?</h4><p>Ci sono diversi motivi per cui potresti ricevere meno risultati rispetto all’ <code translate="no">limit</code> e che hai specificato:</p>
<ul>
<li><p><strong>Dati limitati</strong>: la raccolta potrebbe non contenere un numero sufficiente di entità per soddisfare il limite richiesto. Se il numero totale di entità nella raccolta è inferiore al limite, otterrai naturalmente un numero inferiore di risultati.</p></li>
<li><p><strong>Chiavi primarie duplicate</strong>: i risultati della ricerca o della query possono contenere un numero di chiavi primarie distinte inferiore a quello richiesto quando più entità condividono una chiave. Vedi <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">Come posso identificare le entità con chiavi primarie duplicate?</a></p></li>
<li><p><strong>Corrispondenze insufficienti</strong>: le espressioni di filtraggio della ricerca potrebbero essere troppo rigide, con il risultato che un numero inferiore di entità soddisfa la soglia di somiglianza. Se le condizioni impostate per la ricerca sono troppo restrittive, non ci saranno abbastanza entità corrispondenti, il che porterà a un numero di risultati inferiore al previsto.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Come posso identificare le entità con chiavi primarie duplicate?</h4><p>I risultati delle query e delle ricerche vettoriali possono omettere entità che condividono una chiave primaria. Anche aumentando il limite di ricerca o scorrendo i risultati della query con un iteratore di query, è comunque possibile che alcuni record duplicati sfuggano.</p>
<p>Per un controllo a livello di intera collezione, utilizzare un <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">connettore Milvus Spark</a> compatibile. Innanzitutto, testare la scansione con la stessa versione di Milvus, la stessa versione del connettore e la stessa configurazione di archiviazione. Inserire due righe che condividono una chiave primaria e differiscono in un altro campo, quindi verificare che la scansione restituisca entrambe le righe.</p>
<p>Esegui la scansione della collezione di destinazione in un DataFrame di Spark. Raggruppa le righe in base alla chiave primaria, conserva le chiavi con un conteggio superiore a uno e unisci nuovamente tali chiavi allo stesso DataFrame per recuperare le righe corrispondenti. Se non riesci a verificare che la scansione copra i record che desideri sottoporre a audit, considera i risultati come un inventario parziale.</p>
<p>Per esempi di integrazione, consultare <a href="/docs/it/v2.6.x/integrate_with_spark.md">Utilizzo di Apache Spark con Milvus</a>.</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. Qual è la causa di questo problema e come può essere risolto?</h4><p>Questo errore si verifica quando si tenta di utilizzare Milvus Lite su una piattaforma Windows. Milvus Lite è progettato principalmente per ambienti Linux e potrebbe non avere il supporto nativo per Windows.</p>
<p>La soluzione consiste nell’utilizzare un ambiente Linux:</p>
<ul>
<li>utilizzare un sistema operativo basato su Linux o una macchina virtuale per eseguire Milvus Lite.</li>
<li>Questo approccio garantirà la compatibilità con le dipendenze e le funzionalità della libreria.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Cosa sono gli errori “length exceeds max length” in Milvus e come possono essere compresi e risolti?</h4><p>Gli errori "Length exceeds max length" in Milvus si verificano quando la dimensione di un elemento di dati supera la dimensione massima consentita per una collezione o un campo. Ecco alcuni esempi e spiegazioni:</p>
<ul>
<li><p>Errore relativo al campo JSON: <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Errore di lunghezza della stringa: <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Errore relativo al campo VarChar: <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Per comprendere e risolvere questi errori:</p>
<ul>
<li>È importante tenere presente che in Python <code translate="no">len(str)</code> rappresenta il numero di caratteri, non la dimensione in byte.</li>
<li>Per i tipi di dati basati su stringhe come VARCHAR e JSON, utilizzare ` <code translate="no">len(bytes(str, encoding='utf-8'))</code> ` per determinare la dimensione effettiva in byte, che è quella utilizzata da Milvus per "max-length".</li>
</ul>
<p>Esempio in Python:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. Qual è la causa di questo errore e come si può risolvere?</h4><p>Questo errore indica che si sta tentando di connettersi a Milvus Lite utilizzando una versione precedente di pymilvus che non lo supporta. Per risolvere il problema, aggiornare l’installazione di pymilvus almeno alla versione 2.4.2. Questa versione supporta la connessione a Milvus Lite. Per eseguire l’aggiornamento, utilizzare il seguente comando:</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Hai ancora domande?</h4><p>Puoi:</p>
<ul>
<li>Dare un'occhiata a <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> su GitHub. Sentiti libero di porre domande, condividere idee e aiutare gli altri.</li>
<li>Unisciti <a href="https://discuss.milvus.io/">al</a> nostro <a href="https://discuss.milvus.io/">forum Milvus</a> o <a href="https://discord.com/invite/8uyFbECzPX">al canale Discord</a> per ricevere assistenza e interagire con la nostra comunità open source.</li>
</ul>
