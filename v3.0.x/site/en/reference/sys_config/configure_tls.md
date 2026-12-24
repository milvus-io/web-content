---
id: configure_tls.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure tls for Milvus.
---

# tls-related Configurations

Configure external tls.

## `tls.allowedPath`

<table id="tls.allowedPath">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Admission base for request-selected TLS files, used by the gRPC tokenizer. Empty uses localStorage.path/tls. Existing schemas retain their paths. Keep separate from dictionary and file-resource directories. Restart required.      </td>
      <td></td>
    </tr>
  </tbody>
</table>


