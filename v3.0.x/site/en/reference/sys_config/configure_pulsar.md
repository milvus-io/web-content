---
id: configure_pulsar.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure pulsar for Milvus.
---

# pulsar-related Configurations

Related configuration of pulsar, used to manage Milvus logs of recent mutation operations, output streaming log, and provide log publish-subscribe services.

## `pulsar.address`

<table id="pulsar.address">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>IP address of Pulsar service.</li>      
        <li>Environment variable: PULSAR_ADDRESS</li>      
        <li>pulsar.address and pulsar.port together generate the valid access to Pulsar.</li>      
        <li>Pulsar preferentially acquires the valid IP address from the environment variable PULSAR_ADDRESS when Milvus is started.</li>      
        <li>Default value applies when Pulsar is running on the same network with Milvus.</li>      </td>
      <td>localhost</td>
    </tr>
  </tbody>
</table>


## `pulsar.port`

<table id="pulsar.port">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Port of Pulsar service.      </td>
      <td>6650</td>
    </tr>
  </tbody>
</table>


## `pulsar.webport`

<table id="pulsar.webport">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Web port of of Pulsar service. If you connect direcly without proxy, should use 8080.      </td>
      <td>80</td>
    </tr>
  </tbody>
</table>


## `pulsar.maxMessageSize`

<table id="pulsar.maxMessageSize">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The maximum size of each message in Pulsar. Unit: Byte.</li>      
        <li>By default, Pulsar can transmit at most 2MB of data in a single message. When the size of inserted data is greater than this value, proxy fragments the data into multiple messages to ensure that they can be transmitted correctly.</li>      
        <li>If the corresponding parameter in Pulsar remains unchanged, increasing this configuration will cause Milvus to fail, and reducing it produces no advantage.</li>      </td>
      <td>2097152</td>
    </tr>
  </tbody>
</table>


## `pulsar.tenant`

<table id="pulsar.tenant">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Pulsar can be provisioned for specific tenants with appropriate capacity allocated to the tenant.</li>      
        <li>To share a Pulsar instance among multiple Milvus instances, you can change this to an Pulsar tenant rather than the default one for each Milvus instance before you start them. However, if you do not want Pulsar multi-tenancy, you are advised to change msgChannel.chanNamePrefix.cluster to the different value.</li>      </td>
      <td>public</td>
    </tr>
  </tbody>
</table>


## `pulsar.namespace`

<table id="pulsar.namespace">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        A Pulsar namespace is the administrative unit nomenclature within a tenant.      </td>
      <td>default</td>
    </tr>
  </tbody>
</table>


## `pulsar.requestTimeout`

<table id="pulsar.requestTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        pulsar client global request timeout in seconds      </td>
      <td>60</td>
    </tr>
  </tbody>
</table>


## `pulsar.enableClientMetrics`

<table id="pulsar.enableClientMetrics">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to register pulsar client metrics into milvus metrics path.      </td>
      <td>true</td>
    </tr>
  </tbody>
</table>


## `pulsar.backlogAutoClearBytes`

<table id="pulsar.backlogAutoClearBytes">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>Perform a backlog cleanup every time the data of given bytes is written.</li>      
        <li>Because milvus use puslar reader to read the message, so if there's no pulsar subscriber when milvus running.</li>      
        <li>If the pulsar cluster open the backlog protection (backlogQuotaDefaultLimitBytes), the backlog exceed will reported to fail the write operation</li>      
        <li>set this option to non-zero will create a subscription seek to latest position to clear the pulsar backlog. </li>      
        <li>If these options is non-zero, the wal data in pulsar is fully protected by retention policy, </li>      
        <li>so admin of pulsar should give enough retention time to avoid the wal message lost.</li>      
        <li>If these options is zero, no subscription will be created, so pulsar cluster must close the backlog protection, otherwise the milvus can not recovered if backlog exceed.</li>      
        <li>If this option is zero or negative, it will be ignored and the default value (100m) will be used.</li>      </td>
      <td>100m</td>
    </tr>
  </tbody>
</table>


## `pulsar.producerAccessMode`

<table id="pulsar.producerAccessMode">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The access mode of the pulsar producer that a streaming node creates for a wal topic, shared or exclusive.</li>      
        <li>exclusive: the producer creation fails while another producer is connected to the topic, and the streaming node retries it.</li>      
        <li>shared: multiple producers can write to the topic at the same time.</li>      
        <li>exclusive access is enforced by pulsar broker 2.8.0 or later.</li>      </td>
      <td>exclusive</td>
    </tr>
  </tbody>
</table>


## `pulsar.producerCreateTimeout`

<table id="pulsar.producerCreateTimeout">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <li>The max time that a streaming node retries creating the pulsar producer when it opens a wal, 1m by default.</li>      
        <li>It's ok to set it into duration string, such as 30s or 1m30s, see time.ParseDuration</li>      
        <li>When it is exceeded, the wal open fails and the streaming coord retries the assignment later. 0 disables the limit.</li>      </td>
      <td>1m</td>
    </tr>
  </tbody>
</table>


