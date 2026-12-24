---
id: struct-array-operators.md
title: Операторы StructArray
summary: >-
  Операторы StructArray фильтруют объекты путем вычисления предикатов над
  скалярными подполями внутри поля StructArray. Используйте эту страницу в
  качестве справочника по синтаксису для оператора element_filter, семейства
  операторов MATCH_* и предикатов на уровне строк по путям StructArray.
---
<h1 id="StructArray-Operators" class="common-anchor-header">Операторы StructArray<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Операторы StructArray фильтруют сущности путем вычисления предикатов над скалярными подполями внутри поля StructArray. Используйте эту страницу в качестве справочника по синтаксису для оператора « <code translate="no">element_filter</code> », семейства операторов « <code translate="no">MATCH_*</code> » и предикатов на уровне строк в путях StructArray.</p>
<p>Фильтрация StructArray включает два семейства операторов и набор предикатов на уровне строк для путей:</p>
<table>
<thead>
<tr><th>Форма фильтра</th><th>Основное назначение</th><th>Поведение результата</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>Соответствие Элементы Struct, удовлетворяющие скалярному предикату.</td><td>При поиске на уровне элементов совпадения могут включать смещения элементов. При запросе на уровне строк или фильтрованном поиске форма результата зависит от API и полей вывода.</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>Выбор сущностей по количеству элементов Struct, удовлетворяющих скалярному предикату.</td><td>Фильтрация на уровне строк. Эти операторы сами по себе не возвращают смещения элементов.</td></tr>
<tr><td>Предикаты пути на уровне строк</td><td>Проверка положения одного элемента, подсчёт элементов Struct или проверка значений подполей по всем элементам без предиката « <code translate="no">$[...]</code> ».</td><td>Фильтрация на уровне строк. Эти предикаты не возвращают смещения элементов.</td></tr>
</tbody>
</table>
<p>Используйте скалярные подполя и массивные подполя в Milvus 3.0.6 и более поздних версиях в операторах StructArray. Векторные подполя используются в векторных путях поиска и не являются входными данными для скалярных предикатов.</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">Когда использовать тот или иной оператор<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>Выбирайте оператор в зависимости от цели фильтрации:</p>
<table>
<thead>
<tr><th>Цель</th><th>Использование</th></tr>
</thead>
<tbody>
<tr><td>Ограничить векторный поиск на уровне элементов элементами, соответствующими скалярным условиям.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Сопоставить несколько скалярных условий в пределах одного элемента Struct.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Вернуть только сущности, у которых хотя бы один элемент Struct удовлетворяет предикату.</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>Возвращать только сущности, у которых все элементы Struct удовлетворяют предикату.</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>Возвращать только сущности, в которых не менее, не более или ровно <code translate="no">N</code> элементов Struct удовлетворяют предикату.</td><td><code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> или <code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>Проверить элемент Struct в определенной позиции, например, в первом фрагменте.</td><td>Позиционный путь, например <code translate="no">chunks[0][section]</code></td></tr>
<tr><td>Фильтрация по количеству элементов Struct в объекте.</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>Проверить, содержит ли какой-либо элемент структуры значение подполя, без объединения условий для одного и того же элемента.</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> или <code translate="no">array_contains_all</code> по пути к подполю, например <code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">Пример данных<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>В приведенных ниже примерах частичных сущностей показаны только поля <code translate="no">chunks</code> <strong>сущностей A</strong> и <strong>B</strong>. Они не являются полными наборами данных для вставки.</p>
<p><strong>Сущность A</strong>:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;chunks&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.74</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.72</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.83</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.87</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<p><strong>Сущность B</strong>:</p>
<pre><code translate="no" class="language-json"><span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;chunks&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.95</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.92</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
        <span class="hljs-punctuation">{</span>
            <span class="hljs-attr">&quot;section&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;index&quot;</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;quality_score&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.97</span><span class="hljs-punctuation">,</span>
            <span class="hljs-attr">&quot;has_code&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
        <span class="hljs-punctuation">}</span>
    <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
<button class="copy-code-btn"></button></code></pre>
<h2 id="Element-Filter" class="common-anchor-header">Фильтр элементов<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>Используйте <code translate="no">element_filter(structArrayField, predicate)</code> для сопоставления элементов Struct в поле StructArray.</p>
<p>Внутри предиката используйте <code translate="no">$[subfield]</code> для ссылки на скалярное подполе текущего элемента Struct.</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Соответствуют как сущность A, так и сущность B: у всех семи показанных элементов для параметра « <code translate="no">section</code> » установлено значение « <code translate="no">&quot;index&quot;</code> ».</p>
<p>Если внутри предиката используется несколько условий, все ссылки <code translate="no">$[subfield]</code> относятся к одному и тому же элементу Struct:</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>Соответствует только сущность B: все три её элемента удовлетворяют обоим условиям.</p>
<p>При сочетании предиката на уровне сущности с ` <code translate="no">element_filter</code>` помещайте ` <code translate="no">element_filter</code> ` в конец выражения:</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>Пример с ` <code translate="no">category</code> ` иллюстрирует порядок выражений независимо от примера данных, в котором не определено ` <code translate="no">category</code>`.</p>
<p><code translate="no">element_filter</code> может встречаться в выражении фильтра только один раз. Не вкладывайте оператор « <code translate="no">element_filter</code> » или « <code translate="no">MATCH_*</code> » внутрь другого оператора « <code translate="no">element_filter</code> ».</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">Операторы семейства сопоставлений<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Используйте операторы <code translate="no">MATCH_*</code>, когда объект должен быть выбран на основе того, сколько элементов Struct удовлетворяют предикату. Эти операторы имеют следующие значения:</p>
<table>
<thead>
<tr><th>Оператор</th><th>Значение</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>По крайней мере один элемент Struct удовлетворяет предикату.</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>Все элементы Struct удовлетворяют предикату.</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>По крайней мере, <code translate="no">N</code> элементов Struct удовлетворяют предикату.</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>Не более чем <code translate="no">N</code> элементов структуры удовлетворяют предикату.</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td>Ровно <code translate="no">N</code> элементов Struct удовлетворяют предикату.</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> И <code translate="no">element_filter</code> могут выражать, что хотя бы один элемент Struct удовлетворяет предикату. Используйте <code translate="no">MATCH_ANY</code>, если требуется только фильтрация на уровне строк. Используйте <code translate="no">element_filter</code>, если требуются ограничения на уровне элементов, например, фильтрация элементов Struct, участвующих в векторном поиске на уровне элементов.</p>
<h3 id="MATCHANY" class="common-anchor-header">MATCH_ANY<button data-href="#MATCHANY" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_ANY</code> возвращает значение « <code translate="no">true</code> », если хотя бы один элемент в StructArray удовлетворяет предикату.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Соответствуют как сущность A, так и сущность B, поскольку каждая из них имеет по крайней мере один элемент, для которого <code translate="no">section</code> установлено в <code translate="no">&quot;index&quot;</code>.</p>
<p>Для пустого StructArray выражение <code translate="no">MATCH_ANY</code> возвращает значение <code translate="no">false</code>.</p>
<h3 id="MATCHALL" class="common-anchor-header">MATCH_ALL<button data-href="#MATCHALL" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_ALL</code> даёт в результате значение <code translate="no">true</code>, если каждый элемент в StructArray удовлетворяет предикату.</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>И сущность A, и сущность B соответствуют условию, поскольку для каждого показанного элемента значение <code translate="no">has_code</code> установлено в <code translate="no">true</code>.</p>
<p>Для пустого StructArray функция <code translate="no">MATCH_ALL</code> возвращает значение <code translate="no">true</code>.</p>
<h3 id="MATCHLEAST" class="common-anchor-header">MATCH_LEAST<button data-href="#MATCHLEAST" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> возвращает значение <code translate="no">true</code>, если количество элементов, удовлетворяющих предикату, больше или равно <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>Соответствует только объект B: у объекта A нет подходящих элементов, а у объекта B их три.</p>
<p>Для <code translate="no">MATCH_LEAST</code> <code translate="no">threshold</code> должно быть положительным целым числом.</p>
<h3 id="MATCHMOST" class="common-anchor-header">MATCH_MOST<button data-href="#MATCHMOST" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_MOST</code> возвращает значение <code translate="no">true</code>, если количество элементов, удовлетворяющих предикату, меньше или равно <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Ни одна из сущностей не соответствует условию: сущность A имеет четыре соответствующих элемента, а сущность B — три.</p>
<p>Для <code translate="no">MATCH_MOST</code> значение <code translate="no">threshold</code> может быть равно нулю или быть положительным целым числом.</p>
<h3 id="MATCHEXACT" class="common-anchor-header">MATCH_EXACT<button data-href="#MATCHEXACT" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> возвращает значение <code translate="no">true</code>, если количество элементов, удовлетворяющих предикату, точно равно <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Ни одна из сущностей не соответствует условию, поскольку ни в одной из них нет элемента, у которого <code translate="no">section</code> установлено в <code translate="no">&quot;filter&quot;</code>.</p>
<p>Для <code translate="no">MATCH_EXACT</code> значение <code translate="no">threshold</code> может быть равно нулю или положительному целому числу.</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">Предикаты на уровне строк для путей StructArray<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>Помимо <code translate="no">element_filter</code> и <code translate="no">MATCH_*</code>, обычное выражение фильтра может напрямую ссылаться на поле StructArray или одно из его скалярных подполей. Эти предикаты вычисляются на уровне сущности и не возвращают смещения элементов.</p>
<h3 id="Subfield-access" class="common-anchor-header">Доступ к подполям<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">Доступ к элементу Struct по позиции</h4><p>Используйте <code translate="no">structArrayField[index][subfield]</code> для ссылки на одно скалярное подполе элемента Struct по позиции, отсчитываемой от нуля. Сначала укажите позицию, а затем — имя подполя. Обратный путь <code translate="no">chunks[quality_score][0] &gt; 0.8</code> является недопустимым.</p>
<p>Например, проверьте показатель качества первого элемента:</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>Только сущность B соответствует этому выражению.</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>Для сущностей A и B первый предикат раздела соответствует обеим сущностям, второй предикат оценки соответствует только сущности B, а строгий диапазон оценок не соответствует ни одной из них. Предикат <code translate="no">page</code> является общим примером; в примере данных не определено выражение <code translate="no">page</code>.</p>
<p>Позиционные пути поддерживают сравнение, предикаты « <code translate="no">in</code> », « <code translate="no">not in</code> » и цепочки диапазонов для скалярных подполей. Сущность не соответствует, если в поле StructArray отсутствует элемент в данной позиции.</p>
<h3 id="ARRAY-operators" class="common-anchor-header">Операторы ARRAY<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">Доступ к подполям массива по позиции<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>Начиная с Milvus 3.0.6, позиционный путь также может ссылаться на скалярное подполе <code translate="no">ARRAY</code>. <code translate="no">chunks[0][tags]</code> — это внутренний массив первого элемента Struct. Он поддерживает <code translate="no">==</code> и <code translate="no">!=</code> с массивным литералом, <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> и <code translate="no">array_length</code>. Операторы сравнения, <code translate="no">in</code>, <code translate="no">like</code>, а также арифметические операции над ним не допускаются.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>, <code translate="no">==</code> и <code translate="no">!=</code> на пути подполя массива в целом, например <code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code>, отклоняются, поскольку этот путь содержит один внутренний массив на каждый элемент Struct. Вместо этого используйте <code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code>.</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Подсчёт элементов Struct</h4><p>Используйте <code translate="no">array_length(structArrayField)</code> для фильтрации по количеству элементов Struct в сущности. <code translate="no">array_length</code> в пути подполя, например <code translate="no">array_length(chunks[section])</code>, возвращает то же количество, поскольку каждое подполе содержит одно значение на каждый элемент Struct.</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>Предикаты подсчёта родительского поля соответствуют обеим сущностям для <code translate="no">&gt;= 3</code> и ни одной из них для <code translate="no">== 1</code>. Вы также можете подсчитывать значения по пути к подполю:</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>Соответствует только сущность B, поскольку её подполе <code translate="no">quality_score</code> содержит три значения.</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">Проверка значений подполей по всем элементам</h4><p>Например, проверьте, равен ли какой-либо показатель качества значению « <code translate="no">0.74</code> »:</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>Соответствует только сущность A.</p>
<p>Используйте <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> или <code translate="no">array_contains_all</code> в пути к скалярному подполю, чтобы проверить значения этого подполя во всех элементах Struct в сущности. Каждый путь к подполю оценивается отдельно, поэтому условия для разных подполей могут выполняться разными элементами Struct.</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>Для приведённых в примере данных выражения <code translate="no">array_contains</code> и <code translate="no">array_contains_any</code> соответствуют обеим сущностям. Выражение <code translate="no">array_contains_all</code> не соответствует ни одной из них, поскольку ни одна из сущностей не содержит раздела <code translate="no">&quot;search&quot;</code>. Эти примеры не демонстрируют условия, выполняемые разными элементами по разным подполям.</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> выбирает те же сущности, что и <code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code>. Используйте <code translate="no">MATCH_*</code> или <code translate="no">element_filter</code>, когда для одного и того же элемента Struct должны выполняться несколько условий, поскольку предикаты <code translate="no">$[...]</code> оцениваются для каждого элемента отдельно.</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Проверка, является ли поле StructArray, допускающее значение null, равным null<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Используйте <code translate="no">IS NULL</code> или <code translate="no">IS NOT NULL</code> для поля StructArray, допускающего значение NULL, чтобы проверить значение всего поля. Значение NULL распространяется на всё поле StructArray, поэтому эти предикаты принимают только имя поля, а не путь к подполю.</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>Информацию о применимости см. в разделе <a href="/docs/ru/structarray-limits.md#Nullable-and-dynamic-schema-limits">«Ограничения для допустимых значений null и динамических схем</a>». Сущность A и сущность B имеют значения StructArray, не допускающие значения NULL.</p>
<h2 id="Supported-predicates" class="common-anchor-header">Поддерживаемые предикаты<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Синтаксис « <code translate="no">$[...]</code> » представляет скалярное значение текущего элемента Struct. Поддержка предикатов зависит от типа скалярного подполя:</p>
<table>
<thead>
<tr><th>Тип подполя</th><th>Поддержка предикатов на уровне элемента</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>Скалярные предикаты, такие как ` <code translate="no">$[has_code] == true</code> ` или ` <code translate="no">!($[has_code] == true)</code>`. Следует избегать использования простых булевых выражений, таких как ` <code translate="no">$[has_code]</code>`.</td></tr>
<tr><td><code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code></td><td>сравнения, цепочки диапазонов, <code translate="no">in</code>, <code translate="no">not in</code>, арифметические выражения с <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, <code translate="no">/</code> или <code translate="no">%</code>, за которыми следует сравнение, а также логические комбинации.</td></tr>
<tr><td><code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code></td><td>Сравнение, цепочка диапазонов, <code translate="no">in</code>, <code translate="no">not in</code>, арифметические выражения с <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code> или <code translate="no">/</code>, за которыми следует сравнение, а также логические комбинации. Оператор <code translate="no">%</code> не поддерживается для подполей с плавающей запятой.</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Сравнение строк, цепочки диапазонов, <code translate="no">in</code>, <code translate="no">not in</code>, <code translate="no">like</code>, <code translate="no">=~</code>, <code translate="no">!~</code>, логические комбинации и функции сопоставления текста (<code translate="no">TEXT_MATCH</code>, <code translate="no">PHRASE_MATCH</code>, <code translate="no">TEXT_MATCH_FUZZY</code>) в Milvus 3.0.8 и более поздних версиях, если для подполя включены параметры <code translate="no">enable_analyzer</code> и <code translate="no">enable_match</code>.</td></tr>
<tr><td>Скалярные подполя <code translate="no">ARRAY</code> (Milvus 3.0.6 и более поздние версии)</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> и <code translate="no">array_length</code> в <code translate="no">$[tags]</code>, а также <code translate="no">$[tags] is null</code> и <code translate="no">$[tags] is not null</code>. Операторы сравнения, <code translate="no">in</code> и <code translate="no">like</code> в <code translate="no">$[tags]</code> отклоняются.</td></tr>
<tr><td>Любое подполе, допускающее значение null (Milvus 3.0.6 и более поздние версии)</td><td><code translate="no">$[subfield] is null</code> и <code translate="no">$[subfield] is not null</code> проверяют, является ли значение в текущем элементе Struct нулевым. Для подполя, которое не может содержать нулевых значений, выражение <code translate="no">is null</code> всегда равно false.</td></tr>
<tr><td>Подполя векторного типа</td><td>Не поддерживаются в качестве входных данных для скалярных предикатов <code translate="no">$[...]</code>, за исключением <code translate="no">$[emb] is null</code> и <code translate="no">$[emb] is not null</code> для векторного подполя, допускающего значение null, в Milvus 3.0.6 и более поздних версиях. Вместо этого используйте векторные подполя посредством поиска по EmbeddingList или векторного поиска на уровне элементов.</td></tr>
</tbody>
</table>
<p>Логические операторы, такие как <code translate="no">&amp;&amp;</code>, <code translate="no">||</code> и <code translate="no">!</code>, применяются к выражениям предикатов. Например, напишите <code translate="no">!($[has_code] == true)</code> вместо <code translate="no">!$[has_code]</code>.</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">Нулевые значения в предикатах на уровне элементов<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Начиная с версии Milvus 3.0.6, подполе элемента, допускающее значение null, может содержать значение null в элементе Struct. Значения null подчиняются трёхзначной логике в предикатах StructArray:</p>
<ul>
<li><p>Сравнение, выражение типа « <code translate="no">in</code> », « <code translate="no">like</code> » или арифметический предикат, применяемый к нулевому значению подполя, возвращает значение «неизвестно», а не «ложно». Выражения « <code translate="no">&amp;&amp;</code> », « <code translate="no">\|\|</code> » и « <code translate="no">!</code> » распространяют неизвестные результаты, поэтому выражение « <code translate="no">!($[lang] == &quot;en&quot;)</code> » по-прежнему возвращает значение «неизвестно», если « <code translate="no">$[lang]</code> » равно нулю.</p></li>
<li><p><code translate="no">element_filter</code> сохраняет только элементы Struct, предикат которых истинный. Неизвестные элементы не сопоставляются.</p></li>
<li><p><code translate="no">MATCH_*</code> считает неизвестный элемент пропуском. <code translate="no">MATCH_ALL</code> возвращает false, если какой-либо элемент неизвестен, в то время как пустой StructArray по-прежнему удовлетворяет условию <code translate="no">MATCH_ALL</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> и <code translate="no">$[subfield] is not null</code> всегда имеют значение true или false. Они определяют валидность текущего элемента, поэтому <code translate="no">$[lang] is null</code> точно сопоставляет элементы, значение <code translate="no">lang</code> которых равно null.</p></li>
<li><p>В случае подполя массива выражение <code translate="no">array_contains*</code> при <code translate="no">$[tags]</code> пропускает внутренние значения null и никогда не соответствует внутреннему массиву с нулевым значением, выражение <code translate="no">array_length($[tags])</code> учитывает внутренние значения null, а выражение <code translate="no">$[tags] is null</code> имеет значение true только для внутреннего массива с нулевым значением.</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Позиционные пути на уровне строк следуют тому же правилу: <code translate="no">chunks[0][lang] == &quot;en&quot;</code> является неизвестным, если значение <code translate="no">lang</code> первого элемента равно null, если у сущности нет элемента в этой позиции или если поле StructArray равно null, поэтому сущность не соответствует.</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">Поиск сущностей с отсутствующими векторами в элементах StructArray<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>Предположим, что каждый продукт хранит фрагменты своего описания в поле StructArray с именем <code translate="no">chunks</code>. Каждый фрагмент имеет подполе вектора с именем <code translate="no">embedding</code>, которое допускает значение NULL, если вектор отсутствует. У продукта A есть два фрагмента, и у одного из них отсутствует вектор. Оба фрагмента для продукта B имеют векторы.</p>
<p>Информацию о настройке схемы см. в разделе <a href="/docs/ru/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">«Разрешить нулевые значения в элементах Struct</a>».</p>
<p>Чтобы найти продукты, у которых хотя бы в одном фрагменте отсутствует вектор, передайте этот фильтр в <code translate="no">query()</code>.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> Относится к вектору в текущем фрагменте. <code translate="no">MATCH_ANY</code> выбирает продукт, если хотя бы у одного из его фрагментов вектор имеет значение NULL. Запрос возвращает продукт A.</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">Сопоставление текста по подполям VARCHAR<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>В Milvus версии 3.0.8 и более поздних версиях скалярное подполе <code translate="no">VARCHAR</code>, настроенное с использованием как <code translate="no">enable_analyzer=True</code>, так и <code translate="no">enable_match=True</code>, поддерживает <code translate="no">TEXT_MATCH</code>, <code translate="no">PHRASE_MATCH</code> и <code translate="no">TEXT_MATCH_FUZZY</code> внутри <code translate="no">element_filter</code>, а также все пять квантификаторов <code translate="no">MATCH_*</code> (<code translate="no">MATCH_ANY</code>, <code translate="no">MATCH_ALL</code>, <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> и <code translate="no">MATCH_EXACT</code>).</p>
<p>Эти функции принимают ту же конфигурацию анализатора и те же параметры — такие как « <code translate="no">minimum_should_match</code> », «phrase <code translate="no">slop</code> » и « <code translate="no">max_edit_distance</code> », которые должны быть целыми числами, — что и поля верхнего уровня « <code translate="no">VARCHAR</code> »:</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Keyword match with minimum_should_match</span>
element_filter(chunks, TEXT_MATCH($[text], <span class="hljs-string">&quot;vector index&quot;</span>, minimum_should_match=<span class="hljs-number">2</span>))

<span class="hljs-comment"># A review element must be English AND contain the exact phrase</span>
MATCH_ANY(reviews, $[lang] == <span class="hljs-string">&quot;en&quot;</span> &amp;&amp; PHRASE_MATCH($[body], <span class="hljs-string">&quot;new york&quot;</span>))

<span class="hljs-comment"># Phrase match with slop combined with another subfield predicate</span>
MATCH_ANY(chunks, $[section] == <span class="hljs-string">&quot;index&quot;</span> &amp;&amp; PHRASE_MATCH($[text], <span class="hljs-string">&quot;vector index&quot;</span>, <span class="hljs-number">2</span>))

<span class="hljs-comment"># Exact count of elements matching a phrase</span>
MATCH_EXACT(chunks, PHRASE_MATCH($[text], <span class="hljs-string">&quot;hybrid search&quot;</span>, <span class="hljs-number">1</span>), threshold=<span class="hljs-number">1</span>)

<span class="hljs-comment"># Fuzzy text match with max_edit_distance</span>
MATCH_ANY(chunks, TEXT_MATCH_FUZZY($[text], <span class="hljs-string">&quot;vectro&quot;</span>, max_edit_distance=<span class="hljs-number">1</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Следует учитывать следующие особенности поведения и ограничения:</p>
<ul>
<li><p><strong>Условия для одного и того же элемента</strong>: когда предикат <code translate="no">element_filter</code> или <code translate="no">MATCH_*</code> объединяет несколько условий для подполей с <code translate="no">&amp;&amp;</code>, все условия должны выполняться одним и тем же элементом Struct. <code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> выбирает объект только в том случае, если у одного элемента отзыва значение <code translate="no">lang</code> установлено на <code translate="no">&quot;en&quot;</code>, а его <code translate="no">body</code> содержит точную фразу <code translate="no">&quot;new york&quot;</code>. Английский отзыв с другим текстом, а также отдельный отзыв, текст которого содержит эту фразу, не соответствуют фильтру.</p></li>
<li><p><strong>Индексирование по элементам и изоляция фраз</strong>: каждый элемент Struct индексируется как отдельный документ в порядке «элемент-смещение». Положения фраз изолированы внутри отдельных элементов, поэтому фраза не может совпадать в двух отдельных элементах при любом значении slop. Например, тексты отзывов <code translate="no">&quot;new&quot;</code> и <code translate="no">&quot;york&quot;</code>, хранящиеся в двух отдельных элементах, никогда не удовлетворяют условию <code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code>.</p></li>
<li><p><strong>Семантика нулевых значений и пустых массивов</strong>: нулевое значение подполя сохраняет свою позицию в элементе и действительность, а также подчиняется приведённым выше правилам для нулевых значений на уровне элементов: предикат является неизвестным, а охватывающий квантор считает элемент пропущенным (см. <a href="#Null-values-in-element-level-predicates--Milvus-306">«Нулевые значения в предикатах на уровне элементов</a>»). Пустой StructArray вносит ноль элементов, и функция <code translate="no">MATCH_ANY</code> возвращает <code translate="no">false</code>, тогда как функция <code translate="no">MATCH_ALL</code> возвращает <code translate="no">true</code> при его применении к нему.</p></li>
<li><p><strong>Добавлены подполя</strong>: сопоставление текста также работает со скалярным подполем <code translate="no">VARCHAR</code>, добавленным в существующую коллекцию с установленными флагами анализатора. Элементы Struct, которые предшествуют подполю, читаются как нулевые значения и никогда не соответствуют текстовому предикату.</p></li>
<li><p><strong>Анализаторы</strong>: Настройте отдельный анализатор с помощью <code translate="no">analyzer_params</code>. Операция « <code translate="no">multi_analyzer_params</code> » не поддерживается для подполей StructArray <code translate="no">VARCHAR</code>, а выделение текста (<code translate="no">LexicalHighlighter</code>) для них также не поддерживается.</p></li>
<li><p><strong>Область действия</strong>: Функции текстового сопоставления поддерживаются только для скалярных подполей <code translate="no">VARCHAR</code> массива StructArray внутри <code translate="no">element_filter</code> или <code translate="no">MATCH_*</code>. Они не поддерживаются для полей верхнего уровня <code translate="no">Array&lt;VARCHAR&gt;</code>, вложенных подполей массива или выражений <code translate="no">$[subfield]</code> вне <code translate="no">element_filter</code> / <code translate="no">MATCH_*</code>.</p></li>
<li><p><strong>Устаревшие коллекции</strong>: подполя <code translate="no">VARCHAR</code>, созданные в версиях Milvus до появления поддержки текстового сопоставления StructArray, в которых хранились <code translate="no">enable_analyzer</code> или <code translate="no">enable_match</code>, остаются неактивными после обновления.</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">Неподдерживаемые предикаты<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Предикаты <code translate="no">$[...]</code> на уровне элементов не поддерживают:</p>
<ul>
<li><p>синтаксис JSON-путей, оператор <code translate="no">exists</code> для JSON-путей или функции JSON, такие как <code translate="no">json_contains</code>, <code translate="no">json_contains_all</code> или <code translate="no">json_contains_any</code>.</p></li>
<li><p>Функции контейнеров массивов, такие как <code translate="no">array_contains</code>, <code translate="no">array_contains_all</code>, <code translate="no">array_contains_any</code> или <code translate="no">array_length</code>, применительно к <code translate="no">$[subfield]</code> скалярного подполя. Вместо этого используйте эти функции на пути к подполю, например <code translate="no">chunks[section]</code>, в предикате на уровне строк. Начиная с Milvus 3.0.6, они поддерживаются на <code translate="no">$[tags]</code> для скалярных подполей <code translate="no">ARRAY</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> или <code translate="no">$[subfield] is not null</code> до версии Milvus 3.0.6.</p></li>
</ul>
<ul>
<li><p>Индекс в подполе массива, например <code translate="no">$[tags][0]</code>, а также <code translate="no">like</code> в <code translate="no">$[tags]</code>.</p></li>
<li><p>Функции геометрии / ГИС.</p></li>
<li><p>Выражения с временными метками tz.</p></li>
<li><p><code translate="no">random_sample(...)</code>.</p></li>
<li><p>Векторные предикаты на уровне полей.</p></li>
<li><p>Вызовы общих функций фильтрации, если только конкретная сигнатура функции и путь выполнения явно не поддерживают предикаты на уровне элементов StructArray.</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">Правила синтаксиса<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>Соблюдайте следующие правила синтаксиса:</p>
<ul>
<li><p><code translate="no">MATCH_*</code> в именах операторов не учитывается регистр.</p></li>
<li><p>Используйте <code translate="no">$[subfield]</code> только внутри предикатов <code translate="no">element_filter</code> или <code translate="no">MATCH_*</code>. Например, выражение <code translate="no">array_length($[section])</code> будет отклонено.</p></li>
<li><p>Не используйте ` <code translate="no">$[subfield]</code> ` в качестве пути JSON, контейнера массива или ссылки на поле вектора.</p></li>
<li><p>Не вкладывайте <code translate="no">element_filter</code> или <code translate="no">MATCH_*</code> внутрь другого оператора StructArray.</p></li>
<li><p>Используйте именованные <code translate="no">threshold=N</code> для <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> и <code translate="no">MATCH_EXACT</code>.</p></li>
<li><p>В позиционных путях указывайте позицию элемента перед именем подполя: <code translate="no">chunks[0][section]</code>, а не <code translate="no">chunks[section][0]</code>.</p></li>
</ul>
<ul>
<li>Используйте <code translate="no">IS NULL</code> и <code translate="no">IS NOT NULL</code> только для всего поля StructArray, например <code translate="no">chunks is null</code>, или, начиная с версии Milvus 3.0.6, для <code translate="no">$[subfield]</code> внутри <code translate="no">element_filter</code> или <code translate="no">MATCH_*</code>. Не используйте их в пути к подполю, например <code translate="no">chunks[section]</code>.</li>
</ul>
<ul>
<li><p>Не используйте индексацию в подполе массива. <code translate="no">$[tags][0]</code> и <code translate="no">chunks[0][tags][0]</code> не поддерживаются.</p></li>
<li><p><code translate="no">MATCH_ANY</code> при применении к пустому StructArray возвращает <code translate="no">false</code>.</p></li>
<li><p><code translate="no">MATCH_ALL</code> при применении к пустому StructArray возвращает <code translate="no">true</code>.</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">См. также<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>См. также:</p>
<ul>
<li><p><a href="/docs/ru/filtered-search-with-structarray.md">Фильтрованный поиск с использованием StructArray</a></p></li>
<li><p><a href="/docs/ru/basic-vector-search-with-structarray.md">Базовый векторный поиск с использованием StructArray</a></p></li>
<li><p><a href="/docs/ru/index-structarray-fields.md">Индексирование полей StructArray</a></p></li>
<li><p><a href="/docs/ru/structarray-limits.md">Ограничения StructArray</a></p></li>
</ul>
