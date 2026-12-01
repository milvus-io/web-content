---
id: function-chain-overview.md
title: Обзор цепочки функцийCompatible with Milvus 3.0.0+
summary: >-
  Узнайте, как Function Chain определяет упорядоченные конвейеры
  переранжирования с учетом этапов на уровнях L0, L1 и L2 для поиска и
  гибридного поиска.
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">Обзор цепочки функций<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>Цепочка функций определяет упорядоченный конвейер переранжирования для каждого запроса, работающий с кандидатами, полученными в результате поиска Milvus и <a href="/docs/ru/multi-vector-search.md">гибридного поиска</a>. Поскольку каждая операция может использовать значения, сгенерированные ранее в той же цепочке, вы можете явно задавать многоэтапные политики слияния, оценки, сортировки и отсеивания кандидатов.</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">Зачем нужны цепочки функций<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>Рассмотрим приложение для поиска контента. Векторный поиск ранжирует статьи по семантическому сходству, но одно только сходство редко отражает всю политику ранжирования. Приложению может также потребоваться отдавать предпочтение свежим статьям и контенту, который читатели сочли популярным.</p>
<p>Эта политика ранжирования не сводится к одному вычислению: каждый шаг зависит от значений, полученных на предыдущих этапах. Функциональная цепочка моделирует эту зависимость в виде упорядоченного конвейера:</p>
<ol>
<li>Преобразование времени публикации каждой статьи в оценку актуальности.</li>
<li>Объедините векторное сходство, свежесть и нормализованную популярность в один рейтинг.</li>
<li>Отсортируйте кандидаты по суммарному баллу.</li>
<li>Сохраните лучшие кандидаты.</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">Как работает цепочка функций<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>Цепочка функций обрабатывает кандидаты поиска посредством упорядоченной последовательности <strong>операторов</strong>— отдельных шагов, которые преобразуют набор кандидатов, таких как вычисление значений (<code translate="no">map</code>), переупорядочение результатов (<code translate="no">sort</code>), сокращение результатов (<code translate="no">limit</code>) или объединение гибридных подпоисков (<code translate="no">merge</code>). Приведенный ниже пример поиска статей прослеживает путь одной цепочки от входных данных через каждый оператор до окончательного результата поиска.</p>
<h3 id="Inputs" class="common-anchor-header">Входные данные<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>Перед запуском любого оператора векторный поиск сравнивает вектор запроса с сохраненным полем « <code translate="no">embedding</code> » и формирует начальный набор кандидатов. На схеме показано, как поля из коллекции и значения из векторного поиска поступают в цепочку:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>Входные данные кандидатов, поступающие в цепочку функций</span>
  
 </span></p>
<p>Каждый кандидат поступает в цепочку с тремя категориями значений:</p>
<ul>
<li><strong>Системные поля</strong>: Milvus предоставляет первичный ключ в поле « <code translate="no">$id</code> » (только для чтения) и начальный результат векторного поиска в поле « <code translate="no">$score</code> » (доступно для чтения и записи).</li>
<li><strong>Поля ввода коллекции</strong>: Milvus автоматически извлекает любые поля коллекции, на которые ссылаются выражения цепочки — в данном случае <code translate="no">published_at</code> и <code translate="no">popularity</code>.</li>
<li><strong>Производные сигналы</strong>: <code translate="no">published_at</code> — это значение из <code translate="no">TIMESTAMPTZ</code>, представляющее абсолютное время, а не сравниваемый сигнал ранжирования, поэтому цепочка преобразует его в числовой балл. Напротив, <code translate="no">popularity</code> уже содержит заранее вычисленный балл (чем выше, тем лучше), нормированный по <code translate="no">[0, 1]</code>, поэтому цепочка использует его напрямую.</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">Пошаговое выполнение<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>Каждый оператор преобразует набор кандидатов и передаёт обновлённые кандидаты следующему оператору. На схеме показан путь тех же пяти кандидатов через четыре оператора:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>Пошаговый путь кандидатов через операторы map, sort и limit</span>
  
 </span></p>
<p>Цепочка обрабатывает кандидаты по порядку:</p>
<ol>
<li><strong>Вывод <code translate="no">freshness</code></strong>: первый оператор <code translate="no">map</code> вычисляет выражение с коэффициентом затухания по <code translate="no">published_at</code> и записывает оценку актуальности в промежуточную переменную с именем <code translate="no">freshness</code>. Промежуточные переменные существуют только во время выполнения запроса.</li>
<li><strong>Переписать <code translate="no">$score</code></strong>: второй оператор <code translate="no">map</code> вычисляет взвешенную комбинацию (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>) и записывает результат обратно в <code translate="no">$score</code>. Обновление <code translate="no">$score</code> изменяет оценки кандидатов, не изменяя при этом их порядок или количество.</li>
<li><strong>Сортировка кандидатов</strong>: оператор <code translate="no">sort</code> переупорядочивает кандидатов по переписанному значению <code translate="no">$score</code> в порядке убывания и использует <code translate="no">$id</code> в порядке возрастания в качестве детерминированного критерия при равных оценках.</li>
<li><strong>Сохранение лучших кандидатов</strong>: оператор « <code translate="no">limit(3)</code> » сохраняет первые три кандидата в том же порядке и удаляет остальные.</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>Проверьте направление и масштаб сигналов перед объединением входных данных.</strong> Взвешенное объединение применяет ваши веса непосредственно к исходным значениям входных данных без их нормализации. Перед объединением <code translate="no">$score</code> с бизнес-сигналами убедитесь, что все сигналы направлены в одном направлении и охватывают сопоставимый диапазон — например, не гарантируется, что оценки <code translate="no">COSINE</code> будут попадать в диапазон <code translate="no">[0, 1]</code> для каждого набора данных. См. <a href="/docs/ru/metric.md">раздел «Типы метрик»</a> для ознакомления с семантикой оценок расстояния и сходства.</p>
</blockquote>
</div>
<p>Если поисковый запрос содержит несколько векторов запроса, Milvus применяет цепочку независимо к кандидатам каждого вектора запроса.</p>
<h3 id="What-the-search-returns" class="common-anchor-header">Что возвращает поиск<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>Цепочка функций не влияет на то, какие поля коллекции появляются в ответе на запрос, и никогда не изменяет сохраненные сущности. На диаграмме это разделение проиллюстрировано на примере статьи с <code translate="no">output_fields=[&quot;title&quot;]</code>:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>Входные данные цепочки функций по сравнению с проекцией выходных данных поискового ответа</span>
  
 </span></p>
<ul>
<li><strong>Входные данные для ранжирования извлекаются внутренне</strong>: Milvus считывает <code translate="no">published_at</code> и <code translate="no">popularity</code>, поскольку выражения цепочки ссылаются на них, не добавляя их в ответ.</li>
<li><strong>Промежуточные переменные остаются внутренними</strong>: такие значения, как <code translate="no">freshness</code>, существуют только во время выполнения цепочки и никогда не появляются в <code translate="no">output_fields</code>.</li>
<li><strong>Поля ответа остаются под контролем <code translate="no">output_fields</code></strong>: каждый возвращаемый результат включает свой ID, итоговый балл и только те поля коллекции, которые были запрошены в <code translate="no">output_fields</code> (в данном случае <code translate="no">title</code>). Включайте <code translate="no">published_at</code> или <code translate="no">popularity</code> в <code translate="no">output_fields</code> только в том случае, если вашему приложению необходимо, чтобы они возвращались.</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">Выбор этапа: L0, L1 и L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>Каждый узел запроса ( <code translate="no">FunctionChain</code> ) объявляет этап выполнения (<code translate="no">L0_RERANK</code>, <code translate="no">L1_RERANK</code> или <code translate="no">L2_RERANK</code>). В Milvus поиск выполняется поэтапно на узлах запроса (QueryNodes) и прокси (Proxy): каждый узел запроса (QueryNode) выполняет поиск в загруженных сегментах и объединяет результаты, а прокси (Proxy) объединяет результаты всех участвующих узлов запроса (QueryNodes) перед возвратом ответа.</p>
<p>На схеме показано, где в этом потоке расположены эти три этапа. QueryNode × N обозначает участвующие узлы QueryNode, а Proxy — отдельный компонент:</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>Этапы выполнения цепочки функций на QueryNodes и Proxy</span>
  
 </span></p>
<p>Выберите этап, соответствующий предполагаемой области применения и возможностям, необходимым для вашей политики ранжирования:</p>
<table>
<thead>
<tr><th style="text-align:left">Этап</th><th style="text-align:left">Где выполняется</th><th style="text-align:left">Когда его выбирать</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">По каждому сегменту на QueryNode, до объединения результатов сегментов</td><td style="text-align:left">Заранее переоцените кандидатов, чтобы они прошли этап сокращения сегментов, или запустите локальную оценку на QueryNode, например, с помощью <code translate="no">fn.xgboost(...)</code>.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">На каждом QueryNode после локального сокращения сегментов, перед отправкой кандидатов вверх по потоку</td><td style="text-align:left">Изменяйте порядок или сокращайте список кандидатов локально на каждом QueryNode, чтобы уменьшить объем данных, отправляемых вверх по цепочке.</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">Глобально в Proxy после объединения результатов со всех QueryNodes</td><td style="text-align:left"><strong>Выбор по умолчанию</strong> для окончательного ранжирования по нескольким сигналам, переранжирования с использованием внешней модели (<code translate="no">fn.rerank_model(...)</code>) или объединения результатов гибридных подпоисков (<code translate="no">merge</code>).</td></tr>
</tbody>
</table>
<p>При назначении этапов в коде следует помнить три практических правила:</p>
<ul>
<li><strong>Настраивайте только те этапы, которые вам нужны</strong>: для большинства рабочих процессов требуется лишь одна цепочка <code translate="no">L2_RERANK</code>. Когда запрос включает несколько этапов, Milvus всегда выполняет их в порядке <strong>L0 → L1 → L2</strong>, независимо от порядка запросов; промежуточные переменные не переносятся между этапами, и более поздний этап не может восстановить кандидатов, отброшенных ранее.</li>
<li><strong>L0 и L1 сортируются автоматически; L2 — нет</strong>: после завершения цепочки L0 или L1 Milvus автоматически упорядочивает оставшиеся кандидаты по убыванию значения <code translate="no">$score</code> (с использованием <code translate="no">$id</code> в порядке возрастания в качестве критерия при равенстве) для последующей редукции. На этапе L2 перезапись <code translate="no">$score</code> не изменяет порядок результатов, если вы не добавите явный <code translate="no">sort</code>.</li>
<li><strong>Обычный поиск против гибридного поиска</strong>: при обычном поиске L0, L1 и L2 все присоединяются к одному запросу на поиск. При <a href="/docs/ru/multi-vector-search.md">гибридном поиске</a> каждый подпоиск может опционально запускать свою собственную цепочку L0 или L1 перед слиянием, в то время как одна цепочка L2 верхнего уровня начинается с <code translate="no">merge</code> для слияния подпоисков и применения окончательного переранжирования.</li>
</ul>
<p>Цепочку функций нельзя объединять в одном запросе с устаревшими модулями переранжирования (<code translate="no">ranker</code> / <code translate="no">function_score</code>), <a href="/docs/ru/with-iterators.md">итераторами поиска</a> или <code translate="no">order_by</code>. Точные списки разрешенных операторов, требования к версиям и ограничения совместимости см. в <a href="/docs/ru/function-chain-reference.md">Справочнике по цепочкам функций</a>.</p>
<h2 id="Next-steps" class="common-anchor-header">Следующие шаги<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>Следуйте <a href="/docs/ru/get-started-with-function-chain.md">инструкциям в</a> разделе <a href="/docs/ru/get-started-with-function-chain.md">«Начало работы с Function Chain»</a>, чтобы создать и запустить пример ранжирования статей от начала до конца.</li>
<li>Объединяйте и переранжируйте многовекторные запросы в <a href="/docs/ru/rerank-hybrid-search-with-function-chain.md">гибридном поиске с переранжированием с помощью цепочки функций</a>.</li>
<li>Оценивайте табличные признаки на QueryNode в <a href="/docs/ru/rerank-with-xgboost.md">Rerank с помощью XGBoost</a>.</li>
<li>Сравните подходы и преобразуйте существующие алгоритмы ранжирования в разделе <a href="/docs/ru/choose-between-function-chain-and-rerank-functions.md">«Выбор между цепочкой функций и функциями Rerank</a>».</li>
<li>Ознакомьтесь <a href="/docs/ru/function-chain-reference.md">со справочником Function Chain</a>, чтобы узнать обо всех поддерживаемых этапах, операторах (<code translate="no">merge</code>, <code translate="no">map</code>, <code translate="no">sort</code>, <code translate="no">limit</code>), встроенных выражениях (<code translate="no">decay</code>, <code translate="no">num_combine</code>, <code translate="no">round_decimal</code>, <code translate="no">rerank_model</code>, <code translate="no">xgboost</code>), минимальных версиях и правилах совместимости.</li>
</ul>
