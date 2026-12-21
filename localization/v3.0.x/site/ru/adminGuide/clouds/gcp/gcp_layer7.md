---
id: gcp_layer7.md
title: Настройка балансировщика нагрузки уровня 7 для Milvus на GCP
related_key: cluster
summary: >-
  Узнайте, как развернуть кластер Milvus за балансировщиком нагрузки уровня 7 на
  GCP.
---
<h1 id="Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="common-anchor-header">Настройка балансировщика нагрузки уровня 7 для Milvus на GCP<button data-href="#Set-up-a-Layer-7-Load-Balancer-for-Milvus-on-GCP" class="anchor-icon" translate="no">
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
    </button></h1><p>По сравнению с балансировщиком нагрузки уровня 4 балансировщик нагрузки уровня 7 предлагает интеллектуальные функции балансировки нагрузки и кэширования и является отличным выбором для облачных сервисов.</p>
<p>В этом руководстве описан процесс настройки балансировщика нагрузки уровня 7 для кластера Milvus, уже работающего за балансировщиком нагрузки уровня 4.</p>
<h3 id="Before-your-start" class="common-anchor-header">Перед началом<button data-href="#Before-your-start" class="anchor-icon" translate="no">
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
    </button></h3><ul>
<li><p>В вашей учётной записи GCP уже существует проект.</p>
<p>Чтобы создать проект, ознакомьтесь с разделом <a href="https://cloud.google.com/resource-manager/docs/creating-managing-projects">«Создание проектов и управление ими</a>». Название проекта, используемого в этом руководстве, — <strong>milvus-testing-nonprod</strong>.</p></li>
<li><p>У вас локально установлены <a href="https://cloud.google.com/sdk/docs/quickstart#installing_the_latest_version">gcloud CLI</a>, <a href="https://kubernetes.io/docs/tasks/tools/">kubectl</a> и <a href="https://helm.sh/docs/intro/install/">Helm</a>, либо вы решили вместо этого использовать <a href="https://cloud.google.com/shell">Cloud Shell</a> на основе браузера.</p></li>
<li><p>Вы <a href="https://cloud.google.com/sdk/docs/install-sdk#initializing_the">инициализировали CLI gcloud</a> с помощью учетных данных вашей учетной записи GCP.</p></li>
<li><p>Вы <a href="/docs/ru/gcp.md">развернули кластер Milvus за балансировщиком нагрузки уровня 4 на GCP</a>.</p></li>
</ul>
<h3 id="Tweak-Milvus-configurations" class="common-anchor-header">Настройка конфигураций Milvus<button data-href="#Tweak-Milvus-configurations" class="anchor-icon" translate="no">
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
    </button></h3><p>В данном руководстве предполагается, что вы уже <a href="/docs/ru/gcp.md">развернули кластер Milvus за балансировщиком нагрузки уровня 4 на GCP</a>.</p>
<p>Перед настройкой балансировщика нагрузки уровня 7 для этого кластера Milvus выполните следующую команду, чтобы удалить балансировщик нагрузки уровня 4.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus --<span class="hljs-built_in">set</span> service.type=ClusterIP
<button class="copy-code-btn"></button></code></pre>
<p>В качестве бэкенд-сервиса балансировщика нагрузки уровня 7 Milvus должен соответствовать <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/ingress-http2">определенным требованиям к шифрованию</a>, чтобы он мог понимать HTTP/2-запросы от балансировщика нагрузки. Поэтому вам необходимо включить TLS в кластере Milvus следующим образом.</p>
<pre><code translate="no" class="language-bash">helm upgrade my-release milvus/milvus -f tls.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Содержимое файла tls.yaml:</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">extraConfigFiles:</span>
  <span class="hljs-attr">user.yaml:</span> <span class="hljs-string">|+
    common:
      security:
        tlsMode: 1
</span><button class="copy-code-btn"></button></code></pre>
<h3 id="Set-up-a-health-check-endpoint" class="common-anchor-header">Настройте конечную точку проверки работоспособности<button data-href="#Set-up-a-health-check-endpoint" class="anchor-icon" translate="no">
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
    </button></h3><p>Для обеспечения доступности сервиса балансировка нагрузки уровня 7 на GCP требует проверки работоспособности бэкенд-сервиса. Поэтому нам необходимо настроить BackendConfig для обертывания конечной точки проверки работоспособности и связать BackendConfig с сервисом Milvus с помощью аннотаций.</p>
<p>Ниже приведён фрагмент кода с настройками BackendConfig. Сохраните его как файл « <code translate="no">backendconfig.yaml</code> » для дальнейшего использования.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">cloud.google.com/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">BackendConfig</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-backendconfig</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">healthCheck:</span>
    <span class="hljs-attr">port:</span> <span class="hljs-number">9091</span>
    <span class="hljs-attr">requestPath:</span> <span class="hljs-string">/healthz</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">HTTP</span>
<button class="copy-code-btn"></button></code></pre>
<p>Затем выполните следующую команду, чтобы создать конечную точку проверки работоспособности.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f backendconfig.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Наконец, обновите аннотации службы Milvus, чтобы указать балансировщику нагрузки уровня 7, который мы создадим позже, выполнять проверки работоспособности с использованием только что созданной конечной точки.</p>
<pre><code translate="no" class="language-bash">kubectl annotate service my-release-milvus \
    cloud.google.com/app-protocols=<span class="hljs-string">&#x27;{&quot;milvus&quot;:&quot;HTTP2&quot;}&#x27;</span> \
    cloud.google.com/backend-config=<span class="hljs-string">&#x27;{&quot;default&quot;: &quot;my-release-backendconfig&quot;}&#x27;</span> \
    cloud.google.com/neg=<span class="hljs-string">&#x27;{&quot;ingress&quot;: true}&#x27;</span> --overwrite
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li><p>Что касается первой аннотации,</p>
<p>Milvus изначально поддерживает gRPC, который основан на HTTP/2. Поэтому мы можем использовать HTTP/2 в качестве протокола связи между балансировщиком нагрузки уровня 7 и Milvus.</p></li>
<li><p>Что касается второй аннотации,</p>
<p>Milvus предоставляет конечную точку проверки работоспособности только через gRPC и HTTP/1. Нам необходимо настроить BackendConfig, чтобы обернуть конечную точку проверки работоспособности и связать её со службой Milvus, чтобы балансировщик нагрузки уровня 7 запрашивал эту конечную точку для проверки работоспособности Milvus.</p></li>
<li><p>Что касается третьего примечания,</p>
<p>в ней предлагается создать группу сетевых конечных точек (NEG) после создания Ingress. При использовании NEG с GKE Ingress контроллер Ingress автоматизирует все аспекты настройки балансировщика нагрузки. Сюда входит создание виртуального IP-адреса, правил переадресации, проверок работоспособности, правил брандмауэра и т. д. Подробности см. в <a href="https://cloud.google.com/kubernetes-engine/docs/how-to/container-native-load-balancing">документации Google Cloud</a>.</p></li>
</ul>
</div>
<h3 id="Prepare-TLS-certificates" class="common-anchor-header">Подготовка сертификатов TLS<button data-href="#Prepare-TLS-certificates" class="anchor-icon" translate="no">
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
    </button></h3><p>Для работы TLS требуются сертификаты. <strong>Существует два способа создания сертификатов: самостоятельное управление и управление со стороны Google.</strong></p>
<p>В данном руководстве в качестве доменного имени для доступа к нашему сервису Milvus используется <strong>my-release.milvus.io</strong>.</p>
<h4 id="Create-self-managed-certificates" class="common-anchor-header">Создание сертификатов с самостоятельным управлением</h4><p>Выполните следующие команды для создания сертификата.</p>
<pre><code translate="no" class="language-bash"><span class="hljs-comment"># Generates a tls.key.</span>
openssl genrsa -out tls.key 2048

<span class="hljs-comment"># Creates a certificate and signs it with the preceding key.</span>
openssl req -new -key tls.key -out tls.csr \
    -subj <span class="hljs-string">&quot;/CN=my-release.milvus.io&quot;</span>

openssl x509 -req -days 99999 -<span class="hljs-keyword">in</span> tls.csr -signkey tls.key \
    -out tls.crt
<button class="copy-code-btn"></button></code></pre>
<p>Затем создайте секрет в вашем кластере GKE с этими файлами для дальнейшего использования.</p>
<pre><code translate="no" class="language-bash">kubectl create secret tls my-release-milvus-tls --cert=./tls.crt --key=./tls.key
<button class="copy-code-btn"></button></code></pre>
<h4 id="Create-Google-managed-certificates" class="common-anchor-header">Создание сертификатов, управляемых Google</h4><p>Приведенный ниже фрагмент кода представляет собой настройку ManagedCertificate. Сохраните его как файл « <code translate="no">managed-crt.yaml</code> » для дальнейшего использования.</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.gke.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">ManagedCertificate</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus-tls</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">domains:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
<button class="copy-code-btn"></button></code></pre>
<p>Создайте управляемый сертификат, применив настройку к вашему кластеру GKE следующим образом:</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ./managed-crt.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Это может занять некоторое время. Вы можете проверить ход выполнения, запустив</p>
<pre><code translate="no" class="language-bash">kubectl get -f ./managed-crt.yaml -o yaml -w
<button class="copy-code-btn"></button></code></pre>
<p>Вывод должен быть примерно таким:</p>
<pre><code translate="no" class="language-shell">status:
  certificateName: mcrt-34446a53-d639-4764-8438-346d7871a76e
  certificateStatus: Provisioning
  domainStatus:
  - domain: my-release.milvus.io
    status: Provisioning
<button class="copy-code-btn"></button></code></pre>
<p>Как только <strong>status сертификата</strong> изменится на <strong>«Active»</strong>, вы сможете настроить балансировщик нагрузки.</p>
<h3 id="Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="common-anchor-header">Создайте Ingress для генерации балансировщика нагрузки уровня 7<button data-href="#Create-an-Ingress-to-generate-a-Layer-7-Load-Balancer" class="anchor-icon" translate="no">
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
    </button></h3><p>Создайте файл YAML с одним из следующих фрагментов кода.</p>
<ul>
<li><p>Использование самостоятельно управляемых сертификатов</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">tls:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">hosts:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">secretName:</span> <span class="hljs-string">my-release-milvus-tls</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
<li><p>Использование сертификатов, управляемых Google</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">networking.k8s.io/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Ingress</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
  <span class="hljs-attr">namespace:</span> <span class="hljs-string">default</span>
  <span class="hljs-attr">annotations:</span>
    <span class="hljs-attr">networking.gke.io/managed-certificates:</span> <span class="hljs-string">&quot;my-release-milvus-tls&quot;</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">rules:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">host:</span> <span class="hljs-string">my-release.milvus.io</span>
    <span class="hljs-attr">http:</span>
      <span class="hljs-attr">paths:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">path:</span> <span class="hljs-string">/</span>
        <span class="hljs-attr">pathType:</span> <span class="hljs-string">Prefix</span>
        <span class="hljs-attr">backend:</span>
          <span class="hljs-attr">service:</span>
            <span class="hljs-attr">name:</span> <span class="hljs-string">my-release-milvus</span>
            <span class="hljs-attr">port:</span>
              <span class="hljs-attr">number:</span> <span class="hljs-number">19530</span>
<button class="copy-code-btn"></button></code></pre></li>
</ul>
<p>Затем вы можете создать Ingress, применив этот файл к вашему кластеру GKE.</p>
<pre><code translate="no" class="language-bash">kubectl apply -f ingress.yaml
<button class="copy-code-btn"></button></code></pre>
<p>Теперь дождитесь, пока Google настроит балансировщик нагрузки уровня 7. Вы можете проверить ход выполнения, запустив</p>
<pre><code translate="no" class="language-bash">kubectl  -f ./config/samples/ingress.yaml get -w
<button class="copy-code-btn"></button></code></pre>
<p>Вывод должен быть примерно таким:</p>
<pre><code translate="no" class="language-shell">NAME                CLASS    HOSTS                  ADDRESS   PORTS   AGE
my-release-milvus   &lt;none&gt;   my-release.milvus.io             80      4s
my-release-milvus   &lt;none&gt;   my-release.milvus.io   34.111.144.65   80, 443   41m
<button class="copy-code-btn"></button></code></pre>
<p>Как только в поле <strong>ADDRESS</strong> отобразится IP-адрес, балансировщик нагрузки уровня 7 будет готов к использованию. В приведенном выше выводе отображаются оба порта: 80 и 443. Помните, что в ваших же интересах всегда следует использовать порт 443.</p>
<h2 id="Verify-the-connection-through-the-Layer-7-load-balancer" class="common-anchor-header">Проверка подключения через балансировщик нагрузки уровня 7<button data-href="#Verify-the-connection-through-the-Layer-7-load-balancer" class="anchor-icon" translate="no">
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
    </button></h2><p>В этом руководстве используется PyMilvus для проверки подключения к сервису Milvus, расположенному за только что созданным нами балансировщиком нагрузки уровня 7. Подробные инструкции <a href="https://milvus.io/docs/v2.3.x/example_code.md">см. здесь</a>.</p>
<p>Обратите внимание, что параметры подключения зависят от выбранного вами способа управления сертификатами, описанного в разделе <a href="#prepare-tls-certificates">«Подготовка TLS-сертификатов</a>».</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> MilvusClient

<span class="hljs-comment"># For self-managed certificates, include the certificate path when initializing the client.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_pem_path=<span class="hljs-string">&quot;tls.crt&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)

<span class="hljs-comment"># For Google-managed certificates, omit server_pem_path.</span>
client = MilvusClient(
    uri=<span class="hljs-string">&quot;https://34.111.144.65:443&quot;</span>,
    server_name=<span class="hljs-string">&quot;my-release.milvus.io&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<div class="alert note">
<ul>
<li>IP-адрес и номер порта в <strong>параметре `uri`</strong> должны совпадать с теми, которые указаны в конце раздела <a href="#create-an-ingress-to-generate-a-layer-7-load-balancer">«Создание Ingress для генерации балансировщика нагрузки уровня 7</a>».</li>
<li>Если вы настроили запись DNS для сопоставления вашего доменного имени с IP-адресом хоста, замените IP-адрес в <strong>параметре `uri`</strong> на доменное имя и опустите <strong>параметр `server_name`</strong>.</li>
</ul>
</div>
