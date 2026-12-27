---
id: configure_metastore.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure metastore for Milvus.
---

# metastore-related Configurations



## `metastore.type`

<table id="metastore.type">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Default value: etcd, Valid values: [etcd, tikv]      </td>
      <td>etcd</td>
    </tr>
  </tbody>
</table>


## `metastore.maxEtcdTxnNum`

<table id="metastore.maxEtcdTxnNum">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        maximum number of operations in a single etcd transaction      </td>
      <td>64</td>
    </tr>
  </tbody>
</table>


