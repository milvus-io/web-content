---
id: function-chain-overview.md
title: 函数链概述Compatible with Milvus 3.0.0+
summary: 了解 Function Chain 如何为搜索和混合搜索在 L0、L1 和 L2 层之间定义有序且考虑阶段因素的重新排序管道。
beta: Milvus 3.0.0+
---
<h1 id="Function-Chain-Overview" class="common-anchor-header">函数链概述<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Function-Chain-Overview" class="anchor-icon" translate="no">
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
    </button></h1><p>函数链定义了一个基于 Milvus 搜索和<a href="/docs/zh/multi-vector-search.md">混合搜索</a>生成的候选结果、按请求顺序重新排序的管道。由于每项操作都可以使用同一链中先前生成的值，因此您可以明确地表达多步融合、评分、排序和候选结果筛选策略。</p>
<h2 id="Why-function-chains-exist" class="common-anchor-header">函数链存在的意义<button data-href="#Why-function-chains-exist" class="anchor-icon" translate="no">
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
    </button></h2><p>以内容搜索应用为例。向量搜索根据语义相似度对文章进行排序，但仅凭相似度很少能完全体现完整的排序策略。该应用可能还需要优先展示近期文章以及读者认为热门的内容。</p>
<p>这种排序策略并非单一计算：每个步骤都依赖于前一步生成的值。函数链将这种依赖关系模型为一个有序管道：</p>
<ol>
<li>将每篇文章的发布时间转换为时效性得分。</li>
<li>将向量相似度、时效性及归一化受欢迎程度整合为一个排名分数。</li>
<li>根据综合评分对候选结果进行排序。</li>
<li>保留排名前列的候选结果。</li>
</ol>
<h2 id="How-a-function-chain-works" class="common-anchor-header">函数链的工作原理<button data-href="#How-a-function-chain-works" class="anchor-icon" translate="no">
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
    </button></h2><p>函数链通过有序<strong>的操作符</strong>序列来处理搜索候选结果——这些操作符是转换候选结果集的各个步骤，例如计算值（<code translate="no">map</code> ）、重新排序搜索结果（<code translate="no">sort</code> ）、筛选结果（<code translate="no">limit</code> ）或融合混合子搜索（<code translate="no">merge</code> ）。 下面的文章检索示例追踪了一条从输入开始、经过每个操作符直至最终检索响应的单一链路。</p>
<h3 id="Inputs" class="common-anchor-header">输入<button data-href="#Inputs" class="anchor-icon" translate="no">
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
    </button></h3><p>在任何操作符运行之前，向量搜索会将查询向量与存储的<code translate="no">embedding</code> 字段进行比对，并生成初始候选项集。下图展示了Collection中的字段和向量搜索的值如何进入链：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-inputs.png" alt="Candidate inputs entering a Function Chain" class="doc-image" id="candidate-inputs-entering-a-function-chain" /> 
   <span>进入函数链的候选输入</span>
  
 </span></p>
<p>每个候选项进入链时携带三类值：</p>
<ul>
<li><strong>系统字段</strong>：Milvus 提供<code translate="no">$id</code> 中的主键（只读）以及<code translate="no">$score</code> 中的初始向量搜索结果（可读可写）。</li>
<li><strong>Collection input fields</strong>: Milvus 会自动获取链中表达式引用的任何 Collection 字段——此处为<code translate="no">published_at</code> 和<code translate="no">popularity</code> 。</li>
<li><strong>派生信号</strong>：<code translate="no">published_at</code> 是一个<code translate="no">TIMESTAMPTZ</code> 值，表示绝对时间而非可比较的排名信号，因此该链将其转换为数值分数。相比之下，<code translate="no">popularity</code> 已存储一个预先计算好的、数值越高越好且已归一化至<code translate="no">[0, 1]</code> 的分数，因此该链直接使用该值。</li>
</ul>
<h3 id="Step-by-step-execution" class="common-anchor-header">分步执行<button data-href="#Step-by-step-execution" class="anchor-icon" translate="no">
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
    </button></h3><p>每个操作符都会对候选集合进行转换，并将更新后的候选项传递给下一个操作符。下图追踪了同一组五个候选项在四个操作符中的处理过程：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-flow.png" alt="Step-by-step candidate flow through map, sort, and limit" class="doc-image" id="step-by-step-candidate-flow-through-map,-sort,-and-limit" /> 
   <span>候选项在 map、sort 和 limit 操作中的逐步流转</span>
  
 </span></p>
<p>该链按顺序处理候选项：</p>
<ol>
<li><strong>推导<code translate="no">freshness</code></strong> ：第一个<code translate="no">map</code> 操作符对<code translate="no">published_at</code> 评估衰减表达式，并将时效性评分写入名为<code translate="no">freshness</code> 的中间变量。中间变量仅在请求执行期间存在。</li>
<li><strong>重写<code translate="no">$score</code></strong> ：第二个<code translate="no">map</code> 操作符计算加权组合 (<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code>)，并将结果写回<code translate="no">$score</code> 。更新<code translate="no">$score</code> 会改变候选项的得分，但不会改变其排序或数量。</li>
<li><strong>对候选人进行排序</strong>：<code translate="no">sort</code> 操作符根据重写的<code translate="no">$score</code> 结果以降序重新排列候选人，并使用<code translate="no">$id</code> 的升序作为确定性的并列排序规则。</li>
<li><strong>保留前几名候选人</strong>：<code translate="no">limit(3)</code> 操作符保留前三个候选人及其顺序，并移除其余候选人。</li>
</ol>
<div class="alert note">
<blockquote>
<p><strong>在合并输入前请检查信号方向和量级。</strong>加权组合会将权重直接应用于原始输入值，而不会对其进行归一化。在将<code translate="no">$score</code> 与业务信号合并之前，请确认每个信号指向同一方向且覆盖可比范围——例如，不能保证每个数据集的<code translate="no">COSINE</code> 评分都落在<code translate="no">[0, 1]</code> 范围内。有关距离和相似度评分的语义，请参阅<a href="/docs/zh/metric.md">“指标类型”</a>。</p>
</blockquote>
</div>
<p>当搜索请求包含多个查询向量时，Milvus 会将该链独立应用于每个查询向量的候选项。</p>
<h3 id="What-the-search-returns" class="common-anchor-header">搜索返回的结果<button data-href="#What-the-search-returns" class="anchor-icon" translate="no">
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
    </button></h3><p>函数链不会改变搜索响应中显示的 Collection 字段，也绝不会修改存储的实体。下图通过<code translate="no">output_fields=[&quot;title&quot;]</code> 中的文章示例说明了这种分离：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-output.png" alt="Function Chain inputs versus search response output projection" class="doc-image" id="function-chain-inputs-versus-search-response-output-projection" /> 
   <span>函数链输入与搜索响应输出投影</span> </span>的对比<span class="img-wrapper">
  
 </span></p>
<ul>
<li><strong>排名输入由系统内部获取</strong>：由于链式表达式引用了<code translate="no">published_at</code> 和<code translate="no">popularity</code> ，Milvus会读取这些字段，但不会将其添加到响应中。</li>
<li><strong>中间变量仅在内部使用</strong>：诸如<code translate="no">freshness</code> 之类的值仅在链执行期间存在，且绝不会出现在<code translate="no">output_fields</code> 中。</li>
<li><strong>响应字段由<code translate="no">output_fields</code> 控制</strong>：每个返回的命中结果包含其 ID、最终得分，以及仅在<code translate="no">output_fields</code> 中请求的 Collection 字段（此处为<code translate="no">title</code> ）。仅当您的应用程序需要返回<code translate="no">published_at</code> 或<code translate="no">popularity</code> 时，才将其包含在<code translate="no">output_fields</code> 中。</li>
</ul>
<h2 id="Choosing-a-stage-L0-L1-and-L2" class="common-anchor-header">选择阶段：L0、L1 和 L2<button data-href="#Choosing-a-stage-L0-L1-and-L2" class="anchor-icon" translate="no">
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
    </button></h2><p>每个<code translate="no">FunctionChain</code> 都会声明一个执行阶段（<code translate="no">L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 或<code translate="no">L2_RERANK</code> ）。在Milvus中，搜索操作会分阶段在QueryNodes和Proxy之间执行：每个QueryNode会搜索其已加载的分段并合并结果，而Proxy则在返回响应前将所有参与的QueryNodes的结果进行合并。</p>
<p>下图展示了这三个阶段在该流程中的位置。QueryNode × N 代表参与的 QueryNodes，而 Proxy 是一个独立的组件：</p>
<p><span class="img-wrapper">
  
   <img translate="no" src="/docs/v3.0.x/assets/function-chain-stages.png" alt="Function Chain execution stages across QueryNodes and Proxy" class="doc-image" id="function-chain-execution-stages-across-querynodes-and-proxy" /> 
   <span>跨 QueryNodes 和 Proxy 的函数链执行阶段</span>
  
 </span></p>
<p>请选择与您的排名策略所需范围和功能相匹配的阶段：</p>
<table>
<thead>
<tr><th style="text-align:left">阶段</th><th style="text-align:left">运行位置</th><th style="text-align:left">何时选择</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left"><strong><code translate="no">L0_RERANK</code></strong></td><td style="text-align:left">在查询节点（QueryNode）上按分段执行，且在分段结果合并之前</td><td style="text-align:left">尽早对候选结果进行重新评分，以确保其通过分段缩减，或运行 QueryNode 本地评分（例如<code translate="no">fn.xgboost(...)</code> ）。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L1_RERANK</code></strong></td><td style="text-align:left">在每个 QueryNode 上，完成本地分段缩减后、将候选结果返回上游之前</td><td style="text-align:left">在每个 QueryNode 上本地对候选结果进行重新排序或裁剪，以减少发送到上游的数据量。</td></tr>
<tr><td style="text-align:left"><strong><code translate="no">L2_RERANK</code></strong></td><td style="text-align:left">在所有 QueryNode 的结果合并后，在代理（Proxy）中进行全局处理</td><td style="text-align:left">这是最终多信号排序、外部模型重新排序（<code translate="no">fn.rerank_model(...)</code> ）或融合混合搜索子搜索（<code translate="no">merge</code> ）<strong>的默认选择</strong>。</td></tr>
</tbody>
</table>
<p>在代码中分配阶段时，请牢记以下三条实用规则：</p>
<ul>
<li><strong>仅配置所需的阶段</strong>：大多数工作流仅需一条<code translate="no">L2_RERANK</code> 链。当请求包含多个阶段时，无论请求顺序如何，Milvus 始终按<strong>L0 → L1 → L2</strong>的顺序执行；中间变量不会在阶段间传递，且后续阶段无法恢复先前被丢弃的候选项。</li>
<li><strong>L0和L1会自动排序；L2则不会</strong>：当L0或L1链完成后，Milvus会自动按<code translate="no">$score</code> 降序（若并列则按<code translate="no">$id</code> 升序）对存活候选集进行排序，以便进行上游归约。在L2阶段，重写<code translate="no">$score</code> 不会重新排序结果，除非您显式添加<code translate="no">sort</code> 。</li>
<li><strong>普通搜索与混合搜索</strong>：在普通搜索中，L0、L1 和 L2 均附属于单个搜索请求。 在<a href="/docs/zh/multi-vector-search.md">混合搜索中</a>，每个子搜索可在融合前可选地运行其自身的 L0 或 L1 链，而一个顶级 L2 链则以<code translate="no">merge</code> 开头，用于融合子搜索并应用最终的重新排序。</li>
</ul>
<p>函数链不能在同一请求中与传统Rerankers（<code translate="no">ranker</code> /<code translate="no">function_score</code> ）、<a href="/docs/zh/with-iterators.md">搜索迭代器或</a> <code translate="no">order_by</code> 结合使用。有关确切的操作符允许列表、版本要求和兼容性限制，请参阅<a href="/docs/zh/function-chain-reference.md">《函数链参考》</a>。</p>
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
<li>请按照<a href="/docs/zh/get-started-with-function-chain.md">《函数链入门指南》</a>构建并运行文章排名示例，体验端到端流程。</li>
<li><a href="/docs/zh/rerank-hybrid-search-with-function-chain.md">在“使用函数链进行混合搜索重新排序</a>”中，融合并重新排序多向量查询。</li>
<li>在<a href="/docs/zh/rerank-with-xgboost.md">Rerank 中使用 XGBoost</a> 对 QueryNode 上的表格特征进行评分。</li>
<li>在《<a href="/docs/zh/choose-between-function-chain-and-rerank-functions.md">在函数链与 Rerank 函数之间进行选择</a>》中比较各种方法并转换现有的排序器。</li>
<li>请查阅《<a href="/docs/zh/function-chain-reference.md">Function Chain 参考指南</a>》，了解所有受支持的阶段、操作符（<code translate="no">merge</code> 、<code translate="no">map</code> 、<code translate="no">sort</code> 、<code translate="no">limit</code> ）、内置表达式（<code translate="no">decay</code> 、<code translate="no">num_combine</code> 、<code translate="no">round_decimal</code> 、<code translate="no">rerank_model</code> 、<code translate="no">xgboost</code> ）、最低版本要求以及兼容性规则。</li>
</ul>
