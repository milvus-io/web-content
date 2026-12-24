---
id: struct-array-operators.md
title: StructArray 演算子
summary: >-
  StructArray 演算子は、StructArray
  フィールド内のスカラーサブフィールドに対して述語を評価することで、エンティティをフィルタリングします。このページは、element_filter、MATCH_*
  演算子ファミリー、および StructArray パスに対する行レベルの述語に関する構文リファレンスとしてご利用ください。
---
<h1 id="StructArray-Operators" class="common-anchor-header">StructArray 演算子<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>StructArray演算子は、StructArrayフィールド内のスカラーサブフィールドに対して述語を評価することで、エンティティをフィルタリングします。このページは、<code translate="no">element_filter</code> 、<code translate="no">MATCH_*</code> 演算子ファミリー、およびStructArrayパスに対する行レベルの述語に関する構文リファレンスとしてご利用ください。</p>
<p>StructArrayのフィルタリングには、2つの演算子ファミリーと、一連の行レベルのパス述語があります。</p>
<table>
<thead>
<tr><th>フィルタ形式</th><th>主な目的</th><th>結果の挙動</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>スカラー述語を満たすStruct要素に一致させます。</td><td>要素レベルの検索では、一致したヒットに要素のオフセットが含まれる場合があります。行レベルのクエリまたはフィルタリング検索では、結果の形状はAPIおよび出力フィールドによって異なります。</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>スカラー述語を満たす Struct 要素の数に基づいてエンティティを選択します。</td><td>行レベルのフィルタリング。これらの演算子は、それ自体では要素のオフセットを返しません。</td></tr>
<tr><td>行レベルのパス述語</td><td><code translate="no">$[...]</code> 述語を使用せずに、1つの要素の位置をテストしたり、Struct要素の数をカウントしたり、要素間のサブフィールド値をテストしたりします。</td><td>行レベルのフィルタリング。これらの述語は要素オフセットを返しません。</td></tr>
</tbody>
</table>
<p>StructArray 演算子では、スカラーサブフィールドおよび Milvus 3.0.6 以降の配列サブフィールドを使用します。ベクトルサブフィールドはベクトル検索パスで使用され、スカラー述語の入力には使用されません。</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">どの演算子をいつ使用するか<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>フィルタリングの目的に応じて演算子を選択してください：</p>
<table>
<thead>
<tr><th>目的</th><th>使用</th></tr>
</thead>
<tbody>
<tr><td>要素レベルのベクトル検索を、スカラー条件に一致する要素に限定する。</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>同一のStruct要素内で複数のスカラー条件に一致させる。</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>少なくとも1つのStruct要素が述語を満たすエンティティのみを返す。</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>すべての Struct 要素が述語を満たすエンティティのみを返す。</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td><code translate="no">N</code> 個のStruct要素のうち、少なくとも、多くても、またはちょうどその数の要素が述語を満たすエンティティのみを返します。</td><td><code translate="no">MATCH_LEAST</code>、<code translate="no">MATCH_MOST</code> 、または<code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>最初のチャンクなど、特定の位置にある Struct 要素をチェックします。</td><td>次のような位置指定パス<code translate="no">chunks[0][section]</code></td></tr>
<tr><td>エンティティ内の Struct 要素の数でフィルタリングします。</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>同じ要素に対する条件を組み合わせることなく、Struct 要素のいずれかがサブフィールドの値を持っているかどうかを確認します。</td><td><code translate="no">array_contains</code>、<code translate="no">array_contains_any</code> 、または<code translate="no">array_contains_all</code> を、次のようなサブフィールドパスで指定します。<code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">データ例<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>以下のエンティティの抜粋例は、<strong>エンティティ A</strong>および<strong>エンティティ B</strong> の<code translate="no">chunks</code> フィールドのみを示しています。これらは完全な挿入ペイロードではありません。</p>
<p><strong>エンティティ A</strong>:</p>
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
<p><strong>エンティティ B</strong>:</p>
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
<h2 id="Element-Filter" class="common-anchor-header">要素フィルター<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">element_filter(structArrayField, predicate)</code> を使用して、StructArray フィールド内の Struct 要素に一致させます。</p>
<p>述語内では、<code translate="no">$[subfield]</code> を使用して、現在の Struct 要素のスカラーサブフィールドを参照します。</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>エンティティ A とエンティティ B の両方が条件に一致します。表示されている 7 つの要素すべてで、<code translate="no">section</code> が `<code translate="no">&quot;index&quot;</code>` に設定されています。</p>
<p>述語内で複数の条件が使用される場合、すべての `<code translate="no">$[subfield]</code> ` 参照は同じ Struct 要素に適用されます：</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>エンティティ B のみが条件に一致します。その 3 つの要素すべてが、両方の条件を満たしています。</p>
<p>エンティティレベルの述語と<code translate="no">element_filter</code> を組み合わせる場合は、式の一番最後に<code translate="no">element_filter</code> を配置します：</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>この<code translate="no">category</code> の例は、<code translate="no">category</code> を定義していないサンプルデータとは独立して、式の順序を示しています。</p>
<p><code translate="no">element_filter</code> は、フィルタ式内で1回のみ出現できます。<code translate="no">element_filter</code> や<code translate="no">MATCH_*</code> を、別の<code translate="no">element_filter</code> の内部にネストしないでください。</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">マッチファミリー演算子<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">MATCH_*</code> 演算子は、述語を満たすStruct要素の数に基づいてエンティティを選択する必要がある場合に使用します。これらの演算子の意味は次のとおりです：</p>
<table>
<thead>
<tr><th>演算子</th><th>意味</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>少なくとも1つのStruct要素が述語を満たす。</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>すべての Struct 要素が述語を満たす。</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>少なくとも<code translate="no">N</code> 個のStruct要素が述語を満たす。</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td><code translate="no">N</code> 個以下のStruct要素が述語を満たす。</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td><code translate="no">N</code> 個のStruct要素が、その述語を満たしています。</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> また、<code translate="no">element_filter</code> はどちらも、少なくとも 1 つの Struct 要素が述語を満たしていることを表現できます。行レベルのフィルタリングのみが必要な場合は、<code translate="no">MATCH_ANY</code> を使用してください。要素レベルの制約（たとえば、要素レベルのベクトル検索に参加する Struct 要素のフィルタリングなど）が必要な場合は、<code translate="no">element_filter</code> を使用してください。</p>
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
    </button></h3><p><code translate="no">MATCH_ANY</code> は、StructArray内の少なくとも1つの要素が述語を満たす場合、<code translate="no">true</code> と評価されます。</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>エンティティ A とエンティティ B は、それぞれ少なくとも 1 つの要素で<code translate="no">section</code> が<code translate="no">&quot;index&quot;</code> に設定されているため、両方とも一致します。</p>
<p>StructArray が空の場合、<code translate="no">MATCH_ANY</code> は<code translate="no">false</code> を返します。</p>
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
    </button></h3><p><code translate="no">MATCH_ALL</code> StructArray 内のすべての要素が述語を満たす場合、<code translate="no">true</code> と評価されます。</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>表示されているすべての要素の<code translate="no">has_code</code> が<code translate="no">true</code> に設定されているため、エンティティ A とエンティティ B の両方が一致します。</p>
<p>StructArray が空の場合、<code translate="no">MATCH_ALL</code> は<code translate="no">true</code> を返します。</p>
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> は、述語を満たす要素の数が<code translate="no">threshold</code> 以上である場合に、<code translate="no">true</code> と評価されます。</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>エンティティ B のみが条件に一致します。エンティティ A には条件を満たす要素が 0 個しかなく、エンティティ B には 3 個あります。</p>
<p><code translate="no">MATCH_LEAST</code> の場合、<code translate="no">threshold</code> は正の整数でなければなりません。</p>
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
    </button></h3><p><code translate="no">MATCH_MOST</code> は、述語を満たす要素の数が<code translate="no">threshold</code> 以下である場合に、<code translate="no">true</code> と評価されます。</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>どちらのエンティティも一致しません。エンティティ A には 4 つの条件を満たす要素があり、エンティティ B には 3 つあります。</p>
<p><code translate="no">MATCH_MOST</code> の場合、<code translate="no">threshold</code> は 0 または正の整数です。</p>
<h3 id="MATCHEXACT" class="common-anchor-header">xml-ph-0000@deepl.internal の場合、xml-ph-0001@deepl.internal は 0 または正の整数になります。MATCH_EXACT<button data-href="#MATCHEXACT" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> は、述語を満たす要素の数が<code translate="no">threshold</code> と完全に等しい場合に、<code translate="no">true</code> と評価されます。</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>どちらのエンティティも、<code translate="no">section</code> が<code translate="no">&quot;filter&quot;</code> に設定されている要素を持たないため、一致するものはありません。</p>
<p><code translate="no">MATCH_EXACT</code> の場合、<code translate="no">threshold</code> は 0 または正の整数になります。</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">StructArray パスに対する行レベルの述語<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">element_filter</code> および<code translate="no">MATCH_*</code> のほか、通常のフィルタ式では、StructArray フィールドまたはそのスカラーサブフィールドの 1 つを直接参照することができます。これらの述語はエンティティレベルで評価され、要素のオフセットは返されません。</p>
<h3 id="Subfield-access" class="common-anchor-header">サブフィールドへのアクセス<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">位置による Struct 要素へのアクセス</h4><p><code translate="no">structArrayField[index][subfield]</code> を使用して、Struct 要素のスカラーサブフィールドの 1 つを、0 を基点とする位置で参照します。まず位置を指定し、その後にサブフィールド名を記述します。逆順のパス<code translate="no">chunks[quality_score][0] &gt; 0.8</code> は無効です。</p>
<p>たとえば、最初の要素の品質スコアをテストするには：</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>この式に一致するのはエンティティ B のみです。</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>エンティティ A とエンティティ B について、最初のセクション述語は両方のエンティティに一致し、2 番目のスコア述語はエンティティ B にのみ一致し、厳密なスコア範囲はどちらにも一致しません。<code translate="no">page</code> 述語は一般的な例であり、このサンプルデータでは<code translate="no">page</code> は定義されていません。</p>
<p>位置パスは、スカラーサブフィールドに対する比較、<code translate="no">in</code> 、<code translate="no">not in</code> 、および連鎖範囲述語をサポートしています。エンティティの StructArray フィールドにその位置に要素がない場合、そのエンティティは一致しません。</p>
<h3 id="ARRAY-operators" class="common-anchor-header">ARRAY演算子<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">位置による配列サブフィールドへのアクセス<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>Milvus 3.0.6 以降、位置指定パスはスカラーの<code translate="no">ARRAY</code> サブフィールドも参照できるようになりました。<code translate="no">chunks[0][tags]</code> は、最初の Struct 要素の内部配列です。これは、配列リテラルを用いた<code translate="no">==</code> および<code translate="no">!=</code> 、<code translate="no">array_contains</code> 、<code translate="no">array_contains_any</code> 、<code translate="no">array_contains_all</code> 、<code translate="no">array_length</code> をサポートしています。これに対する比較演算子（<code translate="no">in</code> 、<code translate="no">like</code> ）および算術演算は拒否されます。</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>、<code translate="no">==</code> 、および<code translate="no">!=</code> は、<code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code> のような配列サブフィールドパス全体に対しては拒否されます。これは、そのパスが Struct 要素ごとに 1 つの内部配列を保持しているためです。代わりに<code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code> を使用してください。</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Struct要素の数を数える</h4><p><code translate="no">array_length(structArrayField)</code> を使用すると、エンティティ内の Struct 要素の数でフィルタリングできます。<code translate="no">array_length(chunks[section])</code> などのサブフィールドパスに対する<code translate="no">array_length</code> は、各サブフィールドが Struct 要素ごとに 1 つの値を保持しているため、同じカウントを返します。</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>親フィールドのカウント述語は、<code translate="no">&gt;= 3</code> の場合、両方のエンティティに一致しますが、<code translate="no">== 1</code> の場合、どちらにも一致しません。サブフィールドパス上の値をカウントすることもできます：</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>エンティティBのみが一致します。これは、その<code translate="no">quality_score</code> サブフィールドに3つの値があるからです。</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">要素間でサブフィールドの値を比較する</h4><p>たとえば、品質スコアが<code translate="no">0.74</code> に等しいものがあるかどうかをテストする場合：</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>エンティティAのみが一致します。</p>
<p>スカラーサブフィールドパスで `<code translate="no">array_contains</code>`、`<code translate="no">array_contains_any</code>`、または `<code translate="no">array_contains_all</code> ` を使用すると、そのエンティティ内のすべての Struct 要素にわたって、そのサブフィールドの値をテストできます。各サブフィールドパスは個別に評価されるため、異なるサブフィールドの条件は、異なる Struct 要素によって満たされる可能性があります。</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>サンプルデータの場合、<code translate="no">array_contains</code> および<code translate="no">array_contains_any</code> の式は両方のエンティティに一致します。<code translate="no">array_contains_all</code> の式は、どちらのエンティティにも<code translate="no">&quot;search&quot;</code> セクションがないため、どちらにも一致しません。これらの例は、異なるサブフィールド上の異なる要素によって条件が満たされるケースを示したものではありません。</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> は、<code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code> と同じエンティティを選択します。同じ Struct 要素に対して複数の条件が満たされる必要がある場合は、<code translate="no">MATCH_*</code> または<code translate="no">element_filter</code> を使用してください。これは、<code translate="no">$[...]</code> 述語が要素ごとに評価されるためです。</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Null許容のStructArrayフィールドがNullかどうかをテストする<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Null 許容の StructArray フィールドの値全体をテストするには、<code translate="no">IS NULL</code> または<code translate="no">IS NOT NULL</code> を使用します。NULL は StructArray フィールド全体に適用されるため、これらの述語はフィールド名のみを受け付け、サブフィールドのパスは受け付けません。</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>適用条件については、<a href="/docs/ja/structarray-limits.md#Nullable-and-dynamic-schema-limits">「Null可能および動的スキーマの制限</a>」を参照してください。エンティティ A とエンティティ B は、どちらも NULL ではない StructArray 値を持っています。</p>
<h2 id="Supported-predicates" class="common-anchor-header">サポートされている述語<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p><code translate="no">$[...]</code> 構文は、現在のStruct要素のスカラー値を表します。述語のサポートは、スカラーサブフィールドの型によって異なります：</p>
<table>
<thead>
<tr><th>サブフィールドの型</th><th>要素レベルの述語のサポート</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td><code translate="no">$[has_code] == true</code> や<code translate="no">!($[has_code] == true)</code> などのスカラー述語。<code translate="no">$[has_code]</code> のような、ブール式のみの記述は避けてください。</td></tr>
<tr><td><code translate="no">INT8</code>、<code translate="no">INT16</code> 、<code translate="no">INT32</code> 、<code translate="no">INT64</code></td><td>比較演算子、連鎖範囲、<code translate="no">in</code> 、<code translate="no">not in</code> 、<code translate="no">+</code> 、<code translate="no">-</code> 、<code translate="no">*</code> 、<code translate="no">/</code> 、または<code translate="no">%</code> に比較演算子が続く算術式、および論理演算の組み合わせ。</td></tr>
<tr><td><code translate="no">FLOAT</code>,<code translate="no">DOUBLE</code></td><td>比較、連鎖範囲、<code translate="no">in</code> 、<code translate="no">not in</code> 、<code translate="no">+</code> 、<code translate="no">-</code> 、<code translate="no">*</code> 、または<code translate="no">/</code> を含む算術式に比較演算子が続くもの、および論理演算の組み合わせ。<code translate="no">%</code> 演算子は、浮動小数点サブフィールドではサポートされていません。</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Milvus 3.0.8 以降では、サブフィールドで<code translate="no">enable_analyzer</code> および<code translate="no">enable_match</code> が有効になっている場合、文字列比較、連鎖範囲、<code translate="no">in</code> 、<code translate="no">not in</code> 、<code translate="no">like</code> 、<code translate="no">=~</code> 、<code translate="no">!~</code> 、論理演算、およびテキスト一致関数（<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、<code translate="no">TEXT_MATCH_FUZZY</code> ）が利用可能です。</td></tr>
<tr><td>スカラー型「<code translate="no">ARRAY</code> 」サブフィールド（Milvus 3.0.6以降）</td><td><code translate="no">array_contains</code>、<code translate="no">array_contains_any</code> 、<code translate="no">array_contains_all</code> 、および<code translate="no">array_length</code> （<code translate="no">$[tags]</code> 上）、さらに<code translate="no">$[tags] is null</code> および<code translate="no">$[tags] is not null</code> 。比較演算子、<code translate="no">in</code> 、および<code translate="no">like</code> （<code translate="no">$[tags]</code> 上）は拒否されます。</td></tr>
<tr><td>要素がnull可能であるサブフィールド（Milvus 3.0.6以降）</td><td><code translate="no">$[subfield] is null</code> および<code translate="no">$[subfield] is not null</code> は、現在の Struct 要素の値が null であるかどうかを判定します。null 値を保持できないサブフィールドでは、<code translate="no">is null</code> は常に false となります。</td></tr>
<tr><td>ベクトルサブフィールド</td><td><code translate="no">$[...]</code> のスカラー述語の入力としてサポートされていません。ただし、Milvus 3.0.6以降の要素がNULL許容であるベクトルサブフィールドに対する<code translate="no">$[emb] is null</code> および<code translate="no">$[emb] is not null</code> は例外です。代わりに、EmbeddingList検索または要素レベルのベクトル検索を通じてベクトルサブフィールドを使用してください。</td></tr>
</tbody>
</table>
<p><code translate="no">&amp;&amp;</code> 、<code translate="no">||</code> 、<code translate="no">!</code> などの論理演算子は、述語式に適用されます。たとえば、<code translate="no">!$[has_code]</code> の代わりに<code translate="no">!($[has_code] == true)</code> と記述します。</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">要素レベルの述語におけるNull値<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus 3.0.6 以降、要素が NULL 許容であるサブフィールドは、Struct 要素内で NULL 値を保持できます。StructArray 述語において、NULL 値は三値論理に従います：</p>
<ul>
<li><p>Nullなサブフィールド値に対する比較（<code translate="no">in</code> ）、<code translate="no">like</code> 、または算術述語は、falseではなく「不明」となります。<code translate="no">&amp;&amp;</code> 、<code translate="no">\|\|</code> 、および<code translate="no">!</code> は「不明」な結果を伝播するため、<code translate="no">$[lang]</code> がNullの場合、<code translate="no">!($[lang] == &quot;en&quot;)</code> は依然として「不明」となります。</p></li>
<li><p><code translate="no">element_filter</code> 述語が真である Struct 要素のみを保持します。未知の要素は一致しません。</p></li>
<li><p><code translate="no">MATCH_*</code> 未知の要素を「ミス」としてカウントします。<code translate="no">MATCH_ALL</code> は、いずれかの要素が未知の場合にfalseとなりますが、空のStructArrayは依然として<code translate="no">MATCH_ALL</code> を満たします。</p></li>
<li><p><code translate="no">$[subfield] is null</code> および<code translate="no">$[subfield] is not null</code> は常に真または偽となります。これらは現在の要素の有効性を読み取るため、<code translate="no">$[lang] is null</code> は<code translate="no">lang</code> の値が null である要素と厳密に一致します。</p></li>
<li><p>配列のサブフィールドにおいて、`<code translate="no">array_contains*</code> ` および `<code translate="no">$[tags]</code> ` は内部の null 値をスキップし、内部の null 配列には決して一致しません。一方、`<code translate="no">array_length($[tags])</code> ` は内部の null 値をカウントし、`<code translate="no">$[tags] is null</code> ` は内部の null 配列の場合にのみ真となります。</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>行レベルの位置指定パスも同様のルールに従います。<code translate="no">chunks[0][lang] == &quot;en&quot;</code> は、最初の要素の<code translate="no">lang</code> 値がnullの場合、その位置に要素が存在しない場合、またはStructArrayフィールドがnullの場合、結果が不明となるため、エンティティは一致しません。</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">StructArray要素にベクトルが欠落しているエンティティを検索する<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>各製品が、<code translate="no">chunks</code> という名前のStructArrayフィールドに説明の断片を格納していると仮定します。各チャンクには<code translate="no">embedding</code> という名前のベクトルサブフィールドがあり、ベクトルが存在しない場合はNULLを許可します。製品Aには2つのチャンクがあり、そのうち1つにはベクトルがありません。製品Bの2つのチャンクの両方ともベクトルを持っています。</p>
<p>スキーマの設定については、「<a href="/docs/ja/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">Struct要素でのNULL値の許可</a>」を参照してください。</p>
<p>少なくとも1つのチャンクでベクトルが欠落している製品を検索するには、このフィルターを<code translate="no">query()</code> に渡します。</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> は、現在のチャンク内のベクトルを指します。<code translate="no">MATCH_ANY</code> は、チャンクのうち少なくとも1つでベクトルがNULLである製品を選択します。このクエリは製品Aを返します。</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">VARCHAR サブフィールドでのテキスト一致<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>Milvus v3.0.8 以降では、<code translate="no">enable_analyzer=True</code> および<code translate="no">enable_match=True</code> の両方が設定されたスカラー<code translate="no">VARCHAR</code> サブフィールドは、<code translate="no">element_filter</code> 内の<code translate="no">TEXT_MATCH</code> 、<code translate="no">PHRASE_MATCH</code> 、および<code translate="no">TEXT_MATCH_FUZZY</code> 、ならびに 5 つの<code translate="no">MATCH_*</code> 量指定子（<code translate="no">MATCH_ANY</code> 、<code translate="no">MATCH_ALL</code> 、<code translate="no">MATCH_LEAST</code> 、<code translate="no">MATCH_MOST</code> 、および<code translate="no">MATCH_EXACT</code> ）をサポートしています。</p>
<p>これらの関数は、トップレベルの<code translate="no">VARCHAR</code> フィールドと同様に、<code translate="no">minimum_should_match</code> 、phrase<code translate="no">slop</code> 、<code translate="no">max_edit_distance</code> （これらはすべて整数でなければならない）といったアナライザーの設定やパラメータを受け付けます。</p>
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
<p>以下の動作と制約に注意してください：</p>
<ul>
<li><p><strong>同一要素の条件</strong>：<code translate="no">element_filter</code> または<code translate="no">MATCH_*</code> 述語が、<code translate="no">&amp;&amp;</code> とともに複数のサブフィールド条件を組み合わせる場合、すべての条件は同一の Struct 要素によって満たされる必要があります。<code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> は、あるレビュー要素の<code translate="no">lang</code> が<code translate="no">&quot;en&quot;</code> に設定されており、かつその<code translate="no">body</code> に正確に<code translate="no">&quot;new york&quot;</code> というフレーズが含まれている場合にのみ、エンティティを選択します。本文が異なる英語のレビューや、本文にそのフレーズが含まれる別のレビューは、このフィルターに一致しません。</p></li>
<li><p><strong>要素ごとのインデックス付けとフレーズの分離</strong>：各Struct要素は、要素オフセット順に独自のドキュメントとしてインデックス付けされます。フレーズの位置は個々の要素内で分離されるため、いかなるslop値においても、1つのフレーズが2つの別々の要素にまたがって一致することはありません。例えば、2つの別々の要素に格納されたレビュー本文「<code translate="no">&quot;new&quot;</code> 」と「<code translate="no">&quot;york&quot;</code> 」は、決して「<code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code> 」を満たしません。</p></li>
<li><p><strong>Nullおよび空配列のセマンティクス</strong>：Nullのサブフィールド値は、その要素の位置と有効性を保持し、上記の要素レベルのNullルールに従います。つまり、述語は不明となり、囲む量指定子は当該要素を「不一致」としてカウントします（「<a href="#Null-values-in-element-level-predicates--Milvus-306">要素レベルの述語におけるNull値</a>」を参照）。 空の StructArray は要素を 0 個提供し、<code translate="no">MATCH_ANY</code> は<code translate="no">false</code> を返す一方、<code translate="no">MATCH_ALL</code> はそれに対して<code translate="no">true</code> を返します。</p></li>
<li><p><strong>追加されたサブフィールド</strong>：テキスト一致は、アナライザフラグが設定された既存のコレクションに追加されたスカラーの<code translate="no">VARCHAR</code> サブフィールドに対しても機能します。サブフィールドより前に存在していたStruct要素はnull値として扱われ、テキスト述語とは決して一致しません。</p></li>
<li><p><strong>アナライザー</strong>：<code translate="no">analyzer_params</code> を使用して単一のアナライザーを設定します。<code translate="no">multi_analyzer_params</code> は、StructArrayの<code translate="no">VARCHAR</code> サブフィールドではサポートされておらず、テキストのハイライト表示（<code translate="no">LexicalHighlighter</code> ）も同様にサポートされていません。</p></li>
<li><p><strong>スコープ</strong>：テキスト一致関数は、<code translate="no">element_filter</code> または<code translate="no">MATCH_*</code> 内の StructArray のスカラー<code translate="no">VARCHAR</code> サブフィールドでのみサポートされています。トップレベルの<code translate="no">Array&lt;VARCHAR&gt;</code> フィールド、ネストされた配列サブフィールド、または<code translate="no">element_filter</code> /<code translate="no">MATCH_*</code> の外側にある<code translate="no">$[subfield]</code> 式ではサポートされていません。</p></li>
<li><p><strong>レガシーコレクション</strong>：StructArrayのテキスト一致機能がサポートされる前のMilvusバージョンで作成され、<code translate="no">enable_analyzer</code> または<code translate="no">enable_match</code> が格納されていた<code translate="no">VARCHAR</code> サブフィールドは、アップグレード後も非アクティブのままとなります。</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">サポートされていない述語<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>要素レベルの<code translate="no">$[...]</code> 述語では、以下はサポートされていません：</p>
<ul>
<li><p>JSONパス構文、JSONパスに対する<code translate="no">exists</code> 、および<code translate="no">json_contains</code> 、<code translate="no">json_contains_all</code> 、<code translate="no">json_contains_any</code> などのJSON関数。</p></li>
<li><p>スカラーサブフィールドの<code translate="no">$[subfield]</code> に対して、<code translate="no">array_contains</code> 、<code translate="no">array_contains_all</code> 、<code translate="no">array_contains_any</code> 、<code translate="no">array_length</code> などの配列コンテナ関数を使用することはできません。代わりに、行レベル述語内で<code translate="no">chunks[section]</code> のようなサブフィールドパスに対してこれらの関数を使用してください。Milvus 3.0.6以降では、スカラー<code translate="no">ARRAY</code> サブフィールドの<code translate="no">$[tags]</code> に対してこれらの関数がサポートされています。</p></li>
<li><p><code translate="no">$[subfield] is null</code> Milvus 3.0.6 以前では、<code translate="no">$[subfield] is not null</code> を使用してください。</p></li>
</ul>
<ul>
<li><p>配列サブフィールドへの添え字（例：<code translate="no">$[tags][0]</code> ）や、<code translate="no">$[tags]</code> での<code translate="no">like</code> など。</p></li>
<li><p>ジオメトリ/GIS 関数。</p></li>
<li><p>timestamptz 式。</p></li>
<li><p><code translate="no">random_sample(...)</code>。</p></li>
<li><p>フィールドレベルのベクトル述語。</p></li>
<li><p>特定の関数のシグネチャおよび実行パスが StructArray 要素レベルの述語を明示的にサポートしていない限り、汎用フィルタ関数の呼び出し。</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">構文規則<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>以下の構文規則に従ってください：</p>
<ul>
<li><p><code translate="no">MATCH_*</code> 演算子の名前は大文字小文字を区別しません。</p></li>
<li><p><code translate="no">$[subfield]</code> は、<code translate="no">element_filter</code> または<code translate="no">MATCH_*</code> 述語内でのみ使用してください。たとえば、<code translate="no">array_length($[section])</code> は拒否されます。</p></li>
<li><p><code translate="no">$[subfield]</code> をJSONパス、配列コンテナ、またはベクトルフィールドの参照として使用しないでください。</p></li>
<li><p><code translate="no">element_filter</code> や<code translate="no">MATCH_*</code> を、別の StructArray 演算子の内部にネストしないでください。</p></li>
<li><p><code translate="no">MATCH_LEAST</code> 、<code translate="no">MATCH_MOST</code> 、および<code translate="no">MATCH_EXACT</code> には、名前付き<code translate="no">threshold=N</code> を使用してください。</p></li>
<li><p>位置指定パスでは、サブフィールド名の前に要素の位置を記述してください。つまり、`<code translate="no">chunks[0][section]</code>` と記述し、`<code translate="no">chunks[section][0]</code>` とは記述しないでください。</p></li>
</ul>
<ul>
<li><code translate="no">IS NULL</code> および<code translate="no">IS NOT NULL</code> は、<code translate="no">chunks is null</code> のような StructArray フィールド全体に対してのみ使用してください。また、Milvus 3.0.6 以降では、<code translate="no">element_filter</code> または<code translate="no">MATCH_*</code> 内の<code translate="no">$[subfield]</code> に対しても使用できます。<code translate="no">chunks[section]</code> のようなサブフィールドパスでは使用しないでください。</li>
</ul>
<ul>
<li><p>配列のサブフィールドに対して添字指定を行わないでください。<code translate="no">$[tags][0]</code> および<code translate="no">chunks[0][tags][0]</code> はサポートされていません。</p></li>
<li><p><code translate="no">MATCH_ANY</code> 空の StructArray に対してこれを行うと、<code translate="no">false</code> が返されます。</p></li>
<li><p><code translate="no">MATCH_ALL</code> 空の StructArray に対して呼び出すと、<code translate="no">true</code> が返されます。</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">関連項目<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>関連するガイダンスについては、以下を参照してください：</p>
<ul>
<li><p><a href="/docs/ja/filtered-search-with-structarray.md">StructArray を使用したフィルタ検索</a></p></li>
<li><p><a href="/docs/ja/basic-vector-search-with-structarray.md">StructArray を使用した基本的なベクトル検索</a></p></li>
<li><p><a href="/docs/ja/index-structarray-fields.md">StructArrayフィールドのインデックス</a></p></li>
<li><p><a href="/docs/ja/structarray-limits.md">StructArrayの制限事項</a></p></li>
</ul>
