---
id: configure_woodpecker.md
related_key: configure
group: system_configuration.md
summary: Découvrez comment configurer Woodpecker pour Milvus.
---
<h1 id="woodpecker-related-Configurations" class="common-anchor-header">Configurations liées à Woodpecker<button data-href="#woodpecker-related-Configurations" class="anchor-icon" translate="no">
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
    </button></h1><p>Configuration associée à Woodpecker, utilisée pour gérer les journaux Milvus des opérations de mutation récentes, le journal de streaming de sortie, et pour fournir des fonctions de lecture et d'écriture séquentielles des journaux intégrés.</p>
<h2 id="woodpeckermetatype" class="common-anchor-header"><code translate="no">woodpecker.meta.type</code><button data-href="#woodpeckermetatype" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.meta.type">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Type du fournisseur de métadonnées. Actuellement, seul etcd est pris en charge.      </td>
      <td>etcd</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckermetaprefix" class="common-anchor-header"><code translate="no">woodpecker.meta.prefix</code><button data-href="#woodpeckermetaprefix" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.meta.prefix">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Préfixe du fournisseur de métadonnées, précédé de etcd.rootPath. La valeur par défaut est woodpecker. Ne s'applique qu'à un etcd ne contenant aucune métadonnée woodpecker préexistante sous l'ancien préfixe racine « woodpecker/ » ; si des métadonnées héritées sont détectées, l'ancien préfixe est réutilisé à des fins de compatibilité ascendante.      </td>
      <td>woodpecker</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendqueueSize" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.queueSize</code><button data-href="#woodpeckerclientsegmentAppendqueueSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.queueSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille de la file d'attente des messages en attente d'envoi pour chaque journal.      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxRetries" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxRetries</code><button data-href="#woodpeckerclientsegmentAppendmaxRetries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxRetries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de tentatives pour les opérations d’ajout de segments.      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxBatchEntries" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxBatchEntries</code><button data-href="#woodpeckerclientsegmentAppendmaxBatchEntries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxBatchEntries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Validation groupée côté client : nombre maximal d’ajouts consécutifs regroupés en une seule requête AddEntries. Fonctionnement opportuniste (ne regroupe que les opérations déjà mises en file d’attente, n’ajoute aucune latence en cas de faible charge). Définir sur 1 pour désactiver le regroupement.      </td>
      <td>1 000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendmaxBatchBytes" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.maxBatchBytes</code><button data-href="#woodpeckerclientsegmentAppendmaxBatchBytes" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.maxBatchBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale totale (en octets) de la charge utile d’un lot regroupé, par défaut 2 Mo. Un lot est clôturé dès qu’il atteint la valeur de maxBatchEntries ou que sa charge utile atteint la valeur de maxBatchBytes ; la première entrée est toujours prise en compte, de sorte qu’un lot peut dépasser la limite d’octets d’une entrée. Définir sur 0 pour supprimer la limite en octets (limitée uniquement par maxBatchEntries). Ignoré lorsque maxBatchEntries &lt;= 1.      </td>
      <td>2 000 000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentAppendsendTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentAppend.sendTimeout</code><button data-href="#woodpeckerclientsegmentAppendsendTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentAppend.sendTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai d’expiration pour l’ouverture d’un flux d’ajout et la réception des réponses mises en mémoire tampon provenant d’une réplique en mode service ; exclut l’accusé de réception de durabilité et la latence totale d’ajout. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>2 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxSize" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxSize</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale d’un segment.      </td>
      <td>256 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxInterval" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxInterval</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux segments ; la valeur par défaut est de 10 minutes.      </td>
      <td>10 m</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentRollingPolicymaxBlocks" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRollingPolicy.maxBlocks</code><button data-href="#woodpeckerclientsegmentRollingPolicymaxBlocks" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRollingPolicy.maxBlocks">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de blocs dans un segment      </td>
      <td>1 000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditormaxInterval" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.maxInterval</code><button data-href="#woodpeckerclientauditormaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.maxInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux opérations d'audit ; la valeur par défaut est de 10 secondes.      </td>
      <td>10 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditorcompactionAttemptTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.compactionAttemptTimeout</code><button data-href="#woodpeckerclientauditorcompactionAttemptTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.compactionAttemptTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Durée pendant laquelle ce client attend qu’un nœud Logstore réponde à une requête de compactage.</li>      
        <li>Cette valeur est transmise au nœud en tant que délai gRPC ; le nœud applique sa propre limite supérieure</li>      
        <li>(woodpecker.logstore.segmentCompactionPolicy.timeout) et c’est la plus courte des deux qui s’applique.</li>      
        <li>Augmentez-la en même temps que cette limite maximale : à elle seule, elle n’a aucun effet tant qu’elle reste supérieure à celle du nœud.</li>      </td>
      <td>330 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientauditorcompactionPassBudget" class="common-anchor-header"><code translate="no">woodpecker.client.auditor.compactionPassBudget</code><button data-href="#woodpeckerclientauditorcompactionPassBudget" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.auditor.compactionPassBudget">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Durée pendant laquelle un cycle d’audit continue de lancer des compactions. Il s’agit d’une date limite de début, et non d’un plafond pour le</li>      
        <li>cycle : une fois ce délai écoulé, aucun nouveau segment n’est lancé, mais celui déjà en cours se termine ; un cycle peut donc</li>      
        <li>dépasser ce délai d’un segment. Augmentez-la pour privilégier la rapidité des autres passes de l’auditeur</li>      
        <li>(troncature d’état, publication d’instantanés, nettoyage des orphelins) au profit du débit de compactage.</li>      </td>
      <td>60 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadenabled" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.enabled</code><button data-href="#woodpeckerclientdirectReadenabled" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indique si le client Woodpecker lit les segments scellés directement à partir du stockage d’objets en mode de stockage de service.      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadmaxBatchSize" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.maxBatchSize</code><button data-href="#woodpeckerclientdirectReadmaxBatchSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.maxBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale des lots pour les lectures directes à partir du stockage objet en mode de stockage de service.      </td>
      <td>16 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientdirectReadmaxFetchThreads" class="common-anchor-header"><code translate="no">woodpecker.client.directRead.maxFetchThreads</code><button data-href="#woodpeckerclientdirectReadmaxFetchThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.directRead.maxFetchThreads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de threads de récupération simultanés utilisés par les lectures directes de Woodpecker à partir du stockage objet.      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumselectNodesTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.selectNodesTimeout</code><button data-href="#woodpeckerclientquorumselectNodesTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.selectNodesTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai d’expiration pour un appel SelectNodes vers une graine en mode service ; l’expiration permet de tenter la graine suivante. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>2 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumBufferPools" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumBufferPools</code><button data-href="#woodpeckerclientquorumquorumBufferPools" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumBufferPools">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Pools de tampons de quorum : définissez des groupes de nœuds à des fins différentes</li>      
        <li>Exemple de configuration ci-dessous :</li>      
        <li>  - name: region1 # Nom du pool de région</li>      
        <li>    seeds : [n1,n2,n3] # Liste des adresses des nœuds de départ pour ce pool</li>      
        <li>  - name: region2 # Nom du pool de région</li>      
        <li>    seeds : [n4,n5,n6] # Liste des adresses des nœuds de départ pour ce pool</li>      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategyaffinityMode" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.affinityMode</code><button data-href="#woodpeckerclientquorumquorumSelectStrategyaffinityMode" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.affinityMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Mode d'affinité pour les règles de sélection des nœuds. Valeurs valides : [soft, hard]      </td>
      <td>soft</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategyreplicas" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.replicas</code><button data-href="#woodpeckerclientquorumquorumSelectStrategyreplicas" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.replicas">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre de répliques dans l'ensemble de quorum. Valeurs valides : [3, 5]      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategystrategy" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.strategy</code><button data-href="#woodpeckerclientquorumquorumSelectStrategystrategy" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.strategy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Stratégie de sélection des nœuds</li>      
        <li>Valeurs valides : [aléatoire, single-az-single-rg, single-az-multi-rg, multi-az-single-rg, multi-az-multi-rg, inter-régions, personnalisé]</li>      
        <li>random : les nœuds sont sélectionnés de manière aléatoire</li>      
        <li>single-az-single-rg : tous les nœuds se trouvent dans la même zone de disponibilité et le même groupe de ressources</li>      
        <li>single-az-multi-rg : même zone de disponibilité, plusieurs groupes de ressources</li>      
        <li>multi-az-single-rg : plusieurs zones de disponibilité, un seul groupe de ressources</li>      
        <li>multi-az-multi-rg : plusieurs zones de disponibilité et plusieurs groupes de ressources</li>      
        <li>cross-region : nœuds répartis dans différentes régions pour une durabilité maximale</li>      
        <li>custom : utilise les expressions personnalisées définies ci-dessous</li>      </td>
      <td>aléatoire</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientquorumquorumSelectStrategycustomPlacement" class="common-anchor-header"><code translate="no">woodpecker.client.quorum.quorumSelectStrategy.customPlacement</code><button data-href="#woodpeckerclientquorumquorumSelectStrategycustomPlacement" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.quorum.quorumSelectStrategy.customPlacement">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Expressions personnalisées pour la sélection des nœuds (utilisées uniquement lorsque la stratégie est « personnalisée »)</li>      
        <li>Exemple de configuration ci-dessous :</li>      
        <li>  - nom : replica-1</li>      
        <li>    région : « default-region-pool »</li>      
        <li>    az : « az-1 »</li>      
        <li>    groupe de ressources : « rg.* »</li>      
        <li>  - nom : replica-2</li>      
        <li>    région : « default-region-pool »</li>      
        <li>    zone : « az-2 »</li>      
        <li>    groupe de ressources : « rg.* »</li>      
        <li>  - nom : replica-3</li>      
        <li>    région : « default-region-pool »</li>      
        <li>    zone : « az.* »</li>      
        <li>    groupe de ressources : « rg.* »</li>      </td>
      <td></td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcdialTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.dialTimeout</code><button data-href="#woodpeckerclientgrpcdialTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.dialTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai d'expiration minimum des tentatives de connexion pour le client Woodpecker se connectant aux logstores. Indépendant des clients gRPC internes de Milvus. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>1 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffbaseDelay" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.baseDelay</code><button data-href="#woodpeckerclientgrpcconnectBackoffbaseDelay" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.baseDelay">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai initial entre deux tentatives de connexion infructueuses vers un magasin de journaux Woodpecker ; il ne s'agit pas d'un délai de réessai RPC. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>100 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffmultiplier" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.multiplier</code><button data-href="#woodpeckerclientgrpcconnectBackoffmultiplier" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.multiplier">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Multiplicateur de croissance pour le recul de connexion ; doit être un nombre fini et au moins égal à 1. Nécessite un redémarrage.      </td>
      <td>1,6</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffjitter" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.jitter</code><button data-href="#woodpeckerclientgrpcconnectBackoffjitter" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.jitter">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Fraction de gigue du délai de réessai de connexion, comprise entre 0 et 1. Nécessite un redémarrage.      </td>
      <td>0,2</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientgrpcconnectBackoffmaxDelay" class="common-anchor-header"><code translate="no">woodpecker.client.grpc.connectBackoff.maxDelay</code><button data-href="#woodpeckerclientgrpcconnectBackoffmaxDelay" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.grpc.connectBackoff.maxDelay">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai maximal de repli de connexion ; doit être au moins égal à baseDelay. Les paramètres de repli non valides conservent les valeurs par défaut de Woodpecker pour l'ensemble du groupe. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>3 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentReadactiveTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRead.activeTimeout</code><button data-href="#woodpeckerclientsegmentReadactiveTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRead.activeTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai d’expiration par lecture de réplique d’un segment actif en mode service. Une passe ayant expiré peut être réessayée avec settledTimeout. Ne doit pas dépasser settledTimeout ; les paires non valides conservent les valeurs par défaut de Woodpecker. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>3 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientsegmentReadsettledTimeout" class="common-anchor-header"><code translate="no">woodpecker.client.segmentRead.settledTimeout</code><button data-href="#woodpeckerclientsegmentReadsettledTimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.segmentRead.settledTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Délai d’expiration par lecture de réplique pour les autres segments et le stockage intégré, ainsi que pour le passage de réessai plus long des segments actifs. Ne s’applique pas aux lectures directes du stockage d’objets. Nécessite un redémarrage. Les valeurs de durée non positives conservent les valeurs par défaut de Woodpecker.      </td>
      <td>20 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerclientskipRangeRefreshInterval" class="common-anchor-header"><code translate="no">woodpecker.client.skipRangeRefreshInterval</code><button data-href="#woodpeckerclientskipRangeRefreshInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.client.skipRangeRefreshInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle minimum entre les actualisations en arrière-plan des plages de saut déclarées par l’opérateur lorsque des lecteurs bloqués en font la demande. Les lectures utilisent la copie mise en cache ; les ticks signalés par les lecteurs affectent également la propagation. Il ne s’agit pas d’une durée maximale de vie du cache. Nécessite un redémarrage. Les valeurs inférieures à 1 s conservent les valeurs par défaut de Woodpecker ; seules les secondes entières sont prises en compte.      </td>
      <td>10 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxInterval" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxInterval</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux opérations de synchronisation ; la valeur par défaut est de 200 millisecondes.      </td>
      <td>200 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxIntervalForLocalStorage" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxIntervalForLocalStorage</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxIntervalForLocalStorage" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxIntervalForLocalStorage">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux opérations de synchronisation avec le backend de stockage local ; la valeur par défaut est de 10 millisecondes.      </td>
      <td>10 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxIntervalForService" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxIntervalForService</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxIntervalForService" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxIntervalForService">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux opérations de synchronisation pour le mode de stockage « service » de Woodpecker (woodpecker.storage.type=service) ; la valeur par défaut est de 10 millisecondes. Ne s’applique qu’aux serveurs de stockage de journaux Woodpecker autonomes (staged-storage writer) ; elle n’est pas prise en compte par le mode intégré de Milvus. Un intervalle plus long regroupe davantage d’entrées par vidage afin d’augmenter le QPS lors d’écritures par petits lots à forte concurrence, au prix d’une latence de durabilité supplémentaire pouvant atteindre cette valeur. Notez que cela augmente l’intervalle par rapport à la valeur par défaut intégrée de Woodpecker (1 ms), modifiant ainsi la cadence de synchronisation pour les déploiements existants en mode « service ».      </td>
      <td>10 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxBytes" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxBytes</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxBytes" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale du tampon d’écriture en octets.      </td>
      <td>256 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxEntries" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxEntries</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxEntries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxEntries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal d'entrées dans le tampon d'écriture.      </td>
      <td>10 000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushRetries" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushRetries</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushRetries" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushRetries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale du tampon d'écriture en octets.      </td>
      <td>5</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicyretryInterval" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.retryInterval</code><button data-href="#woodpeckerlogstoresegmentSyncPolicyretryInterval" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.retryInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Intervalle maximal entre deux tentatives. La valeur par défaut est de 1 000 millisecondes.      </td>
      <td>1 000 ms</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushSize</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale en octets d'un fragment à vider.      </td>
      <td>2 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentSyncPolicymaxFlushThreads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentSyncPolicy.maxFlushThreads</code><button data-href="#woodpeckerlogstoresegmentSyncPolicymaxFlushThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentSyncPolicy.maxFlushThreads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de threads pour le vidage des données      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxSize</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale des fichiers fusionnés.      </td>
      <td>2 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxParallelUploads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxParallelUploads</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxParallelUploads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxParallelUploads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de threads de téléchargement parallèles pour la compaction.      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxParallelReads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxParallelReads</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxParallelReads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxParallelReads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de threads de lecture parallèles pour la compaction.      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicytimeout" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.timeout</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicytimeout" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.timeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Limite maximale de durée d’exécution d’une compaction sur un nœud de stockage de journaux. Il s’agit d’une limite propre au nœud, et non d’une</li>      
        <li>politique propre à chaque locataire : un nœud gère de nombreux journaux à partir de cette valeur unique, et elle existe pour qu’aucune</li>      
        <li>ne puisse monopoliser indéfiniment les ressources de compactage d’un nœud.</li>      </td>
      <td>300 s</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymaxInflightMemory" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.maxInflightMemory</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymaxInflightMemory" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.maxInflightMemory">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Mémoire qu’un nœud de stockage de journaux réservera pour les compactages qu’il exécute simultanément, sur l’ensemble des journaux qu’il</li>      
        <li>. Il s’agit d’une valeur absolue et non d’une part du pod : la concurrence utile de compaction atteint sa saturation au niveau de la</li>      
        <li>la bande passante du stockage d’objets bien avant celle de la mémoire ; par conséquent, un nœud plus grand n’a pas besoin d’une allocation plus importante.</li>      
        <li>Augmentez-la en même temps que maxSize ou maxParallelUploads, ce qui augmente le coût unitaire d’une compaction.</li>      
        <li>Les compactions dépassant cette limite sont refusées, non mises en file d’attente, et réessayées lors d’un cycle d’audit ultérieur.</li>      </td>
      <td>1000000000</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentCompactionPolicymemoryHighWatermark" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark</code><button data-href="#woodpeckerlogstoresegmentCompactionPolicymemoryHighWatermark" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentCompactionPolicy.memoryHighWatermark">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Cesse d’accepter de nouvelles compactions dès que l’utilisation de la mémoire d’un nœud de logstore dépasse cette fraction de sa</li>      
        <li>limite, quelle que soit l’origine de cette utilisation — le paramètre maxInflightMemory ci-dessus ne prend en compte que la compaction. S’applique uniquement</li>      
        <li>lorsqu’une limite de mémoire du conteneur peut être lue ; sur un serveur physique, si aucune limite n’est définie, ou si la détection</li>      
        <li>échoue, ce paramètre est ignoré au lieu d’être mesuré par rapport à la mémoire de l’hôte.</li>      </td>
      <td>0,7</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresyncSchedulermaxWorkers" class="common-anchor-header"><code translate="no">woodpecker.logstore.syncScheduler.maxWorkers</code><button data-href="#woodpeckerlogstoresyncSchedulermaxWorkers" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.syncScheduler.maxWorkers">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Nombre de workers dans le pool de vidage partagé d’un nœud de logstore, exprimé en nombre brut. Chacun d’entre eux se bloque lors d’un fdatasync</li>      
        <li>lorsqu’un vidage est en cours ; ce paramètre limite donc le nombre de synchronisations simultanées, et non l’utilisation du processeur. Réglez-le en fonction du</li>      
        <li>budget IOPS du volume : nombre de workers ≈ IOPS cibles × latence fsync. Au-delà du point où le périphérique</li>      
        <li>est saturé, l’ajout de travailleurs entraîne une accumulation dans la file d’attente plutôt qu’une augmentation du débit.</li>      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentReadPolicymaxBatchSize" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentReadPolicy.maxBatchSize</code><button data-href="#woodpeckerlogstoresegmentReadPolicymaxBatchSize" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentReadPolicy.maxBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Taille maximale d’un lot en octets.      </td>
      <td>16 Mo</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoresegmentReadPolicymaxFetchThreads" class="common-anchor-header"><code translate="no">woodpecker.logstore.segmentReadPolicy.maxFetchThreads</code><button data-href="#woodpeckerlogstoresegmentReadPolicymaxFetchThreads" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.segmentReadPolicy.maxFetchThreads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Nombre maximal de threads pour récupérer les données.      </td>
      <td>32</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstoreretentionPolicyttl" class="common-anchor-header"><code translate="no">woodpecker.logstore.retentionPolicy.ttl</code><button data-href="#woodpeckerlogstoreretentionPolicyttl" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.retentionPolicy.ttl">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Durée de vie des segments tronqués en secondes ; la valeur par défaut est 72 h      </td>
      <td>72 h</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerlogstorefencePolicyconditionWrite" class="common-anchor-header"><code translate="no">woodpecker.logstore.fencePolicy.conditionWrite</code><button data-href="#woodpeckerlogstorefencePolicyconditionWrite" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.logstore.fencePolicy.conditionWrite">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Activer l'écriture conditionnelle pour le mode intégré ; la valeur par défaut est « auto », ce qui permet de détecter automatiquement si le stockage prend en charge l'écriture conditionnelle.</li>      
        <li>Valeurs valides : [auto, enable, disable]</li>      </td>
      <td>auto</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerstoragetype" class="common-anchor-header"><code translate="no">woodpecker.storage.type</code><button data-href="#woodpeckerstoragetype" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.storage.type">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Type du fournisseur de stockage. Valeurs valides : [minio, local, service]      </td>
      <td>minio</td>
    </tr>
  </tbody>
</table>
<h2 id="woodpeckerstoragerootPath" class="common-anchor-header"><code translate="no">woodpecker.storage.rootPath</code><button data-href="#woodpeckerstoragerootPath" class="anchor-icon" translate="no">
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
    </button></h2><table id="woodpecker.storage.rootPath">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Valeur par défaut</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Avec « default », la racine est localStorage.path/wp. Pour le stockage local intégré, configurez localStorage.path et Milvus créera son sous-répertoire wp. Configurez explicitement une racine locale avant le démarrage.      </td>
      <td>default</td>
    </tr>
  </tbody>
</table>
