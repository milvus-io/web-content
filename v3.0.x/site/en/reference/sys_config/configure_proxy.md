---
id: configure_proxy.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure proxy for Milvus.
---

# proxy-related Configurations

Related configuration of proxy, used to validate client requests and reduce the returned results.

## `proxy.exprParseCache.enabled`

<table id="proxy.exprParseCache.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable caching expression parse trees and parsing errors. These settings apply to all components using the expression parser, not only Proxy; each process maintains its own cache. Captured on first expression parse; initialize paramtable with the intended configuration before parsing. Restart required; disabling the cache does not reject expressions.      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.exprParseCache.maxEntries`

<table id="proxy.exprParseCache.maxEntries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of cached expression parse trees and parsing errors per process. Non-positive or invalid values use 1024. Entries retain the existing 10-minute TTL. Captured on first expression parse; initialize paramtable with the intended configuration before parsing. Restart required.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `proxy.exprParseCache.maxBytes`

<table id="proxy.exprParseCache.maxBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum aggregate retained byte budget of cached expression parse trees and parsing errors per process. Non-positive or invalid values use 67108864 (64 MiB). Entries retain the existing maxEntries and 10-minute TTL bounds. Restart required.      </td>
      <td>67108864</td>
    </tr>
  </tbody>
</table>


## `proxy.exprParseCache.maxEntryBytes`

<table id="proxy.exprParseCache.maxEntryBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum estimated retained byte cost for a single expression parse cache entry. Non-positive or invalid values use 8388608 (8 MiB), clamped to proxy.exprParseCache.maxBytes. Larger expressions still parse normally without being cached. Restart required.      </td>
      <td>8388608</td>
    </tr>
  </tbody>
</table>


## `proxy.timeTickInterval`

<table id="proxy.timeTickInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The interval at which proxy synchronizes the time tick, unit: ms.      </td>
      <td>200</td>
    </tr>
  </tbody>
</table>


## `proxy.healthCheckTimeout`

<table id="proxy.healthCheckTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ms, the interval that to do component healthy check      </td>
      <td>3000</td>
    </tr>
  </tbody>
</table>


## `proxy.msgStream.timeTick.bufSize`

<table id="proxy.msgStream.timeTick.bufSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of messages can be buffered in the timeTick message stream of the proxy when producing messages.      </td>
      <td>512</td>
    </tr>
  </tbody>
</table>


## `proxy.maxNameLength`

<table id="proxy.maxNameLength">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum length of the name or alias that can be created in Milvus, including the collection name, collection alias, partition name, and field name.      </td>
      <td>255</td>
    </tr>
  </tbody>
</table>


## `proxy.maxCollectionDescriptionLength`

<table id="proxy.maxCollectionDescriptionLength">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum byte length of a collection description accepted by CreateCollection and AlterCollection. Existing collection metadata is not revalidated, but restore or replication flows that recreate a collection through CreateCollection must satisfy this limit or raise it first.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `proxy.maxFieldNum`

<table id="proxy.maxFieldNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of field can be created when creating in a collection. It is strongly DISCOURAGED to set maxFieldNum >= 256.      </td>
      <td>256</td>
    </tr>
  </tbody>
</table>


## `proxy.maxVectorFieldNum`

<table id="proxy.maxVectorFieldNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of vector fields that can be specified in a collection      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `proxy.maxShardNum`

<table id="proxy.maxShardNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of shards can be created when creating in a collection.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `proxy.maxMembershipFilterSize`

<table id="proxy.maxMembershipFilterSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum byte size of one client pre-built membership_match filter body accepted by the proxy (the fixed 32-byte MBF1/MRB1 header is allowed on top). The blob is embedded into the query plan and fanned out to every QueryNode, so this bounds per-membership-filter memory/network amplification. Must not exceed the format cap (128 MiB). Bloom SBBF bodies are powers of two, so the default admits bodies up to 64 MiB: ~48.6M int64 members at the default fpr=0.005, ~55.4M at fpr=0.01. Raising the member count past a tier boundary requires raising the fpr too, not only this limit. Roaring filters remain independently limited to 262144 high containers and a 64 MiB decoded-memory estimate per filter. Keep proxy.grpc.serverMaxRecvSize above this plus the rest of the request.      </td>
      <td>67108864</td>
    </tr>
  </tbody>
</table>


## `proxy.maxMembershipFilterPlanSize`

<table id="proxy.maxMembershipFilterPlanSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The request-wide large-filter budget in bytes. It independently limits the aggregate serialized size of membership-filter-bearing plans, and the aggregate estimated decoded size of Roaring filters. The proxy checks assembled plans with proto.Size before proto.Marshal, and hybrid sub-searches and scorer filters share the applicable totals. Must be positive; invalid values fall back to 128 MiB.      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>


## `proxy.maxDimension`

<table id="proxy.maxDimension">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of dimensions of a vector can have when creating in a collection.      </td>
      <td>32768</td>
    </tr>
  </tbody>
</table>


## `proxy.ginLogging`

<table id="proxy.ginLogging">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Whether to produce gin logs.\n</li>      
        <li>please adjust in embedded Milvus: false</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.ginLogSkipPaths`

<table id="proxy.ginLogSkipPaths">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        skip url path for gin log      </td>
      <td>/</td>
    </tr>
  </tbody>
</table>


## `proxy.maxRoleDescriptionLength`

<table id="proxy.maxRoleDescriptionLength">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum role description length in bytes.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `proxy.nameValidation.allowedChars`

<table id="proxy.nameValidation.allowedChars">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Additional characters allowed in names beyond underscores, letters and numbers. To allow hyphens in names, add '-' here.      </td>
      <td>$</td>
    </tr>
  </tbody>
</table>


## `proxy.roleNameValidation.allowedChars`

<table id="proxy.roleNameValidation.allowedChars">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Additional characters allowed in role names beyond underscores, letters and numbers. Add '-' to allow hyphens in role names.      </td>
      <td>$</td>
    </tr>
  </tbody>
</table>


## `proxy.maxTaskNum`

<table id="proxy.maxTaskNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum number of tasks in the task queue of the proxy.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `proxy.ddlConcurrency`

<table id="proxy.ddlConcurrency">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The concurrent execution number of DDL at proxy.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `proxy.dclConcurrency`

<table id="proxy.dclConcurrency">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The concurrent execution number of DCL at proxy.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `proxy.replicaSelectionPolicy`

<table id="proxy.replicaSelectionPolicy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Replica selection policy in multiple replicas load balancing: <code>round_robin</code>, <code>look_aside</code>, or <code>latency_weighted</code>.</li>
        <li><code>latency_weighted</code> spreads reads across eligible replicas in inverse proportion to their recent latency (or failure penalty) and in-flight count, keeping at least <code>proxy.latencyWeighted.minShare</code> on each replica so that slow or failing replicas receive a shrinking share of traffic while still being probed.</li>
        <li>Changed from <code>look_aside</code> to <code>latency_weighted</code> in v3.0.8.</li>
        <li>Live changes apply to new channel requests.</li>
      </td>
      <td>latency_weighted</td>
    </tr>
  </tbody>
</table>


## `proxy.latencyWeighted.decay`

<table id="proxy.latencyWeighted.decay">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Time constant of the decay of the latency statistics kept per channel, request class and replica: a latency sample, and a failure penalty, weigh 1/e after this long.      </td>
      <td>10s</td>
    </tr>
  </tbody>
</table>


## `proxy.latencyWeighted.minShare`

<table id="proxy.latencyWeighted.minShare">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Minimum share among eligible replicas for a channel and request class, so that a slow or failing replica keeps being probed. Hedging may cover probes when another replica is eligible.      </td>
      <td>0.001</td>
    </tr>
  </tbody>
</table>


## `proxy.hedging.enabled`

<table id="proxy.hedging.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Enable hedged Search/Query attempts across replicas, independent of <code>proxy.replicaSelectionPolicy</code>. The default changed from <code>false</code> to <code>true</code> in Milvus 3.0.8.</li>
        <li>When a channel request has waited longer than the hedge delay (see <code>proxy.hedging.minDelay</code>) and a qualified alternative replica exists, the proxy dispatches at most one additional attempt to it; the first attempt to publish a result wins and the other is discarded.</li>
        <li>The one hedge is counted across all retry rounds of the channel request. When recent hedges rarely win (win rate below 30%), hedges are suppressed except for a 10% probe rate, so healthy traffic pays little overhead; tail requests that have already waited longer than <code>max(minDelay, p99)</code> are still hedged. Channels with a single replica take a fast path without a hedge timer.</li>
      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.hedging.minDelay`

<table id="proxy.hedging.minDelay">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Minimum wait before dispatching a hedged attempt; the actual delay is max(minDelay, the recent p99 latency of the same channel and request class).      </td>
      <td>200ms</td>
    </tr>
  </tbody>
</table>


## `proxy.mustUsePartitionKey`

<table id="proxy.mustUsePartitionKey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        switch for whether proxy must use partition key for the collection      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.resolveAliasForPrivilege`

<table id="proxy.resolveAliasForPrivilege">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        switch for whether proxy shall resolve alias to actual collection name during RBAC privilege checks      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.maxArrayCapacity`

<table id="proxy.maxArrayCapacity">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        maximum number of elements in an array field for a single row      </td>
      <td>4096</td>
    </tr>
  </tbody>
</table>


## `proxy.maxIndexParamsSize`

<table id="proxy.maxIndexParamsSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        maximum total size of index params in bytes for create index requests      </td>
      <td>102400</td>
    </tr>
  </tbody>
</table>


## `proxy.maxResultEntries`

<table id="proxy.maxResultEntries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>maximum number of result entries, typically Nq * TopK * GroupSize. </li>      
        <li>It costs additional memory and time to process a large number of result entries. </li>      
        <li>If the number of result entries exceeds this limit, the search will be rejected.</li>      
        <li>Disabled if the value is less or equal to 0.</li>      </td>
      <td>-1</td>
    </tr>
  </tbody>
</table>


## `proxy.maxSearchAggregationResultEntries`

<table id="proxy.maxSearchAggregationResultEntries">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>maximum number of SearchAggregation result entries, calculated as Nq * DerivedTopK * DerivedGroupSize.</li>      
        <li>DerivedTopK is the product of all aggregation level sizes. DerivedGroupSize is the max top_hits size across all levels, or 1 when top_hits is absent.</li>      
        <li>If the number of derived result entries exceeds this limit, the search aggregation request will be rejected.</li>      
        <li>Disabled if the value is less or equal to 0.</li>      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.enable`

<table id="proxy.accessLog.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable the access log feature.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.minioEnable`

<table id="proxy.accessLog.minioEnable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to upload local access log files to MinIO. This parameter can be specified when proxy.accessLog.filename is not empty.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.localPath`

<table id="proxy.accessLog.localPath">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The local folder path where the access log file is stored. This parameter can be specified when proxy.accessLog.filename is not empty.      </td>
      <td>/tmp/milvus_access</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.filename`

<table id="proxy.accessLog.filename">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The name of the access log file. If you leave this parameter empty, access logs will be printed to stdout.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.maxSize`

<table id="proxy.accessLog.maxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size allowed for a single access log file. If the log file size reaches this limit, a rotation process will be triggered. This process seals the current access log file, creates a new log file, and clears the contents of the original log file. Unit: MB.      </td>
      <td>64</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.rotatedTime`

<table id="proxy.accessLog.rotatedTime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum time interval allowed for rotating a single access log file. Upon reaching the specified time interval, a rotation process is triggered, resulting in the creation of a new access log file and sealing of the previous one. Unit: seconds      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.remotePath`

<table id="proxy.accessLog.remotePath">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The path of the object storage for uploading access log files.      </td>
      <td>access_log/</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.remoteMaxTime`

<table id="proxy.accessLog.remoteMaxTime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The time interval allowed for uploading access log files. If the upload time of a log file exceeds this interval, the file will be deleted. Setting the value to 0 disables this feature.      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.cacheSize`

<table id="proxy.accessLog.cacheSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Size of log of write cache, in byte. (Close write cache if size was 0)      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `proxy.accessLog.cacheFlushInterval`

<table id="proxy.accessLog.cacheFlushInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        time interval of auto flush write cache, in seconds. (Close auto flush if interval was 0)      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>


## `proxy.connectionCheckIntervalSeconds`

<table id="proxy.connectionCheckIntervalSeconds">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the interval time(in seconds) for connection manager to scan inactive client info      </td>
      <td>120</td>
    </tr>
  </tbody>
</table>


## `proxy.connectionClientInfoTTLSeconds`

<table id="proxy.connectionClientInfoTTLSeconds">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        inactive client info TTL duration, in seconds      </td>
      <td>86400</td>
    </tr>
  </tbody>
</table>


## `proxy.maxConnectionNum`

<table id="proxy.maxConnectionNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the max client info numbers that proxy should manage, avoid too many client infos      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>


## `proxy.gracefulStopTimeout`

<table id="proxy.gracefulStopTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        seconds. force stop node without graceful stop      </td>
      <td>30</td>
    </tr>
  </tbody>
</table>


## `proxy.slowQuerySpanInSeconds`

<table id="proxy.slowQuerySpanInSeconds">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        threshold for slow query detection in seconds. For Search/HybridSearch requests, the time is divided by nq for more accurate per-query measurement. Triggers slow log, WebUI display, and metrics.      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `proxy.queryNodePooling.size`

<table id="proxy.queryNodePooling.size">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the size for shardleader(querynode) client pool      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `proxy.partialResultRequiredDataRatio`

<table id="proxy.partialResultRequiredDataRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The minimum data ratio required to return a partial search result instead of failing. The default of <code>1</code> disables partial results: a search fails when the shard distribution is not fully serviceable. Any value below 1, including <code>0</code>, enables partial results. When this value is below 1, searches do not wait for the latest streaming data to become visible and read at the current timestamp instead. Coverage is checked against the loaded sealed-segment row count in two stages: shard admission requires the channel-wide loaded ratio to reach this value, and when segment search subtasks fail or required sealed segments are offline or still loading, a partial result is returned if the required segments, after partition filtering and pruning, meet the ratio (evaluated per sub-request in hybrid search). A search over growing segments only still fails even at <code>0</code>. Despite the <code>proxy.</code> prefix, this parameter is defined in the QueryNode configuration and read by QueryNodes; it is hot-updatable.      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `proxy.http.enabled`

<table id="proxy.http.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable the http server      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.http.enableV1`

<table id="proxy.http.enableV1">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Whether to register /v1/vector/* on the proxy HTTP port and /api/v1/_* on the metrics port.</li>      
        <li>Disabling requires a restart and leaves the HTTP listeners, /v2/vectordb/*, probes, and metrics available.</li>      
        <li>The non-underscore /api/v1/* REST API has been removed regardless of this setting.</li>      
        <li>WebUI data and telemetry commands require these console APIs; disable proxy.http.enableWebUI too to hide the pages.</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.http.debug_mode`

<table id="proxy.http.debug_mode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable http server debug mode      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.http.port`

<table id="proxy.http.port">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        high-level restful api      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `proxy.http.acceptTypeAllowInt64`

<table id="proxy.http.acceptTypeAllowInt64">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        high-level restful api, whether http client can deal with int64      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.http.compatibilityMode`

<table id="proxy.http.compatibilityMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>high-level restful api, restore the value handling of releases that predate the REST insert</li>      
        <li>validation work. When true the server keeps the previous lenient behavior: a missing or null non-nullable field is</li>      
        <li>stored as an empty value, out-of-range integers wrap instead of being rejected, numbers reach VarChar and JSON fields</li>      
        <li>through their float64 rendering, and integers too large for the JSON engine become 0. This is a temporary escape hatch</li>      
        <li>for clients that have not been corrected yet: every one of those behaviors silently changes what is stored.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.http.maxExprParamsDepth`

<table id="proxy.http.maxExprParamsDepth">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>high-level restful api, the deepest nesting an expression template parameter may use. Converting a</li>      
        <li>parameter walks its arrays and objects recursively, so the depth a caller may send has to be bounded; requests past the</li>      
        <li>bound are rejected as invalid rather than served. Values above 1024 are read as 1024, since past that the recursion</li>      
        <li>itself is the risk the setting exists to remove; values below 1 are read as 1.</li>      </td>
      <td>100</td>
    </tr>
  </tbody>
</table>


## `proxy.http.nativeJSONResponse`

<table id="proxy.http.nativeJSONResponse">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>high-level restful api, return a JSON field as the document it holds rather than as a string.</li>      
        <li>A JSON field reads back as "{\"a\":1}" by default, while the same value in the dynamic field reads back as {"a":1}.</li>      
        <li>Turning this on removes that difference. Rows written before the insert path stopped storing non-JSON bytes may not</li>      
        <li>hold a document; if any row in a response is such a row, every JSON field in that response falls back to the string</li>      
        <li>form and a warning is logged, so a caller always sees one shape or the other and never a mixture.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.http.enablePprof`

<table id="proxy.http.enablePprof">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable pprof middleware on the metrics port      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.http.dqlAdmissionEnabled`

<table id="proxy.http.dqlAdmissionEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>high-level restful api, reject a search/query request with HTTP 429 while the proxy's DQL task</li>      
        <li>queue is full, before the request body is decoded. The scheduler rejects such a request with the same</li>      
        <li>TooManyRequests error anyway, but only after the body has been decoded; admission moves the same verdict before that</li>      
        <li>cost. Disabling restores the old always-decode behavior.</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.http.readHeaderTimeout`

<table id="proxy.http.readHeaderTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        HTTP server timeout for reading request headers      </td>
      <td>5s</td>
    </tr>
  </tbody>
</table>


## `proxy.http.readTimeout`

<table id="proxy.http.readTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        HTTP server timeout for reading the entire request, including the body. 0 disables this timeout      </td>
      <td>0s</td>
    </tr>
  </tbody>
</table>


## `proxy.http.writeTimeout`

<table id="proxy.http.writeTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        HTTP server timeout for handling requests and writing responses. 0 disables this timeout      </td>
      <td>0s</td>
    </tr>
  </tbody>
</table>


## `proxy.http.idleTimeout`

<table id="proxy.http.idleTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        HTTP server keep-alive idle timeout      </td>
      <td>300s</td>
    </tr>
  </tbody>
</table>


## `proxy.http.maxHeaderBytes`

<table id="proxy.http.maxHeaderBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of bytes the HTTP server reads from request headers. Defaults to 16MiB to match grpc-go's max header list size, since in shared-port mode this server also serves external gRPC over HTTP/2      </td>
      <td>16777216</td>
    </tr>
  </tbody>
</table>


## `proxy.http.hstsMaxAge`

<table id="proxy.http.hstsMaxAge">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Strict-Transport-Security max-age in seconds      </td>
      <td>31536000</td>
    </tr>
  </tbody>
</table>


## `proxy.http.hstsIncludeSubDomains`

<table id="proxy.http.hstsIncludeSubDomains">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Include subdomains in Strict-Transport-Security      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.http.enableHSTS`

<table id="proxy.http.enableHSTS">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable setting the Strict-Transport-Security header      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `proxy.http.enableWebUI`

<table id="proxy.http.enableWebUI">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable setting the WebUI middleware on the metrics port      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `proxy.ip`

<table id="proxy.ip">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        TCP/IP address of proxy. If not specified, use the first unicastable address      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `proxy.port`

<table id="proxy.port">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        TCP port of proxy      </td>
      <td>19530</td>
    </tr>
  </tbody>
</table>


## `proxy.grpc.serverMaxSendSize`

<table id="proxy.grpc.serverMaxSendSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the proxy can send, unit: byte      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `proxy.grpc.serverMaxRecvSize`

<table id="proxy.grpc.serverMaxRecvSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the proxy can receive, unit: byte      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>


## `proxy.grpc.clientMaxSendSize`

<table id="proxy.grpc.clientMaxSendSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the clients on proxy can send, unit: byte      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `proxy.grpc.clientMaxRecvSize`

<table id="proxy.grpc.clientMaxRecvSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the clients on proxy can receive, unit: byte      </td>
      <td>67108864</td>
    </tr>
  </tbody>
</table>


