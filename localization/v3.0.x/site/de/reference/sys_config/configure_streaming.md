---
id: configure_streaming.md
related_key: configure
group: system_configuration.md
summary: 'Erfahren Sie, wie Sie das Streaming für Milvus konfigurieren.'
---
<h1 id="streaming-related-Configurations" class="common-anchor-header">Konfigurationen im Zusammenhang mit Streaming<button data-href="#streaming-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>Alle Konfigurationen im Zusammenhang mit dem Streaming-Dienst.</p>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das Intervall für die Auslösung der Balance-Aufgabe im Hintergrund, standardmäßig 1 Minute.</li>      
        <li>Es ist zulässig, diesen Wert als Zeitangabe in Form einer Zeichenfolge anzugeben, z. B. „30s“ oder „1m30s“ (siehe time.ParseDuration)</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das anfängliche Intervall für den Backoff des Balance-Task-Triggers, standardmäßig 10 ms.</li>      
        <li>Es ist zulässig, diesen Wert als Zeitangabe in Form einer Zeichenkette festzulegen, z. B. 30s oder 1m30s (siehe time.ParseDuration)</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Der Multiplikator für die Auslöseverzögerung der Balance-Aufgabe; standardmäßig 2      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das maximale Intervall für die Auslöseverzögerung der Ausgleichsaufgabe, standardmäßig 5 s.</li>      
        <li>Es ist zulässig, diesen Wert als Zeitangabe in Form einer Zeichenkette festzulegen, z. B. 30s oder 1m30s (siehe time.ParseDuration)</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das Timeout für den Wal-Balancer-Vorgang beträgt standardmäßig 30 Minuten.</li>      
        <li>Wenn der Vorgang diese Zeitüberschreitung überschreitet, wird er abgebrochen.</li>      </td>
      <td>30m</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die Wartezeit, bevor die pchannels eines Streaming-Knotens, der die Sitzungsansicht verlassen hat, einem anderen Streaming-Knoten zugewiesen werden; standardmäßig 5 s.</li>      
        <li>Es ist zulässig, diesen Wert als Zeitangabe in Form einer Zeichenkette festzulegen, z. B. 30s oder 1m30s; siehe time.ParseDuration</li>      
        <li>Dies gibt dem alten Streaming-Knoten Zeit zum Beenden, bevor ein anderer Streaming-Knoten in dieselbe WAL schreibt.</li>      
        <li>Dies verringert die Wahrscheinlichkeit, dass zwei Schreibvorgänge gleichzeitig auf ein und dieselbe WAL erfolgen, schließt dies jedoch nicht vollständig aus. Der Wert 0 deaktiviert die Wartezeit.</li>      </td>
      <td>5s</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Der Multiplikator für das Backoff beim Auslösen von Balance-Aufgaben, standardmäßig 2      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Gibt an, ob eine Neugewichtung zulässig ist; standardmäßig „true“.</li>      
        <li>Wenn die Neugewichtung nicht zulässig ist, wird nur die Wiederherstellung verlorener WALs ausgeführt; die Neugewichtung (Verschieben eines pChannels von einem Knoten zu einem anderen) wird übersprungen.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Das maximale Intervall für die Neugewichtung jedes WALs; standardmäßig 5 Minuten.      </td>
      <td>5m</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Der Schwellenwert für die Wiederherstellungsverzögerung bei der Neugewichtung; standardmäßig 1 s.</li>      
        <li>Wenn die Wiederherstellungsverzögerung diesen Schwellenwert überschreitet, ist die Neugewichtung des aktuellen pchannel nicht zulässig.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das Gewicht der Anzahl der pChannels in der vchannelFair-Ausgleichsrichtlinie;</li>      
        <li>wird die Anzahl der pChannels umso gleichmäßiger verteilt, je größer das Gewicht ist; Standardwert ist 0,4</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die Gewichtung der Anzahl der vChannels in der vchannelFair-Ausgleichsrichtlinie:</li>      
        <li>je größer das Gewicht ist, desto gleichmäßiger wird die Anzahl der vChannels verteilt; Standardwert ist 0,3</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die Gewichtung der Affinität in der vchannelFair-Ausgleichsrichtlinie:</li>      
        <li>Je weniger VChannels zwischen zwei PChannels zur selben Collection gehören, desto höher ist die Affinität;</li>      
        <li>wird der VChannel einer Collection umso gleichmäßiger verteilt, je größer die Gewichtung ist; Standardwert ist 0,01</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die Toleranz der „vchannelFair“-Ausgleichsrichtlinie; wenn die Punktzahl eines Ausgleichsergebnisses unter der Toleranz liegt,</li>      
        <li>wird das Ausgleichsergebnis ignoriert; je niedriger die Toleranz, desto empfindlicher der Ausgleich; Standardwert: 0,01</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Gibt an, wie viele pChannels als Batch für die Neugewichtung berücksichtigt werden.</li>      
        <li>je größer der Schritt, desto aggressiver und genauer die Neugewichtung;</li>      
        <li>er bestimmt außerdem die Tiefe der „Depth-First“-Suchmethode, die verwendet wird, um das beste Ausgleichsergebnis zu finden; Standardwert ist 3</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Das Parallelitätsverhältnis basierend auf der Anzahl der CPUs für den WAL-Broadcaster; Standardwert: 4.      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Das Standard-Keepalive-Timeout für WAL-Transaktionen, standardmäßig 10 s      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximale Anzahl der pro WAL aufbewahrten Einträge in den Caches für erfolgreiche und abgelaufene Transaktionen; der Wert Null deaktiviert die Aufbewahrung.      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximale Aufbewahrungsdauer für Transaktionsergebnisse relativ zum WAL-TimeTick; eine Kapazitätsfreigabe kann dieses Zeitfenster verkürzen.      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Die Kapazität des Write-Ahead-Puffers jedes WAL, standardmäßig 64 M      </td>
      <td>64 M</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Die Keepalive-Dauer für Einträge im Write-Ahead-Puffer jeder WAL; standardmäßig 30 s      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die Pufferlänge (Anzahl der ausstehenden Nachrichten) des Read-Ahead-Puffers jedes WAL-Scanners kann verwendet werden; standardmäßig beträgt sie 128.</li>      
        <li>Ein höherer Wert erhöht den Durchsatz bei der Verarbeitung von WAL-Nachrichten, führt jedoch zu einer höheren Speicherauslastung.</li>      
        <li>Verwenden Sie den zugrunde liegenden WAL-Standardwert, wenn 0 angegeben wird.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Der Schwellenwert für das Slow-Log, standardmäßig 1 s. </li>      
        <li>Wenn die WAL-Implementierung „woodpecker“ ist, beträgt der Mindestschwellenwert 3 s</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Der Schwellenwert für die Speicherauslastung eines Streaming-Knotens.</li>      
        <li>Wenn die Speicherauslastung diesen Schwellenwert überschreitet, versucht der Knoten, eine Flush-Aktion auszulösen, um die Gesamtgröße des wachsenden Segments auf „growingSegmentBytesLwmThreshold“ zu reduzieren.</li>      
        <li>Der Wert sollte im Bereich von (0, 1) liegen; der Standardwert ist 0,6.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Der Höchstwert der Gesamtbytezahl des wachsenden Segments für einen Streaming-Knoten;</li>      
        <li>Wenn die Gesamtanzahl der Bytes des wachsenden Segments diesen Schwellenwert überschreitet,</li>      
        <li>wird ein Flush-Vorgang ausgelöst, um die Gesamtanzahl der Bytes des wachsenden Segments auf den Wert „growingSegmentBytesLwmThreshold“ (standardmäßig 0,2) zu reduzieren</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Der untere Schwellenwert für die Gesamtanzahl an Bytes des wachsenden Segments für einen Streaming-Knoten;</li>      
        <li>Der Leerungsprozess für wachsende Segmente versucht, Teile des wachsenden Segments in den versiegelten Bereich zu verschieben </li>      
        <li>, bis die Gesamtanzahl der Bytes des wachsenden Segments unter diesem Schwellenwert liegt, der standardmäßig auf 0,1 festgelegt ist.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die maximale Lebensdauer des l0-Segments, standardmäßig 10 Minuten.</li>      
        <li>Ist das l0-Segment älter als diese Zeit, wird es geleert.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die maximale Zeilenzahl des l0-Segments, standardmäßig 500.000.</li>      
        <li>Wenn die Zeilenzahl des L0-Segments größer als diese Zahl ist, wird es geleert.</li>      </td>
      <td>500.000</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die maximale Größe des L0-Segments beträgt standardmäßig 32 MB.</li>      
        <li>Wenn die Binärgröße des L0-Segments größer als diese Größe ist, wird es geleert.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das Intervall für die Speicherung der Wiederherstellungsinformationen, standardmäßig 10 s. </li>      
        <li>In jedem Intervall wird versucht, die Wiederherstellungsinformationen von WAL dauerhaft zu speichern, und der Checkpoint von WAL kann vorverlegt werden.</li>      
        <li>Derzeit wirkt sich dies nur auf die Wiederherstellung der WAL aus, nicht jedoch auf die Wiederherstellung von Daten, die in den Objektspeicher geschrieben wurden</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Die maximale Anzahl an „Dirty Messages“ für die WAL-Wiederherstellung, standardmäßig 100.</li>      
        <li>Wenn die Anzahl der „dirty messages“ in den WAL-Wiederherstellungsinformationen diesen Wert überschreitet, werden sie sofort gespeichert, </li>      
        <li>ohne auf das Persistenzintervall zu warten.</li>      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Das Zeitlimit für das ordnungsgemäße Schließen bei der WAL-Wiederherstellung, standardmäßig 3 s.</li>      
        <li>Wenn die WAL gerade geschlossen wird, versucht das Wiederherstellungsmodul, die Wiederherstellungsinformationen für die WAL zu speichern, um den nächsten Wiederherstellungsvorgang zu beschleunigen.</li>      
        <li>Wenn dieser Speichervorgang dieses Zeitlimit überschreitet, wird das WAL-Wiederherstellungsmodul sofort geschlossen.</li>      </td>
      <td>3s</td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Die Kapazität der Warteschlange für ausstehende Nachrichten für jeden Replikationsstrom-Client.      </td>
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
      <th class="width80">Beschreibung</th>
      <th class="width20">Standardwert</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Die maximale Größe (in Byte) der Warteschlange für ausstehende Nachrichten für jeden Replikationsstrom-Client. Der Standardwert beträgt 128 MB.      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>
