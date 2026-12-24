---
id: function-chain-reference.md
title: Справочник по цепочке функцийCompatible with Milvus 3.0.0+
summary: >-
  Справочник по этапам цепочки функций, операторам, встроенным выражениям,
  правилам слияния при гибридном поиске и ограничениям совместимости.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Reference" class="common-anchor-header">Справочник по цепочке функций<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Reference" class="anchor-icon" translate="no">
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
    </button></h1><p>Используйте Function Chain для настройки способа объединения, оценки, упорядочивания и отсеивания кандидатов, полученных в результате поиска и <a href="/docs/ru/multi-vector-search.md">гибридного поиска</a>. В данном справочнике описаны структура цепочки, операторы, встроенные выражения, поведение на отдельных этапах, минимальные требования к версии и ограничения совместимости.</p>
<p>Полное пошаговое руководство по работе см. в разделе <a href="/docs/ru/get-started-with-function-chain.md">«Начало работы с цепочкой функций</a>». Руководства, ориентированные на конкретные задачи, см. в разделах <a href="/docs/ru/rerank-hybrid-search-with-function-chain.md">«Переранжирование гибридного поиска с помощью цепочки функций</a>», <a href="/docs/ru/rerank-with-xgboost.md">«Переранжирование с помощью XGBoost</a>» и <a href="/docs/ru/choose-between-function-chain-and-rerank-functions.md">«Выбор между цепочкой функций и функциями переранжирования</a>». Модель выполнения в QueryNodes и Proxy см. в разделе <a href="/docs/ru/function-chain-overview.md">«Обзор цепочки функций</a>».</p>
<h2 id="Version-requirements" class="common-anchor-header">Требования к версии<button data-href="#Version-requirements" class="anchor-icon" translate="no">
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
    </button></h2><p>Минимальная версия сервера в зависимости от функциональных возможностей:</p>
<table>
<thead>
<tr><th style="text-align:left">Возможность</th><th style="text-align:left">Минимальная версия сервера</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Обычный поиск <code translate="no">L0_RERANK</code> и <code translate="no">L2_RERANK</code>, включая <code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Milvus v3.0.0</td></tr>
<tr><td style="text-align:left"><code translate="no">L1_RERANK</code> stage</td><td style="text-align:left">Milvus v3.0.1</td></tr>
<tr><td style="text-align:left">Гибридный поиск <code translate="no">merge</code> на верхнем уровне <code translate="no">L2_RERANK</code> и для каждого подпоиска <code translate="no">L0_RERANK</code> / <code translate="no">L1_RERANK</code></td><td style="text-align:left">Milvus v3.0.3</td></tr>
<tr><td style="text-align:left">Пути динамических полей (<code translate="no">$meta[...]</code>) в качестве входных данных выражений</td><td style="text-align:left">Milvus v3.0.3</td></tr>
</tbody>
</table>
<h2 id="Anatomy-of-a-function-chain" class="common-anchor-header">Структура цепочки функций<button data-href="#Anatomy-of-a-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>Цепочка функций состоит из трёх уровней: <strong>этапа</strong> выполнения, упорядоченной последовательности <strong>операторов</strong> и <strong>выражений</strong>, вычисляемых внутри операторов <code translate="no">map</code>.</p>
<p>В приведённом ниже фрагменте структуры опущены аргументы выражений (они указаны в разделах <a href="#operators">«Операторы»</a> и <a href="#built-in-expressions">«Встроенные выражения»</a>):</p>
<pre><code translate="no" class="language-python">article_chain = (
<span class="highlighted-wrapper-line">    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)</span>
<span class="highlighted-wrapper-line">    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;freshness&quot;</span>, fn.decay(...))  <span class="hljs-comment"># Derive a freshness score from published_at.</span></span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.num_combine(...))  <span class="hljs-comment"># Rewrite $score using multiple signals.</span>
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">3</span>)
)
<button class="copy-code-btn"></button></code></pre>
<p>Каждый уровень выполняет свою роль:</p>
<table>
<thead>
<tr><th style="text-align:left">Уровень</th><th style="text-align:left">Роль</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong>Этап</strong></td><td style="text-align:left">Определяет, где выполняется цепочка: <code translate="no">FunctionChainStage.L0_RERANK</code>, <code translate="no">L1_RERANK</code> или <code translate="no">L2_RERANK</code>.</td></tr>
<tr><td style="text-align:left"><strong>Операторы</strong></td><td style="text-align:left">Упорядоченные преобразования, применяемые к набору кандидатов: <code translate="no">merge</code> (только для гибридного поиска L2), <code translate="no">map</code>, <code translate="no">sort</code> и <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left"><strong>Выражения</strong></td><td style="text-align:left">Вычисления, выполняемые внутри <code translate="no">map</code>: <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code>, <code translate="no">fn.round_decimal(...)</code>, <code translate="no">fn.rerank_model(...)</code> и <code translate="no">fn.xgboost(...)</code>.</td></tr>
</tbody>
</table>
<p>Передайте одну цепочку или список цепочек (не более одной на каждый этап) в функцию ` <code translate="no">function_chains</code> ` в методах ` <code translate="no">search()</code>`, ` <code translate="no">hybrid_search()</code>` или ` <code translate="no">AnnSearchRequest</code>`:</p>
<pre><code translate="no" class="language-python">results = client.search(
    ...,
<span class="highlighted-wrapper-line">    function_chains=article_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<h2 id="Operators" class="common-anchor-header">Операторы<button data-href="#Operators" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="merge" class="common-anchor-header"><code translate="no">merge</code><button data-href="#merge" class="anchor-icon" translate="no">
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
    </button></h3><p>Используйте ` <code translate="no">merge(strategy, *, weights=None, norm_score=None, k=None)</code> ` в качестве <strong>первого и единственного</strong> оператора слияния в цепочке верхнего уровня <code translate="no">L2_RERANK</code> для <a href="/docs/ru/multi-vector-search.md">гибридного поиска</a>. ` <code translate="no">merge</code> ` объединяет наборы кандидатов из всех подпоисков <code translate="no">AnnSearchRequest</code>, удаляет дубликаты совпадений по идентификатору кандидата, вычисляет начальное объединенное значение <code translate="no">$score</code> и передает один унифицированный набор кандидатов последующим операторам <code translate="no">map</code>, <code translate="no">sort</code> и <code translate="no">limit</code>.</p>
<p>Приведённый ниже фрагмент кода демонстрирует гибридную цепочку L2 верхнего уровня, начинающуюся с <code translate="no">merge</code>, наряду с опциональной цепочкой <code translate="no">L0_RERANK</code> для каждого подпоиска на <code translate="no">AnnSearchRequest</code>:</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> AnnSearchRequest, FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

sub_req_1 = AnnSearchRequest(
    ...,
<span class="highlighted-wrapper-line">    function_chains=FunctionChain(FunctionChainStage.L0_RERANK).<span class="hljs-built_in">map</span>(...),  <span class="hljs-comment"># Optional L0/L1 per sub-search.</span></span>
)
sub_req_2 = AnnSearchRequest(...)

hybrid_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;hybrid_rrf_rerank&quot;</span>)
<span class="highlighted-wrapper-line">    .merge(<span class="hljs-string">&quot;rrf&quot;</span>, k=<span class="hljs-number">60</span>, weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.3</span>])</span>
    .<span class="hljs-built_in">map</span>(<span class="hljs-string">&quot;$score&quot;</span>, fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">4</span>))
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)

results = client.hybrid_search(
    collection_name=<span class="hljs-string">&quot;articles&quot;</span>,
    reqs=[sub_req_1, sub_req_2],
    limit=<span class="hljs-number">10</span>,
<span class="highlighted-wrapper-line">    function_chains=hybrid_chain,</span>
)
<button class="copy-code-btn"></button></code></pre>
<p>Поддерживаемые стратегии и параметры <code translate="no">merge</code>:</p>
<table>
<thead>
<tr><th style="text-align:left">Стратегия</th><th style="text-align:left">Допустимые параметры</th><th style="text-align:left">Поведение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;rrf&quot;</code></td><td style="text-align:left"><code translate="no">k</code> (по умолчанию <code translate="no">60</code>, конечная в <code translate="no">(0, 16384)</code>), опциональная <code translate="no">weights</code> (одно число с плавающей запятой в <code translate="no">[0, 1]</code> на каждый подискат)</td><td style="text-align:left">Взаимное объединение рангов между подпоисками. Отклоняет <code translate="no">norm_score</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Обязательно <code translate="no">weights</code> (одно число с плавающей запятой в <code translate="no">[0, 1]</code> на каждый подиска), опционально <code translate="no">norm_score</code> (по умолчанию <code translate="no">True</code> в PyMilvus; <code translate="no">false</code> на сервере, если не указано)</td><td style="text-align:left">Взвешенная линейная комбинация оценок подуровней поиска. Отбрасывает <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Опциональный параметр <code translate="no">norm_score</code> (по умолчанию в PyMilvus — <code translate="no">True</code>; на сервере — <code translate="no">false</code>, если не указан)</td><td style="text-align:left">Сохраняет максимальный балл среди всех подпоисков. Отбраковывает <code translate="no">weights</code> и <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Необязательный параметр <code translate="no">norm_score</code> (по умолчанию в PyMilvus — <code translate="no">True</code>; на сервере — <code translate="no">false</code>, если не указан)</td><td style="text-align:left">Суммирует оценки по всем подзапросам. Отклоняет значения <code translate="no">weights</code> и <code translate="no">k</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Необязательный параметр <code translate="no">norm_score</code> (по умолчанию в PyMilvus — <code translate="no">True</code>; на сервере — <code translate="no">false</code>, если не указан)</td><td style="text-align:left">Усредняет оценки по всем подзапросам, которые соответствовали кандидату. Отклоняет <code translate="no">weights</code> и <code translate="no">k</code>.</td></tr>
</tbody>
</table>
<p>Ограничения для <code translate="no">merge</code>:</p>
<ul>
<li>Допустимо только в индексе <code translate="no">0</code> цепочки верхнего уровня <code translate="no">L2_RERANK</code> в <code translate="no">hybrid_search()</code>.</li>
<li>Отклоняется в обычном <code translate="no">search()</code> и внутри <code translate="no">AnnSearchRequest.function_chains</code>.</li>
<li>Если указан <code translate="no">weights</code>, его длина должна совпадать с количеством подпоисков <code translate="no">AnnSearchRequest</code>, и каждый вес должен быть конечным и находиться в пределах <code translate="no">[0, 1]</code>.</li>
</ul>
<h3 id="map" class="common-anchor-header"><code translate="no">map</code><button data-href="#map" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">map(output, expr)</code> вычисляет выражение для каждого кандидата и записывает вычисленное значение в <code translate="no">output</code>. <code translate="no">map</code> не изменяет ни порядок кандидатов, ни их количество, а также не модифицирует сохраненные сущности.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

reference_time_us = <span class="hljs-number">1_767_225_600_000_000</span>  <span class="hljs-comment"># 2026-01-01 00:00:00 UTC in epoch microseconds.</span>
day_us = <span class="hljs-number">86_400_000_000</span>  <span class="hljs-comment"># One day in microseconds.</span>

article_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;article_ranking&quot;</span>)
article_chain.<span class="hljs-built_in">map</span>(
<span class="highlighted-wrapper-line">    output=<span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-wrapper-line">    expr=fn.decay(</span>
        col(<span class="hljs-string">&quot;published_at&quot;</span>),
        function=<span class="hljs-string">&quot;exp&quot;</span>,
        origin=reference_time_us,
        scale=<span class="hljs-number">30</span> * day_us,
        offset=<span class="hljs-number">0</span>,
        decay=<span class="hljs-number">0.5</span>,
    ),
)
<button class="copy-code-btn"></button></code></pre>
<p>Пункт назначения <code translate="no">output</code> определяет, как последующие шаги будут использовать результат:</p>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">output</code> value</th><th style="text-align:left">Роль</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Пользовательское имя (например, <code translate="no">&quot;freshness&quot;</code>)</td><td style="text-align:left">Сохраняет промежуточную переменную, доступную через <code translate="no">col(&quot;freshness&quot;)</code> в последующих операторах той же цепочки. Не возвращается в <code translate="no">output_fields</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;$score&quot;</code></td><td style="text-align:left">Заменяет текущее системное поле кандидата <code translate="no">$score</code> для последующих вычислений, сортировки и оценки ответа.</td></tr>
</tbody>
</table>
<p>Среди системных полей запись допускается только в поле <code translate="no">$score</code>; поле <code translate="no">$id</code> доступно только для чтения, а попытка записи в любое другое системное поле с префиксом <code translate="no">$</code> отклоняется.</p>
<h3 id="sort" class="common-anchor-header"><code translate="no">sort</code><button data-href="#sort" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">sort(by, desc=True, tie_break_col=None)</code> переупорядочивает кандидатов независимо для каждого вектора запроса, не изменяя оценки и не удаляя кандидатов.</p>
<pre><code translate="no" class="language-python">article_chain.sort(
<span class="highlighted-wrapper-line">    by=col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
    desc=<span class="hljs-literal">True</span>,
    tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Параметр</th><th style="text-align:left">Назначение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">by</code></td><td style="text-align:left">Основной ключ сортировки в виде имени поля или ссылки <code translate="no">col(...)</code> на существующее поле коллекции, системное поле или промежуточную переменную.</td></tr>
<tr><td style="text-align:left"><code translate="no">desc</code></td><td style="text-align:left">Направление первичной сортировки: <code translate="no">True</code> (по умолчанию) — большие значения первыми; <code translate="no">False</code> — меньшие значения первыми.</td></tr>
<tr><td style="text-align:left"><code translate="no">tie_break_col</code></td><td style="text-align:left">Дополнительный вторичный ключ (имя поля или <code translate="no">col(...)</code>), используемый при равенстве значений первичного ключа. Сортировка всегда выполняется по возрастанию.</td></tr>
</tbody>
</table>
<p>Выберите « <code translate="no">desc</code> » в зависимости от того, какие значения лучше — более высокие или более низкие: см. <a href="/docs/ru/metric.md">раздел «Типы метрик</a> » для исходных оценок векторного поиска или сопоставьте полярность вашей переписанной оценки после « <code translate="no">map</code> ». « <code translate="no">sort</code> » принимает ссылки на поля, а не выражения вычислений; сначала вычислите производные значения в предшествующем выражении « <code translate="no">map</code> ».</p>
<h3 id="limit" class="common-anchor-header"><code translate="no">limit</code><button data-href="#limit" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">limit(limit, offset=0)</code> сохраняет до <code translate="no">limit</code> кандидатов из текущего порядка для каждого вектора запроса после пропуска кандидатов по <code translate="no">offset</code>. Он не сортирует кандидатов и не вычисляет оценки.</p>
<pre><code translate="no" class="language-python">article_chain.limit(<span class="hljs-number">3</span>)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Параметр</th><th style="text-align:left">Назначение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">limit</code></td><td style="text-align:left">Максимальное количество кандидатов, которые будут сохранены после <code translate="no">offset</code>. Должно быть положительным целым числом.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Количество ведущих кандидатов, которые следует пропустить перед сохранением результатов. Должно быть неотрицательным целым числом. По умолчанию — <code translate="no">0</code>.</td></tr>
</tbody>
</table>
<p>При выборе кандидатов с наивысшим рейтингом сначала выполняется операция « <code translate="no">sort</code> », а затем — « <code translate="no">limit</code> ». Операция « <code translate="no">limit</code> » является верхней границей: если после выполнения операции « <code translate="no">offset</code> » остается меньше кандидатов, Milvus сохраняет только доступные и не извлекает дополнительные сущности.</p>
<h2 id="Built-in-expressions" class="common-anchor-header">Встроенные выражения<button data-href="#Built-in-expressions" class="anchor-icon" translate="no">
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
    </button></h2><p>Передавайте выражения в <code translate="no">map(output, expr)</code> и обращайтесь к полям ввода коллекций, системным полям (<code translate="no">$id</code>, <code translate="no">$score</code>) или ранее заданным промежуточным переменным через <code translate="no">col(...)</code>.</p>
<h3 id="JSON-and-dynamic-field-inputs" class="common-anchor-header">Ввод данных в формате JSON и динамических полей<button data-href="#JSON-and-dynamic-field-inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Входом выражения также может быть путь в скобках, который считывает значение, вложенное внутри поля JSON или <a href="/docs/ru/enable-dynamic-field.md">динамического поля</a>, с использованием того же синтаксиса идентификаторов, что и в выражениях фильтра:</p>
<pre><code translate="no" class="language-python">col(<span class="hljs-string">&#x27;metadata[&quot;price&quot;]&#x27;</span>)             <span class="hljs-comment"># Path inside a JSON field named metadata</span>
col(<span class="hljs-string">&#x27;$meta[&quot;ctr&quot;]&#x27;</span>)                  <span class="hljs-comment"># Path inside the dynamic field</span>
col(<span class="hljs-string">&#x27;metadata[&quot;product&quot;][&quot;price&quot;]&#x27;</span>)  <span class="hljs-comment"># Multi-level path</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus разрешает имя ввода в следующем порядке: точное имя поля схемы разрешается как это поле; ссылка в скобках, префикс которой является полем JSON, разрешается как путь внутри этого поля; а ссылка <code translate="no">$meta[...]</code> разрешается как путь внутри динамического поля. Все остальное отклоняется.</p>
<table>
<thead>
<tr><th style="text-align:left">Ссылка на входные данные</th><th style="text-align:left">Разрешение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">col(&quot;ts&quot;)</code> — простое имя, совпадающее с полем схемы</td><td style="text-align:left">Поле коллекции.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('metadata[&quot;price&quot;]')</code> — префикс является полем JSON</td><td style="text-align:left">Путь внутри этого поля JSON.</td></tr>
<tr><td style="text-align:left"><code translate="no">col('$meta[&quot;ctr&quot;]')</code></td><td style="text-align:left">Путь внутри динамического поля.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;ctr&quot;)</code> — простое имя, не совпадающее ни с одним полем схемы</td><td style="text-align:left"><strong>Отклонено.</strong> При вводе данных в динамические поля необходимо использовать явный синтаксис <code translate="no">$meta[...]</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">col(&quot;metadata&quot;)</code> или <code translate="no">col(&quot;$meta&quot;)</code> — весь корень JSON</td><td style="text-align:left"><strong>Отклонено.</strong> Вместо этого укажите путь.</td></tr>
</tbody>
</table>
<p>Дополнительные правила:</p>
<ul>
<li>Корни JSON и пути JSON нельзя использовать в качестве выходов типа « <code translate="no">map</code> »; запись допускается только для именованных выходов и выходов типа « <code translate="no">$score</code> ».</li>
<li>Входные данные JSON-path требуют явного указания типа данных. Поддерживаются следующие подсказки: <code translate="no">BOOL</code>, <code translate="no">INT64</code>, <code translate="no">DOUBLE</code> и <code translate="no">VARCHAR</code>; при этом подсказка должна соответствовать типу сохраненного значения JSON (<code translate="no">JSON</code> сам по себе отклоняется). Входные данные в виде простых полей принимают необязательную подсказку, которая должна быть совместима с типом данных поля.</li>
</ul>
<p>Подсказки о типе данных предоставляются для каждого оператора <code translate="no">map</code> через параметр <code translate="no">$input_data_types</code> оператора: массив значений перечисления типов данных, по одному для каждого входа выражения в порядке ввода, длина которого должна равняться количеству входов оператора.</p>
<div class="alert note">
<p><strong>Поддержка SDK</strong>: начиная с версий SDK, выпускаемых вместе с Milvus v3.0.8 (pymilvus 3.0.5, Java SDK 3.0.15, Node.js SDK 3.0.12), ни один из SDK не предоставляет специального параметра type-hint — конструкторы pymilvus <code translate="no">map()</code> и <code translate="no">fn.*</code> не передают <code translate="no">$input_data_types</code>, поэтому входные данные JSON-path и dynamic-path пока не доступны через публичные API pymilvus. Пока ваш SDK не предоставит параметр hint, вместо этого используйте в выражениях ссылки на простые поля схемы.</p>
</div>
<p>Краткий обзор встроенных выражений:</p>
<table>
<thead>
<tr><th style="text-align:left">Выражение</th><th style="text-align:left">Поддерживаемые этапы</th><th style="text-align:left">Поля ввода</th><th style="text-align:left">Тип вывода</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">fn.decay(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 числовое или поле типа « <code translate="no">TIMESTAMPTZ</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code> в <code translate="no">[0, 1]</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.num_combine(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">2 или более числовых полей</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.round_decimal(...)</code></td><td style="text-align:left">L0, L1, L2</td><td style="text-align:left">1 поле типа « <code translate="no">FLOAT</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">только L2</td><td style="text-align:left">1 поле типа « <code translate="no">VARCHAR</code> »</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
<tr><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">L0 (QueryNode)</td><td style="text-align:left">1 или более числовых полей объекта</td><td style="text-align:left"><code translate="no">FLOAT</code></td></tr>
</tbody>
</table>
<h3 id="fndecay" class="common-anchor-header"><code translate="no">fn.decay</code><button data-href="#fndecay" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.decay(value, *, function, origin, scale, offset=0, decay=0.5)</code> преобразует расстояние от опорной точки в оценку затухания « <code translate="no">FLOAT</code> » в « <code translate="no">[0, 1]</code> ».</p>
<pre><code translate="no" class="language-python">fn.decay(
    col(<span class="hljs-string">&quot;published_at&quot;</span>),
    function=<span class="hljs-string">&quot;exp&quot;</span>,
    origin=<span class="hljs-number">1_767_225_600_000_000</span>,
    scale=<span class="hljs-number">30</span> * <span class="hljs-number">86_400_000_000</span>,
    offset=<span class="hljs-number">0</span>,
    decay=<span class="hljs-number">0.5</span>,
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Параметр</th><th style="text-align:left">Обязательный</th><th style="text-align:left">Ограничения и поведение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Да</td><td style="text-align:left"><code translate="no">col(...)</code> ссылка на числовое поле или поле типа « <code translate="no">TIMESTAMPTZ</code> » (вычисляется в микросекундах эпохи).</td></tr>
<tr><td style="text-align:left"><code translate="no">function</code></td><td style="text-align:left">Да</td><td style="text-align:left">Кривая затухания: <code translate="no">&quot;gauss&quot;</code>, <code translate="no">&quot;exp&quot;</code> или <code translate="no">&quot;linear&quot;</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">origin</code></td><td style="text-align:left">Да</td><td style="text-align:left">Опорная точка, в которой показатель затухания равен <code translate="no">1.0</code>. Необходимо использовать те же единицы измерения, что и для <code translate="no">value</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">scale</code></td><td style="text-align:left">Да</td><td style="text-align:left">Расстояние от <code translate="no">origin</code> (за пределами <code translate="no">offset</code>), где показатель достигает <code translate="no">decay</code>. Должно быть <code translate="no">&gt; 0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">offset</code></td><td style="text-align:left">Нет</td><td style="text-align:left">Расстояние плато с нулевым затуханием вокруг <code translate="no">origin</code>. Должно быть <code translate="no">&gt;= 0</code>. По умолчанию установлено значение <code translate="no">0</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">decay</code></td><td style="text-align:left">Нет</td><td style="text-align:left">Целевое значение на расстоянии <code translate="no">origin ± (offset + scale)</code>. Должно удовлетворять условию <code translate="no">0.001 &lt;= decay &lt;= 0.999</code>. По умолчанию: <code translate="no">0.5</code>.</td></tr>
</tbody>
</table>
<h3 id="fnnumcombine" class="common-anchor-header"><code translate="no">fn.num_combine</code><button data-href="#fnnumcombine" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.num_combine(*cols, mode=&quot;sum&quot;, weights=None)</code> объединяет два или более числовых входных значения в одно значение <code translate="no">FLOAT</code>. Если какое-либо входное значение для кандидата равно NULL, объединенное выходное значение равно NULL.</p>
<pre><code translate="no" class="language-python">article_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
    expr=fn.num_combine(
        col(<span class="hljs-string">&quot;$score&quot;</span>),
        col(<span class="hljs-string">&quot;freshness&quot;</span>),
        col(<span class="hljs-string">&quot;popularity&quot;</span>),
<span class="highlighted-comment-line">        mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">        weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
    ),
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left"><code translate="no">mode</code></th><th style="text-align:left">Вычисление</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">&quot;sum&quot;</code></td><td style="text-align:left">Суммирует все входные значения (по умолчанию).</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;multiply&quot;</code></td><td style="text-align:left">Умножает все входные значения.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;min&quot;</code></td><td style="text-align:left">Выбирает наименьшее входное значение.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;max&quot;</code></td><td style="text-align:left">Выбирает наибольшее входное значение.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;avg&quot;</code></td><td style="text-align:left">Вычисляет среднее арифметическое всех входных значений.</td></tr>
<tr><td style="text-align:left"><code translate="no">&quot;weighted&quot;</code></td><td style="text-align:left">Умножает каждое входное значение на соответствующий вес в режиме « <code translate="no">weights</code> » и суммирует произведения.</td></tr>
</tbody>
</table>
<p><code translate="no">weights</code> требуется при использовании режима « <code translate="no">mode=&quot;weighted&quot;</code> » (с одним числовым весом на каждое входное значение в соответствующем порядке) и отклоняется для всех остальных режимов. Веса выражают относительную важность без нормализации диапазонов входных значений — см. раздел <a href="/docs/ru/metric.md">«Типы метрик»</a> для семантики оценки расстояния и сходства.</p>
<h3 id="fnrounddecimal" class="common-anchor-header"><code translate="no">fn.round_decimal</code><button data-href="#fnrounddecimal" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.round_decimal(value, *, decimal)</code> Округляет поле ввода типа « <code translate="no">FLOAT</code> » (32-битное число с плавающей запятой) до <code translate="no">decimal</code> десятичных знаков и выводит значение типа « <code translate="no">FLOAT</code> ». Не принимаются входы типа « <code translate="no">DOUBLE</code> » и целые числа. Значения NULL остаются NULL.</p>
<pre><code translate="no" class="language-python">rounding_chain = FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;rounded_scores&quot;</span>)
rounding_chain.<span class="hljs-built_in">map</span>(
    output=<span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-wrapper-line">    expr=fn.round_decimal(col(<span class="hljs-string">&quot;$score&quot;</span>), decimal=<span class="hljs-number">3</span>),</span>
)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">decimal</code> Должно быть целым числом от <code translate="no">0</code> до <code translate="no">6</code>. Округление изменяет само числовое значение оценки; если в результате округления возникают равные оценки, передайте <code translate="no">tie_break_col</code> в последующий <code translate="no">sort</code>.</p>
<h3 id="fnrerankmodel" class="common-anchor-header"><code translate="no">fn.rerank_model</code><button data-href="#fnrerankmodel" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.rerank_model(value, *, queries, **provider_params)</code> работает <strong>только</strong> на уровне <strong>L2</strong> и вызывает внешний сервис модели переранжирования для оценки одного текстового поля <code translate="no">VARCHAR</code> по строкам запроса, выдавая оценку <code translate="no">FLOAT</code>. Значения текста NULL обрабатываются как пустые строки.</p>
<pre><code translate="no" class="language-python">model_chain = (
    FunctionChain(FunctionChainStage.L2_RERANK, name=<span class="hljs-string">&quot;cross_encoder_rerank&quot;</span>)
    .<span class="hljs-built_in">map</span>(
        <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">        fn.rerank_model(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;text&quot;</span>),</span>
<span class="highlighted-comment-line">            queries=[<span class="hljs-string">&quot;how to use function chains&quot;</span>],</span>
<span class="highlighted-comment-line">            provider=<span class="hljs-string">&quot;voyageai&quot;</span>,</span>
<span class="highlighted-comment-line">            model=<span class="hljs-string">&quot;rerank-lite-1&quot;</span>,</span>
<span class="highlighted-comment-line">            truncation=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        ),</span>
    )
    .sort(col(<span class="hljs-string">&quot;$score&quot;</span>), desc=<span class="hljs-literal">True</span>, tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>))
    .limit(<span class="hljs-number">10</span>)
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Параметр</th><th style="text-align:left">Обязательный</th><th style="text-align:left">Ограничения и поведение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">value</code></td><td style="text-align:left">Да</td><td style="text-align:left"><code translate="no">col(...)</code> ссылка на одно текстовое поле <code translate="no">VARCHAR</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">queries</code></td><td style="text-align:left">Да</td><td style="text-align:left">Непустой список непустых строк запроса. Длина списка должна соответствовать количеству векторов запроса (<code translate="no">nq</code>) в поисковом запросе.</td></tr>
<tr><td style="text-align:left"><code translate="no">provider</code> и параметры провайдера</td><td style="text-align:left">Да</td><td style="text-align:left">Параметры внешнего провайдера переранжирования, передаваемые настроенному провайдеру (<code translate="no">vllm</code>, <code translate="no">tei</code>, <code translate="no">siliconflow</code>, <code translate="no">cohere</code>, <code translate="no">voyageai</code>, <code translate="no">ali</code> или <code translate="no">huggingface</code>). См. <a href="/docs/ru/model-ranker-overview.md">раздел «Обзор Model Ranker»</a> для ознакомления с параметрами провайдера и учетными данными.</td></tr>
</tbody>
</table>
<h3 id="fnxgboost" class="common-anchor-header"><code translate="no">fn.xgboost</code><button data-href="#fnxgboost" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">fn.xgboost(*features, model_resource, output=&quot;default&quot;)</code> оценивает зарегистрированную модель UBJ XGBoost на QueryNode (<strong>L0</strong>) и выдает оценку прогноза « <code translate="no">FLOAT</code> ». Сначала зарегистрируйте файл модели UBJ с помощью <a href="/docs/ru/manage-file-resources.md">функции «Управление файловыми ресурсами</a>».</p>
<pre><code translate="no" class="language-python">xgb_chain = FunctionChain(FunctionChainStage.L0_RERANK, name=<span class="hljs-string">&quot;xgb_rerank&quot;</span>).<span class="hljs-built_in">map</span>(
    <span class="hljs-string">&quot;$score&quot;</span>,
<span class="highlighted-comment-line">    fn.xgboost(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;price&quot;</span>),</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">        model_resource=<span class="hljs-string">&quot;xgb_ranker&quot;</span>,</span>
<span class="highlighted-comment-line">        output=<span class="hljs-string">&quot;default&quot;</span>,</span>
<span class="highlighted-comment-line">    ),</span>
)
<button class="copy-code-btn"></button></code></pre>
<table>
<thead>
<tr><th style="text-align:left">Параметр</th><th style="text-align:left">Обязательный</th><th style="text-align:left">Ограничения и поведение</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><code translate="no">*features</code></td><td style="text-align:left">Да</td><td style="text-align:left">Один или несколько позиционных числовых входных признаков типа « <code translate="no">col(...)</code> », соответствующих количеству и порядку признаков обученной модели UBJ. Литеральные аргументы не поддерживаются.</td></tr>
<tr><td style="text-align:left"><code translate="no">model_resource</code></td><td style="text-align:left">Да</td><td style="text-align:left">Непустое имя зарегистрированного файлового ресурса, указывающего на модель UBJ XGBoost.</td></tr>
<tr><td style="text-align:left"><code translate="no">output</code></td><td style="text-align:left">Нет</td><td style="text-align:left"><code translate="no">&quot;default&quot;</code> (применяет поддерживаемые преобразования целевой функции модели, такие как сигмоидная функция для <code translate="no">binary:logistic</code>(по умолчанию) или <code translate="no">&quot;raw&quot;</code> (возвращает исходный маргин дерева).</td></tr>
</tbody>
</table>
<p><code translate="no">fn.xgboost</code> недоступно на уровне L2, поскольку Proxy не синхронизирует файловые ресурсы.</p>
<h2 id="Stage-specific-behavior" class="common-anchor-header">Поведение, зависящее от этапа<button data-href="#Stage-specific-behavior" class="anchor-icon" translate="no">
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
    </button></h2><p>Объявленный этап определяет, какие операторы и выражения допускаются, какую область кандидатов видит цепочка и применяет ли Milvus автоматические конечные операции. Концептуальные рекомендации по выбору между L0, L1 и L2 см. в разделе <a href="/docs/ru/function-chain-overview.md">«Обзор цепочки функций</a>».</p>
<h3 id="Stage-capability-matrix" class="common-anchor-header">Матрица возможностей этапов<button data-href="#Stage-capability-matrix" class="anchor-icon" translate="no">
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
    </button></h3><p>Все три этапа поддерживают <code translate="no">fn.decay(...)</code>, <code translate="no">fn.num_combine(...)</code> и <code translate="no">fn.round_decimal(...)</code>. В матрице перечислены доступные операторы и выражения для каждого этапа:</p>
<table>
<thead>
<tr><th style="text-align:left">Тип поиска</th><th style="text-align:left">Этап</th><th style="text-align:left">Поддерживаемые операторы</th><th style="text-align:left">Выражения, специфичные для этапа</th><th style="text-align:left">Упорядочивание и пагинация после формирования цепочки</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Обычный поиск</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Автоматическая сортировка по <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC.</td></tr>
<tr><td style="text-align:left">Обычный поиск</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Автоматическая сортировка по <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC после всех операций L1.</td></tr>
<tr><td style="text-align:left">Обычный поиск</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Отсутствие автоматической сортировки по <code translate="no">sort</code> или <code translate="no">limit</code>.</td></tr>
<tr><td style="text-align:left">Гибридный поиск (по <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L0_RERANK</code></td><td style="text-align:left"><code translate="no">map</code></td><td style="text-align:left"><code translate="no">fn.xgboost(...)</code></td><td style="text-align:left">Автоматическая сортировка по <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC в рамках данного подпоиска.</td></tr>
<tr><td style="text-align:left">Гибридный поиск (согласно <code translate="no">AnnSearchRequest</code>)</td><td style="text-align:left"><code translate="no">L1_RERANK</code></td><td style="text-align:left"><code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left">—</td><td style="text-align:left">Автоматическая сортировка по <code translate="no">$score</code> DESC, <code translate="no">$id</code> ASC в рамках данного подпоиска.</td></tr>
<tr><td style="text-align:left">Гибридный поиск ( <code translate="no">hybrid_search</code> верхнего уровня)</td><td style="text-align:left"><code translate="no">L2_RERANK</code></td><td style="text-align:left"><code translate="no">merge</code> (обязательно сначала), затем <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code></td><td style="text-align:left"><code translate="no">fn.rerank_model(...)</code></td><td style="text-align:left">Автоматический поиск <code translate="no">sort</code> после операций пользователя не выполняется; если не указан поиск второго уровня <code translate="no">limit</code>, применяется гибридный запрос <code translate="no">limit</code> и <code translate="no">offset</code>.</td></tr>
</tbody>
</table>
<h3 id="Execution-details-by-stage" class="common-anchor-header">Детали выполнения по этапам<button data-href="#Execution-details-by-stage" class="anchor-icon" translate="no">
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
<li><strong>L0 (<code translate="no">L0_RERANK</code>)</strong>: Выполняется для каждого сегмента внутри каждого QueryNode перед локальной редукцией сегмента. Поскольку Milvus после этапа L0 автоматически сортирует кандидаты каждого сегмента по <code translate="no">$score</code> в порядке убывания (при равенстве — по <code translate="no">$id</code> в порядке возрастания), перезапись <code translate="no">$score</code> изменяет то, какие кандидаты остаются после редукции сегмента. <code translate="no">sort</code> и <code translate="no">limit</code> отбрасываются на этапе L0.</li>
<li><strong>L1 (<code translate="no">L1_RERANK</code>)</strong>: Выполняется на каждом QueryNode после локальной редукции сегментов и перед возвратом кандидатов вверх по потоку. Определённые пользователем <code translate="no">sort</code> и <code translate="no">limit</code> выполняются локально на этом QueryNode — кандидаты, удалённые L1 <code translate="no">limit</code>, не могут достичь редукции выше по потоку или L2 — и затем Milvus нормализует оставшиеся кандидаты по <code translate="no">$score</code> в порядке убывания, <code translate="no">$id</code> в порядке возрастания перед их возвратом вверх по потоку.</li>
<li><strong>L2 (<code translate="no">L2_RERANK</code>)</strong>: Выполняется в Proxy после меж-QueryNode редукции (и после <code translate="no">merge</code> в гибридном поиске). В обычном поиске Milvus не добавляет неявные <code translate="no">sort</code> или <code translate="no">limit</code>; добавьте явные <code translate="no">sort</code> после перезаписи <code translate="no">$score</code>, чтобы переписанный балл определял порядок ответов.</li>
</ul>
<p>Промежуточные переменные имеют область действия, строго ограниченную цепочкой, в которой они были созданы. Они не переносятся между этапами (<code translate="no">L0 → L1 → L2</code>), между гибридными подпоисками или из подпоисков в гибридную цепочку L2 верхнего уровня.</p>
<h2 id="Compatibility-and-limits" class="common-anchor-header">Совместимость и ограничения<button data-href="#Compatibility-and-limits" class="anchor-icon" translate="no">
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
    </button></h2><p>При сочетании Function Chain с другими функциями поиска ознакомьтесь со следующими правилами на уровне запросов:</p>
<table>
<thead>
<tr><th style="text-align:left">Функция или настройка</th><th style="text-align:left">Совместимость с «Цепочкой функций»</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">Устаревшая цепочка <code translate="no">ranker</code> / <code translate="no">function_score</code> (обычный поиск)</td><td style="text-align:left"><strong>Несовместимо.</strong> Обычный поиск отклоняет запросы, которые проходят как проверку « <code translate="no">function_chains</code> », так и проверку « <code translate="no">ranker</code> » (<code translate="no">function_score</code>).</td></tr>
<tr><td style="text-align:left">Устаревшие <code translate="no">ranker</code> / <code translate="no">function_score</code> (гибридный поиск)</td><td style="text-align:left"><strong>Взаимоисключающиеся на верхнем уровне.</strong> Цепочки верхнего уровня <code translate="no">function_chains</code> не могут сочетаться с устаревшими цепочками <code translate="no">ranker</code> или <code translate="no">function_score</code>. Цепочки L0/L1 для отдельных подпоисков могут сосуществовать с устаревшими цепочками верхнего уровня <code translate="no">ranker</code> или цепочками верхнего уровня L2 <code translate="no">function_chains</code>, но не с цепочками верхнего уровня <code translate="no">function_score</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ru/with-iterators.md">Итераторы поиска</a></td><td style="text-align:left"><strong>Несовместимо.</strong> Цепочка функций не может использоваться с итераторами поиска (<code translate="no">SearchIteratorV2</code>).</td></tr>
<tr><td style="text-align:left"><code translate="no">order_by</code></td><td style="text-align:left"><strong>Несовместимо.</strong> В запросах нельзя одновременно указывать <code translate="no">order_by</code> и <code translate="no">function_chains</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ru/search-aggregation.md">Агрегация поиска</a></td><td style="text-align:left"><strong>L1 несовместимо.</strong> Цепочки <code translate="no">L1_RERANK</code> нельзя использовать с <code translate="no">search_aggregation</code>.</td></tr>
<tr><td style="text-align:left"><a href="/docs/ru/grouping-search.md">Групповой поиск</a> (<code translate="no">group_by_field</code>)</td><td style="text-align:left"><strong>Поддерживается.</strong> При обычном поиске цепочки L1 и L2 принимают <code translate="no">group_by_field</code>. При гибридном поиске <code translate="no">group_by_field</code> на уровне запроса выполняется в каждом подпоиске, в то время как цепочка L2 верхнего уровня отвечает за окончательную сортировку и формирование результатов после <code translate="no">merge</code>.</td></tr>
<tr><td style="text-align:left"><code translate="no">output_fields</code></td><td style="text-align:left"><strong>Независимо.</strong> Milvus автоматически извлекает поля коллекции, на которые ссылается цепочка, не добавляя их в ответ; в каждой возвращаемой сущности отображаются только поля, перечисленные в <code translate="no">output_fields</code>. См. <a href="/docs/ru/function-chain-overview.md">«Обзор цепочек функций</a> » для ознакомления с потоком проекции «вход-выход».</td></tr>
<tr><td style="text-align:left">Системные поля</td><td style="text-align:left"><code translate="no">$id</code> доступна только для чтения; <code translate="no">$score</code> доступна как для чтения, так и для записи. Запись любого другого системного имени с префиксом <code translate="no">$</code> отклоняется.</td></tr>
<tr><td style="text-align:left">Кардинальность этапов</td><td style="text-align:left">Не более одной цепочки на каждый этап в запросе; дубликаты этапов и пустые цепочки (операторы с нулевым аргументом) отклоняются.</td></tr>
</tbody>
</table>
