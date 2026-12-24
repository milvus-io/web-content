---
id: resource_group.md
related_key: Manage Resource Groups
summary: Découvrez comment gérer les groupes de ressources.
title: Gérer les groupes de ressources
---
<h1 id="Manage-Resource-Groups" class="common-anchor-header">Gérer les groupes de ressources<button data-href="#Manage-Resource-Groups" class="anchor-icon" translate="no">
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
    </button></h1><p>Dans Milvus, vous pouvez utiliser un groupe de ressources pour isoler physiquement certains nœuds de requête des autres. Ce guide vous explique comment créer et gérer des groupes de ressources personnalisés, ainsi que comment transférer des nœuds d'un groupe à l'autre.</p>
<h2 id="What-is-a-resource-group" class="common-anchor-header">Qu'est-ce qu'un groupe de ressources ?<button data-href="#What-is-a-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>Un groupe de ressources peut contenir plusieurs nœuds de requête, voire tous les nœuds de requête d’un cluster Milvus. C'est à vous de décider comment répartir les nœuds de requête entre les groupes de ressources, en fonction de ce qui vous semble le plus judicieux. Par exemple, dans un scénario impliquant plusieurs collections, vous pouvez attribuer un nombre approprié de nœuds de requête à chaque groupe de ressources et charger les collections dans des groupes de ressources différents, de sorte que les opérations au sein de chaque collection soient physiquement indépendantes de celles des autres collections.</p>
<p>Notez qu’une instance Milvus gère un groupe de ressources par défaut contenant tous les nœuds de requête au démarrage, qu’elle nomme <strong>__default_resource_group</strong>.</p>
<p>À partir de la version 2.4.1, Milvus fournit une API déclarative pour les groupes de ressources, tandis que l’ancienne API a été dépréciée. La nouvelle API déclarative permet aux utilisateurs d’atteindre l’idempotence et de réaliser plus facilement des développements secondaires dans des environnements cloud natifs.</p>
<h2 id="Concepts-of-resource-group" class="common-anchor-header">Concepts relatifs aux groupes de ressources<button data-href="#Concepts-of-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>Un groupe de ressources est décrit par une configuration de groupe de ressources :</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;requests&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;limits&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_from&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg1&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_to&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg2&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<ul>
<li>L’attribut ` <strong>requests</strong> ` spécifie les conditions qu’un groupe de ressources doit remplir.</li>
<li>L’attribut ` <strong>limits</strong> ` spécifie les limites maximales d’un groupe de ressources.</li>
<li>Les attributs <strong>`transfer_from</strong> ` et <strong>`transfer_to</strong> ` décrivent respectivement à partir de quels groupes de ressources un groupe de ressources doit de préférence acquérir des ressources et vers quels groupes de ressources il doit transférer des ressources.</li>
</ul>
<p>Dès que la configuration d’un groupe de ressources change, Milvus ajuste autant que possible les ressources actuelles des nœuds de requête en fonction de la nouvelle configuration, en veillant à ce que tous les groupes de ressources finissent par satisfaire la condition suivante :</p>
<p><code translate="no">.requests.nodeNum &lt; nodeNumOfResourceGroup &lt; .limits.nodeNum.</code></p>
<p>Sauf dans les cas suivants :</p>
<ul>
<li>Lorsque le nombre de nœuds de requête (QueryNodes) dans le cluster Milvus est insuffisant, c’est-à-dire lorsque <code translate="no">NumOfQueryNode &lt; sum(.requests.nodeNum)</code>, il y aura toujours des groupes de ressources ne disposant pas d’un nombre suffisant de nœuds de requête.</li>
<li>Lorsque le nombre de nœuds de requête dans le cluster Milvus est excessif, c’est-à-dire <code translate="no">NumOfQueryNode &gt; sum(.limits.nodeNum)</code>, les nœuds de requête redondants seront toujours placés en priorité dans le <strong> groupe de ressources __default_resource_group</strong>.</li>
</ul>
<p>Bien entendu, si le nombre de QueryNodes dans le cluster change, Milvus tentera en permanence de s’adapter pour répondre aux conditions finales. Par conséquent, vous pouvez d’abord appliquer les modifications de configuration des groupes de ressources, puis effectuer la mise à l’échelle des QueryNodes.</p>
<h2 id="Use-environment-variable-based-static-resource-groups" class="common-anchor-header">Utilisation de groupes de ressources statiques basés sur des variables d’environnement<button data-href="#Use-environment-variable-based-static-resource-groups" class="anchor-icon" translate="no">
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
    </button></h2><div class="alert note">
<p>La configuration de ` <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> ` via <a href="/docs/fr/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">les groupes de déploiement</a> Helm nécessite la version <code translate="no">5.0.36</code> ou ultérieure du Helm Chart Milvus. Les versions antérieures du chart ignorent silencieusement le champ ` <code translate="no">groups</code> `. Sur d’autres configurations Kubernetes, définissez la variable d’environnement directement dans la spécification du pod.</p>
</div>
<p>Dans les déploiements Kubernetes, la méthode recommandée pour garantir un placement stable des QueryNodes et des StreamingNodes consiste à attribuer une étiquette de groupe de ressources statique via une variable d’environnement. Définissez ` <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> ` sur le pod, et Milvus enregistre la session du nœud avec l’étiquette du serveur ` <code translate="no">RESOURCE_GROUP</code> `.</p>
<p>Pour les QueryNodes, Milvus utilise cette étiquette de serveur comme groupe de ressources du nœud. Si le groupe de ressources nommé n’existe pas lorsque le QueryNode étiqueté rejoint le cluster, Milvus le crée automatiquement avec <code translate="no">requests.nodeNum</code> défini sur <code translate="no">0</code> et une valeur élevée pour <code translate="no">limits.nodeNum</code>. Vous pouvez toujours utiliser l’API déclarative des groupes de ressources pour ajuster la configuration du groupe de ressources ultérieurement.</p>
<p>Pour les StreamingNodes, le même étiquetage identifie le groupe de ressources StreamingNode. Celui-ci est utilisé par l’isolation des groupes de ressources liée au streaming, notamment les paramètres ` <code translate="no">streaming.primaryResourceGroup</code> ` et ` <code translate="no">streaming.strictResourceGroupIsolation.enabled</code>`.</p>
<p>Ce modèle est privilégié pour les déploiements cloud-native et multi-AZ, car l’appartenance à un groupe de ressources suit l’identité du pod et les règles de planification. Par exemple, si tous les pods d’un Deployment spécifique à une zone de disponibilité (AZ) portent la même variable d’environnement de groupe de ressources, les pods de remplacement rejoignent le même groupe de ressources Milvus sans nécessiter d’opération manuelle de transfert de nœud.</p>
<p>Les valeurs Helm suivantes séparent QueryNode et StreamingNode en deux groupes de ressources statiques. Les étiquettes Kubernetes et les valeurs de ` <code translate="no">nodeSelector</code> ` contrôlent le placement, tandis que ` <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> ` contrôle l’appartenance au groupe de ressources Milvus.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">queryNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-a-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-b-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">2</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-b</span>

<span class="hljs-attr">streamingNode:</span>
  <span class="hljs-attr">groups:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-a-az1</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az1</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-a</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1a</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-a</span>
    <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">rg-b-az2</span>
      <span class="hljs-attr">replicas:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">labels:</span>
        <span class="hljs-attr">topology.milvus.io/az:</span> <span class="hljs-string">az2</span>
        <span class="hljs-attr">milvus.io/resource-group:</span> <span class="hljs-string">rg-b</span>
      <span class="hljs-attr">nodeSelector:</span>
        <span class="hljs-attr">topology.kubernetes.io/zone:</span> <span class="hljs-string">us-east-1b</span>
      <span class="hljs-attr">extraEnv:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">MILVUS_SERVER_LABEL_RESOURCE_GROUP</span>
          <span class="hljs-attr">value:</span> <span class="hljs-string">rg-b</span>
<button class="copy-code-btn"></button></code></pre>
<p>Une fois les pods en cours d’exécution, configurez le plan de charge via la configuration dynamique dans etcd. N’utilisez pas ` <code translate="no">user.yaml</code> ` pour les basculements de plan de charge de type « blue-green » ou en cours d’exécution, car ` <code translate="no">user.yaml</code> ` est généré par Helm et ne prend effet qu’après le redémarrage de Milvus. Les commandes suivantes partent du principe que le chemin racine de Milvus est ` <code translate="no">by-dev</code>`, ce qui correspond à la valeur par défaut pour les installations Helm. Si votre version utilise un chemin d’accès racine différent, remplacez <code translate="no">by-dev</code> par le chemin d’accès racine que vous avez configuré.</p>
<pre><code translate="no" class="language-bash">ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadReplicaNumber 2
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadResourceGroups rg-a,rg-b
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/queryCoord.clusterLevelLoadForceOverrideUserReplicaMode <span class="hljs-literal">true</span>
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.primaryResourceGroup rg-a
ETCDCTL_API=3 etcdctl --endpoints=http://&lt;etcd-endpoint&gt;:2379 put \
  by-dev/config/streaming.strictResourceGroupIsolation.enabled <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Dans cet exemple, Milvus charge deux répliques de requête et les place sur <code translate="no">rg-a</code> et <code translate="no">rg-b</code>. L’affectation des StreamingNodes est également isolée par groupe de ressources. Si <code translate="no">streaming.strictResourceGroupIsolation.enabled</code> est défini sur <code translate="no">true</code>, les répliques dont le groupe de ressources ne correspond à aucun groupe de ressources StreamingNode ne recevront pas d’affectation de StreamingNode tant que des StreamingNodes correspondants ne seront pas disponibles.</p>
<p>Pour plus d’exemples Helm, notamment sur les déploiements multiples et la bascule bleu-vert entre groupes de ressources, consultez la section « <a href="/docs/fr/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">Configurer plusieurs déploiements et l’isolation stricte des groupes de ressources</a> ».</p>
<h2 id="Use-declarative-api-to-manage-resource-group" class="common-anchor-header">Utilisation de l’API déclarative pour gérer les groupes de ressources<button data-href="#Use-declarative-api-to-manage-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><div class="alert note">
<p>Tous les exemples de code de cette page sont basés sur PyMilvus 3.0.5. Mettez à jour votre installation de PyMilvus avant de les exécuter.</p>
</div>
<ol>
<li><p>Créez un groupe de ressources.</p>
<p>Pour créer un groupe de ressources, exécutez la commande suivante après vous être connecté à une instance Milvus. L'extrait de code suivant part du principe que <code translate="no">default</code> est l'alias de votre connexion Milvus.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> pymilvus

<span class="hljs-comment"># A resource group name should be a string of 1 to 255 characters, starting with a letter or an underscore (_) and containing only numbers, letters, and underscores (_).</span>
name = <span class="hljs-string">&quot;rg&quot;</span>
node_num = <span class="hljs-number">0</span>

<span class="hljs-comment"># create a resource group that exactly hold no query node.</span>
<span class="hljs-keyword">try</span>:
    milvus_client.create_resource_group(name, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
    ))
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in creating resource group <span class="hljs-subst">{name}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Failed to create the resource group.&quot;</span>)
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Répertorier les groupes de ressources.</p>
<p>Une fois que vous avez créé un groupe de ressources, vous pouvez le voir dans la liste des groupes de ressources.</p>
<p>Pour afficher la liste des groupes de ressources d’une instance Milvus, procédez comme suit :</p>
<pre><code translate="no" class="language-python">rgs = milvus_client.list_resource_groups()
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group list: <span class="hljs-subst">{rgs}</span>&quot;</span>)

<span class="hljs-comment"># Resource group list: [&#x27;__default_resource_group&#x27;, &#x27;rg&#x27;]</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Décrire un groupe de ressources.</p>
<p>Vous pouvez demander à Milvus de décrire un groupe de ressources donné comme suit :</p>
<pre><code translate="no" class="language-python">info = milvus_client.describe_resource_group(name)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group description: <span class="hljs-subst">{info}</span>&quot;</span>)

<span class="hljs-comment"># Resource group description: </span>
<span class="hljs-comment"># ResourceGroupInfo:</span>
<span class="hljs-comment">#   &lt;name:rg1&gt;,     // resource group name</span>
<span class="hljs-comment">#   &lt;capacity:0&gt;,   // resource group capacity</span>
<span class="hljs-comment">#   &lt;num_available_node:1&gt;,  // resource group node num</span>
<span class="hljs-comment">#   &lt;num_loaded_replica:{}&gt;, // collection loaded replica num in resource group</span>
<span class="hljs-comment">#   &lt;num_outgoing_node:{}&gt;, // node num which still in use by replica in other resource group</span>
<span class="hljs-comment">#   &lt;num_incoming_node:{}&gt;, // node num which is in use by replica but belong to other resource group </span>
<span class="hljs-comment">#   &lt;config:{}&gt;,            // resource group config</span>
<span class="hljs-comment">#   &lt;nodes:[]&gt;              // node detail info</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Transférer des nœuds entre des groupes de ressources.</p>
<p>Vous remarquerez peut-être que le groupe de ressources décrit ne comporte encore aucun nœud de requête. Déplacez quelques nœuds du groupe de ressources par défaut vers celui que vous venez de créer, comme suit :
Supposons qu’il y ait actuellement 1 QueryNode dans le groupe <strong> de ressources __default_resource_group</strong> du cluster, et que nous souhaitions transférer un nœud vers <strong>le groupe de ressources</strong> créé.
 La commande `<code translate="no">update_resource_groups</code> ` garantit l’atomicité des modifications de configuration multiples ; ainsi, aucun état intermédiaire ne sera visible par Milvus.</p>
<pre><code translate="no" class="language-python">source = <span class="hljs-string">&#x27;__default_resource_group&#x27;</span>
target = <span class="hljs-string">&#x27;rg&#x27;</span>
expected_num_nodes_in_default = <span class="hljs-number">0</span>
expected_num_nodes_in_rg = <span class="hljs-number">1</span>

<span class="hljs-keyword">try</span>:
    milvus_client.update_resource_groups({
        source: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_default},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_default},
        ),
        target: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_rg},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: expected_num_nodes_in_rg},
        )
    })
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in move 1 node(s) from <span class="hljs-subst">{source}</span> to <span class="hljs-subst">{target}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went wrong while moving nodes.&quot;</span>)

<span class="hljs-comment"># After a while, succeeded in moving 1 node(s) from __default_resource_group to rg.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Chargement de collections et de partitions dans un groupe de ressources.</p>
<p>Dès qu’un groupe de ressources contient des nœuds de requête, vous pouvez y charger des collections. L’extrait de code suivant part du principe qu’une collection nommée <code translate="no">demo</code> existe déjà.</p>
<pre><code translate="no" class="language-python">collection_name = <span class="hljs-string">&quot;demo&quot;</span>

<span class="hljs-comment"># Milvus loads the collection to the default resource group.</span>
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>)

<span class="hljs-comment"># Or, you can ask Milvus load the collection to the desired resource group.</span>
<span class="hljs-comment"># make sure that query nodes num should be greater or equal to replica_number</span>
resource_groups = [<span class="hljs-string">&#x27;rg&#x27;</span>]
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>Vous pouvez également charger uniquement une partition dans un groupe de ressources et répartir ses répliques entre plusieurs groupes de ressources. L’exemple suivant part du principe qu’une collection nommée <code translate="no">Books</code> existe déjà et qu’elle comporte une partition nommée <code translate="no">Novels</code>.</p>
<pre><code translate="no" class="language-python">collection = <span class="hljs-string">&quot;Books&quot;</span>
partition = <span class="hljs-string">&quot;Novels&quot;</span>

<span class="hljs-comment"># Use the load method of a collection to load one of its partition</span>
milvus_client.load_partitions(collection, [partition], replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>Notez que <code translate="no">_resource_groups</code> est un paramètre facultatif ; si vous ne le spécifiez pas, Milvus chargera les répliques sur les nœuds de requête du groupe de ressources par défaut.</p>
<p>Pour que Milvus charge chaque réplique d’une collection dans un groupe de ressources distinct, assurez-vous que le nombre de groupes de ressources est égal au nombre de répliques.</p></li>
<li><p>Transférer des répliques entre des groupes de ressources.</p>
<p>Milvus utilise <a href="/docs/fr/replica.md">des répliques</a> pour assurer l’équilibrage de charge entre <a href="/docs/fr/glossary.md#Segment">les segments</a> répartis sur plusieurs nœuds de requête. Vous pouvez déplacer certaines répliques d’une collection d’un groupe de ressources vers un autre comme suit :</p>
<pre><code translate="no" class="language-python">source = <span class="hljs-string">&#x27;__default_resource_group&#x27;</span>
target = <span class="hljs-string">&#x27;rg&#x27;</span>
collection_name = <span class="hljs-string">&#x27;c&#x27;</span>
num_replicas = <span class="hljs-number">1</span>

<span class="hljs-keyword">try</span>:
    milvus_client.transfer_replica(source, target, collection_name, num_replicas)
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Succeeded in moving <span class="hljs-subst">{num_replicas}</span> replica(s) of <span class="hljs-subst">{collection_name}</span> from <span class="hljs-subst">{source}</span> to <span class="hljs-subst">{target}</span>.&quot;</span>)
<span class="hljs-keyword">except</span> Exception:
    <span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Something went wrong while moving replicas.&quot;</span>)

<span class="hljs-comment"># Succeeded in moving 1 replica(s) of c from __default_resource_group to rg.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Supprimer un groupe de ressources.</p>
<p>Vous pouvez supprimer à tout moment un groupe de ressources ne contenant aucun nœud de requête (<code translate="no">limits.node_num = 0</code>). Dans ce guide, le groupe de ressources <code translate="no">rg</code> comporte désormais un nœud de requête. Vous devez d’abord modifier la configuration <code translate="no">limits.node_num</code> du groupe de ressources pour la ramener à zéro.</p>
<pre><code translate="no" class="language-python">resource_group = <span class="hljs-string">&quot;rg
try:
    milvus_client.update_resource_groups({
        resource_group: ResourceGroupConfig(
            requests={&quot;</span>node_num<span class="hljs-string">&quot;: 0},
            limits={&quot;</span>node_num<span class="hljs-string">&quot;: 0},
        ),
    })
    milvus_client.drop_resource_group(resource_group)
    print(f&quot;</span>Succeeded <span class="hljs-keyword">in</span> dropping {resource_group}.<span class="hljs-string">&quot;)
except Exception:
    print(f&quot;</span>Something went wrong <span class="hljs-keyword">while</span> dropping {resource_group}.<span class="hljs-string">&quot;)
</span><button class="copy-code-btn"></button></code></pre></li>
</ol>
<p>Pour plus de détails, veuillez vous reporter aux <a href="https://github.com/milvus-io/pymilvus/blob/v2.4.3/examples/resource_group_declarative_api.py">exemples correspondants dans pymilvus</a></p>
<h2 id="A-good-practice-to-manage-cluster-scaling" class="common-anchor-header">Une bonne pratique pour gérer la mise à l’échelle du cluster<button data-href="#A-good-practice-to-manage-cluster-scaling" class="anchor-icon" translate="no">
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
    </button></h2><p>Actuellement, Milvus ne peut pas s’adapter de manière autonome (augmentation ou réduction) dans les environnements cloud natifs. Cependant, en utilisant <strong>l’API déclarative des groupes de ressources</strong> en conjonction avec l’orchestration des conteneurs, Milvus peut facilement assurer l’isolation et la gestion des ressources pour les nœuds de requête (QueryNodes).
Voici une bonne pratique pour gérer les nœuds de requête dans un environnement cloud :</p>
<div class="alert note">
<p>Si une collection chargée nécessite un nombre de répliques différent ou des groupes de ressources hôtes différents, appelez ` <code translate="no">alter_collection_properties()</code> ` avec ` <code translate="no">collection.replica.number</code> ` et ` <code translate="no">collection.resource_groups</code> ` — Milvus redimensionne et redistribue les répliques sur place tandis que la collection continue de traiter les requêtes. Le fait d’appeler à nouveau ` <code translate="no">load_collection()</code> ` pour appliquer les nouveaux paramètres relance l’intégralité du processus de chargement, ce qui remet la collection à l’état <strong>« Loading »</strong> et interrompt les requêtes en cours. Pour plus de détails, reportez-vous à la fonction <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Collections/alter_collection_properties.md">alter_collection_properties()</a>.</p>
</div>
<ol>
<li><p>Par défaut, Milvus crée un <strong> groupe de ressources __default_resource_group</strong>. Ce groupe de ressources ne peut pas être supprimé et sert également de groupe de ressources de chargement par défaut pour toutes les collections ; les QueryNodes redondants y sont toujours affectés. Par conséquent, nous pouvons créer un groupe de ressources en attente pour contenir les ressources QueryNode inutilisées, empêchant ainsi que celles-ci ne soient occupées par le <strong>__default_resource_group</strong>.</p>
<p>De plus, si nous appliquons strictement la contrainte <code translate="no">sum(.requests.nodeNum) &lt;= queryNodeNum</code>, nous pouvons contrôler avec précision l’affectation des QueryNodes au sein du cluster. Supposons qu’il n’y ait actuellement qu’un seul QueryNode dans le cluster et initialisons le cluster.
Voici un exemple de configuration :</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus.client.types <span class="hljs-keyword">import</span> ResourceGroupConfig

_PENDING_NODES_RESOURCE_GROUP=<span class="hljs-string">&quot;__pending_nodes&quot;</span>

<span class="hljs-keyword">def</span> <span class="hljs-title function_">init_cluster</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Init cluster with <span class="hljs-subst">{node_num}</span> nodes, all nodes will be put in default resource group&quot;</span>)
    <span class="hljs-comment"># create a pending resource group, which can used to hold the pending nodes that do not hold any data.</span>
    milvus_client.create_resource_group(name=_PENDING_NODES_RESOURCE_GROUP, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>}, <span class="hljs-comment"># this resource group can hold 0 nodes, no data will be load on it.</span>
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">10000</span>}, <span class="hljs-comment"># this resource group can hold at most 10000 nodes </span>
    ))

    <span class="hljs-comment"># update default resource group, which can used to hold the nodes that all initial node in it.</span>
    milvus_client.update_resource_groups({
        <span class="hljs-string">&quot;__default_resource_group&quot;</span>: ResourceGroupConfig(
            requests={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
            limits={<span class="hljs-string">&quot;node_num&quot;</span>: node_num},
            transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], <span class="hljs-comment"># recover missing node from pending resource group at high priority.</span>
            transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], <span class="hljs-comment"># recover redundant node to pending resource group at low priority.</span>
        )})
    milvus_client.create_resource_group(name=<span class="hljs-string">&quot;rg1&quot;</span>, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], 
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ))
    milvus_client.create_resource_group(name=<span class="hljs-string">&quot;rg2&quot;</span>, config=ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">0</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}], 
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ))

init_cluster(<span class="hljs-number">1</span>)
<button class="copy-code-btn"></button></code></pre>
<p>À l’aide du code d’exemple ci-dessus, nous créons un groupe de ressources nommé <strong>__pending_nodes</strong> destiné à contenir des QueryNodes supplémentaires. Nous créons également deux groupes de ressources spécifiques à l’utilisateur, nommés <strong>rg1</strong> et <strong>rg2</strong>. De plus, nous nous assurons que l’autre groupe de ressources donne la priorité à la récupération des QueryNodes manquants ou redondants à partir de <strong>__pending_nodes</strong>.</p></li>
<li><p>Extension horizontale du cluster</p>
<p>Supposons que nous disposions de la fonction d’évolutivité suivante :</p>
<pre><code translate="no" class="language-python">
<span class="hljs-keyword">def</span> <span class="hljs-title function_">scale_to</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-comment"># scale the querynode number in Milvus into node_num.</span>
    <span class="hljs-keyword">pass</span>
<button class="copy-code-btn"></button></code></pre>
<p>Nous pouvons utiliser l’API pour faire évoluer un groupe de ressources spécifique vers un nombre défini de QueryNodes sans affecter les autres groupes de ressources.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># scale rg1 into 3 nodes, rg2 into 1 nodes</span>
milvus_client.update_resource_groups({
    <span class="hljs-string">&quot;rg1&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">3</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">3</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
    <span class="hljs-string">&quot;rg2&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">1</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">1</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
})
scale_to(<span class="hljs-number">5</span>)
<span class="hljs-comment"># rg1 has 3 nodes, rg2 has 1 node, __default_resource_group has 1 node.</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Réduction de la taille du cluster</p>
<p>De la même manière, nous pouvons définir des règles de réduction de capacité qui donnent la priorité à la sélection de nœuds de requête issus du groupe de ressources <strong>__pending_nodes</strong>. Ces informations peuvent être obtenues via l’API <code translate="no">describe_resource_group</code>. Atteindre l’objectif de réduction de capacité d’un groupe de ressources spécifié.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># scale rg1 from 3 nodes into 2 nodes</span>
milvus_client.update_resource_groups({
    <span class="hljs-string">&quot;rg1&quot;</span>: ResourceGroupConfig(
        requests={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">2</span>},
        limits={<span class="hljs-string">&quot;node_num&quot;</span>: <span class="hljs-number">2</span>},
        transfer_from=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
        transfer_to=[{<span class="hljs-string">&quot;resource_group&quot;</span>: _PENDING_NODES_RESOURCE_GROUP}],
    ),
})

<span class="hljs-comment"># rg1 has 2 nodes, rg2 has 1 node, __default_resource_group has 1 node, __pending_nodes has 1 node.</span>
scale_to(<span class="hljs-number">4</span>)
<span class="hljs-comment"># scale the node in __pending_nodes</span>
<button class="copy-code-btn"></button></code></pre></li>
</ol>
<h2 id="How-resource-groups-interacts-with-multiple-replicas" class="common-anchor-header">Comment les groupes de ressources interagissent avec plusieurs répliques<button data-href="#How-resource-groups-interacts-with-multiple-replicas" class="anchor-icon" translate="no">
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
<li>Les répliques d’une même collection et les groupes de ressources entretiennent une relation N-à-N.</li>
<li>Lorsque plusieurs répliques d’une même collection sont chargées dans un même groupe de ressources, les nœuds de requête (QueryNodes) de ce groupe sont répartis de manière uniforme entre les répliques, ce qui garantit que la différence entre le nombre de nœuds de requête de chaque réplique ne dépasse pas 1.</li>
</ul>
<h1 id="Whats-next" class="common-anchor-header">Prochaines étapes<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h1><p>Pour déployer une instance Milvus multi-locataires, consultez les documents suivants :</p>
<ul>
<li><a href="/docs/fr/rbac.md">Activer le RBAC</a></li>
<li><a href="/docs/fr/users_and_roles.md">Utilisateurs et rôles</a></li>
</ul>
