---
id: struct-array-operators.md
title: Operadores StructArray
summary: >-
  Os operadores StructArray filtram entidades através da avaliação de predicados
  em subcampos escalares dentro de um campo StructArray. Utilize esta página
  como referência de sintaxe para o `element_filter`, a família de operadores
  `MATCH_*` e os predicados ao nível da linha em percursos StructArray.
---
<h1 id="StructArray-Operators" class="common-anchor-header">Operadores StructArray<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Os operadores StructArray filtram entidades através da avaliação de predicados em subcampos escalares dentro de um campo StructArray. Utilize esta página como referência de sintaxe para o operador « <code translate="no">element_filter</code> », a família de operadores « <code translate="no">MATCH_*</code> » e os predicados ao nível da linha em percursos StructArray.</p>
<p>A filtragem StructArray tem duas famílias de operadores e um conjunto de predicados de caminho ao nível da linha:</p>
<table>
<thead>
<tr><th>Formulário de filtragem</th><th>Objetivo principal</th><th>Comportamento do resultado</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>Corresponde a elementos Struct que satisfazem um predicado escalar.</td><td>Na pesquisa ao nível do elemento, os resultados correspondentes podem incluir deslocamentos de elementos. Numa consulta ao nível da linha ou numa pesquisa filtrada, a forma do resultado depende da API e dos campos de saída.</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>Selecionar entidades com base no número de elementos da estrutura que satisfazem um predicado escalar.</td><td>Filtragem ao nível da linha. Estes operadores não devolvem, por si só, deslocamentos de elementos.</td></tr>
<tr><td>Predicados de caminho ao nível da linha</td><td>Testar a posição de um elemento, contar elementos da Struct ou testar valores de subcampos em vários elementos sem um predicado « <code translate="no">$[...]</code> ».</td><td>Filtragem ao nível da linha. Estes predicados não devolvem deslocamentos de elementos.</td></tr>
</tbody>
</table>
<p>Utilize subcampos escalares e subcampos de matriz no Milvus 3.0.6 e versões posteriores, nos operadores StructArray. Os subcampos vetoriais são utilizados por percursos de pesquisa vetoriais e não constituem entradas de predicados escalares.</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">Quando utilizar cada operador<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>Escolha um operador de acordo com o seu objetivo de filtragem:</p>
<table>
<thead>
<tr><th>Objetivo</th><th>Utilização</th></tr>
</thead>
<tbody>
<tr><td>Restringir a pesquisa vetorial ao nível do elemento aos elementos que correspondam a condições escalares.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Corresponder a várias condições escalares dentro do mesmo elemento Struct.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Devolver apenas entidades em que pelo menos um elemento Struct satisfaça um predicado.</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>Devolver apenas as entidades em que todos os elementos Struct satisfaçam um predicado.</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>Retornar apenas entidades em que, no mínimo, no máximo ou exatamente <code translate="no">N</code> elementos Struct satisfaçam um predicado.</td><td><code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> ou <code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>Verificar o elemento Struct numa posição específica, como o primeiro bloco.</td><td>Um caminho posicional, como <code translate="no">chunks[0][section]</code></td></tr>
<tr><td>Filtrar pelo número de elementos Struct numa entidade.</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>Verifique se algum elemento da estrutura contém um valor de subcampo, sem combinar condições no mesmo elemento.</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_contains_all</code> num caminho de subcampo, como <code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">Dados de exemplo<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Os exemplos parciais de entidades a seguir mostram apenas os campos « <code translate="no">chunks</code> » da <strong>Entidade A</strong> e <strong>da Entidade B</strong>. Não se trata de cargas úteis de inserção completas.</p>
<p><strong>Entidade A</strong>:</p>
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
<p><strong>Entidade B</strong>:</p>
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
<h2 id="Element-Filter" class="common-anchor-header">Filtro de elementos<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>Utilize « <code translate="no">element_filter(structArrayField, predicate)</code> » para corresponder elementos «Struct» num campo «StructArray».</p>
<p>Dentro do predicado, utilize « <code translate="no">$[subfield]</code> » para se referir a um subcampo escalar do elemento «Struct» atual.</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Tanto a Entidade A como a Entidade B correspondem: todos os sete elementos apresentados têm « <code translate="no">section</code> » definido como « <code translate="no">&quot;index&quot;</code> ».</p>
<p>Quando são utilizadas várias condições no interior do predicado, todas as referências a « <code translate="no">$[subfield]</code> » aplicam-se ao mesmo elemento Struct:</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>Apenas a Entidade B corresponde: os seus três elementos satisfazem ambas as condições.</p>
<p>Ao combinar um predicado ao nível da entidade com ` <code translate="no">element_filter</code>`, coloque ` <code translate="no">element_filter</code> ` no final da expressão:</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>O exemplo « <code translate="no">category</code> » ilustra a ordem das expressões independentemente dos dados de exemplo, que não definem « <code translate="no">category</code> ».</p>
<p><code translate="no">element_filter</code> pode aparecer apenas uma vez numa expressão de filtro. Não aninhe <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code> dentro de outro <code translate="no">element_filter</code>.</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">Operadores da família Match<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Utilize os operadores « <code translate="no">MATCH_*</code> » quando uma entidade deva ser selecionada com base no número de elementos «Struct» que satisfazem um predicado. Os operadores têm os seguintes significados:</p>
<table>
<thead>
<tr><th>Operador</th><th>Significado</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>Pelo menos um elemento Struct satisfaz o predicado.</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>Todos os elementos Struct satisfazem o predicado.</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>Pelo menos <code translate="no">N</code> elementos Struct satisfazem o predicado.</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>No máximo, <code translate="no">N</code> elementos da estrutura satisfazem o predicado.</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td>Exatamente <code translate="no">N</code> elementos da Struct satisfazem o predicado.</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> e « <code translate="no">element_filter</code> » podem ambos expressar que pelo menos um elemento Struct satisfaz um predicado. Utilize « <code translate="no">MATCH_ANY</code> » quando apenas necessitar de filtragem ao nível da linha. Utilize « <code translate="no">element_filter</code> » quando necessitar de restrições ao nível do elemento, tais como filtrar quais os elementos Struct que participam na pesquisa vetorial ao nível do elemento.</p>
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
    </button></h3><p><code translate="no">MATCH_ANY</code> resulta em « <code translate="no">true</code> » se pelo menos um elemento no StructArray satisfizer o predicado.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Tanto a Entidade A como a Entidade B correspondem, porque cada uma tem pelo menos um elemento com <code translate="no">section</code> definido como <code translate="no">&quot;index&quot;</code>.</p>
<p>Para um StructArray vazio, <code translate="no">MATCH_ANY</code> devolve <code translate="no">false</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_ALL</code> resulta em « <code translate="no">true</code> » se todos os elementos do StructArray satisfizerem o predicado.</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>Tanto a Entidade A como a Entidade B correspondem, porque todos os elementos apresentados têm <code translate="no">has_code</code> definido como <code translate="no">true</code>.</p>
<p>Para um StructArray vazio, <code translate="no">MATCH_ALL</code> devolve <code translate="no">true</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> resulta em « <code translate="no">true</code> » se o número de elementos que satisfazem o predicado for maior ou igual a « <code translate="no">threshold</code> ».</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>Apenas a Entidade B corresponde: a Entidade A tem zero elementos que satisfazem o predicado e a Entidade B tem três.</p>
<p>Para <code translate="no">MATCH_LEAST</code>, <code translate="no">threshold</code> deve ser um número inteiro positivo.</p>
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
    </button></h3><p><code translate="no">MATCH_MOST</code> resulta em <code translate="no">true</code> se o número de elementos que satisfazem o predicado for menor ou igual a <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Nenhuma das entidades corresponde: a Entidade A tem quatro elementos que satisfazem o predicado e a Entidade B tem três.</p>
<p>Para <code translate="no">MATCH_MOST</code>, <code translate="no">threshold</code> pode ser zero ou um número inteiro positivo.</p>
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> resulta em <code translate="no">true</code> se o número de elementos que satisfazem o predicado for exatamente igual a <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Nenhuma das entidades corresponde, porque nenhuma tem um elemento com <code translate="no">section</code> definido como <code translate="no">&quot;filter&quot;</code>.</p>
<p>Para ` <code translate="no">MATCH_EXACT</code>`, ` <code translate="no">threshold</code> ` pode ser zero ou um número inteiro positivo.</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">Predicados ao nível da linha em percursos StructArray<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>Para além de « <code translate="no">element_filter</code> » e « <code translate="no">MATCH_*</code> », uma expressão de filtro normal pode referenciar diretamente um campo do StructArray ou um dos seus subcampos escalares. Estes predicados são avaliados ao nível da entidade e não devolvem deslocamentos de elementos.</p>
<h3 id="Subfield-access" class="common-anchor-header">Acesso a subcampos<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">Aceder a um elemento Struct por posição</h4><p>Utilize <code translate="no">structArrayField[index][subfield]</code> para referenciar um subcampo escalar do elemento Struct numa posição com início em zero. Escreva primeiro a posição e, em seguida, o nome do subcampo. O caminho invertido <code translate="no">chunks[quality_score][0] &gt; 0.8</code> não é válido.</p>
<p>Por exemplo, teste a pontuação de qualidade do primeiro elemento:</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>Apenas a Entidade B corresponde a esta expressão.</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>Para a Entidade A e a Entidade B, o predicado da primeira secção corresponde a ambas as entidades, o segundo predicado de pontuação corresponde apenas à Entidade B e o intervalo de pontuação estrito não corresponde a nenhuma delas. O predicado « <code translate="no">page</code> » é um exemplo genérico; os dados de exemplo não definem « <code translate="no">page</code> ».</p>
<p>Os caminhos posicionais suportam comparação, « <code translate="no">in</code> », « <code translate="no">not in</code> » e predicados de intervalo encadeados em subcampos escalares. Uma entidade não corresponde quando o seu campo «StructArray» não tem nenhum elemento nessa posição.</p>
<h3 id="ARRAY-operators" class="common-anchor-header">Operadores ARRAY<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">Aceder a subcampos de matriz por posição<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>A partir do Milvus 3.0.6, um caminho posicional também pode referenciar um subcampo escalar <code translate="no">ARRAY</code>. <code translate="no">chunks[0][tags]</code> é a matriz interna do primeiro elemento Struct. Suporta <code translate="no">==</code> e <code translate="no">!=</code> com um literal de matriz, <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> e <code translate="no">array_length</code>. Os operadores de comparação, <code translate="no">in</code>, <code translate="no">like</code> e os operadores aritméticos sobre o mesmo são rejeitados.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>, <code translate="no">==</code> e <code translate="no">!=</code> no caminho completo do subcampo da matriz, como <code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code>, são rejeitados porque esse caminho contém uma matriz interna por elemento da Struct. Utilize <code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code> em vez disso.</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Contar elementos da Struct</h4><p>Utilize <code translate="no">array_length(structArrayField)</code> para filtrar pelo número de elementos Struct numa entidade. <code translate="no">array_length</code> num caminho de subcampo, como <code translate="no">array_length(chunks[section])</code>, devolve a mesma contagem, porque cada subcampo contém um valor por elemento Struct.</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>Os predicados de contagem do campo pai correspondem a ambas as entidades para <code translate="no">&gt;= 3</code> e a nenhuma para <code translate="no">== 1</code>. Também é possível contar valores num caminho de subcampo:</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>Apenas a Entidade B corresponde, porque o seu subcampo « <code translate="no">quality_score</code> » tem três valores.</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">Testar valores de subcampos em vários elementos</h4><p>Por exemplo, verifique se alguma pontuação de qualidade é igual a « <code translate="no">0.74</code> »:</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>Apenas a Entidade A corresponde.</p>
<p>Utilize <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_contains_all</code> num caminho de subcampo escalar para testar os valores desse subcampo em todos os elementos Struct da entidade. Cada caminho de subcampo é avaliado individualmente, pelo que as condições em diferentes subcampos podem ser satisfeitas por diferentes elementos Struct.</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>Nos dados de exemplo, as expressões <code translate="no">array_contains</code> e <code translate="no">array_contains_any</code> correspondem a ambas as entidades. A expressão <code translate="no">array_contains_all</code> não corresponde a nenhuma delas, porque nenhuma das entidades possui uma secção <code translate="no">&quot;search&quot;</code>. Estes exemplos não demonstram condições satisfeitas por elementos diferentes em subcampos diferentes.</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> seleciona as mesmas entidades que <code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code>. Utilize <code translate="no">MATCH_*</code> ou <code translate="no">element_filter</code> quando várias condições tiverem de ser satisfeitas para o mesmo elemento Struct, uma vez que os predicados <code translate="no">$[...]</code> são avaliados por elemento.</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Verificar se um campo StructArray nulo é nulo<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilize <code translate="no">IS NULL</code> ou <code translate="no">IS NOT NULL</code> num campo StructArray nulo para testar o valor total do campo. O valor NULL aplica-se a todo o campo StructArray, pelo que estes predicados aceitam apenas o nome do campo, e não um caminho de subcampo.</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>Para saber se são aplicáveis, consulte <a href="/docs/pt/structarray-limits.md#Nullable-and-dynamic-schema-limits">«Limites de esquemas nulos e dinâmicos</a>». A Entidade A e a Entidade B têm ambas valores StructArray não nulos.</p>
<h2 id="Supported-predicates" class="common-anchor-header">Predicados suportados<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>A sintaxe « <code translate="no">$[...]</code> » representa o valor escalar do elemento Struct atual. O suporte aos predicados depende do tipo do subcampo escalar:</p>
<table>
<thead>
<tr><th>Tipo de subcampo</th><th>Suporte a predicados ao nível do elemento</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>Predicados escalares, tais como <code translate="no">$[has_code] == true</code> ou <code translate="no">!($[has_code] == true)</code>. Evite expressões booleanas simples, tais como <code translate="no">$[has_code]</code>.</td></tr>
<tr><td><code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code></td><td>comparação, intervalo encadeado, <code translate="no">in</code>, <code translate="no">not in</code>, expressões aritméticas com <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, <code translate="no">/</code> ou <code translate="no">%</code> seguidas de comparação e combinações lógicas.</td></tr>
<tr><td><code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code></td><td>Comparação, intervalo encadeado, <code translate="no">in</code>, <code translate="no">not in</code>, expressões aritméticas com <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code> ou <code translate="no">/</code> seguidas de comparação e combinações lógicas. O operador <code translate="no">%</code> não é suportado para subcampos de ponto flutuante.</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Comparação de cadeias de caracteres, intervalos encadeados, <code translate="no">in</code>, <code translate="no">not in</code>, <code translate="no">like</code>, <code translate="no">=~</code>, <code translate="no">!~</code>, combinações lógicas e funções de correspondência de texto (<code translate="no">TEXT_MATCH</code>, <code translate="no">PHRASE_MATCH</code>, <code translate="no">TEXT_MATCH_FUZZY</code>) no Milvus 3.0.8 e versões posteriores, quando <code translate="no">enable_analyzer</code> e <code translate="no">enable_match</code> estiverem ativados no subcampo.</td></tr>
<tr><td>Subcampos escalares « <code translate="no">ARRAY</code> » (Milvus 3.0.6 e versões posteriores)</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> e <code translate="no">array_length</code> em <code translate="no">$[tags]</code>, além de <code translate="no">$[tags] is null</code> e <code translate="no">$[tags] is not null</code>. Os operadores de comparação, <code translate="no">in</code> e <code translate="no">like</code> em <code translate="no">$[tags]</code> são rejeitados.</td></tr>
<tr><td>Qualquer subcampo de elemento nulo (Milvus 3.0.6 e versões posteriores)</td><td><code translate="no">$[subfield] is null</code> e <code translate="no">$[subfield] is not null</code> verificam se o valor no elemento Struct atual é nulo. Num subcampo que não pode conter valores nulos, <code translate="no">is null</code> é sempre falso.</td></tr>
<tr><td>Subcampos vetoriais</td><td>Não são suportados como entradas de predicados escalares do tipo « <code translate="no">$[...]</code> », exceto « <code translate="no">$[emb] is null</code> » e « <code translate="no">$[emb] is not null</code> » num subcampo vetorial de elemento nulo no Milvus 3.0.6 e versões posteriores. Em vez disso, utilize subcampos vetoriais através da pesquisa «EmbeddingList» ou da pesquisa vetorial ao nível do elemento.</td></tr>
</tbody>
</table>
<p>Operadores lógicos como <code translate="no">&amp;&amp;</code>, <code translate="no">||</code> e <code translate="no">!</code> aplicam-se a expressões de predicado. Por exemplo, escreva <code translate="no">!($[has_code] == true)</code> em vez de <code translate="no">!$[has_code]</code>.</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">Valores nulos em predicados ao nível do elemento<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>A partir do Milvus 3.0.6, um subcampo de elemento nulo pode conter um valor nulo num elemento Struct. Os valores nulos seguem a lógica de três valores nos predicados StructArray:</p>
<ul>
<li><p>Uma comparação, <code translate="no">in</code>, <code translate="no">like</code> ou um predicado aritmético sobre um valor nulo de um subcampo é considerado «desconhecido» em vez de «falso». <code translate="no">&amp;&amp;</code>, <code translate="no">\|\|</code> e <code translate="no">!</code> propagam resultados desconhecidos, pelo que <code translate="no">!($[lang] == &quot;en&quot;)</code> continua a ser desconhecido quando <code translate="no">$[lang]</code> é nulo.</p></li>
<li><p><code translate="no">element_filter</code> mantém apenas os elementos Struct cujo predicado seja verdadeiro. Os elementos desconhecidos não são correspondidos.</p></li>
<li><p><code translate="no">MATCH_*</code> considera um elemento desconhecido como uma falha. <code translate="no">MATCH_ALL</code> é falso quando qualquer elemento é desconhecido, enquanto um StructArray vazio continua a satisfazer <code translate="no">MATCH_ALL</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> e <code translate="no">$[subfield] is not null</code> são sempre verdadeiros ou falsos. Verificam a validade do elemento atual, pelo que <code translate="no">$[lang] is null</code> corresponde exatamente aos elementos cujo valor <code translate="no">lang</code> é nulo.</p></li>
<li><p>Num subcampo de matriz, <code translate="no">array_contains*</code> em <code translate="no">$[tags]</code> ignora valores internos nulos e nunca corresponde a uma matriz interna nula, <code translate="no">array_length($[tags])</code> conta valores internos nulos e <code translate="no">$[tags] is null</code> é verdadeiro apenas para uma matriz interna nula.</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Os caminhos posicionais ao nível da linha seguem a mesma regra: <code translate="no">chunks[0][lang] == &quot;en&quot;</code> é desconhecido quando o valor <code translate="no">lang</code> do primeiro elemento é nulo, quando a entidade não tem nenhum elemento nessa posição ou quando o campo StructArray é nulo, pelo que a entidade não corresponde.</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">Encontrar entidades com vetores em falta nos elementos StructArray<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>Suponha que cada produto armazene partes da sua descrição num campo StructArray denominado <code translate="no">chunks</code>. Cada fragmento possui um subcampo de vetor denominado <code translate="no">embedding</code> que permite o valor NULL quando o respetivo vetor está em falta. O produto A tem dois fragmentos e um deles não possui o respetivo vetor. Ambos os fragmentos do produto B possuem vetores.</p>
<p>Para a configuração do esquema, consulte <a href="/docs/pt/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">Permitir valores nulos em elementos Struct</a>.</p>
<p>Para encontrar produtos com pelo menos um fragmento sem o respetivo vetor, passe este filtro para <code translate="no">query()</code>.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> refere-se ao vetor no bloco atual. <code translate="no">MATCH_ANY</code> seleciona um produto quando pelo menos um dos seus blocos tem um vetor NULL. A consulta devolve o produto A.</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">Correspondência de texto em subcampos VARCHAR<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>No Milvus v3.0.8 e versões posteriores, um subcampo escalar « <code translate="no">VARCHAR</code> » configurado com « <code translate="no">enable_analyzer=True</code> » e « <code translate="no">enable_match=True</code> » suporta « <code translate="no">TEXT_MATCH</code> », « <code translate="no">PHRASE_MATCH</code> » e « <code translate="no">TEXT_MATCH_FUZZY</code> » dentro de « <code translate="no">element_filter</code> » e todos os cinco quantificadores « <code translate="no">MATCH_*</code> » («<code translate="no">MATCH_ANY</code> », « <code translate="no">MATCH_ALL</code> », « <code translate="no">MATCH_LEAST</code> », « <code translate="no">MATCH_MOST</code> » e « <code translate="no">MATCH_EXACT</code> »).</p>
<p>Estas funções aceitam a mesma configuração e os mesmos parâmetros do analisador — tais como « <code translate="no">minimum_should_match</code> », «phrase <code translate="no">slop</code> » e « <code translate="no">max_edit_distance</code> », todos os quais devem ser números inteiros — que os campos de nível superior « <code translate="no">VARCHAR</code> »:</p>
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
<p>Tenha em conta os seguintes comportamentos e restrições:</p>
<ul>
<li><p><strong>Condições no mesmo elemento</strong>: Quando um predicado « <code translate="no">element_filter</code> » ou « <code translate="no">MATCH_*</code> » combina várias condições de subcampos com « <code translate="no">&amp;&amp;</code> », todas as condições têm de ser satisfeitas pelo mesmo elemento «Struct». « <code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> » seleciona uma entidade apenas quando um elemento de crítica tem « <code translate="no">lang</code> » definido como « <code translate="no">&quot;en&quot;</code> » e o seu « <code translate="no">body</code> » contém a frase exata « <code translate="no">&quot;new york&quot;</code> ». Uma crítica em inglês com um corpo diferente, juntamente com uma crítica separada cujo corpo contenha a frase, não corresponde ao filtro.</p></li>
<li><p><strong>Indexação por elemento e isolamento de frases</strong>: Cada elemento Struct é indexado como o seu próprio documento, por ordem de deslocamento do elemento. As posições das frases são isoladas dentro de elementos individuais, pelo que uma frase não pode corresponder em dois elementos separados, independentemente do valor de tolerância. Por exemplo, os corpos das avaliações <code translate="no">&quot;new&quot;</code> e <code translate="no">&quot;york&quot;</code>, armazenados em dois elementos separados, nunca satisfazem <code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code>.</p></li>
<li><p><strong>Semântica de valores nulos e de matrizes vazias</strong>: Um valor nulo num subcampo mantém a sua posição e validade no elemento e segue as regras de valores nulos ao nível do elemento acima referidas: o predicado é desconhecido e o quantificador envolvente conta o elemento como uma ausência (ver <a href="#Null-values-in-element-level-predicates--Milvus-306">Valores nulos em predicados ao nível do elemento</a>). Um StructArray vazio contribui com zero elementos, e <code translate="no">MATCH_ANY</code> devolve <code translate="no">false</code>, enquanto <code translate="no">MATCH_ALL</code> devolve <code translate="no">true</code> quando aplicado a ele.</p></li>
<li><p><strong>Subcampos adicionados</strong>: A correspondência de texto também funciona num subcampo escalar « <code translate="no">VARCHAR</code> » adicionado a uma coleção existente com os sinalizadores do analisador definidos. Os elementos «Struct» anteriores ao subcampo são interpretados como valores nulos e nunca correspondem a um predicado de texto.</p></li>
<li><p><strong>Analisadores</strong>: Configure um único analisador com <code translate="no">analyzer_params</code>. A função « <code translate="no">multi_analyzer_params</code> » não é suportada em subcampos <code translate="no">VARCHAR</code> de StructArray, e o realce de texto (<code translate="no">LexicalHighlighter</code>) também não é suportado nesses subcampos.</p></li>
<li><p><strong>Âmbito</strong>: As funções de correspondência de texto só são suportadas em subcampos escalares <code translate="no">VARCHAR</code> de um StructArray dentro de <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code>. Não são suportadas em campos de nível superior <code translate="no">Array&lt;VARCHAR&gt;</code>, subcampos de matrizes aninhadas ou expressões <code translate="no">$[subfield]</code> fora de <code translate="no">element_filter</code> / <code translate="no">MATCH_*</code>.</p></li>
<li><p><strong>Coleções antigas</strong>: os subcampos « <code translate="no">VARCHAR</code> » criados em versões do Milvus anteriores ao suporte à correspondência de texto «StructArray» que tinham « <code translate="no">enable_analyzer</code> » ou « <code translate="no">enable_match</code> » armazenados permanecem inativos após a atualização.</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">Predicados não suportados<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Os predicados « <code translate="no">$[...]</code> » ao nível do elemento não suportam:</p>
<ul>
<li><p>sintaxe de caminho JSON, <code translate="no">exists</code> em caminhos JSON, nem funções JSON como <code translate="no">json_contains</code>, <code translate="no">json_contains_all</code> ou <code translate="no">json_contains_any</code>.</p></li>
<li><p>Funções de contentores de matrizes, tais como <code translate="no">array_contains</code>, <code translate="no">array_contains_all</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_length</code> em <code translate="no">$[subfield]</code> de um subcampo escalar. Em vez disso, utilize estas funções num caminho de subcampo, como <code translate="no">chunks[section]</code>, num predicado ao nível da linha. A partir do Milvus 3.0.6, estas funções são suportadas em <code translate="no">$[tags]</code> para subcampos escalares <code translate="no">ARRAY</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> ou <code translate="no">$[subfield] is not null</code> antes do Milvus 3.0.6.</p></li>
</ul>
<ul>
<li><p>Um índice num subcampo de matriz, como <code translate="no">$[tags][0]</code> e <code translate="no">like</code> em <code translate="no">$[tags]</code>.</p></li>
<li><p>Funções de geometria/SIG.</p></li>
<li><p>Expressões timestamptz.</p></li>
<li><p><code translate="no">random_sample(...)</code>.</p></li>
<li><p>Predicados vetoriais ao nível do campo.</p></li>
<li><p>Chamadas a funções de filtro genéricas, a menos que a assinatura específica da função e o caminho de execução suportem explicitamente predicados ao nível dos elementos de StructArray.</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">Regras de sintaxe<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>Siga estas regras de sintaxe:</p>
<ul>
<li><p><code translate="no">MATCH_*</code> os nomes dos operadores não distinguem maiúsculas de minúsculas.</p></li>
<li><p>Utilize « <code translate="no">$[subfield]</code> » apenas dentro de predicados « <code translate="no">element_filter</code> » ou « <code translate="no">MATCH_*</code> ». Por exemplo, « <code translate="no">array_length($[section])</code> » é rejeitado.</p></li>
<li><p>Não utilize « <code translate="no">$[subfield]</code> » como caminho JSON, contentor de matriz ou referência a um campo vetorial.</p></li>
<li><p>Não aninhe <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code> dentro de outro operador StructArray.</p></li>
<li><p>Utilize <code translate="no">threshold=N</code> com nome para <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> e <code translate="no">MATCH_EXACT</code>.</p></li>
<li><p>Em percursos posicionais, escreva a posição do elemento antes do nome do subcampo: <code translate="no">chunks[0][section]</code>, e não <code translate="no">chunks[section][0]</code>.</p></li>
</ul>
<ul>
<li>Utilize <code translate="no">IS NULL</code> e <code translate="no">IS NOT NULL</code> apenas no campo StructArray completo, como <code translate="no">chunks is null</code>, ou, a partir do Milvus 3.0.6, em <code translate="no">$[subfield]</code> dentro de <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code>. Não os utilize num caminho de subcampo, como <code translate="no">chunks[section]</code>.</li>
</ul>
<ul>
<li><p>Não utilize índices num subcampo de uma matriz. <code translate="no">$[tags][0]</code> e <code translate="no">chunks[0][tags][0]</code> não são suportados.</p></li>
<li><p><code translate="no">MATCH_ANY</code> num StructArray vazio devolve <code translate="no">false</code>.</p></li>
<li><p><code translate="no">MATCH_ALL</code> num StructArray vazio devolve <code translate="no">true</code>.</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">Ver também<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>Para orientações relacionadas, consulte:</p>
<ul>
<li><p><a href="/docs/pt/filtered-search-with-structarray.md">Pesquisa filtrada com StructArray</a></p></li>
<li><p><a href="/docs/pt/basic-vector-search-with-structarray.md">Pesquisa vetorial básica com StructArray</a></p></li>
<li><p><a href="/docs/pt/index-structarray-fields.md">Indexar campos do StructArray</a></p></li>
<li><p><a href="/docs/pt/structarray-limits.md">Limites do StructArray</a></p></li>
</ul>
