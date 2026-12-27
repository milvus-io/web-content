---
id: configure_mixcoord.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure mixCoord for Milvus.
---

# mixCoord-related Configurations

Related configuration of mixCoord



## `mixCoord.enableActiveStandby`

<table id="mixCoord.enableActiveStandby">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Whether to enable active-standby mode for mixCoord. When enabled, a standby mixCoord keeps its progress synchronized with the active one and takes over if the active instance fails. If this key is not set, the value of <code>rootCoord.enableActiveStandby</code> applies.      </td>
      <td>false</td>
    </tr>
  </tbody>
</table>
