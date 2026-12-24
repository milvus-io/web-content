---
id: bulk_import_in_cdc_replication.md
summary: >-
  Découvrez comment effectuer une importation en masse vers des clusters Milvus
  utilisant la réplication CDC.
title: Importation en masse dans le cadre d'une réplication CDC
---
<h1 id="Bulk-Import-in-CDC-Replication" class="common-anchor-header">Importation en masse dans le cadre d'une réplication CDC<button data-href="#Bulk-Import-in-CDC-Replication" class="anchor-icon" translate="no">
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
    </button></h1><p>Ce guide explique comment effectuer une importation en masse vers des clusters Milvus faisant partie d’une topologie de réplication CDC. Dans un cluster en réplication, l’importation en masse doit utiliser la validation en deux phases (2PC) afin que l’importation soit validée en un seul point ordonné sur les clusters principal et de secours.</p>
<p>Dans ce guide, le cluster principal correspond au cluster Milvus source, et le cluster de secours correspond au cluster Milvus cible.</p>
<p>Avant de commencer, assurez-vous que la réplication CDC est déjà configurée entre vos clusters. Pour plus de détails, reportez-vous à la section « <a href="/docs/fr/set_up_cdc_replication.md">Configurer la réplication CDC</a> ».</p>
<h2 id="Why-2PC-is-required" class="common-anchor-header">Pourquoi le protocole 2PC est-il nécessaire ?<button data-href="#Why-2PC-is-required" class="anchor-icon" translate="no">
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
    </button></h2><p>Une importation en masse normale est automatiquement validée à la fin de la tâche d’importation, ce qui rend les données importées immédiatement visibles. Dans une topologie de réplication CDC, ce comportement n’est pas autorisé car les clusters principal et de secours doivent rendre les données importées visibles au même moment logique.</p>
<p>Exécutez plutôt l’importation en mode de validation en deux phases en définissant l’option « <code translate="no">auto_commit=false</code> » :</p>
<ol>
<li><p><strong>Phase d’importation</strong>: Milvus charge les données sur le cluster principal et réplique l’importation vers le cluster de secours, mais les données importées restent invisibles. La tâche d’importation s’arrête à l’état « <code translate="no">Uncommitted</code> » et reste en attente.</p></li>
<li><p><strong>Phase de validation</strong>: vous validez explicitement la tâche d’importation sur le cluster principal. La validation est répliquée vers le cluster de secours sous la forme d’une seule barrière ordonnée, de sorte que les deux clusters rendent les données importées visibles au même point logique.</p></li>
</ol>
<h2 id="Step-1-Enable-import-in-a-replicating-cluster" class="common-anchor-header">Étape 1 : Activer l’importation dans un cluster en réplication<button data-href="#Step-1-Enable-import-in-a-replicating-cluster" class="anchor-icon" translate="no">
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
    </button></h2><p>L’importation dans un cluster réplicatif est désactivée par défaut. Activez-la en définissant ` <code translate="no">dataCoord.import.enableInReplicatingCluster</code> ` sur ` <code translate="no">true</code> ` à la fois sur le cluster principal et sur le cluster de secours.</p>
<p>Si vous déployez Milvus avec Milvus Operator, ajoutez le paramètre suivant à ` <code translate="no">spec.config</code> ` de chaque ressource ` <code translate="no">Milvus</code> ` :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">spec:</span>
  <span class="hljs-attr">config:</span>
    <span class="hljs-attr">dataCoord:</span>
      <span class="hljs-attr">import:</span>
        <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Si vous configurez Milvus directement via ` <code translate="no">milvus.yaml</code>`, ajoutez le paramètre suivant :</p>
<pre><code translate="no" class="language-yaml"><span class="hljs-attr">dataCoord:</span>
  <span class="hljs-attr">import:</span>
    <span class="hljs-attr">enableInReplicatingCluster:</span> <span class="hljs-literal">true</span>
<button class="copy-code-btn"></button></code></pre>
<p>Ce paramètre est actualisable ; il peut donc prendre effet sans redémarrage complet.</p>
<p>Lorsque ce paramètre est activé, un cluster de réplication n’accepte que les importations effectuées via <code translate="no">auto_commit=false</code>. Le tableau suivant répertorie les requêtes couramment rejetées :</p>
<table>
<thead>
<tr><th>Situation</th><th>Message d'erreur</th></tr>
</thead>
<tbody>
<tr><td><code translate="no">dataCoord.import.enableInReplicatingCluster</code> n'est pas activé</td><td><code translate="no">import in replicating cluster is not supported yet</code></td></tr>
<tr><td><code translate="no">auto_commit=true</code> est soumise</td><td><code translate="no">auto_commit=true import in replicating cluster is not supported</code></td></tr>
</tbody>
</table>
<h2 id="Step-2-Run-a-2PC-import" class="common-anchor-header">Étape 2 : Exécuter une importation 2PC<button data-href="#Step-2-Run-a-2PC-import" class="anchor-icon" translate="no">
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
    </button></h2><p>Exécutez tous les appels d’importation sur le cluster principal. Les données importées et la décision de validation sont automatiquement répliquées vers le cluster de secours ; vous n’avez donc pas besoin de soumettre ou de valider vous-même l’importation sur le cluster de secours.</p>
<p>Chaque cluster lit les fichiers d’importation à partir de son propre stockage d’objets. Assurez-vous que les fichiers à importer existent à la fois dans le stockage d’objets principal et dans le stockage d’objets de secours. Vous pouvez télécharger les fichiers sur les deux clusters ou utiliser un stockage d’objets accessible aux deux clusters. Si les fichiers sont manquants sur le cluster de secours, l’importation répliquée échoue sur ce cluster avec une erreur « objet introuvable ».</p>
<p>L’exemple suivant utilise les aides à l’importation basées sur REST disponibles à l’adresse <code translate="no">pymilvus.bulk_writer</code>. Les valeurs « <code translate="no">url</code> » correspondent aux adresses Milvus que vous utilisez pour les autres appels API.</p>
<pre><code translate="no" class="language-python"><span class="hljs-keyword">import</span> time

<span class="hljs-keyword">from</span> pymilvus.bulk_writer <span class="hljs-keyword">import</span> bulk_import, commit_import, get_import_progress

primary_url = <span class="hljs-string">&quot;http://127.0.0.1:19530&quot;</span>
standby_url = <span class="hljs-string">&quot;http://127.0.0.1:19531&quot;</span>

collection_name = <span class="hljs-string">&quot;demo_collection&quot;</span>

<span class="hljs-comment"># Object-storage paths of the files to import. Prepare these files the same</span>
<span class="hljs-comment"># way as a normal bulk import, for example by using BulkWriter.</span>
files = [
    [<span class="hljs-string">&quot;import-data/part-1.parquet&quot;</span>],
]


<span class="hljs-keyword">def</span> <span class="hljs-title function_">wait_for_state</span>(<span class="hljs-params">url, job_id, target_state, timeout=<span class="hljs-number">600</span></span>):
    deadline = time.time() + timeout
    <span class="hljs-keyword">while</span> time.time() &lt; deadline:
        resp = get_import_progress(url=url, job_id=job_id)
        data = resp.json().get(<span class="hljs-string">&quot;data&quot;</span>, {})
        state = data.get(<span class="hljs-string">&quot;state&quot;</span>)
        <span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;[<span class="hljs-subst">{url}</span>] job <span class="hljs-subst">{job_id}</span> state=<span class="hljs-subst">{state}</span>, progress=<span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;progress&#x27;</span>)}</span>&quot;</span>)

        <span class="hljs-keyword">if</span> state == target_state:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> state == <span class="hljs-string">&quot;Failed&quot;</span>:
            <span class="hljs-keyword">raise</span> RuntimeError(
                <span class="hljs-string">f&quot;import job <span class="hljs-subst">{job_id}</span> failed on <span class="hljs-subst">{url}</span>: <span class="hljs-subst">{data.get(<span class="hljs-string">&#x27;reason&#x27;</span>)}</span>&quot;</span>
            )

        time.sleep(<span class="hljs-number">3</span>)

    <span class="hljs-keyword">raise</span> TimeoutError(<span class="hljs-string">f&quot;job <span class="hljs-subst">{job_id}</span> did not reach <span class="hljs-subst">{target_state}</span> on <span class="hljs-subst">{url}</span>&quot;</span>)


<span class="hljs-comment"># Start a 2PC import on the primary cluster. In a replicating cluster,</span>
<span class="hljs-comment"># auto_commit=false is required, and the job stops at the Uncommitted state.</span>
resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=files,
    options={<span class="hljs-string">&quot;auto_commit&quot;</span>: <span class="hljs-string">&quot;false&quot;</span>},
)
job_id = resp.json()[<span class="hljs-string">&quot;data&quot;</span>][<span class="hljs-string">&quot;jobId&quot;</span>]
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;started 2PC import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until both clusters report Uncommitted. The same job ID is used on the</span>
<span class="hljs-comment"># primary and standby clusters because the import is replicated through CDC.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Uncommitted&quot;</span>)

<span class="hljs-comment"># Commit once on the primary cluster. Do not commit on the standby cluster.</span>
commit_import(url=primary_url, job_id=job_id)
<span class="hljs-built_in">print</span>(<span class="hljs-string">f&quot;committed import job: <span class="hljs-subst">{job_id}</span>&quot;</span>)

<span class="hljs-comment"># Wait until the import is completed and visible on both clusters.</span>
wait_for_state(primary_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
wait_for_state(standby_url, job_id, <span class="hljs-string">&quot;Completed&quot;</span>)
<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;import committed and visible on both clusters&quot;</span>)
<button class="copy-code-btn"></button></code></pre>
<h3 id="Why-wait-for-Uncommitted-on-both-clusters" class="common-anchor-header">Pourquoi attendre que <code translate="no">Uncommitted</code> soit disponible sur les deux clusters<button data-href="#Why-wait-for-Uncommitted-on-both-clusters" class="anchor-icon" translate="no">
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
    </button></h3><p>Valider avant que le cluster de secours ait terminé l’importation n’endommage pas les données, mais le cluster de secours est encore en train de rattraper son retard lorsque la validation est appliquée. Attendre que les clusters principal et de secours signalent tous deux « <code translate="no">Uncommitted</code> » permet de confirmer que les données importées ont été entièrement répliquées et que les deux clusters sont prêts à les rendre visibles simultanément.</p>
<h2 id="Step-3-Verify-the-data" class="common-anchor-header">Étape 3 : Vérifier les données<button data-href="#Step-3-Verify-the-data" class="anchor-icon" translate="no">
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
    </button></h2><p>Une fois que la tâche a atteint l’ <code translate="no">Completed</code>, les entités importées sont visibles sur les deux clusters. Chargez et interrogez la collection sur le cluster principal, puis exécutez la même requête sur le cluster de secours sans y charger manuellement la collection, et vérifiez que les entités importées sont présentes sur les deux clusters.</p>
<p>Le cluster de secours est en lecture seule tant qu’il reste en mode de secours. Ne soumettez pas d’importations, de validations ou d’autres opérations DDL ou DCL directement sur le cluster de secours. Effectuez ces opérations sur le cluster principal et laissez la réplication CDC les appliquer au cluster de secours.</p>
<h2 id="Snapshot-sourced-imports-and-the-CDC-time-boundary" class="common-anchor-header">Importations à partir d’instantanés et limite temporelle CDC<button data-href="#Snapshot-sourced-imports-and-the-CDC-time-boundary" class="anchor-icon" translate="no">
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
    </button></h2><p>Lorsque vous initialisez un cluster utilisant la réplication CDC en <a href="/docs/fr/manage-snapshots.md">important à partir d’un instantané</a> plutôt que de fichiers Parquet, un problème supplémentaire lié à la limite de temps apparaît : un ensemble d’instantanés est figé immédiatement après la validation du cluster source, mais cet ensemble peut contenir des lignes écrites <em>après</em> la position de validation à laquelle la réplication CDC a été ancrée. L’importation de l’ensemble du bundle pendant que le CDC se rejoue à partir de cette position entraîne une duplication de la fin du snapshot sur le cluster de secours.</p>
<p>Pour les importations à partir d’un instantané, utilisez l’option ` <code translate="no">snapshot_pch_end_ts</code> ` afin de couper le lot au point de vidage de la source. Cette option est disponible dans Milvus 3.0.8 et dans la version de correctif 3.0.5 :</p>
<pre><code translate="no" class="language-python">resp = bulk_import(
    url=primary_url,
    collection_name=collection_name,
    files=[[<span class="hljs-string">&quot;snapshots/demo_collection/metadata.json&quot;</span>]],  <span class="hljs-comment"># exact snapshot metadata path</span>
    options={
        <span class="hljs-string">&quot;backup&quot;</span>: <span class="hljs-string">&quot;true&quot;</span>,
        <span class="hljs-string">&quot;source_type&quot;</span>: <span class="hljs-string">&quot;snapshot&quot;</span>,
<span class="highlighted-wrapper-line">        <span class="hljs-string">&quot;snapshot_pch_end_ts&quot;</span>: <span class="hljs-string">&#x27;{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}&#x27;</span>,</span>
    },
)
<button class="copy-code-btn"></button></code></pre>
<p>La valeur est un objet JSON qui associe chaque canal d’écriture des collections sources à l’horodatage des données validées de ce canal, par exemple <code translate="no">{&quot;by-dev-rootcoord-dml_0&quot;:&quot;4611686018427387904&quot;}</code>. Comportement :</p>
<ul>
<li>La limite est <strong>inclusive</strong>: les lignes dont l’horodatage est égal à la limite sont importées et, comme elles correspondent à la règle de déduplication CDC (<code translate="no">TimeTick &lt;= checkpoint</code>), elles ne sont pas rejouées. Les lignes situées au-delà de la limite sont ignorées lors de l’importation et laissées à la rejouabilité CDC.</li>
<li>Chaque fichier source est lu jusqu’à la limite la plus petite entre celle de son canal et la plage <code translate="no">end_ts</code> du job. Les suppressions situées au-delà de la limite sont également laissées à la relecture CDC au lieu d’être appliquées prématurément.</li>
<li>Chaque canal d’écriture figurant dans les données de l’instantané doit être nommé dans la carte. Une tâche dont la carte omet un canal utilisé par l’instantané échoue lors de l’expansion, ce qui empêche l’importation silencieuse d’un canal non tronqué.</li>
<li>Cette option n’est valide qu’en association avec ` <code translate="no">source_type=snapshot</code>` ; tout autre travail d’importation qui la comporte est rejeté. La valeur doit être un objet JSON mappant les noms de canaux à des horodatages, d’une taille maximale de 64 KiB, chaque canal ne pouvant être nommé qu’une seule fois. Les valeurs mal formées, une carte vide et les noms de canaux n’appartenant pas aux données de l’instantané sont rejetés.</li>
</ul>
<p>Déduisez à la fois la correspondance et le point de contrôle de réplication CDC à partir du même appel ` <code translate="no">FlushAll</code> ` sur le cluster source : une commande `FlushAll` vide chaque canal d’écriture à sa propre position et indique ces positions dans sa réponse ; ainsi, leur utilisation comme limites permet de maintenir l’importation parfaitement alignée sur le point de contrôle. Une limite inférieure au point de contrôle entraîne la perte silencieuse de lignes dans l’intervalle entre les deux ; une limite supérieure duplique le chevauchement. Mettez en attente les tâches d’importation sur le cluster source pendant la création de l’instantané et jusqu’à ce que son point de coupure soit fixé, comme décrit dans le flux d’importation d’instantanés.</p>
<h2 id="FAQ" class="common-anchor-header">FAQ<button data-href="#FAQ" class="anchor-icon" translate="no">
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
    </button></h2><h3 id="Which-cluster-should-I-run-the-import-and-commit-on" class="common-anchor-header">Sur quel cluster dois-je exécuter l’importation et la validation ?<button data-href="#Which-cluster-should-I-run-the-import-and-commit-on" class="anchor-icon" translate="no">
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
    </button></h3><p>Exécutez l’importation et la validation sur le cluster principal. Le cluster de secours reçoit à la fois les données importées et la validation via la réplication CDC.</p>
<h3 id="Do-I-need-to-commit-on-the-standby-cluster" class="common-anchor-header">Dois-je valider sur le cluster de secours ?<button data-href="#Do-I-need-to-commit-on-the-standby-cluster" class="anchor-icon" translate="no">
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
    </button></h3><p>Non. La validation sur le cluster principal réplique celle-ci vers le cluster de secours sous la forme d’une seule barrière ordonnée.</p>
<h3 id="Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="common-anchor-header">Pourquoi mon importation échoue-t-elle avec l'erreur « <code translate="no">import in replicating cluster is not supported yet</code> » ?<button data-href="#Why-does-my-import-fail-with-import-in-replicating-cluster-is-not-supported-yet" class="anchor-icon" translate="no">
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
    </button></h3><p><code translate="no">dataCoord.import.enableInReplicatingCluster</code> n'est pas activé sur ce cluster. Configurez-le sur « <code translate="no">true</code> » à la fois sur le cluster principal et sur le cluster de secours.</p>
<h3 id="Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="common-anchor-header">Pourquoi mon importation échoue-t-elle avec l’option « <code translate="no">auto_commit=true import in replicating cluster is not supported</code> » ?<button data-href="#Why-does-my-import-fail-with-autocommittrue-import-in-replicating-cluster-is-not-supported" class="anchor-icon" translate="no">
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
    </button></h3><p>Dans un cluster en réplication, seules les importations 2PC avec « <code translate="no">auto_commit=false</code> » sont acceptées. Définissez « <code translate="no">options={&quot;auto_commit&quot;: &quot;false&quot;}</code> » sur la requête d’importation.</p>
<h3 id="Where-do-I-get-the-timestamps-for-snapshotpchendts" class="common-anchor-header">Où puis-je obtenir les horodatages pour ` <code translate="no">snapshot_pch_end_ts</code>` ?<button data-href="#Where-do-I-get-the-timestamps-for-snapshotpchendts" class="anchor-icon" translate="no">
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
    </button></h3><p>À partir de l’appel ` <code translate="no">FlushAll</code> ` du même cluster source qui sert de point d’ancrage à la réplication CDC. La commande `FlushAll` vide chaque canal d’écriture à sa propre position et indique les positions par canal dans sa réponse ; utilisez ces valeurs comme limites inclusives et reprenez la réplication à partir du point de contrôle dérivé de cette même réponse. Dans la réponse à ` <code translate="no">FlushAll</code> `, les positions par canal correspondent aux horodatages de vidage des messages figurant dans ` <code translate="no">flush_all_msgs</code>`, une correspondance entre les canaux physiques et les messages vidés ; le champ hérité ` <code translate="no">flush_all_ts</code> ` indique la position maximale sur l’ensemble des canaux.</p>
