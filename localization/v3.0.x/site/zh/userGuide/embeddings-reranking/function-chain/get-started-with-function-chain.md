---
id: get-started-with-function-chain.md
title: Function Chain 入门指南Compatible with Milvus 3.0.0+
summary: 构建并运行一个端到端的 L2 函数链，该函数链结合了向量相似度、时效性和流行度，用于对搜索结果进行重新排序。
beta: Milvus 3.0.0+
---
<h1 id="Get-Started-with-Function-Chain" class="common-anchor-header">Function Chain 入门指南<span class="beta-tag" style="background-color:rgb(0, 179, 255);color:white" translate="no">Compatible with Milvus 3.0.0+</span><button data-href="#Get-Started-with-Function-Chain" class="anchor-icon" translate="no">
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
    </button></h1><p>假设您正在构建一个文章搜索系统，该系统应在保证语义相关性的同时，优先展示最新和最热门的文章。向量搜索会提供初始候选结果和相似度评分，而该集合还存储了每篇文章的发布时间（位于<code translate="no">published_at</code> ）以及预先计算的、数值越高越好的人气评分（位于<code translate="no">popularity</code> ）。</p>
<p>在本教程中，您将创建一个包含五篇文章的 Collection，运行基准向量搜索以观察纯相似度排序，然后应用一个 L2 函数链：该函数链从<code translate="no">published_at</code> 中提取时效性，将时效性和热门度与向量相似度相结合，并返回重新排序后的前三篇文章。</p>
<h2 id="Prerequisites" class="common-anchor-header">先决条件<button data-href="#Prerequisites" class="anchor-icon" translate="no">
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
    </button></h2><p>开始之前，请准备以下环境：</p>
<ul>
<li>一个正在运行的 Milvus 实例（可通过<code translate="no">http://localhost:19530</code> 访问）。</li>
<li>Milvus 客户端 SDK：</li>
</ul>
<pre><code translate="no" class="language-bash">python -m pip install -U pymilvus
<button class="copy-code-btn"></button></code></pre>
<h2 id="Prepare-the-sample-collection" class="common-anchor-header">准备示例Collection<button data-href="#Prepare-the-sample-collection" class="anchor-icon" translate="no">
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
    </button></h2><p>连接到 Milvus 并创建一个名为<code translate="no">function_chain_quickstart</code> 的可丢弃 Collection。若需保留同名现有 Collection，请将<code translate="no">collection_name</code> 重命名：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime, timedelta, timezone

<span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> DataType, MilvusClient

client = MilvusClient(
    uri=<span class="hljs-string">&quot;http://localhost:19530&quot;</span>,
    token=<span class="hljs-string">&quot;root:Milvus&quot;</span>,
)
collection_name = <span class="hljs-string">&quot;function_chain_quickstart&quot;</span>

<span class="hljs-keyword">if</span> client.has_collection(collection_name):
    client.drop_collection(collection_name)

schema = client.create_schema(
    auto_id=<span class="hljs-literal">False</span>,
    enable_dynamic_field=<span class="hljs-literal">False</span>,
)
schema.add_field(<span class="hljs-string">&quot;id&quot;</span>, DataType.INT64, is_primary=<span class="hljs-literal">True</span>)
schema.add_field(<span class="hljs-string">&quot;title&quot;</span>, DataType.VARCHAR, max_length=<span class="hljs-number">256</span>)
schema.add_field(<span class="hljs-string">&quot;published_at&quot;</span>, DataType.TIMESTAMPTZ)
schema.add_field(<span class="hljs-string">&quot;popularity&quot;</span>, DataType.FLOAT)
schema.add_field(<span class="hljs-string">&quot;embedding&quot;</span>, DataType.FLOAT_VECTOR, dim=<span class="hljs-number">2</span>)

index_params = client.prepare_index_params()
index_params.add_index(
    field_name=<span class="hljs-string">&quot;embedding&quot;</span>,
    index_type=<span class="hljs-string">&quot;FLAT&quot;</span>,
    metric_type=<span class="hljs-string">&quot;COSINE&quot;</span>,
)

client.create_collection(
    collection_name=collection_name,
    schema=schema,
    index_params=index_params,
    consistency_level=<span class="hljs-string">&quot;Strong&quot;</span>,
)
<button class="copy-code-btn"></button></code></pre>
<p>插入五篇锚定于固定参考时间戳（<code translate="no">2026-01-01T00:00:00Z</code> ）的示例文章，以便每次运行时都能重现新鲜度评分和排序结果。<code translate="no">published_at</code> 提供用于计算新鲜度的时间戳，而<code translate="no">popularity</code> 提供已归一化至<code translate="no">[0, 1]</code> 的预计算评分：</p>
<pre><code translate="no" class="language-python">REFERENCE_TIME = datetime(<span class="hljs-number">2026</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>, tzinfo=timezone.utc)


<span class="hljs-keyword">def</span> <span class="hljs-title function_">iso_timestamp</span>(<span class="hljs-params">days_ago: <span class="hljs-built_in">int</span></span>) -&gt; <span class="hljs-built_in">str</span>:
    timestamp = REFERENCE_TIME - timedelta(days=days_ago)
    <span class="hljs-keyword">return</span> timestamp.isoformat().replace(<span class="hljs-string">&quot;+00:00&quot;</span>, <span class="hljs-string">&quot;Z&quot;</span>)


articles = [
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">101</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Vector search basics&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">60</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.20</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">102</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Function chain quickstart&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.90</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.995</span>, <span class="hljs-number">0.1</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">103</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Ranking with multiple signals&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">30</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.80</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.98</span>, <span class="hljs-number">0.2</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">104</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Production vector search&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">10</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.95</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.8</span>, <span class="hljs-number">0.6</span>],
    },
    {
        <span class="hljs-string">&quot;id&quot;</span>: <span class="hljs-number">105</span>,
        <span class="hljs-string">&quot;title&quot;</span>: <span class="hljs-string">&quot;Schema design patterns&quot;</span>,
        <span class="hljs-string">&quot;published_at&quot;</span>: iso_timestamp(<span class="hljs-number">0</span>),
        <span class="hljs-string">&quot;popularity&quot;</span>: <span class="hljs-number">0.30</span>,
        <span class="hljs-string">&quot;embedding&quot;</span>: [<span class="hljs-number">0.6</span>, <span class="hljs-number">0.8</span>],
    },
]

insert_result = client.insert(
    collection_name=collection_name,
    data=articles,
)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;insert_count=<span class="hljs-subst">{insert_result[<span class="hljs-string">&#x27;insert_count&#x27;</span>]}</span>&quot;</span>)

client.load_collection(collection_name=collection_name)
<button class="copy-code-btn"></button></code></pre>
<p>确认所有五个实体均已插入：</p>
<pre><code translate="no" class="language-plaintext">insert_count=5
<button class="copy-code-btn"></button></code></pre>
<h2 id="Run-a-baseline-search" class="common-anchor-header">运行基准搜索<button data-href="#Run-a-baseline-search" class="anchor-icon" translate="no">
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
    </button></h2><p>在应用函数链之前，检索仅按<code translate="no">COSINE</code> 相似度排序的全部五篇文章：</p>
<pre><code translate="no" class="language-python">search_params = {
    <span class="hljs-string">&quot;metric_type&quot;</span>: <span class="hljs-string">&quot;COSINE&quot;</span>,
    <span class="hljs-string">&quot;params&quot;</span>: {},
}

baseline = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> baseline[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>基线搜索返回结果：</p>
<pre><code translate="no" class="language-plaintext">101 1.0000 Vector search basics
102 0.9950 Function chain quickstart
103 0.9798 Ranking with multiple signals
104 0.8000 Production vector search
105 0.6000 Schema design patterns
<button class="copy-code-btn"></button></code></pre>
<p>ID<code translate="no">101</code> 排名第一，因为其嵌入向量与查询向量完全匹配——尽管该文章已发布 60 天且流行度评分较低（<code translate="no">0.20</code> ），而 ID<code translate="no">102</code> 的相似度几乎相当（<code translate="no">0.9950</code> ），发布于<code translate="no">REFERENCE_TIME</code> ，且流行度明显更高（<code translate="no">0.90</code> ）。</p>
<h2 id="Define-and-run-the-L2-function-chain" class="common-anchor-header">定义并运行 L2 函数链<button data-href="#Define-and-run-the-L2-function-chain" class="anchor-icon" translate="no">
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
    </button></h2><p>构建一个<code translate="no">L2_RERANK</code> 链（为将L2与L0和L1进行比较，请参阅<a href="/docs/zh/function-chain-overview.md">《函数链概述》</a>），该链从<code translate="no">published_at</code> 计算新鲜度评分，整合<code translate="no">$score</code> 、<code translate="no">freshness</code> 和<code translate="no">popularity</code> 的结果，根据重写后的<code translate="no">$score</code> 对候选文章进行排序，并保留排名前三的文章：</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">from</span> pymilvus <span class="hljs-keyword">import</span> FunctionChain, FunctionChainStage
<span class="hljs-keyword">from</span> pymilvus.function_chain <span class="hljs-keyword">import</span> col, fn

REFERENCE_TIME_US = <span class="hljs-built_in">int</span>(REFERENCE_TIME.timestamp() * <span class="hljs-number">1_000_000</span>)
DAY_US = <span class="hljs-built_in">int</span>(timedelta(days=<span class="hljs-number">1</span>).total_seconds() * <span class="hljs-number">1_000_000</span>)

<span class="highlighted-comment-line">multisignal_chain = (</span>
<span class="highlighted-comment-line">    FunctionChain(</span>
<span class="highlighted-comment-line">        FunctionChainStage.L2_RERANK,</span>
<span class="highlighted-comment-line">        name=<span class="hljs-string">&quot;multisignal_rerank&quot;</span>,</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;freshness&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.decay(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;published_at&quot;</span>),</span>
<span class="highlighted-comment-line">            function=<span class="hljs-string">&quot;exp&quot;</span>,</span>
<span class="highlighted-comment-line">            origin=REFERENCE_TIME_US,</span>
<span class="highlighted-comment-line">            scale=<span class="hljs-number">30</span> * DAY_US,</span>
<span class="highlighted-comment-line">            offset=<span class="hljs-number">0</span>,</span>
<span class="highlighted-comment-line">            decay=<span class="hljs-number">0.5</span>,</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .<span class="hljs-built_in">map</span>(</span>
<span class="highlighted-comment-line">        <span class="hljs-string">&quot;$score&quot;</span>,</span>
<span class="highlighted-comment-line">        fn.num_combine(</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;freshness&quot;</span>),</span>
<span class="highlighted-comment-line">            col(<span class="hljs-string">&quot;popularity&quot;</span>),</span>
<span class="highlighted-comment-line">            mode=<span class="hljs-string">&quot;weighted&quot;</span>,</span>
<span class="highlighted-comment-line">            weights=[<span class="hljs-number">0.7</span>, <span class="hljs-number">0.2</span>, <span class="hljs-number">0.1</span>],</span>
<span class="highlighted-comment-line">        ),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .sort(</span>
<span class="highlighted-comment-line">        col(<span class="hljs-string">&quot;$score&quot;</span>),</span>
<span class="highlighted-comment-line">        desc=<span class="hljs-literal">True</span>,</span>
<span class="highlighted-comment-line">        tie_break_col=col(<span class="hljs-string">&quot;$id&quot;</span>),</span>
<span class="highlighted-comment-line">    )</span>
<span class="highlighted-comment-line">    .limit(<span class="hljs-number">3</span>)</span>
<span class="highlighted-comment-line">)</span>
<button class="copy-code-btn"></button></code></pre>
<p>Milvus 按顺序执行这些操作符：</p>
<ol>
<li>第一个<code translate="no">map</code> 计算<code translate="no">published_at</code> （以纪元微秒为单位）的指数衰减，并将结果写入中间变量<code translate="no">freshness</code> 。发布在<code translate="no">REFERENCE_TIME</code> 上的文章将获得<code translate="no">1.0</code> ，且距离<code translate="no">REFERENCE_TIME</code> 每远 30 天，其得分就减半一次。</li>
<li>第二个<code translate="no">map</code> 计算<code translate="no">0.7 × $score + 0.2 × freshness + 0.1 × popularity</code> ，并将结果写回<code translate="no">$score</code> 。更新<code translate="no">$score</code> 会更改评分，但不会重新排序候选项。</li>
<li><code translate="no">sort</code> 按重写后的<code translate="no">$score</code> 降序对候选人进行排序，并使用<code translate="no">$id</code> 升序来打破平局。</li>
<li><code translate="no">limit(3)</code> 保留前三个候选人的原有顺序。</li>
</ol>
<p>有关所有操作符和表达式选项，请参阅《<a href="/docs/zh/function-chain-reference.md">函数链参考》</a>。</p>
<div class="alert note">
<blockquote>
<p>权重表达的是相对重要性，不会对输入进行归一化。在生产环境中合并信号之前，请确认每个信号使用相同的方向和可比的量级——特别是，<code translate="no">COSINE</code> 的分数并不保证落在<code translate="no">[0, 1]</code> 范围内。</p>
</blockquote>
</div>
<p>通过<code translate="no">function_chains</code> 将<code translate="no">multisignal_chain</code> 传递给同一搜索请求：</p>
<pre><code translate="no" class="language-python">results = client.search(
    collection_name=collection_name,
    data=[[<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>]],
    anns_field=<span class="hljs-string">&quot;embedding&quot;</span>,
    search_params=search_params,
    limit=<span class="hljs-number">5</span>,
    output_fields=[<span class="hljs-string">&quot;title&quot;</span>],
<span class="highlighted-wrapper-line">    function_chains=multisignal_chain,</span>
)

<span class="hljs-keyword">for</span> hit <span class="hljs-keyword">in</span> results[<span class="hljs-number">0</span>]:
    <span class="hljs-built_in">print</span>(hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, hit[<span class="hljs-string">&quot;entity&quot;</span>][<span class="hljs-string">&quot;title&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>重新排序后的搜索结果如下：</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 Function chain quickstart
103 0.8659 Ranking with multiple signals
104 0.8137 Production vector search
<button class="copy-code-btn"></button></code></pre>
<h2 id="Compare-the-results" class="common-anchor-header">比较结果<button data-href="#Compare-the-results" class="anchor-icon" translate="no">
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
    </button></h2><p>该函数链会更新候选结果的评分、调整排序顺序，并将响应结果精简为三个结果：</p>
<table>
<thead>
<tr><th style="text-align:left">Rank</th><th style="text-align:left">未使用函数链时</th><th style="text-align:left">得分</th><th style="text-align:left">使用函数链后</th><th style="text-align:left">得分</th></tr>
</thead>
<tbody>
<tr><td style="text-align:left">1</td><td style="text-align:left">ID<code translate="no">101</code></td><td style="text-align:left">1.0000</td><td style="text-align:left">ID<code translate="no">102</code></td><td style="text-align:left">0.9865</td></tr>
<tr><td style="text-align:left">2</td><td style="text-align:left">ID<code translate="no">102</code></td><td style="text-align:left">0.9950</td><td style="text-align:left">ID<code translate="no">103</code></td><td style="text-align:left">0.8659</td></tr>
<tr><td style="text-align:left">3</td><td style="text-align:left">ID<code translate="no">103</code></td><td style="text-align:left">0.9798</td><td style="text-align:left">ID<code translate="no">104</code></td><td style="text-align:left">0.8137</td></tr>
<tr><td style="text-align:left">4</td><td style="text-align:left">ID<code translate="no">104</code></td><td style="text-align:left">0.8000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
<tr><td style="text-align:left">5</td><td style="text-align:left">ID<code translate="no">105</code></td><td style="text-align:left">0.6000</td><td style="text-align:left">—</td><td style="text-align:left">—</td></tr>
</tbody>
</table>
<p>ID<code translate="no">102</code> 在新鲜度和流行度共同作用下，排名上升至第一位，其评分结果为<code translate="no">$score</code> 。ID<code translate="no">104</code> 跻身前三，而<code translate="no">limit(3)</code> 则剔除了剩余的候选项。</p>
<p>验证<code translate="no">output_fields=[&quot;title&quot;]</code> 是否独立于链条读取的字段来控制响应投影：</p>
<pre><code translate="no" class="language-python">first_hit = results[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

<span class="hljs-built_in">print</span>(first_hit[<span class="hljs-string">&quot;id&quot;</span>], <span class="hljs-string">f&#x27;<span class="hljs-subst">{first_hit[<span class="hljs-string">&quot;distance&quot;</span>]:<span class="hljs-number">.4</span>f}</span>&#x27;</span>, first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;published_at&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;popularity&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;freshness&quot;</span> <span class="hljs-keyword">in</span> first_hit[<span class="hljs-string">&quot;entity&quot;</span>])
<button class="copy-code-btn"></button></code></pre>
<p>检查结果证实，链的输入字段及其中间变量均未出现在<code translate="no">entity</code> 中：</p>
<pre><code translate="no" class="language-plaintext">102 0.9865 {&#x27;title&#x27;: &#x27;Function chain quickstart&#x27;}
False
False
False
<button class="copy-code-btn"></button></code></pre>
<h2 id="Clean-up" class="common-anchor-header">清理<button data-href="#Clean-up" class="anchor-icon" translate="no">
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
    </button></h2><p>完成本教程后，请删除样本 Collection：</p>
<pre><code translate="no" class="language-python">client.drop_collection(collection_name)
<button class="copy-code-btn"></button></code></pre>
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
<li><a href="/docs/zh/rerank-hybrid-search-with-function-chain.md">在“带函数链的混合搜索（Rerank Hybrid Search with Function Chain</a>）”中融合多向量召回，并应用融合后重新排序。</li>
<li><a href="/docs/zh/rerank-with-xgboost.md">在“使用 XGBoost 进行重新排序</a>”中，对 L0 层中的表格特征进行评分。</li>
<li>在《在<a href="/docs/zh/choose-between-function-chain-and-rerank-functions.md">函数链与重新排序函数之间进行选择</a>》中比较各种方法，并转换现有的排序器。</li>
<li>请查阅<a href="/docs/zh/function-chain-reference.md">“函数链参考”</a>以了解所有受支持的阶段（<code translate="no">L0_RERANK</code> 、<code translate="no">L1_RERANK</code> 、<code translate="no">L2_RERANK</code> ）、混合搜索（<code translate="no">merge</code> ）、内置表达式（<code translate="no">decay</code> 、<code translate="no">num_combine</code> 、<code translate="no">round_decimal</code> 、<code translate="no">rerank_model</code> 、<code translate="no">xgboost</code> ）以及兼容性规则。</li>
<li>请阅读《<a href="/docs/zh/function-chain-overview.md">函数链概述》</a>，以了解函数链如何在 QueryNodes 和 Proxy 之间运行。</li>
</ul>
