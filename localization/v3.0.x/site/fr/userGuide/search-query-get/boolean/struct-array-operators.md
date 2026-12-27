---
id: struct-array-operators.md
title: Opérateurs StructArray
summary: >-
  Les opérateurs StructArray filtrent les entités en évaluant des prédicats sur
  des sous-champs scalaires à l'intérieur d'un champ StructArray. Utilisez cette
  page comme référence syntaxique pour l'opérateur `element_filter`, la famille
  d'opérateurs `MATCH_*` et les prédicats au niveau des lignes sur les chemins
  StructArray.
---
<h1 id="StructArray-Operators" class="common-anchor-header">Opérateurs StructArray<button data-href="#StructArray-Operators" class="anchor-icon" translate="no">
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
    </button></h1><p>Les opérateurs StructArray filtrent les entités en évaluant des prédicats sur des sous-champs scalaires à l'intérieur d'un champ StructArray. Utilisez cette page comme référence syntaxique pour l'<code translate="no">element_filter</code>, la famille d'opérateurs « <code translate="no">MATCH_*</code> » et les prédicats au niveau des lignes sur les chemins StructArray.</p>
<p>Le filtrage StructArray comprend deux familles d’opérateurs et un ensemble de prédicats de chemin au niveau des lignes :</p>
<table>
<thead>
<tr><th>Formulaire de filtrage</th><th>Objectif principal</th><th>Comportement du résultat</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">element_filter</code></td><td>Correspondance Éléments Struct qui satisfont un prédicat scalaire.</td><td>Dans une recherche au niveau des éléments, les résultats correspondants peuvent inclure des décalages d’éléments. Dans une requête au niveau des lignes ou une recherche filtrée, la forme du résultat dépend de l’API et des champs de sortie.</td></tr>
<tr><td><code translate="no">MATCH_*</code></td><td>Sélectionnez les entités en fonction du nombre d’éléments de structure satisfaisant un prédicat scalaire.</td><td>Filtrage au niveau des lignes. Ces opérateurs ne renvoient pas d'offset d'élément en eux-mêmes.</td></tr>
<tr><td>Prédicats de chemin au niveau des lignes</td><td>Vérifier la position d’un élément, compter les éléments Struct ou vérifier les valeurs des sous-champs sur l’ensemble des éléments sans prédicat de type « <code translate="no">$[...]</code> ».</td><td>Filtrage au niveau des lignes. Ces prédicats ne renvoient pas d’offset d’élément.</td></tr>
</tbody>
</table>
<p>Utilisez des sous-champs scalaires et, à partir de Milvus 3.0.6, des sous-champs de type tableau dans les opérateurs StructArray. Les sous-champs vectoriels sont utilisés par les chemins de recherche vectoriels et ne constituent pas des entrées de prédicats scalaires.</p>
<h2 id="When-to-use-which-operator" class="common-anchor-header">Quand utiliser quel opérateur<button data-href="#When-to-use-which-operator" class="anchor-icon" translate="no">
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
    </button></h2><p>Choisissez un opérateur en fonction de votre objectif de filtrage :</p>
<table>
<thead>
<tr><th>Objectif</th><th>Utilisation</th></tr>
</thead>
<tbody>
<tr><td>Limiter la recherche vectorielle au niveau des éléments à ceux qui répondent à des conditions scalaires.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Faire correspondre plusieurs conditions scalaires au sein d’un même élément Struct.</td><td><code translate="no">element_filter</code></td></tr>
<tr><td>Ne renvoyer que les entités pour lesquelles au moins un élément Struct satisfait un prédicat.</td><td><code translate="no">MATCH_ANY</code></td></tr>
<tr><td>Ne renvoyer que les entités dont tous les éléments Struct satisfont un prédicat.</td><td><code translate="no">MATCH_ALL</code></td></tr>
<tr><td>Ne renvoyer que les entités pour lesquelles au moins, au plus ou exactement <code translate="no">N</code> éléments Struct satisfont à un prédicat.</td><td><code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> ou <code translate="no">MATCH_EXACT</code></td></tr>
<tr><td>Vérifier l’élément Struct à une position spécifique, telle que le premier bloc.</td><td>Un chemin de position tel que <code translate="no">chunks[0][section]</code></td></tr>
<tr><td>Filtrer en fonction du nombre d’éléments Struct dans une entité.</td><td><code translate="no">array_length(chunks)</code></td></tr>
<tr><td>Vérifier si un élément de structure contient une valeur de sous-champ, sans combiner de conditions sur le même élément.</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_contains_all</code> sur un chemin de sous-champ tel que <code translate="no">chunks[section]</code></td></tr>
</tbody>
</table>
<h2 id="Example-data" class="common-anchor-header">Exemples de données<button data-href="#Example-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Les exemples d’entités partielles suivants ne montrent que les champs « <code translate="no">chunks</code> » des <strong>entités A</strong> et <strong>B</strong>. Il ne s’agit pas de charges utiles d’insertion complètes.</p>
<p><strong>Entité A</strong>:</p>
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
<p><strong>Entité B</strong>:</p>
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
<h2 id="Element-Filter" class="common-anchor-header">Filtre d’éléments<button data-href="#Element-Filter" class="anchor-icon" translate="no">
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
    </button></h2><p>Utilisez « <code translate="no">element_filter(structArrayField, predicate)</code> » pour faire correspondre des éléments Struct dans un champ StructArray.</p>
<p>À l'intérieur du prédicat, utilisez « <code translate="no">$[subfield]</code> » pour faire référence à un sous-champ scalaire de l'élément Struct actuel.</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Les entités A et B correspondent toutes deux : les sept éléments affichés ont tous la propriété « <code translate="no">section</code> » définie sur « <code translate="no">&quot;index&quot;</code> ».</p>
<p>Lorsque plusieurs conditions sont utilisées à l’intérieur du prédicat, toutes les références ` <code translate="no">$[subfield]</code> ` s’appliquent au même élément de `Struct` :</p>
<pre><code translate="no" class="language-text">element_filter(chunks, $[section] == &quot;index&quot; &amp;&amp; $[quality_score] &gt; 0.9)
<button class="copy-code-btn"></button></code></pre>
<p>Seule l’entité B correspond : ses trois éléments satisfont aux deux conditions.</p>
<p>Lorsque vous combinez un prédicat au niveau de l’entité avec ` <code translate="no">element_filter</code>`, placez ` <code translate="no">element_filter</code> ` à la fin de l’expression :</p>
<pre><code translate="no" class="language-text"># Correct
category == &quot;index&quot; &amp;&amp; element_filter(chunks, $[quality_score] &gt; 0.9)

# Incorrect
element_filter(chunks, $[quality_score] &gt; 0.9) &amp;&amp; category == &quot;index&quot;
<button class="copy-code-btn"></button></code></pre>
<p>L’exemple « <code translate="no">category</code> » illustre l’ordre des expressions indépendamment des données d’exemple, qui ne définissent pas « <code translate="no">category</code> ».</p>
<p><code translate="no">element_filter</code> ne peut apparaître qu’une seule fois dans une expression de filtrage. N’imbriquez pas <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code> à l’intérieur d’un autre <code translate="no">element_filter</code>.</p>
<h2 id="Match-Family-Operators" class="common-anchor-header">Opérateurs de famille de correspondance<button data-href="#Match-Family-Operators" class="anchor-icon" translate="no">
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
    </button></h2><p>Utilisez les opérateurs « <code translate="no">MATCH_*</code> » lorsqu’une entité doit être sélectionnée en fonction du nombre d’éléments Struct satisfaisant un prédicat. Ces opérateurs ont les significations suivantes :</p>
<table>
<thead>
<tr><th>Opérateur</th><th>Signification</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">MATCH_ANY(field, predicate)</code></td><td>Au moins un élément Struct satisfait le prédicat.</td></tr>
<tr><td><code translate="no">MATCH_ALL(field, predicate)</code></td><td>Tous les éléments Struct satisfont au prédicat.</td></tr>
<tr><td><code translate="no">MATCH_LEAST(field, predicate, threshold=N)</code></td><td>Au moins <code translate="no">N</code> éléments Struct satisfont le prédicat.</td></tr>
<tr><td><code translate="no">MATCH_MOST(field, predicate, threshold=N)</code></td><td>Au plus <code translate="no">N</code> éléments de la structure satisfont le prédicat.</td></tr>
<tr><td><code translate="no">MATCH_EXACT(field, predicate, threshold=N)</code></td><td><code translate="no">N</code> éléments de Struct satisfont exactement le prédicat.</td></tr>
</tbody>
</table>
<p><code translate="no">MATCH_ANY</code> et « <code translate="no">element_filter</code> » permettent tous deux d’indiquer qu’au moins un élément Struct satisfait un prédicat. Utilisez « <code translate="no">MATCH_ANY</code> » lorsque vous avez uniquement besoin d’un filtrage au niveau des lignes. Utilisez « <code translate="no">element_filter</code> » lorsque vous avez besoin de contraintes au niveau des éléments, par exemple pour filtrer les éléments Struct participant à une recherche vectorielle au niveau des éléments.</p>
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
    </button></h3><p><code translate="no">MATCH_ANY</code> donne comme résultat « <code translate="no">true</code> » si au moins un élément de StructArray satisfait le prédicat.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[section] == &quot;index&quot;)
<button class="copy-code-btn"></button></code></pre>
<p>Les entités A et B correspondent toutes deux, car chacune possède au moins un élément dont la valeur de ` <code translate="no">section</code> ` est définie sur ` <code translate="no">&quot;index&quot;</code>`.</p>
<p>Pour un StructArray vide, <code translate="no">MATCH_ANY</code> renvoie <code translate="no">false</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_ALL</code> donne <code translate="no">true</code> si chaque élément du StructArray satisfait au prédicat.</p>
<pre><code translate="no" class="language-text">MATCH_ALL(chunks, $[has_code] == true)
<button class="copy-code-btn"></button></code></pre>
<p>Les entités A et B correspondent toutes deux, car chaque élément affiché a <code translate="no">has_code</code> défini sur <code translate="no">true</code>.</p>
<p>Pour un StructArray vide, <code translate="no">MATCH_ALL</code> renvoie <code translate="no">true</code>.</p>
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
    </button></h3><p><code translate="no">MATCH_LEAST</code> donne <code translate="no">true</code> si le nombre d’éléments satisfaisant le prédicat est supérieur ou égal à <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_LEAST(chunks, $[quality_score] &gt; 0.9, threshold=2)
<button class="copy-code-btn"></button></code></pre>
<p>Seule l’entité B correspond : l’entité A ne comporte aucun élément admissible, tandis que l’entité B en comporte trois.</p>
<p>Pour <code translate="no">MATCH_LEAST</code>, <code translate="no">threshold</code> doit être un entier positif.</p>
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
    </button></h3><p><code translate="no">MATCH_MOST</code> renvoie la valeur <code translate="no">true</code> si le nombre d’éléments satisfaisant le prédicat est inférieur ou égal à <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_MOST(chunks, $[has_code] == true, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Aucune des deux entités ne correspond : l’entité A comporte quatre éléments éligibles, et l’entité B en comporte trois.</p>
<p>Pour <code translate="no">MATCH_MOST</code>, <code translate="no">threshold</code> peut être égal à zéro ou à un entier positif.</p>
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
    </button></h3><p><code translate="no">MATCH_EXACT</code> renvoie <code translate="no">true</code> si le nombre d’éléments satisfaisant le prédicat est exactement égal à <code translate="no">threshold</code>.</p>
<pre><code translate="no" class="language-text">MATCH_EXACT(chunks, $[section] == &quot;filter&quot;, threshold=1)
<button class="copy-code-btn"></button></code></pre>
<p>Aucune des deux entités ne correspond, car aucune ne possède d’élément pour lequel <code translate="no">section</code> est défini sur <code translate="no">&quot;filter&quot;</code>.</p>
<p>Pour <code translate="no">MATCH_EXACT</code>, <code translate="no">threshold</code> peut être égal à zéro ou à un entier positif.</p>
<h2 id="Row-level-predicates-on-StructArray-paths" class="common-anchor-header">Prédicats au niveau des lignes sur les chemins StructArray<button data-href="#Row-level-predicates-on-StructArray-paths" class="anchor-icon" translate="no">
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
    </button></h2><p>Outre « <code translate="no">element_filter</code> » et « <code translate="no">MATCH_*</code> », une expression de filtrage standard peut faire référence directement à un champ de StructArray ou à l’un de ses sous-champs scalaires. Ces prédicats sont évalués au niveau de l’entité et ne renvoient pas de décalages d’éléments.</p>
<h3 id="Subfield-access" class="common-anchor-header">Accès aux sous-champs<button data-href="#Subfield-access" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-a-Struct-element-by-position" class="common-anchor-header">Accéder à un élément Struct par sa position</h4><p>Utilisez <code translate="no">structArrayField[index][subfield]</code> pour référencer un sous-champ scalaire de l’élément Struct à une position dont le décompte commence à zéro. Indiquez d’abord la position, puis le nom du sous-champ. Le chemin inversé <code translate="no">chunks[quality_score][0] &gt; 0.8</code> n’est pas valide.</p>
<p>Par exemple, pour tester le score de qualité du premier élément :</p>
<pre><code translate="no" class="language-text">chunks[0][quality_score] &gt; 0.8
<button class="copy-code-btn"></button></code></pre>
<p>Seule l’entité B correspond à cette expression.</p>
<pre><code translate="no" class="language-text"># The first chunk belongs to the &quot;index&quot; section.
chunks[0][section] == &quot;index&quot;

# The second chunk has a high quality score.
chunks[1][quality_score] &gt; 0.9

# The first chunk is on page 1, 2, or 3.
chunks[0][page] in [1, 2, 3]

# Chained range on a positional path.
0.8 &lt; chunks[0][quality_score] &lt; 0.95
<button class="copy-code-btn"></button></code></pre>
<p>Pour l’entité A et l’entité B, le prédicat de la première section correspond aux deux entités, le prédicat de score de la deuxième section ne correspond qu’à l’entité B, et la plage de score stricte ne correspond à aucune des deux. Le prédicat « <code translate="no">page</code> » est un exemple générique ; les données d’exemple ne définissent pas « <code translate="no">page</code> ».</p>
<p>Les chemins positionnels prennent en charge les prédicats de comparaison, « <code translate="no">in</code> », « <code translate="no">not in</code> » et les prédicats de plage enchaînés sur des sous-champs scalaires. Une entité ne correspond pas lorsque son champ StructArray ne comporte aucun élément à cette position.</p>
<h3 id="ARRAY-operators" class="common-anchor-header">Opérateurs ARRAY<button data-href="#ARRAY-operators" class="anchor-icon" translate="no">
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
    </button></h3><h4 id="Access-array-subfields-by-position" class="common-anchor-header">Accéder aux sous-champs d’un tableau par position<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span></h4><p>À partir de Milvus 3.0.6, un chemin positionnel peut également faire référence à un sous-champ scalaire <code translate="no">ARRAY</code>. <code translate="no">chunks[0][tags]</code> est le tableau interne du premier élément Struct. Il prend en charge <code translate="no">==</code> et <code translate="no">!=</code> avec un littéral de tableau, <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> et <code translate="no">array_length</code>. Les opérateurs de comparaison, <code translate="no">in</code>, <code translate="no">like</code>, ainsi que les opérations arithmétiques sur celui-ci sont rejetés.</p>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># The first chunk is tagged &quot;tuning&quot;.</span>
array_contains(chunks[<span class="hljs-number">0</span>][tags], <span class="hljs-string">&quot;tuning&quot;</span>)

<span class="hljs-comment"># The first chunk has exactly these tags, in this order.</span>
chunks[<span class="hljs-number">0</span>][tags] == [<span class="hljs-string">&quot;search&quot;</span>, <span class="hljs-string">&quot;tuning&quot;</span>]

<span class="hljs-comment"># The first chunk has at least two tags.</span>
array_length(chunks[<span class="hljs-number">0</span>][tags]) &gt;= <span class="hljs-number">2</span>
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">array_contains*</code>, <code translate="no">==</code> et <code translate="no">!=</code> sur le chemin complet du sous-champ de tableau, tel que <code translate="no">array_contains(chunks[tags], &quot;tuning&quot;)</code>, sont rejetés car ce chemin contient un tableau interne par élément de structure. Utilisez plutôt <code translate="no">MATCH_ANY(chunks, array_contains($[tags], &quot;tuning&quot;))</code>.</p>
<h4 id="Count-Struct-elements" class="common-anchor-header">Compter les éléments de la structure</h4><p>Utilisez <code translate="no">array_length(structArrayField)</code> pour filtrer en fonction du nombre d’éléments Struct dans une entité. <code translate="no">array_length</code> sur un chemin de sous-champ, tel que <code translate="no">array_length(chunks[section])</code>, renvoie le même nombre, car chaque sous-champ contient une valeur par élément Struct.</p>
<pre><code translate="no" class="language-text"># Articles with at least three chunks.
array_length(chunks) &gt;= 3

# Articles with exactly one chunk.
array_length(chunks) == 1
<button class="copy-code-btn"></button></code></pre>
<p>Les prédicats de comptage du champ parent correspondent aux deux entités pour <code translate="no">&gt;= 3</code> et à aucune pour <code translate="no">== 1</code>. Vous pouvez également compter les valeurs sur un chemin de sous-champ :</p>
<pre><code translate="no" class="language-text">ARRAY_LENGTH(chunks[quality_score]) == 3
<button class="copy-code-btn"></button></code></pre>
<p>Seule l’entité B correspond, car son sous-champ « <code translate="no">quality_score</code> » contient trois valeurs.</p>
<h4 id="Test-subfield-values-across-elements" class="common-anchor-header">Tester les valeurs des sous-champs sur plusieurs éléments</h4><p>Par exemple, vérifiez si un score de qualité est égal à « <code translate="no">0.74</code> » :</p>
<pre><code translate="no" class="language-text">ARRAY_CONTAINS(chunks[quality_score], 0.74)
<button class="copy-code-btn"></button></code></pre>
<p>Seule l’entité A correspond.</p>
<p>Utilisez <code translate="no">array_contains</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_contains_all</code> sur un chemin de sous-champ scalaire pour tester les valeurs de ce sous-champ sur tous les éléments Struct de l’entité. Chaque chemin de sous-champ est évalué séparément ; ainsi, des conditions portant sur différents sous-champs peuvent être satisfaites par différents éléments Struct.</p>
<pre><code translate="no" class="language-text"># At least one chunk belongs to the &quot;index&quot; section.
array_contains(chunks[section], &quot;index&quot;)

# At least one chunk belongs to the &quot;index&quot; or the &quot;search&quot; section.
array_contains_any(chunks[section], [&quot;index&quot;, &quot;search&quot;])

# The chunks cover both the &quot;index&quot; and the &quot;search&quot; sections,
# not necessarily in the same chunk.
array_contains_all(chunks[section], [&quot;index&quot;, &quot;search&quot;])
<button class="copy-code-btn"></button></code></pre>
<p>Pour les données d’exemple, les expressions <code translate="no">array_contains</code> et <code translate="no">array_contains_any</code> correspondent aux deux entités. L’expression <code translate="no">array_contains_all</code> ne correspond à aucune des deux, car aucune entité ne comporte de section <code translate="no">&quot;search&quot;</code>. Ces exemples ne montrent pas de conditions satisfaites par des éléments différents sur des sous-champs différents.</p>
<p><code translate="no">array_contains(chunks[section], &quot;index&quot;)</code> sélectionne les mêmes entités que <code translate="no">MATCH_ANY(chunks, $[section] == &quot;index&quot;)</code>. Utilisez <code translate="no">MATCH_*</code> ou <code translate="no">element_filter</code> lorsque plusieurs conditions doivent être remplies pour un même élément Struct, car les prédicats <code translate="no">$[...]</code> sont évalués élément par élément.</p>
<h3 id="Test-whether-a-nullable-StructArray-field-is-null" class="common-anchor-header">Vérifier si un champ StructArray pouvant prendre la valeur NULL est nul<button data-href="#Test-whether-a-nullable-StructArray-field-is-null" class="anchor-icon" translate="no">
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
    </button></h3><p>Utilisez <code translate="no">IS NULL</code> ou <code translate="no">IS NOT NULL</code> sur un champ StructArray pouvant prendre la valeur NULL pour tester la valeur du champ dans son ensemble. La valeur NULL s’applique à l’ensemble du champ StructArray ; ces prédicats n’acceptent donc que le nom du champ, et non un chemin d’accès à un sous-champ.</p>
<pre><code translate="no" class="language-text"># Entities that have no chunks value.
chunks is null

# Entities that have a chunks value.
chunks is not null
<button class="copy-code-btn"></button></code></pre>
<p>Pour connaître les conditions d’applicabilité, consultez la section « <a href="/docs/fr/structarray-limits.md#Nullable-and-dynamic-schema-limits">Limites des schémas dynamiques et pouvant accepter la valeur NULL</a> ». L’entité A et l’entité B possèdent toutes deux des valeurs StructArray non NULL.</p>
<h2 id="Supported-predicates" class="common-anchor-header">Prédicats pris en charge<button data-href="#Supported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>La syntaxe « <code translate="no">$[...]</code> » représente la valeur scalaire de l’élément Struct actuel. La prise en charge des prédicats dépend du type du sous-champ scalaire :</p>
<table>
<thead>
<tr><th>Type de sous-champ</th><th>Prise en charge des prédicats au niveau de l’élément</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">BOOL</code></td><td>Prédicats scalaires tels que ` <code translate="no">$[has_code] == true</code> ` ou ` <code translate="no">!($[has_code] == true)</code>`. Évitez les expressions booléennes nues telles que ` <code translate="no">$[has_code]</code>`.</td></tr>
<tr><td><code translate="no">INT8</code>, <code translate="no">INT16</code>, <code translate="no">INT32</code>, <code translate="no">INT64</code></td><td>les comparaisons, les plages enchaînées, <code translate="no">in</code>, <code translate="no">not in</code>, les expressions arithmétiques avec <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code>, <code translate="no">/</code> ou <code translate="no">%</code> suivies d’une comparaison, ainsi que les combinaisons logiques.</td></tr>
<tr><td><code translate="no">FLOAT</code>, <code translate="no">DOUBLE</code></td><td>Comparaison, plage enchaînée, <code translate="no">in</code>, <code translate="no">not in</code>, expressions arithmétiques avec <code translate="no">+</code>, <code translate="no">-</code>, <code translate="no">*</code> ou <code translate="no">/</code> suivies d’une comparaison, et combinaisons logiques. L’opérateur <code translate="no">%</code> n’est pas pris en charge pour les sous-champs à virgule flottante.</td></tr>
<tr><td><code translate="no">VARCHAR</code></td><td>Comparaison de chaînes, plage enchaînée, <code translate="no">in</code>, <code translate="no">not in</code>, <code translate="no">like</code>, <code translate="no">=~</code>, <code translate="no">!~</code>, combinaisons logiques et fonctions de correspondance de texte (<code translate="no">TEXT_MATCH</code>, <code translate="no">PHRASE_MATCH</code>, <code translate="no">TEXT_MATCH_FUZZY</code>) dans Milvus 3.0.8 et versions ultérieures lorsque les options <code translate="no">enable_analyzer</code> et <code translate="no">enable_match</code> sont activées sur le sous-champ.</td></tr>
<tr><td>Sous-champs scalaires « <code translate="no">ARRAY</code> » (Milvus 3.0.6 et versions ultérieures)</td><td><code translate="no">array_contains</code>, <code translate="no">array_contains_any</code>, <code translate="no">array_contains_all</code> et <code translate="no">array_length</code> sur <code translate="no">$[tags]</code>, ainsi que <code translate="no">$[tags] is null</code> et <code translate="no">$[tags] is not null</code>. Les opérateurs de comparaison, <code translate="no">in</code> et <code translate="no">like</code> sur <code translate="no">$[tags]</code> sont rejetés.</td></tr>
<tr><td>Tout sous-champ d'élément pouvant prendre la valeur null (Milvus 3.0.6 et versions ultérieures)</td><td><code translate="no">$[subfield] is null</code> et <code translate="no">$[subfield] is not null</code> vérifient si la valeur de l'élément Struct actuel est nulle. Sur un sous-champ ne pouvant pas contenir de valeurs nulles, <code translate="no">is null</code> renvoie toujours « false ».</td></tr>
<tr><td>Sous-champs vectoriels</td><td>Non pris en charge en tant qu’entrées de prédicats scalaires « <code translate="no">$[...]</code> », à l’exception de « <code translate="no">$[emb] is null</code> » et « <code translate="no">$[emb] is not null</code> » sur un sous-champ vectoriel dont l’élément peut être nul dans Milvus 3.0.6 et versions ultérieures. Utilisez plutôt les sous-champs vectoriels via la recherche EmbeddingList ou la recherche vectorielle au niveau des éléments.</td></tr>
</tbody>
</table>
<p>Les opérateurs logiques tels que <code translate="no">&amp;&amp;</code>, <code translate="no">||</code> et <code translate="no">!</code> s’appliquent aux expressions de prédicat. Par exemple, écrivez <code translate="no">!($[has_code] == true)</code> au lieu de <code translate="no">!$[has_code]</code>.</p>
<h2 id="Null-values-in-element-level-predicates" class="common-anchor-header">Valeurs nulles dans les prédicats au niveau des éléments<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.6</span><button data-href="#Null-values-in-element-level-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>À partir de Milvus 3.0.6, un sous-champ pouvant prendre la valeur null au niveau de l’élément peut contenir une valeur null dans un élément Struct. Les valeurs null suivent la logique à trois valeurs dans les prédicats StructArray :</p>
<ul>
<li><p>Une comparaison, un prédicat de type « <code translate="no">in</code> », « <code translate="no">like</code> » ou arithmétique sur la valeur nulle d’un sous-champ est considérée comme «inconnue» plutôt que comme «fausse». Les prédicats « <code translate="no">&amp;&amp;</code> », « <code translate="no">\|\|</code> » et « <code translate="no">!</code> » propagent des résultats inconnus ; ainsi, « <code translate="no">!($[lang] == &quot;en&quot;)</code> » reste inconnu lorsque « <code translate="no">$[lang]</code> » est nul.</p></li>
<li><p><code translate="no">element_filter</code> Ne conserve que les éléments Struct dont le prédicat est vrai. Les éléments inconnus ne sont pas pris en compte.</p></li>
<li><p><code translate="no">MATCH_*</code> compte un élément inconnu comme un échec. <code translate="no">MATCH_ALL</code> est faux dès qu’un élément est inconnu, tandis qu’un StructArray vide satisfait toujours <code translate="no">MATCH_ALL</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> et <code translate="no">$[subfield] is not null</code> sont toujours vrais ou faux. Ils indiquent la validité de l’élément courant ; ainsi, <code translate="no">$[lang] is null</code> correspond exactement aux éléments dont la valeur <code translate="no">lang</code> est nulle.</p></li>
<li><p>Sur un sous-champ de tableau, <code translate="no">array_contains*</code> sur <code translate="no">$[tags]</code> ignore les valeurs internes nulles et ne correspond jamais à un tableau interne nul, <code translate="no">array_length($[tags])</code> prend en compte les valeurs internes nulles, et <code translate="no">$[tags] is null</code> n’est vrai que pour un tableau interne nul.</p></li>
</ul>
<pre><code translate="no" class="language-python"><span class="hljs-comment"># Chunks whose language is unknown.</span>
element_filter(chunks, $[lang] <span class="hljs-keyword">is</span> null)

<span class="hljs-comment"># Entities where every chunk has a detected language.</span>
MATCH_ALL(chunks, $[lang] <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> null)

<span class="hljs-comment"># Entities with at least one chunk tagged &quot;tuning&quot;.</span>
MATCH_ANY(chunks, array_contains($[tags], <span class="hljs-string">&quot;tuning&quot;</span>))
<button class="copy-code-btn"></button></code></pre>
<p>Les chemins positionnels au niveau des lignes suivent la même règle : <code translate="no">chunks[0][lang] == &quot;en&quot;</code> est inconnu lorsque la valeur <code translate="no">lang</code> du premier élément est nulle, lorsque l’entité ne comporte aucun élément à cette position, ou lorsque le champ StructArray est nul ; l’entité ne correspond donc pas.</p>
<h3 id="Find-entities-with-missing-vectors-in-StructArray-elements" class="common-anchor-header">Rechercher les entités dont certains vecteurs sont manquants dans les éléments StructArray<button data-href="#Find-entities-with-missing-vectors-in-StructArray-elements" class="anchor-icon" translate="no">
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
    </button></h3><p>Supposons que chaque produit stocke des fragments de sa description dans un champ StructArray nommé <code translate="no">chunks</code>. Chaque fragment possède un sous-champ de type vecteur nommé <code translate="no">embedding</code> qui autorise la valeur NULL lorsque son vecteur est manquant. Le produit A comporte deux fragments, dont l’un est dépourvu de vecteur. Les deux fragments du produit B possèdent des vecteurs.</p>
<p>Pour la configuration du schéma, consultez la section « <a href="/docs/fr/create-structarray-field.md#Allow-null-values-in-Struct-elements--Milvus-306">Autoriser les valeurs NULL dans les éléments Struct</a> ».</p>
<p>Pour rechercher les produits dont au moins un fragment ne possède pas de vecteur, appliquez ce filtre à ` <code translate="no">query()</code>`.</p>
<pre><code translate="no" class="language-text">MATCH_ANY(chunks, $[embedding] IS NULL)
<button class="copy-code-btn"></button></code></pre>
<p><code translate="no">$[embedding]</code> fait référence au vecteur du bloc actuel. <code translate="no">MATCH_ANY</code> sélectionne un produit lorsqu’au moins un de ses blocs possède un vecteur NULL. La requête renvoie le produit A.</p>
<h2 id="Text-matching-on-VARCHAR-subfields" class="common-anchor-header">Correspondance de texte sur les sous-champs VARCHAR<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.8</span><button data-href="#Text-matching-on-VARCHAR-subfields" class="anchor-icon" translate="no">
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
    </button></h2><p>Dans Milvus v3.0.8 et versions ultérieures, un sous-champ scalaire de type « <code translate="no">VARCHAR</code> » configuré à la fois avec « <code translate="no">enable_analyzer=True</code> » et « <code translate="no">enable_match=True</code> » prend en charge « <code translate="no">TEXT_MATCH</code> », « <code translate="no">PHRASE_MATCH</code> » et « <code translate="no">TEXT_MATCH_FUZZY</code> » à l’intérieur de « <code translate="no">element_filter</code> », ainsi que les cinq quantificateurs « <code translate="no">MATCH_*</code> » (<code translate="no">MATCH_ANY</code>, <code translate="no">MATCH_ALL</code>, <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> et <code translate="no">MATCH_EXACT</code>).</p>
<p>Ces fonctions acceptent la même configuration et les mêmes paramètres d’analyse — tels que « <code translate="no">minimum_should_match</code> », « phrase <code translate="no">slop</code> » et « <code translate="no">max_edit_distance</code> », qui doivent tous être des entiers — que les champs de niveau supérieur « <code translate="no">VARCHAR</code> » :</p>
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
<p>Gardez à l’esprit les comportements et contraintes suivants :</p>
<ul>
<li><p><strong>Conditions au sein d’un même élément</strong>: lorsqu’un prédicat « <code translate="no">element_filter</code> » ou « <code translate="no">MATCH_*</code> » combine plusieurs conditions de sous-champs avec « <code translate="no">&amp;&amp;</code> », toutes les conditions doivent être satisfaites par le même élément Struct. « <code translate="no">MATCH_ANY(reviews, $[lang] == &quot;en&quot; &amp;&amp; PHRASE_MATCH($[body], &quot;new york&quot;))</code> » ne sélectionne une entité que lorsqu’un élément de critique présente « <code translate="no">lang</code> » défini sur « <code translate="no">&quot;en&quot;</code> » et que son « <code translate="no">body</code> » contient exactement la phrase « <code translate="no">&quot;new york&quot;</code> ». Une critique en anglais dont le corps est différent, ainsi qu’une autre critique dont le corps contient la phrase, ne correspondent pas au filtre.</p></li>
<li><p><strong>Indexation par élément et isolation des expressions</strong>: chaque élément Struct est indexé comme un document distinct, dans l’ordre des décalages d’éléments. Les positions des expressions sont isolées au sein de chaque élément ; ainsi, une expression ne peut pas correspondre à la fois à deux éléments distincts, quelle que soit la valeur de slop. Par exemple, les corps de commentaires <code translate="no">&quot;new&quot;</code> et <code translate="no">&quot;york&quot;</code>, stockés dans deux éléments distincts, ne satisfont jamais à la condition <code translate="no">PHRASE_MATCH($[body], &quot;new york&quot;)</code>.</p></li>
<li><p><strong>Sémantique des valeurs nulles et des tableaux vides</strong>: une valeur de sous-champ nulle conserve sa position et sa validité au sein de l’élément, et suit les règles relatives aux valeurs nulles au niveau de l’élément décrites ci-dessus : le prédicat est inconnu et le quantificateur englobant compte l’élément comme une absence (voir « <a href="#Null-values-in-element-level-predicates--Milvus-306">Valeurs nulles dans les prédicats au niveau de l’élément</a> »). Un StructArray vide ne contribue aucun élément, et ` <code translate="no">MATCH_ANY</code> ` renvoie ` <code translate="no">false</code> ` tandis que ` <code translate="no">MATCH_ALL</code> ` renvoie ` <code translate="no">true</code> ` sur celui-ci.</p></li>
<li><p><strong>Sous-champs ajoutés</strong>: la correspondance de texte fonctionne également sur un sous-champ scalaire <code translate="no">VARCHAR</code> ajouté à une collection existante avec les indicateurs d’analyseur activés. Les éléments de structure antérieurs au sous-champ sont interprétés comme des valeurs nulles et ne correspondent jamais à un prédicat de texte.</p></li>
<li><p><strong>Analyseurs</strong>: configurez un analyseur unique avec ` <code translate="no">analyzer_params</code>`. La mise en évidence de texte ( <code translate="no">multi_analyzer_params</code> ) n’est pas prise en charge sur les sous-champs ` <code translate="no">VARCHAR</code> ` de `StructArray`, et la mise en évidence de texte (<code translate="no">LexicalHighlighter</code>) ne l’est pas non plus sur ceux-ci.</p></li>
<li><p><strong>Portée</strong>: les fonctions de correspondance de texte ne sont prises en charge que sur les sous-champs scalaires de type « <code translate="no">VARCHAR</code> » d’un StructArray à l’intérieur de « <code translate="no">element_filter</code> » ou « <code translate="no">MATCH_*</code> ». Elles ne sont pas prises en charge sur les champs de niveau supérieur de type « <code translate="no">Array&lt;VARCHAR&gt;</code> », les sous-champs de tableaux imbriqués, ni les expressions de type « <code translate="no">$[subfield]</code> » en dehors de « <code translate="no">element_filter</code> » / « <code translate="no">MATCH_*</code> ».</p></li>
<li><p><strong>Collections héritées</strong>: les sous-champs de type « <code translate="no">VARCHAR</code> » créés dans les versions de Milvus antérieures à la prise en charge de la correspondance textuelle StructArray et contenant des valeurs de type « <code translate="no">enable_analyzer</code> » ou « <code translate="no">enable_match</code> » restent inactifs après la mise à niveau.</p></li>
</ul>
<h2 id="Unsupported-predicates" class="common-anchor-header">Prédicats non pris en charge<button data-href="#Unsupported-predicates" class="anchor-icon" translate="no">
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
    </button></h2><p>Les prédicats « <code translate="no">$[...]</code> » au niveau des éléments ne prennent pas en charge :</p>
<ul>
<li><p>la syntaxe JSON Path, l’ <code translate="no">exists</code> sur des chemins JSON, ni les fonctions JSON telles que <code translate="no">json_contains</code>, <code translate="no">json_contains_all</code> ou <code translate="no">json_contains_any</code>.</p></li>
<li><p>Les fonctions de conteneur de tableaux telles que <code translate="no">array_contains</code>, <code translate="no">array_contains_all</code>, <code translate="no">array_contains_any</code> ou <code translate="no">array_length</code> sur <code translate="no">$[subfield]</code> d’un sous-champ scalaire. Utilisez plutôt ces fonctions sur un chemin de sous-champ tel que <code translate="no">chunks[section]</code> dans un prédicat au niveau de la ligne. À partir de Milvus 3.0.6, elles sont prises en charge sur <code translate="no">$[tags]</code> pour les sous-champs scalaires <code translate="no">ARRAY</code>.</p></li>
<li><p><code translate="no">$[subfield] is null</code> ou <code translate="no">$[subfield] is not null</code> avant la version 3.0.6 de Milvus.</p></li>
</ul>
<ul>
<li><p>Un indice dans un sous-champ de tableau, tel que <code translate="no">$[tags][0]</code>, et <code translate="no">like</code> sur <code translate="no">$[tags]</code>.</p></li>
<li><p>Fonctions de géométrie / SIG.</p></li>
<li><p>Expressions timestamptz.</p></li>
<li><p><code translate="no">random_sample(...)</code>.</p></li>
<li><p>Prédicats vectoriels au niveau des champs.</p></li>
<li><p>Appels de fonctions de filtrage génériques, sauf si la signature et le chemin d’exécution spécifiques de la fonction prennent explicitement en charge les prédicats au niveau des éléments de StructArray.</p></li>
</ul>
<h2 id="Syntax-rules" class="common-anchor-header">Règles syntaxiques<button data-href="#Syntax-rules" class="anchor-icon" translate="no">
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
    </button></h2><p>Respectez les règles syntaxiques suivantes :</p>
<ul>
<li><p><code translate="no">MATCH_*</code> les noms d’opérateurs ne sont pas sensibles à la casse.</p></li>
<li><p>Utilisez « <code translate="no">$[subfield]</code> » uniquement à l’intérieur de prédicats de type « <code translate="no">element_filter</code> » ou « <code translate="no">MATCH_*</code> ». Par exemple, « <code translate="no">array_length($[section])</code> » est rejeté.</p></li>
<li><p>N’utilisez pas « <code translate="no">$[subfield]</code> » comme chemin JSON, conteneur de tableau ou référence de champ vectoriel.</p></li>
<li><p>N'imbriquez pas <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code> à l'intérieur d'un autre opérateur StructArray.</p></li>
<li><p>Utilisez des <code translate="no">threshold=N</code> nommés pour <code translate="no">MATCH_LEAST</code>, <code translate="no">MATCH_MOST</code> et <code translate="no">MATCH_EXACT</code>.</p></li>
<li><p>Dans les chemins positionnels, écrivez la position de l'élément avant le nom du sous-champ : <code translate="no">chunks[0][section]</code>, et non <code translate="no">chunks[section][0]</code>.</p></li>
</ul>
<ul>
<li>Utilisez <code translate="no">IS NULL</code> et <code translate="no">IS NOT NULL</code> uniquement sur l’ensemble du champ StructArray, comme dans <code translate="no">chunks is null</code>, ou, à partir de Milvus 3.0.6, sur <code translate="no">$[subfield]</code> à l’intérieur de <code translate="no">element_filter</code> ou <code translate="no">MATCH_*</code>. Ne les utilisez pas sur un chemin de sous-champ tel que <code translate="no">chunks[section]</code>.</li>
</ul>
<ul>
<li><p>N'utilisez pas d'indice sur un sous-champ d'un tableau. Les expressions <code translate="no">$[tags][0]</code> et <code translate="no">chunks[0][tags][0]</code> ne sont pas prises en charge.</p></li>
<li><p><code translate="no">MATCH_ANY</code> Sur un StructArray vide, cela renvoie <code translate="no">false</code>.</p></li>
<li><p><code translate="no">MATCH_ALL</code> Sur un StructArray vide, renvoie <code translate="no">true</code>.</p></li>
</ul>
<h2 id="See-also" class="common-anchor-header">Voir également<button data-href="#See-also" class="anchor-icon" translate="no">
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
    </button></h2><p>Pour des conseils connexes, voir :</p>
<ul>
<li><p><a href="/docs/fr/filtered-search-with-structarray.md">Recherche filtrée avec StructArray</a></p></li>
<li><p><a href="/docs/fr/basic-vector-search-with-structarray.md">Recherche vectorielle de base avec StructArray</a></p></li>
<li><p><a href="/docs/fr/index-structarray-fields.md">Indexation des champs d’un StructArray</a></p></li>
<li><p><a href="/docs/fr/structarray-limits.md">Limites de StructArray</a></p></li>
</ul>
