---
id: configure_function.md
related_key: configure
group: system_configuration.md
summary: Aprende a configurar funciones para Milvus.
---
<h1 id="function-related-Configurations" class="common-anchor-header">Configuraciones relacionadas con las funciones<button data-href="#function-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>Cualquier configuración relacionada con las funciones</p>
<h2 id="functionmodelrequestTimeout" class="common-anchor-header"><code translate="no">function.model.requestTimeout</code><button data-href="#functionmodelrequestTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.model.requestTimeout">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tiempo de espera global para solicitudes de modelos externos, p. ej., 30 s. El parámetro de función «timeout_ms» lo anula.      </td>
      <td>30 s</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersazureopenaicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.azure_openai.credential</code><button data-href="#functiontextEmbeddingprovidersazureopenaicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.azure_openai.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersazureopenaienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.azure_openai.enable</code><button data-href="#functiontextEmbeddingprovidersazureopenaienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.azure_openai.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelos de Azure OpenAI      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersazureopenairesourcename" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.azure_openai.resource_name</code><button data-href="#functiontextEmbeddingprovidersazureopenairesourcename" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.azure_openai.resource_name">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre de su recurso de Azure OpenAI      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersazureopenaiurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.azure_openai.url</code><button data-href="#functiontextEmbeddingprovidersazureopenaiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.azure_openai.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de Azure OpenAI; el valor por defecto es la URL de incrustación oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersbedrockcredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.bedrock.credential</code><button data-href="#functiontextEmbeddingprovidersbedrockcredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.bedrock.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersbedrockenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.bedrock.enable</code><button data-href="#functiontextEmbeddingprovidersbedrockenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.bedrock.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo Bedrock      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderscoherecredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.cohere.credential</code><button data-href="#functiontextEmbeddingproviderscoherecredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.cohere.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderscohereenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.cohere.enable</code><button data-href="#functiontextEmbeddingproviderscohereenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.cohere.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelo Cohere      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderscohereurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.cohere.url</code><button data-href="#functiontextEmbeddingproviderscohereurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.cohere.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de Cohere; el valor por defecto es la URL de incrustación oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersdashscopecredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.dashscope.credential</code><button data-href="#functiontextEmbeddingprovidersdashscopecredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.dashscope.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersdashscopeenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.dashscope.enable</code><button data-href="#functiontextEmbeddingprovidersdashscopeenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.dashscope.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelos de Dashscope      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersdashscopeurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.dashscope.url</code><button data-href="#functiontextEmbeddingprovidersdashscopeurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.dashscope.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de Dashscope; el valor por defecto es la URL de incrustación oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersgeminicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.gemini.credential</code><button data-href="#functiontextEmbeddingprovidersgeminicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.gemini.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersgeminienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.gemini.enable</code><button data-href="#functiontextEmbeddingprovidersgeminienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.gemini.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo Gemini      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersgeminiurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.gemini.url</code><button data-href="#functiontextEmbeddingprovidersgeminiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.gemini.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de Gemini; el valor por defecto es la URL de incrustación oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidershuggingfacecredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.huggingface.credential</code><button data-href="#functiontextEmbeddingprovidershuggingfacecredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.huggingface.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidershuggingfaceenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.huggingface.enable</code><button data-href="#functiontextEmbeddingprovidershuggingfaceenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.huggingface.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se desea habilitar el servicio de incrustación de texto de Hugging Face      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidershuggingfaceurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.huggingface.url</code><button data-href="#functiontextEmbeddingprovidershuggingfaceurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.huggingface.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        La URL del enrutador de tus proveedores de inferencia de Hugging Face; el valor por defecto es https://router.huggingface.co      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersopenaicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.openai.credential</code><button data-href="#functiontextEmbeddingprovidersopenaicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.openai.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersopenaienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.openai.enable</code><button data-href="#functiontextEmbeddingprovidersopenaienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.openai.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelos de OpenAI      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersopenaiurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.openai.url</code><button data-href="#functiontextEmbeddingprovidersopenaiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.openai.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de integración de OpenAI; el valor por defecto es la URL de integración oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderssiliconflowcredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.siliconflow.credential</code><button data-href="#functiontextEmbeddingproviderssiliconflowcredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.siliconflow.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderssiliconflowenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.siliconflow.enable</code><button data-href="#functiontextEmbeddingproviderssiliconflowenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.siliconflow.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelos de SiliconFlow      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingproviderssiliconflowurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.siliconflow.url</code><button data-href="#functiontextEmbeddingproviderssiliconflowurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.siliconflow.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de SiliconFlow; el valor por defecto es la URL de incrustación oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersteicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.tei.credential</code><button data-href="#functiontextEmbeddingprovidersteicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.tei.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersteienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.tei.enable</code><button data-href="#functiontextEmbeddingprovidersteienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.tei.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo TEI      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvertexaicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.vertexai.credential</code><button data-href="#functiontextEmbeddingprovidersvertexaicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.vertexai.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre del elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvertexaienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.vertexai.enable</code><button data-href="#functiontextEmbeddingprovidersvertexaienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.vertexai.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo vertexai      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvertexaiurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.vertexai.url</code><button data-href="#functiontextEmbeddingprovidersvertexaiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.vertexai.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de integración de VertexAI      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvoyageaicredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.voyageai.credential</code><button data-href="#functiontextEmbeddingprovidersvoyageaicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.voyageai.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvoyageaienable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.voyageai.enable</code><button data-href="#functiontextEmbeddingprovidersvoyageaienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.voyageai.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo voyageai      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersvoyageaiurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.voyageai.url</code><button data-href="#functiontextEmbeddingprovidersvoyageaiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.voyageai.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de integración de voyageai; el valor por defecto es la URL de integración oficial      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersyccredential" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.yc.credential</code><button data-href="#functiontextEmbeddingprovidersyccredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.yc.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersycenable" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.yc.enable</code><button data-href="#functiontextEmbeddingprovidersycenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.yc.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se desea habilitar el servicio de modelos de Yandex Cloud      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functiontextEmbeddingprovidersycurl" class="common-anchor-header"><code translate="no">function.textEmbedding.providers.yc.url</code><button data-href="#functiontextEmbeddingprovidersycurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.textEmbedding.providers.yc.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de incrustación de texto de Yandex Cloud; el valor por defecto es la URL oficial de incrustación de texto      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderscoherecredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.cohere.credential</code><button data-href="#functionrerankmodelproviderscoherecredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.cohere.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderscohereenable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.cohere.enable</code><button data-href="#functionrerankmodelproviderscohereenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.cohere.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelo Cohere      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderscohereurl" class="common-anchor-header"><code translate="no">function.rerank.model.providers.cohere.url</code><button data-href="#functionrerankmodelproviderscohereurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.cohere.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de reordenación de Cohere; el valor por defecto es la URL oficial de reordenación      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidershuggingfacecredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.huggingface.credential</code><button data-href="#functionrerankmodelprovidershuggingfacecredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.huggingface.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidershuggingfaceenable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.huggingface.enable</code><button data-href="#functionrerankmodelprovidershuggingfaceenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.huggingface.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se desea habilitar el servicio de reclasificación de Hugging Face      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidershuggingfaceurl" class="common-anchor-header"><code translate="no">function.rerank.model.providers.huggingface.url</code><button data-href="#functionrerankmodelprovidershuggingfaceurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.huggingface.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        La URL del enrutador de tus proveedores de inferencia de Hugging Face; el valor por defecto es https://router.huggingface.co      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderssiliconflowcredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.siliconflow.credential</code><button data-href="#functionrerankmodelproviderssiliconflowcredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.siliconflow.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderssiliconflowenable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.siliconflow.enable</code><button data-href="#functionrerankmodelproviderssiliconflowenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.siliconflow.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de modelos de SiliconFlow      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelproviderssiliconflowurl" class="common-anchor-header"><code translate="no">function.rerank.model.providers.siliconflow.url</code><button data-href="#functionrerankmodelproviderssiliconflowurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.siliconflow.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de reordenación de SiliconFlow; el valor por defecto es la URL oficial de reordenación      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersteicredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.tei.credential</code><button data-href="#functionrerankmodelprovidersteicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.tei.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersteienable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.tei.enable</code><button data-href="#functionrerankmodelprovidersteienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.tei.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de reclasificación de TEI      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersvllmcredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.vllm.credential</code><button data-href="#functionrerankmodelprovidersvllmcredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.vllm.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersvllmenable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.vllm.enable</code><button data-href="#functionrerankmodelprovidersvllmenable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.vllm.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio de reordenación de VLLM      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersvoyageaicredential" class="common-anchor-header"><code translate="no">function.rerank.model.providers.voyageai.credential</code><button data-href="#functionrerankmodelprovidersvoyageaicredential" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.voyageai.credential">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El nombre que figura en el elemento de configuración de credenciales      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersvoyageaienable" class="common-anchor-header"><code translate="no">function.rerank.model.providers.voyageai.enable</code><button data-href="#functionrerankmodelprovidersvoyageaienable" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.voyageai.enable">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Si se debe habilitar el servicio del modelo voyageai      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="functionrerankmodelprovidersvoyageaiurl" class="common-anchor-header"><code translate="no">function.rerank.model.providers.voyageai.url</code><button data-href="#functionrerankmodelprovidersvoyageaiurl" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.rerank.model.providers.voyageai.url">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tu URL de reordenación de voyageai; el valor por defecto es la URL oficial de reordenación      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionanalyzerlocalresourcepath" class="common-anchor-header"><code translate="no">function.analyzer.local_resource_path</code><button data-href="#functionanalyzerlocalresourcepath" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.analyzer.local_resource_path">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Directorio de admisión para diccionarios de analizadores nuevos o modificados. Si se deja vacío, se utiliza localStorage.path/analyzer. Los esquemas existentes conservan sus rutas; las nuevas lecturas rechazan los enlaces simbólicos. Es necesario reiniciar el servicio.      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="functionanalyzermaxdictsize" class="common-anchor-header"><code translate="no">function.analyzer.max_dict_size</code><button data-href="#functionanalyzermaxdictsize" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.analyzer.max_dict_size">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Número máximo de bytes del diccionario para analizadores nuevos o modificados y solicitudes en línea. Los esquemas existentes no se vuelven a comprobar. Debe ser un valor positivo; se requiere reinicio.      </td>
      <td>67108864</td>
    </tr>
  </tbody>
</table>
<h2 id="functionanalyzerconcurrencypercpucore" class="common-anchor-header"><code translate="no">function.analyzer.concurrency_per_cpu_core</code><button data-href="#functionanalyzerconcurrencypercpucore" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.analyzer.concurrency_per_cpu_core">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Concurrencia por núcleo de CPU para el analizador, sin incluir el pipeline      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>
<h2 id="functionanalyzerrunnerconcurrency" class="common-anchor-header"><code translate="no">function.analyzer.runner_concurrency</code><button data-href="#functionanalyzerrunnerconcurrency" class="anchor-icon" translate="no">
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
    </button></h2><table id="function.analyzer.runner_concurrency">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        La concurrencia de cada ejecutor de funciones para tokenizar texto      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>
