---
id: configure_function.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure function for Milvus.
---

# function-related Configurations

Any configuration related to functions

## `function.model.requestTimeout`

<table id="function.model.requestTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Global timeout for external model requests, e.g. 30s. Function param timeout_ms overrides it.      </td>
      <td>30s</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.azure_openai.credential`

<table id="function.textEmbedding.providers.azure_openai.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.azure_openai.enable`

<table id="function.textEmbedding.providers.azure_openai.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable azure openai model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.azure_openai.resource_name`

<table id="function.textEmbedding.providers.azure_openai.resource_name">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your azure openai resource name      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.azure_openai.url`

<table id="function.textEmbedding.providers.azure_openai.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your azure openai embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.bedrock.credential`

<table id="function.textEmbedding.providers.bedrock.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.bedrock.enable`

<table id="function.textEmbedding.providers.bedrock.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable bedrock model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.cohere.credential`

<table id="function.textEmbedding.providers.cohere.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.cohere.enable`

<table id="function.textEmbedding.providers.cohere.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable cohere model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.cohere.url`

<table id="function.textEmbedding.providers.cohere.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your cohere embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.dashscope.credential`

<table id="function.textEmbedding.providers.dashscope.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.dashscope.enable`

<table id="function.textEmbedding.providers.dashscope.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable dashscope model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.dashscope.url`

<table id="function.textEmbedding.providers.dashscope.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your dashscope embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.gemini.credential`

<table id="function.textEmbedding.providers.gemini.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the credential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.gemini.enable`

<table id="function.textEmbedding.providers.gemini.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable Gemini model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.gemini.url`

<table id="function.textEmbedding.providers.gemini.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your Gemini embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.huggingface.credential`

<table id="function.textEmbedding.providers.huggingface.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the credential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.huggingface.enable`

<table id="function.textEmbedding.providers.huggingface.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable Hugging Face text embedding service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.huggingface.url`

<table id="function.textEmbedding.providers.huggingface.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your Hugging Face Inference Providers router URL, default is https://router.huggingface.co      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.openai.credential`

<table id="function.textEmbedding.providers.openai.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.openai.enable`

<table id="function.textEmbedding.providers.openai.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable openai model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.openai.url`

<table id="function.textEmbedding.providers.openai.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your openai embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.siliconflow.credential`

<table id="function.textEmbedding.providers.siliconflow.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.siliconflow.enable`

<table id="function.textEmbedding.providers.siliconflow.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable siliconflow model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.siliconflow.url`

<table id="function.textEmbedding.providers.siliconflow.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your siliconflow embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.tei.credential`

<table id="function.textEmbedding.providers.tei.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.tei.enable`

<table id="function.textEmbedding.providers.tei.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable TEI model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.vertexai.credential`

<table id="function.textEmbedding.providers.vertexai.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.vertexai.enable`

<table id="function.textEmbedding.providers.vertexai.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable vertexai model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.vertexai.url`

<table id="function.textEmbedding.providers.vertexai.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your VertexAI embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.voyageai.credential`

<table id="function.textEmbedding.providers.voyageai.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.voyageai.enable`

<table id="function.textEmbedding.providers.voyageai.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable voyageai model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.voyageai.url`

<table id="function.textEmbedding.providers.voyageai.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your voyageai embedding url, Default is the official embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.yc.credential`

<table id="function.textEmbedding.providers.yc.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the credential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.yc.enable`

<table id="function.textEmbedding.providers.yc.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable Yandex Cloud model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.textEmbedding.providers.yc.url`

<table id="function.textEmbedding.providers.yc.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your Yandex Cloud text embedding url, Default is the official text embedding url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.cohere.credential`

<table id="function.rerank.model.providers.cohere.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.cohere.enable`

<table id="function.rerank.model.providers.cohere.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable cohere model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.cohere.url`

<table id="function.rerank.model.providers.cohere.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your cohere rerank url, Default is the official rerank url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.huggingface.credential`

<table id="function.rerank.model.providers.huggingface.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the credential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.huggingface.enable`

<table id="function.rerank.model.providers.huggingface.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable Hugging Face rerank service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.huggingface.url`

<table id="function.rerank.model.providers.huggingface.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your Hugging Face Inference Providers router URL, default is https://router.huggingface.co      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.siliconflow.credential`

<table id="function.rerank.model.providers.siliconflow.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.siliconflow.enable`

<table id="function.rerank.model.providers.siliconflow.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable siliconflow model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.siliconflow.url`

<table id="function.rerank.model.providers.siliconflow.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your siliconflow rerank url, Default is the official rerank url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.tei.credential`

<table id="function.rerank.model.providers.tei.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.tei.enable`

<table id="function.rerank.model.providers.tei.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable TEI rerank service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.vllm.credential`

<table id="function.rerank.model.providers.vllm.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.vllm.enable`

<table id="function.rerank.model.providers.vllm.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable vllm rerank service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.voyageai.credential`

<table id="function.rerank.model.providers.voyageai.credential">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name in the crendential configuration item      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.voyageai.enable`

<table id="function.rerank.model.providers.voyageai.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable voyageai model service      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `function.rerank.model.providers.voyageai.url`

<table id="function.rerank.model.providers.voyageai.url">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your voyageai rerank url, Default is the official rerank url      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.analyzer.local_resource_path`

<table id="function.analyzer.local_resource_path">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Admission directory for new or changed analyzer dictionaries. Empty uses localStorage.path/analyzer. Existing schemas retain their paths; new reads reject symbolic links. Restart required.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `function.analyzer.max_dict_size`

<table id="function.analyzer.max_dict_size">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum dictionary bytes for new or changed analyzers and inline requests. Existing schemas are not rechecked. Must be positive; restart required.      </td>
      <td>67108864</td>
    </tr>
  </tbody>
</table>


## `function.analyzer.concurrency_per_cpu_core`

<table id="function.analyzer.concurrency_per_cpu_core">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The concurrency per cpu core for analyzer, pipeline not included      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>


## `function.analyzer.runner_concurrency`

<table id="function.analyzer.runner_concurrency">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The concurrency for each function runner to tokenize text      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>


