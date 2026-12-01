---
id: function-chain-overview.md
title: 函式鏈概述Compatible with Milvus 3.0.0+
summary: 了解 Function Chain 如何針對搜尋與混合搜尋，在 L0、L1 和 L2 層級之間定義具有順序性且能辨識階段的重新排序管線。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">函式鏈概述<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>函式鏈定義了一種針對 Milvus 搜尋與<a href="/docs/zh-hant/multi-vector-search.md">混合搜尋</a>所產生的候選結果，按請求進行重新排序的有序管線。由於每項操作皆可使用同一鏈中較早產生的值，因此您可以明確地表達多步驟的融合、評分、排序及候選結果篩選策略。</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">為何需要函數鏈<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>以內容搜尋應用程式為例。向量搜尋會根據語義相似度對文章進行排序，但僅憑相似度往往難以完整反映排序策略。該應用程式可能還需要優先顯示近期文章，以及讀者認為熱門的內容。</p>
<p>該排序策略並非單一計算：每個步驟都取決於先前步驟產生的值。函數鏈將此依賴關係建模為一個有序的處理管線：</p>
<ol>
<li>將每篇文章的發布時間轉換為新鮮度分數。</li>
<li>將向量相似度、新穎度及歸一化熱門度整合為單一排序分數。</li>
<li>根據綜合分數對候選項目進行排序。</li>
<li>保留排名最高的候選文章。</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">函數鏈的運作方式<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>函數鏈透過一組有序<strong>的操作子</strong>序列來處理搜尋候選項目——這些操作子是對候選項目集進行轉換的個別步驟，例如計算值（<code translate="no">map</code> ）、重新排序搜尋結果（<code translate="no">sort</code> ）、修剪結果（<code translate="no">limit</code> ）或融合混合子搜尋（<code translate="no">merge</code> ）。 下方的文章搜尋範例，將從輸入開始，依序經過每個運算子，直至最終的搜尋結果，完整展示單一搜尋鏈的運作過程。</p>
<h3 id="Inputs" class="common-anchor-header">輸入<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>在任何運算子執行之前，向量搜尋會將查詢向量與儲存的<code translate="no">embedding</code> 欄位進行比對，並產生一個初始候選集。下圖顯示了集合中的欄位與向量搜尋的結果如何進入鏈：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>進入函式鏈的候選輸入</span>
  
 </span></p>
<p>每個候選項進入函數鏈時，會攜帶三類值：</p>
<ul>
<li><strong>系統欄位</strong>：Milvus 提供<code translate="no">$id</code> 中的主鍵（唯讀），以及<code translate="no">$score</code> 中的初始向量搜尋結果（可讀寫）。</li>
<li><strong>集合輸入欄位</strong>：Milvus 會自動擷取函數鏈表達式所引用的任何集合欄位——此處為<code translate="no">published_at</code> 和<code translate="no">popularity</code> 。</li>
<li><strong>衍生訊號</strong>：<code translate="no">published_at</code> 是一個<code translate="no">TIMESTAMPTZ</code> 值，代表絕對時間而非可比較的排名訊號，因此鏈會將其轉換為數值分數。相較之下，<code translate="no">popularity</code> 已儲存預先計算好的、以<code translate="no">[0, 1]</code> 歸一化且「數值越高越好」的分數，因此鏈會直接使用該值。</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">逐步執行流程<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>每個運算子會轉換候選集合，並將更新後的候選項傳遞給下一個運算子。此圖追蹤了同五個候選項穿過四個運算子的過程：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>候選項透過 map、sort 和 limit 的逐步流轉</span>
  
 </span></p>
<p>該鏈依序處理候選集：</p>
<ol>
<li><strong>推導<code translate="no">freshness</code></strong> ：第一個<code translate="no">map</code> 運算子針對<code translate="no">published_at</code> 評估衰減表達式，並將新近度分數寫入名為<code translate="no">freshness</code> 的中間變數。中間變數僅在請求執行期間存在。</li>
<li><strong>重寫<code translate="no">$score</code></strong> ：第二個<code translate="no">map</code> 運算子計算加權組合 (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>)，並將結果寫回<code translate="no">$score</code> 。更新<code translate="no">$score</code> 會變更候選項分數，但不會改變候選項的順序或數量。</li>
<li><strong>對候選項進行排序</strong>：<code translate="no">sort</code> 運算子會根據重新撰寫的<code translate="no">$score</code> 以降序重新排列候選項，並使用<code translate="no">$id</code> 以升序作為確定性的平手決策依據。</li>
<li><strong>保留前幾名候選項</strong>：<code translate="no">limit(3)</code> 運算子會保留前三個候選項並維持其順序，同時移除其餘候選項。</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>在合併輸入前，請先檢查訊號的方向與範圍。</strong>加權合併會將您的權重直接套用至原始輸入值，而不會進行正規化<strong>。</strong>在將<code translate="no">$score</code> 與業務訊號合併之前，請確認每個訊號的方向一致且範圍可比——例如，並非所有資料集的<code translate="no">COSINE</code> 分數都保證落在<code translate="no">[0, 1]</code> 範圍內。有關距離與相似度分數的語義，請參閱「<a href="/docs/zh-hant/metric.md">指標類型」</a>。</p>
</blockquote>
</div>
<p>當搜尋請求包含多個查詢向量時，Milvus 會針對每個查詢向量的候選項獨立套用鏈式演算。</p>
<h3 id="What-the-search-returns" class="common-anchor-header">搜尋結果的內容<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>函式鏈不會改變搜尋回應中出現的集合欄位，也不會修改儲存的實體。下圖以<code translate="no">output_fields=[&quot;title&quot;]</code> 中的文章範例說明此分離機制：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>函式鏈輸入與搜尋回應輸出投影</span> </span>的對比<span class="img-wrapper">
  
 </span></p>
<ul>
<li><strong>排序輸入由系統內部擷取</strong>：由於鏈式表達式引用了 `<code translate="no">published_at</code> ` 和 `<code translate="no">popularity</code> `，Milvus 會讀取這些資料，但不會將其加入回應中。</li>
<li><strong>中間變數僅限於內部使用</strong>：例如<code translate="no">freshness</code> 這樣的值僅在鏈執行期間存在，絕不會出現在<code translate="no">output_fields</code> 中。</li>
<li><strong>回應欄位仍由<code translate="no">output_fields</code> 控制</strong>：每個回傳的搜尋結果皆包含其 ID、最終分數，以及僅限於<code translate="no">output_fields</code> 中所請求的集合欄位（此處為<code translate="no">title</code> ）。僅當您的應用程式需要回傳<code translate="no">published_at</code> 或<code translate="no">popularity</code> 時，才將其包含在<code translate="no">output_fields</code> 中。</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">選擇階段：L0、L1 和 L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>每個<code translate="no">FunctionChain</code> 都會宣告一個執行階段（<code translate="no">L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 或<code translate="no">L2_RERANK</code> ）。在 Milvus 中，搜尋會分階段在 QueryNodes 和 Proxy 之間執行：每個 QueryNode 會搜尋其已載入的分段並合併結果，而 Proxy 則會在回傳回應前，將所有參與的 QueryNodes 的結果進行合併。</p>
<p>下圖顯示了這三個階段在該流程中的位置。QueryNode × N 代表參與的 QueryNodes，而 Proxy 則是一個獨立的元件：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>橫跨 QueryNodes 與 Proxy 的函式鏈執行階段</span>
  
 </span></p>
<p>請選擇符合您排序政策所需候選範圍與功能的階段：</p>
<table>
<thead>
<tr><th style="text-align:left">階段</th><th style="text-align:left">執行位置</th><th style="text-align:left">何時應選擇該階段</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">在查詢節點（QueryNode）上針對每個區段，於區段結果合併之前</td><td style="text-align:left">及早重新評分候選項，使其能通過分段縮減階段；或執行 QueryNode 本地評分（例如<code translate="no">fn.xgboost(...)</code> ）。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">在每個 QueryNode 上，於本地區段縮減完成後、將候選結果回傳上游之前</td><td style="text-align:left">在每個 QueryNode 上本地重新排序或修剪候選結果，以減少傳送至上游的資料量。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">在所有 QueryNode 的結果合併後，於 Proxy 中進行全局處理</td><td style="text-align:left">這是最終多訊號排序、外部模型重新排序（<code translate="no">fn.rerank_model(...)</code> ）或融合混合搜尋子搜尋（<code translate="no">merge</code> ）<strong>的預設選擇</strong>。</td></tr>
</tbody>
</table>
<p>在程式碼中分配階段時，請牢記以下三項實用規則：</p>
<ul>
<li><strong>僅配置您所需的階段</strong>：大多數工作流程僅需單一<code translate="no">L2_RERANK</code> 鏈。當請求包含多個階段時，無論請求順序如何，Milvus 總是按<strong>L0 → L1 → L2</strong>的順序執行；中間變數不會在階段間傳遞，且後續階段無法恢復先前被捨棄的候選項。</li>
<li><strong>L0 和 L1 會自動排序；L2 則不會</strong>：當 L0 或 L1 鏈完成後，Milvus 會自動將存活的候選項依<code translate="no">$score</code> 降序排列（若出現平手則以<code translate="no">$id</code> 升序作為打破平手的依據），以便進行上游縮減。在 L2 階段，重寫<code translate="no">$score</code> 並不會重新排序結果，除非您明確添加<code translate="no">sort</code> 。</li>
<li><strong>普通搜尋與混合搜尋</strong>：在普通搜尋中，L0、L1 和 L2 皆附屬於單一搜尋請求。 在<a href="/docs/zh-hant/multi-vector-search.md">混合搜尋中</a>，每個子搜尋可在融合前選擇性地執行其自身的 L0 或 L1 鏈，而一個頂層的 L2 鏈則以<code translate="no">merge</code> 開始，用以融合各子搜尋並進行最終重新排序。</li>
</ul>
<p>函式鏈無法在同一請求中與傳統重新排序器（<code translate="no">ranker</code> /<code translate="no">function_score</code> ）、<a href="/docs/zh-hant/with-iterators.md">搜尋迭代器或</a> <code translate="no">order_by</code> 結合使用。有關確切的運算子允許清單、版本要求及相容性限制，請參閱《<a href="/docs/zh-hant/function-chain-reference.md">函式鏈參考》</a>。</p>
<h2 id="Next-steps" class="common-anchor-header">下一步<button data-href="#Next-steps" class="anchor-icon" translate="no">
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
<li>請參閱<a href="/docs/zh-hant/get-started-with-function-chain.md">《函式鏈入門指南》</a>，以端到端的方式建置並執行文章排名範例。</li>
<li>在「<a href="/docs/zh-hant/rerank-hybrid-search-with-function-chain.md">使用函式鏈的 Rerank 混合搜尋</a>」中，將多向量查詢進行融合與重新排序。</li>
<li>在<a href="/docs/zh-hant/rerank-with-xgboost.md">Rerank 中使用 XGBoost 對</a> QueryNode 上的表格型特徵進行評分。</li>
<li>請參閱《<a href="/docs/zh-hant/choose-between-function-chain-and-rerank-functions.md">在函數鏈與 Rerank 函數之間進行選擇</a>》，比較各種方法並轉換現有的排序器。</li>
<li>請參閱《<a href="/docs/zh-hant/function-chain-reference.md">Function Chain 參考手冊</a>》，了解所有受支援的階段、運算子（<code translate="no">merge</code> 、<code translate="no">map</code> 、<code translate="no">sort</code> 、<code translate="no">limit</code> ）、內建表達式（<code translate="no">decay</code> 、<code translate="no">num_combine</code> 、<code translate="no">round_decimal</code> 、<code translate="no">rerank_model</code> 、<code translate="no">xgboost</code> ）、最低版本要求及相容性規則。</li>
</ul>
