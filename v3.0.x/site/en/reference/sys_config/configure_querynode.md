---
id: configure_querynode.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure queryNode for Milvus.
---

# queryNode-related Configurations

Related configuration of queryNode, used to run hybrid search between vector and scalar data.

## `queryNode.groupBy.strictGroupStrategy`

<table id="queryNode.groupBy.strictGroupStrategy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Strict group completion strategy: original or per_group. Independent phase-one and refinement controls still apply to original.      </td>
      <td>per_group</td>
    </tr>
  </tbody>
</table>


## `queryNode.groupBy.strictGroupPhase1CandidateWeight`

<table id="queryNode.groupBy.strictGroupPhase1CandidateWeight">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Strict group phase-one consumer Next limit is topk * group_size * weight; zero disables truncation. Overflow saturates at INT64_MAX. Only group discovery is limited; completion is not. May reduce recall.      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `queryNode.groupBy.strictGroupSkipRefine`

<table id="queryNode.groupBy.strictGroupSkipRefine">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Skip query-time refinement consistently in both phases of single-query strict grouping with group size greater than one. May reduce recall.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.stats.publishInterval`

<table id="queryNode.stats.publishInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The interval that query node publishes the node statistics information, including segment status, cpu usage, memory usage, health status, etc. Unit: ms.      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.knowhereFetchThreadPoolMaxSize`

<table id="queryNode.segcore.knowhereFetchThreadPoolMaxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of threads in the Knowhere object storage fetch pool, capping the pool sized by <code>knowhereFetchThreadPoolNumRatio</code>. Invalid or non-positive values use the default of 100. Hot-updatable.      </td>
      <td>100</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.knowhereFetchThreadPoolNumRatio`

<table id="queryNode.segcore.knowhereFetchThreadPoolNumRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Fetch threads per CPU core in the Knowhere object storage fetch pool, which reads remote vector data during search and query.</li>
        <li>The effective pool size is min(CPU cores × ratio, <code>knowhereFetchThreadPoolMaxSize</code>), with at least one thread.</li>
        <li>Invalid or non-positive ratios use 1.</li>
        <li>Hot-updatable.</li>
      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.knowhereThreadPoolNumRatio`

<table id="queryNode.segcore.knowhereThreadPoolNumRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The number of threads in knowhere's thread pool. If disk is enabled, the pool size will multiply with knowhereThreadPoolNumRatio([1, 32]).      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.searchFanoutPoolSizeRatio`

<table id="queryNode.segcore.searchFanoutPoolSizeRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Thread-to-core ratio for the search fanout pool; independent of the search executor and not limited by common.threadCoreCoefficient.maxThreadsSize. Invalid, non-positive, non-finite or overflowing values use the default ratio of 2.      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.chunkRows`

<table id="queryNode.segcore.chunkRows">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Row count by which Segcore divides a segment into chunks.      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.enableIndex`

<table id="queryNode.segcore.interimIndex.enableIndex">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Whether to create a temporary index for growing segments and sealed segments not yet indexed, improving search performance.</li>      
        <li>Milvus will eventually seals and indexes all segments, but enabling this optimizes search performance for immediate queries following data insertion.</li>      
        <li>This defaults to true, indicating that Milvus creates temporary index for growing segments and the sealed segments that are not indexed upon searches.</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.nlist`

<table id="queryNode.segcore.interimIndex.nlist">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        interim index nlist, recommend to set sqrt(chunkRows), must smaller than chunkRows/8      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.nprobe`

<table id="queryNode.segcore.interimIndex.nprobe">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        nprobe to search small index, based on your accuracy requirement, must smaller than nlist      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.subDim`

<table id="queryNode.segcore.interimIndex.subDim">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        interim index sub dim, recommend to (subDim % vector dim == 0)      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.refineRatio`

<table id="queryNode.segcore.interimIndex.refineRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        interim index parameters, should set to be >= 1.0      </td>
      <td>4.5</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.indexBuildRatio`

<table id="queryNode.segcore.interimIndex.indexBuildRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the ratio of building interim index rows count with max row count of a flush segment, should set to be < 1.0      </td>
      <td>0.1</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.asyncGrowingBuild`

<table id="queryNode.segcore.interimIndex.asyncGrowingBuild">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Build the first growing interim index in a background pool instead of on the insert path, so that inserts are not slowed down by index building. Applies when <code>interimIndex.enableIndex</code> is true.</li>
        <li>Hot-updatable; a change only affects growing segments created afterwards — existing growing segments keep the build mode they were created with.</li>
        <li>Set true to enable the asynchronous build; false keeps the legacy synchronous build.</li>
      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.asyncGrowingFinalizeBudgetMs`

<table id="queryNode.segcore.interimIndex.asyncGrowingFinalizeBudgetMs">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum estimated time in milliseconds allowed for the final locked catch-up of an async growing interim index: the remaining gap after a catch-up round must be estimated to finish within this budget for the index to be published. Hot-updatable; a change only affects growing segments created afterwards.      </td>
      <td>20</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.asyncGrowingCatchupDeadlineMs`

<table id="queryNode.segcore.interimIndex.asyncGrowingCatchupDeadlineMs">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Maximum total time in milliseconds for async growing interim-index catch-up after the first build.</li>
        <li>When the deadline expires before the final gap fits the finalize budget (<code>asyncGrowingFinalizeBudgetMs</code>), the unpublished index is discarded and the segment permanently falls back to raw (brute-force) search instead of retrying.</li>
        <li>Hot-updatable; a change only affects growing segments created afterwards.</li>
      </td>
      <td>30000</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.refineQuantType`

<table id="queryNode.segcore.interimIndex.refineQuantType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Data representation of SCANN_DVR index, options: 'NONE', 'FLOAT16', 'BFLOAT16' and 'UINT8'      </td>
      <td>NONE</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.refineWithQuant`

<table id="queryNode.segcore.interimIndex.refineWithQuant">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        whether to use refineQuantType to refine for faster but loss a little precision      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.denseVectorIndexType`

<table id="queryNode.segcore.interimIndex.denseVectorIndexType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Dense vector intermin index type      </td>
      <td>IVF_FLAT_CC</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.memExpansionRate`

<table id="queryNode.segcore.interimIndex.memExpansionRate">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        extra memory needed by building interim index      </td>
      <td>1.15</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.buildParallelRate`

<table id="queryNode.segcore.interimIndex.buildParallelRate">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the ratio of building interim index parallel matched with cpu num      </td>
      <td>0.5</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.interimIndex.growingBuildThreadRate`

<table id="queryNode.segcore.interimIndex.growingBuildThreadRate">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The ratio of the interim index build thread pool that one growing segment index build may use, resolved as round(rate * pool size) and clamped to [1, pool size]. 0 means single threaded      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.multipleChunkedEnable`

<table id="queryNode.segcore.multipleChunkedEnable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Deprecated. Enable multiple chunked search      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.enableGeometryCache`

<table id="queryNode.segcore.enableGeometryCache">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable geometry cache for geometry data      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.enableGISSplitFusion`

<table id="queryNode.segcore.enableGISSplitFusion">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable GIS filter coarse/refine split + same-column fusion optimization      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.warmup.scalarField`

<table id="queryNode.segcore.tieredStorage.warmup.scalarField">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>options: sync, async, disable.</li>      
        <li>Specifies the timing for warming up the Tiered Storage cache.</li>      
        <li>- "sync": data will be loaded into the cache before a segment is considered loaded.</li>      
        <li>- "async": data will be loaded into the cache asynchronously in the background after a segment is loaded.</li>      
        <li>- "disable": data will not be proactively loaded into the cache, and loaded only if needed by search/query tasks.</li>      
        <li>Defaults to "sync", except for vector field which defaults to "disable".</li>      </td>
      <td>sync</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.warmup.scalarIndex`

<table id="queryNode.segcore.tieredStorage.warmup.scalarIndex">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>options: sync, async, disable.</li>      
        <li>Cache warmup for scalar indexes and the system PK index.</li>      
        <li>Defaults to "sync".</li>      </td>
      <td>sync</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.warmup.vectorField`

<table id="queryNode.segcore.tieredStorage.warmup.vectorField">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        cache warmup for vector field raw data is by default disabled.      </td>
      <td>disable</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.memoryLowWatermarkRatio`

<table id="queryNode.segcore.tieredStorage.memoryLowWatermarkRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>If evictionEnabled is true, a background thread will run every evictionIntervalMs to determine if an</li>      
        <li>eviction is necessary and the amount of data to evict from memory/disk.</li>      
        <li>- If the current memory/disk usage exceeds the high watermark, an eviction will be triggered to evict data from memory/disk</li>      
        <li>  until the memory/disk usage is below the low watermark.</li>      
        <li>- The max amount of memory/disk that can be used for cache is controlled by overloadedMemoryThresholdPercentage and diskMaxUsagePercentage.</li>      </td>
      <td>0.75</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.evictionEnabled`

<table id="queryNode.segcore.tieredStorage.evictionEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Enable eviction for Tiered Storage. Defaults to false.</li>      
        <li>Note that if eviction is enabled, cache data loaded during sync warmup is also subject to eviction.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.backgroundEvictionEnabled`

<table id="queryNode.segcore.tieredStorage.backgroundEvictionEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Enable background eviction for Tiered Storage. Defaults to false.</li>      
        <li>Background eviction is used to do periodic eviction in a separate thread.</li>      
        <li>And it will only work when both 'evictionEnabled' and 'backgroundEvictionEnabled' are set to 'true'.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.cacheTtl`

<table id="queryNode.segcore.tieredStorage.cacheTtl">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Time in seconds after which an unaccessed cache cell will be evicted. 'backgroundEvictionEnabled' is required.</li>      
        <li>If a cached data hasn't been accessed again after this time since its last access, it will be evicted.</li>      
        <li>If set to 0, time based eviction is disabled.</li>      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.storageUsageTrackingEnabled`

<table id="queryNode.segcore.tieredStorage.storageUsageTrackingEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable storage usage tracking for Tiered Storage. Defaults to false.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.tieredStorage.lazyColumnGroupEnabled`

<table id="queryNode.segcore.tieredStorage.lazyColumnGroupEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        When enabled, Storage V3 manifest fields with warmup=disable and no load-time side effects defer projected ChunkReader, translator, and cache creation until first access.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.knowhereScoreConsistency`

<table id="queryNode.segcore.knowhereScoreConsistency">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable knowhere strong consistency score computation logic      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.mutatePoolSizeFactor`

<table id="queryNode.segcore.mutatePoolSizeFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        size factor (CPUNum * factor) of the online-write cgo pool for segment insert/delete; isolated from the load/management pool so segment loading cannot starve online writes      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.dynamicPoolSizeFactor`

<table id="queryNode.segcore.dynamicPoolSizeFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        size factor (CPUNum * factor) of the dynamic cgo pool for segment create/release/statistics/index-info      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.deletePoolSizeFactor`

<table id="queryNode.segcore.deletePoolSizeFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        size factor (CPUNum * factor) of the DeleteBatch dispatch pool      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.storageV2.cellTargetSizeBytes`

<table id="queryNode.segcore.storageV2.cellTargetSizeBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Target average byte size per storage v2 cache cell. Parquet row groups are greedily packed so that rgs_per_cell * avg_row_group_size ≈ this target. Each cell always contains at least one row group and cells never cross file boundaries. Tune larger for bigger batch IO (fewer cells) or smaller to get finer cache granularity. Default 4 MiB.      </td>
      <td>4194304</td>
    </tr>
  </tbody>
</table>


## `queryNode.segcore.deleteDumpBatchSize`

<table id="queryNode.segcore.deleteDumpBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Batch size for delete snapshot dump in segcore.      </td>
      <td>10000</td>
    </tr>
  </tbody>
</table>


## `queryNode.fmindexCostRatio`

<table id="queryNode.fmindexCostRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        FM-index count-first guard threshold. An FMINDEX-accelerated LIKE (prefix/infix/suffix and general LIKE with interior wildcards) runs through the index only when occ * sa_sample_rate < fmindexCostRatio * total_tokens; otherwise it falls back to the raw-data scan (all paths are exact, this only picks the cheaper one). For the anchored forms the index answer is exact; for general LIKE it is candidate generation followed by an exact recheck of the candidate rows on the original VARCHAR data. The bound prices only FM locate, not the recheck bytes, so it stays row-length invariant only for the anchored forms; very long rows with unselective fragments may be routed to a path slower than the scan. Must be in (0, 1]; larger favors the index. Default 0.001 is the conservative crossover measured in benchmarks.      </td>
      <td>0.001</td>
    </tr>
  </tbody>
</table>


## `queryNode.loadMemoryUsageFactor`

<table id="queryNode.loadMemoryUsageFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The multiply factor of calculating the memory usage while loading segments      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.enableDisk`

<table id="queryNode.enableDisk">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable querynode load disk index, and search on disk index      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.cache.memoryLimit`

<table id="queryNode.cache.memoryLimit">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Deprecated: 2 GB, 2 * 1024 *1024 *1024      </td>
      <td>2147483648</td>
    </tr>
  </tbody>
</table>


## `queryNode.cache.readAheadPolicy`

<table id="queryNode.cache.readAheadPolicy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The read ahead policy of chunk cache, options: `normal, random, sequential, willneed, dontneed`      </td>
      <td>willneed</td>
    </tr>
  </tbody>
</table>


## `queryNode.cache.warmup`

<table id="queryNode.cache.warmup">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>options: async, sync, disable. </li>      
        <li>Specifies the necessity for warming up the chunk cache. </li>      
        <li>1. If set to "sync" or "async" the original vector data will be synchronously/asynchronously loaded into the </li>      
        <li>chunk cache during the load process. This approach has the potential to substantially reduce query/search latency</li>      
        <li>for a specific duration post-load, albeit accompanied by a concurrent increase in disk usage;</li>      
        <li>2. If set to "disable" original vector data will only be loaded into the chunk cache during search/query.</li>      </td>
      <td>disable</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.vectorField`

<table id="queryNode.mmap.vectorField">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable mmap for loading vector data      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.vectorIndex`

<table id="queryNode.mmap.vectorIndex">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable mmap for loading vector index      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.scalarField`

<table id="queryNode.mmap.scalarField">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable mmap for loading scalar data      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.scalarIndex`

<table id="queryNode.mmap.scalarIndex">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable mmap for loading scalar index      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.jsonShredding`

<table id="queryNode.mmap.jsonShredding">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable mmap for loading json stats      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.growingMmapEnabled`

<table id="queryNode.mmap.growingMmapEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Enable memory mapping (mmap) to optimize the handling of growing raw data.</li>      
        <li>By activating this feature, the memory overhead associated with newly added or modified data will be significantly minimized.</li>      
        <li>However, this optimization may come at the cost of a slight decrease in query latency for the affected data segments.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.fixedFileSizeForMmapAlloc`

<table id="queryNode.mmap.fixedFileSizeForMmapAlloc">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        tmp file size for mmap chunk manager      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.mmap.maxDiskUsagePercentageForMmapAlloc`

<table id="queryNode.mmap.maxDiskUsagePercentageForMmapAlloc">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        disk percentage used in mmap chunk manager      </td>
      <td>50</td>
    </tr>
  </tbody>
</table>


## `queryNode.indexOffsetCacheEnabled`

<table id="queryNode.indexOffsetCacheEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable index offset cache for some scalar indexes, now is just for bitmap index, enable this param can improve performance for retrieving raw data from index      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.maxQueueWaitRatio`

<table id="queryNode.scheduler.maxQueueWaitRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The share of the time a read task (search/query) has left before its deadline, at the moment it is queued, that it may wait in the queue. The resulting per-task limit is additionally capped by <code>maxQueueWait</code>; a task without a deadline may wait up to <code>maxQueueWait</code>.</li>
        <li>A task is refused at enqueue when the queue wait observed over <code>queueWaitSustainWindow</code> already exceeds half of its limit, so that the proxy can turn to another replica while the request still has time left. Without another eligible replica, the refusal is returned to the caller. Once let in, a task runs even if it waits past this limit; it is dropped only after waiting four times the limit.</li>
        <li>Query tasks issued internally by delete-by-expression operations are exempt from this wait limit; queue capacity and deadlines still apply.</li>
        <li>0 disables the limit: a task waits until it is executed or its deadline passes. The default changed from <code>0</code> to <code>0.15</code> in Milvus 3.0.8.</li>
      </td>
      <td>0.15</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.maxQueueWait`

<table id="queryNode.scheduler.maxQueueWait">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Caps the per-task queue wait limit for a read task when <code>maxQueueWaitRatio</code> is positive: the effective limit is the remaining time before the task's deadline multiplied by <code>maxQueueWaitRatio</code>, further capped by <code>maxQueueWait</code> — so short-deadline tasks can have a lower limit than <code>maxQueueWait</code>. Admission refuses a read task whose sustained wait exceeds half of the effective limit, and a task that has already been admitted is dropped once its wait exceeds four times the effective limit. A task without a deadline may wait up to <code>maxQueueWait</code>. A value of <code>0</code> or less sets no cap. It supports duration strings such as 500ms and 1s.      </td>
      <td>1s</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.queueWaitSustainWindow`

<table id="queryNode.scheduler.queueWaitSustainWindow">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>How long the queue wait must stay above half of a read task's queue wait limit before the task is refused when it is queued.</li>
        <li>Admission judges by the shortest wait seen over this trailing window and the wait of the task at the head of the queue, so that a short burst that drains quickly does not refuse healthy requests.</li>
        <li>0 judges by the wait of the task at the head of the queue alone. It supports duration strings such as 50ms and 100ms; a bare number is interpreted as milliseconds.</li>
      </td>
      <td>100ms</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.maxReadConcurrentRatio`

<table id="queryNode.scheduler.maxReadConcurrentRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>maxReadConcurrentRatio is the concurrency ratio of read task (search task and query task).</li>      
        <li>Max read concurrency would be the value of hardware.GetCPUNum * maxReadConcurrentRatio.</li>      
        <li>It defaults to 2.0, which means max read concurrency would be the value of hardware.GetCPUNum * 2.</li>      
        <li>Max read concurrency must greater than or equal to 1, and less than or equal to hardware.GetCPUNum * 100.</li>      
        <li>(0, 100]</li>      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.cpuRatio`

<table id="queryNode.scheduler.cpuRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ratio used to estimate read task cpu usage.      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.scheduleReadPolicy.name`

<table id="queryNode.scheduler.scheduleReadPolicy.name">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>fifo: A FIFO queue support the schedule.</li>      
        <li>user-task-polling:</li>      
        <li>	The user's tasks will be polled one by one and scheduled.</li>      
        <li>	Scheduling is fair on task granularity.</li>      
        <li>	The policy is based on the username for authentication.</li>      
        <li>	And an empty username is considered the same user.</li>      
        <li>	When there are no multi-users, the policy decay into FIFO.</li>      </td>
      <td>fifo</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.scheduleReadPolicy.taskQueueExpire`

<table id="queryNode.scheduler.scheduleReadPolicy.taskQueueExpire">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Control how long (many seconds) that queue retains since queue is empty      </td>
      <td>60</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.scheduleReadPolicy.taskDeadlineAdvance`

<table id="queryNode.scheduler.scheduleReadPolicy.taskDeadlineAdvance">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Advance duration for cleaning queued query node read tasks before their context deadline. It supports duration strings such as 50ms and 1s. A bare number is interpreted as milliseconds for compatibility.      </td>
      <td>50ms</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.scheduleReadPolicy.enableCrossUserGrouping`

<table id="queryNode.scheduler.scheduleReadPolicy.enableCrossUserGrouping">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable Cross user grouping when using user-task-polling policy. (Disable it if user's task can not merge each other)      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.scheduler.scheduleReadPolicy.maxPendingTaskPerUser`

<table id="queryNode.scheduler.scheduleReadPolicy.maxPendingTaskPerUser">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Max pending task per user in scheduler      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `queryNode.grouping.nqMergeRatio`

<table id="queryNode.grouping.nqMergeRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum ratio between merged total NQ and the smaller task NQ when grouping query node read tasks.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `queryNode.grouping.maxDeadlineMergeGap`

<table id="queryNode.grouping.maxDeadlineMergeGap">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum allowed gap between task context deadlines when grouping query node read tasks. Tasks with only one deadline cannot be grouped. Set a negative duration to disable this check.      </td>
      <td>50ms</td>
    </tr>
  </tbody>
</table>


## `queryNode.migrateDataTimeout`

<table id="queryNode.migrateDataTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Duration string (e.g. 10s, 3m). After this duration, a stopping query node stops waiting for data migration if no other active query node is available.      </td>
      <td>10s</td>
    </tr>
  </tbody>
</table>


## `queryNode.search.enableResultZeroCopy`

<table id="queryNode.search.enableResultZeroCopy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        When true, delegator passes reduced SearchResultData directly instead of re-marshaling to SlicedBlob. Toggle at runtime for instant fallback.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.levelZeroForwardPolicy`

<table id="queryNode.levelZeroForwardPolicy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        delegator level zero deletion forward policy, possible option["FilterByBF", "RemoteLoad"]      </td>
      <td>FilterByBF</td>
    </tr>
  </tbody>
</table>


## `queryNode.streamingDeltaForwardPolicy`

<table id="queryNode.streamingDeltaForwardPolicy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        delegator streaming deletion forward policy, possible option["FilterByBF", "Direct"]      </td>
      <td>FilterByBF</td>
    </tr>
  </tbody>
</table>


## `queryNode.forwardBatchSize`

<table id="queryNode.forwardBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the batch size delegator uses for forwarding stream delete in loading procedure      </td>
      <td>4194304</td>
    </tr>
  </tbody>
</table>


## `queryNode.delegatorPostLoadConcurrencyFactor`

<table id="queryNode.delegatorPostLoadConcurrencyFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        delegator post-load concurrency factor after worker LoadSegments returns. Concurrency is hardware.GetCPUNum * factor      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.enabled`

<table id="queryNode.exprCache.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable the expression result cache. The cache stores full-row filtered-bitmap results of scalar expressions and applies to sealed segments only; growing segments and not-yet-indexed sealed segments are never cached.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.mode`

<table id="queryNode.exprCache.mode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Cache mode: <code>disk</code> or <code>memory</code>. Both modes apply to sealed segments only.      </td>
      <td>disk</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.minEvalDurationUs`

<table id="queryNode.exprCache.minEvalDurationUs">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        global latency filter: skip expressions that eval faster than this (0=disabled)      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.admissionThreshold`

<table id="queryNode.exprCache.admissionThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Per-cache-key frequency admission for memory and disk mode: an expression result is cached only after it has been observed this many times (1 = no gating). Observations are counted by a per-process frequency tracker that decays over time (see <code>admissionDecayInterval</code>).      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.admissionDecayInterval`

<table id="queryNode.exprCache.admissionDecayInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Per-process admission observations between frequency halvings; cache hits do not count toward the decay. Invalid or non-positive values use 100000. Refreshing the cache rebuilds it.      </td>
      <td>100000</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.materialization.maxBytes`

<table id="queryNode.exprCache.materialization.maxBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Max transient heap memory for full expression-cache bitmap materializations in memory and disk modes. When the budget is exhausted, queries still run — the affected results are simply computed without a materialized (cached) bitmap.      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.memory.maxBytes`

<table id="queryNode.exprCache.memory.maxBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        max memory for expression cache in memory mode (default 256MB)      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.memory.compressionEnabled`

<table id="queryNode.exprCache.memory.compressionEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable Roaring/Raw adaptive compression in memory mode      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.disk.maxBytes`

<table id="queryNode.exprCache.disk.maxBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        max total disk usage for expression cache in disk mode (default 10GB)      </td>
      <td>10737418240</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.disk.maxFileSizeBytes`

<table id="queryNode.exprCache.disk.maxFileSizeBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        max file size per sealed segment in disk mode (default 256MB)      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.singleFlight.enabled`

<table id="queryNode.exprCache.singleFlight.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Coalesce concurrent cache misses of the same full-row expression on sealed segments: the first request computes, followers wait and reuse its result. Requires <code>exprCache.enabled</code>.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.singleFlight.maxWaitMs`

<table id="queryNode.exprCache.singleFlight.maxWaitMs">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum synchronous single-flight wait in milliseconds (1-60000). On timeout a follower stops waiting and computes the result independently, so a slow leader cannot stall queries.      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.singleFlight.maxFlights`

<table id="queryNode.exprCache.singleFlight.maxFlights">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum live single-flight records, including detached records held by readers. Beyond the limit, new misses compute independently.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.singleFlight.maxWaiters`

<table id="queryNode.exprCache.singleFlight.maxWaiters">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum concurrent single-flight followers per process. Tune below the available query worker capacity so followers do not occupy all workers.      </td>
      <td>64</td>
    </tr>
  </tbody>
</table>


## `queryNode.exprCache.singleFlight.maxWaitersPerKey`

<table id="queryNode.exprCache.singleFlight.maxWaitersPerKey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum concurrent single-flight followers per expression snapshot. Beyond the limit, additional requests of the same expression compute independently.      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>


## `queryNode.dataSync.flowGraph.maxQueueLength`

<table id="queryNode.dataSync.flowGraph.maxQueueLength">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of task queue cache in flow graph in query node.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `queryNode.dataSync.flowGraph.maxParallelism`

<table id="queryNode.dataSync.flowGraph.maxParallelism">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of tasks executed in parallel in the flowgraph      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `queryNode.dataSync.dmlMicroBatch.maxMsgNum`

<table id="queryNode.dataSync.dmlMicroBatch.maxMsgNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of DML messages in one micro-batch drained by query node data sync pipeline. The batcher only drains already buffered messages and does not wait for more messages.      </td>
      <td>8</td>
    </tr>
  </tbody>
</table>


## `queryNode.enableSegmentPrune`

<table id="queryNode.enableSegmentPrune">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        use partition stats to prune data in search/query on shard delegator      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `queryNode.queryStreamBatchSize`

<table id="queryNode.queryStreamBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        return min batch size of stream query      </td>
      <td>4194304</td>
    </tr>
  </tbody>
</table>


## `queryNode.queryStreamMaxBatchSize`

<table id="queryNode.queryStreamMaxBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        return max batch size of stream query      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>


## `queryNode.enableSegmentFilter`

<table id="queryNode.enableSegmentFilter">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable delegator-side segment filtering using PK predicates (min/max + bloom filter).      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.bloomFilterApplyParallelFactor`

<table id="queryNode.bloomFilterApplyParallelFactor">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        parallel factor when to apply pk to bloom filter, default to 2*CPU_CORE_NUM      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>


## `queryNode.workerPooling.size`

<table id="queryNode.workerPooling.size">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        the size for worker querynode client pool      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `queryNode.idfOracle.preload`

<table id="queryNode.idfOracle.preload">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to parse and merge BM25 stats into current during load before first target. When false, stats are only written to disk and loaded on first SyncDistribution.      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `queryNode.idfOracle.readBufferSize`

<table id="queryNode.idfOracle.readBufferSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Read buffer size in bytes for streaming BM25 stats from remote storage. Reduces per-read overhead through the storage SDK.      </td>
      <td>4194304</td>
    </tr>
  </tbody>
</table>


## `queryNode.idfOracle.bm25StatsBytesPerEntry`

<table id="queryNode.idfOracle.bm25StatsBytesPerEntry">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Estimated memory cost (bytes) per entry in BM25 stats rowsWithToken map for memory accounting. Empirical measurement: 12-19.5 bytes/entry depending on map fill ratio. Increase if cache eviction is too lax; decrease to load more segments concurrently.      </td>
      <td>20</td>
    </tr>
  </tbody>
</table>


## `queryNode.ip`

<table id="queryNode.ip">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        TCP/IP address of queryNode. If not specified, use the first unicastable address      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `queryNode.port`

<table id="queryNode.port">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        TCP port of queryNode      </td>
      <td>21123</td>
    </tr>
  </tbody>
</table>


## `queryNode.grpc.serverMaxSendSize`

<table id="queryNode.grpc.serverMaxSendSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the queryNode can send, unit: byte      </td>
      <td>536870912</td>
    </tr>
  </tbody>
</table>


## `queryNode.grpc.serverMaxRecvSize`

<table id="queryNode.grpc.serverMaxRecvSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the queryNode can receive, unit: byte      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `queryNode.grpc.clientMaxSendSize`

<table id="queryNode.grpc.clientMaxSendSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the clients on queryNode can send, unit: byte      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `queryNode.grpc.clientMaxRecvSize`

<table id="queryNode.grpc.clientMaxRecvSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size of each RPC request that the clients on queryNode can receive, unit: byte      </td>
      <td>536870912</td>
    </tr>
  </tbody>
</table>


