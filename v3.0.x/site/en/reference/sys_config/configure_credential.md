---
id: configure_credential.md
related_key: configure
group: system_configuration.md
summary: Learn how to configure credential for Milvus.
---

# credential-related Configurations

credential configs, support apikey, AKSK, gcp credential

examples:

credential:

 your_apikey_crendential_name:

   apikey:  # Your apikey credential

 your_aksk_crendential_name:

   access_key_id:

   secret_access_key:

 your_gcp_credential_name:

   credential_json:

## `credential.aksk1.access_key_id`

<table id="credential.aksk1.access_key_id">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your access_key_id      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `credential.aksk1.secret_access_key`

<table id="credential.aksk1.secret_access_key">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your secret_access_key      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `credential.apikey1.apikey`

<table id="credential.apikey1.apikey">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        Your apikey credential      </td>
      <td></td>
    </tr>
  </tbody>
</table>


## `credential.gcp1.credential_json`

<table id="credential.gcp1.credential_json">
  <thead>
    <tr>
      <th class="width80">Description</th>
      <th class="width20">Default Value</th> 
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>        base64 based gcp credential data      </td>
      <td></td>
    </tr>
  </tbody>
</table>


