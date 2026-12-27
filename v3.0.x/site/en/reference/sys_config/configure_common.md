---
id: configure_common.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure common for Milvus.
---

# common-related Configurations



## `common.cloud.clusterId`

<table id="common.cloud.clusterId">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Cloud cluster ID. Leave empty to use Talon's default namespace. Otherwise Talon uses &lt;clusterId&gt;-&lt;type&gt;-&lt;case-mode&gt;, with all for enabledStages=all and meta for manifest, load_open, or both.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.cloud.instanceType`

<table id="common.cloud.instanceType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Cloud instance type. VectorLake selects the VectorLake namespace type regardless of classType.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.cloud.classType`

<table id="common.cloud.classType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Cloud class type. For non-VectorLake instances, Talon uses Tiered when classType is Tiered and others otherwise.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.defaultPartitionName`

<table id="common.defaultPartitionName">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Name of the default partition when a collection is created      </td>
      <td>_default</td>
    </tr>
  </tbody>
</table>


## `common.defaultIndexName`

<table id="common.defaultIndexName">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Name of the index when it is created with name unspecified      </td>
      <td>_default_idx</td>
    </tr>
  </tbody>
</table>


## `common.indexSliceSize`

<table id="common.indexSliceSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Index slice size in MB      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `common.loadTransientBudgetBytes`

<table id="common.loadTransientBudgetBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Process-wide transient memory budget in bytes shared by scalar index V3 entry streaming and storage v2/v3 field-data loading. It gates in-flight transient data across concurrent load tasks. Lower values reduce peak transient memory at the cost of load throughput. Oversized requests are still allowed to proceed exclusively to guarantee progress. Set to 0 to disable the limit.      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.threadCoreCoefficient.highPriority`

<table id="common.threadCoreCoefficient.highPriority">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        This parameter specify how many times the number of threads is the number of cores in high priority pool      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `common.threadCoreCoefficient.middlePriority`

<table id="common.threadCoreCoefficient.middlePriority">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Thread-to-core ratio for the middle priority pool; follows maxThreadsSize.      </td>
      <td>5</td>
    </tr>
  </tbody>
</table>


## `common.threadCoreCoefficient.lowPriority`

<table id="common.threadCoreCoefficient.lowPriority">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        This parameter specify how many times the number of threads is the number of cores in low priority pool      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `common.threadCoreCoefficient.maxThreadsSize`

<table id="common.threadCoreCoefficient.maxThreadsSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum thread count for the high, middle and low priority pools; only effective when greater than 0. Does not limit the search fanout pool.      </td>
      <td>16</td>
    </tr>
  </tbody>
</table>


## `common.gracefulTime`

<table id="common.gracefulTime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        milliseconds. it represents the interval (in ms) by which the request arrival time needs to be subtracted in the case of Bounded Consistency.      </td>
      <td>60000</td>
    </tr>
  </tbody>
</table>


## `common.gracefulStopTimeout`

<table id="common.gracefulStopTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        seconds. it will force quit the server if the graceful stop process is not completed during this time.      </td>
      <td>1800</td>
    </tr>
  </tbody>
</table>


## `common.parquetStatsSkipIndex.enabled`

<table id="common.parquetStatsSkipIndex.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        whether to skip parquet stats index when reading; set true to enable skipping.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.storageType`

<table id="common.storageType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        please adjust in embedded Milvus: local, available values are [local, remote], value minio is deprecated, use remote instead      </td>
      <td>remote</td>
    </tr>
  </tbody>
</table>


## `common.storage.manifestTransactionRetryLimit`

<table id="common.storage.manifestTransactionRetryLimit">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of retry attempts for V3 storage manifest transaction commits on optimistic concurrency conflicts      </td>
      <td>10</td>
    </tr>
  </tbody>
</table>


## `common.storage.stv2.splitSystemColumn.enabled`

<table id="common.storage.stv2.splitSystemColumn.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable split system column policy in storage v2      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.storage.stv2.splitSystemColumn.includePK`

<table id="common.storage.stv2.splitSystemColumn.includePK">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        whether split system column policy include pk field      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.storage.stv2.splitByAvgSize.enabled`

<table id="common.storage.stv2.splitByAvgSize.enabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable split by average size policy in storage v2      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.storage.stv2.splitByAvgSize.threshold`

<table id="common.storage.stv2.splitByAvgSize.threshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        split by average size policy threshold(in bytes) in storage v2      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `common.storage.enableGrowingSourceFlush`

<table id="common.storage.enableGrowingSourceFlush">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable flushing growing segment payload from QueryNode growing source through StorageV3 manifest path      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.storage.iops.initialRate`

<table id="common.storage.iops.initialRate">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Initial ObjectStore request rate used by the Lance AIMD limiter for External Table reads.</li>      
        <li>The value must be greater than 0. Values above a positive maxRate are reduced to maxRate.</li>      
        <li>The default matches the milvus-storage default.</li>      </td>
      <td>2000</td>
    </tr>
  </tbody>
</table>


## `common.storage.iops.maxRate`

<table id="common.storage.iops.maxRate">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Maximum request rate allowed by the Lance AIMD limiter for External Table reads.</li>      
        <li>Set to 0 to disable the rate ceiling. This is not a strict aggregate limit across all filesystem instances.</li>      
        <li>The default matches the milvus-storage default.</li>      </td>
      <td>5000</td>
    </tr>
  </tbody>
</table>


## `common.storage.externalVector.partialNullPolicy`

<table id="common.storage.externalVector.partialNullPolicy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Policy for parent-valid external dense-vector rows containing a mix of valid and null child elements.</li>      
        <li>Options: error, null. error rejects the row as malformed input; null promotes the whole row to a row-level null when the field is nullable.</li>      
        <li>Rows whose child elements are all null are always promoted to row-level null for nullable fields, regardless of this setting.</li>      </td>
      <td>error</td>
    </tr>
  </tbody>
</table>


## `common.storage.externalSparseVector.conversionMemoryLimit`

<table id="common.storage.externalSparseVector.conversionMemoryLimit">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Positive byte budget for estimated additional buffers per external sparse-vector normalization call. Includes output, Arrow offsets/validity, sorting and encoding scratch; excludes source data, allocator overhead and other concurrent calls. Ordered Binary arrays reused without conversion are exempt. Requires a restart.      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.mode`

<table id="common.storage.talon.mode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Remote milvus-storage read routing within enabledStages: 0 disables Talon, 1 routes all reads through Talon, and 2 routes only small reads. Requires a restart.      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.enabledStages`

<table id="common.storage.talon.enabledStages">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Comma-separated Talon read stages: all preserves unrestricted routing; load_open enables QueryNode milvus-storage reader-open metadata, including footers; manifest enables QueryNode segment-manifest reads during load. Combine load_open,manifest to enable both. Other reads use origin storage when stages are restricted. Cannot combine all with other stages. Requires a restart.      </td>
      <td>all</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.enableForExternalTable`

<table id="common.storage.talon.enableForExternalTable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Apply the configured Talon read routing to remote External Tables when mode is 1 or 2. Requires a restart.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.smallReadThreshold`

<table id="common.storage.talon.smallReadThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Inclusive request size threshold in bytes for Talon mode 2, before EOF clamping. Defaults to 512 KiB. Valid range: [1, 1048576]. Requires a restart.      </td>
      <td>524288</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.coordinator`

<table id="common.storage.talon.coordinator">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Talon coordinator address (host:port), required when Talon mode is 1 or 2. Requires a restart.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.blockSize`

<table id="common.storage.talon.blockSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Talon block size in bytes; must be greater than 0. Requires a restart.      </td>
      <td>268435456</td>
    </tr>
  </tbody>
</table>


## `common.storage.talon.maxIdlePerAddr`

<table id="common.storage.talon.maxIdlePerAddr">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum idle TCP connections per peer in each Talon pool. Must be greater than 0; does not limit active connections. Requires a restart.      </td>
      <td>256</td>
    </tr>
  </tbody>
</table>


## `common.storage.useLoonFFI`

<table id="common.storage.useLoonFFI">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to use Storage V3 for new writes and compaction output. This parameter is refreshable.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.arrow.cpuThreadPoolCoefficient`

<table id="common.arrow.cpuThreadPoolCoefficient">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Coefficient for the process-wide Arrow CPU pool, which is also the worker count of the shared storage runtime.</li>
        <li>The pool size resolves to the number of CPU cores multiplied by this coefficient (at least 1), capped by <code>common.arrow.cpuThreadPoolMaxCapacity</code> when that value is greater than 0.</li>
        <li>Setting this to 0 uses the number of CPU cores and ignores the max capacity.</li>
        <li>Must be a finite, non-negative number. These settings configure the storage runtime once at startup and are shared by all components in the process; changing them requires a restart. This parameter is not exported to the default configuration file.</li>
      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `common.arrow.cpuThreadPoolMaxCapacity`

<table id="common.arrow.cpuThreadPoolMaxCapacity">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Upper bound on the Arrow CPU pool and shared storage runtime worker count. 0 disables the cap.</li>
        <li>Has no effect when <code>common.arrow.cpuThreadPoolCoefficient</code> is 0.</li>
        <li>Must be a non-negative integer. Changing this setting requires a restart.</li>
      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.arrow.ioThreadPoolCoefficient`

<table id="common.arrow.ioThreadPoolCoefficient">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Multiplier used to size the process-wide Arrow IO thread pool. The resulting pool size also sets the maximum number of blocking threads in the shared Rust (Tokio) runtime used by milvus-storage.</li>
        <li>The pool size resolves to the number of CPU cores multiplied by this coefficient (at least 1), capped by <code>common.arrow.ioThreadPoolMaxCapacity</code> when that value is greater than 0.</li>
        <li>Setting this to 0 uses 8 threads and ignores the max capacity. Note that this differs from the CPU pool, where 0 means the number of CPU cores.</li>
        <li>Must be a finite, non-negative number. Changing this setting requires a restart. This parameter is not exported to the default configuration file.</li>
      </td>
      <td>1</td>
    </tr>
  </tbody>
</table>


## `common.arrow.ioThreadPoolMaxCapacity`

<table id="common.arrow.ioThreadPoolMaxCapacity">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Upper bound on the Arrow IO pool size and the blocking-thread limit of the shared Rust (Tokio) runtime used by milvus-storage. 0 disables the cap.</li>
        <li>Has no effect when <code>common.arrow.ioThreadPoolCoefficient</code> is 0.</li>
        <li>Must be a non-negative integer. Changing this setting requires a restart.</li>
      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.simdType`

<table id="common.simdType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Default value: auto</li>      
        <li>Valid values: [auto, avx512, avx2, avx, sse4_2]</li>      
        <li>This configuration is only used by querynode and indexnode, it selects CPU instruction set for Searching and Index-building.</li>      </td>
      <td>auto</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteMode`

<table id="common.diskWriteMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>This parameter controls the write mode of the local disk, which is used to write temporary data downloaded from remote storage.</li>      
        <li>Currently, only QueryNode uses 'common.diskWrite*' parameters. Support for other components will be added in the future.</li>      
        <li>The options include 'direct' and 'buffered'. The default value is 'buffered'.</li>      </td>
      <td>buffered</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteBufferSizeKb`

<table id="common.diskWriteBufferSizeKb">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Disk write buffer size in KB, used for both 'direct' and 'buffered' modes, default is 64KB.</li>      
        <li>Current valid range is [4, 65536]. If the value is not aligned to 4KB, it will be rounded up to the nearest multiple of 4KB.</li>      </td>
      <td>64</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteNumThreads`

<table id="common.diskWriteNumThreads">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>This parameter controls the number of writer threads used for disk write operations. The valid range is [0, hardware_concurrency].</li>      
        <li>It is designed to limit the maximum concurrency of disk write operations to reduce the impact on disk read performance.</li>      
        <li>For example, if you want to limit the maximum concurrency of disk write operations to 1, you can set this parameter to 1.</li>      
        <li>The default value is 0, which means the caller will perform write operations directly without using an additional writer thread pool.</li>      
        <li>In this case, the maximum concurrency of disk write operations is determined by the caller's thread pool size.</li>      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.refillPeriodUs`

<table id="common.diskWriteRateLimiter.refillPeriodUs">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        refill period in microseconds if disk rate limiter is enabled, default is 100000us (100ms)      </td>
      <td>100000</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.avgKBps`

<table id="common.diskWriteRateLimiter.avgKBps">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        average kilobytes per second if disk rate limiter is enabled, default is 262144KB/s (256MB/s)      </td>
      <td>262144</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.maxBurstKBps`

<table id="common.diskWriteRateLimiter.maxBurstKBps">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        max burst kilobytes per second if disk rate limiter is enabled, default is 524288KB/s (512MB/s)      </td>
      <td>524288</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.highPriorityRatio`

<table id="common.diskWriteRateLimiter.highPriorityRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>amplification ratio for high priority tasks if disk rate limiter is enabled, value <= 0 means ratio limit is disabled.</li>      
        <li>The ratio is the multiplication factor of the configured bandwidth.</li>      
        <li>For example, if the rate limit is 100KB/s, and the high priority ratio is 2, then the high priority tasks will be limited to 200KB/s.</li>      </td>
      <td>-1</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.middlePriorityRatio`

<table id="common.diskWriteRateLimiter.middlePriorityRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        amplification ratio for middle priority tasks if disk rate limiter is enabled, value <= 0 means ratio limit is disabled      </td>
      <td>-1</td>
    </tr>
  </tbody>
</table>


## `common.diskWriteRateLimiter.lowPriorityRatio`

<table id="common.diskWriteRateLimiter.lowPriorityRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        amplification ratio for low priority tasks if disk rate limiter is enabled, value <= 0 means ratio limit is disabled      </td>
      <td>-1</td>
    </tr>
  </tbody>
</table>


## `common.security.adminAuthEnabled`

<table id="common.security.adminAuthEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Whether the metrics port (default 9091) requires root HTTP Basic authentication</li>      
        <li>for /management/*, /log/level, /eventlog, /debug/pprof/* and the web console.</li>      
        <li>Probes and scrapes remain open; the retired /api/v1/health endpoint is no longer served.</li>      
        <li>Requests without Origin or Fetch Metadata must include X-Milvus-Admin-Request: true.</li>      
        <li>Use HTTPS for the browser console and preserve Fetch Metadata at the reverse proxy.</li>      
        <li>Root hashes are cached for 10 seconds; a failed refresh may reuse the last hash for</li>      
        <li>up to 10 minutes after its last fetch, including a password rotated during an outage.</li>      
        <li>A Proxy receiving a root credential notification revokes that cached hash and any</li>      
        <li>in-flight verification results; it returns 503 if the current hash cannot be fetched.</li>      
        <li>Other nodes and Proxies that have not received the notification retain the TTL policy.</li>      
        <li>Update graceful-shutdown and profiling clients before enabling. The eventlog gRPC</li>      
        <li>stream becomes loopback-only. This port remains plaintext: use a trusted network</li>      
        <li>or TLS proxy and rotate root with UpdateCredential, not defaultRootPassword.</li>      
        <li>Not settable through /management/config/alter. Watch milvus_admin_auth_total.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.security.superUsers`

<table id="common.security.superUsers">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The superusers will ignore some system check processes,</li>      
        <li>like the old password verification when updating the credential</li>      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.security.defaultRootPassword`

<table id="common.security.defaultRootPassword">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>default password for root user. The maximum length is 72 characters. </li>      
        <li>Large numeric passwords require double quotes to avoid yaml parsing precision issues.</li>      </td>
      <td>Milvus</td>
    </tr>
  </tbody>
</table>


## `common.security.passwordHashAlgorithm`

<table id="common.security.passwordHashAlgorithm">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Algorithm used to hash newly created or updated passwords: bcrypt or pbkdf2-sha512.</li>      
        <li>pbkdf2-sha512 is a FIPS-approved key derivation function. On a build with MILVUS_FIPS_ENABLED=ON it runs in the FIPS 140-3 Go Cryptographic Module.</li>      
        <li>Existing hashes keep working after a change and are rehashed only when the password is updated, including the root hash created at first startup.</li>      
        <li>Upgrade every node, and every cluster in a CDC topology, before selecting pbkdf2-sha512: older versions cannot verify these hashes, and they stop verifying after a downgrade.</li>      </td>
      <td>bcrypt</td>
    </tr>
  </tbody>
</table>


## `common.security.rootShouldBindRole`

<table id="common.security.rootShouldBindRole">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether the root user should bind a role when the authorization is enabled.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.security.enablePublicPrivilege`

<table id="common.security.enablePublicPrivilege">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable public privilege      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.security.credentialBrokerAllowedEndpoints`

<table id="common.security.credentialBrokerAllowedEndpoints">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Configured initial Broker URLs for external tables, including legacy Azure Brokers. The value is a JSON array string of HTTP(S) endpoint URLs, not a YAML list or a comma-separated string, for example <code>"[\"https://broker.example.com/token?scope=a,b\"]"</code>. An external table request whose <code>extfs.credential_endpoint</code> is not on this allow-list is rejected. Empty or <code>[]</code> denies all credential brokers. Redirects follow the storage SDK defaults; redirect targets are not checked. Changing this value requires restarting all Milvus components.      </td>
      <td>[]</td>
    </tr>
  </tbody>
</table>


## `common.session.ttl`

<table id="common.session.ttl">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        ttl value when session granting a lease to register service      </td>
      <td>15</td>
    </tr>
  </tbody>
</table>


## `common.session.retryTimes`

<table id="common.session.retryTimes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        retry times when session sending etcd requests      </td>
      <td>30</td>
    </tr>
  </tbody>
</table>


## `common.estimate.varCharLengthAvg`

<table id="common.estimate.varCharLengthAvg">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        average length considered per VarChar/Text field when estimating record size      </td>
      <td>256</td>
    </tr>
  </tbody>
</table>


## `common.estimate.dynamicFieldLengthAvg`

<table id="common.estimate.dynamicFieldLengthAvg">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        average length considered per JSON/Array/Geometry field when estimating record size      </td>
      <td>512</td>
    </tr>
  </tbody>
</table>


## `common.estimate.sparseFloatVectorSize`

<table id="common.estimate.sparseFloatVectorSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        fallback size (bytes) used when estimating sparse float vector fields      </td>
      <td>1200</td>
    </tr>
  </tbody>
</table>


## `common.locks.metrics.enable`

<table id="common.locks.metrics.enable">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        whether gather statistics for metrics locks      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.locks.threshold.info`

<table id="common.locks.threshold.info">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        minimum milliseconds for printing durations in info level      </td>
      <td>500</td>
    </tr>
  </tbody>
</table>


## `common.locks.threshold.warn`

<table id="common.locks.threshold.warn">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        minimum milliseconds for printing durations in warn level      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>


## `common.locks.maxWLockConditionalWaitTime`

<table id="common.locks.maxWLockConditionalWaitTime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        seconds before logging a wlock conditional wait that is taking long; the wait itself is not bounded by this value      </td>
      <td>600</td>
    </tr>
  </tbody>
</table>


## `common.traceLogMode`

<table id="common.traceLogMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        trace request info      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.bloomFilterEnabled`

<table id="common.bloomFilterEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        whether to load and apply bloom filter/pk stats on querynode      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.bloomFilterSize`

<table id="common.bloomFilterSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        bloom filter initial size      </td>
      <td>100000</td>
    </tr>
  </tbody>
</table>


## `common.bloomFilterType`

<table id="common.bloomFilterType">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        bloom filter type, support BasicBloomFilter and BlockedBloomFilter      </td>
      <td>BlockedBloomFilter</td>
    </tr>
  </tbody>
</table>


## `common.maxBloomFalsePositive`

<table id="common.maxBloomFalsePositive">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        max false positive rate for bloom filter      </td>
      <td>0.001</td>
    </tr>
  </tbody>
</table>


## `common.bloomFilterApplyBatchSize`

<table id="common.bloomFilterApplyBatchSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        batch size when to apply pk to bloom filter      </td>
      <td>1000</td>
    </tr>
  </tbody>
</table>


## `common.usePartitionKeyAsClusteringKey`

<table id="common.usePartitionKeyAsClusteringKey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        if true, do clustering compaction and segment prune on partition key field      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.useVectorAsClusteringKey`

<table id="common.useVectorAsClusteringKey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        if true, do clustering compaction and segment prune on vector field      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.enableVectorClusteringKey`

<table id="common.enableVectorClusteringKey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        if true, enable vector clustering key and vector clustering compaction      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.localRPCEnabled`

<table id="common.localRPCEnabled">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        enable local rpc for internal communication when mix or standalone mode.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.enableFastPB`

<table id="common.enableFastPB">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Enable fast protobuf decoding for RPC and internal search results. Set false to use the official protobuf decoder.      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.preferIPv6`

<table id="common.preferIPv6">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Prefer IPv6 addresses when automatically selecting the local IP.</li>      
        <li>If enabled, IPv6 ULA/global addresses will be prioritized ahead of IPv4.</li>      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.sync.taskPoolReleaseTimeoutSeconds`

<table id="common.sync.taskPoolReleaseTimeoutSeconds">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum time to wait for the task to finish and release resources in the pool      </td>
      <td>60</td>
    </tr>
  </tbody>
</table>


## `common.enabledOptimizeExpr`

<table id="common.enabledOptimizeExpr">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates whether to enable optimize expr      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.enableDriverPrefetch`

<table id="common.enableDriverPrefetch">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates whether to enable query driver prefetch in segcore.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.enabledJSONShredding`

<table id="common.enabledJSONShredding">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates sealedsegment whether to enable JSON key stats      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.enabledGrowingSegmentJSONShredding`

<table id="common.enabledGrowingSegmentJSONShredding">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates growingsegment whether to enable JSON key stats      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.enableConfigParamTypeCheck`

<table id="common.enableConfigParamTypeCheck">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates whether to enable config param type check      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.enablePosixMode`

<table id="common.enablePosixMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Specifies whether to run in POSIX mode for enhanced file system compatibility      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>


## `common.usingJSONShreddingForQuery`

<table id="common.usingJSONShreddingForQuery">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Indicates whether to use json stats when query      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `common.clusterID`

<table id="common.clusterID">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        cluster id      </td>
      <td>0</td>
    </tr>
  </tbody>
</table>


## `common.fileResource.mode.queryNode`

<table id="common.fileResource.mode.queryNode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        File resource mode for query node, options: [sync, close]. Default is sync.      </td>
      <td>sync</td>
    </tr>
  </tbody>
</table>


## `common.fileResource.mode.dataNode`

<table id="common.fileResource.mode.dataNode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        File resource mode for data node, options: [sync, ref, close]. Default is sync.      </td>
      <td>sync</td>
    </tr>
  </tbody>
</table>


## `common.fileResource.mode.proxy`

<table id="common.fileResource.mode.proxy">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        File resource mode for proxy, options: [sync, close]. Default is close.      </td>
      <td>close</td>
    </tr>
  </tbody>
</table>


## `common.fileResource.allowedPath`

<table id="common.fileResource.allowedPath">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        New file resources must use this complete object-key prefix (remote storage) or absolute directory (local storage). Existing registrations are not rechecked. Empty uses the object-storage root plus /file_resource for remote storage, or localStorage.path/file_resource for local storage. Local request paths may be relative to this directory. Restart required.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `common.fileResource.maxFileSize`

<table id="common.fileResource.maxFileSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum bytes accepted by a new AddFileResource registration, including actual reads. Existing registrations are not rechecked; must be positive.      </td>
      <td>64m</td>
    </tr>
  </tbody>
</table>


## `common.fileResource.downloadTimeout`

<table id="common.fileResource.downloadTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Timeout for reading a single file resource during registration or download. It accepts duration strings such as 30s or 5m.      </td>
      <td>5m</td>
    </tr>
  </tbody>
</table>


## `common.groupBy.maxGroups`

<table id="common.groupBy.maxGroups">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum number of groups allowed in GROUP BY aggregation, enforced both per segment and during cross-segment merge. Exceeding this limit fails the query.      </td>
      <td>100000</td>
    </tr>
  </tbody>
</table>


