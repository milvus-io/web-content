---
id: configure_streaming.md
related_key: configure
group: system_configuration.md
summary: Descubre cómo configurar la transmisión en Milvus.
---
<h1 id="streaming-related-Configurations" class="common-anchor-header">Configuraciones relacionadas con el streaming<button data-href="#streaming-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>Cualquier configuración relacionada con el servicio de streaming.</p>
<h2 id="streamingwalBalancertriggerInterval" class="common-anchor-header"><code translate="no">streaming.walBalancer.triggerInterval</code><button data-href="#streamingwalBalancertriggerInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.triggerInterval">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El intervalo de activación de la tarea de balanceo en segundo plano; el valor por defecto es de 1 minuto.</li>      
        <li>Se puede establecer como una cadena de duración, como «30s» o «1m30s»; véase time.ParseDuration</li>      </td>
      <td>1m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbackoffInitialInterval" class="common-anchor-header"><code translate="no">streaming.walBalancer.backoffInitialInterval</code><button data-href="#streamingwalBalancerbackoffInitialInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.backoffInitialInterval">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El intervalo inicial de retardo de activación de la tarea de equilibrio; el valor predeterminado es de 10 ms.</li>      
        <li>Se puede configurar como una cadena de duración, como 30 s o 1 m 30 s; véase time.ParseDuration</li>      </td>
      <td>10 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbackoffMultiplier" class="common-anchor-header"><code translate="no">streaming.walBalancer.backoffMultiplier</code><button data-href="#streamingwalBalancerbackoffMultiplier" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.backoffMultiplier">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El multiplicador del retardo de activación de la tarea de equilibrio; el valor por defecto es 2      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbackoffMaxInterval" class="common-anchor-header"><code translate="no">streaming.walBalancer.backoffMaxInterval</code><button data-href="#streamingwalBalancerbackoffMaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.backoffMaxInterval">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El intervalo máximo de retardo del disparador de la tarea de equilibrio; el valor por defecto es 5 s.</li>      
        <li>Se puede establecer como una cadena de duración, como 30 s o 1 m 30 s; véase time.ParseDuration</li>      </td>
      <td>5 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalanceroperationTimeout" class="common-anchor-header"><code translate="no">streaming.walBalancer.operationTimeout</code><button data-href="#streamingwalBalanceroperationTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.operationTimeout">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El tiempo de espera de la operación del equilibrador de carga, 30 minutos por defecto.</li>      
        <li>Si la operación supera este tiempo de espera, se cancelará.</li>      </td>
      <td>30 m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancernodeLostGracePeriod" class="common-anchor-header"><code translate="no">streaming.walBalancer.nodeLostGracePeriod</code><button data-href="#streamingwalBalancernodeLostGracePeriod" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.nodeLostGracePeriod">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Tiempo de espera antes de asignar los pchannels de un nodo de streaming que ha salido de la vista de sesión a otro nodo de streaming; el valor por defecto es de 5 s.</li>      
        <li>Se puede establecer como una cadena de duración, como 30 s o 1 m 30 s; véase time.ParseDuration</li>      
        <li>Esto da tiempo al antiguo nodo de streaming para salir antes de que otro nodo de streaming escriba en el mismo WAL.</li>      
        <li>Reduce la probabilidad de que haya dos escritores en un mismo wal, pero no la descarta por completo. El valor 0 desactiva la espera.</li>      </td>
      <td>5 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyname" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.name</code><button data-href="#streamingwalBalancerbalancePolicyname" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.name">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El multiplicador del retardo de activación de la tarea de equilibrio; el valor predeterminado es 2      </td>
      <td>vchannelFair</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyallowRebalance" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.allowRebalance</code><button data-href="#streamingwalBalancerbalancePolicyallowRebalance" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.allowRebalance">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Indica si se permite el reequilibrio; el valor predeterminado es «true».</li>      
        <li>Si no se permite el reequilibrio, solo se ejecutará la recuperación de los wal perdidos; el reequilibrio (trasladar un pchannel de un nodo a otro) se omitirá.</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyminRebalanceIntervalThreshold" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.minRebalanceIntervalThreshold</code><button data-href="#streamingwalBalancerbalancePolicyminRebalanceIntervalThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.minRebalanceIntervalThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El intervalo máximo de reequilibrio para cada WAL; 5 m por defecto.      </td>
      <td>5 m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyallowRebalanceRecoveryLagThreshold" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.allowRebalanceRecoveryLagThreshold</code><button data-href="#streamingwalBalancerbalancePolicyallowRebalanceRecoveryLagThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.allowRebalanceRecoveryLagThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El umbral de retraso de recuperación para el reequilibrio; por defecto, 1 s.</li>      
        <li>Si el retraso de recuperación es superior a este umbral, no se permite el reequilibrio del canal p actual.</li>      </td>
      <td>1 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyvchannelFairpchannelWeight" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.vchannelFair.pchannelWeight</code><button data-href="#streamingwalBalancerbalancePolicyvchannelFairpchannelWeight" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.vchannelFair.pchannelWeight">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La ponderación del recuento de pchannel en la política de equilibrio vchannelFair;</li>      
        <li>cuanto mayor sea la ponderación, más uniformemente se distribuirá el recuento de pchannel; el valor por defecto es 0,4</li>      </td>
      <td>0,4</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyvchannelFairvchannelWeight" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.vchannelFair.vchannelWeight</code><button data-href="#streamingwalBalancerbalancePolicyvchannelFairvchannelWeight" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.vchannelFair.vchannelWeight">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La ponderación del recuento de vchannel en la política de equilibrio «vchannelFair»:</li>      
        <li>el recuento de vchannel se distribuirá de forma más uniforme si la ponderación es mayor; el valor por defecto es 0,3</li>      </td>
      <td>0,3</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyvchannelFairantiAffinityWeight" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.vchannelFair.antiAffinityWeight</code><button data-href="#streamingwalBalancerbalancePolicyvchannelFairantiAffinityWeight" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.vchannelFair.antiAffinityWeight">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La ponderación de la afinidad en la política de equilibrio «vchannelFair»:</li>      
        <li>cuantos menos VChannels pertenezcan a la misma colección entre dos PChannels, mayor será la afinidad,</li>      
        <li>el vchannel de una colección se distribuirá de forma más uniforme si la ponderación es mayor; el valor por defecto es 0,01</li>      </td>
      <td>0,01</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyvchannelFairrebalanceTolerance" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.vchannelFair.rebalanceTolerance</code><button data-href="#streamingwalBalancerbalancePolicyvchannelFairrebalanceTolerance" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.vchannelFair.rebalanceTolerance">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La tolerancia de la política de equilibrio «vchannelFair»; si la puntuación de dos resultados de equilibrio es inferior a la tolerancia,</li>      
        <li>el resultado del reequilibrio se ignorará; cuanto menor sea la tolerancia, más sensible será el reequilibrio; el valor por defecto es 0,01</li>      </td>
      <td>0,01</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBalancerbalancePolicyvchannelFairrebalanceMaxStep" class="common-anchor-header"><code translate="no">streaming.walBalancer.balancePolicy.vchannelFair.rebalanceMaxStep</code><button data-href="#streamingwalBalancerbalancePolicyvchannelFairrebalanceMaxStep" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBalancer.balancePolicy.vchannelFair.rebalanceMaxStep">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Indica cuántos pchannels se considerarán como un lote para el reequilibrio;</li>      
        <li>cuanto mayor sea el paso, más agresivo y preciso será el reequilibrio,</li>      
        <li>también determina la profundidad del método de búsqueda en profundidad que se utiliza para encontrar el mejor resultado de reequilibrio; el valor por defecto es 3</li>      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalBroadcasterconcurrencyRatio" class="common-anchor-header"><code translate="no">streaming.walBroadcaster.concurrencyRatio</code><button data-href="#streamingwalBroadcasterconcurrencyRatio" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walBroadcaster.concurrencyRatio">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        La relación de concurrencia basada en el número de CPU para el emisor de WAL; el valor predeterminado es 4.      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingtxndefaultKeepaliveTimeout" class="common-anchor-header"><code translate="no">streaming.txn.defaultKeepaliveTimeout</code><button data-href="#streamingtxndefaultKeepaliveTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.txn.defaultKeepaliveTimeout">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Tiempo de espera predeterminado para el keepalive de la transacción WAL; el valor predeterminado es 10 s.      </td>
      <td>10 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingtxntombstoneMaxCount" class="common-anchor-header"><code translate="no">streaming.txn.tombstoneMaxCount</code><button data-href="#streamingtxntombstoneMaxCount" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.txn.tombstoneMaxCount">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Número máximo de entradas retenidas por WAL en cada una de las cachés de transacciones exitosas y caducadas; el valor cero desactiva la retención.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingtxntombstoneMaxLifetime" class="common-anchor-header"><code translate="no">streaming.txn.tombstoneMaxLifetime</code><button data-href="#streamingtxntombstoneMaxLifetime" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.txn.tombstoneMaxLifetime">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Retención máxima de resultados de transacciones en relación con el TimeTick del WAL; la expulsión por capacidad puede acortar este intervalo.      </td>
      <td>1 m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalWriteAheadBuffercapacity" class="common-anchor-header"><code translate="no">streaming.walWriteAheadBuffer.capacity</code><button data-href="#streamingwalWriteAheadBuffercapacity" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walWriteAheadBuffer.capacity">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Capacidad del búfer de escritura anticipada de cada WAL; 64 M por defecto      </td>
      <td>64m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalWriteAheadBufferkeepalive" class="common-anchor-header"><code translate="no">streaming.walWriteAheadBuffer.keepalive</code><button data-href="#streamingwalWriteAheadBufferkeepalive" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walWriteAheadBuffer.keepalive">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Duración del keepalive para las entradas del búfer de escritura anticipada de cada WAL; el valor predeterminado es 30 s.      </td>
      <td>30 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalReadAheadBufferlength" class="common-anchor-header"><code translate="no">streaming.walReadAheadBuffer.length</code><button data-href="#streamingwalReadAheadBufferlength" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walReadAheadBuffer.length">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La longitud del búfer (número de mensajes pendientes) del búfer de lectura anticipada de cada escáner WAL que se puede utilizar; el valor predeterminado es 128.</li>      
        <li>Un valor más alto aumentará el rendimiento en el manejo de mensajes WAL, pero supondrá un mayor consumo de memoria.</li>      
        <li>Si se especifica 0, se utilizará el valor por defecto subyacente de WAL.</li>      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingloggingappendSlowThreshold" class="common-anchor-header"><code translate="no">streaming.logging.appendSlowThreshold</code><button data-href="#streamingloggingappendSlowThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.logging.appendSlowThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El umbral del registro de lentitud, 1 s por defecto. </li>      
        <li>Si la implementación de wal es «woodpecker», el umbral mínimo es de 3 s</li>      </td>
      <td>1 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushmemoryThreshold" class="common-anchor-header"><code translate="no">streaming.flush.memoryThreshold</code><button data-href="#streamingflushmemoryThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.memoryThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El umbral de uso de memoria para un nodo de streaming;</li>      
        <li>Si el uso de memoria supera este umbral, el nodo intentará activar una acción de vaciado para reducir el total del segmento en crecimiento hasta el valor de `growingSegmentBytesLwmThreshold`,</li>      
        <li>el valor debe estar comprendido entre (0, 1); el valor por defecto es 0,6.</li>      </td>
      <td>0,6</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushgrowingSegmentBytesHwmThreshold" class="common-anchor-header"><code translate="no">streaming.flush.growingSegmentBytesHwmThreshold</code><button data-href="#streamingflushgrowingSegmentBytesHwmThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.growingSegmentBytesHwmThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El límite máximo del total de bytes del segmento en crecimiento para un nodo de streaming;</li>      
        <li>si el total de bytes del segmento en crecimiento supera este umbral,</li>      
        <li>se activará un proceso de vaciado para reducir el número total de bytes del segmento en crecimiento hasta el valor de growingSegmentBytesLwmThreshold, que por defecto es 0,2</li>      </td>
      <td>0,2</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushgrowingSegmentBytesLwmThreshold" class="common-anchor-header"><code translate="no">streaming.flush.growingSegmentBytesLwmThreshold</code><button data-href="#streamingflushgrowingSegmentBytesLwmThreshold" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.growingSegmentBytesLwmThreshold">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El umbral mínimo del total de bytes del segmento en crecimiento para un nodo de streaming;</li>      
        <li>el proceso de vaciado del segmento en crecimiento intentará vaciar parte de dicho segmento en el segmento sellado </li>      
        <li>hasta que el total de bytes del segmento en crecimiento sea inferior a este umbral, que por defecto es 0,1.</li>      </td>
      <td>0,1</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushl0maxLifetime" class="common-anchor-header"><code translate="no">streaming.flush.l0.maxLifetime</code><button data-href="#streamingflushl0maxLifetime" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.l0.maxLifetime">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>La vida útil máxima del segmento l0; por defecto, 10 minutos.</li>      
        <li>Si el segmento l0 tiene más antigüedad que este tiempo, se eliminará.</li>      </td>
      <td>10m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushl0maxRowNum" class="common-anchor-header"><code translate="no">streaming.flush.l0.maxRowNum</code><button data-href="#streamingflushl0maxRowNum" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.l0.maxRowNum">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Número máximo de filas del segmento l0; el valor predeterminado es 500 000.</li>      
        <li>Si el número de filas del segmento l0 es superior a este valor, se vaciará.</li>      </td>
      <td>500 000</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingflushl0maxSize" class="common-anchor-header"><code translate="no">streaming.flush.l0.maxSize</code><button data-href="#streamingflushl0maxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.flush.l0.maxSize">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El tamaño máximo del segmento l0, 32 m por defecto.</li>      
        <li>Si el tamaño binario del segmento l0 es mayor que este valor, se vaciará.</li>      </td>
      <td>32 m</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalRecoverypersistInterval" class="common-anchor-header"><code translate="no">streaming.walRecovery.persistInterval</code><button data-href="#streamingwalRecoverypersistInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walRecovery.persistInterval">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>El intervalo de persistencia de la información de recuperación; el valor predeterminado es de 10 s. </li>      
        <li>Cada vez que se complete este intervalo, se intentará conservar la información de recuperación de WAL y se podrá avanzar el punto de control de WAL.</li>      
        <li>Actualmente solo afecta a la recuperación del WAL, pero no a la recuperación de los datos volcados al almacenamiento de objetos</li>      </td>
      <td>10 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalRecoverymaxDirtyMessage" class="common-anchor-header"><code translate="no">streaming.walRecovery.maxDirtyMessage</code><button data-href="#streamingwalRecoverymaxDirtyMessage" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walRecovery.maxDirtyMessage">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Número máximo de mensajes sucios de la recuperación de WAL; el valor por defecto es 100.</li>      
        <li>Si hay más mensajes sucios que este recuento en la información de recuperación del WAL, se persistirán inmediatamente, </li>      
        <li>sin esperar al intervalo de persistencia.</li>      </td>
      <td>100</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingwalRecoverygracefulCloseTimeout" class="common-anchor-header"><code translate="no">streaming.walRecovery.gracefulCloseTimeout</code><button data-href="#streamingwalRecoverygracefulCloseTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.walRecovery.gracefulCloseTimeout">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Tiempo de espera para el cierre ordenado de la recuperación del WAL; el valor por defecto es 3 s.</li>      
        <li>Cuando el WAL está a punto de cerrarse, el módulo de recuperación intentará persistir la información de recuperación del WAL para agilizar la siguiente operación de recuperación.</li>      
        <li>Si dicha operación de persistencia supera este tiempo de espera, el módulo de recuperación del WAL se cerrará inmediatamente.</li>      </td>
      <td>3 s</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingreplicationpendingMessagesQueueLength" class="common-anchor-header"><code translate="no">streaming.replication.pendingMessagesQueueLength</code><button data-href="#streamingreplicationpendingMessagesQueueLength" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.replication.pendingMessagesQueueLength">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor por defecto</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        La capacidad de la cola de mensajes pendientes para cada cliente de flujo de replicación.      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>
<h2 id="streamingreplicationpendingMessagesQueueMaxSize" class="common-anchor-header"><code translate="no">streaming.replication.pendingMessagesQueueMaxSize</code><button data-href="#streamingreplicationpendingMessagesQueueMaxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="streaming.replication.pendingMessagesQueueMaxSize">
  <thead>
    <tr>
      <th class="width80">Descripción</th>
      <th class="width20">Valor predeterminado</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        El tamaño máximo (en bytes) de la cola de mensajes pendientes para cada cliente de flujo de replicación. El valor por defecto es 128 MB.      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>
