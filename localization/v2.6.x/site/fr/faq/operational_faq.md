---
id: operational_faq.md
summary: >-
  Découvrez les réponses aux questions fréquemment posées concernant le
  fonctionnement de Milvus.
title: FAQ opérationnelle
---
<h1 id="Operational-FAQ" class="common-anchor-header">FAQ opérationnelle<button data-href="#Operational-FAQ" class="anchor-icon" translate="no">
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
    </button></h1><h4 id="What-is-a-QueryNode-delegator-and-what-are-its-responsibilities" class="common-anchor-header">Qu'est-ce qu'un délégateur QueryNode, et quelles sont ses responsabilités ?</h4><p>Lorsqu'une collection se charge, un QueryNode s'abonne aux canaux DML pour recevoir les messages d'insertion et de suppression provenant de la file d'attente de messages. Le QueryNode qui s'abonne à ces canaux, appelé « délégateur », est chargé de :</p>
<ul>
<li>Gérer les segments croissants qui nécessitent de la mémoire supplémentaire en raison des insertions en cours.</li>
<li>De recevoir les messages de suppression et de les transmettre aux autres QueryNodes qui détiennent les segments concernés.</li>
</ul>
<h4 id="How-to-identify-delegator-nodes-for-a-collection" class="common-anchor-header">Comment identifier les nœuds délégués d’une collection ?</h4><p>Utilisez Birdwatcher.</p>
<p>Installez Birdwatcher en suivant <a href="https://milvus.io/docs/birdwatcher_install_guides.md#Install-Birdwatcher">ces instructions</a>, puis exécutez la commande suivante :</p>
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
<h4 id="What-parameters-can-be-adjusted-if-query-node-memory-usage-is-unbalanced" class="common-anchor-header">Quels paramètres peuvent être ajustés si l’utilisation de la mémoire des nœuds de requête est déséquilibrée ?</h4><p>Il arrive parfois que l'utilisation de la mémoire des nœuds de requête varie, car certains d'entre eux agissent en tant que délégateurs et utilisent davantage de RAM. Si la mémoire d'un délégateur est trop sollicitée, ajustez le paramètre queryCoord.delegatorMemoryOverloadFactor afin de décharger les segments scellés vers d'autres nœuds et de réduire l'utilisation de la RAM.</p>
<ul>
<li>La valeur par défaut est 0,1.</li>
<li>Augmenter cette valeur (par exemple à 0,3 ou plus) entraînera le transfert d’un plus grand nombre de segments scellés du délégateur surchargé vers d’autres nœuds de requête, ce qui contribuera à équilibrer l’utilisation de la mémoire. Vous pouvez également essayer d’augmenter cette valeur jusqu’à 1, ce qui signifie qu’aucun segment scellé ne sera chargé sur les nœuds délégateurs.</li>
</ul>
<p>Si vous ne souhaitez pas redémarrer le cluster, vous pouvez modifier la configuration de Milvus à l’aide de Birdwatcher :</p>
<pre><code translate="no">.<span class="hljs-operator">/</span>birdwatcher
Offline <span class="hljs-operator">&gt;</span> <span class="hljs-keyword">connect</span> <span class="hljs-comment">--etcd &lt;your-etcd-ip&gt;:2379 --auto</span>

# Change delegatorMemoryOverloadFactor <span class="hljs-keyword">to</span> <span class="hljs-number">0.3</span> <span class="hljs-keyword">without</span> restart, <span class="hljs-keyword">default</span> <span class="hljs-keyword">value</span> <span class="hljs-keyword">is</span> <span class="hljs-number">0.1</span>
<span class="hljs-keyword">set</span> config<span class="hljs-operator">-</span>etcd <span class="hljs-comment">--key queryCoord.delegatorMemoryOverloadFactor --value 0.3</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="How-to-set-shardnum-for-a-collection" class="common-anchor-header">Comment définir `shard_num` pour une collection ?</h4><p>En règle générale, pour une collection contenant des vecteurs de dimension 768, il est recommandé d’utiliser au moins 1 shard pour environ 100 millions de vecteurs. Pour les cas d’utilisation impliquant un volume d’écriture important, utilisez 4 shards pour environ 100 millions de vecteurs.</p>
<p>Par exemple, si vous disposez de 100 millions de vecteurs, utilisez 1 à 4 shards. Si vous disposez de 500 millions de vecteurs, utilisez 5 à 10 shards.</p>
<h4 id="What-if-I-failed-to-pull-the-Milvus-Docker-image-from-Docker-Hub" class="common-anchor-header">Que faire si je n’ai pas réussi à récupérer l’image Docker de Milvus sur Docker Hub ?</h4><p>Si vous ne parvenez pas à récupérer l’image Docker de Milvus depuis Docker Hub, essayez d’ajouter d’autres miroirs du registre.</p>
<p>Les utilisateurs situés en Chine continentale peuvent ajouter l’URL « https://registry.docker-cn.com » au tableau registry-mirrors dans le fichier <strong>/etc.docker/daemon.json</strong>.</p>
<pre><code translate="no"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;registry-mirrors&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;https://registry.docker-cn.com&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="Is-Docker-the-only-way-to-install-and-run-Milvus" class="common-anchor-header">Docker est-il le seul moyen d’installer et d’exécuter Milvus ?</h4><p>Docker est un moyen efficace de déployer Milvus, mais ce n’est pas le seul. Vous pouvez également déployer Milvus à partir du code source. Cela nécessite Ubuntu (18.04 ou version ultérieure) ou CentOS (7 ou version ultérieure). Consultez la section « <a href="https://github.com/milvus-io/milvus#build-milvus-from-source-code">Compiler Milvus à partir du code source</a> » pour plus d’informations.</p>
<h4 id="What-are-the-main-factors-affecting-recall" class="common-anchor-header">Quels sont les principaux facteurs influençant le taux de rappel ?</h4><p>Le taux de rappel dépend principalement du type d’index et des paramètres de recherche.</p>
<p>Pour les index FLAT, Milvus effectue un balayage exhaustif au sein d’une collection, avec un taux de retour de 100 %.</p>
<p>Pour les index IVF, le paramètre nprobe détermine l’étendue de la recherche au sein de la collection. Augmenter la valeur de nprobe augmente la proportion de vecteurs recherchés et le taux de rappel, mais réduit les performances des requêtes.</p>
<p>Pour les index HNSW, le paramètre `ef` détermine l’étendue de la recherche dans le graphe. Augmenter la valeur de `ef` augmente le nombre de points explorés dans le graphe et le taux de rappel, mais réduit les performances des requêtes.</p>
<p>Pour plus d’informations, consultez la section <a href="https://www.zilliz.com/blog/Accelerating-Similarity-Search-on-Really-Big-Data-with-Vector-Indexing">Indexation vectorielle</a>.</p>
<h4 id="Why-did-my-changes-to-the-configuration-files-not-take-effect" class="common-anchor-header">Pourquoi les modifications que j’ai apportées aux fichiers de configuration n’ont-elles pas pris effet ?</h4><p>Milvus ne prend pas en charge la modification des fichiers de configuration pendant l’exécution. Vous devez redémarrer Milvus Docker pour que les modifications apportées aux fichiers de configuration prennent effet.</p>
<h4 id="How-do-I-know-if-Milvus-has-started-successfully" class="common-anchor-header">Comment savoir si Milvus a démarré correctement ?</h4><p>Si Milvus est démarré à l’aide de Docker Compose, exécutez la commande « <code translate="no">docker ps</code> » pour voir combien de conteneurs Docker sont en cours d’exécution et vérifier si les services Milvus ont démarré correctement.</p>
<p>Pour Milvus en mode autonome, vous devriez pouvoir observer au moins trois conteneurs Docker en cours d’exécution : l’un correspondant au service Milvus et les deux autres aux services de gestion etcd et de stockage. Pour plus d’informations, consultez <a href="/docs/fr/v2.6.x/install_standalone-docker.md">la section Installation de Milvus en mode autonome</a>.</p>
<h4 id="Why-is-the-time-in-the-log-files-different-from-the-system-time" class="common-anchor-header">Pourquoi l’heure indiquée dans les fichiers journaux diffère-t-elle de l’heure système ?</h4><p>Cette différence d’heure est généralement due au fait que la machine hôte n’utilise pas le temps universel coordonné (UTC).</p>
<p>Les fichiers journaux contenus dans l’image Docker utilisent l’UTC par défaut. Si votre machine hôte n’utilise pas l’UTC, ce problème peut se produire.</p>
<h4 id="How-do-I-know-if-my-CPU-supports-Milvus" class="common-anchor-header">Comment savoir si mon processeur prend en charge Milvus ?</h4><p>Les opérations de calcul de Milvus dépendent de la prise en charge par le processeur du jeu d’instructions d’extension SIMD (Single Instruction, Multiple Data). La prise en charge par votre processeur du jeu d’instructions d’extension SIMD est essentielle à la construction d’index et à la recherche de similarité vectorielle au sein de Milvus. Assurez-vous que votre processeur prend en charge au moins l’un des jeux d’instructions SIMD suivants :</p>
<ul>
<li>SSE4.2</li>
<li>AVX</li>
<li>AVX2</li>
<li>AVX512</li>
</ul>
<p>Exécutez la commande `lscpu` pour vérifier si votre processeur prend en charge les jeux d'instructions SIMD mentionnés ci-dessus :</p>
<pre><code translate="no"><span class="hljs-variable">$ </span>lscpu |<span class="hljs-params"> grep -e sse4_2 -e avx -e avx2 -e avx512
</span><button class="copy-code-btn"></button></code></pre>
<h4 id="Why-does-Milvus-return-illegal-instruction-during-startup" class="common-anchor-header">Pourquoi Milvus renvoie-t-il l'erreur « <code translate="no">illegal instruction</code> » au démarrage ?</h4><p>Milvus nécessite que votre processeur prenne en charge un jeu d'instructions SIMD : SSE4.2, AVX, AVX2 ou AVX512. Le processeur doit prendre en charge au moins l'un d'entre eux pour garantir le fonctionnement normal de Milvus. Une erreur « <code translate="no">illegal instruction</code> » renvoyée au démarrage indique que votre processeur ne prend en charge aucun des quatre jeux d'instructions mentionnés ci-dessus.</p>
<p>Consultez la section « <a href="/docs/fr/v2.6.x/prerequisite-docker.md">Prise en charge du jeu d’instructions SIMD par le processeur</a> ».</p>
<h4 id="Can-I-install-Milvus-on-Windows" class="common-anchor-header">Puis-je installer Milvus sous Windows ?</h4><p>Oui. Vous pouvez installer Milvus sous Windows soit en le compilant à partir du code source, soit à partir d’un paquet binaire.</p>
<p>Consultez la section « <a href="https://milvus.io/blog/2021-11-19-run-milvus-2.0-on-windows.md">Exécuter Milvus sous Windows</a> » pour savoir comment installer Milvus sous Windows.</p>
<h4 id="I-got-an-error-when-installing-pymilvus-on-Windows-What-shall-I-do" class="common-anchor-header">J'ai rencontré une erreur lors de l'installation de pymilvus sous Windows. Que dois-je faire ?</h4><p>Veuillez essayer d'utiliser la commande suivante pour mettre à jour pymilvus vers la dernière version.</p>
<pre><code translate="no" class="language-shell">pip install --upgrade pymilvus
<button class="copy-code-btn"></button></code></pre>
<h4 id="Can-I-deploy-Milvus-when-disconnected-from-the-Internet" class="common-anchor-header">Puis-je déployer Milvus sans connexion à Internet ?</h4><p>Oui. Vous pouvez installer Milvus dans un environnement hors ligne. Consultez la section « <a href="/docs/fr/v2.6.x/install_offline-helm.md">Installer Milvus hors ligne</a> » pour plus d'informations.</p>
<h4 id="Where-can-I-find-the-logs-generated-by-Milvus" class="common-anchor-header">Où puis-je trouver les journaux générés par Milvus ?</h4><p>Par défaut, les journaux de Milvus sont affichés sur stout (sortie standard) et stderr (erreur standard) ; toutefois, nous vous recommandons vivement de rediriger vos journaux vers un volume persistant en production. Pour ce faire, modifiez la ligne « <code translate="no">log.file.rootPath</code> » dans <strong>le fichier milvus.yaml</strong>. Et si vous déployez Milvus à l’aide du chart « <code translate="no">milvus-helm</code> », vous devez également activer au préalable la persistance des journaux via la ligne « <code translate="no">--set log.persistence.enabled=true</code> ».</p>
<p>Si vous n’avez pas modifié la configuration, la commande `kubectl logs <pod-name> ` ou `docker logs CONTAINER` peut également vous aider à trouver le journal.</p>
<h4 id="Can-I-create-index-for-a-segment-before-inserting-data-into-it" class="common-anchor-header">Puis-je créer un index pour un segment avant d’y insérer des données ?</h4><p>Oui, c’est possible. Nous vous recommandons toutefois d’insérer les données par lots, dont chacun ne doit pas dépasser 256 Mo, avant d’indexer chaque segment.</p>
<h4 id="Can-I-share-an-etcd-instance-among-multiple-Milvus-instances" class="common-anchor-header">Puis-je partager une instance etcd entre plusieurs instances Milvus ?</h4><p>Oui, vous pouvez partager une instance etcd entre plusieurs instances Milvus. Pour ce faire, vous devez définir une valeur distincte pour <code translate="no">etcd.rootPath</code> pour chaque instance Milvus dans les fichiers de configuration de chacune d’entre elles avant de les démarrer.</p>
<h4 id="Can-I-share-a-Pulsar-instance-among-multiple-Milvus-instances" class="common-anchor-header">Puis-je partager une instance Pulsar entre plusieurs instances Milvus ?</h4><p>Oui, vous pouvez partager une instance Pulsar entre plusieurs instances Milvus. Pour ce faire, vous pouvez</p>
<ul>
<li>Si la multi-location est activée sur votre instance Pulsar, pensez à allouer un locataire ou un espace de noms distinct à chaque instance Milvus. Pour ce faire, vous devez modifier les paramètres ` <code translate="no">pulsar.tenant</code> ` ou ` <code translate="no">pulsar.namespace</code> ` dans les fichiers de configuration de vos instances Milvus en leur attribuant une valeur unique à chacune avant de les démarrer.</li>
<li>Si vous ne prévoyez pas d’activer la multi-location sur votre instance Pulsar, pensez à remplacer <code translate="no">msgChannel.chanNamePrefix.cluster</code> dans les fichiers de configuration de vos instances Milvus par une valeur unique pour chacune d’entre elles avant de les démarrer.</li>
</ul>
<h4 id="Can-I-share-a-MinIO-instance-among-multiple-Milvus-instances" class="common-anchor-header">Puis-je partager une instance MinIO entre plusieurs instances Milvus ?</h4><p>Oui, vous pouvez partager une instance MinIO entre plusieurs instances Milvus. Pour ce faire, vous devez définir <code translate="no">minio.rootPath</code> sur une valeur unique pour chaque instance Milvus dans les fichiers de configuration de chacune d’entre elles avant de les démarrer.</p>
<h4 id="How-do-I-handle-the-error-message-pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345" class="common-anchor-header">Comment gérer le message d’erreur « <code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code> » ?</h4><p>Le message d’erreur « <code translate="no">Illegal uri [example.db]</code> » indique que vous essayez de vous connecter à Milvus Lite à l’aide d’une version antérieure de PyMilvus qui ne prend pas en charge ce type de connexion. Pour résoudre ce problème, mettez à jour votre installation de PyMilvus vers la version 2.4.2 au minimum, qui inclut la prise en charge de la connexion à Milvus Lite.</p>
<p>Vous pouvez mettre à jour PyMilvus à l’aide de la commande suivante :</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Why-am-I-getting-fewer-results-than-the-limit-I-set-in-my-searchquery" class="common-anchor-header">Pourquoi obtiens-je moins de résultats que le nombre de résultats ( <code translate="no">limit</code> ) que j’ai défini dans ma recherche/requête ?</h4><p>Plusieurs raisons peuvent expliquer que vous obteniez moins de résultats que l’ <code translate="no">limit</code> que vous avez spécifiée :</p>
<ul>
<li><p><strong>Données limitées</strong>: la collection ne contient peut-être pas suffisamment d’entités pour respecter la limite que vous avez demandée. Si le nombre total d’entités dans la collection est inférieur à la limite, vous obtiendrez naturellement moins de résultats.</p></li>
<li><p><strong>Clés primaires en double</strong>: les résultats de recherche ou de requête peuvent contenir moins de clés primaires distinctes que demandé lorsque plusieurs entités partagent une même clé. Voir « <a href="#how-do-i-identify-entities-with-duplicate-primary-keys">Comment identifier les entités présentant des clés primaires en double ?</a> ».</p></li>
<li><p><strong>Correspondances insuffisantes</strong>: vos expressions de filtrage de recherche sont peut-être trop strictes, ce qui fait que moins d’entités atteignent le seuil de similarité. Si les conditions définies pour la recherche sont trop restrictives, le nombre d’entités correspondantes sera insuffisant, ce qui entraînera un nombre de résultats inférieur à celui attendu.</p></li>
</ul>
<h4 id="How-do-I-identify-entities-with-duplicate-primary-keys" class="common-anchor-header">Comment identifier les entités présentant des clés primaires en double ?</h4><p>Les résultats des requêtes et des recherches vectorielles peuvent omettre des entités partageant une clé primaire. L’augmentation de la limite de recherche ou la pagination des résultats à l’aide d’un itérateur de requête peut tout de même ne pas détecter les enregistrements en double.</p>
<p>Pour un audit à l’échelle de la collection, utilisez un <a href="https://github.com/zilliztech/spark-milvus#version-compatibility">connecteur Milvus Spark</a> compatible. Commencez par tester le balayage avec la même version de Milvus, la même version de connecteur et la même configuration de stockage. Insérez deux lignes partageant une clé primaire mais différant sur un autre champ, puis vérifiez que le balayage renvoie ces deux lignes.</p>
<p>Analysez la collection cible dans un DataFrame Spark. Regroupez les lignes par clé primaire, conservez les clés dont le nombre d’occurrences est supérieur à un, puis joignez ces clés au même DataFrame pour récupérer les lignes correspondantes. Si vous ne pouvez pas vérifier que l’analyse couvre les enregistrements que vous souhaitez auditer, considérez les résultats comme un inventaire partiel.</p>
<p>Pour des exemples d’intégration, consultez la section « <a href="/docs/fr/v2.6.x/integrate_with_spark.md">Utiliser Apache Spark avec Milvus</a> ».</p>
<h4 id="MilvusClientmilvusdemodb-gives-an-error-ModuleNotFoundError-No-module-named-milvuslite-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">MilvusClient(&quot;milvus_demo.db&quot;) gives an error: ModuleNotFoundError: No module named 'milvus_lite'</code>. Quelle en est la cause et comment y remédier ?</h4><p>Cette erreur se produit lorsque vous tentez d’utiliser Milvus Lite sur une plateforme Windows. Milvus Lite est principalement conçu pour les environnements Linux et peut ne pas prendre en charge Windows de manière native.</p>
<p>La solution consiste à utiliser un environnement Linux :</p>
<ul>
<li>Utilisez un système d’exploitation basé sur Linux ou une machine virtuelle pour exécuter Milvus Lite.</li>
<li>Cette approche garantira la compatibilité avec les dépendances et les fonctionnalités de la bibliothèque.</li>
</ul>
<h4 id="What-are-the-length-exceeds-max-length-errors-in-Milvus-and-how-can-they-be-understood-and-addressed" class="common-anchor-header">Que sont les erreurs « length exceeds max length » dans Milvus, et comment les comprendre et y remédier ?</h4><p>Les erreurs « Longueur supérieure à la longueur maximale » dans Milvus se produisent lorsque la taille d’un élément de données dépasse la taille maximale autorisée pour une collection ou un champ. Voici quelques exemples et explications :</p>
<ul>
<li><p>Erreur de champ JSON : <code translate="no">&lt;MilvusException: (code=1100, message=the length (398324) of json field (metadata) exceeds max length (65536): expected=valid length json string, actual=length exceeds max length: invalid parameter)&gt;</code></p></li>
<li><p>Erreur de longueur de chaîne : <code translate="no">&lt;ParamError: (code=1, message=invalid input, length of string exceeds max length. length: 74238, max length: 60535)&gt;</code></p></li>
<li><p>Erreur de champ VarChar : <code translate="no">&lt;MilvusException: (code=1100, message=the length (60540) of 0th VarChar paragraph exceeds max length (0)%!(EXTRA int64=60535): invalid parameter)&gt;</code></p></li>
</ul>
<p>Pour comprendre et résoudre ces erreurs :</p>
<ul>
<li>Il faut savoir que la valeur « <code translate="no">len(str)</code> » en Python correspond au nombre de caractères, et non à la taille en octets.</li>
<li>Pour les types de données basés sur des chaînes de caractères tels que VARCHAR et JSON, utilisez <code translate="no">len(bytes(str, encoding='utf-8'))</code> pour déterminer la taille réelle en octets, qui est celle utilisée par Milvus pour la « longueur maximale ».</li>
</ul>
<p>Exemple en Python :</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Python Example: result of len() str cannot be used as &quot;max-length&quot; in Milvus </span>
<span class="hljs-meta">&gt;&gt;&gt; </span>s = <span class="hljs-string">&quot;你好，世界！&quot;</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(s) <span class="hljs-comment"># Number of characters of s.</span>
<span class="hljs-number">6</span>
<span class="hljs-meta">&gt;&gt;&gt; </span><span class="hljs-built_in">len</span>(<span class="hljs-built_in">bytes</span>(s, <span class="hljs-string">&quot;utf-8&quot;</span>)) <span class="hljs-comment"># Size in bytes of s, max-length in Milvus.</span>
<span class="hljs-number">18</span>
<button class="copy-code-btn"></button></code></pre>
<h4 id="pymilvusexceptionsConnectionConfigException-ConnectionConfigException-code1-messageIllegal-uri-exampledb-expected-form-httpsuserpwdexamplecom12345-What-causes-this-and-how-can-it-be-solved" class="common-anchor-header"><code translate="no">pymilvus.exceptions.ConnectionConfigException: &lt;ConnectionConfigException: (code=1, message=Illegal uri: [example.db], expected form 'https://user:pwd@example.com:12345')&gt;</code>. Quelle en est la cause et comment y remédier ?</h4><p>Cette erreur indique que vous essayez de vous connecter à Milvus Lite à l’aide d’une version antérieure de pymilvus qui ne le prend pas en charge. Pour y remédier, mettez à jour votre installation de pymilvus vers la version 2.4.2 au minimum. Cette version prend en charge la connexion à Milvus Lite. Pour effectuer la mise à jour, utilisez la commande suivante :</p>
<pre><code translate="no" class="language-shell">pip install pymilvus&gt;=2.4.2
<button class="copy-code-btn"></button></code></pre>
<h4 id="Still-have-questions" class="common-anchor-header">Vous avez encore des questions ?</h4><p>Vous pouvez :</p>
<ul>
<li>Consulter <a href="https://github.com/milvus-io/milvus/issues">Milvus</a> sur GitHub. N'hésitez pas à poser des questions, à partager vos idées et à aider les autres.</li>
<li>Rejoignez notre <a href="https://discuss.milvus.io/">forum Milvus</a> ou <a href="https://discord.com/invite/8uyFbECzPX">notre canal Discord</a> pour obtenir de l'aide et échanger avec notre communauté open source.</li>
</ul>
