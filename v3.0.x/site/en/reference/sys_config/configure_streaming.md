---
id: configure_streaming.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure streaming for Milvus.
---

# streaming-related Configurations

Any configuration related to the streaming service.

## `streaming.walBalancer.triggerInterval`

<table id="streaming.walBalancer.triggerInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The interval of balance task trigger at background, 1 min by default.</li>      
        <li>It's ok to set it into duration string, such as 30s or 1m30s, see time.ParseDuration</li>      </td>
      <td>1m</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.backoffInitialInterval`

<table id="streaming.walBalancer.backoffInitialInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The initial interval of balance task trigger backoff, 10 ms by default.</li>      
        <li>It's ok to set it into duration string, such as 30s or 1m30s, see time.ParseDuration</li>      </td>
      <td>10ms</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.backoffMultiplier`

<table id="streaming.walBalancer.backoffMultiplier">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The multiplier of balance task trigger backoff, 2 by default      </td>
      <td>2</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.backoffMaxInterval`

<table id="streaming.walBalancer.backoffMaxInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max interval of balance task trigger backoff, 5s by default.</li>      
        <li>It's ok to set it into duration string, such as 30s or 1m30s, see time.ParseDuration</li>      </td>
      <td>5s</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.operationTimeout`

<table id="streaming.walBalancer.operationTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The timeout of wal balancer operation, 30m by default.</li>      
        <li>If the operation exceeds this timeout, it will be canceled.</li>      </td>
      <td>30m</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.nodeLostGracePeriod`

<table id="streaming.walBalancer.nodeLostGracePeriod">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The wait time before assigning the pchannels of a streaming node that has left the session view to another streaming node, 5s by default.</li>      
        <li>It's ok to set it into duration string, such as 30s or 1m30s, see time.ParseDuration</li>      
        <li>It gives the old streaming node time to exit before another streaming node writes to the same wal.</li>      
        <li>It lowers the chance of two writers on one wal but does not rule it out. 0 disables the wait.</li>      </td>
      <td>5s</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.name`

<table id="streaming.walBalancer.balancePolicy.name">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The multiplier of balance task trigger backoff, 2 by default      </td>
      <td>vchannelFair</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.allowRebalance`

<table id="streaming.walBalancer.balancePolicy.allowRebalance">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Whether to allow rebalance, true by default.</li>      
        <li>If the rebalance is not allowed, only the lost wal recovery will be executed, the rebalance (move a pchannel from one node to another node) will be skipped.</li>      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.minRebalanceIntervalThreshold`

<table id="streaming.walBalancer.balancePolicy.minRebalanceIntervalThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The max interval of rebalance for each wal, 5m by default.      </td>
      <td>5m</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.allowRebalanceRecoveryLagThreshold`

<table id="streaming.walBalancer.balancePolicy.allowRebalanceRecoveryLagThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The threshold of recovery lag for rebalance, 1s by default.</li>      
        <li>If the recovery lag is greater than this threshold, the rebalance of current pchannel is not allowed.</li>      </td>
      <td>1s</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.vchannelFair.pchannelWeight`

<table id="streaming.walBalancer.balancePolicy.vchannelFair.pchannelWeight">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The weight of pchannel count in vchannelFair balance policy,</li>      
        <li>the pchannel count will more evenly distributed if the weight is greater, 0.4 by default</li>      </td>
      <td>0.4</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.vchannelFair.vchannelWeight`

<table id="streaming.walBalancer.balancePolicy.vchannelFair.vchannelWeight">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The weight of vchannel count in vchannelFair balance policy,</li>      
        <li>the vchannel count will more evenly distributed if the weight is greater, 0.3 by default</li>      </td>
      <td>0.3</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.vchannelFair.antiAffinityWeight`

<table id="streaming.walBalancer.balancePolicy.vchannelFair.antiAffinityWeight">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The weight of affinity in vchannelFair balance policy,</li>      
        <li>the fewer VChannels belonging to the same Collection between two PChannels, the higher the affinity,</li>      
        <li>the vchannel of one collection will more evenly distributed if the weight is greater, 0.01 by default</li>      </td>
      <td>0.01</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.vchannelFair.rebalanceTolerance`

<table id="streaming.walBalancer.balancePolicy.vchannelFair.rebalanceTolerance">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The tolerance of vchannelFair balance policy, if the score of two balance result is less than the tolerance,</li>      
        <li>the balance result will be ignored, the lower tolerance, the sensitive rebalance, 0.01 by default</li>      </td>
      <td>0.01</td>
    </tr>
  </tbody>
</table>


## `streaming.walBalancer.balancePolicy.vchannelFair.rebalanceMaxStep`

<table id="streaming.walBalancer.balancePolicy.vchannelFair.rebalanceMaxStep">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Indicates how many pchannels will be considered as a batch for rebalancing,</li>      
        <li>the larger step, more aggressive and accurate rebalance,</li>      
        <li>it also determine the depth of depth first search method that is used to find the best balance result, 3 by default</li>      </td>
      <td>3</td>
    </tr>
  </tbody>
</table>


## `streaming.walBroadcaster.concurrencyRatio`

<table id="streaming.walBroadcaster.concurrencyRatio">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The concurrency ratio based on number of CPU for wal broadcaster, 4 by default.      </td>
      <td>4</td>
    </tr>
  </tbody>
</table>


## `streaming.txn.defaultKeepaliveTimeout`

<table id="streaming.txn.defaultKeepaliveTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The default keepalive timeout for wal txn, 10s by default      </td>
      <td>10s</td>
    </tr>
  </tbody>
</table>


## `streaming.txn.tombstoneMaxCount`

<table id="streaming.txn.tombstoneMaxCount">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum retained entries per WAL in each of the successful and expired transaction caches; zero disables retention.      </td>
      <td>1024</td>
    </tr>
  </tbody>
</table>


## `streaming.txn.tombstoneMaxLifetime`

<table id="streaming.txn.tombstoneMaxLifetime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Maximum transaction result retention relative to WAL TimeTick; capacity eviction may shorten this window.      </td>
      <td>1m</td>
    </tr>
  </tbody>
</table>


## `streaming.walWriteAheadBuffer.capacity`

<table id="streaming.walWriteAheadBuffer.capacity">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The capacity of write ahead buffer of each wal, 64M by default      </td>
      <td>64m</td>
    </tr>
  </tbody>
</table>


## `streaming.walWriteAheadBuffer.keepalive`

<table id="streaming.walWriteAheadBuffer.keepalive">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The keepalive duration for entries in write ahead buffer of each wal, 30s by default      </td>
      <td>30s</td>
    </tr>
  </tbody>
</table>


## `streaming.walReadAheadBuffer.length`

<table id="streaming.walReadAheadBuffer.length">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The buffer length (pending message count) of read ahead buffer of each wal scanner can be used, 128 by default.</li>      
        <li>Higher one will increase the throughput of wal message handling, but introduce higher memory utilization.</li>      
        <li>Use the underlying wal default value if 0 is given.</li>      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>


## `streaming.logging.appendSlowThreshold`

<table id="streaming.logging.appendSlowThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The threshold of slow log, 1s by default. </li>      
        <li>If the wal implementation is woodpecker, the minimum threshold is 3s</li>      </td>
      <td>1s</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.memoryThreshold`

<table id="streaming.flush.memoryThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The threshold of memory usage for one streaming node,</li>      
        <li>If the memory usage is higher than this threshold, the node will try to trigger flush action to decrease the total of growing segment until growingSegmentBytesLwmThreshold,</li>      
        <li>the value should be in the range of (0, 1), 0.6 by default.</li>      </td>
      <td>0.6</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.growingSegmentBytesHwmThreshold`

<table id="streaming.flush.growingSegmentBytesHwmThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The high watermark of total growing segment bytes for one streaming node,</li>      
        <li>If the total bytes of growing segment is greater than this threshold,</li>      
        <li>a flush process will be triggered to decrease total bytes of growing segment until growingSegmentBytesLwmThreshold, 0.2 by default</li>      </td>
      <td>0.2</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.growingSegmentBytesLwmThreshold`

<table id="streaming.flush.growingSegmentBytesLwmThreshold">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The lower watermark of total growing segment bytes for one streaming node,</li>      
        <li>growing segment flush process will try to flush some growing segment into sealed </li>      
        <li>until the total bytes of growing segment is less than this threshold, 0.1 by default.</li>      </td>
      <td>0.1</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.l0.maxLifetime`

<table id="streaming.flush.l0.maxLifetime">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max lifetime of l0 segment, 10 minutes by default.</li>      
        <li>If the l0 segment is older than this time, it will be flushed.</li>      </td>
      <td>10m</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.l0.maxRowNum`

<table id="streaming.flush.l0.maxRowNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max row num of l0 segment, 500000 by default.</li>      
        <li>If the row num of l0 segment is greater than this num, it will be flushed.</li>      </td>
      <td>500000</td>
    </tr>
  </tbody>
</table>


## `streaming.flush.l0.maxSize`

<table id="streaming.flush.l0.maxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max size of l0 segment, 32m by default.</li>      
        <li>If the binary size of l0 segment is greater than this size, it will be flushed.</li>      </td>
      <td>32m</td>
    </tr>
  </tbody>
</table>


## `streaming.walRecovery.persistInterval`

<table id="streaming.walRecovery.persistInterval">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The interval of persist recovery info, 10s by default. </li>      
        <li>Every the interval, the recovery info of wal will try to persist, and the checkpoint of wal can be advanced.</li>      
        <li>Currently it only affect the recovery of wal, but not affect the recovery of data flush into object storage</li>      </td>
      <td>10s</td>
    </tr>
  </tbody>
</table>


## `streaming.walRecovery.maxDirtyMessage`

<table id="streaming.walRecovery.maxDirtyMessage">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max dirty message count of wal recovery, 100 by default.</li>      
        <li>If there are more than this count of dirty message in wal recovery info, it will be persisted immediately, </li>      
        <li>but not wait for the persist interval.</li>      </td>
      <td>100</td>
    </tr>
  </tbody>
</table>


## `streaming.walRecovery.gracefulCloseTimeout`

<table id="streaming.walRecovery.gracefulCloseTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The graceful close timeout for wal recovery, 3s by default.</li>      
        <li>When the wal is on-closing, the recovery module will try to persist the recovery info for wal to make next recovery operation more fast.</li>      
        <li>If that persist operation exceeds this timeout, the wal recovery module will close right now.</li>      </td>
      <td>3s</td>
    </tr>
  </tbody>
</table>


## `streaming.replication.pendingMessagesQueueLength`

<table id="streaming.replication.pendingMessagesQueueLength">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The capacity of pending message queue for each replication stream client.      </td>
      <td>128</td>
    </tr>
  </tbody>
</table>


## `streaming.replication.pendingMessagesQueueMaxSize`

<table id="streaming.replication.pendingMessagesQueueMaxSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        The maximum size (in bytes) of pending message queue for each replication stream client. Default is 128MB.      </td>
      <td>134217728</td>
    </tr>
  </tbody>
</table>


