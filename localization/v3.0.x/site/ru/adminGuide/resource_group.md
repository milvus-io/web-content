---
id: resource_group.md
related_key: Manage Resource Groups
summary: 'Узнайте, как управлять группами ресурсов.'
title: Управление группами ресурсов
---
<h1 id="Manage-Resource-Groups" class="common-anchor-header">Управление группами ресурсов<button data-href="#Manage-Resource-Groups" class="anchor-icon" translate="no">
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
    </button></h1><p>В Milvus можно использовать группы ресурсов для физической изоляции определенных узлов запросов от остальных. В этом руководстве описано, как создавать и управлять настраиваемыми группами ресурсов, а также перемещать узлы между ними.</p>
<h2 id="What-is-a-resource-group" class="common-anchor-header">Что такое группа ресурсов<button data-href="#What-is-a-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>Группа ресурсов может содержать несколько или все узлы запросов в кластере Milvus. Вы сами решаете, как распределить узлы запросов между группами ресурсов, исходя из того, что наиболее целесообразно в вашем случае. Например, в сценарии с несколькими коллекциями вы можете распределить соответствующее количество узлов запросов по каждой группе ресурсов и загрузить коллекции в разные группы ресурсов, чтобы операции внутри каждой коллекции были физически независимы от операций в других коллекциях.</p>
<p>Обратите внимание, что экземпляр Milvus при запуске поддерживает группу ресурсов по умолчанию, в которой находятся все узлы запросов, и называет её <strong>__default_resource_group</strong>.</p>
<p>Начиная с версии 2.4.1, Milvus предоставляет декларативный API групп ресурсов, а старый API групп ресурсов признан устаревшим. Новый декларативный API позволяет пользователям обеспечить идемпотентность и упростить вторичную разработку в облачных средах.</p>
<h2 id="Concepts-of-resource-group" class="common-anchor-header">Понятия, связанные с группами ресурсов<button data-href="#Concepts-of-resource-group" class="anchor-icon" translate="no">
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
    </button></h2><p>Группа ресурсов описывается конфигурацией группы ресурсов:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;requests&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;limits&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;nodeNum&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_from&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg1&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;transfer_to&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-punctuation">{</span> <span class="hljs-attr">&quot;resource_group&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rg2&quot;</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<ul>
<li>Атрибут <strong>requests</strong> определяет условия, которым должна соответствовать группа ресурсов.</li>
<li>Атрибут ` <strong>limits</strong> ` задает максимальные ограничения для группы ресурсов.</li>
<li>Атрибуты ` <strong>transfer_from</strong> ` и <strong>`transfer_to`</strong> описывают, из каких групп ресурсов данная группа ресурсов должна в первую очередь получать ресурсы и в какие группы ресурсов она должна передавать ресурсы, соответственно.</li>
</ul>
<p>Как только конфигурация группы ресурсов изменяется, Milvus максимально корректирует текущие ресурсы узла запросов в соответствии с новой конфигурацией, обеспечивая, чтобы все группы ресурсов в конечном итоге соответствовали следующему условию:</p>
<p><code translate="no">.requests.nodeNum &lt; nodeNumOfResourceGroup &lt; .limits.nodeNum.</code></p>
<p>За исключением следующих случаев:</p>
<ul>
<li>Когда количество узлов запросов (QueryNodes) в кластере Milvus недостаточно, т. е. <code translate="no">NumOfQueryNode &lt; sum(.requests.nodeNum)</code>, всегда будут группы ресурсов, не имеющие достаточного количества узлов запросов.</li>
<li>Когда количество узлов запросов (QueryNodes) в кластере Milvus превышает необходимое, т. е. <code translate="no">NumOfQueryNode &gt; sum(.limits.nodeNum)</code>, избыточные узлы запросов всегда будут сначала размещаться в группе <strong> ресурсов __default_resource_group</strong>.</li>
</ul>
<p>Конечно, если количество QueryNodes в кластере изменится, Milvus будет постоянно пытаться адаптироваться, чтобы соответствовать конечным условиям. Поэтому вы можете сначала применить изменения конфигурации групп ресурсов, а затем выполнить масштабирование QueryNodes.</p>
<h2 id="Use-environment-variable-based-static-resource-groups" class="common-anchor-header">Использование статических групп ресурсов на основе переменных среды<button data-href="#Use-environment-variable-based-static-resource-groups" class="anchor-icon" translate="no">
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
<p>Для настройки <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> с помощью <a href="/docs/ru/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">групп развертывания</a> Helm требуется диаграмма Milvus Helm версии <code translate="no">5.0.36</code> или более поздней. Более ранние версии диаграммы игнорируют поле <code translate="no">groups</code> без выдачи ошибок. В других конфигурациях Kubernetes установите переменную среды непосредственно в спецификации под.</p>
</div>
<p>В развертываниях Kubernetes рекомендуемый способ обеспечить стабильное размещение узлов QueryNode и StreamingNode — назначить статический лейбл группы ресурсов с помощью переменной среды. Установите <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> в спецификации под, и Milvus зарегистрирует сессию узла с лейблом сервера <code translate="no">RESOURCE_GROUP</code>.</p>
<p>Для QueryNodes Milvus использует этот лейбл сервера в качестве группы ресурсов узла. Если указанная группа ресурсов не существует на момент присоединения QueryNode с данным лейблом к кластеру, Milvus создает её автоматически, установив для <code translate="no">requests.nodeNum</code> значение <code translate="no">0</code> и высокое значение <code translate="no">limits.nodeNum</code>. Позже вы всё равно сможете использовать декларативный API групп ресурсов для настройки конфигурации группы ресурсов.</p>
<p>Для StreamingNodes та же метка идентифицирует группу ресурсов StreamingNode. Она используется для изоляции групп ресурсов, связанных с потоковой передачей данных, включая параметры <code translate="no">streaming.primaryResourceGroup</code> и <code translate="no">streaming.strictResourceGroupIsolation.enabled</code>.</p>
<p>Эта модель предпочтительна для облачных и мульти-AZ развертываний, поскольку принадлежность к группе ресурсов зависит от идентичности под и правил планирования. Например, если все под в Deployment, привязанном к конкретной зоне доступности (AZ), имеют одинаковую переменную среды группы ресурсов, то под, заменяющие вышедшие из строя, автоматически присоединяются к той же группе ресурсов Milvus без необходимости ручной операции переноса на другой узел.</p>
<p>Следующие значения Helm разделяют QueryNode и StreamingNode на две статические группы ресурсов. Метки Kubernetes и значения <code translate="no">nodeSelector</code> управляют размещением, а <code translate="no">MILVUS_SERVER_LABEL_RESOURCE_GROUP</code> — членством в группе ресурсов Milvus.</p>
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
<p>После запуска под настройте план нагрузки с помощью динамической конфигурации в etcd. Не используйте <code translate="no">user.yaml</code> для переключений по схеме «синий-зеленый» или переключений плана нагрузки во время работы, поскольку <code translate="no">user.yaml</code> генерируется Helm и вступает в силу только после перезапуска Milvus. В следующих командах предполагается, что корневой путь Milvus — <code translate="no">by-dev</code>, что является значением по умолчанию для установок Helm. Если в вашем релизе используется другой корневой путь, замените <code translate="no">by-dev</code> на ваш настроенный корневой путь.</p>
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
<p>В этом примере Milvus загружает две реплики запросов и размещает их по адресам <code translate="no">rg-a</code> и <code translate="no">rg-b</code>. Назначение StreamingNode также изолируется по группам ресурсов. Если для параметра <code translate="no">streaming.strictResourceGroupIsolation.enabled</code> установлено значение <code translate="no">true</code>, то реплики, чья группа ресурсов не имеет соответствующей группы ресурсов StreamingNode, не получат назначение StreamingNode до тех пор, пока не станут доступны соответствующие StreamingNodes.</p>
<p>Дополнительные примеры использования Helm, включая несколько Deployments и переключение групп ресурсов по схеме «синий-зелёный», см. в разделе <a href="/docs/ru/configure-helm.md#Configure-multiple-Deployments-and-strict-resource-group-isolation">«Настройка нескольких Deployments и строгая изоляция групп ресурсов</a>».</p>
<h2 id="Use-declarative-api-to-manage-resource-group" class="common-anchor-header">Используйте декларативный API для управления группами ресурсов<button data-href="#Use-declarative-api-to-manage-resource-group" class="anchor-icon" translate="no">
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
<p>Все примеры кода на этой странице приведены для PyMilvus 3.0.5. Перед их запуском обновите свою установку PyMilvus.</p>
</div>
<ol>
<li><p>Создайте группу ресурсов.</p>
<p>Чтобы создать группу ресурсов, выполните следующее после подключения к экземпляру Milvus. В приведенном ниже фрагменте кода предполагается, что <code translate="no">default</code> — это псевдоним вашего подключения к Milvus.</p>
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
<li><p>Вывод списка групп ресурсов.</p>
<p>После создания группы ресурсов вы сможете увидеть её в списке групп ресурсов.</p>
<p>Чтобы просмотреть список групп ресурсов в экземпляре Milvus, выполните следующие действия:</p>
<pre><code translate="no" class="language-python">rgs = milvus_client.list_resource_groups()
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;Resource group list: <span class="hljs-subst">{rgs}</span>&quot;</span>)

<span class="hljs-comment"># Resource group list: [&#x27;__default_resource_group&#x27;, &#x27;rg&#x27;]</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Описать группу ресурсов.</p>
<p>Вы можете заставить Milvus описать нужную группу ресурсов следующим образом:</p>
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
<li><p>Перемещение узлов между группами ресурсов.</p>
<p>Вы можете заметить, что в описанной группе ресурсов пока нет ни одного узла запросов. Переместите несколько узлов из группы ресурсов по умолчанию в созданную вами группу следующим образом:
Предположим, что в группе <strong> ресурсов __default_resource_group</strong> кластера в настоящее время находится 1 узел запросов (QueryNode), и мы хотим перенести один узел в созданную <strong>группу ресурсов (rg)</strong>.
 Команда `<code translate="no">update_resource_groups</code> ` обеспечивает атомарность при выполнении нескольких изменений конфигурации, поэтому промежуточные состояния будут невидимы для Milvus.</p>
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
<li><p>Загрузите коллекции и партиции в группу ресурсов.</p>
<p>Как только в группе ресурсов появятся узлы запросов, вы сможете загрузить коллекции в эту группу ресурсов. В следующем фрагменте кода предполагается, что коллекция с именем <code translate="no">demo</code> уже существует.</p>
<pre><code translate="no" class="language-python">collection_name = <span class="hljs-string">&quot;demo&quot;</span>

<span class="hljs-comment"># Milvus loads the collection to the default resource group.</span>
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>)

<span class="hljs-comment"># Or, you can ask Milvus load the collection to the desired resource group.</span>
<span class="hljs-comment"># make sure that query nodes num should be greater or equal to replica_number</span>
resource_groups = [<span class="hljs-string">&#x27;rg&#x27;</span>]
milvus_client.load_collection(collection_name, replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>Кроме того, можно просто загрузить раздел в группу ресурсов, при этом его реплики будут распределены между несколькими группами ресурсов. В приведенном ниже примере предполагается, что коллекция с именем <code translate="no">Books</code> уже существует и в ней есть раздел с именем <code translate="no">Novels</code>.</p>
<pre><code translate="no" class="language-python">collection = <span class="hljs-string">&quot;Books&quot;</span>
partition = <span class="hljs-string">&quot;Novels&quot;</span>

<span class="hljs-comment"># Use the load method of a collection to load one of its partition</span>
milvus_client.load_partitions(collection, [partition], replica_number=<span class="hljs-number">2</span>, _resource_groups=resource_groups)
<button class="copy-code-btn"></button></code></pre>
<p>Обратите внимание, что <code translate="no">_resource_groups</code> является необязательным параметром, и если его не указать, Milvus загрузит реплики на узлы запросов в группе ресурсов по умолчанию.</p>
<p>Чтобы Milvus загружал каждую реплику коллекции в отдельную группу ресурсов, убедитесь, что количество групп ресурсов равно количеству реплик.</p></li>
<li><p>Перенос реплик между группами ресурсов.</p>
<p>Milvus использует <a href="/docs/ru/replica.md">реплики</a> для обеспечения балансировки нагрузки между <a href="/docs/ru/glossary.md#Segment">сегментами</a>, распределенными по нескольким узлам запросов. Переместить определенные реплики коллекции из одной группы ресурсов в другую можно следующим образом:</p>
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
<li><p>Удаление группы ресурсов.</p>
<p>Вы можете в любой момент удалить группу ресурсов, не содержащую ни одного узла запросов (<code translate="no">limits.node_num = 0</code>). В данном руководстве группа ресурсов <code translate="no">rg</code> в настоящее время содержит один узел запросов. Сначала необходимо изменить конфигурацию <code translate="no">limits.node_num</code> группы ресурсов, установив значение равным нулю.</p>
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
<p>Более подробную информацию см. в <a href="https://github.com/milvus-io/pymilvus/blob/v2.4.3/examples/resource_group_declarative_api.py">соответствующих примерах в pymilvus</a></p>
<h2 id="A-good-practice-to-manage-cluster-scaling" class="common-anchor-header">Рекомендации по управлению масштабированием кластера<button data-href="#A-good-practice-to-manage-cluster-scaling" class="anchor-icon" translate="no">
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
    </button></h2><p>В настоящее время Milvus не может самостоятельно масштабироваться в облачных средах. Однако, используя <strong>API декларативных групп ресурсов</strong> в сочетании с оркестрацией контейнеров, Milvus может легко обеспечить изоляцию ресурсов и управление узлами запросов (QueryNodes).
Ниже приведена рекомендуемая практика управления узлами запросов в облачной среде:</p>
<div class="alert note">
<p>Если загруженной коллекции требуется другое количество реплик или другие группы ресурсов хостов, вызовите ` <code translate="no">alter_collection_properties()</code> ` с параметрами ` <code translate="no">collection.replica.number</code> ` и ` <code translate="no">collection.resource_groups</code> ` — Milvus изменит размер и перераспределит реплики на месте, пока коллекция продолжает обслуживать запросы. Повторный вызов ` <code translate="no">load_collection()</code> ` для применения новых настроек запустит весь процесс загрузки заново, вернув коллекцию в состояние <strong>«Loading»</strong> и прервав выполняемые запросы. Подробности см. в описании функции <a href="https://milvus.io/api-reference/pymilvus/v3.0.x/MilvusClient/Collections/alter_collection_properties.md">alter_collection_properties()</a>.</p>
</div>
<ol>
<li><p>По умолчанию Milvus создаёт группу <strong> ресурсов __default_resource_group</strong>. Эту группу ресурсов нельзя удалить; она также служит группой ресурсов загрузки по умолчанию для всех коллекций, и ей всегда назначаются избыточные узлы QueryNode. Поэтому мы можем создать группу ресурсов в режиме ожидания для хранения неиспользуемых ресурсов QueryNode, предотвращая их захват группой ресурсов <strong>__default_resource_group</strong>.</p>
<p>Кроме того, если строго соблюдать ограничение <code translate="no">sum(.requests.nodeNum) &lt;= queryNodeNum</code>, можно точно контролировать распределение узлов QueryNode в кластере. Предположим, что в данный момент в кластере находится только один узел QueryNode, и инициализируем кластер.
Вот пример настройки:</p>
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
<p>Используя приведённый выше пример кода, мы создаём группу ресурсов с именем <strong>__pending_nodes</strong> для хранения дополнительных узлов QueryNode. Мы также создаём две пользовательские группы ресурсов с именами <strong>rg1</strong> и <strong>rg2</strong>. Кроме того, мы обеспечиваем, чтобы другая группа ресурсов отдавала приоритет восстановлению отсутствующих или избыточных узлов QueryNode из <strong> группы __pending_nodes</strong>.</p></li>
<li><p>Горизонтальное масштабирование кластера</p>
<p>Предположим, что у нас есть следующая функция масштабирования:</p>
<pre><code translate="no" class="language-python">
<span class="hljs-keyword">def</span> <span class="hljs-title function_">scale_to</span>(<span class="hljs-params">node_num: <span class="hljs-built_in">int</span></span>):
    <span class="hljs-comment"># scale the querynode number in Milvus into node_num.</span>
    <span class="hljs-keyword">pass</span>
<button class="copy-code-btn"></button></code></pre>
<p>Мы можем использовать API для масштабирования конкретной группы ресурсов до заданного количества узлов QueryNode без влияния на другие группы ресурсов.</p>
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
<li><p>Уменьшение масштаба кластера</p>
<p>Аналогичным образом мы можем установить правила уменьшения масштаба, которые отдают приоритет выбору узлов запросов из группы ресурсов <strong>`__pending_nodes`</strong>. Эту информацию можно получить с помощью API <code translate="no">describe_resource_group</code>. Достижение цели уменьшения масштаба указанной группы ресурсов.</p>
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
<h2 id="How-resource-groups-interacts-with-multiple-replicas" class="common-anchor-header">Как группы ресурсов взаимодействуют с несколькими репликами<button data-href="#How-resource-groups-interacts-with-multiple-replicas" class="anchor-icon" translate="no">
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
<li>Между репликами одной коллекции и группами ресурсов существует связь «N к N».</li>
<li>Когда несколько реплик одной коллекции загружаются в одну группу ресурсов, узлы QueryNodes этой группы равномерно распределяются между репликами, что гарантирует, что разница в количестве узлов QueryNodes у каждой реплики не превышает 1.</li>
</ul>
<h1 id="Whats-next" class="common-anchor-header">Что дальше<button data-href="#Whats-next" class="anchor-icon" translate="no">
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
    </button></h1><p>Чтобы развернуть многопользовательский экземпляр Milvus, ознакомьтесь со следующими материалами:</p>
<ul>
<li><a href="/docs/ru/rbac.md">Включение RBAC</a></li>
<li><a href="/docs/ru/users_and_roles.md">Пользователи и роли</a></li>
</ul>
