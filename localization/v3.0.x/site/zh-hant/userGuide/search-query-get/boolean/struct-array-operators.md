---
id: struct-array-operators.md
title: StructArray 運算子
summary: >-
  StructArray 運算子會透過評估 StructArray 欄位內標量子欄位的謂詞，來篩選實體。請將本頁作為
  element_filter、MATCH_* 運算子家族，以及 StructArray 路徑上列級謂詞的語法參考。
---
<h1 id="StructArray-Operators" class="common-anchor-header">StructArray 運算子<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>StructArray 運算子透過評估 StructArray 欄位內標量子欄位的謂詞，來篩選實體。本頁可作為<code translate="no">element_filter</code> 、<code translate="no">MATCH_*</code> 運算子家族，以及 StructArray 路徑上列級謂詞的語法參考。</p>
<p>StructArray 篩選包含兩個運算子家族及一組行級路徑謂詞：</p>
<table>
<thead>
<tr><th>篩選形式</th><th>主要用途</th><th>結果行為</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>匹配滿足標量謂詞的 Struct 元素。</td><td>在元素層級搜尋中，匹配結果可能包含元素偏移量。在列層級查詢或篩選搜尋中，結果的形狀取決於 API 及輸出欄位。</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>根據滿足標量謂詞的 Struct 元素數量來選取實體。</td><td>行級篩選。這些運算子本身不會回傳元素偏移量。</td></tr>
<tr><td>行級路徑謂詞</td><td>在不使用「<code translate="no">$[...]</code> 」謂詞的情況下，測試單一元素位置、計算 Struct 元素數量，或跨元素測試子欄位值。</td><td>行級篩選。這些判別式不會回傳元素偏移量。</td></tr>
</tbody>
</table>
<p>在 StructArray 運算子中，請使用標量子欄位，以及 Milvus 3.0.6 及後續版本中的陣列子欄位。向量子欄位僅用於向量搜尋路徑，並非標量判別式的輸入參數。</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">何時使用哪種運算子<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>請根據您的篩選目標選擇運算子：</p>
<table>
<thead>
<tr><th>目標</th><th>使用</th></tr>
</thead>
<tbody>
<tr><td>將元素層級的向量搜尋限制為符合標量條件的元素。</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>在同一個 Struct 元素內匹配多個標量條件。</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>僅回傳至少有一個 Struct 元素滿足某個謂詞的實體。</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>僅回傳所有 Struct 元素均滿足某個謂詞的實體。</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>僅回傳至少、至多或恰好有<code translate="no">N</code> 個 Struct 元素滿足某個謂詞的實體。</td><td><code translate="no">MATCH_LEAST</code>、<code translate="no">MATCH_MOST</code> ，或<code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>檢查特定位置的 Struct 元素，例如第一個區塊。</td><td>位置路徑，例如<code translate="no">chunks[0][section]</code></td></tr>
<tr><td>根據實體中的 Struct 元素數量進行篩選。</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>檢查是否有任何結構元素包含子欄位值，且不將同一元素上的條件組合起來。</td><td><code translate="no">array_contains</code>、<code translate="no">array_contains_any</code> ，或<code translate="no">array_contains_all</code> ，並套用至子欄位路徑，例如<code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">範例資料<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>以下部分實體範例僅<strong>顯示實體 A</strong> <strong>和實體 B</strong> 的<code translate="no">chunks</code> 欄位。這些並非完整的插入有效載荷。</p>
<p><strong>實體 A</strong>：</p>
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
<p><strong>實體 B</strong>：</p>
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
<h2 id="Element-Filter" class="common-anchor-header">元素篩選器<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>使用 `<code translate="no">element_filter(structArrayField, predicate)</code> ` 來匹配 `StructArray` 欄位中的 `Struct` 元素。</p>
<p>在謂詞內部，請使用 `<code translate="no">$[subfield]</code> ` 來引用當前 Struct 元素的標量子欄位。</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>實體 A 和實體 B 均符合條件：所示的七個元素皆將 `<code translate="no">section</code> ` 設定為 `<code translate="no">&quot;index&quot;</code>`。</p>
<p>當在判斷式中使用多個條件時，所有<code translate="no">$[subfield]</code> 引用均適用於同一個 Struct 元素：</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>僅有實體 B 符合條件：其所有三個元素均同時滿足這兩項條件。</p>
<p>當您將實體層級的謂詞與 `<code translate="no">element_filter</code>` 結合使用時，請將 `<code translate="no">element_filter</code> ` 置於表達式的末尾：</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>此<code translate="no">category</code> 範例說明了表達式的排序規則，與範例資料無關，該資料並未定義<code translate="no">category</code> 。</p>
<p><code translate="no">element_filter</code> 在篩選表達式中只能出現一次。請勿將 `<code translate="no">element_filter</code> ` 或 `<code translate="no">MATCH_*</code> ` 嵌套在另一個 `<code translate="no">element_filter</code>` 之中。</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">匹配家族運算子<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>當需根據滿足某個謂詞的 Struct 元素數量來選取實體時，請使用<code translate="no">MATCH_*</code> 運算子。這些運算子的含義如下：</p>
<table>
<thead>
<tr><th>運算子</th><th>含義</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>至少有一個 Struct 元素滿足該謂詞。</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>所有 Struct 元素均滿足該謂詞。</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>至少有<code translate="no">N</code> 個 Struct 元素滿足該謂詞。</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>至多有<code translate="no">N</code> 個 Struct 元素滿足該謂詞。</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td>恰有<code translate="no">N</code> 個 Struct 元素滿足該謂詞。</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> 而 `<code translate="no">element_filter</code> ` 兩者皆可表示至少有一個 Struct 元素滿足該謂詞。當您僅需進行列級篩選時，請使用 `<code translate="no">MATCH_ANY</code> `。當您需要元素級約束時（例如篩選哪些 Struct 元素會參與元素級向量搜尋），請使用 `<code translate="no">element_filter</code> `。</p>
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
    </button></h3><p><code translate="no">MATCH_ANY</code> 若 StructArray 中至少有一個元素滿足該謂詞，則評估結果為<code translate="no">true</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>實體 A 和實體 B 均符合條件，因為各自至少有一個元素的<code translate="no">section</code> 設定為<code translate="no">&quot;index&quot;</code> 。</p>
<p>對於空的 StructArray，<code translate="no">MATCH_ANY</code> 會傳回<code translate="no">false</code> 。</p>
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
    </button></h3><p><code translate="no">MATCH_ALL</code> 若 StructArray 中的每個元素都滿足該謂詞，則其評估結果為<code translate="no">true</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>實體 A 和實體 B 均符合條件，因為每個顯示的元素皆將<code translate="no">has_code</code> 設定為<code translate="no">true</code> 。</p>
<p>對於空的 StructArray，<code translate="no">MATCH_ALL</code> 會傳回<code translate="no">true</code> 。</p>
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> 若滿足該謂詞的元素數量大於或等於<code translate="no">threshold</code> ，則其評估結果為<code translate="no">true</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>只有實體 B 符合條件：實體 A 沒有符合條件的元素，而實體 B 有三個。</p>
<p>對於<code translate="no">MATCH_LEAST</code> ，<code translate="no">threshold</code> 必須為正整數。</p>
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
    </button></h3><p><code translate="no">MATCH_MOST</code> 若滿足該謂詞的元素數量小於或等於<code translate="no">threshold</code> ，則其評估結果為<code translate="no">true</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>兩者皆不符：實體 A 有四個符合條件的元素，而實體 B 有三個。</p>
<p>對於<code translate="no">MATCH_MOST</code> ，<code translate="no">threshold</code> 可以是零或正整數。</p>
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> 若滿足該謂詞的元素數量恰好等於<code translate="no">threshold</code> ，則其評估結果為<code translate="no">true</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>由於兩者均無任何元素的<code translate="no">section</code> 設定為<code translate="no">&quot;filter&quot;</code> ，因此沒有任何實體符合條件。</p>
<p>對於<code translate="no">MATCH_EXACT</code> ，<code translate="no">threshold</code> 可以是零或正整數。</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">StructArray 路徑上的行級謂詞<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>除了 `<code translate="no">element_filter</code> ` 和 `<code translate="no">MATCH_*</code>` 之外，一般篩選表達式亦可直接參照 StructArray 欄位或其標量子欄位之一。這些謂詞在實體層級進行評估，且不會返回元素偏移量。</p>
<h3 id="Subfield-access" class="common-anchor-header">子欄位存取<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">依位置存取 Struct 元素</h4><p>使用<code translate="no">structArrayField[index][subfield]</code> 來引用 Struct 元素中以零為起點的某個標量子欄位。先寫位置，再寫子欄位名稱。反向路徑<code translate="no">chunks[quality_score][0] &gt; 0.8</code> 是不合規的。</p>
<p>例如，測試第一個元素的品質分數：</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>僅有實體 B 符合此表達式。</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>對於實體 A 和實體 B，第一個區段謂詞與兩個實體皆匹配，第二個分數謂詞僅與實體 B 匹配，而嚴格的分數範圍則與兩者皆不匹配。<code translate="no">page</code> 謂詞僅為通用範例；範例資料中並未定義<code translate="no">page</code> 。</p>
<p>位置路徑支援對標量子欄位的比較、<code translate="no">in</code> 、<code translate="no">not in</code> 以及鏈式範圍謂詞。若實體的 StructArray 欄位在該位置沒有元素，則該實體不匹配。</p>
<h3 id="ARRAY-operators" class="common-anchor-header">ARRAY 運算子<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">依位置存取陣列子欄位<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>自 Milvus 3.0.6 起，位置路徑亦可參照標量<code translate="no">ARRAY</code> 子欄位。<code translate="no">chunks[0][tags]</code> 為第一個 Struct 元素的內部陣列。它支援<code translate="no">==</code> 及<code translate="no">!=</code> 運算子，並可搭配陣列字面量、<code translate="no">array_contains</code> 、<code translate="no">array_contains_any</code> 、<code translate="no">array_contains_all</code> 及<code translate="no">array_length</code> 。針對該陣列子欄位路徑（例如 xml-ph-）的比較運算子<code translate="no">in</code> 、<code translate="no">like</code> 以及算術運算均不被接受。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>針對整個陣列子域路徑（例如<code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code> ）的<code translate="no">==</code> 及<code translate="no">!=</code> 均被拒絕，因為該路徑針對每個 Struct 元素僅包含一個內部陣列。請改用<code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code> 。</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">計算 Struct 元素數量</h4><p>使用<code translate="no">array_length(structArrayField)</code> 根據實體中的 Struct 元素數量進行篩選。若在子欄位路徑（例如<code translate="no">array_length(chunks[section])</code> ）上使用<code translate="no">array_length</code> ，則會返回相同的計數，因為每個子欄位針對每個 Struct 元素都儲存一個值。</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>對於 `<code translate="no">&gt;= 3</code> `，父欄位的計數判準會匹配兩個實體；而對於 `<code translate="no">== 1</code>`，則兩個實體皆不匹配。您也可以針對子欄位路徑計算值：</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>僅有實體 B 符合條件，因為其<code translate="no">quality_score</code> 子欄位有三個值。</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">跨元素測試子欄位值</h4><p>例如，測試是否有任何品質分數等於<code translate="no">0.74</code> ：</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>僅有實體 A 符合條件。</p>
<p>在標量子欄位路徑上使用<code translate="no">array_contains</code> 、<code translate="no">array_contains_any</code> 或<code translate="no">array_contains_all</code> ，可測試該實體中所有 Struct 元素所屬子欄位的值。每個子欄位路徑皆獨立評估，因此不同子欄位的條件可由不同的 Struct 元素滿足。</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>以範例資料而言，<code translate="no">array_contains</code> 與<code translate="no">array_contains_any</code> 這兩項表達式皆能匹配兩個實體。而<code translate="no">array_contains_all</code> 表達式則無法匹配任何一個實體，因為兩個實體均未包含<code translate="no">&quot;search&quot;</code> 區段。這些範例並未展示由不同元素在不同子欄位上滿足條件的情況。</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> 與<code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code> 選取相同的實體。當同一 Struct 元素必須滿足多個條件時，請使用<code translate="no">MATCH_*</code> 或<code translate="no">element_filter</code> ，因為<code translate="no">$[...]</code> 謂詞是針對每個元素分別進行評估的。</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">測試可為 null 的 StructArray 欄位是否為 null<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>對可為空的 StructArray 欄位使用<code translate="no">IS NULL</code> 或<code translate="no">IS NOT NULL</code> 來測試整個欄位值。NULL 適用於整個 StructArray 欄位，因此這些謂詞僅接受欄位名稱，不接受子欄位路徑。</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>有關適用性，請參閱<a href="/docs/zh-hant/structarray-limits.md#Nullable-and-dynamic-schema-limits">《可為空與動態架構限制》</a>。實體 A 和實體 B 均具有非 NULL 的 StructArray 值。</p>
<h2 id="Supported-predicates" class="common-anchor-header">受支援的謂詞<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">$[...]</code> 語法代表當前 Struct 元素的標量值。謂詞的支援情況取決於標量子欄位的類型：</p>
<table>
<thead>
<tr><th>子欄位類型</th><th>元素層級的謂詞支援</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>如 `<code translate="no">$[has_code] == true</code> ` 或 `<code translate="no">!($[has_code] == true)</code>` 之類的標量謂詞。請避免使用如 `<code translate="no">$[has_code]</code>` 此類未加引號的布林表達式。</td></tr>
<tr><td><code translate="no">INT8</code>、<code translate="no">INT16</code> 、<code translate="no">INT32</code> 、<code translate="no">INT64</code></td><td>比較運算、鏈式範圍、<code translate="no">in</code> 、<code translate="no">not in</code> 、包含<code translate="no">+</code> 、<code translate="no">-</code> 、<code translate="no">*</code> 、<code translate="no">/</code> 或<code translate="no">%</code> 並後接比較運算的算術表達式，以及邏輯組合。</td></tr>
<tr><td><code translate="no">FLOAT</code>,<code translate="no">DOUBLE</code></td><td>比較、鏈式範圍、<code translate="no">in</code> 、<code translate="no">not in</code> 、包含<code translate="no">+</code> 、<code translate="no">-</code> 、<code translate="no">*</code> 或<code translate="no">/</code> 且後接比較運算的算術表達式，以及邏輯組合。<code translate="no">%</code> 運算子不支援浮點數子欄位。</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>在 Milvus 3.0.8 及後續版本中，當子欄位啟用<code translate="no">enable_analyzer</code> 和<code translate="no">enable_match</code> 時，可使用字串比較、鏈式範圍、<code translate="no">in</code> 、<code translate="no">not in</code> 、<code translate="no">like</code> 、<code translate="no">=~</code> 、<code translate="no">!~</code> 、邏輯組合，以及文字比對函式（<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、<code translate="no">TEXT_MATCH_FUZZY</code> ）。</td></tr>
<tr><td>標量<code translate="no">ARRAY</code> 子欄位（Milvus 3.0.6 及後續版本）</td><td><code translate="no">array_contains</code>，包括<code translate="no">array_contains_any</code> 、<code translate="no">array_contains_all</code> 及<code translate="no">array_length</code> 位於<code translate="no">$[tags]</code> 上，以及<code translate="no">$[tags] is null</code> 和<code translate="no">$[tags] is not null</code> 。位於<code translate="no">$[tags]</code> 上的比較運算子、<code translate="no">in</code> 及<code translate="no">like</code> 均不被接受。</td></tr>
<tr><td>任何元素可為 null 的子欄位（Milvus 3.0.6 及後續版本）</td><td><code translate="no">$[subfield] is null</code> 以及<code translate="no">$[subfield] is not null</code> 會測試當前 Struct 元素中的值是否為 null。對於無法容納 null 值的子欄位，<code translate="no">is null</code> 始終為 false。</td></tr>
<tr><td>向量子欄位</td><td>不支援作為<code translate="no">$[...]</code> 標量謂詞的輸入，惟Milvus 3.0.6及後續版本中，針對元素可為null的向量子欄位所執行的<code translate="no">$[emb] is null</code> 與<code translate="no">$[emb] is not null</code> 除外。請改為透過EmbeddingList搜尋或元素層級向量搜尋來使用向量子欄位。</td></tr>
</tbody>
</table>
<p>邏輯運算子（例如<code translate="no">&amp;&amp;</code> 、<code translate="no">||</code> 及<code translate="no">!</code> ）適用於謂詞表達式。例如，請寫作<code translate="no">!($[has_code] == true)</code> 而非<code translate="no">!$[has_code]</code> 。</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">元素層級謂詞中的空值<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>自 Milvus 3.0.6 起，Struct 元素中的可為空子欄位可儲存空值。在 StructArray 謂詞中，空值遵循三值邏輯：</p>
<ul>
<li><p>針對空值子欄位的比較運算（<code translate="no">in</code> ）、<code translate="no">like</code> 或算術謂詞，其結果為「未知」而非「假」。<code translate="no">&amp;&amp;</code> 、<code translate="no">\|\|</code> 及<code translate="no">!</code> 會傳播「未知」結果，因此當<code translate="no">$[lang]</code> 為空值時，<code translate="no">!($[lang] == &quot;en&quot;)</code> 的結果仍為「未知」。</p></li>
<li><p><code translate="no">element_filter</code> 僅保留其謂詞為 true 的 Struct 元素。未知元素不會被匹配。</p></li>
<li><p><code translate="no">MATCH_*</code> 將未知元素計為未匹配。當任何元素為未知時，<code translate="no">MATCH_ALL</code> 為 false；而空的 StructArray 仍滿足<code translate="no">MATCH_ALL</code> 。</p></li>
<li><p><code translate="no">$[subfield] is null</code> 以及<code translate="no">$[subfield] is not null</code> 總是為真或假。它們讀取當前元素的有效性，因此<code translate="no">$[lang] is null</code> 會精確匹配那些<code translate="no">lang</code> 值為 null 的元素。</p></li>
<li><p>針對陣列子欄位，當<code translate="no">array_contains*</code> 作用於<code translate="no">$[tags]</code> 時，會跳過 null 的內部值且絕不會匹配 null 的內部陣列；<code translate="no">array_length($[tags])</code> 會計入 null 的內部值；而<code translate="no">$[tags] is null</code> 僅在內部陣列為 null 時為真。</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>行層級的位置路徑遵循相同規則：當第一個元素的<code translate="no">lang</code> 值為 null、實體在該位置沒有元素，或 StructArray 欄位為 null 時，<code translate="no">chunks[0][lang] == &quot;en&quot;</code> 的結果為未知，因此實體不會匹配。</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">尋找 StructArray 元素中缺少向量的實體<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>假設每個產品將其描述的片段儲存於名為<code translate="no">chunks</code> 的 StructArray 欄位中。每個片段都有一個名為<code translate="no">embedding</code> 的向量子欄位，當其向量缺失時允許為 NULL。產品 A 有兩個片段，其中一個缺少向量。產品 B 的兩個片段均具有向量。</p>
<p>有關架構設定，請參閱《<a href="/docs/zh-hant/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">允許 Struct 元素中的 NULL 值</a>》。</p>
<p>若要找出至少有一個片段缺少向量的產品，請將此篩選條件傳遞給<code translate="no">query()</code> 。</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> 表示當前區塊中的向量。<code translate="no">MATCH_ANY</code> 會在產品至少有一個區塊的向量為 NULL 時選取該產品。此查詢會回傳產品 A。</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">針對 VARCHAR 子欄位的文字比對<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>在 Milvus v3.0.8 及後續版本中，若將標量<code translate="no">VARCHAR</code> 子欄位同時配置為<code translate="no">enable_analyzer=True</code> 與<code translate="no">enable_match=True</code> ，則該子欄位在<code translate="no">element_filter</code> 內支援<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 及<code translate="no">TEXT_MATCH_FUZZY</code> ，並支援所有五種<code translate="no">MATCH_*</code> 量詞（<code translate="no">MATCH_ANY</code> 、<code translate="no">MATCH_ALL</code> 、<code translate="no">MATCH_LEAST</code> 、<code translate="no">MATCH_MOST</code> 及<code translate="no">MATCH_EXACT</code> ）。</p>
<p>這些函式接受與頂層<code translate="no">VARCHAR</code> 欄位相同的分析器配置和參數——例如<code translate="no">minimum_should_match</code> 、短語<code translate="no">slop</code> 以及<code translate="no">max_edit_distance</code> ，這些值都必須是整數：</p>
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
<p>請注意以下行為與限制：</p>
<ul>
<li><p><strong>同一個元素的條件</strong>：當<code translate="no">element_filter</code> 或<code translate="no">MATCH_*</code> 謂詞結合多個子欄位條件與<code translate="no">&amp;&amp;</code> 時，所有條件都必須由同一個 Struct 元素滿足。<code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> 僅在某個評論元素的<code translate="no">lang</code> 設定為<code translate="no">&quot;en&quot;</code> ，且其<code translate="no">body</code> 包含精確短語<code translate="no">&quot;new york&quot;</code> 時，才會選取該實體。一篇正文內容不同的英文評論，以及另一篇正文包含該短語的獨立評論，均不符合此篩選條件。</p></li>
<li><p><strong>按元素索引與短語隔離</strong>：每個 Struct 元素皆以其元素偏移量順序作為獨立文件進行索引。短語位置在個別元素內被隔離，因此無論滑移值為何，一個短語皆無法跨兩個獨立元素進行匹配。例如，儲存於兩個獨立元素中的評論正文<code translate="no">&quot;new&quot;</code> 與<code translate="no">&quot;york&quot;</code> ，永遠無法滿足條件<code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code> 。</p></li>
<li><p><strong>空值與空陣列的語義</strong>：空值子欄位會保留其元素位置與有效性，並遵循上述元素層級的空值規則：該謂詞被視為未知，且外圍量化詞會將該元素計為未匹配（參見<a href="#Null-values-in-element-level-predicates--Milvus-306">「元素層級謂詞中的空值</a>」）。 一個空的 StructArray 貢獻零個元素，此時<code translate="no">MATCH_ANY</code> 會傳回<code translate="no">false</code> ，而<code translate="no">MATCH_ALL</code> 則會傳回<code translate="no">true</code> 。</p></li>
<li><p><strong>新增子欄位</strong>：文字比對亦適用於已設定分析器標誌、並新增至現有集合中的標量<code translate="no">VARCHAR</code> 子欄位。早於該子欄位存在的結構體元素將被視為 null 值，且永遠不會與文字謂詞匹配。</p></li>
<li><p><strong>分析器</strong>：可透過<code translate="no">analyzer_params</code> 配置單一分析器。StructArray<code translate="no">VARCHAR</code> 子欄位不支援<code translate="no">multi_analyzer_params</code> ，亦不支援文字高亮顯示（<code translate="no">LexicalHighlighter</code> ）。</p></li>
<li><p><strong>作用範圍</strong>：文字比對函式僅支援位於<code translate="no">element_filter</code> 或<code translate="no">MATCH_*</code> 內的 StructArray 的標量<code translate="no">VARCHAR</code> 子欄位。這些函式不支援頂層<code translate="no">Array&lt;VARCHAR&gt;</code> 欄位、嵌套陣列子欄位，或位於<code translate="no">element_filter</code> /<code translate="no">MATCH_*</code> 之外的<code translate="no">$[subfield]</code> 表達式。</p></li>
<li><p><strong>舊版集合</strong>：在 Milvus 尚未支援 StructArray 文字比對功能的版本中建立，且儲存了<code translate="no">enable_analyzer</code> 或<code translate="no">enable_match</code> 的<code translate="no">VARCHAR</code> 子欄位，在升級後將保持非活躍狀態。</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">不支援的謂詞<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>元素層級的<code translate="no">$[...]</code> 謂詞不支援：</p>
<ul>
<li><p>JSON 路徑語法、針對 JSON 路徑的<code translate="no">exists</code> 運算，或 JSON 函式（例如<code translate="no">json_contains</code> 、<code translate="no">json_contains_all</code> 或<code translate="no">json_contains_any</code> ）。</p></li>
<li><p>針對標量子欄位（<code translate="no">$[subfield]</code> ）的陣列容器函式，例如<code translate="no">array_contains</code> 、<code translate="no">array_contains_all</code> 、<code translate="no">array_contains_any</code> 或<code translate="no">array_length</code> 。請改在列級謂詞中，於子欄位路徑（例如<code translate="no">chunks[section]</code> ）上使用這些函式。自 Milvus 3.0.6 起，這些函式已支援在標量<code translate="no">ARRAY</code> 子欄位的<code translate="no">$[tags]</code> 上使用。</p></li>
<li><p><code translate="no">$[subfield] is null</code> 或在 Milvus 3.0.6 之前，使用<code translate="no">$[subfield] is not null</code> 。</p></li>
</ul>
<ul>
<li><p>陣列子欄位的下標，例如<code translate="no">$[tags][0]</code> ，以及<code translate="no">like</code> 中的<code translate="no">$[tags]</code> 。</p></li>
<li><p>幾何／GIS 函式。</p></li>
<li><p>timestamptz 表達式。</p></li>
<li><p><code translate="no">random_sample(...)</code>。</p></li>
<li><p>欄位層級的向量謂詞。</p></li>
<li><p>通用篩選函數呼叫，除非該特定函數的簽名與執行路徑明確支援 StructArray 元素層級的謂詞。</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">語法規則<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>請遵循以下語法規則：</p>
<ul>
<li><p><code translate="no">MATCH_*</code> 運算子名稱不區分大小寫。</p></li>
<li><p>僅可在 `<code translate="no">element_filter</code> ` 或 `<code translate="no">MATCH_*</code> ` 謂詞內部使用 `<code translate="no">$[subfield]</code> `。例如，<code translate="no">array_length($[section])</code> 將被拒絕。</p></li>
<li><p>請勿將 `<code translate="no">$[subfield]</code> ` 用作 JSON 路徑、陣列容器或向量欄位參照。</p></li>
<li><p>請勿將<code translate="no">element_filter</code> 或<code translate="no">MATCH_*</code> 嵌套在另一個 StructArray 運算子之中。</p></li>
<li><p>請使用命名形式的 `<code translate="no">threshold=N</code> ` 來表示 `<code translate="no">MATCH_LEAST</code>`、`<code translate="no">MATCH_MOST</code>` 及 `<code translate="no">MATCH_EXACT</code>`。</p></li>
<li><p>在位置路徑中，請將元素位置寫在子欄位名稱之前：<code translate="no">chunks[0][section]</code> ，而非<code translate="no">chunks[section][0]</code> 。</p></li>
</ul>
<ul>
<li>僅在整個 StructArray 欄位上使用<code translate="no">IS NULL</code> 和<code translate="no">IS NOT NULL</code> ，例如<code translate="no">chunks is null</code> ；或自 Milvus 3.0.6 起，在<code translate="no">element_filter</code> 或<code translate="no">MATCH_*</code> 內的<code translate="no">$[subfield]</code> 上使用。請勿在子欄位路徑（例如<code translate="no">chunks[section]</code> ）上使用它們。</li>
</ul>
<ul>
<li><p>請勿對陣列子欄位進行下標操作。<code translate="no">$[tags][0]</code> 和<code translate="no">chunks[0][tags][0]</code> 均不被支援。</p></li>
<li><p><code translate="no">MATCH_ANY</code> 若對空的 StructArray 進行此操作，將返回<code translate="no">false</code> 。</p></li>
<li><p><code translate="no">MATCH_ALL</code> 若對空的 StructArray 執行此操作，將回傳<code translate="no">true</code> 。</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">另請參閱<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>如需相關指引，請參閱：</p>
<ul>
<li><p><a href="/docs/zh-hant/filtered-search-with-structarray.md">使用 StructArray 進行篩選搜尋</a></p></li>
<li><p><a href="/docs/zh-hant/basic-vector-search-with-structarray.md">使用 StructArray 進行基本向量搜尋</a></p></li>
<li><p><a href="/docs/zh-hant/index-structarray-fields.md">索引 StructArray 欄位</a></p></li>
<li><p><a href="/docs/zh-hant/structarray-limits.md">StructArray 的限制</a></p></li>
</ul>
